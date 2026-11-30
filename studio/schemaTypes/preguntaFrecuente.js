import { defineField, defineType } from 'sanity';

export const preguntaFrecuenteType = defineType({
  name: 'preguntaFrecuente',
  title: 'Listado de Preguntas Frecuentes',
  type: 'document',
  fields: [
    defineField({
      name: 'orden',
      title: 'Orden de aparición',
      type: 'number',
      description: 'Número para ordenar las preguntas (1 aparece primero, 2 segunda, etc.)',
      initialValue: 1,
      validation: (rule) => rule.required().integer().positive(),
    }),
    defineField({
      name: 'pregunta',
      title: 'Pregunta',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'respuesta',
      title: 'Respuesta',
      type: 'text',
      rows: 5,
      validation: (rule) => rule.required(),
    }),
  ],
  orderings: [
    {
      title: 'Orden de aparición',
      name: 'ordenAsc',
      by: [{ field: 'orden', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'pregunta',
      subtitle: 'respuesta',
      orden: 'orden',
    },
    prepare({ title, subtitle, orden }) {
      return {
        title: `${orden ? `${orden}. ` : ''}${title}`,
        subtitle,
      };
    },
  },
});