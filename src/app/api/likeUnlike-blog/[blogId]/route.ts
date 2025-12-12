import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { AuthOptions } from "../../auth/[...nextauth]/options";
import { BlogModel } from "@/model/blog";
import { UserModel } from "@/model/user";
import mongoose from "mongoose";
import { dbConnect } from "@/lib/dbConnect";

export async function POST(request: Request, { params }: { params: { blogId: string } }) {
  await dbConnect();

  try {
    const session = await getServerSession(AuthOptions);
    if (!session || !session.user?._id) {
      return NextResponse.json({ message: "You are not authenticated", success: false }, { status: 401 });
    }

    const { blogId } = params;
    const userId = session.user._id;

    const blog = await BlogModel.findById(blogId);
    if (!blog) {
      return NextResponse.json({ message: "Blog not found", success: false }, { status: 404 });
    }

    const hasLiked = blog.likes.some(id => id.toString() === userId.toString());

    if (hasLiked) {
      // Unlike
      await BlogModel.updateOne({ _id: blogId }, { $pull: { likes: userId } });
      await UserModel.updateOne({ _id: userId }, { $pull: { likesPost: blogId } });

      const updatedBlog = await BlogModel.findById(blogId);
      return NextResponse.json({ updateLikes: updatedBlog?.likes || [], success: true });
    } else {
      // Like
      blog.likes.push(new mongoose.Types.ObjectId(userId));
      await blog.save();
      await UserModel.updateOne({ _id: userId }, { $push: { likesPost: blogId } });

      return NextResponse.json({ updateLikes: blog.likes, success: true });
    }
  } catch (error: any) {
    console.error("Error while liking the blog", error.message);
    return NextResponse.json({ message: "Internal server error", success: false }, { status: 500 });
  }
}
