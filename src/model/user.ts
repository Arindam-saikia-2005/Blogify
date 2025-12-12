
import mongoose, { Schema, Document} from "mongoose";

export interface User extends Document {
    username: string;
    email: string;
    password: string;
    profilePic?: string;
    bio?:string;
    likesPost?: [];
}

const UserSchema: Schema<User> = new Schema({
    username: {
        type: String,
        required: true,
        unique:true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    profilePic: {
        type: String,
        default:""
    },

    bio:{
     type:String,
     default:""
    },
    likesPost: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Post",
            default:[]
        }
    ],

}, { timestamps: true })

export  const UserModel = (mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>("User",UserSchema)