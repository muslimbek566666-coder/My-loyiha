// import { Link } from "react-router-dom";
// import heroImg from "../../assets/images/hero-illustration.svg";

// import flash from "../../assets/images/flash.svg";
// import secure from "../../assets/images/secure.svg";
// import setting from "../../assets/images/setting.svg";
// import WhyChooseCard from "../../components/WhyChooseCard";
// import PostCrad from "../../components/PostCrad";

// //icons
// // import { FaArrowRight } from "react-icons/fa";

// const features = [
//   {
//     icon: flash,
//     title: "Fast",
//     description:
//       "Lightning-fast performance with modern web technologies for the best reading experience.",
//   },
//   {
//     icon: secure,
//     title: "Secure",
//     description:
//       "Your data is protected with industry-standard security practices and encryption.",
//   },
//   {
//     icon: setting,
//     title: "Easy to Manage",
//     description:
//       "Intuitive admin dashboard makes content management effortless and enjoyable.",
//   },
// ];

// function HomePage() {
//   return (
//     <>
//       <section className="bg-gradient-to-br from-indigo-50 via-violet-50 to-white">
//         <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
//           <div>
//             <h1 className="text-5xl font-extrabold leading-tight text-slate-900 md:text-6xl">
//               Create, Read,
//               <br />
//               <span className="text-indigo-600">Inspire.</span>
//             </h1>
//             <p className="mt-6 max-w-md text-lg text-slate-500">
//               Discover stories written by amazing people. Share your knowledge
//               and inspire others with your unique perspective.
//             </p>

//             <div className="mt-8 flex flex-wrap gap-4">
//               <Link
//                 to="/posts"
//                 className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 font-medium text-white shadow-lg shadow-indigo-200 transition hover:opacity-90"
//               >
//                 Explore Posts →
//               </Link>
//               <Link
//                 to="/login"
//                 className="rounded-xl border border-slate-200 bg-white px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-50"
//               >
//                 Get Started
//               </Link>
//             </div>
//           </div>

//           <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-indigo-100">
//             <img
//               src={heroImg}
//               alt="Hero illustration"
//               className="w-146 h-82.125"
//             />
//           </div>
//         </div>
//       </section>
//       <section className="bg-white py-20">
//         <div className="mx-auto max-w-5xl px-6">
//           <div className="text-center">
//             <h2 className="text-3xl font-bold text-slate-900">
//               Why Choose Blogify?
//             </h2>
//             <p className="mx-auto mt-4 max-w-md text-sm text-slate-500">
//               Built with modern technologies and best practices to provide the
//               best blogging experience.
//             </p>
//           </div>

//           <div className="mt-12 grid gap-6 md:grid-cols-3">
//             {features.map((item) => (
//               <WhyChooseCard key={item.title} {...item} />
//             ))}
//           </div>
//         </div>
//       </section>
//       <section className="bg-white py-20">
//         <div className="mx-auto max-w-5xl px-6">
//           <div className="flex items-center justify-between">
//             <div className="flex flex-col gap-0">
//               <h2 className="text-3xl font-bold text-slate-900">
//                 Latest Posts
//               </h2>
//               <p className="mx-auto mt-0.5 max-w-md text-sm text-slate-500">
//                 Check out our most recent articles
//               </p>
//             </div>
//             <div className="flex">
//               <button>View All</button>
//             </div>
//           </div>

//           <div className="mt-12 grid gap-6 md:grid-cols-3">
//             {features.map((item) => (
//               <PostCrad key={item.title} {...item} />
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// export default HomePage;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroImg from "../../assets/images/hero-illustration.svg";

import flash from "../../assets/images/flash.svg";
import secure from "../../assets/images/secure.svg";
import setting from "../../assets/images/setting.svg";
import WhyChooseCard from "../../components/WhyChooseCard";
import PostCrad from "../../components/PostCrad";

const API_BASE = "https://blogify-oquvchi.vercel.app/api";

const features = [
  {
    icon: flash,
    title: "Fast",
    description:
      "Lightning-fast performance with modern web technologies for the best reading experience.",
  },
  {
    icon: secure,
    title: "Secure",
    description:
      "Your data is protected with industry-standard security practices and encryption.",
  },
  {
    icon: setting,
    title: "Easy to Manage",
    description:
      "Intuitive admin dashboard makes content management effortless and enjoyable.",
  },
];

function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/posts`)
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : data.posts || data.data || [];
        setPosts(list.slice(0, 3));
        setLoading(false);
      })
      .catch((err) => {
        console.error("Postlarni olishda xatolik:", err);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <section className="bg-gradient-to-br from-indigo-50 via-violet-50 to-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <div>
            <h1 className="text-5xl font-extrabold leading-tight text-slate-900 md:text-6xl">
              Create, Read,
              <br />
              <span className="text-indigo-600">Inspire.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-slate-500">
              Discover stories written by amazing people. Share your knowledge
              and inspire others with your unique perspective.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/posts"
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 font-medium text-white shadow-lg shadow-indigo-200 transition hover:opacity-90"
              >
                Explore Posts →
              </Link>
              <Link
                to="/login"
                className="rounded-xl border border-slate-200 bg-white px-6 py-3 font-medium text-slate-900 transition hover:bg-slate-50"
              >
                Get Started
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-indigo-100">
            <img
              src={heroImg}
              alt="Hero illustration"
              className="w-146 h-82.125"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900">
              Why Choose Blogify?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-slate-500">
              Built with modern technologies and best practices to provide the
              best blogging experience.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((item) => (
              <WhyChooseCard key={item.title} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-0">
              <h2 className="text-3xl font-bold text-slate-900">
                Latest Posts
              </h2>
              <p className="mt-0.5 max-w-md text-sm text-slate-500">
                Check out our most recent articles
              </p>
            </div>
            <div className="flex">
              <Link to="/posts">View All</Link>
            </div>
          </div>

          {loading ? (
            <p className="mt-12 text-sm text-slate-500">Yuklanmoqda...</p>
          ) : (
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <PostCrad key={post.id || post._id} post={post} {...post} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default HomePage;
