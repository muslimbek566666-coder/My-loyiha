import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const categories = [
  "Development",
  "Lifestyle",
  "Design",
  "Architecture",
  "Technology",
];

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [imageName, setImageName] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageName(file.name);
    }
  };

  const handlePublish = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setMessage("Post Title va Content maydonlarini to‘ldiring.");
      return;
    }

    setMessage("Post saqlandi!");
    setTimeout(() => {
      navigate("/admin");
    }, 500);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_auth");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <aside className="flex w-60 shrink-0 flex-col justify-between border-r border-slate-200 bg-white p-4">
        <div>
          <div className="flex items-center justify-between px-2 py-2">
            <div>
              <Link to="/" className="text-lg font-bold text-slate-900">
                Blogify
              </Link>
              <p className="text-xs text-slate-400">Admin Panel</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="text-xs text-slate-400 hover:text-red-500"
            >
              Chiqish
            </button>
          </div>

          <nav className="mt-6 flex flex-col gap-1">
            <Link
              to="/admin"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              Dashboard
            </Link>
            <Link
              to="/posts"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              Posts
            </Link>
            <Link
              to="/admin/create"
              className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-900"
            >
              + Create Post
            </Link>
          </nav>
        </div>

        <div className="border-t border-slate-100 pt-3">
          <Link
            to="/"
            className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-800"
          >
            ← Back to Home
          </Link>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-8">
        <form onSubmit={handlePublish} className="mx-auto max-w-5xl">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Create New Post
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Fill in the details to create a new blog post.
            </p>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="space-y-5 lg:col-span-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <label
                  htmlFor="postTitle"
                  className="block text-sm font-medium text-slate-800"
                >
                  Post Title
                </label>
                <input
                  id="postTitle"
                  type="text"
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    setMessage("");
                  }}
                  placeholder="Enter post title..."
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <label
                  htmlFor="postContent"
                  className="block text-sm font-medium text-slate-800"
                >
                  Content
                </label>
                <textarea
                  id="postContent"
                  rows={10}
                  value={content}
                  onChange={(e) => {
                    setContent(e.target.value);
                    setMessage("");
                  }}
                  placeholder="Write your post content here..."
                  className="mt-2 w-full resize-none rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="space-y-5">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="text-sm font-semibold text-slate-900">
                  Post Settings
                </h2>
                <label
                  htmlFor="category"
                  className="mt-4 block text-xs font-medium text-slate-700"
                >
                  Category
                </label>
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:bg-white"
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h2 className="text-sm font-semibold text-slate-900">
                  Featured Image
                </h2>
                <label
                  htmlFor="featuredImage"
                  className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center transition hover:border-indigo-400 hover:bg-indigo-50/30"
                >
                  <span className="text-xs font-medium text-slate-700">
                    {imageName || "Click to upload or drag and drop"}
                  </span>
                  <span className="mt-1 text-[11px] text-slate-400">
                    PNG, JPG or WebP
                  </span>
                  <input
                    id="featuredImage"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>

              {message && (
                <p className="text-xs font-medium text-indigo-600">{message}</p>
              )}

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Publish Post
                </button>
                <Link
                  to="/admin"
                  className="rounded-lg px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </Link>
              </div>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}

export default CreatePost;
