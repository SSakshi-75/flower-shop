
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Flower2, Pencil, Trash2, Search, Plus, X } from "lucide-react";
import AdminLayout from "./AdminLayout";

const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:64376"
).replace(/\/+$/, "");

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

function resolveImageUrl(imageUrl, cacheKey = "") {
  if (!imageUrl) return "";
  if (/^https?:\/\//i.test(imageUrl)) return imageUrl;

  const base = `${API_BASE}${imageUrl.startsWith("/") ? "" : "/"}${imageUrl}`;

  if (!cacheKey) return base;

  return `${base}${base.includes("?") ? "&" : "?"}v=${encodeURIComponent(cacheKey)}`;
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Image read nahi ho saki."));

    reader.readAsDataURL(file);
  });
}

async function postJson(url, payload, credentials = "include") {
  const res = await fetch(url, {
    method: "POST",
    credentials,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify(payload),
  });

  const rawText = await res.text();
  let outer = {};

  try {
    outer = rawText ? JSON.parse(rawText) : {};
  } catch {
    const snippet = rawText.replace(/\s+/g, " ").trim().slice(0, 180);
    throw new Error(
      `HTTP ${res.status} (${url}): ${snippet || "Non-JSON response"}`
    );
  }

  return {
    res,
    data: outer.d || outer,
  };
}

export default function AdminCategories() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);

  const [imageUrl, setImageUrl] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const fileInputRef = useRef(null);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    text: "",
  });

  // Reset Form
  const resetForm = () => {
    setEditingId(null);
    setName("");
    setDescription("");
    setIsActive(true);
    setImageUrl("");
    setSelectedFile(null);
    setPreviewUrl("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Load Categories
  const loadCategories = async () => {
    setLoading(true);

    try {
      const { res, data } = await postJson(
        `${API_BASE}/Admin/Categories.aspx/GetCategories`,
        {},
        "include"
      );

      if (res.ok && data.success) {
        setCategories(
          Array.isArray(data.categories) ? data.categories : []
        );
      } else if (
        res.status === 401 ||
        String(data.message || "").toLowerCase() === "unauthorized"
      ) {
        localStorage.removeItem("isAdminLoggedIn");
        localStorage.removeItem("adminInfo");
        navigate("/admin/login", { replace: true });
      } else {
        setStatus({
          type: "error",
          text: data.message || "Categories load nahi ho sakin.",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        text: err?.message || "Categories load nahi ho sakin.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  // Auto Hide Message
  useEffect(() => {
    if (!status.text) return;

    const timer = setTimeout(() => {
      setStatus({ type: "", text: "" });
    }, 5000);

    return () => clearTimeout(timer);
  }, [status.text]);

  // Image Preview
  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  // Image Selection
  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;

    if (!file) {
      setSelectedFile(null);
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setStatus({
        type: "error",
        text: "Image size 5MB se kam hona chahiye.",
      });

      e.target.value = "";
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
  };

  // Edit Category
  const startEdit = (cat) => {
    setEditingId(cat.CategoryId);
    setName(cat.Name || "");
    setDescription(cat.Description || "");
    setIsActive(Boolean(cat.IsActive));
    setImageUrl(cat.ImageUrl || "");
    setSelectedFile(null);
    setPreviewUrl("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setStatus({ type: "", text: "" });
  };

  // Add / Update Category
  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus({ type: "", text: "" });

    const cleanName = name.trim();
    const cleanDescription = description.trim();

    if (!cleanName) {
      setStatus({
        type: "error",
        text: "Category name zaroori hai.",
      });
      return;
    }

    setSaving(true);

    try {
      let imageBase64 = "";
      let fileName = "";

      if (selectedFile) {
        imageBase64 = await fileToBase64(selectedFile);
        fileName = selectedFile.name;
      }

      const endpoint = editingId
        ? `${API_BASE}/Admin/Categories.aspx/UpdateCategory`
        : `${API_BASE}/Admin/Categories.aspx/AddCategory`;

      const payload = editingId
        ? {
            categoryId: Number(editingId),
            name: cleanName,
            description: cleanDescription,
            isActive: Boolean(isActive),
            existingImageUrl: imageUrl || "",
            imageBase64,
            fileName,
          }
        : {
            name: cleanName,
            description: cleanDescription,
            isActive: Boolean(isActive),
            imageBase64,
            fileName,
          };

      const { res, data } = await postJson(endpoint, payload, "include");

      if (res.ok && data.success) {
        setStatus({
          type: "success",
          text:
            data.message ||
            (editingId
              ? "Category update ho gayi."
              : "Category add ho gayi."),
        });

        resetForm();
        await loadCategories();
      } else {
        setStatus({
          type: "error",
          text: data.message || "Operation complete nahi ho paya.",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        text: err?.message || "Server se connect nahi ho paya.",
      });
    } finally {
      setSaving(false);
    }
  };

  // Active / Hidden Toggle
  const handleToggleActive = async (cat) => {
    setStatus({ type: "", text: "" });

    try {
      const { res, data } = await postJson(
        `${API_BASE}/Admin/Categories.aspx/UpdateCategory`,
        {
          categoryId: Number(cat.CategoryId),
          name: cat.Name,
          description: cat.Description || "",
          isActive: !cat.IsActive,
          existingImageUrl: cat.ImageUrl || "",
          imageBase64: "",
          fileName: "",
        },
        "include"
      );

      if (res.ok && data.success) {
        setCategories((prev) =>
          prev.map((item) =>
            item.CategoryId === cat.CategoryId
              ? { ...item, IsActive: !cat.IsActive }
              : item
          )
        );

        setStatus({
          type: "success",
          text: "Status update ho gaya.",
        });
      } else {
        setStatus({
          type: "error",
          text: data.message || "Status update nahi ho paya.",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        text: err?.message || "Status update nahi ho paya.",
      });
    }
  };

  // Delete Category
  const handleDelete = async (categoryId) => {
    if (
      !window.confirm(
        "Kya aap is category ko permanently delete karna chahte hain?"
      )
    ) {
      return;
    }

    setStatus({ type: "", text: "" });

    try {
      const { res, data } = await postJson(
        `${API_BASE}/Admin/Categories.aspx/DeleteCategory`,
        { categoryId: Number(categoryId) },
        "include"
      );

      if (res.ok && data.success) {
        if (editingId === categoryId) {
          resetForm();
        }

        setCategories((prev) =>
          prev.filter((c) => c.CategoryId !== categoryId)
        );

        setStatus({
          type: "success",
          text: data.message || "Category delete ho gayi.",
        });
      } else {
        setStatus({
          type: "error",
          text: data.message || "Delete nahi ho paya.",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        text: err?.message || "Delete request fail ho gayi.",
      });
    }
  };

  // Search by Name and Description
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    if (!q) return categories;

    return categories.filter(
      (c) =>
        (c.Name || "").toLowerCase().includes(q) ||
        (c.Description || "").toLowerCase().includes(q)
    );
  }, [categories, search]);

  const activePreview =
    previewUrl ||
    resolveImageUrl(
      imageUrl,
      editingId ? `${editingId}-${imageUrl}` : imageUrl
    );

  return (
    <AdminLayout
      title="Categories"
      subtitle="Add, update, delete, and view floral categories"
    >
      {/* Status Message */}
      {status.text && (
        <div
          className={`mb-5 px-5 py-3.5 text-sm font-semibold border flex items-center justify-between gap-4 ${
            status.type === "success"
              ? "bg-emerald-50 text-emerald-900 border-emerald-200"
              : "bg-[#F9D9E2]/70 text-[#3D162C] border-[#E05A84]/40"
          }`}
        >
          <span className="break-all">{status.text}</span>

          <button
            type="button"
            onClick={() => setStatus({ type: "", text: "" })}
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider opacity-75 hover:opacity-100 shrink-0"
          >
            <X className="w-3.5 h-3.5" />
            Close
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">

        {/* Add / Update Form */}
        <form
          onSubmit={handleSubmit}
          className="xl:col-span-5 bg-white p-5 sm:p-6 border border-[#F3D5DF] space-y-5"
        >
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#F3D5DF]">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-[#3D162C] text-[#F9D9E2] flex items-center justify-center">
                {editingId ? <Pencil className="w-5 h-5" /> : <Flower2 className="w-5 h-5" />}
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-[#3D162C]">
                  {editingId ? "Update Category" : "Add Category"}
                </h2>

                <p className="text-xs text-[#6B4E5C]">
                  {editingId
                    ? `Editing #${editingId}`
                    : "New collection for bouquets & gifts"}
                </p>
              </div>
            </div>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="px-3 py-1.5 text-xs font-bold bg-[#FFF9F7] border border-[#F3D5DF] text-[#3D162C] hover:bg-[#F9D9E2]/60"
              >
                Cancel
              </button>
            )}
          </div>

          {/* Category Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D162C] mb-2">
              Category Name
            </label>

            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Bridal Bouquets"
              className="w-full h-12 px-4 bg-[#FFF9F7] border border-[#F3D5DF] text-sm outline-none focus:border-[#C89B4B]"
            />
          </div>

          {/* Category Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D162C] mb-2">
              Category Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter category description..."
              rows={3}
              className="w-full px-4 py-3 bg-[#FFF9F7] border border-[#F3D5DF] text-sm outline-none focus:border-[#C89B4B] resize-none"
            />
          </div>

          {/* Category Image */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#3D162C] mb-2">
              Category Image (JPG, PNG, WEBP - Max 5MB)
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="w-full text-xs text-[#6B4E5C] file:mr-4 file:py-2.5 file:px-4 file:border-0 file:text-xs file:font-bold file:bg-[#F9D9E2] file:text-[#3D162C] hover:file:bg-[#F3C5D2]"
            />

            {activePreview && (
              <div className="mt-3 relative h-36 overflow-hidden border border-[#F3D5DF] bg-[#FFF9F7]">
                <img
                  src={activePreview}
                  alt="Category Preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3D162C]/65 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-white">
                  <span className="font-serif text-sm font-bold truncate">
                    {name || "Category Preview"}
                  </span>
                  <span className="text-[10px] px-2.5 py-0.5 bg-white/20 backdrop-blur truncate max-w-[140px]">
                    {selectedFile ? selectedFile.name : "Uploaded"}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Active Status */}
          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 accent-[#3D162C]"
            />

            <span className="text-sm font-semibold text-[#3D162C]">
              Active &amp; visible on storefront
            </span>
          </label>

          {/* Submit */}
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-1.5 w-full py-3.5 bg-[#3D162C] text-white text-sm font-bold hover:bg-[#E05A84] transition disabled:opacity-60"
          >
            <Plus className="w-4 h-4" />
            {saving
              ? "Saving..."
              : editingId
              ? "Update Category"
              : "Save Category"}
          </button>
        </form>

        {/* All Categories */}
        <div className="xl:col-span-7 bg-white p-5 sm:p-6 border border-[#F3D5DF]">

          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#F3D5DF]">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#3D162C]">
                All Categories ({filtered.length})
              </h2>

              <p className="text-xs text-[#6B4E5C]">
                Edit, toggle status, or delete categories
              </p>
            </div>

            <div className="relative w-full sm:w-60">
              <Search className="w-4 h-4 text-[#6B4E5C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search category..."
                className="h-10 pl-9 pr-4 bg-[#FFF9F7] border border-[#F3D5DF] text-sm outline-none focus:border-[#C89B4B] w-full"
              />
            </div>
          </div>

          {loading ? (
            <p className="text-sm text-[#6B4E5C] py-10 text-center">
              Loading categories...
            </p>
          ) : filtered.length === 0 ? (
            <p className="text-sm text-[#6B4E5C] py-10 text-center">
              Koi category nahi mili. Left side se pehli category add karein.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {filtered.map((cat) => {
                const thumbSrc = resolveImageUrl(
                  cat.ImageUrl,
                  `${cat.CategoryId}-${cat.ImageUrl}`
                );

                return (
                  <div
                    key={cat.CategoryId}
                    className="group bg-[#FFF9F7] border border-[#F3D5DF] overflow-hidden flex flex-col"
                  >
                    <div className="relative h-44 overflow-hidden bg-white">
                      {thumbSrc ? (
                        <img
                          src={thumbSrc}
                          alt={cat.Name}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#3D162C] text-[#F9D9E2] flex items-center justify-center">
                          <Flower2 className="w-10 h-10" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3D162C]/50 via-transparent to-transparent" />
                      <button
                        type="button"
                        onClick={() => handleToggleActive(cat)}
                        className={`absolute top-3 right-3 px-3 py-1 text-[11px] font-bold transition ${
                          cat.IsActive
                            ? "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                            : "bg-stone-100 text-stone-700 border border-stone-300 hover:bg-stone-200"
                        }`}
                      >
                        {cat.IsActive ? "Active" : "Hidden"}
                      </button>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-lg font-bold text-[#3D162C] truncate">
                          {cat.Name}
                        </h3>
                        <p className="text-xs text-[#6B4E5C] mt-1 line-clamp-2 break-words">
                          {cat.Description || "No description available"}
                        </p>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#F3D5DF]">
                        <button
                          type="button"
                          onClick={() => startEdit(cat)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-white border border-[#C89B4B]/60 text-xs font-bold text-[#3D162C] hover:bg-[#3D162C] hover:text-white transition"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(cat.CategoryId)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-white border border-[#E05A84]/40 text-xs font-bold text-[#E05A84] hover:bg-[#E05A84] hover:text-white transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
