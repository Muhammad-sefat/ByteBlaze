import { useLoaderData, useNavigation } from "react-router-dom";
import BlogCard from "./BlogCard";
import Loader from "./Loader";

const Blogs = () => {
  const blogs = useLoaderData();
  const navigation = useNavigation();
  if (navigation.state === "loading") return <Loader></Loader>;
  return (
    <section className="py-5 mt-16">
      <div className="container px-6 md:px-10 space-y-6">
        <a
          rel="noopener noreferrer"
          href="#"
          className="block max-w-sm gap-3 mx-auto sm:max-w-full group lg:grid lg:grid-cols-12 border border-primary rounded-lg p-5"
        >
          <img
            src={blogs[0].cover_image}
            className="object-cover w-full h-64 rounded sm:h-96 lg:col-span-7 dark:bg-gray-500"
          />
          <div className="p-6 space-y-2 lg:col-span-5">
            <h3 className="text-2xl font-semibold sm:text-4xl group-hover:underline group-focus:underline">
              {blogs[0].title}
            </h3>
            <span className="text-xs dark:text-gray-600">
              {new Date(blogs[0].published_at).toDateString()}
            </span>
            <p>{blogs[0].description}</p>
          </div>
        </a>
        <div className="grid justify-center grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog}></BlogCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;
