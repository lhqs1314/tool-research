import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: '工具调研知识库',
  tagline: '精选开发者工具生态全景图 - 提升效率，拥抱未来',
  favicon: 'img/favicon.svg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://docs.tools.ninthfeast.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: '/',

  // GitHub pages deployment config
  organizationName: 'lhqs',
  projectName: 'tool-research',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  // SEO configuration via headTags
  headTags: [
    // Canonical URL
    {
      tagName: 'link',
      attributes: {
        rel: 'canonical',
        href: 'https://docs.tools.ninthfeast.com',
      },
    },
    // Robots
    {
      tagName: 'meta',
      attributes: {
        name: 'robots',
        content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
      },
    },
    // Keywords
    {
      tagName: 'meta',
      attributes: {
        name: 'keywords',
        content: '开发者工具, AI工具, 效率工具, 代码工具, 开发效能, developer tools, AI tools',
      },
    },
    // Author
    {
      tagName: 'meta',
      attributes: {
        name: 'author',
        content: 'lhqs',
      },
    },
    // Contact
    {
      tagName: 'meta',
      attributes: {
        name: 'contact',
        content: 'lhqs1314@gmail.com',
      },
    },
    // Open Graph
    {
      tagName: 'meta',
      attributes: {
        property: 'og:type',
        content: 'website',
      },
    },
    {
      tagName: 'meta',
      attributes: {
        property: 'og:locale',
        content: 'zh_CN',
      },
    },
    // Twitter Card
    {
      tagName: 'meta',
      attributes: {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
    },
  ],

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          showLastUpdateTime: false,
          showLastUpdateAuthor: false,
          editUrl: 'https://github.com/lhqs1314/tool-research/edit/main/',
        },
        blog: false, // 禁用博客功能
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
        gtag: {
          trackingID: 'G-XXXXXXXXXX', // 替换为实际的Google Analytics ID
          anonymizeIP: true,
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Social card for SEO (Open Graph and Twitter)
    image: 'img/og-image.png',
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    metadata: [
      {name: 'theme-color', content: '#1a1a1a'},
      {name: 'apple-mobile-web-app-capable', content: 'yes'},
      {name: 'apple-mobile-web-app-status-bar-style', content: 'black'},
    ],
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    navbar: {
      title: '工具调研知识库',
      logo: {
        alt: '工具调研知识库 Logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
      },
      hideOnScroll: true,
      items: [],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '📖 文档分类',
          items: [
            {
              label: 'AI工具全景',
              to: '/docs/AI工具全景图',
            },
            {
              label: 'AI辅助开发',
              to: '/docs/AI辅助开发工具',
            },
            {
              label: '开发者效能',
              to: '/docs/开发者效能工具',
            },
          ],
        },
        {
          title: '🛠️ 工具生态',
          items: [
            {
              label: '代码质量与安全',
              to: '/docs/代码质量与安全工具',
            },
            {
              label: '数据库管理',
              to: '/docs/数据库管理与可视化工具',
            },
            {
              label: 'API文档生成',
              to: '/docs/API文档自动生成工具',
            },
          ],
        },
        {
          title: '🔗 资源链接',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/lhqs',
            },
            {
              label: '反馈与建议',
              href: 'https://github.com/lhqs1314/tool-research/issues',
            },
          ],
        },
        {
          title: '👤 关于作者',
          items: [
            {
              label: '作者：lhqs',
              href: 'https://github.com/lhqs',
            },
            {
              label: '邮箱：lhqs1314@gmail.com',
              href: 'mailto:lhqs1314@gmail.com',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} 工具调研知识库 | 作者：lhqs | <a href="mailto:lhqs1314@gmail.com" style="color: inherit;">lhqs1314@gmail.com</a>`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['bash', 'json', 'typescript', 'javascript', 'python', 'yaml', 'markdown'],
      magicComments: [
        {
          className: 'theme-code-block-highlighted-line',
          line: 'highlight-next-line',
          block: {start: 'highlight-start', end: 'highlight-end'},
        },
        {
          className: 'code-block-error-line',
          line: 'This will error',
        },
      ],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 5,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
