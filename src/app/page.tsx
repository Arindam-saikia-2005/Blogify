"use client";

import BlogCard from "@/components/BlogCard";
import axios from "axios";
import { Loader2 } from "lucide-react";
import React, { useEffect } from "react";

export interface BlogType {
  title: string;
  text?: string;
  slug: string;
  img?: string;
  _id: string;
  createdAt: string;
  comments: Comment[];
}

export default function Home() {
  const [blogs, setBlogs] = React.useState<BlogType[]>([]);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setIsLoading(true);
        axios
          .get("/api/get-blogs")
          .then((res) => setBlogs(res.data.message))
          .catch((err) => console.error("Error fetching blogs", err));
      } catch (error) {
        console.log("Error while fetching the blogs", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center mx-auto h-80">
        <Loader2 className="animate-spin text-gray-500" size={50} />
      </div>
    );
  }

  return (
  <div className="flex justify-center w-full h-screen overflow-y-auto">
    <div className="flex flex-wrap justify-center items-start p-5 w-4/5 gap-10 mt-2">
      {blogs.map((blog: BlogType) => (
        <BlogCard key={blog._id} blog={blog} />
      ))}
    </div>
  </div>
);

}
