import { useEffect, useState } from "react";
import PostCard from "../../components/PostCrad";

const API_BASE = "https://blogify-oquvchi.vercel.app/api";
const CATEGORIES = ["All", "Technology", "Productivity", "Design"];

function PostsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_BASE}/posts`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Postlarni yuklab bo‘lmadi");
        }
        return res.json();
      })
      .then((data) => {
        const list = Array.isArray(data) ? data : data.posts || data.data || [];
        setPosts(list);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Ma'lumotlarni olishda xatolik yuz berdi.");
        setLoading(false);
      });
  }, []);

  const filteredPosts = posts.filter((post) => {
    const query = search.trim().toLowerCase();
    const categoryName = (
      typeof post.category === "object"
        ? post.category?.name || ""
        : post.category || ""
    ).trim();

    const matchesCategory =
      selectedCategory === "All" ||
      categoryName.toLowerCase() === selectedCategory.toLowerCase();

    if (!matchesCategory) return false;
    if (!query) return true;

    const title = (post.title || "").toLowerCase();
    const text = (
      post.description ||
      post.excerpt ||
      post.content ||
      ""
    ).toLowerCase();

    return (
      title.includes(query) ||
      text.includes(query) ||
      categoryName.toLowerCase().includes(query)
    );
  });

  const visiblePosts = filteredPosts.slice(0, 6);

  return (
    <>
      <section className="bg-gradient-to-br from-indigo-50 via-violet-50 to-white">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 md:text-5xl">
            Explore Our Posts
          </h1>
          <p className="mt-4 text-slate-500">
            Discover amazing content from talented writers across various topics
          </p>

          <div className="relative mx-auto mt-8 max-w-md">
            <svg
              className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search posts..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 flex flex-wrap items-center justify-center gap-6">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`text-sm font-medium transition ${
                    isActive
                      ? "font-semibold text-indigo-600 underline underline-offset-8"
                      : "text-slate-400 hover:text-slate-700"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {loading ? (
            <p className="text-center text-sm text-slate-500">Yuklanmoqda...</p>
          ) : error ? (
            <p className="text-center text-sm text-red-500">{error}</p>
          ) : visiblePosts.length === 0 ? (
            <p className="text-center text-sm text-slate-500">
              Hech qanday post topilmadi.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePosts.map((post) => (
                <PostCard
                  key={post.id || post._id}
                  post={post}
                  image={post.image}
                  title={post.title}
                  description={post.description || post.content}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default PostsPage;
