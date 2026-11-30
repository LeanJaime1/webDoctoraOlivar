import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

export const client = createClient({
  projectId: 'yrvfqbky',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2024-05-01',
});

// Helper para convertir los objetos de imagen de Sanity en URLs reales
const builder = createImageUrlBuilder(client);

export const urlFor = (source) => {
  return builder.image(source);
};