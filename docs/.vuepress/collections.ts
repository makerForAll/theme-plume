/**
 * @see https://theme-plume.vuejs.press/guide/collection/ 查看文档了解配置详情。
 *
 * Collections 配置文件，它在 `.vuepress/plume.config.ts` 中被导入。
 *
 * 请注意，你应该先在这里配置好 Collections，然后再启动 vuepress，主题会在启动 vuepress 时，
 * 读取这里配置的 Collections，然后在与 Collection 相关的 Markdown 文件中，自动生成 permalink。
 *
 * collection 的  type 为 `post` 时，表示为 文档列表类型（即没有侧边导航栏，有文档列表页）
 * 可用于实现如 博客、专栏 等以文章列表聚合形式的文档集合 （内容相对碎片化的）
 *
 * collection 的 type 为 `doc` 时，表示为文档类型（即有侧边导航栏）
 * 可用于实现如 笔记、知识库、文档等以侧边导航栏形式的文档集合 （内容强关联、成体系的）
 * 如果发现 侧边栏没有显示，那么请检查你的配置是否正确，以及 Markdown 文件中的 permalink
 * 是否是以对应的 Collection 配置的 link 的前缀开头。 是否展示侧边栏是根据 页面链接 的前缀 与 `collection.link`
 * 的前缀是否匹配来决定。
 */

/**
 * 在受支持的 IDE 中会智能提示配置项。
 *
 * - `defineCollections` 是用于定义 collection 集合的帮助函数
 * - `defineCollection` 是用于定义单个 collection 配置的帮助函数
 *
 * 通过 `defineCollection` 定义的 collection 配置，应该填入 `defineCollections` 中
 */
import { defineCollection, defineCollections } from 'vuepress-theme-plume'

const blog = defineCollection({
  // post 类型，这里用于实现 博客功能
  type: 'post',
  // 文档集合所在目录，相对于 `docs`
  dir: 'blog',
  // 文档标题，它将用于在页面的面包屑导航中显示
  title: 'Blog',
  // 文章列表页的链接，如果 `linkPrefix` 未定义，它也将作为 相关的文章的 permalink 的前缀
  link: '/blog/',
  //   linkPrefix: '/article/', // 相关文章的链接前缀
  //   postList: true, // 是否启用文章列表页
  //   tags: true, // 是否启用标签页
  //   archives: true, // 是否启用归档页
  //   categories: true, // 是否启用分类页
  //   postCover: 'right', // 文章封面位置
  //   pagination: 15, // 每页显示文章数量
})

const demoDoc = defineCollection({
  // doc 类型，该类型带有侧边栏
  type: 'doc',
  // 文档集合所在目录，相对于 `docs`
  dir: 'demo',
  // `dir` 所指向的目录中的所有 markdown 文件，其 permalink 需要以 `linkPrefix` 配置作为前缀
  // 如果 前缀不一致，则无法生成侧边栏。
  // 所以请确保  markdown 文件的 permalink 都以 `linkPrefix` 开头
  linkPrefix: '/demo',
  // 文档标题，它将用于在页面的面包屑导航中显示
  title: 'Demo',
  // 手动配置侧边栏结构
  sidebar: ['', 'foo', 'bar'],
  // 根据文件结构自动生成侧边栏
  // sidebar: 'auto',
})

const guide = defineCollection({
  type: 'doc',
  dir: 'guide',
  title: '指南',
  // 禁用自动写入 permalink，避免点击后跳转到随机链接
  autoFrontmatter: { permalink: false },
  sidebar: [
    
    { text: '说明', icon: 'mdi:home-city', link: '/guide/' },
    {
      text: '银龙实业(茅草)',       // 组标题（中文）
      icon: 'mdi:home-city',    // 可选：组图标
      prefix: '/guide/ylsy/',  // 组内页面的公共前缀
      collapsed: true,         // 可折叠（默认展开）
      items: [
        // '0.ylsy-land',
        { text: '土地运营(待上线)',icon: 'game-icons:light-bulb'},
        { text: '维护相关',icon: 'game-icons:light-bulb',link: '/guide/ylsy/1.ylsy-maintenance.md'},
        { text: '不动产1运营(商铺,办公,厂房)',icon: 'noto:light-bulb',link: '/guide/ylsy/2.ylsy-shop.md'},
        // { text: '招商经纪人',icon: 'game-icons:light-bulb',link: '/guide/ylsy/3.ylsy-b.md'},
        // '1.ylsy-maintenance',
        // '2.ylsy-shop',
        // '3.ylsy-house',
      ],
    },
    {
      text: '银龙管业(茅草)',       // 组标题（中文）
      icon: 'mdi:home-city',    // 可选：组图标
      prefix: '/guide/ylgy/',  // 组内页面的公共前缀
      collapsed: true,         // 可折叠（默认展开）
      items: [
        // '1.ylgy-land',
        { text: '土地运营(待上线)',icon: 'game-icons:light-bulb'},
        { text: '维护相关',icon: 'game-icons:light-bulb',link: '/guide/ylgy/1.ylgy-maintenance.md'},
        { text: '不动产1运营(综合楼,厂房)',icon: 'noto:light-bulb',link: '/guide/ylgy/2.ylgy-shop.md'},
        // { text: '土地运营(待上线)'},
        // '1.ylgy-maintenance',
        // '2.ylgy-shop',
        // '3.ylgy-house',
      ],
    },
    {
      text: '银龙管业(大桥路)',       // 组标题（中文）
      icon: 'mdi:home-city',    // 可选：组图标
      prefix: '/guide/ylgy2/',  // 组内页面的公共前缀
      collapsed: true,         // 可折叠（默认展开）
      items: [
        { text: '土地运营(待上线)',icon: 'game-icons:light-bulb'},
        { text: '维护相关',icon: 'game-icons:light-bulb',link: '/guide/ylgy2/1.ylgy2-maintenance.md'},
        { text: '不动产1运营(综合楼,厂房)',icon: 'noto:light-bulb',link: '/guide/ylgy2/2.ylgy2-shop.md'},
        // { text: '土地运营(待上线)'},
        // '1.ylgy2-maintenance',
        // '2.ylgy2-shop',
        // '3.ylgy2-house',
      ],
    },
    {
      text: '银龙房地产',       // 组标题（中文）
      icon: 'mdi:home-city',    // 可选：组图标
      prefix: '/guide/ylfdc/',  // 组内页面的公共前缀
      collapsed: true,         // 可折叠（默认展开）
      items: [
        // '1.ylfdc-land',ylfdc-company.md
        { text: '公司-基础运营',icon: 'noto:light-bulb',link: '/guide/ylfdc/ylfdc-company.md'},
        {
          text: '业务线-土地运营',
          icon: 'game-icons:light-bulb',
          collapsed: true,
          items: [
            { text: '1期景观工程', icon: 'mdi:land-fields', link: '/guide/ylfdc/0.ylfdc-land-1.md' },
            { text: '山体公园工程', icon: 'mdi:land-fields', link: '/guide/ylfdc/0.ylfdc-land-1_1.md' },
            { text: '2期景观工程', icon: 'mdi:land-fields', link: '/guide/ylfdc/0.ylfdc-land-2.md' },
            { text: '3期景观工程', icon: 'mdi:land-fields', link: '/guide/ylfdc/0.ylfdc-land-3.md' },
          ],
        },
        { text: '业务线-维护相关',icon: 'game-icons:light-bulb',link: '/guide/ylfdc/1.ylfdc-maintenance.md'},
        { text: '业务线-不动产1运营(商铺)',icon: 'noto:light-bulb',link: '/guide/ylfdc/2.ylfdc-shop2.md'},
        { text: '业务线-不动产2运营(商品房)',icon: 'noto:light-bulb',link: '/guide/ylfdc/3.ylfdc-house.md'},
        // { text: '土地运营(待上线)'},
        // '1.ylfdc-maintenance',
        // '2.ylfdc-shop',
        // '3.ylfdc-house',
      ],
    },
    {
      text: '武汉翔星',       // 组标题（中文）
      icon: 'mdi:home-city',    // 可选：组图标
      prefix: '/guide/whxx/',  // 组内页面的公共前缀
      collapsed: true,         // 可折叠（默认展开）
      items: [
        // '1.whxx-land',
        { text: '土地运营(待上线)',icon: 'game-icons:light-bulb'},
        { text: '维护相关',icon: 'game-icons:light-bulb',link: '/guide/whxx/1.whxx-maintenance.md'},
        { text: '不动产1运营(商铺)',icon: 'noto:light-bulb',link: '/guide/whxx/2.whxx-shop.md'},
        // { text: '土地运营(待上线)'},
        // '1.whxx-maintenance',
        // '2.whxx-shop',
      ],
    },
    // 其他分组可以继续补充……
  ],
  sidebarCollapsed: false,   // 默认展开
  // sidebarScrollbar: true, // 显示滚动条（默认 true）
})

/**
 * 导出所有的 collections
 * (blog 为博客示例，如果不需要博客功能，请删除)
 * (demoDoc 为参考示例，如果不需要它，请删除)
 */
export default defineCollections([
  blog,
  demoDoc,
  guide,
])
