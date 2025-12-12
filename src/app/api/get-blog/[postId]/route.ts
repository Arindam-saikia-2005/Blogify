import { dbConnect } from "@/lib/dbConnect"
import { BlogModel } from "@/model/blog"
import { NextResponse } from "next/server"


export async function GET(request: Request, context: { params: Promise<{ postId: string }> }) {
    await dbConnect()
    try {

        const {postId} = await context.params
        const blog = await BlogModel.findById(postId)

        if (!blog) {
            return NextResponse.json({
                message: "Blog not found",
                success: false
            }, {
                status: 404
            })
        }

        return NextResponse.json({
            blog
        }, {
            status: 200
        })

    } catch (error: any) {
        console.error("Error while finding the blog", error.message)
        return NextResponse.json({
            message: "Internal server Error",
            success: false
        }, {
            status: 500
        })
    }
}