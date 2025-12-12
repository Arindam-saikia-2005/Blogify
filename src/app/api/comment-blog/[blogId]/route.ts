import { BlogModel } from "@/model/blog";
import mongoose from "mongoose";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { AuthOptions } from "../../auth/[...nextauth]/options";



export async function POST(request: Request, { params }: { params: { blogId: string } }) {
    try {
        const { text } = await request.json()

        const session = await getServerSession(AuthOptions)

        if (!session || !session.user?._id) {
            return NextResponse.json({
                message: "You are not authenicated",
                success: false
            }, {
                status: 401
            })
        }

        const userId = session.user?._id

        if (!text) {
            return NextResponse.json({
                message: "Text field is required",
                success: false
            }, {
                status: 400
            })
        }

        const blog = await BlogModel.findById(params.blogId)

        if (!blog) {
            return NextResponse.json({
                message: "Blog not found",
                success: false
            }, {
                status: 404
            })
        }

        const userID = new mongoose.Types.ObjectId(userId)

        const comment = { text, user: userID }


        blog.comments.push(comment)

        await blog.save()

        return NextResponse.json({
            message: "Commenting successfully",
            success: true
        }, {
            status: 200
        })

    } catch (err: any) {
        console.error("Error while commenting On a post", err.message);
        return NextResponse.json({
            message: "Internal server error"
        }, {
            status: 500
        })
    }
}