import { z } from "zod"

export const createSchema = z.object({
    title: z.string().min(5, ("title must be atleast 5 characters")).max(50, ("Title must be maximum of 20 characters")),
    text: z.string().min(5, ("Text must be atleast 5 of characters")).max(1000, ("Text must be maximum of 1000 words")),
    img: z.any().refine((file) => file instanceof File || Array.isArray(file), {
        message: "Image is required",
    }),

})