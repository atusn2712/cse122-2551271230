#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VOID_TAGS = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const DEPRECATED_TAGS = new Set(['b', 'i', 'u', 'center', 'font', 'big', 'strike', 'tt']);
const VI_WORDS = new Set((
  'anh bai bo buc cam can cao chao chau che chi chinh chuc cong cot cuc cuoi dai dam danh dau de dem den dia dieu dinh do doan dong du dung duong gai gia gio giua goi gom hai hanh hat hen hoa hoc hoi hong huong khac khai khong khung ky lai lam lan lao lien loai luoi ma mai mang mau me mo mon mot muc nam nen nga ngay ngoi nguoc nha nhan nhat nhieu nho nhung noi nua nuoc ong phai phan pho phong phu qua quoc ra rang rao ren roi rong sang sau se son suong ta tai tam tan tao ten thac tham than thang thanh the thien thoi thong thu thuc thuyen tiem tien tieu tim toan toi ton trai trang tri tron trong truc tung tuy uoc vach van vang vao vat ve vien viet vinh voi vong vuon xanh xay xe xem xin xuan xuong yeu'
).split(/\s+/));

function parseAttrs(raw) {
  const attrs = {};
  const re = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
  let m;
  while ((m = re.exec(raw))) {
    const value = m[2] !== undefined ? m[2] : m[3] !== undefined ? m[3] : m[4] !== undefined ? m[4] : '';
    attrs[m[1].toLowerCase()] = value;
  }
  return attrs;
}

function parseHtml(src) {
  const root = { tag: '#root', attrs: {}, children: [], parent: null };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<![^>]*>|<\/?([a-zA-Z][\w:-]*)((?:\s+[^<>]*?)?)(\/?)>/g;
  let m;
  while ((m = re.exec(src))) {
    const full = m[0];
    if (full.startsWith('<!--') || full.startsWith('<!')) continue;
    const tag = m[1].toLowerCase();
    if (full.startsWith('</')) {
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tag === tag) {
          stack.length = i;
          break;
        }
      }
      continue;
    }
    const node = { tag, attrs: parseAttrs(m[2] || ''), children: [], parent: stack[stack.length - 1] };
    stack[stack.length - 1].children.push(node);
    if (!VOID_TAGS.has(tag) && m[3] !== '/') stack.push(node);
  }
  return root;
}

function walk(node, fn) {
  fn(node);
  for (const child of node.children) walk(child, fn);
}

function flattenRules(text, media, rules) {
  let idx = 0;
  while (idx < text.length) {
    const open = text.indexOf('{', idx);
    if (open === -1) break;
    const pre = text.slice(idx, open).trim();
    let depth = 1;
    let j = open + 1;
    while (j < text.length && depth > 0) {
      if (text[j] === '{') depth++;
      else if (text[j] === '}') depth--;
      j++;
    }
    const inner = text.slice(open + 1, j - 1);
    if (pre.startsWith('@media')) {
      flattenRules(inner, pre, rules);
    } else if (pre && !pre.startsWith('@')) {
      const decls = {};
      for (const part of inner.split(';')) {
        const k = part.indexOf(':');
        if (k > 0) decls[part.slice(0, k).trim()] = part.slice(k + 1).trim();
      }
      rules.push({ selector: pre, decls, media });
    }
    idx = j;
  }
}

function parseCss(src) {
  const clean = src.replace(/\/\*[\s\S]*?\*\//g, '');
  const rules = [];
  flattenRules(clean, null, rules);
  return rules;
}

function lineNumbers(text, predicate) {
  const out = [];
  text.split(/\r?\n/).forEach((line, i) => {
    if (predicate(line, i)) out.push(i + 1);
  });
  return out;
}

function isVietnameseClass(name) {
  const tokens = name.toLowerCase().split(/[-_]+/).filter(Boolean);
  return tokens.some((t) => VI_WORDS.has(t));
}

function collectClassesFromSelector(selector) {
  const out = new Set();
  for (const m of selector.matchAll(/\.([a-zA-Z_][\w-]*)/g)) out.add(m[1]);
  return out;
}

function checkRootReadme(findings) {
  const readmePath = path.join(ROOT, 'README.md');
  if (!fs.existsSync(readmePath)) {
    findings.major.push('Thiếu README.md ở thư mục gốc repository');
    return;
  }
  const text = fs.readFileSync(readmePath, 'utf8');
  const lines = text.split(/\r?\n/).length;
  if (lines < 20) findings.major.push(`README.md quá ngắn (${lines} dòng, yêu cầu ≥ 20)`);
  const checks = [
    [/mô tả|giới thiệu/i, 'phần Mô tả/Giới thiệu'],
    [/cấu trúc/i, 'phần Cấu trúc thư mục'],
    [/cách chạy|cài đặt/i, 'phần Cách chạy'],
    [/tác giả/i, 'phần Tác giả'],
    [/!\[|screenshots/i, 'ảnh chụp màn hình'],
  ];
  for (const [re, label] of checks) {
    if (!re.test(text)) findings.major.push(`README.md thiếu ${label}`);
  }
  if (!fs.existsSync(path.join(ROOT, '.gitignore'))) {
    findings.suggestion.push('Chưa có .gitignore ở thư mục gốc');
  }
}

function checkGitHistory(name, findings) {
  try {
    const out = execSync(`git -C "${ROOT}" log --format=%s -- ${name}`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (!out) return;
    const messages = out.split(/\r?\n/).filter(Boolean);
    if (messages.length < 2) {
      findings.suggestion.push(`Lịch sử commit cho ${name} chỉ có ${messages.length} commit`);
    }
    const conventional = /^(feat|fix|docs|style|refactor|test|chore|perf|build|ci)(\([^)]+\))?: .+/;
    const bad = messages.filter((msg) => !conventional.test(msg));
    if (bad.length) {
      findings.suggestion.push(`Có ${bad.length} commit không theo Conventional Commits (ví dụ: "${bad[0].slice(0, 60)}")`);
    }
  } catch {
    // bỏ qua nếu không chạy được git
  }
}

function checkExercise(name, rootFindings) {
  const dir = path.join(ROOT, name);
  const findings = { critical: [], major: [], minor: [], suggestion: [] };
  if (!fs.existsSync(dir)) {
    findings.critical.push(`Không tìm thấy thư mục ${name}`);
    return findings;
  }
  Object.assign(findings, {
    critical: [...rootFindings.critical],
    major: [...rootFindings.major],
    minor: [...rootFindings.minor],
    suggestion: [...rootFindings.suggestion],
  });

  const htmlPath = path.join(dir, 'index.html');
  const stylePath = path.join(dir, 'css', 'style.css');
  if (!fs.existsSync(htmlPath)) findings.critical.push('Thiếu index.html');
  if (!fs.existsSync(stylePath)) findings.critical.push('Thiếu css/style.css');
  if (!fs.existsSync(htmlPath)) return findings;

  const html = fs.readFileSync(htmlPath, 'utf8');
  const css = fs.existsSync(stylePath) ? fs.readFileSync(stylePath, 'utf8') : '';
  const tree = parseHtml(html);
  const nodes = [];
  walk(tree, (n) => nodes.push(n));
  const htmlClasses = new Set();
  for (const n of nodes) {
    for (const c of (n.attrs.class || '').split(/\s+/).filter(Boolean)) htmlClasses.add(c);
  }

  if (!/^<!DOCTYPE html>/i.test(html.trimStart())) findings.minor.push('Thiếu <!DOCTYPE html>');
  if (!/<html[^>]*\slang="vi"/i.test(html)) findings.minor.push('Thẻ <html> thiếu lang="vi"');
  if (!/<meta[^>]*charset/i.test(html)) findings.minor.push('Thiếu <meta charset>');
  if (!/<meta[^>]*name="viewport"/i.test(html)) findings.minor.push('Thiếu <meta name="viewport">');
  if (!/<meta[^>]*name="description"[^>]*content="[^"]{10,}"/i.test(html)) findings.minor.push('Thiếu hoặc quá ngắn <meta name="description">');
  if (!/<title>[^<]{3,}<\/title>/i.test(html)) findings.minor.push('Thiếu hoặc quá ngắn <title>');

  const links = nodes.filter((n) => n.tag === 'link' && /stylesheet/i.test(n.attrs.rel || ''));
  if (!links.length) {
    findings.critical.push('Không có <link rel="stylesheet"> nạp CSS');
  } else {
    const href = links[0].attrs.href || '';
    if (href !== 'css/style.css') findings.major.push(`Đường dẫn CSS không đúng chuẩn: "${href}" (mong đợi "css/style.css")`);
    const target = path.join(dir, href);
    if (href && !fs.existsSync(target)) findings.critical.push(`Tệp CSS được nạp không tồn tại: ${href}`);
  }

  if (!nodes.some((n) => n.tag === 'main')) findings.major.push('Thiếu thẻ <main> bao nội dung');
  if (!nodes.some((n) => n.tag === 'h1')) findings.minor.push('Thiếu thẻ <h1>');

  for (const n of nodes) {
    if (DEPRECATED_TAGS.has(n.tag)) {
      findings.minor.push(`Dùng thẻ trình bày <${n.tag}> thay vì thẻ ngữ nghĩa (<strong>/<em>…)`);
    }
  }

  const ids = new Map();
  for (const n of nodes) {
    if (n.attrs.id) ids.set(n.attrs.id, (ids.get(n.attrs.id) || 0) + 1);
  }
  for (const [id, count] of ids) {
    if (count > 1) findings.minor.push(`Trùng id="${id}" (${count} lần)`);
  }

  const imgs = nodes.filter((n) => n.tag === 'img');
  for (const img of imgs) {
    const src = img.attrs.src || '';
    const label = src || '(không có src)';
    if (!src) findings.critical.push('<img> thiếu thuộc tính src');
    else if (!/^(https?:|data:)/i.test(src) && !fs.existsSync(path.join(dir, src))) {
      findings.critical.push(`Ảnh không tồn tại: ${src}`);
    }
    if (!img.attrs.alt || img.attrs.alt.trim().length < 4) findings.minor.push(`Ảnh ${label} thiếu alt mô tả`);
    if (!/^\d+$/.test(img.attrs.width || '') || !/^\d+$/.test(img.attrs.height || '')) {
      findings.minor.push(`Ảnh ${label} thiếu width/height hợp lệ (gây nhảy layout)`);
    }
    if ((img.attrs.loading || '') !== 'lazy' || (img.attrs.decoding || '') !== 'async') {
      findings.suggestion.push(`Ảnh ${label} nên có loading="lazy" và decoding="async"`);
    }
  }

  for (const parent of nodes) {
    const children = parent.children;
    for (let i = 0; i < children.length - 1; i++) {
      if (children[i].tag === 'ul' && children[i + 1].tag === 'ul') {
        findings.minor.push('Có nhiều <ul> liền kề rời rạc, nên lồng danh sách con vào trong <li> thay vì tách <ul>');
        break;
      }
    }
  }

  const viClasses = [...htmlClasses].filter(isVietnameseClass);
  if (viClasses.length) {
    findings.major.push(`Class tiếng Việt không dấu: ${viClasses.map((c) => `.${c}`).join(', ')}`);
  }

  if (css) {
    const cleanCss = css.replace(/\/\*[\s\S]*?\*\//g, '');
    const opens = (cleanCss.match(/{/g) || []).length;
    const closes = (cleanCss.match(/}/g) || []).length;
    if (opens !== closes) findings.critical.push(`CSS lệch ngoặc nhọn: ${opens} "{" và ${closes} "}"`);

    const rules = parseCss(css);
    const definedVars = new Set();
    for (const r of rules) {
      for (const prop of Object.keys(r.decls)) {
        if (prop.startsWith('--')) definedVars.add(prop);
      }
    }
    const usedVars = new Set();
    for (const r of rules) {
      for (const [prop, value] of Object.entries(r.decls)) {
        const opensVar = (value.match(/var\(/g) || []).length;
        const validVar = (value.match(/var\(\s*--[\w-]+(?:\s*,\s*[^)]*)?\)/g) || []).length;
        if (opensVar > validVar) {
          findings.critical.push(`Cú pháp var() có thể sai trong "${prop}: ${value}"`);
        }
        for (const m of value.matchAll(/var\(\s*(--[\w-]+)/g)) usedVars.add(m[1]);
      }
    }
    for (const v of usedVars) {
      if (!definedVars.has(v)) findings.critical.push(`Biến CSS ${v} được dùng nhưng chưa định nghĩa trong :root`);
    }

    if (!/@media[^{]*\{/.test(cleanCss)) {
      findings.major.push('Không có @media query nào (thiếu thiết kế responsive)');
    }

    const cssClasses = new Set();
    for (const r of rules) {
      for (const c of collectClassesFromSelector(r.selector)) cssClasses.add(c);
    }
    for (const c of cssClasses) {
      if (!htmlClasses.has(c)) findings.major.push(`Class .${c} có trong CSS nhưng không có trong HTML (nguy cơ lệch selector)`);
    }

    const trailWs = lineNumbers(css, (l) => /[ \t]+$/.test(l));
    if (trailWs.length) findings.minor.push(`CSS có khoảng trắng thừa cuối dòng tại dòng ${trailWs.slice(0, 8).join(', ')}${trailWs.length > 8 ? '…' : ''}`);
    if (/\t/.test(css)) findings.minor.push('CSS có ký tự tab (không nhất quán thụt lề)');
    if (!css.endsWith('\n')) findings.minor.push('CSS thiếu newline ở cuối tệp');
    if (/\n\s*\n\s*\n/.test(css)) findings.minor.push('CSS có nhiều dòng trống liên tiếp');
    if (/\n\n+$/.test(css)) findings.minor.push('CSS có dòng trống thừa ở cuối tệp');

    const lines = css.split(/\r?\n/);
    let depth = 0;
    const badIndent = [];
    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      if (trimmed && depth === 0 && /^\s/.test(line) && !trimmed.startsWith('}')) badIndent.push(idx + 1);
      depth += (line.match(/{/g) || []).length - (line.match(/}/g) || []).length;
    });
    if (badIndent.length) findings.minor.push(`CSS thụt lề thừa ở cấp ngoài cùng tại dòng ${badIndent.slice(0, 8).join(', ')}${badIndent.length > 8 ? '…' : ''}`);
  }

  const shot = path.join(ROOT, 'docs', 'screenshots', `${name}.png`);
  if (!fs.existsSync(shot)) findings.suggestion.push(`Chưa có ảnh chụp docs/screenshots/${name}.png`);
  const readmePath = path.join(ROOT, 'README.md');
  if (fs.existsSync(readmePath)) {
    const readme = fs.readFileSync(readmePath, 'utf8');
    if (!readme.includes(`docs/screenshots/${name}.png`)) {
      findings.suggestion.push(`README.md chưa nhúng ảnh docs/screenshots/${name}.png`);
    }
  }

  checkGitHistory(name, findings);
  return findings;
}

function normalizeTarget(arg) {
  if (/^ex\d{2}$/i.test(arg)) return arg.toLowerCase();
  if (/^\d+$/.test(arg)) return `ex${arg.padStart(2, '0')}`;
  return arg;
}

const args = process.argv.slice(2);
const jsonMode = args.includes('--json');
const targets = args.filter((a) => !a.startsWith('--')).map(normalizeTarget);
const available = fs.readdirSync(ROOT).filter((d) => /^ex\d{2}$/.test(d)).sort();
const selected = targets.length ? targets : available;

const rootFindings = { critical: [], major: [], minor: [], suggestion: [] };
const readmeTmp = { critical: [], major: [], minor: [], suggestion: [] };
checkRootReadme(readmeTmp);
rootFindings.major.push(...readmeTmp.major);
rootFindings.suggestion.push(...readmeTmp.suggestion);

const labels = {
  critical: 'NGHIÊM TRỌNG',
  major: 'LỚN',
  minor: 'NHỎ',
  suggestion: 'GỢI Ý',
};

const results = [];
for (const name of selected) {
  const findings = checkExercise(name, rootFindings);
  results.push({ exercise: name, findings });
}

if (jsonMode) {
  console.log(JSON.stringify({ generatedAt: new Date().toISOString(), results }, null, 2));
} else {
  console.log('Quét bài tập CSE122 — báo cáo tĩnh\n');
  for (const { exercise, findings } of results) {
    const total = Object.values(findings).reduce((s, a) => s + a.length, 0);
    console.log(`=== ${exercise} (${total ? `${total} vấn đề` : 'SẠCH'}) ===`);
    let printed = false;
    for (const key of ['critical', 'major', 'minor', 'suggestion']) {
      for (const item of findings[key]) {
        console.log(`  [${labels[key]}] ${item}`);
        printed = true;
      }
    }
    if (!printed) console.log('  Không phát hiện vấn đề theo bộ rule.');
    console.log('');
  }
  console.log('Tổng kết:');
  for (const { exercise, findings } of results) {
    const c = findings.critical.length;
    const m = findings.major.length;
    const n = findings.minor.length;
    const s = findings.suggestion.length;
    console.log(`  ${exercise}: ${c} nghiêm trọng, ${m} lớn, ${n} nhỏ, ${s} gợi ý`);
  }
}

const hasCritical = results.some((r) => r.findings.critical.length > 0);
process.exit(hasCritical ? 1 : 0);
