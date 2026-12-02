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

    const cookieStore = await cookies();
    cookieStore.set("token", data.token, {
        maxAge: 3600,
        sameSite: "strict",
        httpOnly: true,
    });

    redirect("/admin");

}