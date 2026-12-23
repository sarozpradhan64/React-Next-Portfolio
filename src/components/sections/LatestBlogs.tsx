import React from "react";
import BlogCard from "@/components/cards/BlogCard";
import { BlogPost } from "@/types/blog";
import RevealOnScroll from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import ViewAllLink from "../elements/ViewAllLink";

const TARGET_SLUGS = [
  "deploy-django-app-in-ubuntu-server-with-gunicorn-and-nginx",
  "how-to-apply-multi-level-has-query-in-laravel",
  "add-snserial-numberextra-column-in-react-tables-v7",
];

const FALLBACK_BLOGS: BlogPost[] = [
  {
    title: "Deploy Django app in Ubuntu Server with Gunicorn and Nginx",
    slug: "deploy-django-app-in-ubuntu-server-with-gunicorn-and-nginx",
    thumbnail: "1761985724_Deploy Django app in Ubuntu Server with Gunicorn and Nginx.png",
    post_category_id: 9,
    thumbnail_path:
      "https://blazecodes.sarojpradhan.com.np/storage/posts/thumbnails/1761985724_Deploy Django app in Ubuntu Server with Gunicorn and Nginx.png",
    detail:
      "https://blazecodes.sarojpradhan.com.np/deploy-django-app-in-ubuntu-server-with-gunicorn-and-nginx",
    post_category: {
      id: 9,
      title: "DevOps & Django",
      slug: "web-development",
    },
  },
  {
    title: "How to apply Multi-level has() query in Laravel",
    slug: "how-to-apply-multi-level-has-query-in-laravel",
    thumbnail: "multi-level-has-query-in-laravel.png",
    post_category_id: 11,
    thumbnail_path:
      "https://blazecodes.sarojpradhan.com.np/storage/posts/thumbnails/multi-level-has-query-in-laravel.png",
    detail:
      "https://blazecodes.sarojpradhan.com.np/how-to-apply-multi-level-has-query-in-laravel",
    post_category: {
      id: 11,
      title: "Laravel Optimization",
      slug: "laravel",
    },
  },
  {
    title: "Add S.N (Serial Number) / Extra Column in React-Tables V7",
    slug: "add-snserial-numberextra-column-in-react-tables-v7",
    thumbnail: "add-snserial-numberextra-column-in-react-tables-v7.png",
    post_category_id: 10,
    thumbnail_path:
      "https://blazecodes.sarojpradhan.com.np/storage/posts/thumbnails/add-snserial-numberextra-column-in-react-tables-v7.png",
    detail:
      "https://blazecodes.sarojpradhan.com.np/add-snserial-numberextra-column-in-react-tables-v7",
    post_category: {
      id: 10,
      title: "React.js",
      slug: "reactjs",
    },
  },
];

interface LatestBlogsProps {
  blogs: BlogPost[];
}

const LatestBlogs: React.FC<LatestBlogsProps> = ({ blogs }) => {
  // Filter or match the 3 production-level engineering articles from blazecodes
  const latestBlogs = TARGET_SLUGS.map((slug, idx) => {
    const found = blogs?.find((b) => b.slug.toLowerCase() === slug.toLowerCase());
    return found || FALLBACK_BLOGS[idx];
  });

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="flex-1">
            <SectionTitle title={"Technical Articles & Guides"} />
            <p className="text-slate-400 text-lg">
              Engineering deep-dives, backend query optimization, and DevOps deployment guides.
            </p>
          </div>

          <ViewAllLink
            href="https://blazecodes.sarojpradhan.com.np"
            target="_blank"
          >
            View All Articles on BlazeCodes
          </ViewAllLink>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {latestBlogs.map((blog, index) => (
            <RevealOnScroll key={index} revealGroupName="home-blog-card">
              <BlogCard blog={blog} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestBlogs;
