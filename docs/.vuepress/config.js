const { readdirSync } = require('node:fs')

const guides = readdirSync('docs/guide')
  .filter(file => file.endsWith('.md') && file !== 'README.md')
  .sort()
  .map(file => '/guide/' + file.slice(0, -3))

module.exports = {
  title: 'Field guide',
  markdown: {
    extendMarkdown(md) {
      md.core.ruler.before('block', 'guide-title', state => {
        const file = state.env.relativePath
        if (file?.startsWith('guide/') && file !== 'guide/README.md') {
          state.src = '<h1>{{ $frontmatter.title }}</h1>\n\n' + state.src
        }
      })
    },
  },
  themeConfig: { sidebar: ['/guide/', ...guides] },
}
