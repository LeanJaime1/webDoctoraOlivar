import { useEffect, useState } from 'react';
import { client } from './sanity/sanityClient';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Me from './components/Me';
import SectionDivider from './components/SectionDivider';
import Mission from './components/Mission';
import Consultorio from './components/Consultorio';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Servicios from './components/Servicios';

const App = () => {
  const [cmsData, setCmsData] = useState(null);

  useEffect(() => {
    const query = `{
      "hero": *[_type == "hero"][0],
      "quienesSomos": *[_type == "quienesSomos"][0],
      "serviciosSection": *[_type == "serviciosSection"][0],
      "servicios": *[_type == "servicio"] | order(orden asc),
      "mision": *[_type == "mision"][0],
      "consultorio": *[_type == "consultorio"][0],
      "faqSection": *[_type == "faqSection"][0],
      "preguntas": *[_type == "preguntaFrecuente"] | order(orden asc),
      "contacto": *[_type == "contacto"][0],
      "footer": *[_type == "footer"][0]
    }`;

    client
  .fetch(query)
  .then((data) => {
    setCmsData(data);
  })
  .catch((err) => console.error('Error cargando datos de Sanity:', err));
  }, []);

  return (
    <div>
      <Nav />
      <Hero data={cmsData?.hero} />
      <SectionDivider />
      <Me data={cmsData?.quienesSomos} />
      <SectionDivider />
      <Servicios
        sectionData={cmsData?.serviciosSection}
        items={cmsData?.servicios}
      />
      <Mission data={cmsData?.mision} />
      <Consultorio data={cmsData?.consultorio} />
      <Faq
        sectionData={cmsData?.faqSection}
        items={cmsData?.preguntas}
      />
      <Contact data={cmsData?.contacto} />
      <Footer data={cmsData?.footer} contacto={cmsData?.contacto} />
    </div>
  );
};

export default App;