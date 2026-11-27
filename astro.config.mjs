import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const site = process.env.ASTRO_SITE || 'https://yd404.github.io';
const base = process.env.ASTRO_BASE || '/';

export default defineConfig({
  site,
  base,
  integrations: [react()],
  vite: {
    ssr: {
      noExternal: [
        '@mui/material',
        '@mui/lab',
        '@mui/icons-material',
        '@mui/system',
        '@mui/utils',
      ],
    },
  },
});
