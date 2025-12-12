import { dbConnect } from "@/lib/dbConnect"
import { BlogModel } from "@/model/blog"
import { NextResponse } from "next/server"


export async function GET(requset: Request) {
    await dbConnect()
    try {
        const allBlogs = await BlogModel.find().sort({ created: -1 }).populate({
            path: "user",
            select: "-password"
        }).populate({
            path: "comments.user",
            select: "-password"
        })

        if (allBlogs.length === 0) return NextResponse.json({
            message: []
        }, {
            status: 200
        })

        return NextResponse.json({
            message: allBlogs,
            success: true
        }, {
            status: 200
        })

    } catch (error: any) {
        console.error("Error while getting the blogs", error.message)
        return NextResponse.json({
            message: "Internal server error",
            success: false
        }, {
            status: 500
        })
    }
}