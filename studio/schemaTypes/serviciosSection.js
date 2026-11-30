import { defineField, defineType } from 'sanity';

export const serviciosSectionType = defineType({
  name: 'serviciosSection',
  title: 'Sección Servicios (Encabezado)',
  type: 'document',
  fields: [
    defineField({
      name: 'etiquetaSuperior',
      title: 'Etiqueta superior',
      type: 'string',
      initialValue: 'Especialidad, Estudios y Otras Especialidades',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tituloParte1',
      title: 'Título - Inicio (Negro)',
      type: 'string',
      initialValue: 'Nuestros',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tituloDestacado',
      title: 'Título - Palabra destacada (Celeste cursiva)',
      type: 'string',
      initialValue: 'Servicios',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'tituloDestacado',
      subtitle: 'etiquetaSuperior',
    },
  },
});