using System;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.Web;
using System.Web.Script.Services;
using System.Web.Services;
using System.Web.UI;

public partial class Admin_Login : Page
{
    [WebMethod(EnableSession = true)]
    [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
    public static object LoginAdmin(string email, string password)
    {
        try
        {
            email = (email ?? "").Trim();
            password = password ?? "";

            if (email.Length == 0 || password.Length == 0)
            {
                return new
                {
                    success = false,
                    message = "Enter email and password."
                };
            }

            var csSetting = ConfigurationManager.ConnectionStrings["DefaultConnection"];
            if (csSetting == null || string.IsNullOrWhiteSpace(csSetting.ConnectionString))
            {
                return new
                {
                    success = false,
                    message = "Database connection string is missing."
                };
            }

            using (var con = new SqlConnection(csSetting.ConnectionString))
            {
                con.Open();

                int adminId;
                string fullName;
                string dbEmail;
                string storedHash;
                string roleName;
                bool isActive;

                using (var cmd = new SqlCommand(@"
                    SELECT TOP (1) AdminId, FullName, Email, PasswordHash, RoleName, IsActive
                    FROM [BloomifyDB].[dbo].[Admins]
                    WHERE Email = @Email", con))
                {
                    cmd.Parameters.Add("@Email", SqlDbType.NVarChar, 180).Value = email;

                    using (var dr = cmd.ExecuteReader())
                    {
                        if (!dr.Read())
                        {
                            return new
                            {
                                success = false,
                                message = "Invalid email or password."
                            };
                        }

                        adminId = Convert.ToInt32(dr["AdminId"]);
                        fullName = Convert.ToString(dr["FullName"]);
                        dbEmail = Convert.ToString(dr["Email"]);
                        storedHash = Convert.ToString(dr["PasswordHash"]);
                        roleName = Convert.ToString(dr["RoleName"]);
                        isActive = Convert.ToBoolean(dr["IsActive"]);
                    }
                }

                if (!isActive || !AdminSecurity.VerifyPacked(password, storedHash))
                {
                    return new
                    {
                        success = false,
                        message = "Invalid email or password."
                    };
                }

                using (var updateCmd = new SqlCommand(@"
                    UPDATE [BloomifyDB].[dbo].[Admins]
                    SET LastLoginAt = SYSUTCDATETIME()
                    WHERE AdminId = @AdminId", con))
                {
                    updateCmd.Parameters.Add("@AdminId", SqlDbType.Int).Value = adminId;
                    updateCmd.ExecuteNonQuery();
                }

                HttpContext.Current.Session.Clear();
                HttpContext.Current.Session["AdminId"] = adminId;
                HttpContext.Current.Session["AdminName"] = fullName;
                HttpContext.Current.Session["AdminRole"] = roleName;
                HttpContext.Current.Session.Timeout = 30;

                return new
                {
                    success = true,
                    message = "Login successful.",
                    admin = new
                    {
                        id = adminId,
                        name = fullName,
                        email = dbEmail,
                        role = roleName
                    }
                };
            }
        }
        catch (Exception)
        {
            return new
            {
                success = false,
                message = "Unable to login. Please check the server configuration."
            };
        }
    }
}