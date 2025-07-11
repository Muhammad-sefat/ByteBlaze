import { useState } from "react";
import { Link, Outlet, useLoaderData } from "react-router-dom";
import { MdBookmarkAdd } from "react-icons/md";
import { saveBlog } from "../Utilites/Index";

const Blog = () => {
  const blog = useLoaderData();
  const [index, setIndex] = useState(0);
  const {
    comments_count,
    title,
    public_reactions_count,
    published_at,
    reading_time_minutes,
  } = blog;
  const handleBtn = (blog) => {
    saveBlog(blog);
  };
  return (
    <div className="w-full px-6 md:px-12  py-16 mx-auto space-y-12 mt-12">
      <article className="space-y-8">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold md:tracking-tight md:text-5xl">
            {title}
          </h1>
          <div className="flex flex-col items-start justify-between w-full md:flex-row md:items-center dark:text-gray-600">
            <p className="text-sm">
              {reading_time_minutes} min read •{" "}
              {new Date(published_at).toDateString()}
            </p>

            <p className="flex-shrink-0 mt-3 text-sm md:mt-0">
              {comments_count} comments • {public_reactions_count} views
            </p>
          </div>
        </div>
        {/* tabs */}
        <div className="flex items-center gap-5 overflow-x-auto overflow-y-hidden sm:justify-start flex-nowrap">
          <Link
            to={""}
            onClick={() => setIndex(0)}
            className={`flex items-center flex-shrink-0 px-4 py-3 space-x-3 border border-purple-500 rounded-lg hover:bg-purple-500 hover:text-white ${
              index === 0 ? "bg-purple-500 text-white border-purple-500" : ""
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
            <span className="text-lg font-bold">Content</span>
          </Link>
          <Link
            to={"author"}
            onClick={() => setIndex(1)}
            className={`flex items-center flex-shrink-0 px-4 py-3 space-x-3 border border-purple-600 rounded-lg hover:bg-purple-600 hover:text-white ${
              index === 1 ? "bg-purple-600 text-white border-purple-600" : ""
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
            </svg>
            <span className="text-lg font-bold">Author</span>
          </Link>
          <div
            onClick={() => handleBtn(blog)}
            className="border border-purple-600 hover:bg-purple-500 hover:text-white p-3 rounded-full ml-2 hover:scale-105 transform transition-all duration-200 ease-in-out cursor-pointer"
          >
            <MdBookmarkAdd size={25}></MdBookmarkAdd>
          </div>
        </div>
        <Outlet></Outlet>
      </article>
    </div>
  );
};

export default Blog;
