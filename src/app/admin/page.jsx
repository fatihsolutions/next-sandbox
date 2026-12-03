import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAllAnimals } from "../../data-access-layer/animals";
import BlockSection from "@/components/block-section"
import AnimalAdminCard from "../../components/cards/animal-admin";

export default async function AdminPage() {
    const cookieStore = await cookies();
    console.log(cookieStore.has("token"));


    !cookieStore.has("token") && redirect("/login");
    const animals = await getAllAnimals()
    return (
        <BlockSection>
            <h1 className="col-span-10">Det her er Admin siden... </h1>
            <button className="col-start-11 col-span-2 bg-blue-700 text-white"></button>


            <ul className="flex flex-col gap-4 col-span-12">
                {animals.map(animal => (
                    <li key={animal.id}>
                        <AnimalAdminCard animal={animal} />
                    </li>
                ))}
            </ul>
        </BlockSection>
    );
}