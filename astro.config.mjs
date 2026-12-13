
// @ts-check
import { defineConfig } from 'astro/config';

import starlight from '@astrojs/starlight';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';


import { unified } from '@astrojs/markdown-remark';
import { remarkLearningBlocks } from './src/plugins/learning-blocks.js';
import remarkDirective from 'remark-directive';
import { sidebar } from './src/data/sidebar';

const base = '/rad4notes';

export default defineConfig({
  site: 'https://limosrad.github.io',
  base,
 
  integrations: [

    starlight({
      title: 'Rad4Notes',
      customCss: ['./src/styles/custom.css'],
      locales: {
        root: {
          label: 'English',
          lang: 'en',
        },
      },

      head: [
        {
          tag: 'script',
          attrs: {
            src: `${base}/external-links.js`,
            defer: true,
          },
        },
      ],

      sidebar,
      
      components: {
        ThemeSelect: './src/components/ThemeSelect.astro',
        PageTitle: './src/components/PageTitleWithBreadcrumbs.astro',
      },  
    }),
    mdx(),
  ],
  
  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkMath,
        remarkDirective,
        remarkLearningBlocks,
      ],
      rehypePlugins: [
        rehypeKatex,
      ],
    }),
  },

});
