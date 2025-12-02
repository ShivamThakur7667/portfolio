import img1 from "../../assets/images/blog/blog-1.jpg";
import img2 from "../../assets/images/blog/blog-2.jpg";
import img3 from "../../assets/images/blog/blog-3.jpg";
import img4 from "../../assets/images/blog/blog-4.jpg";
import img5 from "../../assets/images/blog/blog-5.jpg";
import img6 from "../../assets/images/blog/blog-6.jpg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import MonoBlog from "./MonoBlog";
import "swiper/css";
import "swiper/css/pagination";
import "./blog.css";

// Breakpoints for swiperJS
const custom_breakpoints = {
  640: {
    slidesPerView: 2,
    spaceBetween: 15,
  },
  768: {
    slidesPerView: 3,
    spaceBetween: 15,
  },
  1220: {
    slidesPerView: 4,
    spaceBetween: 24,
  },
};

const blogData = [
  {
    id: 1,
    image: img1,
    date: "22 Oct, 2023",
    comments: 246,
    title: "MERN Stack Authentication Explained: JWT, Refresh Tokens & Secure Login Flow",
    linkto: "google.com",
  },
  {
    id: 2,
    image: img2,
    date: "15 Dec, 2023",
    comments: 246,
    title: "A Complete Beginner’s Guide to Building REST APIs with Node.js & Express (MERN + Backend)",
    link: "#!",
  },
  {
    id: 3,
    image: img3,
    date: "12 Jan, 2024",
    comments: 246,
    title: "Understanding Time & Space Complexity With Real Code Examples",
    link: "#!",
  },
  {
    id: 4,
    image: img4,
    date: "2 Mar, 2024",
    comments: 246,
    title: "Responsive websits: Adapting to All Devices Seamlessly",
    link: "#!",
  },
  {
    id: 5,
    image: img5,
    date: "16 jun, 2024",
    comments: 246,
    title: "How to Choose the Right Data Structure",
    link: "#!",
  },
  {
    id: 6,
    image: img6,
    date: "1 Sep, 2025",
    comments: 246,
    title: "Understanding React Re-rendering: Why Your Components Render & How to Prevent Unnecessary Renders",
    link: "#!",
  },
];

const Blog = () => {
  return (
    <div className="content py-25 px-2 relative" id="blog">
      <div className="max-w-135 text-center mx-auto pb-17.5">
        <p className="section-title pb-6">Blog</p>
        <p className="text-xs xs:text-[16px] md:text-lg text-gray-400">
          Explore my blog where I share insights on full-stack development,
          system design, JavaScript frameworks, backend engineering, databases,
          and my journey of becoming a better software engineer.
        </p>
      </div>
      <Swiper
        grabCursor={true}
        breakpoints={custom_breakpoints}
        pagination={{ clickable: true }}
        modules={[Pagination]}
      >
        {blogData?.map((data, index) => (
          <SwiperSlide
            key={index}
            className="mb-10" /* pagination margin bottom to 40px */
            style={{ backgroundColor: "rgba(0,0,0,0)" }}
          >
            <MonoBlog data={data} key={index} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};
export default Blog;