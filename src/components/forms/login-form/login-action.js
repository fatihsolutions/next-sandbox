"use server";
import { loginFormSchema } from "@/library/schemas";
import serverFetch from "@/library/server-fetch";
import { redirect } from "next/navigation";
import z from "zod";
import { cookies } from "next/headers";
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

    try {

        const data = await serverFetch({

            endpoint: "http://localhost:4000/auth/token",
            method: "POST",
            body: {
                username,
                password
            }


        })

        const cookieStore = await cookies();
        cookieStore.set("token", data.token, {
            maxAge: 3600,
            sameSite: "strict",
            httpOnly: true,
        });
    } catch (error) {
        console.log(error)


    }




    redirect("/admin");

}