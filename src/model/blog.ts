import mongoose, { Schema , Document } from "mongoose";

export interface Comment {
    text:string;
    user:mongoose.Types.ObjectId
}

export interface Blog extends Document {
    user:mongoose.Types.ObjectId;
    title:string;
    text?:string;
    slug:string
    img?:string;
    likes:mongoose.Types.ObjectId[];
    comments:Comment[];
}


const BlogSchema : Schema<Blog> = new Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
         ref:"User",
         required:true
    },
    title:{
        type:String,
        required:true
    },
    text:{
        type:String
    },
    img:{
        type:String
    },
    slug:{
        type:String,
        required:true
    },
    likes:[

        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }
    ],
    comments:[
        {
            text:{
                type:String,
                required:true
            },
            user:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"User",
                required:true
            }
        }
    ]
},{
    timestamps:true
})

export const BlogModel = (mongoose.models.Blog as mongoose.Model<Blog>) || (mongoose.model<Blog>("Blog",BlogSchema))