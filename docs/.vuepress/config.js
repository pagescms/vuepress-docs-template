const { readdirSync } = require('node:fs')

const guides = readdirSync('docs/guide')
  .filter(file => file.endsWith('.md') && file !== 'README.md')
  .sort()
  .map(file => '/guide/' + file.slice(0, -3))

module.exports = {
  title: 'Field guide',
  themeConfig: { sidebar: ['/guide/', ...guides] },
}
