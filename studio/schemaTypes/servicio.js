import { defineField, defineType } from 'sanity';

export const servicioType = defineType({
  name: 'servicio',
  title: 'Tarjetas de Servicios',
  type: 'document',
  fields: [
    defineField({
      name: 'orden',
      title: 'Orden de aparición',
      type: 'number',
      description: 'Número para ordenar las tarjetas (1 aparece primero, 2 segundo, etc.)',
      initialValue: 1,
      validation: (rule) => rule.required().integer().positive(),
    }),
    defineField({
      name: 'etiqueta',
      title: 'Etiqueta (Píldora derecha)',
      type: 'string',
      description: 'Ej: Atención Clínica, Estudio Diagnóstico, Otras Especialidades',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'titulo',
      title: 'Nombre del servicio o especialidad',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'destacado',
      title: 'Texto destacado inferior',
      type: 'string',
      description: 'Frase violeta abajo a la izquierda de la tarjeta',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'icono',
      title: 'Ícono de la tarjeta',
      type: 'string',
      initialValue: 'documento',
      options: {
        list: [
          { title: 'Historial / Consulta clínica', value: 'documento' },
          { title: 'Lupa / Estudio diagnóstico', value: 'lupa' },
          { title: 'Corazón / Nutrición y salud', value: 'corazon' },
          { title: 'Gráfico / Endocrinología', value: 'grafico' },
          { title: 'Laboratorio / Especialidad clínica', value: 'laboratorio' },
        ],
        layout: 'dropdown',
      },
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
      title: 'titulo',
      subtitle: 'etiqueta',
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