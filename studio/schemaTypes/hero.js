import { defineField, defineType } from 'sanity';

export const heroType = defineType({
  name: 'hero',
  title: 'Sección Inicio (Hero)',
  type: 'document',
  fields: [
    defineField({
      name: 'etiquetaSuperior',
      title: 'Etiqueta superior (Píldora)',
      type: 'string',
      initialValue: 'Especialista en Reumatología',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tituloLinea1',
      title: 'Título - Línea 1 (Negro)',
      type: 'string',
      initialValue: 'Cuidado Integral',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tituloLinea2',
      title: 'Título - Línea 2 (Destacado violeta cursiva)',
      type: 'string',
      initialValue: 'para tu Salud Articular',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tituloLinea3',
      title: 'Título - Línea 3 (Negro)',
      type: 'string',
      initialValue: 'y Sistema Inmune.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción principal',
      type: 'text',
      rows: 3,
      initialValue:
        'Abordaje integral en Consultorios Médicos Las Trinitarias para diagnóstico, control, tratamiento de Enfermedades Reumáticas de una manera integral con la calidez que mereces',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'imagenPrincipal',
      title: 'Foto principal',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texto alternativo (Descripción de la foto)',
          type: 'string',
          initialValue: 'Profesional de Centro Médico Las Trinitarias',
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'etiquetaFlotanteFoto',
      title: 'Píldora flotante sobre la foto',
      type: 'string',
      initialValue: 'Reumatología • Médica Clínica',
    }),
    defineField({
      name: 'tarjetaTitulo',
      title: 'Tarjeta inferior - Título',
      type: 'string',
      initialValue: 'Atención presencial',
    }),
    defineField({
      name: 'tarjetaSubtitulo',
      title: 'Tarjeta inferior - Subtítulo',
      type: 'string',
      initialValue: 'Turnos programados',
    }),
    defineField({
      name: 'botonPrimarioTexto',
      title: 'Texto botón principal',
      type: 'string',
      initialValue: 'Agendar consulta',
    }),
    defineField({
      name: 'botonSecundarioTexto',
      title: 'Texto botón secundario',
      type: 'string',
      initialValue: 'Conocer nuestro enfoque',
    }),
  ],
  preview: {
    select: {
      title: 'tituloLinea1',
      subtitle: 'etiquetaSuperior',
      media: 'imagenPrincipal',
    },
  },
});