import { dbConnect } from "@/lib/dbConnect"
import { BlogModel } from "@/model/blog"
import { NextResponse } from "next/server"


export async function GET(request:Request,context : {params : Promise<{slug : string}>} ) {
    await dbConnect()
   try {
    const {slug} =  await context.params;
     const blog = await BlogModel.findOne({slug:slug})
     if(!blog) {
        return NextResponse.json({
            message:"Blog not found",
            success:false
        },{
            status:404
        })
     }
     return NextResponse.json({
        message:blog,
        success:true
     },{
        status:200
     })
   } catch (error:any) {
    console.error("Error while finding the blog through slug")
    return NextResponse.json({
        message:"Internal server Error",
        success:false
    },{
        status:500
    })
   }
}