import { Hero } from "../home/Hero";
import { About } from "../home/About";
import { FeaturedMoto } from "../home/FeaturedMoto";
import { CollectionPreview } from "../home/CollectionPreview";
import { Services } from "../home/Services";
import { Process } from "../home/Process";
import { Testimonials } from "../home/Testimonials";
import { Faq } from "../home/Faq";
import { FinalCta } from "../home/FinalCta";
import { PageLoader } from "../ui/page-loader";
import { usePublicMotorcycles } from "../../hooks/useMotorcycles";

export function HomePage() {
  const { motos, loading } = usePublicMotorcycles("published");

  if (loading) {
    return <PageLoader label="Carregando coleção…" />;
  }

  const featured = motos[0];

  return (
    <>
      <Hero moto={featured} />
      <About />
      {featured && <FeaturedMoto moto={featured} />}
      <CollectionPreview motos={motos} />
      <Services />
      <Process />
      <Testimonials />
      <Faq />
      <FinalCta />
    </>
  );
}
