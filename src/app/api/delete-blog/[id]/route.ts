import { getServerSession } from "next-auth"
import { NextResponse } from "next/server"
import { AuthOptions } from "../../auth/[...nextauth]/options"
import { BlogModel } from "@/model/blog"
import { dbConnect } from "@/lib/dbConnect"


export async function DELETE(request: Request, { params }: {
    params: {
        id: string
    }
}): Promise<NextResponse> {
    await dbConnect()

    try {

        const {id} =  params

        const session = await getServerSession(AuthOptions)

        if (!session || !session.user?._id) {
            return NextResponse.json({
                message: "Not Authenicated",
                success: false
            }, {
                status: 401
            })
        }

        const blog = await BlogModel.findById(id)

        if (!blog) {
            return NextResponse.json({
                message: "Blog not found",
                success: false
            }, {
                status: 404
            })
        }

        if (blog.user.toString() !== session.user?._id.toString()) {
            return NextResponse.json({
                message: "Your are  not authenicated delete this post",
                success: false
            }, {
                status: 401
            })
        }

        await BlogModel.findByIdAndDelete(id)

        return NextResponse.json({
            message: "Blog deleted successfully",
            success: true
        }, {
            status: 200
        })


    } catch (error: any) {
        console.error("Error while Deleting a blog", error.message)
        return NextResponse.json
            ({
                message: "Internal Server error",
                success: false
            }, {
                status: 500
            })
    }
}