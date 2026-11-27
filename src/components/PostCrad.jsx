import { Link } from "react-router-dom";

const API_ORIGIN = "https://blogify-oquvchi.vercel.app";
const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80";

const resolveImage = (src) => {
  if (!src || typeof src !== "string") return DEFAULT_IMAGE;
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  return `${API_ORIGIN}${src.startsWith("/") ? "" : "/"}${src}`;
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

function PostCard({ icon, image, title, description, post }) {
  const item = post || {};
  const postId = item.id || item._id || "";
  const cardTitle = item.title || title || "Untitled Post";
  const cardDescription =
    item.description || item.excerpt || item.content || description || "";
  const rawImg = item.image || image || (typeof icon === "string" ? icon : "");
  const imgSrc = resolveImage(rawImg);
  const categoryName = getCategoryName(item.category || item.tag);
  const dateLabel = formatDate(item.createdAt || item.date);

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-100 bg-white p-3 shadow-sm transition hover:shadow-md">
      <div>
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-100">
          <img
            src={imgSrc}
            alt={cardTitle}
            onError={(e) => {
              if (e.currentTarget.src !== DEFAULT_IMAGE) {
                e.currentTarget.src = DEFAULT_IMAGE;
              }
            }}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-indigo-600 px-3 py-1 text-[11px] font-medium text-white shadow-sm">
            {categoryName}
          </span>
        </div>

        <div className="px-2 pt-3">
          <div className="flex h-4 items-center gap-1.5 text-xs text-slate-400">
            <svg
              className="h-3.5 w-3.5 shrink-0 text-slate-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
            </svg>
            <span className="truncate">{dateLabel}</span>
          </div>

          <h3 className="mt-2 h-6 overflow-hidden text-ellipsis whitespace-nowrap text-base font-bold text-slate-900">
            {cardTitle}
          </h3>

          <p className="mt-1.5 line-clamp-2 h-10 overflow-hidden text-xs leading-5 text-slate-500">
            {cardDescription}
          </p>
        </div>
      </div>

      <div className="mt-4 flex h-6 items-center px-2">
        {postId ? (
          <Link
            to={`/posts/${postId}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:text-indigo-800"
          >
            <span>Read more</span>
            <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
            <span>Read more</span>
            <span aria-hidden="true">→</span>
          </span>
        )}
      </div>
    </article>
  );
}

export default PostCard;
