"use server";
import { loginFormSchema } from "@/library/schemas";
import serverFetch from "@/library/server-fetch";
import z from "zod";

export default async function loginAction(prevState, formData) {


    const { username, password } = Object.fromEntries(formData);

    const validated = loginFormSchema.safeParse({ username, password });
    if (!validated.success) {
        return {
            username,
            password,
            error: z.flattenError(validated.error).fieldErrors
        };
    }

    const data = await serverFetch({
        baseUrl: "http://localhost:4000",
        endpoint: "/auth/token",
        method: "POST",
        body: {
            username,
            password
        }

    })



    console.log(data);
    return {
        message: "Login lykkedes"
    };

}