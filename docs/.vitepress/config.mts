import { defineConfig } from 'vitepress'
import { readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '../zh')
const upstream = 'https://github.com/tiann/hapi'
const fork = 'https://github.com/litongjava/hapi'
const docs = 'https://github.com/deepseek-code-dev/hapi-docs'
const parts = ['开始使用', '会话与代理', '部署与排错']
function page(dir: string, file: string) {
  const body = readFileSync(resolve(root, dir, file), 'utf8')
  const text = body.match(/^# (.+)$/m)?.[1]
  if (!text) throw Error(`缺少标题：${file}`)
  const link = `/zh/${dir}/${file.slice(0, -3)}`
  const items = [...body.matchAll(/^## (.+) \{#([a-z-]+)\}$/gm)].map(([, text, id]) => ({ text, link: `${link}#${id}` }))
  return { text, link, items }
}
const sidebar = readdirSync(root).filter(d => /^\d{2}_/.test(d)).sort().map((dir, i) => ({
  text: parts[i],
  items: [{ ...page(dir, 'readme.md'), items: readdirSync(resolve(root, dir)).sort()
    .filter(file => /^\d{2}\.md$/.test(file)).map(file => page(dir, file)) }],
}))

export default defineConfig({
  lang: 'zh-CN', title: 'HAPI 分支手册', cleanUrls: true,
  description: '非官方中文文档：用手机连接自建 HAPI Hub，使用 DeepSeek Code、Codex 和其他本机代理。',
  sitemap: { hostname: 'https://hapi.io.nexus' },
  head: [['link', { rel: 'icon', href: '/mark.svg' }]],
  themeConfig: {
    logo: '/mark.svg',
    nav: [
      { text: '文档导航', link: '/zh/' }, { text: '手机配对', link: '/zh/01_start/02' },
      { text: 'DeepSeek Code', link: '/zh/02_agents/01' }, { text: '原作者仓库', link: upstream },
    ],
    sidebar: { '/zh/': sidebar },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    sidebarMenuLabel: '打开目录', returnToTopLabel: '返回顶部', darkModeSwitchLabel: '外观',
    footer: { message: `<a href="${upstream}">原作者仓库</a> · <a href="${fork}">DeepSeek Code 分支</a> · <a href="${docs}">文档仓库</a>`, copyright: '非官方分支手册 · HAPI 上游采用 AGPL-3.0' },
    search: { provider: 'local', options: {
      translations: { button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' }, modal: {
        displayDetails: '显示详情', resetButtonTitle: '清空搜索', noResultsText: '没有匹配的结果',
        footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
      } },
      miniSearch: { options: {
        tokenize: (text: string) => Array.from(new Intl.Segmenter('zh-CN', { granularity: 'word' }).segment(text))
          .filter(item => item.isWordLike).map(item => item.segment),
      }, searchOptions: { prefix: true, combineWith: 'AND' } },
    } },
  },
})
