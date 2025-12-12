"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { commentSchema } from "@/schema/commentSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { timeAgo } from "@/components/BlogCard";

interface Blog {
  _id: string;
  user: string;
  title: string;
  text: string;
  img?: string;
  slug: string;
  likes: string[];
  createdAt: string;
}

interface Comment {
  text: string;
  _id: string;
}

const SingleBlogPage = () => {
  const { postId } = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [comments, setComments] = React.useState<Comment[]>([]);
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const form = useForm<z.infer<typeof commentSchema>>({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      text: "",
    },
  });

  const fetchBlog = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`
          ${process.env.NEXT_PUBLIC_API_URL}/api/get-blog/${postId}`);
      console.log("data", res.data.blog);
      setBlog(res.data.blog);
    } catch (err) {
      setError("Failed to load blog data");
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/getComment-blog/${postId}`
      );
      setComments(res.data.message);
    } catch (error: any) {
      console.error(error.message);
      toast.error("Error while fetching comments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (postId) fetchBlog();
    fetchComments();
  }, [postId]);

  const onSubmit = async (data: z.infer<typeof commentSchema>) => {
    setIsSubmitting(true);
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/comment-blog/${postId}`,
        data
      );
      if (res.data.success) {
        toast.success("posting comment successfully");
      }
      setIsSubmitting(false);
    } catch (error: any) {
      console.error("Error while posting the comment", error.message);
      setIsSubmitting(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen text-gray-500">
        Loading blog...
      </div>
    );
  }

  if (error) {
    return <div className="text-center text-red-500 py-10">{error}</div>;
  }

  if (!blog) {
    return (
      <div className="text-center text-gray-500 py-10">No blog found.</div>
    );
  }

  return (
    <div className="w-full h-screen overflow-y-auto">
      <div className="max-w-3xl mx-auto border-r-gray-800 border-l-gray-800 border p-4">
        <h1 className="text-3xl text-neutral-200 font-bold mb-4">
          {blog.title}
        </h1>
        <h1 className="text-lg text-gray-200 font-mono mb-2">{blog.text}</h1>

        <p className="text-gray-500 font-bold">{timeAgo(blog.createdAt)}</p>

        <div className="max-h-[300px] max-w-[550px] p-3">
          <img
            className="h-full w-full object-cover rounded-xl"
            src={blog.img}
            alt={blog.title}
          />
        </div>

        <Form {...form}>
          <form className="space-y-2" onSubmit={form.handleSubmit(onSubmit)}>
            <FormField
              name="text"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Comment</FormLabel>
                  <FormControl>
                    <Input
                      className="text-white max-w-[600px] max-h-[50px] m-3"
                      placeholder="text"
                      {...field}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-2 w-2 animate-spin" />
                  Please wait
                </>
              ) : (
                "Post"
              )}
            </Button>
          </form>
        </Form>
        <div className=" sapce-y-3 h-auto overflow-y-auto w-[600px] space-y-5 rounded-md mb-2">
          {comments.map((comment) => (
            <div
              key={comment._id}
              className="border-gray-900 flex items-center border h-[50px] w-[500px] space-y-3 rounded-md"
            >
              <p className="text-gray-300 font-mono text-lg">{comment.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SingleBlogPage;
