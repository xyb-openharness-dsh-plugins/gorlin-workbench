# 验收记录 · 小痣宝 GorlinPal（高林综合征患者与家属工作台）

> 版本 **0.1.0**（`package.json` / `demo-data.js` `meta.version` / 顶栏 chip 三处一致）
> 验收日期：2026-11-25 ｜ 环境：Windows 10（i5-10200H / 64 GB）/ Node v24 / Chrome（headless=new，本机安装）
> **本文件只记录我实际跑过的**。没跑的写「未验证」并给原因，不用「应当可用」顶替。

## 0. 环境与版本

| 项 | 值 |
|---|---|
| 代码版本 | **本目录不是 git 仓库**（`git status` → `fatal: not a git repository`），因此没有 commit/hash；本轮也**未获授权**做 commit / push |
| 包名称 / 版本 | `@xyb-community/gorlin-workbench` / `0.1.0` |
| tgz / SHA-256 | **未打包、未安装**（本轮只做原型，不走装机） |
| Desktop 版本 / OS / 架构 | **未接入**：未在 DSH Desktop 里加载过 |
| 安装入口 / 实际 profile | 不适用（未安装） |
| Agent 是否运行在目标 Desktop 内 | 否（本会话跑在 DSH 子代理侧） |
| 原型指纹 | `index.html` sha256 前 24 位 `d5e3ea506f66fe99beaab0ff`（81,015 B / 1,325 行） |

## 1. 分层验收 L1–L8（一层绿不等于下一层绿）

| 层 | 内容 | 结论 | 证据（命令 → 结果） |
|---|---|---|---|
| **L1** | 静态 / 语法 / 包合同 / 文案红线 | **通过** | `npm run check` → **EXIT=0**；占位符 0（20 文件）；患者可见文案 4 文件 × 8 条规则 **0 命中**；底本残留 0（41 文件） |
| **L2** | 家族一致性（`audit:loop` 三态） | **通过（含 6 项 skip）** | `npm run audit:loop` → **EXIT=0**，**15 pass / 6 skip / 0 fail**；skip 逐条原因见 §3 |
| **L3** | 原型浏览器行为（内置零依赖探针 11 条） | **通过** | `node scripts/probe-cdp-universal.mjs` → **EXIT=0**，**11/11**（含 B9 两档宽度） |
| **L4** | 原型行为补充核验（18 条，临时脚本） | **通过** | `node %TEMP%\gorlin-verify.mjs` → **18/18**（翻面 rect、事件分层、单点不连、窗口联动、整页 6 条、主题/字号/动效、换档案） |
| **L5** | 疾病概要链接语义 L1–L13 | **通过** | `node scripts/check-primer-links.mjs` → **34 项结构，33 通过，0 失败**；`--http` → **40 通过，0 失败**（含 `application/pdf` 实测） |
| **L6** | 家族 conformance（`npm run audit`） | **失败：28/38 通过 · 8 失败 · 2 待人工** | 8 条 fail **全部**是脚手架结构（`lib/version.js`、`lib/layout.js`）与 M5（`public/` 提升、`ui-parity`）项；同族样板 `alagille-workbench` 跑同一脚本也是 28/38 + 完全相同的 8 条（见 §3） |
| **L7** | 打包 / 装机 / Desktop 真加载 | **未验证** | 未打包、未安装；本轮未获授权做装机 |
| **L8** | 业务闭环（真实数据、真实用户） | **未验证** | 零访谈（`USER-RESEARCH.md` §0）；无真实病历数据（且不该有） |

> **一句话**：L1–L5 通过、L6 已知失败（里程碑项）、L7–L8 未验证。
> **不写「全绿」** —— 6 项 skip 与 8 项 fail 都在 §3 逐条给了名字。

## 2. 交付物验收（本轮 13 件）

| # | 交付物 | 状态 | 证据 |
|---|---|---|---|
| 1 | `docs/USER-RESEARCH.md` | 完成 | 含 **§0 零访谈声明**、L1–L3 证据分级、8 条缺口（G1–G8） |
| 2 | `docs/BRIEF.md` | 完成 | 一期 M0–M6、不做清单 12 条、成功判据 AC1–AC12、三层信息边界 |
| 3 | `docs/SCENARIOS.md` | 完成 | **11 条**（一期 9 + 二期 2），逐条五层落地表 |
| 4 | `docs/DIFF-MATRIX.md` | 完成 | **4 条**（D1 部位照片对比 / D2 颌骨三轨 / D3 家族矩阵 / D4 BCC 三态） |
| 5 | `docs/SPEC.md` | 完成（**G1 草案，未签**） | 边界清单 B1–B10；**§4.1 登记出口句取「非肿瘤第二句」**；§13 演进走查 |
| 6 | `research/PRIMER-DRAFT.md` | 完成 | 36 号四段草稿 + **改稿留痕 10 条**（哪句差点滑成判断） |
| 7 | `research/SOURCES-LEDGER.md` | 完成 | S1–S9 逐条实测（含 content-type）；**1 条换源留痕**（FDA 404 → PubMed） |
| 8 | `prototypes/v0.1/index.html` | 完成 | 单文件 81,015 B；`file://` 直开；import=0 / fetch=0 / 外链=0（B2/B3） |
| 9 | `prototypes/v0.1/demo-data.js` | 完成 | 两套合成档案 A/B；**9 个指标 / 4 组**；牙齿与颌骨三轨道 |
| 10 | `prototypes/v0.1/primer-data.js` | 完成 | 四段 id 齐全；`landscape` 有 `points` + `exit`（L13 绿） |
| 11 | `docs/PROTOTYPE-REVIEW.md` | 完成（**G2 未签**） | §1 摘要哈希；§3 逐条「怎么验的」25 行；§5 偏差 D1–D9 |
| 12 | `docs/MILESTONE-EVIDENCE.md` | 完成 | 命令原文 + 逐条断言输出 + 未验证清单 U1–U8 |
| 13 | `docs/ACCEPTANCE.md`（本文件）+ `README.md` `## 疾病概要` | 完成 | README 四段小标题与 `primer-data.js` 同源；conformance 的 `primer/README` 从 ✗ 变 ✓（27/38 → 28/38） |

## 3. 家族一致性明细

### 3.1 `audit:loop`（EXIT=0，15 pass / 6 skip / 0 fail）

| skip 项 | 原因（脚本原文摘要） | 是否需要本轮处理 |
|---|---|---|
| `data-dir` | 尚无「资料目录」能力（pickDirectory / setDataRoot / `/root` 写入端点皆无） | 否，一期不做导入 |
| `patient-create` | 尚无患者/档案功能面（无创建入口、无 `/profiles` 路由） | 否，原型用档案切换 |
| `schema-words` | 无 `schema/` 目录（M3 未开始） | 否，原型无 DB |
| `trial-chain` | 本仓无临床试验后端且 `research/` 无试验快照 | 否，本病种不做试验匹配 |
| `trial-snapshot` | `no clinical snapshot found` | 否，同上 |
| `ui-parity` | 还没有 `prototypes/v0.2` 或 `public/` | 否，M5 |

### 3.2 conformance（`npm run audit`：EXIT=1，28/38 通过 · 8 失败 · 2 待人工）

| 失败项 | 归属 | 结合证据 |
|---|---|---|
| `version/lib` 缺 `lib/version.js` | 脚手架结构（M2） | `alagille-workbench` 同项失败 |
| `panel/单一来源` 缺 `lib/layout.js` | 脚手架结构（M2） | 同上 |
| `panel/customFrame` 无 `customFrame: true` | 同上 | 同上 |
| `check/单测` 检查链缺 `node --test` | 脚手架 `package.json`（**本轮不许改门禁链**） | 同上 |
| `docs/DEV-PLAN` | 文档（本轮 13 件之外） | 同上 |
| `docs/强约束` 缺 `DEV-REQUIREMENTS-<日期>.md` | 文档（同上） | 同上 |
| `ui/外壳入口` 界面只在 `prototypes/v0.1` | M5（G2 签认后才提升 `public/`） | 同上 |
| `ui/外壳自绘` `lib/client.js` 自绘卡片且无 UI_ENTRY | M5 | 同上 |

**待人工 2 条**：`data/冻结合同`（无 `freeze-contract.md`，本轮无迁移，确无）、`ui/原型基线`（无 `prototypes/v0.2`，v0.1 即当前基线）。

> **我没有为了让 `npm run audit` 变绿去动 `scripts/`、`lib/`、`package.json` 检查链或 `public/`** —— 本轮任务明确禁止改门禁。
> 结论按实写：**conformance 未通过，8 条失败全部为里程碑项且与同族样板一致**。

## 4. 通用验收矩阵（模板 ID 逐条结论）

| ID | 层级 | 操作和预期 | 真实结果 | 证据 | 结论 |
|---|---|---|---|---|---|
| ACC-00 | 静态 | `dsh-wb-cli audit` 无 fail | 未跑该 CLI（本机未装）；等价脚本 `node scripts/check-conformance.mjs .` 跑出 8 fail（均为里程碑项，见 §3.2） | `npm run audit` | **失败（已知，见 §3.2）** |
| ACC-01 | 静态 | 语法/包合同/清单 | `node --check dsh/index.js`、`node --check lib/client.js`、`check-workbench-package.mjs` 全过 | `npm run check` EXIT=0 | **通过** |
| ACC-02 | 集成 | 代表业务链与迁移/主体隔离 | 原型层：两套档案切换整页联动不串档（V16）；**无业务后端** | 补充核验 V16 | **部分（仅原型层）** |
| ACC-03 | 包 | 从 tgz 安装，版本/hash 一致 | 未打包未安装 | — | **未验证** |
| ACC-04 | UI | 已安装列表→左侧入口→业务页 | 未接入 Desktop | — | **未验证** |
| ACC-05 | UI | 无会话可用、所选布局、原生会话 | 未接入 | — | **未验证** |
| ACC-06 | UI | 一级/二级页与配置弹窗逐项对照 | 原型层：6 页签（V1 逐页有内容）+ 10 个整页路由可开（V7–V12 抽样 3 条） | 补充核验 V1/V7–V12 | **部分（原型层通过）** |
| ACC-07 | UI | 窄容器/大字/翻面/趋势/键盘 | 390 与 1440 零横向溢出（B9 + V2 逐页签）；3 档字号（V14）；翻面 rect 170px 不变（V3）；趋势单点不连线（V5）；可交互元素是原生 button + Tab 循环 | B9 / V2 / V3 / V5 / V14 | **通过（Chromium 下）** |
| ACC-08 | 跨页 | 单一事实新增后各页一致 | 原型层：指标目录单一源（`metricGroups` + `metrics`），指标卡与一图秀同源；切档案后各页同步 | V16 + 代码结构（`metricDef()` 单一入口） | **通过（原型层）** |
| ACC-09 | 文件 | 预览/解析/确认/导出真实格式 | **一期不做导入导出** | — | **不适用** |
| ACC-10 | 外部 | API/MCP/cron 链路 | **零外部请求**（B2：0 条 http(s)） | B2 | **不适用（有意零外链）** |
| ACC-11 | UI | UI 确认版本与实际实现对应 | 版本 chip = `v0.1.0`（B10），`package.json` 与 `meta.version` 同源；指纹见 §0 | B10 | **通过** |
| ACC-12 | — | 重启恢复记录 | 原型无业务持久化（设置偏好存 `localStorage`） | — | **未验证** |
| ACC-13 | — | 纠正/删除后缓存失效、主体隔离 | 原型无缓存层；档案切换隔离已验证（V16） | V16 | **部分** |
| ACC-14 | — | 可选记忆服务离线 | 未接记忆服务 | — | **不适用** |
| ACC-15 | — | 资料目录/会话双状态 | 未实现 | — | **未验证** |
| ACC-16 | — | 快速切换丢弃旧状态 | 切档案清空翻面状态与图表选择（V16） | V16 | **通过（原型层）** |
| ACC-17 | — | 渐进披露、错误不隐藏 | 设置面板可展开；空态文案区分「尚无记录 / 这是记录状态的空白，不代表没有」 | 原型人工查看（`PROTOTYPE-REVIEW.md` §4） | **部分（未做用户测试）** |
| ACC-18 | — | 外部字段来源/时效可追溯 | 每条记录带 `source`；疾病概要每条来源带 `kind` 与页码状态 | `SOURCES-LEDGER.md` + L1–L13 | **通过（原型层）** |
| ACC-19 | — | 长列表滚到中段标题仍可见 | 整页视图顶栏 `sticky`；`thead th` 粘顶 | 代码 + 人工查看 | **通过（原型层）** |
| ACC-20–ACC-31 | — | 设置/凭据/发布/原生 Agent 面板 | 未接入 Desktop；无凭据；未发布；未接原生面板 | — | **未验证 / 不适用** |

## 5. 限制与需要用户完成的事

1. **G2 签认**：`docs/PROTOTYPE-REVIEW.md` §7 空着，需要开发者（或患者/家属代表）当场点一遍再签。
2. **医学措辞审校**：疾病概要四段的事实性表述由我负责，**没有医生过目**；页码一律「待核」。
3. **装机验收**（ACC-03–ACC-05）：需要 DSH Desktop 环境，且要到 M5 把界面提升到 `public/` 之后才有意义。
4. **面板占比与排版极差（P3/P9）未实测**：家族探针 `probe-disease-primer.mjs` 依赖 `puppeteer-core`，本仓未装。
5. **真实设备未测**：只测 Chromium 桌面 + CDP 模拟 390/1440；Safari / iOS / 安卓 / 读屏软件未测。
6. **录入表单未设计**：原型是只读演示，能看不能录。
7. **品牌占位名例外**：`check-derivative-leftovers` 把「小痣宝」列为黑色素瘤工作台品牌名，本仓按任务书指定使用并在 4 处加 `leftover-allow` 写明理由（见 `MILESTONE-EVIDENCE.md` §3.1 注）。
