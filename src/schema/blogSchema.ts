import {z} from "zod";

export const titleValidation = z
.string()
.min(2,"title must be atleast 2 characters")
.max(100,"title must not be more than 100 characters")
export const blogSchema = z.object({
    user:z.object(),
    title:titleValidation,
    text:z.string(),
    img:z.string(),
})