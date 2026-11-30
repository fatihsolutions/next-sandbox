import z from "zod";


export const newsletterFormSchema = z.object({
    name: z.string().min(4, "Navnet er for kort,"),
    email: z.email("det' ik' en email")
});

export const loginFormSchema = z.object({
    username: z.string().min(4, "Dit brugernavn skal være mindst 4 tegn"),
    password: z.string().min(4, "Din adgangskode skal være mindst 4 tegn"),
});