import { dbConnect } from "@/lib/dbConnect"
import { BlogModel } from "@/model/blog"
import { titleValidation } from "@/schema/blogSchema"
import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"
import z from "zod"
import { AuthOptions } from "../auth/[...nextauth]/options"


const titleQuerySchema = z.object({
    title: titleValidation
})

export async function GET(request: Request) {
    await dbConnect()
    try {
        const session = await getServerSession(AuthOptions)

        if (!session || !session.user._id) {
            return NextResponse.json({
                message: "Not authenicated",
                success: false
            }, {
                status: 401
            })
        }

        const { searchParams } = new URL(request.url)
        const queryParam = {
            title: searchParams.get('title')
        }
        const result = titleQuerySchema.safeParse(queryParam)
        console.log("result", result)
        if (!result.success) {
            const titleErrors = result.error.format().title?._errors || []
            return NextResponse.json({
                success: false,
                message: titleErrors?.length > 0 ? titleErrors.join(', ') : 'Invalid query parameters'
            }, {
                status: 400
            })
        }

        const { title } = result.data

        const blog = await BlogModel.findOne({ title })

        return NextResponse.json({
            blog,
            success: true
        }, {
            status: 200
        })
    } catch (error: any) {
        console.error("Error while searching blogs", error.message)
        return NextResponse.json({
            message: "Internal server error",
            success: false
        }, {
            status: 500
        })
    }
}