import Cover from "@/components/v2/Cover";
import Work from "@/components/v2/Work";
import Lab from "@/components/v2/Lab";
import { About, Beyond, Services, Contact } from "@/components/v2/People";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Cover />
      <Work />
      <Lab />
      <About />
      <Beyond />
      <Services />
      <Contact />
    </main>
  );
}

