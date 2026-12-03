import Image from "next/image";

export default function AnimalAdminCard({animal}) {

    return(
        <article className="border flex items-center justify-between">
            image src={animal.asset.url} alt=""
        </article>
    )
}