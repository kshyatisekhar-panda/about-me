// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://kshyatisekhar-panda.vercel.app',
  // The old photographs page now lives on the hobbies page.
  redirects: {
    '/photos': '/hobbies#photographs',
  },
});
