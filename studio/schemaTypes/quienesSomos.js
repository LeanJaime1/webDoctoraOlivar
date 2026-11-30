import { defineArrayMember, defineField, defineType } from 'sanity';

export const quienesSomosType = defineType({
  name: 'quienesSomos',
  title: 'Sección Quiénes Somos',
  type: 'document',
  fields: [
    defineField({
      name: 'etiquetaSuperior',
      title: 'Etiqueta superior',
      type: 'string',
      initialValue: 'Quiénes somos',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tituloParte1',
      title: 'Título - Inicio (Negro)',
      type: 'string',
      initialValue: 'Una medicina que',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tituloDestacado',
      title: 'Título - Palabra destacada (Celeste cursiva)',
      type: 'string',
      initialValue: 'escucha',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tituloParte2',
      title: 'Título - Cierre (Negro)',
      type: 'string',
      initialValue: ', explica y acompaña.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'parrafo1',
      title: 'Párrafo 1 (Definición de la especialidad y patologías)',
      type: 'text',
      rows: 5,
      initialValue:
        'La Reumatología es la especialidad médica dedicada al estudio, diagnóstico y tratamiento de las enfermedades que afectan al sistema musculoesquelético y al sistema inmunológico. Entre ellas se encuentran patologías autoinmunes complejas como la Artritis Reumatoide, Lupus Eritematoso Sistémico, Esclerosis sistémica, miopatías inflamatorias, vasculitis sistémicas entre otras, así como afecciones osteomusculares degenerativas de alta prevalencia, como la Osteoartritis y Osteoporosis.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'parrafo2',
      title: 'Párrafo 2 (Función del especialista)',
      type: 'text',
      rows: 4,
      initialValue:
        'La función de un especialista en Reumatología es brindar una evaluación precisa y un plan de tratamiento oportuno para lograr el control efectivo de estas condiciones, prevenir el daño articular y mejorar la calidad de vida de cada paciente.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'imagen',
      title: 'Foto de la sección',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texto alternativo (Descripción de la foto)',
          type: 'string',
          initialValue: 'Médica especialista en Reumatología y Clínica Médica',
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tarjetaFotoTitulo',
      title: 'Tarjeta sobre foto - Título violeta',
      type: 'string',
      initialValue: 'Bienestar Articular',
    }),
    defineField({
      name: 'tarjetaFotoSubtitulo',
      title: 'Tarjeta sobre foto - Subtítulo',
      type: 'string',
      initialValue: 'y del Sistema Inmune.',
    }),
    defineField({
      name: 'pilares',
      title: 'Tarjetas de Pilares (3 ítems)',
      type: 'array',
      description: 'Las 3 tarjetas inferiores de enfoque de atención.',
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
              rows: 2,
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
      subtitle: 'tarjetaFotoTitulo',
      media: 'imagen',
    },
  },
});