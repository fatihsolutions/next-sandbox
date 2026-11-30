"use client";
import newsletterAction from "./newsletter-action"
import { useActionState, useEffect } from "react";

export default function NewsletterForm() {
    const [formState, formAction, pending] = useActionState(newsletterAction, { name: "", email: "" });




    return (
        <form action={formAction} className="col-span-6 flex gap-4 items-center">
            <div>
                <label>
                    <span>Navn</span>
                    <input defaultValue={formState.name} type="text" name="name" className="bg-white rounded-md border" />
                    {formState.error?.name} <span>{formState.error?.name[0]}</span>
                </label>
            </div>
            <div>
                <label>
                    <span>Email</span>
                    <input defaultValue={formState.email} type="email" name="email" className="bg-white rounded-md border" />
                    <span>{formState.error?.name[0]}</span>
                </label>

            </div>
            <button type="submit"
                className="bg-blue-500 text-white text-bold px-4 py-1 rounded-md">
                Tilmeld

            </button>

            <span>{formState.message}</span>
        </form >
    )
}