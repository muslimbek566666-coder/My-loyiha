import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PostCard from "../../components/postCrad";

const API_BASE = "https://blogify-oquvchi.vercel.app/api";
const API_ORIGIN = "https://blogify-oquvchi.vercel.app";
const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80";

const resolveImage = (src) => {
  if (!src) return DEFAULT_IMAGE;
  if (typeof src === "object") {
    src = src.url || src.src || src.image || "";
  }
  if (typeof src !== "string" || !src.trim()) return DEFAULT_IMAGE;

  const clean = src.trim();
  if (
    clean.startsWith("http://") ||
    clean.startsWith("https://") ||
    clean.startsWith("data:image/")
  ) {
    return clean;
  }

  const prefix = clean.startsWith("/") ? "" : "/";
  return API_ORIGIN + prefix + clean;
};

const getCategoryName = (category) => {
  if (!category) return "Technology";
  if (typeof category === "object" && category.name) return category.name;
  return String(category);
};

const formatDate = (dateValue) => {
  if (!dateValue) return "Nov 20, 2025";
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return String(dateValue);
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

function DetailPostPsge() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    window.scrollTo(0, 0);

    fetch(API_BASE + "/posts")
      .then((res) => {
        if (!res.ok) throw new Error("Postni yuklab bo‘lmadi");
        return res.json();
      })
      .then((data) => {
        const list = Array.isArray(data) ? data : data.posts || data.data || [];

        const found =
          list.find((item) => String(item.id || item._id) === String(id)) ||
          list[0] ||
          null;

        const currentId = found ? String(found.id || found._id) : "";
        const others = list
          .filter((item) => String(item.id || item._id) !== currentId)
          .slice(0, 3);

        setPost(found);
        setRelatedPosts(others);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Post ma'lumotlarini yuklashda xatolik yuz berdi.");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16 text-center text-sm text-slate-500">
        Yuklanmoqda...
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-16 text-center">
        <p className="text-sm text-red-500">{error || "Post topilmadi."}</p>
        <Link
          to="/posts"
          className="mt-4 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-800"
        >
          ← Back to Posts
        </Link>
      </div>
    );
  }

  const title = post.title || "The Future of Web Development";
  const category = getCategoryName(post.category || post.tag);
  const dateText = formatDate(post.createdAt || post.date);
  const authorName =
    typeof post.author === "object"
      ? post.author?.name || "Blogify Team"
      : post.author || "Blogify Team";

  const rawPostImg =
    post.image || post.coverImage || post.thumbnail || post.img || "";
  const imgSrc = resolveImage(rawPostImg);

  const contentText =
    post.content ||
    post.description ||
    post.excerpt ||
    "Full article content is loading...";

  const paragraphs = String(contentText)
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article className="bg-white py-10">
      <div className="mx-auto max-w-3xl px-6">
        <Link
          to="/posts"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-slate-800"
        >
          <span>←</span>
          <span>Back to Posts</span>
        </Link>

        <div className="mt-6">
          <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
            {category}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-slate-100 pb-6 text-xs text-slate-400">
          <span>{authorName}</span>
          <span>•</span>
          <span>{dateText}</span>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-100 bg-slate-100">
          <img
            src={imgSrc}
            alt={title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = DEFAULT_IMAGE;
            }}
            className="aspect-[16/9] w-full object-cover object-center"
          />
        </div>

        <div className="mt-8 space-y-5 text-sm leading-7 text-slate-600 sm:text-base">
          {paragraphs.map((block, index) => {
            const isShortHeading =
              block.length < 70 && !block.endsWith(".") && index > 0;
            if (isShortHeading) {
              return (
                <h2
                  key={index}
                  className="pt-2 text-lg font-bold text-slate-900"
                >
                  {block}
                </h2>
              );
            }
            return <p key={index}>{block}</p>;
          })}
        </div>
      </div>

      {relatedPosts.length > 0 && (
        <section className="mx-auto mt-16 max-w-6xl border-t border-slate-100 px-6 pt-12">
          <h2 className="mb-6 text-xl font-bold text-slate-900">
            Related Posts
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((item) => (
              <PostCard
                key={item.id || item._id}
                post={item}
                image={item.image || item.coverImage || item.thumbnail}
                title={item.title}
                description={item.description || item.content}
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export default DetailPostPsge;
