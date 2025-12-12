import { UserModel } from "@/model/user"
import { NextResponse } from "next/server"
import bcrypt from "bcrypt"
import { dbConnect } from "@/lib/dbConnect"


export async function POST(request: Request): Promise<any> {
    await dbConnect();
    try {
        const { username, email, password } = await request.json()
        const alreadyExist = await UserModel.findOne({ $or: [{ email }, { username }] })
        if (alreadyExist) {
            if (alreadyExist.email === email) {
                return NextResponse.json(
                    {
                        success: false,
                        code: "EMAIL_TAKEN",
                        message: "User already exists with this email",
                    },
                    { status: 409 }
                );
            }
            if (alreadyExist.username === username) {
                return NextResponse.json(
                    {
                        success: false,
                        code: "USERNAME_TAKEN",
                        message: "User already exists with this username",
                    },
                    { status: 409 }
                );
            }
        }

        const salt = await bcrypt.genSalt(10)
        const hashPassword = await bcrypt.hash(password, salt)
        const newUser = new UserModel({
            username,
            email,
            password: hashPassword
        })

        await newUser.save()

        return NextResponse.json({
            success: true,
            newUser
        }, {
            status: 201
        })
    } catch (error: any) {
        console.error("Error while SignUp", error.message)
        return NextResponse.json({
            message: "Internal server error"
        }, {
            status: 500
        })
    }
}