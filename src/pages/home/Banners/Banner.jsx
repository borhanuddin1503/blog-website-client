import React from "react";
import manpic from "/images/blog2.png"; 

const Banner = () => {
  return (
    <section
      className="relative py-20 md:py-32 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/banner.png.png')" }} 
    >

      {/* decorative soft circle (optional) */}
      <div className="hidden md:block absolute -left-20 top-10 w-80 h-80 rounded-full bg-primary/20 blur-3xl z-0"></div>

      {/* content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* TEXT */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight text-white">
            Explore Ideas, Learn, and Grow
          </h1>

          <p className="mt-4 md:mt-6 text-white/90 text-base md:text-lg max-w-xl">
            Dive into thoughtful articles, practical tutorials, and inspiring stories that help you build skills and spark creativity.
            Join a community of curious minds — read, learn, and create every day.
          </p>


          {/* buttons */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <a
              href="/allBlogs"
              className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-lg bg-white text-black font-semibold shadow-lg transform transition hover:-translate-y-1"
            >
              Read Latest Posts
            </a>

            <a
              href="/addBlog"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-white/25 text-white font-medium bg-transparent hover:bg-white/10 transition"
            >
              Start Writing
            </a>
          </div>
        </div>

        {/* IMAGE */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <img
            src={manpic}
            alt="happy reader"
            className="w-56 md:w-120 transform transition hover:scale-105 duration-300"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;
