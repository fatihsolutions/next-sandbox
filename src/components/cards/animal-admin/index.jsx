"use client"

import Image from "next/image";
import { deleteSingleAnimal } from "../../../data-access-layer/animals";

export default function AnimalAdminCard({ animal }) {
    async function handleDelete() {
        console.log(await deleteSingleAnimal(animal.id))
    }

    return (
        <article className="border flex items-center justify-between">

            <img src={animal.asset.url} alt="" width="300" height="200" />
            <h2>{animal.name}</h2>
            <button className="bg-blue-700 text-white p-4 cursor-pointer"
                onClick={handleDelete}>Rediger</button>
            <button className="bg-red-700 text-white p-4 cursor-pointer">Slet</button>
        </article>
    )
}