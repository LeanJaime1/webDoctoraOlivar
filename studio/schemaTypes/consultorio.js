import { defineArrayMember, defineField, defineType } from 'sanity';

export const consultorioType = defineType({
  name: 'consultorio',
  title: 'Sección El Consultorio',
  type: 'document',
  fields: [
    defineField({
      name: 'etiquetaSuperior',
      title: 'Etiqueta superior',
      type: 'string',
      initialValue: 'El Consultorio',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tituloParte1',
      title: 'Título - Inicio (Negro)',
      type: 'string',
      initialValue: 'Un espacio pensado para',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tituloDestacado',
      title: 'Título - Palabra destacada (Celeste cursiva)',
      type: 'string',
      initialValue: 'tu tranquilidad',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'descripcion',
      title: 'Descripción general',
      type: 'text',
      rows: 3,
      initialValue:
        'Instalaciones modernas y accesibles diseñadas para brindarte una atención médica cálida, puntual y sin esperas innecesarias.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'foto1',
      title: 'Foto 1 (Columna izquierda)',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texto alternativo',
          type: 'string',
          initialValue: 'Interior del consultorio médico en Centro Médico Las Trinitarias',
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'etiquetaFoto1',
      title: 'Etiqueta sobre Foto 1',
      type: 'string',
      initialValue: 'Atención personalizada',
    }),
    defineField({
      name: 'foto2',
      title: 'Foto 2 (Columna central)',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Texto alternativo',
          type: 'string',
          initialValue: 'Sala de recepción y espera de Centro Médico Las Trinitarias',
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'etiquetaFoto2',
      title: 'Etiqueta sobre Foto 2',
      type: 'string',
      initialValue: 'Confort y calidez',
    }),
    defineField({
      name: 'tarjetaTitulo',
      title: 'Tarjeta derecha - Título',
      type: 'string',
      initialValue: 'Comodidad en cada visita',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tarjetaDescripcion',
      title: 'Tarjeta derecha - Descripción',
      type: 'text',
      rows: 3,
      initialValue:
        'Diseñamos cada detalle de Centro Médico Las Trinitarias para que tu consulta transcurra en un entorno sereno y cuidado.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'comodidades',
      title: 'Lista de comodidades (Ítems con tilde)',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      initialValue: [
        'Ambiente climatizado y accesible en planta baja',
        'Sala de espera confortable con turnos puntuales',
        'Equipamiento diagnóstico en consultorio',
        'Ubicación céntrica de fácil acceso',
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'enlaceTexto',
      title: 'Tarjeta derecha - Texto del enlace inferior',
      type: 'string',
      initialValue: 'Cómo llegar al centro',
    }),
  ],
  preview: {
    select: {
      title: 'etiquetaSuperior',
      subtitle: 'tarjetaTitulo',
      media: 'foto1',
    },
  },
});