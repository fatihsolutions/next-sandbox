import BlockSection from "@/components/block-section"
import { getAllAbouts } from "@/data-access-layer/abouts";
import { getAdoptSectionById } from "@/data-access-layer/adopt"
import NewsletterForm from "@/components/forms/newsletter-form"




export default async function Home() {
  const [abouts, heroBanner, ctaBanner] = await Promise.all(
    [getAllAbouts(), getAdoptSectionById(1), getAdoptSectionById(2)]
  );

  return (
    <>
      <BlockSection backgroundImage={heroBanner?.asset?.url}>
        <h1 className="text-white col-span-12">{heroBanner?.title}</h1>
        <p className="col-span-12">{heroBanner?.content}</p>

      </BlockSection >
      <BlockSection>
        {
          abouts.map((article, i) => (
            <article className="col-span-4" key={i}>
              <h2>{article.title}</h2>
              <p>{article.content.split("\n\n")}</p>
            </article>

          ))
        }
        <NewsletterForm />
      </BlockSection>
      <BlockSection className="text-white" backgroundImage={ctaBanner?.asset.url}>
        <h1 className="col-span-12">{ctaBanner?.title}</h1>
        <p className="col-span-12">{ctaBanner?.content}</p>

      </BlockSection >
    </>

  )
}

