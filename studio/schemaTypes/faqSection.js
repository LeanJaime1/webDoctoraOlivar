import { defineField, defineType } from 'sanity';

export const faqSectionType = defineType({
  name: 'faqSection',
  title: 'Sección Preguntas Frecuentes (Encabezado)',
  type: 'document',
  fields: [
    defineField({
      name: 'etiquetaSuperior',
      title: 'Etiqueta superior',
      type: 'string',
      initialValue: 'Preguntas Frecuentes',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tituloParte1',
      title: 'Título - Inicio (Negro)',
      type: 'string',
      initialValue: 'Respuestas antes de tu',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tituloDestacado',
      title: 'Título - Palabra destacada (Violeta cursiva)',
      type: 'string',
      initialValue: 'primera visita',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitulo',
      title: 'Subtítulo descriptivo',
      type: 'text',
      rows: 2,
      initialValue:
        'Despejá las dudas habituales sobre la consulta médica, estudios previos y modalidades de atención.',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'etiquetaSuperior',
      subtitle: 'tituloDestacado',
    },
  },
});