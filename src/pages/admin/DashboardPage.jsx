import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const initialPosts = [
  {
    id: 1,
    title: "The Future of Web Development",
    category: "Development",
    date: "2026-11-20",
    status: "Published",
  },
  {
    id: 2,
    title: "Mastering Productivity",
    category: "Lifestyle",
    date: "2026-11-18",
    status: "Published",
  },
  {
    id: 3,
    title: "Design Principles That Matter",
    category: "Design",
    date: "2026-11-15",
    status: "Published",
  },
  {
    id: 4,
    title: "Building Scalable Applications",
    category: "Architecture",
    date: "2026-11-12",
    status: "Draft",
  },
];

function DashboardPage() {
  const [posts, setPosts] = useState(initialPosts);
  const navigate = useNavigate();

  const handleDelete = (id) => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_auth");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      {/* Chap Sidebar */}
      <aside className="flex w-60 shrink-0 flex-col justify-between border-r border-slate-200 bg-white p-4">
        <div>
          <div className="flex items-center justify-between px-2 py-2">
            <Link to="/" className="text-lg font-bold text-slate-900">
              Blogify
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="text-xs text-slate-400 hover:text-red-500"
              title="Chiqish"
            >
              Chiqish
            </button>
          </div>

          <nav className="mt-6 flex flex-col gap-1">
            <Link
              to="/admin"
              className="flex items-center gap-2.5 rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-900"
            >
              <span>Dashboard</span>
            </Link>
            <Link
              to="/posts"
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              <span>Posts</span>
            </Link>
            <Link
              to="/admin/create"
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
            >
              <span>+ Create Post</span>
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

      {/* Asosiy qism */}
      <main className="flex-1 p-6 md:p-8">
        <div className="mx-auto max-w-6xl">
          {/* Sarlavha */}
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
            <p className="mt-1 text-sm text-slate-500">
              Welcome back! Here's an overview of your blog.
            </p>
          </div>

          {/* 4 ta statistika kartasi */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <p className="text-xs font-medium text-slate-500">Total Posts</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">24</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <p className="text-xs font-medium text-slate-500">Categories</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">6</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <p className="text-xs font-medium text-slate-500">Total Views</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">12.5K</p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
              <p className="text-xs font-medium text-slate-500">Comments</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">1.2K</p>
            </div>
          </div>

          {/* Recent Posts jadvali */}
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-900">
                Recent Posts
              </h2>
              <Link
                to="/admin/create"
                className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
              >
                + Create Post
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                    <th className="py-3 pr-4">Title</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="py-3 pl-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {posts.map((post) => (
                    <tr key={post.id} className="hover:bg-slate-50/70">
                      <td className="py-3.5 pr-4 font-medium text-slate-900">
                        {post.title}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">
                        {post.category}
                      </td>
                      <td className="px-4 py-3.5 text-slate-500">
                        {post.date}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            post.status === "Published"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {post.status}
                        </span>
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <div className="inline-flex items-center gap-3 text-xs font-medium">
                          <Link
                            to="/admin/create"
                            className="text-indigo-600 hover:underline"
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDelete(post.id)}
                            className="text-rose-600 hover:underline"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;
