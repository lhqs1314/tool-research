/**
 * Markdown批量转换脚本
 * 功能：将源markdown文件夹转换为Docusaurus格式
 *
 * 使用方法：
 * pnpm tsx scripts/convert-markdown.ts
 */

import fs from 'fs';
import path from 'path';

// 配置
const CONFIG = {
  // 源文件夹路径
  sourcePath: '/Users/lhqs/devloper/workspace/lhqs-msic/lhqs-handbook/工具调研',
  // 目标文件夹路径
  targetPath: path.join(__dirname, '../docs'),
  // 是否清空目标文件夹
  cleanTarget: true,
};

interface FileInfo {
  sourcePath: string;
  targetPath: string;
  relativePath: string;
  folderName: string;
  fileName: string;
}

/**
 * 清空目标文件夹（保留.gitkeep等隐藏文件）
 */
function cleanTargetFolder(targetPath: string) {
  if (!fs.existsSync(targetPath)) {
    fs.mkdirSync(targetPath, { recursive: true });
    return;
  }

  const files = fs.readdirSync(targetPath);
  files.forEach(file => {
    if (!file.startsWith('.')) {
      const filePath = path.join(targetPath, file);
      if (fs.statSync(filePath).isDirectory()) {
        fs.rmSync(filePath, { recursive: true });
      } else {
        fs.unlinkSync(filePath);
      }
    }
  });
}

/**
 * 获取所有markdown文件
 */
function getAllMarkdownFiles(dir: string, baseDir: string = dir): FileInfo[] {
  const files: FileInfo[] = [];
  const items = fs.readdirSync(dir);

  items.forEach(item => {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      // 递归处理子文件夹
      files.push(...getAllMarkdownFiles(fullPath, baseDir));
    } else if (item.endsWith('.md')) {
      // 获取相对路径
      const relativePath = path.relative(baseDir, fullPath);
      const folderName = path.dirname(relativePath);

      files.push({
        sourcePath: fullPath,
        targetPath: path.join(CONFIG.targetPath, relativePath),
        relativePath,
        folderName: folderName === '.' ? 'root' : folderName,
        fileName: item,
      });
    }
  });

  return files;
}

/**
 * 生成文档标题（从文件内容中提取）
 */
function extractTitle(content: string): string {
  const match = content.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : '';
}

/**
 * 生成文档ID（用于sidebars配置）
 */
function generateDocId(relativePath: string): string {
  // 移除.md后缀
  let id = relativePath.replace(/\.md$/, '');
  // 统一使用正斜杠
  id = id.replace(/\\/g, '/');
  // README.md映射为父文件夹名
  if (id.endsWith('/README')) {
    id = id.replace(/\/README$/, '/index');
  }
  return id;
}

/**
 * 生成slug（URL路径）
 */
function generateSlug(relativePath: string): string {
  let slug = relativePath
    .replace(/\.md$/, '')
    .replace(/\\/g, '/');

  // README.md映射为父文件夹
  if (slug.endsWith('/README')) {
    const folderPath = slug.substring(0, slug.lastIndexOf('/'));
    // 如果folderPath为空（根目录的README），使用文件夹名
    return folderPath ? '/' + folderPath : '/';
  }

  return '/' + slug;
}

/**
 * 为markdown文件添加frontmatter
 */
function addFrontmatter(content: string, fileInfo: FileInfo): string {
  // 检查是否已有frontmatter
  if (content.startsWith('---')) {
    return content;
  }

  const title = extractTitle(content);
  const slug = generateSlug(fileInfo.relativePath);
  const isIndex = fileInfo.fileName.toLowerCase() === 'readme.md';

  const frontmatter = `---
title: ${title || fileInfo.fileName.replace('.md', '')}
slug: /${slug}
sidebar_position: ${isIndex ? 0 : 999}
tags: [${fileInfo.folderName === 'root' ? '工具调研' : fileInfo.folderName}]
---

`;

  return frontmatter + content;
}

/**
 * 转换单个文件
 */
function convertFile(fileInfo: FileInfo) {
  // 读取源文件
  const content = fs.readFileSync(fileInfo.sourcePath, 'utf-8');

  // 添加frontmatter
  const newContent = addFrontmatter(content, fileInfo);

  // 确保目标目录存在
  const targetDir = path.dirname(fileInfo.targetPath);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  // 写入目标文件
  fs.writeFileSync(fileInfo.targetPath, newContent, 'utf-8');

  console.log(`✓ ${fileInfo.relativePath}`);
}

/**
 * 生成侧边栏配置
 */
function generateSidebar(files: FileInfo[]): any {
  const sidebar: any = {};

  // 按文件夹分组
  const groups = new Map<string, FileInfo[]>();
  files.forEach(file => {
    const folder = file.folderName;
    if (!groups.has(folder)) {
      groups.set(folder, []);
    }
    groups.get(folder)!.push(file);
  });

  // 为每个分组生成配置
  const items: any[] = [];
  groups.forEach((groupFiles, folderName) => {
    if (folderName === 'root') {
      // 根目录文件
      groupFiles.forEach(file => {
        items.push({
          type: 'doc',
          id: generateDocId(file.relativePath),
          label: extractTitle(fs.readFileSync(file.sourcePath, 'utf-8')) || file.fileName,
        });
      });
    } else {
      // 子文件夹
      const readmeFile = groupFiles.find(f => f.fileName.toLowerCase() === 'readme.md');
      const otherFiles = groupFiles.filter(f => f.fileName.toLowerCase() !== 'readme.md');

      const categoryItems: any[] = [];

      if (readmeFile) {
        categoryItems.push({
          type: 'doc',
          id: generateDocId(readmeFile.relativePath),
          label: '概述',
        });
      }

      otherFiles.forEach(file => {
        categoryItems.push({
          type: 'doc',
          id: generateDocId(file.relativePath),
          label: extractTitle(fs.readFileSync(file.sourcePath, 'utf-8')) || file.fileName,
        });
      });

      items.push({
        type: 'category',
        label: folderName,
        items: categoryItems,
        collapsed: true,
      });
    }
  });

  return {
    tutorialSidebar: items,
  };
}

/**
 * 主函数
 */
async function main() {
  console.log('🚀 开始转换markdown文件...\n');

  // 1. 清空目标文件夹
  if (CONFIG.cleanTarget) {
    console.log('📁 清空目标文件夹...');
    cleanTargetFolder(CONFIG.targetPath);
  }

  // 2. 获取所有markdown文件
  console.log('🔍 扫描markdown文件...');
  const files = getAllMarkdownFiles(CONFIG.sourcePath);
  console.log(`找到 ${files.length} 个markdown文件\n`);

  // 3. 转换所有文件
  console.log('📝 转换文件:');
  files.forEach(file => convertFile(file));

  // 4. 生成侧边栏配置
  console.log('\n📋 生成侧边栏配置...');
  const sidebar = generateSidebar(files);
  const sidebarPath = path.join(__dirname, '../sidebars.ts');
  const sidebarContent = `import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/**
 * 自动生成的侧边栏配置
 * 由 scripts/convert-markdown.ts 生成
 */
const sidebars: SidebarsConfig = ${JSON.stringify(sidebar, null, 2)};

export default sidebars;
`;
  fs.writeFileSync(sidebarPath, sidebarContent, 'utf-8');

  console.log('\n✨ 转换完成!');
  console.log(`📊 统计:`);
  console.log(`   - 转换文件: ${files.length} 个`);
  console.log(`   - 目标路径: ${CONFIG.targetPath}`);
}

main().catch(console.error);
