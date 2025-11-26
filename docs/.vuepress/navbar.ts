/**
 * @see https://theme-plume.vuejs.press/config/navigation/ 查看文档了解配置详情
 *
 * Navbar 配置文件，它在 `.vuepress/plume.config.ts` 中被导入。
 */

import { defineNavbarConfig } from "vuepress-theme-plume";

export default defineNavbarConfig([
  { text: "首页", link: "/" },
  // { text: '博客', link: '/blog/' },
  // { text: '标签', link: '/blog/tags/' },
  // { text: '归档', link: '/blog/archives/' },
  { text: "公司详情", link: "/guide/README.md" },
   {
    text: "新业务探索",
    items: [
      { text: "创客教育", link: "/demo/README.md" },
      { text: "语音教育游戏", link: "/demo/README.md" },
      { text: "实业?", link: "/demo/README.md" },
    ],
  },{
    text: "业务相关部门",
    items: [
      { text: "土地相关单位", link: "/demo/README.md" },
      { text: "不动产相关单位", link: "/demo/README.md" },
      // { text: "不动产相关单元", link: "/demo/README.md" },
    ],
  }
]);
