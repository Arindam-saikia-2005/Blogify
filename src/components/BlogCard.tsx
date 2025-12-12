"use client";

import { Loader2, Share2 } from "lucide-react";
import { GoHeart } from "react-icons/go";
import { MdMessage } from "react-icons/md";
import React from "react";
import { BlogType } from "@/app/page";
import axios from "axios";
import { toast } from "sonner";
import Link from "next/link";

interface BlogCardProps {
  blog: BlogType;
}

export function timeAgo(dateString: string) {
  const date = new Date(dateString);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  const intervals: Record<string, number> = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60,
  };

  for (const [unit, value] of Object.entries(intervals)) {
    const count = Math.floor(seconds / value);
    if (count >= 1) {
      return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(
        -count,
        unit as Intl.RelativeTimeFormatUnit
      );
    }
  }

  return "just now";
}

export default function BlogCard({ blog }: BlogCardProps) {
  const [isLike, setIsLike] = React.useState(false);

  const likeUnlikeBlog = async (id: string) => {
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/likeUnlike-blog/${id}`
      );
      setIsLike((prev) => !prev);
    } catch (error: any) {
      console.error("Error while liking the blog", error.message);
    }
  };

  function handleLike(slug: string) {
    try {
      navigator.clipboard.writeText(
        `${process.env.NEXT_PUBLIC_API_URL}/blog/${slug}`
      );
      toast.success("link copied successfully");
    } catch (error) {
      console.log("Error while coping the text", error);
    }
  }

  return (
    <div className="w-[320px] h-[350px] dark:bg-zinc-900 bg-white text-black dark:text-neutral-200 rounded-2xl shadow-lg overflow-hidden flex flex-col justify-center border border-zinc-700">
      <div className="flex items-center gap-3 p-3">
        <img
          loading="lazy"
          src={blog.img}
          alt="author"
          className="w-10 m-3 h-10 rounded-full object-cover"
        />
      </div>

      <div className="flex-1 px-3">
        <a href={`/singleBlog/${blog._id}`}>
          <h2 className="text-lg font-bold leading-tight mb-2 line-clamp-2">
            {blog.title}
          </h2>
        </a>
      </div>

      <div className="flex flex-col">
        <p className="text-xs text-gray-400">{timeAgo(blog.createdAt)}</p>
      </div>

      <div className="relative  h-40 m-1">
        <a href={`/singleBlog/${blog._id}`}>
          <img
            src={blog.img || "/placeholder.png"}
            alt="blog thumbnail"
            className="w-full rounded-md h-full object-cover"
          />
        </a>
      </div>

      {/* Footer */}
      <div className="flex items-center  justify-end px-4 py-3 border-t border-zinc-700 text-gray-400 text-sm">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1 cursor-pointer hover:text-pink-500">
            <GoHeart
              className={`cursor-pointer ${
                isLike ? "text-red-500" : "text-gray-400"
              }`}
              onClick={() => likeUnlikeBlog(blog._id)}
            />
          </div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-green-500">
            <Link href={`/singleBlog/${blog._id}`}>
              <MdMessage />
            </Link>
          </div>
          <div>
            <Share2
              onClick={() => handleLike(blog.slug)}
              className="cursor-pointer hover:text-blue-500"
              size={18}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
