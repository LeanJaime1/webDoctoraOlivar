import { defineArrayMember, defineField, defineType } from 'sanity';

export const misionType = defineType({
  name: 'mision',
  title: 'Sección Nuestra Misión',
  type: 'document',
  fields: [
    defineField({
      name: 'etiquetaSuperior',
      title: 'Etiqueta superior',
      type: 'string',
      initialValue: 'Nuestra Misión',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'citaParte1',
      title: 'Cita - Inicio (Blanco)',
      type: 'string',
      initialValue: 'Nuestra misión es construir una relación médico-paciente',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'citaDestacado1',
      title: 'Cita - Primer destacado (Lila cursiva)',
      type: 'string',
      initialValue: 'armónica, empática y de confianza',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'citaParte2',
      title: 'Cita - Tramo medio (Blanco)',
      type: 'string',
      initialValue: ', orientada a aliviar el dolor, reducir los síntomas y alcanzar un',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'citaDestacado2',
      title: 'Cita - Segundo destacado (Celeste cursiva)',
      type: 'string',
      initialValue: 'control integral',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'citaParte3',
      title: 'Cita - Cierre (Blanco)',
      type: 'string',
      initialValue: 'de la enfermedad reumática.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'pilares',
      title: 'Tarjetas de Pilares (3 ítems)',
      type: 'array',
      description: 'Las 3 tarjetas translúcidas de la sección Misión.',
      validation: (rule) => rule.max(3),
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'titulo',
              title: 'Título del pilar',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'descripcion',
              title: 'Descripción breve',
              type: 'text',
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              title: 'titulo',
              subtitle: 'descripcion',
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'etiquetaSuperior',
      subtitle: 'citaParte1',
    },
  },
});