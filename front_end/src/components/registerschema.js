<<<<<<< HEAD
import { z } from "zod";

export const registerschema = z.object({
    name: z.string().min(3, "name must contain 3 letters"),
    email: z.string().email("enter a vaild email"),
    password: z.string().min(8,"password should be a minimum of 8 char"),
    age: z.coerce.number().min(18,"age should be minimum 18")
=======
import { z } from "zod";

export const registerschema = z.object({
    name: z.string().min(3, "name must contain 3 letters"),
    email: z.string().email("enter a vaild email"),
    password: z.string().min(8,"password should be a minimum of 8 char"),
    age: z.coerce.number().min(18,"age should be minimum 18")
>>>>>>> 74114e2bb1080fd15e2c265399a6a66f8eddf1c8
})