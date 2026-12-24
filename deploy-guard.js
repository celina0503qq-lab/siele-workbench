#!/usr/bin/env node
/**
 * deploy-guard.js v3.0 — 推送前完整性校验（2026-12-24 重写）
 * 用法: node deploy-guard.js [--strict]
 * 校验: 五处版本号一致 / script 块语法 / redacted / 敏感词分文件白名单 /
 *       LICENSE 权利声明 / 五件套体积下限 / 环境只允许 siele-prod /
 *       CHANGELOG 顶段与 version 对齐。
 * 后端云函数不在公开仓，部署后另行核 health 与流量，不在本守卫内。
 * 退出码: 0 通过 / 1 失败（禁止推送）
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const ROOT = __dirname;
const STRICT = process.argv.includes('--strict');
let fails = [], warns = [];
const fail = m => fails.push(m);
const warn = m => (STRICT ? fails : warns).push(m);
const read = f => { try { return fs.readFileSync(path.join(ROOT, f), 'utf8'); } catch (e) { fail('缺文件 ' + f); return ''; } };
const size = f => { try { return fs.statSync(path.join(ROOT, f)).size; } catch (e) { return 0; } };

const version = read('version.txt').trim();
const index = read('index.html'), admin = read('admin.html'), sw = read('sw2.js');
const readme = read('README.md'), changelog = read('CHANGELOG.md'), license = read('LICENSE');

// 1) 五处版本号一致: version.txt / index swVer / sw2 CACHE / CHANGELOG 顶段 / README 徽章
if (!/^v\d+\.\d+-\d{14}$/.test(version)) fail('version.txt 格式异常: ' + version);
const shortVer = version.split('-')[0];
if (!index.includes("window.swVer = '" + version + "'")) fail('index swVer 与 version.txt 不一致');
if (!sw.includes("'" + 'siele-suite-' + version + "'") && !sw.includes(version)) fail('sw2 CACHE 与 version.txt 不一致');
const clTop = (changelog.match(/^## \[(v[\d.]+)\]/m) || [])[1];
if (clTop !== shortVer) fail('CHANGELOG 顶段 ' + clTop + ' != ' + shortVer + '（漏更）');
if (!readme.includes('version-' + shortVer + '-')) fail('README 版本徽章 != ' + shortVer);

// 2) 五件套体积下限（防旧版/截断覆盖）
[['index.html', 4000000], ['admin.html', 700000], ['sw2.js', 4000], ['cloudbase.full.js', 600000]]
  .forEach(([f, min]) => { if (size(f) < min) fail(f + ' 体积 ' + size(f) + ' < 下限 ' + min); });

// 3) redacted 残片
[['index.html', index], ['admin.html', admin]].forEach(([f, s]) => {
  const n = (s.match(/<redacted>/g) || []).length;
  if (n) fail(f + ' 含 <redacted> x' + n);
});

// 4) script 块逐块语法检查
function checkScripts(name, html) {
  const blocks = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(b => b.trim());
  blocks.forEach((b, i) => {
    const tmp = path.join(ROOT, '.guard-tmp-' + name + '-' + i + '.js');
    fs.writeFileSync(tmp, b);
    try { execFileSync(process.execPath, ['--check', tmp], { stdio: 'pipe' }); }
    catch (e) { fail(name + ' script块#' + i + ' 语法错误: ' + String(e.stderr || e.message).slice(0, 200)); }
    finally { try { fs.unlinkSync(tmp); } catch (e) {} }
  });
  return blocks.length;
}
const nIdx = checkScripts('index', index), nAdm = checkScripts('admin', admin);
try { execFileSync(process.execPath, ['--check', path.join(ROOT, 'sw2.js')], { stdio: 'pipe' }); }
catch (e) { fail('sw2.js 语法错误'); }

// 5) 敏感词分文件白名单
// index: 真题/MIT开源/工作台零容忍；回忆版仅允许数据键值 extsrc 与展示映射比较（<=3）
['真题', 'MIT License 开源', '工作台'].forEach(w => { if (index.includes(w)) fail('index 含敏感词: ' + w); });
const huiyi = (index.match(/回忆版/g) || []).length;
if (huiyi > 3) fail('index 回忆版出现 ' + huiyi + ' 次 > 白名单 3（数据键值+映射）');
if (!index.includes('保留全部权利')) fail('index 关于页缺商用权利声明');
// README/CHANGELOG: 会员付费细节与侵权字样零容忍
['会员', '付费', '积分', '真题', '回忆版', '官方形制', 'Lite', 'Plus', 'Pro+'].forEach(w => {
  if (readme.includes(w)) fail('README 含敏感词: ' + w);
});
['真题', '回忆版', '会员', '付费', '积分'].forEach(w => { if (changelog.includes(w)) fail('CHANGELOG 含敏感词: ' + w); });

// 6) LICENSE 权利声明
if (!/All Rights Reserved|保留全部权利/.test(license)) fail('LICENSE 缺 All Rights Reserved');

// 7) 环境只允许 siele-prod，禁串译桥
if (/yiqiao/i.test(index)) fail('index 含 yiqiao（疑串译桥环境）');
const envIds = [...new Set([...index.matchAll(/siele-prod-[a-z0-9]+/g)].map(m => m[0]))];
if (envIds.length > 1) warn('index 出现多个 siele-prod 环境ID: ' + envIds.join(','));

console.log('deploy-guard v3.0  version=' + version + '  index块=' + nIdx + ' admin块=' + nAdm);
warns.forEach(w => console.log('  WARN ' + w));
if (fails.length) { fails.forEach(f => console.log('  FAIL ' + f)); console.log('守卫未过，禁止推送'); process.exit(1); }
console.log('守卫全过');
