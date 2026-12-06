// SV-Agent · Artifact 插件的命令行入口（12-06）：在 DSH 外面（worker 里的 Python 工具、手动做的一版）登记 + 交付一版，
// 和 DSH 里 artifact_new_version + artifact_seal 写的是同一份清单（快照库里的 artifacts.json），交付以后一样受保护、一样自动备份。
//
//   node cli.mjs seal  <项目文件夹> <rNN> [说明] --store <快照库>   登记（清单里没有就补上）并交付
//   node cli.mjs check <项目文件夹> --store <快照库>                 查已交付的版本有没有被改过（改了就拷快照）
//   node cli.mjs list  <项目文件夹> --store <快照库>
import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { checkSealed, listText, readManifest, sealVersion, writeManifest } from './index.js'

const argv = process.argv.slice(2)
const si = argv.indexOf('--store')
const store = si >= 0 ? argv.splice(si, 2)[1] : process.env.SV_ARTIFACT_STORE
const [cmd, dirArg, id, ...rest] = argv
const fail = (msg) => { console.error(msg); process.exit(1) }
if (!store) fail('要给 --store <快照库>（或设 SV_ARTIFACT_STORE）')
if (!cmd || !dirArg) fail('用法：node cli.mjs seal|check|list <项目文件夹> [rNN] [说明] --store <快照库>')
const dir = resolve(dirArg)
if (!existsSync(join(dir, 'sv-project.json'))) fail(`${dir} 不是项目文件夹（没有 sv-project.json）`)
const STORE = resolve(store)
const m = readManifest(STORE, dir)

if (cmd === 'seal') {
  if (!/^r\d{2,}$/.test(id ?? '')) fail('要写版本号，例如 r03')
  if (!existsSync(join(dir, id))) fail(`${join(dir, id)} 不存在`)
  if (!m.versions.some((v) => v.id === id && !v.discarded)) {
    const d = new Date(); const p = (x) => String(x).padStart(2, '0')
    m.versions.push({ id, folder: id, created: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`,
      by: 'agent', note: rest.join(' ') || undefined, sealed: null, files: {}, discarded: null })
  }
  const files = sealVersion(dir, m, id, rest.join(' ') || undefined)
  writeManifest(STORE, dir, m)
  console.log(`sealed ${id} ${files.length} files`)
} else if (cmd === 'check') {
  const found = checkSealed(STORE, dir, m)
  if (found.length) writeManifest(STORE, dir, m)
  console.log(JSON.stringify(found, null, 1))
} else if (cmd === 'list') {
  console.log(listText(dir, m))
} else fail(`不认识的命令 ${cmd}`)
