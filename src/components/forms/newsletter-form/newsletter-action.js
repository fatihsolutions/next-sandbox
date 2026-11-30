"use server";

import serverFetch from "@/library/server-fetch";
import { error } from "console";
import z from "zod";

export default async function newsletterAction(prevState, formData) {

    const name = formData.get("name");
    const email = formData.get("email");
    const schema = z.object({

        name: z.string().min(1, "skriv dit navn allan"),
        email: z.email("Det' IK' EN EMAIL, DIN NØD!!")
    });

    const validated = schema.safeParse({ name, email });
    console.log("error: ", validated.error);

    if (!validated.success) {
        return {
            ...validated,
            error: z.flattenError(validated.error).fieldErrors
        }
    }
    try {
        const subscriber = await serverFetch({
            endpoint: "/subscribers",
            method: "POST",
            body: { ...validated.data }
        });
        console.log(subscriber)

    } catch (error) {
        return {
            name: validated.data.name,
            email: validated.data.email,
            message: "Noget gik galt, prøv igen. "
        }
    }
    //sende data til api send tak besked ... 
    return {
        name: "",
        email: "",
        message: "Tak for din tilmelding..."
    }

}




