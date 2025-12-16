import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: '工具调研知识库',
  tagline: '精选开发者工具生态全景图 - 提升效率，拥抱未来',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://tools.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'lhqs',
  projectName: 'tool-research',

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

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
        },
        blog: false, // 禁用博客功能
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/social-card.jpg',
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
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
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: '📚 工具文档',
        },
        {
          type: 'search',
          position: 'right',
        },
        {
          href: 'https://github.com/lhqs/tool-research',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub repository',
        },
      ],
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
              href: 'https://github.com/lhqs/tool-research/issues',
            },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} 工具调研知识库. 基于 Docusaurus 构建`,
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
