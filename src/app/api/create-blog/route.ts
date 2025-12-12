import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { AuthOptions } from "../auth/[...nextauth]/options";
import { UserModel } from "@/model/user";
import { BlogModel } from "@/model/blog";
import { dbConnect } from "@/lib/dbConnect";
import { generateSlug } from "@/lib/slug";
import cloudinary from "@/lib/cloudinary";

export async function POST(request: Request) {
  try {
    await dbConnect();
    const session = await getServerSession(AuthOptions);

    if (!session || !session.user?._id) {
      return NextResponse.json(
        { message: "Not Authenticated", success: false },
        { status: 401 }
      );
    }

    const { user } = session;
    const userId = user?._id;

    const newUser = await UserModel.findById(userId);

    if (!newUser) {
      return NextResponse.json(
        { message: "User not found", success: false },
        { status: 404 }
      );
    }

    // ✅ Use formData instead of JSON
    const formData = await request.formData();
    const text = formData.get("text") as string;
    const title = formData.get("title") as string;
    const file = formData.get("img") as File | null;

    if (!text) {
      return NextResponse.json(
        { message: "Blog needs at least a text", success: false },
        { status: 400 }
      );
    }

    let imageUrl: string | null = null;

    if (file) {
      // Convert file to buffer → base64
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const base64 = buffer.toString("base64");
      const dataUri = `data:${file.type};base64,${base64}`;

      // Upload to Cloudinary
      const uploadResult = await cloudinary.uploader.upload(dataUri, {
        folder: "blogs",
      });

      imageUrl = uploadResult.secure_url;
    }

    // Save blog in DB
    const blog = new BlogModel({
      user: userId,
      text,
      img: imageUrl, // ✅ store Cloudinary URL instead of raw file
      title,
      slug: generateSlug(title),
    });

    await blog.save();

    return NextResponse.json(
      { message: "Blog created successfully", success: true, blog },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error while creating a blog", error.message);
    return NextResponse.json(
      { message: "Internal server error", success: false },
      { status: 500 }
    );
  }
}
