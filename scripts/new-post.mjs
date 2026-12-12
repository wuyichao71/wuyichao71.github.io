#!/usr/bin/env node
// Usage: npm run new -- "文章标题" [文件名]
import fs from 'node:fs';
import path from 'node:path';

const [title, name] = process.argv.slice(2);
if (!title) {
  console.error('用法: npm run new -- "文章标题" [文件名]');
  process.exit(1);
}
const slug = (name ?? title).trim().replace(/[\s/\\?#%]+/g, '-');
const file = path.join('src/content/posts', `${slug}.md`);
if (fs.existsSync(file)) {
  console.error(`已存在: ${file}`);
  process.exit(1);
}
// Same format as the existing posts: local time, no time zone
const d = new Date();
const pad = (n) => String(n).padStart(2, '0');
const date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
fs.writeFileSync(
  file,
  `---\ntitle: ${title}\ndate: ${date}\ncategories: []\ntags: []\ndraft: true\n---\n\n摘要写在这里。\n\n<!--more-->\n\n正文。\n`,
);
console.log(`已创建 ${file}（draft: true，写完后删掉这一行即可发布）`);
