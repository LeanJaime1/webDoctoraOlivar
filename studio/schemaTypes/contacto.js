import { defineArrayMember, defineField, defineType } from 'sanity';

export const contactoType = defineType({
  name: 'contacto',
  title: 'Sección Contacto y Turnos',
  type: 'document',
  fields: [
    defineField({
      name: 'etiquetaSuperior',
      title: 'Etiqueta superior',
      type: 'string',
      initialValue: 'Contacto y Turnos',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tituloParte1',
      title: 'Título - Inicio (Negro)',
      type: 'string',
      initialValue: 'Coordinemos tu',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tituloDestacado',
      title: 'Título - Palabra destacada (Violeta cursiva)',
      type: 'string',
      initialValue: 'próxima consulta',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'descripcion',
      title: 'Texto introductorio',
      type: 'text',
      rows: 4,
      initialValue:
        'Tu salud y tu tranquilidad son lo más importante. Agenda tu turno de Reumatología y recibe una atención integral, humana y especializada. Estamos para guiarte en cada paso de tu tratamiento con el compromiso, la empatía y la calidez que mereces.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'direccionValor',
      title: 'Dirección (Calle y localidad)',
      type: 'string',
      initialValue: 'Pueyrredón 1324, Ramos Mejía',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'direccionDetalle',
      title: 'Dirección - Detalle inferior',
      type: 'string',
      initialValue: 'Provincia de Buenos Aires',
    }),
    defineField({
      name: 'direccionMapsUrl',
      title: 'Enlace de Google Maps',
      type: 'url',
      initialValue:
        'https://www.google.com/maps/search/?api=1&query=Pueyrredon+1324,+Ramos+Mejia,+Buenos+Aires',
    }),
    defineField({
      name: 'horariosValor',
      title: 'Horarios de atención',
      type: 'string',
      initialValue: 'Lunes a Viernes • 9:00 a 18:00 h',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'horariosDetalle',
      title: 'Horarios - Detalle inferior',
      type: 'string',
      initialValue: 'Atención con turnos programados',
    }),
    defineField({
      name: 'telefonoVisible',
      title: 'Teléfono visible (Con formato)',
      type: 'string',
      initialValue: '+54 9 11 5704-3506',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'whatsappNumero',
      title: 'Número de WhatsApp para enlace (Solo números, sin + ni espacios)',
      type: 'string',
      description: 'Ej: 5491157043506',
      initialValue: '5491157043506',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'telefonoDetalle',
      title: 'Teléfono - Detalle inferior',
      type: 'string',
      initialValue: 'Respuesta rápida en horario de atención',
    }),
    defineField({
      name: 'email',
      title: 'Correo electrónico',
      type: 'string',
      initialValue: 'cmlastrinitarias@gmail.com',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'emailDetalle',
      title: 'Correo - Detalle inferior',
      type: 'string',
      initialValue: 'Consultas administrativas y envío de órdenes',
    }),
    defineField({
      name: 'motivosConsulta',
      title: 'Opciones de Motivo de Consulta (Botones de WhatsApp)',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      initialValue: [
        'Primera consulta',
        'Reumatología',
        'Capilaroscopia Periungueal',
        'Clínica Médica',
        'Seguimiento / Estudios',
        'Otras especialidades',
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    select: {
      title: 'etiquetaSuperior',
      subtitle: 'direccionValor',
    },
  },
});