import { defineField, defineType } from 'sanity';

export const footerType = defineType({
  name: 'footer',
  title: 'Pie de Página (Footer)',
  type: 'document',
  fields: [
    defineField({
      name: 'fraseParte1',
      title: 'Frase superior - Inicio (Blanco)',
      type: 'string',
      initialValue: 'Salud articular &',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'fraseDestacada',
      title: 'Frase superior - Destacado (Celeste cursiva)',
      type: 'string',
      initialValue: 'bienestar integral',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'descripcionInstitucional',
      title: 'Descripción debajo del logo',
      type: 'text',
      rows: 3,
      initialValue:
        'Centro médico especializado en Reumatología y Clínica Médica a cargo de la Dra. Roselym Olivar. Diagnóstico preciso, alivio duradero y medicina con tiempo y empatía.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Enlace de Instagram',
      type: 'url',
      initialValue: 'https://www.instagram.com/cmlastrinitarias',
    }),
    defineField({
      name: 'facebookUrl',
      title: 'Enlace de Facebook',
      type: 'url',
      initialValue: 'https://www.facebook.com/cmlastrinitarias',
    }),
    defineField({
      name: 'textoProfesional',
      title: 'Firma profesional (Columna Contacto)',
      type: 'string',
      initialValue: 'Dra. Roselym Olivar • Reumatología y Clínica Médica',
    }),
    defineField({
      name: 'mapaEmbedUrl',
      title: 'URL de inserción del mapa (iframe src)',
      type: 'url',
      initialValue:
        'https://maps.google.com/maps?q=Pueyrredon%201324,%20Ramos%20Mejia,%20Buenos%20Aires&t=&z=15&ie=UTF8&iwloc=&output=embed',
    }),
    defineField({
      name: 'avisoLegal',
      title: 'Aviso médico legal inferior',
      type: 'text',
      rows: 2,
      initialValue:
        'La información de este sitio es orientativa y no reemplaza la consulta médica. Ante una urgencia, dirigite a la guardia más cercana o comunicate al 911 / 107 (SAME).',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'textoProfesional',
      subtitle: 'fraseDestacada',
    },
  },
});