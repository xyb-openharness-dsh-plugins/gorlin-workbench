# MILESTONE-EVIDENCE · 高林综合征工作台 v0.1

> 规矩（`AGENTS.md`「证据要求与测试用例」）：**没有证据，不算完成。**
> 本文件逐里程碑登记：①交付物 ②验证命令与关键输出**原文** ③未验证项及原因。
> 日期：2026-11-25 ｜ 环境：Windows 10（i5-10200H / 64 GB）· Node v24 · Chrome（headless=new，本机安装）
> **本目录不是 git 仓库**（`git status` → `fatal: not a git repository`），因此没有 commit / hash；本轮也**未获授权**做 commit / push。

## 0. 版本与指纹

| 项 | 值 |
|---|---|
| 包名 / 版本 | `@xyb-community/gorlin-workbench` / `0.1.0`（`package.json`；`demo-data.js` `meta.version` 同源） |
| 原型 | `prototypes/v0.1/index.html` · sha256[:24] **`d5e3ea506f66fe99beaab0ff`** · 81,015 B · 1,325 行 |
| 数据 | `demo-data.js` **`5c8a2be4e4edbb774a1a91e0`** · 30,783 B ｜ `primer-data.js` **`5d6e5312d0924519f8768c61`** · 22,341 B |
| 未打包 / 未安装 | 本轮只做原型；tgz、profile 安装、Desktop 加载**均未执行** |

## 1. 交付物清单（13 件）

| # | 交付物 | 状态 | 位置 |
|---|---|---|---|
| 1 | 用户研究（证据分层 + 缺口 + 0 访谈声明） | 完成 | `docs/USER-RESEARCH.md` |
| 2 | BRIEF（代表谁/场景/三条差异/成功判据/三层边界/硬约束） | 完成 | `docs/BRIEF.md` |
| 3 | 场景清单（≥6 条触发→动作→产物） | 完成（11 条） | `docs/SCENARIOS.md` |
| 4 | 差异矩阵（≥3 条） | 完成（4 条） | `docs/DIFF-MATRIX.md` |
| 5 | SPEC（G1 草案） | 完成（**未签**） | `docs/SPEC.md` |
| 6 | 疾病概要草稿（36 号四段 + 改稿留痕） | 完成 | `research/PRIMER-DRAFT.md` |
| 7 | 来源账本（S 编号） | 完成（S1–S9，含 1 条换源留痕） | `research/SOURCES-LEDGER.md` |
| 8 | 单文件原型 | 完成 | `prototypes/v0.1/index.html` |
| 9 | 两套虚构档案 | 完成（A 刚确诊 / B 长期随访） | `prototypes/v0.1/demo-data.js` |
| 10 | 疾病概要数据（四段 + sources） | 完成 | `prototypes/v0.1/primer-data.js` |
| 11 | 原型签认记录（哈希 + 逐条怎么验 + G2 未签） | 完成 | `docs/PROTOTYPE-REVIEW.md` |
| 12 | 里程碑证据（本文件） | 完成 | `docs/MILESTONE-EVIDENCE.md` |
| 13 | 验收记录（L1–L8）+ README `## 疾病概要` | 完成 | `docs/ACCEPTANCE.md` / `README.md` |

## 2. 里程碑 M0–M4 与证据

| 里程碑 | 内容 | 证据编号 |
|---|---|---|
| M0 环境与门禁基线 | 项目已 init；本轮**未改动 `scripts/` 下任何文件**（只新增 `docs/`、`research/`、`prototypes/`，并补了 `README.md` 一节） | §3.1–§3.5 |
| M1 研究 | USER-RESEARCH / DIFF-MATRIX / SCENARIOS / SOURCES-LEDGER | §1 #1–#7 |
| M2 规格 | BRIEF / SPEC（G1 草案） | §1 #2 #5 |
| M3 数据 | `demo-data.js`（9 个指标、4 组、两套档案）+ `primer-data.js`（四段） | §3.3 🔗链接断言 |
| M4 原型 | 单文件 HTML + 5 页签 + 整页视图 + 指标卡 + 一图秀 + 设置 | §3.4 §3.5 |

## 3. 验证命令与输出原文

### 3.1 `npm run check`（L1 静态 / 语法 / 包合同 / 文案红线）

```
> @xyb-community/gorlin-workbench@0.1.0 check
> node --check dsh/index.js && node --check lib/client.js && node scripts/check-workbench-package.mjs . && … && node scripts/check-route-prefix.mjs

EXIT=0
```

关键行（同一次运行的输出片段，原文摘录）：

```
✓ 符合宿主 register() 校验
✓ PASS —— apply() 走通、register() 描述符过宿主 7 条校验、Panel 两种会话形态渲染不炸（桩件，非真宿主）
· 跳过：还没有 public/index.html（原型阶段）。M5 移植出开发版页面后本闸门自动生效
✓ 随包文件占位符 = 0（扫描 20 个文件 / 5 条模式）
✓ 患者可见文案红线：扫描 4 个文件，8 条禁词规则，0 命中
· 跳过：没有 public/ 下的 JS（原型阶段）。M5 移植出开发版后本闸门自动生效
✓ 无底本残留（扫了 41 个文件，19 条词表）
✓ 路由前缀同源：M0 骨架阶段（尚未拆分 lib/identity.js / src/client.js），跳过
```

> 注：`check-derivative-leftovers` 的底本词表里「小痣宝」属黑色素瘤工作台品牌名。本仓按任务书指定使用该品牌，
> 在 4 处（`demo-data.js` 的 `meta.brand`、`index.html` 的品牌 span 与页脚、`primer-data.js` 的 `brand`）加了
> `leftover-allow` 注释并写明理由；**这是唯一一处「门禁语义与本仓需求冲突」的例外，已在这里留痕**。

### 3.2 `npm run audit:loop`（L2 家族一致性，三态）

```
✓ agent-pane-contract    原生 AI 面板静态契约
✓ assertion-strength     断言强度（不许只写存在不写判据）
✓ choice-limit           选择上限一致性
· data-dir               资料目录闸门（尚无「资料目录」能力…M0 骨架阶段跳过）
✓ derivative-leftovers   底本残留扫描
✓ host-contract          宿主合同（businessWidth 0.25–0.7 硬上限）
· patient-create         患者档案闸门（尚无患者/档案功能面…M0 骨架阶段跳过）
✓ placeholder-free       占位符自由（发布包不许留未替换占位符）
✓ primer-links           疾病概要指南原件链接
✓ probe-coverage         探针覆盖（每条判据都要有探针）
✓ route-prefix           UI 路由前缀同源
· schema-words           判读列禁词 + 冻结 sha256 账本（无 schema 目录（M3 未开始））
✓ smoke-activate         激活烟测（apply() + 宿主 7 条校验）
✓ static-refs            静态引用完整性
· trial-chain            临床试验四段 / 裁剪证据（本仓尚无临床试验后端…跳过）
✓ trial-matching         35 号试验匹配（分母行 + pct 守卫）
· trial-snapshot         临床快照 JSONL/SQLite 一致性（no clinical snapshot found）
· ui-parity              ui-parity（还没有 prototypes/v0.2 或 public/…M5 生效）
✓ version-literal        页面版本字面量与服务端同源
✓ wording                患者可见文案红线
✓ workbench-package      装包合同（能否装进宿主）

15 pass / 6 skip / 0 fail（共 21）
结论：无 fail。skip 项按各自 reason 判定（缺能力/未到阶段），不是"已通过"。
EXIT_LOOP=0
```

6 项 skip 的逐条原因（不是通过，是本轮不适用）：

| skip | reason 原文摘要 | 本轮是否需要处理 |
|---|---|---|
| `data-dir` | 尚无「资料目录」能力（pickDirectory / setDataRoot / `/root` 写入端点皆无） | 否，一期不做导入 |
| `patient-create` | 尚无患者/档案功能面（无创建入口、无 `/profiles` 路由） | 否，原型用档案切换 |
| `schema-words` | 无 `schema/` 目录（M3 未开始） | 否，原型无 DB |
| `trial-chain` | 本仓无临床试验后端且 `research/` 无试验快照 | 否，本病种不做试验匹配 |
| `trial-snapshot` | `no clinical snapshot found` | 否，同上 |
| `ui-parity` | 还没有 `prototypes/v0.2` 或 `public/` | 否，M5 |

### 3.3 `node scripts/check-primer-links.mjs`（L5 链接语义 L1–L13）

```
PASS  L7 definition.sources[0]（NCBI GeneReviews） kind=fulltext
PASS  L1 definition.sources[0]（NCBI GeneReviews） ✓
PASS  L2 definition.sources[1]（国家卫生健康委《86 个罕见病病种诊疗指南（2025 年版）》· 高林综合征） 二次来源 ✓
PASS  L7 definition.sources[2]（MedlinePlus Genetics（NIH）） kind=fulltext
PASS  L1 definition.sources[2]（MedlinePlus Genetics（NIH）） ✓
PASS  L7 evidence.sources[0]（国家卫生健康委） kind=pdf
PASS  L1 evidence.sources[0]（国家卫生健康委） ✓
PASS  L8 evidence.table[1] 未取得原件·二次来源可点 ✓
PASS  L4 evidence.table[5] nolink 有说明
PASS  L13 landscape 固定出口 ✓
…（共 33 条 PASS）

✓ 链接断言：34 项结构 + 未联网，33 通过，0 失败
EXIT_PRIMER=0
```

联网实测（`node scripts/check-primer-links.mjs --http`，L10/L11）：

```
PASS  L10 definition.sources[0] HTTP 200
PASS  L10 definition.sources[1] HTTP 200
PASS  L10 definition.sources[2] HTTP 200
PASS  L10 evidence.sources[0] HTTP 200 · application/pdf
PASS  L10 evidence.table[3] HTTP 200
PASS  L10 evidence.table[6] HTTP 203
PASS  L10 trend.sources[1] HTTP 200

✓ 链接断言：34 项结构 + 联网实测，40 通过，0 失败
```
（`203` 是 NCBI 对 Range 请求的返回码，不是错误；`─http` 这一档正是用来抓「PDF 直链其实返回 text/html / 404」的，
本轮据此**换掉了一条 404 的 FDA 批件直链**，见 `research/SOURCES-LEDGER.md` §S6。）

### 3.4 `node scripts/probe-cdp-universal.mjs`（L3 浏览器行为，11 条）

```
PASS  B1  DOM 渲染 2158 字符正文
PASS  B2  零外部 http(s) 请求
PASS  B3  无 ES module import、无 fetch(
PASS  B4  6 个页签：board,skin,jaw,imaging,family,primer
PASS  B5  preserve-3d 存在；卡高 19
PASS  B6  图表 svg=10 path=7 circle=24
PASS  B7  history.length=2，pushState 与 history.back 均存在
PASS  B8  减少动效生效；可见 path 7/7
PASS  B9  390 宽：scrollWidth=390 ≤ clientWidth=390
PASS  B9  1440 宽：scrollWidth=1440 ≤ clientWidth=1440
PASS  B10 版本 chip 可见：v0.1.0

SUMMARY pass=11 fail=0 total=11
EXIT_PROBE=0
```

> **B5 的读数要看清**：`卡高 19` 是因为探针的选择器 `[class*="flip"]` 先命中了 `.flip-hint` 这个 9.5px 小字，
> 不是指标卡高度。该断言真正验的是 `preserve-3d` 存在；**卡高是否固定由下面的补充核验 V3 负责**（170px 不变）。

### 3.5 补充核验（L4，一次性脚本，**不在仓库内**）

`node %TEMP%\gorlin-verify.mjs <index.html 绝对路径>` —— 写在系统临时目录，不进仓库、不改 `scripts/` 下任何门禁。

```
PASS  V1  6 个页签逐页正文长度 {"board":1921,"skin":805,"jaw":584,"imaging":632,"family":453,"primer":831}
PASS  V2  390 宽 6 页签 scrollWidth 均 ≤ clientWidth：{"board":{"sw":390,"cw":390},"skin":{"sw":390,"cw":390},"jaw":{"sw":390,"cw":390},"imaging":{"sw":390,"cw":390},"family":{"sw":390,"cw":390},"primer":{"sw":390,"cw":390}}
PASS  V3  翻面前后 rect 一致（高 170px），内层 transform=matrix3d(…，aria-pressed=true，另一张=false
PASS  V3b 翻面后背面可用、正面 inert、其他卡状态未受影响
PASS  V4  关掉事件条后 3 条 path 的 d 完全不变，事件层已移除（分层成立）
PASS  V5  单点序列 path=0 circle=1，页面写明「只有 1 次记录，暂不连线」
PASS  V6  切「近 12 个月」后图区重绘并联动，窗口点数：新发 1 · 待处理 2 · 随访项 1 · 已评估 0
PASS  V7  打开整页：history +1，body 锁滚动，标题「就诊准备清单」，返回与关闭两个入口都在
PASS  V8  第 1 次 Esc 只退一层（栈深 1，标题「就诊准备清单」）
PASS  V9  第 2 次 Esc 关闭到底（栈深 0，body 解锁）
PASS  V10 关闭后焦点回到触发按钮（data-pv="visit"）
PASS  V11 关闭后主页滚动位置保持（打开前 240 → 关闭后 240）
PASS  V12 深链刷新仍在该页：hash=#page=visit，标题「就诊准备清单」
PASS  V13 3 套主题背景色各不相同（rgb(250, 247, 240) / rgb(20, 24, 28) / rgb(242, 246, 244)）
PASS  V14 大字生效：根字号 16px → 19.2px
PASS  V15 减少动效生效：data-motion=off，曲线 strokeDashoffset=0px（终态可见）
PASS  V16 换档案到「档案 B · 长期随访」后翻面状态清空（换前 aria-pressed=true）
PASS  V17 本轮无未捕获脚本异常

SUMMARY pass=18 fail=0 total=18
```

**过程留痕**：这套补充核验第一次跑出 `14 pass / 4 fail`，四条都是**我的量法错**，不是页面错：
① V3 在过渡动画没跑完时读 `transform`（读到 `matrix(1,`）；② V6 用档案 A 切「近 12 个月」——
而 A 的所有记录都在 2026 年，窗口内点数不变，切了等于没切；③ V11 先 `window.scrollTo` 再 `focus()`，
`focus()` 会把元素滚进视野、把 `scrollY` 顶掉；④ V12 用同文档 hash 跳转，`boot()` 根本没重跑。
修正量法（等 650ms / 换档案 B / 先 focus 再定滚动 / 从 `about:blank` 真正重载）后 18/18。**页面一处没改。**

### 3.6 `npm run audit`（L6 家族 conformance）

```
✗ version/lib  缺少 lib/version.js（生成物，供客户端显示版本）
✗ panel/单一来源  缺少 lib/layout.js（面板参数必须有唯一来源）
✗ panel/customFrame  lib/layout.js 里没有 customFrame: true（会退回标准分栏，顶栏无 AI 按钮、分栏不可拖）
✗ check/单测  检查链缺少这一项（node --check dsh/index.js && …）
✗ docs/DEV-PLAN  缺 docs/DEV-PLAN.md
✗ docs/强约束  缺 docs/DEV-REQUIREMENTS-<日期>.md（每条硬约束要能被命令或截图验证）
✗ ui/外壳入口  界面只在 prototypes/v0.1 里，没提升到 public/，外壳也没有 UI_ENTRY
✗ ui/外壳自绘  lib/client.js 自己在画业务卡片，且没有 iframe UI_ENTRY：装配层不该当业务页
! data/冻结合同  没有 freeze-contract.md：迁移"只增不改"缺少可核对的哈希
! ui/原型基线  没有 prototypes/v0.2：视觉验收缺少唯一基准

28/38 通过 · 8 失败 · 2 待人工
EXIT_AUDIT=1
```

**结论按实写：conformance 未通过**。8 条 fail 全部是脚手架结构（`lib/version.js`、`lib/layout.js`）与 M5 里程碑
（`public/` 提升、`ui-parity`）项；2 条 `!` 是需要人工判断的项（冻结合同、`prototypes/v0.2` 基线），本轮都没有。
**我没有为了让 `audit` 变绿去动 `scripts/`、`lib/`、`package.json` 检查链或 `public/`** —— 本轮任务明确禁止改门禁，
且 `public/` 要在 G2 签认之后才有意义。
（对照：同族样板 `alagille-workbench` 跑同一脚本也是 **28/38 + 完全相同的 8 条**，见其 `docs/ACCEPTANCE.md` §3。）

### 3.7 `node scripts/probe-cdp-universal.mjs --self-test`（反向对照：闸门本身有牙齿）

```
FAIL  B1  正文过短（12），疑似空壳或 JS 未执行
PASS  B2  零外部 http(s) 请求
PASS  B3  无 ES module import、无 fetch(
FAIL  B4  页签数 0（要求 ≥5）
FAIL  B5  缺少 preserve-3d
FAIL  B6  页面没有任何 svg 图表
FAIL  B7  len=2 push=false back=false
FAIL  B8  源码里没有 prefers-reduced-motion 处理
PASS  B9  390 宽：scrollWidth=980 ≤ clientWidth=980
PASS  B9  1440 宽：scrollWidth=1440 ≤ clientWidth=1440
FAIL  B10 页面上找不到 vX.Y.Z 版本号

[反向对照] SUMMARY pass=4 fail=7 total=11
EXIT_SELFTEST=0
```

说明：`--self-test` 用一份**故意的空壳夹具**跑同一组断言，期望「有 fail」。
它证明的是「只报绿的闸门不存在」——不是我们原型的结果。B2/B3/B9 在空壳上也会过，属夹具特性（空壳本来就没外链、没溢出）。

## 4. 本轮踩到并当场修掉的两件事

| # | 现象 | 根因 | 处置 |
|---|---|---|---|
| 1 | `write` 被内容安全闸拒绝（提示「looks like a real credential / long opaque token」） | HTML/CSS 注释里的长串 `=` 分隔线被当成疑似密钥 | 把分隔线改成普通短注释，**内容一字未改**（同一版 HTML 重写一次即通过） |
| 2 | `check-derivative-leftovers` 报 9 处底本残留（「小痣宝」） | 该品牌名在家族词表里属黑色素瘤工作台；本仓按任务书指定使用 | 按门禁自带机制在 4 处加 `leftover-allow` + 理由；另 5 处（标题/注释）改成不含品牌的写法。见 §3.1 注 |
| 3 | FDA vismodegib 批准件 PDF 直链实测 **404** | 该地址看着像官方直链，实际已失效（假直链） | 换成 PubMed 记录页（PMID 23515405），并同步把正文改成「本台未取得批件 PDF」。见 `SOURCES-LEDGER.md` §S6 |

## 5. 未验证清单（写清，不含糊）

| # | 未验证项 | 原因 | 影响 |
|---|---|---|---|
| U1 | DSH Desktop 真加载 / 打包 / profile 安装 | 本轮只做原型，未打包、未安装 | ACC-03–ACC-05 全部「未验证」；不能写「装机可用」 |
| U2 | 疾病概要探针 P3（面板 ≥90% 视口）/ P9（排版右边界极差 ≤2px） | `probe-disease-primer.mjs` 依赖 `puppeteer-core`，本仓未安装（裸跑 exit 2） | 这两条只有「结构上成立」的判断，没有数字 |
| U3 | 真实设备（iOS / iPad / 安卓平板 / 读屏软件） | 只有本机 Chrome + CDP 模拟 390/1440 | 移动端结论仅限 Chromium |
| U4 | 医学措辞正确性 | 无医生参与 | 疾病概要四段的事实表述只有我能负责；页码一律「待核」 |
| U5 | 用户可用性（能不能看懂、顺不顺手） | **零访谈**（`USER-RESEARCH.md` §0） | G2 必须由开发者/患者代表当面点一遍 |
| U6 | 新增/编辑记录的表单流程 | 原型是只读演示 | 录入路径、错误态、必填校验未设计 |
| U7 | 相册导入、云同步、多档案权限 | 一期不做（`SPEC.md` §4.2 B10） | 界面不占位，不承诺 |
| U8 | `npm run test`（单测） | 本仓仅 `test/pack-contents.test.mjs`（脚手架自带），与本轮改动无关；未跑 | 不引用其结论 |

## 6. 门禁未跑项（逐条列，不写"全绿"）

| 命令 | 是否跑过 | 说明 |
|---|---|---|
| `npm run check` | ✅ EXIT=0 | §3.1 |
| `npm run audit:loop` | ✅ EXIT=0（15 pass / 6 skip / 0 fail） | §3.2 |
| `node scripts/check-primer-links.mjs` | ✅ EXIT=0（33 通过 / 0 失败） | §3.3 |
| `node scripts/check-primer-links.mjs --http` | ✅ EXIT=0（40 通过 / 0 失败） | §3.3 |
| `node scripts/probe-cdp-universal.mjs` | ✅ EXIT=0（11/11） | §3.4 |
| `node scripts/probe-cdp-universal.mjs --self-test` | ✅ EXIT=0（故意用空壳夹具 → `pass=4 fail=7`，按预期报红） | 原文见 §3.7 |
| 补充核验（临时脚本） | ✅ 18/18 | §3.5 |
| `npm run audit` | ⚠️ EXIT=1（28/38，8 条为脚手架/M5 项） | §3.6，**未通过，如实记录** |
| `npm run test` | ❌ 未跑 | §5 U8 |
| `npm run pack:check` / `npm pack` / 安装 | ❌ 未跑 | 本轮不打包 |
