"use client";

import { BlogType } from "@/app/page";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { useParams } from "next/navigation";
import React, { useEffect } from "react";

export default function BlogPage() {
  const { slug } = useParams();
  const [blogs, setBlogs] = React.useState<BlogType | null>(null); // I am using null cause blogs are not array this are  objects
  const [loading, setIsLoading] = React.useState<boolean>(true);

  useEffect(() => {
    try {
      setIsLoading(true);
      const fetchBlog = async () => {
        await axios
          .get(`${process.env.NEXT_PUBLIC_API_URL}/api/blog/${slug}`)
          .then((res) => setBlogs(res.data.message))
          .catch((err) =>
            console.log("Error while fetchig the blog through the slug", err)
          );
      };
      if (slug) fetchBlog();
    } catch (error) {
      console.log("Error while getting blog through slug", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center mx-auto text-gray-500">
        <Loader2 className="animate-spin" size={40} />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <p className="text-neutral-200 font-bold text-2xl">{blogs?.title}</p>
      <div className="min-h-[350px] min-w-[460px]">
        <img
          className="h-full w-full object-contain"
          src={blogs?.img}
          alt={blogs?.title}
        />
      </div>
    </div>
  );
}
