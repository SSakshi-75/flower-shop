using System;
using System.Security.Cryptography;

public static class AdminSecurity
{
    private const int DefaultIterations = 150000;
    private const int KeySize = 32;

    public static string CreateHash(string password, out string saltText)
    {
        byte[] salt = new byte[32];
        using (var rng = RandomNumberGenerator.Create())
        {
            rng.GetBytes(salt);
        }

        saltText = Convert.ToBase64String(salt);

        using (var pbkdf2 = new Rfc2898DeriveBytes(
            password, salt, DefaultIterations, HashAlgorithmName.SHA256))
        {
            return Convert.ToBase64String(pbkdf2.GetBytes(KeySize));
        }
    }

    // dbo.Admins.PasswordHash mein store karne ke liye: "150000.<salt>.<hash>"
    public static string CreatePackedHash(string password)
    {
        string salt;
        string hash = CreateHash(password, out salt);
        return DefaultIterations + "." + salt + "." + hash;
    }

    public static bool Verify(string password, string saltText, string savedHash)
    {
        if (string.IsNullOrWhiteSpace(saltText) || string.IsNullOrWhiteSpace(savedHash))
            return false;

        byte[] salt = Convert.FromBase64String(saltText);
        byte[] saved = Convert.FromBase64String(savedHash);

        using (var pbkdf2 = new Rfc2898DeriveBytes(
            password, salt, DefaultIterations, HashAlgorithmName.SHA256))
        {
            byte[] entered = pbkdf2.GetBytes(KeySize);
            return FixedTimeEquals(entered, saved);
        }
    }

    public static bool VerifyPacked(string password, string packedHash)
    {
        if (string.IsNullOrWhiteSpace(packedHash))
            return false;

        string[] parts = packedHash.Split('.');
        if (parts.Length != 3)
            return false;

        int iterations;
        if (!int.TryParse(parts[0], out iterations) || iterations <= 0)
            return false;

        byte[] salt;
        byte[] saved;
        try
        {
            salt = Convert.FromBase64String(parts[1]);
            saved = Convert.FromBase64String(parts[2]);
        }
        catch
        {
            return false;
        }

        using (var pbkdf2 = new Rfc2898DeriveBytes(
            password, salt, iterations, HashAlgorithmName.SHA256))
        {
            byte[] entered = pbkdf2.GetBytes(saved.Length);
            return FixedTimeEquals(entered, saved);
        }
    }

    private static bool FixedTimeEquals(byte[] a, byte[] b)
    {
        if (a.Length != b.Length)
            return false;

        int diff = 0;
        for (int i = 0; i < a.Length; i++)
            diff |= a[i] ^ b[i];

        return diff == 0;
    }
}