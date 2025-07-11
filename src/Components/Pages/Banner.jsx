import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { Link } from "react-router-dom";

const Banner = () => {
  const leftBtnRef = useRef(null);
  const rightBtnRef = useRef(null);
  const bottomTextRef = useRef(null);

  useGSAP(() => {
    gsap.from(leftBtnRef.current, {
      x: -100,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      delay: 0.3,
    });

    gsap.from(rightBtnRef.current, {
      x: 100,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out",
      delay: 0.3,
    });
    gsap.from(bottomTextRef.current, {
      y: 200,
      opacity: 0,
      duration: 1.6,
      ease: "power4.out",
      delay: 0.3,
    });
  }, []);

  return (
    <div className="hero-content text-center pointer-events-auto mb-8">
      <div className="max-w-lg">
        <h1 ref={bottomTextRef} className="text-5xl font-bold">
          Welcome to{" "}
          <span className="text-5xl bg-300% font-bold bg-gradient-to-r from-primary via-blue-500 to-secondary text-transparent bg-clip-text animate-gradient">
            ByteBlaze
          </span>
        </h1>
        <p className="py-6">
          ByteBlaze is the bridge between the complex world of technology and
          the curious minds eager to understand it
        </p>
        <div className="flex gap-2 justify-center">
          <Link
            ref={leftBtnRef}
            to={"/blogs"}
            className="relative inline-block px-4 py-2 font-medium group cursor-pointer z-10"
          >
            <span className="pointer-events-none absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-primary group-hover:-translate-x-0 group-hover:-translate-y-0"></span>
            <span className="pointer-events-none absolute inset-0 w-full h-full bg-white border-2 border-secondary group-hover:bg-secondary"></span>
            <span className="relative text-primary group-hover:text-white">
              Read Blogs
            </span>
          </Link>

          <Link
            ref={rightBtnRef}
            to={"/bookmarks"}
            className="relative inline-block px-4 py-2 font-medium group cursor-pointer z-10"
          >
            <span className="pointer-events-none absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-primary group-hover:-translate-x-0 group-hover:-translate-y-0 cursor-pointer"></span>
            <span className="pointer-events-none absolute inset-0 w-full h-full bg-white border-2 border-secondary group-hover:bg-secondary cursor-pointer  "></span>
            <span className="relative text-primary group-hover:text-white">
              Bookmarks
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Banner;
