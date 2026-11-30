import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const Servicios = ({ sectionData, items }) => {
  const sliderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const etiquetaSuperior =
    sectionData?.etiquetaSuperior ||
    'Especialidad, Estudios y Otras Especialidades';
  const tituloParte1 = sectionData?.tituloParte1 || 'Nuestros';
  const tituloDestacado = sectionData?.tituloDestacado || 'Servicios';

  const serviciosDefault = [
    {
      etiqueta: 'Atención Clínica',
      titulo: 'Consulta Médica Especializada en Reumatología',
      descripcion:
        'Evaluación clínica integral, diagnóstico preciso y seguimiento personalizado para patologías autoinmunes y osteoarticulares.',
      destacado: 'Abordaje integral y personalizado',
    },
    {
      etiqueta: 'Estudio Diagnóstico',
      titulo: 'Capilaroscopia Periungueal',
      descripcion:
        'Procedimiento no invasivo fundamental para la evaluación de pacientes con Fenómeno de Raynaud. Permite orientar el diagnóstico diferencial entre una etiología primaria o secundaria (como la Esclerosis Sistémica / Esclerodermia) para establecer un abordaje temprano.',
      destacado: 'Procedimiento no invasivo de detección temprana',
    },
    {
      etiqueta: 'Otras Especialidades',
      titulo: 'Nutrición Especializada en Enfermedades Reumáticas y Metabólicas',
      descripcion:
        'Destinada a pacientes con enfermedades autoinmunes, Artritis Reumatoide, Lupus Eritematoso Sistémico, obesidad e hipotiroidismo, entre otras patologías.',
      destacado: 'Planificación nutricional antiinflamatoria y clínica',
    },
    {
      etiqueta: 'Otras Especialidades',
      titulo: 'Endocrinología',
      descripcion:
        'Control, diagnóstico y manejo integral de enfermedades metabólicas, Diabetes Mellitus, hipotiroidismo e hipertiroidismo.',
      destacado: 'Seguimiento hormonal y metabólico',
    },
    {
      etiqueta: 'Otras Especialidades',
      titulo: 'Otorrinolaringología para Adultos',
      descripcion:
        'Atención clínica especializada para el diagnóstico y tratamiento de patologías de oído, nariz, faringe y laringe en pacientes adultos.',
      destacado: 'Evaluación integral en adultos',
    },
  ];

  const iconosServicios = [
    <svg key="srv-icon-0" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      />
    </svg>,
    <svg key="srv-icon-1" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
      />
    </svg>,
    <svg key="srv-icon-2" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
      />
    </svg>,
    <svg key="srv-icon-3" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
      />
    </svg>,
    <svg key="srv-icon-4" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
      />
    </svg>,
  ];

  const servicios = items && items.length > 0 ? items : serviciosDefault;

  const handleScroll = () => {
    if (!sliderRef.current) return;
    const { scrollLeft, clientWidth } = sliderRef.current;
    const isDesktop = window.innerWidth >= 1024;
    const cardWidth = isDesktop ? clientWidth / 2 : clientWidth;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveIndex(Math.min(index, servicios.length - 1));
  };

  const scrollToSlide = (index) => {
    if (!sliderRef.current) return;
    const { clientWidth } = sliderRef.current;
    const isDesktop = window.innerWidth >= 1024;
    const cardWidth = isDesktop ? clientWidth / 2 : clientWidth;

    sliderRef.current.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth',
    });
    setActiveIndex(index);
  };

  const handlePrev = () => {
    const newIndex = activeIndex > 0 ? activeIndex - 1 : 0;
    scrollToSlide(newIndex);
  };

  const handleNext = () => {
    const isDesktop = window.innerWidth >= 1024;
    const maxIndex = isDesktop ? Math.max(0, servicios.length - 2) : servicios.length - 1;
    const newIndex = activeIndex < maxIndex ? activeIndex + 1 : 0;
    scrollToSlide(newIndex);
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.14 },
    },
  };

  return (
    <section
      id="servicios"
      className="scroll-mt-[96px] min-h-[calc(100vh-96px)] flex items-center bg-white py-16 lg:py-24"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Header + Controles de navegación */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="text-center md:text-left max-w-2xl space-y-4"
            >
              <motion.p
                variants={fadeUp}
                className="text-xs font-bold tracking-[0.18em] text-[#6E3B96] uppercase"
              >
                {etiquetaSuperior}
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="font-serif text-3xl sm:text-4xl xl:text-[48px] font-bold text-[#1D1D26] leading-[1.14] tracking-tight"
              >
                {tituloParte1}{' '}
                <span className="italic font-normal text-[#1EC2F3]">
                  {tituloDestacado}
                </span>
              </motion.h2>
            </motion.div>

            {/* Flechas del slider */}
            <div className="flex items-center justify-center md:justify-end gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Servicio anterior"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#6E3B96]/25 bg-[#FAF8FC] text-[#6E3B96] transition-all duration-200 hover:bg-[#6E3B96] hover:text-white hover:border-[#6E3B96] focus:outline-none"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Siguiente servicio"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#6E3B96]/25 bg-[#FAF8FC] text-[#6E3B96] transition-all duration-200 hover:bg-[#6E3B96] hover:text-white hover:border-[#6E3B96] focus:outline-none"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Track del Slider */}
          <div
            ref={sliderRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-6 lg:gap-8 pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {servicios.map((servicio, idx) => (
              <motion.div
                key={servicio._id || servicio.titulo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5 }}
                className="snap-start shrink-0 w-full lg:w-[calc(50%-16px)] group flex flex-col justify-between rounded-[28px] border border-[#6E3B96]/20 bg-[#FAF8FC] p-8 sm:p-11 xl:p-12 shadow-[0_14px_35px_-15px_rgba(110,59,150,0.14)] transition-all duration-200 hover:bg-white hover:border-[#1EC2F3]/60 hover:shadow-[0_18px_40px_-14px_rgba(30,194,243,0.18)]"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#6E3B96]/10 text-[#6E3B96] transition-colors duration-200 group-hover:bg-[#6E3B96] group-hover:text-white">
                      {iconosServicios[idx % iconosServicios.length]}
                    </div>
                    <span className="rounded-full border border-[#1EC2F3]/35 bg-[#1EC2F3]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#1D1D26] text-right">
                      {servicio.etiqueta}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[26px] font-bold text-[#1D1D26] leading-snug">
                    {servicio.titulo}
                  </h3>

                  <p className="text-base sm:text-[17px] text-[#555563] leading-[1.8]">
                    {servicio.descripcion}
                  </p>
                </div>

                <div className="pt-7 mt-9 border-t border-[#6E3B96]/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm font-semibold text-[#6E3B96]">
                    {servicio.destacado}
                  </span>

                  <a
                    href="#contacto"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1EC2F3] group-hover:text-[#6E3B96] transition-colors"
                  >
                    <span>Solicitar turno</span>
                    <svg
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Indicadores (Dots) */}
          <div className="mt-8 flex items-center justify-center gap-2.5">
            {servicios.map((servicio, idx) => (
              <button
                key={servicio._id || servicio.titulo}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Ir a ${servicio.titulo}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === idx
                    ? 'w-8 bg-[#6E3B96]'
                    : 'w-2.5 bg-[#6E3B96]/25 hover:bg-[#6E3B96]/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Servicios;