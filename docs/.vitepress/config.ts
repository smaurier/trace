import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Training App',
  description: 'Documentation du projet',
  markdown: {
    // Le code en ligne est du texte, pas un gabarit Vue. Sans v-pre, Vue
    // evalue ses moustaches : `{{ expanded }}` s'affiche vide, et une
    // expression invalide casse tout le build.
    config: (md) => {
      const render = md.renderer.rules.code_inline!
      md.renderer.rules.code_inline = (tokens, idx, options, env, self) =>
        render(tokens, idx, options, env, self).replace(/^<code/, '<code v-pre')
    },
  },
  themeConfig: {
    nav: [
      { text: 'Accueil', link: '/' },
    ],
    sidebar: [
      {
        text: 'Projet',
        items: [
          { text: 'Spécifications', link: '/specs' },
          { text: 'Architecture', link: '/architecture' },
          { text: 'Changelog', link: '/changelog' },
        ],
      },
    ],
    socialLinks: [],
  },
})
