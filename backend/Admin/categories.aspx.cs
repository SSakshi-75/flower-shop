
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.IO;
using System.Web;
using System.Web.Script.Services;
using System.Web.Services;
using System.Web.UI;

public partial class Admin_Categories : Page
{
    private const string AdminUploadVirtualRoot = "~/Admin/Uploads/Categories/";
    private const string AdminUploadUrlPrefix = "/Admin/Uploads/Categories/";
    private const string LegacyUploadUrlPrefix = "/Uploads/Categories/";

    private static string ConnStr
    {
        get
        {
            ConnectionStringSettings setting =
                ConfigurationManager.ConnectionStrings["DefaultConnection"];

            if (setting == null || string.IsNullOrWhiteSpace(setting.ConnectionString))
                throw new InvalidOperationException(
                    "Connection string 'DefaultConnection' Web.config mein nahi mili.");

            return setting.ConnectionString;
        }
    }

    private static bool IsAdminAuthenticated()
    {
        HttpContext ctx = HttpContext.Current;

        return ctx != null &&
               ctx.Session != null &&
               ctx.Session["AdminId"] != null;
    }

    // Save Category Image
    private static string SaveBase64Image(string base64Data, string fileName)
    {
        if (string.IsNullOrWhiteSpace(base64Data))
            return null;

        HttpContext ctx = HttpContext.Current;

        if (ctx == null)
            throw new InvalidOperationException("HttpContext unavailable.");

        string cleanBase64 = base64Data.Trim();
        string ext = Path.GetExtension(fileName ?? "").ToLowerInvariant();

        int commaIndex = cleanBase64.IndexOf(',');

        if (commaIndex >= 0)
        {
            string header = cleanBase64.Substring(0, commaIndex).ToLowerInvariant();

            cleanBase64 = cleanBase64.Substring(commaIndex + 1).Trim();

            if (string.IsNullOrEmpty(ext))
            {
                if (header.Contains("image/png")) ext = ".png";
                else if (header.Contains("image/webp")) ext = ".webp";
                else if (header.Contains("image/jpeg") ||
                         header.Contains("image/jpg"))
                    ext = ".jpg";
            }
        }

        if (ext == ".jpeg")
            ext = ".jpg";

        string[] allowed = { ".jpg", ".png", ".webp" };

        if (Array.IndexOf(allowed, ext) < 0)
            throw new InvalidOperationException(
                "Sirf JPG, PNG, ya WEBP allowed hain.");

        byte[] bytes = Convert.FromBase64String(cleanBase64);

        if (bytes.Length == 0 || bytes.Length > 5 * 1024 * 1024)
            throw new InvalidOperationException(
                "Image size 5MB se kam hona chahiye.");

        string folderAbs = Path.GetFullPath(
            ctx.Server.MapPath(AdminUploadVirtualRoot));

        if (!Directory.Exists(folderAbs))
            Directory.CreateDirectory(folderAbs);

        string savedName = Guid.NewGuid().ToString("N") + ext;

        string targetPath = Path.Combine(folderAbs, savedName);

        File.WriteAllBytes(targetPath, bytes);

        return AdminUploadUrlPrefix + savedName;
    }

    // Normalize Image URL
    private static string NormalizeStoredImageUrl(string imageUrl)
    {
        if (string.IsNullOrWhiteSpace(imageUrl))
            return "";

        string trimmed = imageUrl.Trim();

        if (trimmed.StartsWith("http://",
            StringComparison.OrdinalIgnoreCase) ||
            trimmed.StartsWith("https://",
            StringComparison.OrdinalIgnoreCase))
        {
            return trimmed;
        }

        if (!trimmed.StartsWith("/"))
            trimmed = "/" + trimmed;

        return trimmed;
    }

    // Delete Physical Image
    private static void DeletePhysicalImage(string imageUrl)
    {
        string normalized = NormalizeStoredImageUrl(imageUrl);

        if (string.IsNullOrWhiteSpace(normalized))
            return;

        bool isAdminUpload = normalized.StartsWith(
            AdminUploadUrlPrefix,
            StringComparison.OrdinalIgnoreCase);

        bool isLegacyUpload = normalized.StartsWith(
            LegacyUploadUrlPrefix,
            StringComparison.OrdinalIgnoreCase);

        if (!isAdminUpload && !isLegacyUpload)
            return;

        if (normalized.Contains("..") || normalized.Contains("\\"))
            return;

        HttpContext ctx = HttpContext.Current;

        if (ctx == null)
            return;

        string rootVirtual = isAdminUpload
            ? AdminUploadVirtualRoot
            : "~/Uploads/Categories/";

        string folderAbs = Path.GetFullPath(
            ctx.Server.MapPath(rootVirtual));

        string fullPath = Path.GetFullPath(
            ctx.Server.MapPath("~" + normalized));

        if (!fullPath.StartsWith(
            folderAbs,
            StringComparison.OrdinalIgnoreCase))
            return;

        if (File.Exists(fullPath))
        {
            try
            {
                File.Delete(fullPath);
            }
            catch
            {
            }
        }
    }

    // GET CATEGORIES - ADMIN
    [WebMethod(EnableSession = true)]
    [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
    public static object GetCategories()
    {
        try
        {
            if (!IsAdminAuthenticated())
            {
                return new
                {
                    success = false,
                    message = "Unauthorized",
                    categories = new object[0]
                };
            }

            var list = new List<object>();

            using (var con = new SqlConnection(ConnStr))
            using (var cmd = new SqlCommand(@"
                SELECT
                    CategoryId,
                    Name,
                    Description,
                    IsActive,
                    ImageUrl
                FROM dbo.Categories
                ORDER BY CategoryId DESC", con))
            {
                con.Open();

                using (SqlDataReader r = cmd.ExecuteReader())
                {
                    while (r.Read())
                    {
                        string img = r["ImageUrl"] == DBNull.Value
                            ? ""
                            : NormalizeStoredImageUrl(
                                r["ImageUrl"].ToString());

                        list.Add(new
                        {
                            CategoryId = Convert.ToInt32(r["CategoryId"]),
                            Name = r["Name"].ToString(),

                            Description = r["Description"] == DBNull.Value
                                ? ""
                                : r["Description"].ToString(),

                            IsActive = Convert.ToBoolean(r["IsActive"]),
                            ImageUrl = img
                        });
                    }
                }
            }

            return new
            {
                success = true,
                categories = list
            };
        }
        catch (Exception ex)
        {
            return new
            {
                success = false,
                message = ex.Message,
                categories = new object[0]
            };
        }
    }

    // GET PUBLIC CATEGORIES
    [WebMethod(EnableSession = false)]
    [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
    public static object GetPublicCategories()
    {
        try
        {
            var list = new List<object>();

            using (var con = new SqlConnection(ConnStr))
            using (var cmd = new SqlCommand(@"
                SELECT
                    CategoryId,
                    Name,
                    Description,
                    IsActive,
                    ImageUrl
                FROM dbo.Categories
                WHERE IsActive = 1
                ORDER BY Name ASC", con))
            {
                con.Open();

                using (SqlDataReader r = cmd.ExecuteReader())
                {
                    while (r.Read())
                    {
                        string img = r["ImageUrl"] == DBNull.Value
                            ? ""
                            : NormalizeStoredImageUrl(
                                r["ImageUrl"].ToString());

                        list.Add(new
                        {
                            CategoryId = Convert.ToInt32(r["CategoryId"]),
                            Name = r["Name"].ToString(),

                            Description = r["Description"] == DBNull.Value
                                ? ""
                                : r["Description"].ToString(),

                            IsActive = Convert.ToBoolean(r["IsActive"]),
                            ImageUrl = img
                        });
                    }
                }
            }

            return new
            {
                success = true,
                categories = list
            };
        }
        catch (Exception ex)
        {
            return new
            {
                success = false,
                message = ex.Message,
                categories = new object[0]
            };
        }
    }

    // ADD CATEGORY
    [WebMethod(EnableSession = true)]
    [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
    public static object AddCategory(
        string name,
        string description,
        bool isActive,
        string imageBase64,
        string fileName)
    {
        if (!IsAdminAuthenticated())
            return new { success = false, message = "Unauthorized" };

        if (string.IsNullOrWhiteSpace(name))
            return new
            {
                success = false,
                message = "Category name is required."
            };

        string cleanName = name.Trim();
        string cleanDescription = (description ?? "").Trim();

        string savedImageUrl = null;

        try
        {
            savedImageUrl = SaveBase64Image(imageBase64, fileName);

            using (var con = new SqlConnection(ConnStr))
            using (var cmd = new SqlCommand(@"
                INSERT INTO dbo.Categories
                (
                    Name,
                    Description,
                    IsActive,
                    ImageUrl
                )
                VALUES
                (
                    @Name,
                    @Description,
                    @IsActive,
                    @ImageUrl
                );

                SELECT CAST(SCOPE_IDENTITY() AS INT);", con))
            {
                cmd.Parameters.Add(
                    "@Name", SqlDbType.NVarChar, 120).Value = cleanName;

                cmd.Parameters.Add(
                    "@Description", SqlDbType.NVarChar, -1).Value =
                    string.IsNullOrWhiteSpace(cleanDescription)
                        ? (object)DBNull.Value
                        : cleanDescription;

                cmd.Parameters.Add(
                    "@IsActive", SqlDbType.Bit).Value = isActive;

                cmd.Parameters.Add(
                    "@ImageUrl", SqlDbType.NVarChar, 300).Value =
                    string.IsNullOrWhiteSpace(savedImageUrl)
                        ? (object)DBNull.Value
                        : savedImageUrl;

                con.Open();

                int categoryId = Convert.ToInt32(cmd.ExecuteScalar());

                return new
                {
                    success = true,
                    categoryId = categoryId,
                    imageUrl = savedImageUrl ?? "",
                    message = "Category add ho gayi."
                };
            }
        }
        catch (Exception ex)
        {
            DeletePhysicalImage(savedImageUrl);

            return new
            {
                success = false,
                message = ex.Message
            };
        }
    }

    // UPDATE CATEGORY
    [WebMethod(EnableSession = true)]
    [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
    public static object UpdateCategory(
        int categoryId,
        string name,
        string description,
        bool isActive,
        string existingImageUrl,
        string imageBase64,
        string fileName)
    {
        if (!IsAdminAuthenticated())
            return new { success = false, message = "Unauthorized" };

        if (categoryId <= 0 || string.IsNullOrWhiteSpace(name))
        {
            return new
            {
                success = false,
                message = "Valid category id aur name zaroori hai."
            };
        }

        string cleanName = name.Trim();
        string cleanDescription = (description ?? "").Trim();

        string newUploadedUrl = null;
        string oldDbImageUrl = "";

        try
        {
            // Get Existing Image
            using (var con = new SqlConnection(ConnStr))
            using (var getCmd = new SqlCommand(
                "SELECT ImageUrl FROM dbo.Categories WHERE CategoryId = @Id",
                con))
            {
                getCmd.Parameters.Add(
                    "@Id", SqlDbType.Int).Value = categoryId;

                con.Open();

                object val = getCmd.ExecuteScalar();

                if (val == null)
                {
                    return new
                    {
                        success = false,
                        message = "Category nahi mili."
                    };
                }

                oldDbImageUrl = val == DBNull.Value
                    ? ""
                    : NormalizeStoredImageUrl(val.ToString());
            }

            string finalImageUrl = oldDbImageUrl;

            // Upload New Image
            if (!string.IsNullOrWhiteSpace(imageBase64))
            {
                newUploadedUrl = SaveBase64Image(
                    imageBase64, fileName);

                finalImageUrl = newUploadedUrl;
            }
            else if (existingImageUrl != null)
            {
                finalImageUrl = NormalizeStoredImageUrl(
                    existingImageUrl);
            }

            // Update Database
            using (var con = new SqlConnection(ConnStr))
            using (var cmd = new SqlCommand(@"
                UPDATE dbo.Categories
                SET
                    Name = @Name,
                    Description = @Description,
                    IsActive = @IsActive,
                    ImageUrl = @ImageUrl
                WHERE CategoryId = @Id", con))
            {
                cmd.Parameters.Add(
                    "@Id", SqlDbType.Int).Value = categoryId;

                cmd.Parameters.Add(
                    "@Name", SqlDbType.NVarChar, 120).Value = cleanName;

                cmd.Parameters.Add(
                    "@Description", SqlDbType.NVarChar, -1).Value =
                    string.IsNullOrWhiteSpace(cleanDescription)
                        ? (object)DBNull.Value
                        : cleanDescription;

                cmd.Parameters.Add(
                    "@IsActive", SqlDbType.Bit).Value = isActive;

                cmd.Parameters.Add(
                    "@ImageUrl", SqlDbType.NVarChar, 300).Value =
                    string.IsNullOrWhiteSpace(finalImageUrl)
                        ? (object)DBNull.Value
                        : finalImageUrl;

                con.Open();

                int rows = cmd.ExecuteNonQuery();

                if (rows == 0)
                {
                    DeletePhysicalImage(newUploadedUrl);

                    return new
                    {
                        success = false,
                        message = "Category nahi mili."
                    };
                }
            }

            // Delete Old Image After Successful Update
            if (!string.IsNullOrWhiteSpace(newUploadedUrl) &&
                !string.Equals(
                    oldDbImageUrl,
                    newUploadedUrl,
                    StringComparison.OrdinalIgnoreCase))
            {
                DeletePhysicalImage(oldDbImageUrl);
            }

            return new
            {
                success = true,
                imageUrl = finalImageUrl ?? "",
                message = "Category update ho gayi."
            };
        }
        catch (Exception ex)
        {
            DeletePhysicalImage(newUploadedUrl);

            return new
            {
                success = false,
                message = ex.Message
            };
        }
    }

    // DELETE CATEGORY
    [WebMethod(EnableSession = true)]
    [ScriptMethod(ResponseFormat = ResponseFormat.Json)]
    public static object DeleteCategory(int categoryId)
    {
        if (!IsAdminAuthenticated())
            return new { success = false, message = "Unauthorized" };

        if (categoryId <= 0)
            return new
            {
                success = false,
                message = "Invalid category ID."
            };

        try
        {
            string imageUrl = null;

            using (var con = new SqlConnection(ConnStr))
            {
                con.Open();

                using (var sel = new SqlCommand(
                    "SELECT ImageUrl FROM dbo.Categories WHERE CategoryId = @Id",
                    con))
                {
                    sel.Parameters.Add(
                        "@Id", SqlDbType.Int).Value = categoryId;

                    object val = sel.ExecuteScalar();

                    if (val == null)
                    {
                        return new
                        {
                            success = false,
                            message = "Category nahi mili."
                        };
                    }

                    if (val != DBNull.Value)
                        imageUrl = val.ToString();
                }

                using (var cmd = new SqlCommand(
                    "DELETE FROM dbo.Categories WHERE CategoryId = @Id",
                    con))
                {
                    cmd.Parameters.Add(
                        "@Id", SqlDbType.Int).Value = categoryId;

                    int rows = cmd.ExecuteNonQuery();

                    if (rows == 0)
                    {
                        return new
                        {
                            success = false,
                            message = "Category nahi mili."
                        };
                    }
                }
            }

            DeletePhysicalImage(imageUrl);

            return new
            {
                success = true,
                message = "Category delete ho gayi."
            };
        }
        catch (SqlException ex)
        {
            if (ex.Number == 547)
            {
                return new
                {
                    success = false,
                    message = "Is category se products jude hain. Pehle unhe update/delete karein ya IsActive off karein."
                };
            }

            return new
            {
                success = false,
                message = ex.Message
            };
        }
        catch (Exception ex)
        {
            return new
            {
                success = false,
                message = ex.Message
            };
        }
    }
}
