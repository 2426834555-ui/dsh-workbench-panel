#!/usr/bin/env node
// install.mjs —— 把 dsh-workbench 装进本机 DSH profile（Windows / macOS / Linux 通用）
//
//   node install.mjs                 # 装到 $DSH_HOME/profiles/desktop
//   node install.mjs --profile work  # 装到指定 profile
//   node install.mjs --remove        # 卸载（从 profile 摘掉，不动 DSH 本体）
//
// 做的事：① 复制包到 $DSH_HOME/plugins/dsh-workbench
//        ② 在 profile 的 node_modules 里建软链/junction
//        ③ 写 profile 的 package.json（dependencies + dsh.profile.bundles）
//        ④ 提示重启 DSH
import { cpSync, mkdirSync, readFileSync, writeFileSync, existsSync, rmSync, symlinkSync, lstatSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";

const SRC = dirname(fileURLToPath(import.meta.url));
const NAME = JSON.parse(readFileSync(join(SRC, "package.json"), "utf8")).name;
const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const HOME = process.env.DSH_HOME || join(homedir(), ".dsh");
const PROFILE = flag("--profile", "desktop");
const profileDir = join(HOME, "profiles", PROFILE);
const dest = join(HOME, "plugins", NAME);
const link = join(profileDir, "node_modules", NAME);
const pkgPath = join(profileDir, "package.json");

if (!existsSync(profileDir)) {
  console.error(`找不到 profile：${profileDir}\n请先运行 DSH 桌面版至少一次，或用 --profile 指定正确的名字。`);
  process.exit(1);
}

const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
pkg.dependencies = pkg.dependencies ?? {};
pkg.dsh = pkg.dsh ?? {};
pkg.dsh.profile = pkg.dsh.profile ?? {};
const bundles = pkg.dsh.profile.bundles ?? [];

if (args.includes("--remove")) {
  delete pkg.dependencies[NAME];
  pkg.dsh.profile.bundles = bundles.filter((b) => b !== NAME);
  writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n", "utf8");
  try { if (lstatSync(link)) rmSync(link, { recursive: true, force: true }); } catch {}
  if (existsSync(dest)) rmSync(dest, { recursive: true, force: true });
  console.log(`${NAME} 已从 profile「${PROFILE}」卸载。重启 DSH 生效。`);
  process.exit(0);
}

// ① 复制包本体
mkdirSync(dest, { recursive: true });
for (const item of ["lib", "package.json", "dsh.bundle.patch.yml", "README.md"]) {
  const from = join(SRC, item);
  if (existsSync(from)) cpSync(from, join(dest, item), { recursive: true });
}
console.log(`已复制到 ${dest}`);

// ② node_modules 软链（Windows 用 junction，无需管理员权限）
mkdirSync(dirname(link), { recursive: true });
try {
  if (lstatSync(link)) rmSync(link, { recursive: true, force: true });
} catch {}
try {
  symlinkSync(dest, link, process.platform === "win32" ? "junction" : "dir");
} catch (e) {
  console.warn(`建软链失败（${e.message}），改为直接复制目录`);
  cpSync(dest, link, { recursive: true });
}
console.log(`已链接 ${link} -> ${dest}`);

// ③ 注册 bundle
pkg.dependencies[NAME] = "link:" + relative(profileDir, dest).replace(/\\/g, "/");
if (!bundles.includes(NAME)) bundles.push(NAME);
pkg.dsh.profile.bundles = bundles;
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n", "utf8");
console.log(`已写入 ${pkgPath}`);

console.log(`\n装好了。下一步：完全退出 DSH 桌面版再打开（不是刷新页面）。`);
console.log(`打开后在输入框右侧会多出一个「工作区」按钮；点它选一个目录即可。`);
