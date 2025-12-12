import { dbConnect } from "@/lib/dbConnect"
import { getServerSession } from "next-auth"
import { NextResponse,NextRequest } from "next/server"
import { AuthOptions } from "../../auth/[...nextauth]/options"
import { UserModel } from "@/model/user"


export async function GET(request: NextRequest, context: { params: { userId: string } }) {
    await dbConnect()
    try {

        const session = await getServerSession(AuthOptions)

        if (!session || !session?.user._id) {
            return NextResponse.json({
                message: "You are not authenicated",
                success: false
            }, {
                status: 401
            })
        }

        const { userId } = context.params

        const user = await UserModel.findById(userId)

        if (!user) {
            return NextResponse.json({
                message: "User not found",
                success: false
            }, {
                status: 404
            })
        }

        return NextResponse.json({
            message: user,
            success: false
        }, {
            status: 200
        })
    } catch (error: any) {
        console.error("Error while getting the user details", error.message)
        return NextResponse.json({
            message: "Internal server error",
            success: false
        }, {
            status: 500
        })
    }
}