import { dbConnect } from "@/lib/dbConnect"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"
import { AuthOptions } from "../../auth/[...nextauth]/options"
import { BlogModel } from "@/model/blog"


export async function GET(request: Request, context: { params: Promise<{ blogId: string }> }) {
    await dbConnect()
    try {
        const session = await getServerSession(AuthOptions)

        if (!session || !session.user._id) {
            return NextResponse.json({
                message: "You are not authenicated",
                success: false
            }, {
                status: 401
            })
        }

        const { blogId } = await context.params

        const blog = await BlogModel.findById(blogId).populate("user")

        if (!blog) {
            return NextResponse.json({
                message: "Blog not found",
                success: false
            }, {
                status: 404
            })
        }

        return NextResponse.json({
            message: blog.comments,
            success: true
        }, {
            status: 200
        })


    } catch (error: any) {
        console.error("Error while getting the commemts", error.message)
        return NextResponse.json({
            msg: "Internal server error",
            success: false
        }, {
            status: 500
        })
    }
}