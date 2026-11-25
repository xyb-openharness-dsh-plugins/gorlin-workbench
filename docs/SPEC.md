# 项目规格 v0.1 · 小痣宝 GorlinPal（高林综合征患者与家属工作台）

状态：**G1 草案（未签）**。确认人/日期：待补。**不得把本文件当成已确认业务。**
上游：`docs/USER-RESEARCH.md`（零访谈声明）· `docs/BRIEF.md` · `docs/SCENARIOS.md` · `docs/DIFF-MATRIX.md`
下游：`prototypes/v0.1/`（HTML 先行关口）→ G2 签认 → 生产实现

## 0. 一句话与最小闭环

**一句话**：把「同一部位的前后照片 + 你写的原话」「颌骨影像/处置/复发三条轨道」「这几年做过几次影像」「家里谁评估过」放在一处，**只并列呈现事实**。

**最小闭环**（输入 → 动作 → 产物 → 回顾）：

```
拍照 / 抄报告（输入）
   → 记一条：部位 + 日期 + 你自己的原话 + 报告原文摘录（动作）
   → 生成一条可回溯的记录，同时进入看板提醒、指标卡、一图秀（产物）
   → 门诊前打开「就诊准备清单」整页：带什么 / 你要问什么 / 上次记录原文（回顾）
```

失败恢复：没填的来源写「未记录」，不填推算值；切档案清空翻面与图表选择状态；整页视图关闭后回到原滚动位置与触发元素。

## 1. 设计者与研究/场景依据

- 角色与研究结论：见 `docs/USER-RESEARCH.md` §1–§3（**零访谈**，全部为待验证假设）。
- 场景清单：`docs/SCENARIOS.md`（10 条，一期 8 条 + 二期 2 条），逐条查「场景 / 模块 / 字段 / 交互 / 验收」五层。
- 差异论证：`docs/DIFF-MATRIX.md`（D1–D4），每条六项（通用做法 → 本病种差异 → 依据 → 落地字段 → 验收断言 → 明确不做）。
- 独立模型 review：**未执行**（`docs/DESIGN-REVIEW.md` 保持空模板）。这条不写成"通过"。
- 专业约束与用户证据分开：所有医学事实来自 `research/SOURCES-LEDGER.md` 的 S 编号；所有用户任务来自 L3 推断。

## 2. 问题、用户与最小闭环

| 项 | 内容 |
|---|---|
| 用户 | 患者本人；未成年患者由父母代记（两套档案 A/B） |
| 触发 | 发现新皮损 / 拿到影像或处置报告 / 门诊前 / 刚确诊 |
| 动作 | 记一条（部位+日期+原话+原文摘录）或打开整页看历史 |
| 输出 | 可回溯记录、三态计数、三条轨道、随访台账、家族矩阵、就诊准备清单 |
| 成功标准 | 门诊时能说清「皮损变化、既往处置、随访节点」（`project.config.json` 的 `completion`） |

## 3. 方案与 ADR

| ADR | 选择 | 被否的候选 | 理由 |
|---|---|---|---|
| ADR-1 | **按「部位」建档**，照片与记录挂在部位下 | 按「一次就诊」建档 | 门诊问的是「这一块比上次怎么样」，不是「上次门诊都有什么」 |
| ADR-2 | **三态分开计数**（新发/已处理/待处理），不合成总分 | 一个「皮损总数」+ 一个「负荷评分」 | 合成分会掩盖「待处理」这个最该被看见的状态（DIFF D4） |
| ADR-3 | **颌骨三轨道独立建表**，不做统一时间线 | 一条「颌骨病程时间线」 | 影像=看到什么、处置=做了什么、复发=报告里的措辞，三者来源与日期不同（DIFF D2） |
| ADR-4 | **家族矩阵只记三态**（已评估/未评估/不清楚） | 家族风险评估表 | 概率属遗传咨询判断（第 ③ 层） |
| ADR-5 | 整页视图（自研 overlay + history） | 弹窗 / `<dialog>` | 内容超 1.5 屏；`<dialog>` 不写 history，返回键会直接退出工作台（32 号 §3.3） |
| ADR-6 | 单文件 HTML（无 `import` / 无 `fetch`） | 拆 ES module | `file://` 下 module 被 CORS 拦，双击打不开就失去"先看原型"的意义（32 号「`file://` 的坑」） |
| ADR-7 | 主题走 CSS 变量三套 + `--tz` 三档字号 | 每套主题各写一份 CSS | 令牌化才能保证 390 宽与大字下不溢出 |

布局符合主任务的判据：看板首屏 = 状态卡 → 最近一次记录（两列并置）→ 指标卡 → 一图秀；页签按「身体部位/事务」切分（皮肤、颌骨、影像、家族与就诊、概要），**不按科室切分**（患者不按科室思考，按"我身上哪块/哪件事"思考）。

## 4. 功能范围

| ID | 功能 | 组件 | 验收 |
|---|---|---|---|
| F1 | 看板状态卡（第 N 天 / 下次节点 / 双出口） | `viewBoard` | V1 正文长度；`data-primer-open` ≥2 入口 |
| F2 | 提醒两列并置（表达面 / 记录面） | `viewBoard` `.twocol` | 逐字复核表 #1 |
| F3 | 指标卡 4 组 9 项，固定高度翻面 | `metricCard` / `flipCard` | B5 + V3/V3b |
| F4 | 一图秀（≤4 线、窗口、事件分层、单点不连） | `chartPanel` | V4/V5/V6 |
| F5 | ① 皮肤：三态计数 + 部位照片并置 + 逐条记录 | `viewSkin` / `sitePanel` | AC2/AC3 |
| F6 | ① 皮肤：整页部位照片 / 单条记录 / 部位全部记录 | `pvSites` / `pvSkinRecord` / `pvSiteRecords` | V7–V12 |
| F7 | ② 颌骨：三轨道独立表 + 三张详情整页 | `viewJaw` / `pvJaw*` | AC4 |
| F8 | ③ 影像：6 节点矩阵 + 详情整页 | `viewImaging` / `pvImaging` | AC8（整页行为） |
| F9 | ④ 家族矩阵 + 就诊准备 + 整页清单 | `viewFamily` / `pvFamily` / `pvVisit` | AC5 |
| F10 | ⑤ 疾病概要页签摘要 + 整页四段 + 顶栏「?」 | `viewPrimerTab` / `renderPrimer` | AC9 |
| F11 | 设置：3 主题 / 3 字号 / 减少动效 | `openDlg` / `setTheme` | V13–V15 |
| F12 | 档案切换（A 刚确诊 / B 长期随访） | `switchProfile` | V16 |
| F13 | 版本 chip 与页脚虚构声明 | 顶栏 / `footer` | B10 |

**明确不做**：见 `docs/BRIEF.md` §5（12 条，逐条有理由）。

### 4.1 三层信息边界段（`docs/36-DISEASE-PRIMER.md` §2.2 登记项）

本台疾病概要的「治疗全景」段**取登记的第二句**（非肿瘤口径，Gb 无病期与线序）：

> 以上是文献与指南里列出的手段**类别**，按**受累器官与病情轻重**排列，**不代表任何一项适合你**。选哪一个，这一句需要问你的医生。

- 落地位置：`prototypes/v0.1/primer-data.js` → `sections[2].exit`（渲染用）与 `sections[2].points[0]`（闸门 L13 扫描用），两处同句。
- 配套约束（非肿瘤口径自带）：本段只写**手段类别**，不写具体药名、剂量、疗程、疗效排序、手术指征。
  药名只允许出现在「发展趋势」段作为**已发生的监管事实**（目前只有 FDA 批准件那一条，且明写"不据此推荐任何用药"）。
- `node scripts/check-primer-links.mjs` 的 L13 已通过（见 `docs/MILESTONE-EVIDENCE.md` §3）。

### 4.2 边界清单（B1–B10，全部为「不生成」）

| ID | 不做 | 理由 |
|---|---|---|
| B1 | 判断皮损是良性还是恶性 | 需皮肤镜/病理；本台连"看着像"都不说 |
| B2 | 建议要不要切 / 怎么处理 | 处置属皮肤科与颌面外科 |
| B3 | 诊断、分型、基因解读 | 第 ③ 层 |
| B4 | 合成"皮损负荷评分""囊肿严重程度" | 会把三态/多部位混成一件事 |
| B5 | 遗传风险百分比 | 属遗传咨询 |
| B6 | 预后、生存期 | 同上 |
| B7 | 因果推断（晒了太阳→长了） | 记录不等于归因 |
| B8 | 用药建议、剂量、疗程 | 处方行为 |
| B9 | 自动随访提醒 / 自动预约 | 间隔由医生定 |
| B10 | 从相册导入 / 云同步 / 账号 | 一期不做，界面**不占位**（无灰按钮、无"即将上线"） |

## 5. 数据与 API（原型阶段 = 读模型契约，不是生产 schema）

数据分层：**事实层**（每条记录带 `id / date / source`）→ **读模型**（`metrics` 由事实派生，界面只读，不回写）。
不按页签建事实副本：同一个「皮肤记录」既服务 ① 页、看板提醒、指标卡、一图秀与就诊准备。

```
DEMO_DATA.meta                    品牌 / 版本 / 虚构声明 / 存储说明
DEMO_DATA.metricGroups[]          4 组（组顺序 = 指标卡与一图秀同一来源）
DEMO_DATA.metrics[]               code / group / label / unit / cat / changeMode / def / source
DEMO_DATA.profiles[A|B]
  ├ skin.sites[]                  id / label / region / photos[ date, tone, note(原话), source ]
  ├ skin.records[]                id / date / siteId / state(new|treated|pending) / sizeText / note / source
  ├ jaw.imaging[]                 id / date / modality / findingRaw / place / source
  ├ jaw.procedures[]              id / date / kind / place / noteRaw / source
  ├ jaw.recurrences[]             id / date / imagingId / noteRaw / source
  ├ imaging[6]                    id / label / lastDate / nextDue / interval / place / findingRaw / status
  ├ family[]                      id / relation / assessed(已评估|未评估|不清楚) / date / place / noteRaw
  ├ visitPrep                     bring[] / questions[] / lastVisit{date, summaryRaw}
  └ metrics{code: [{date, value, source}]}
```

**没有任何** `severity` / `riskLevel` / `diagnosis` / `judgment` 字段（`check-wording.mjs` 的「判定列」规则会拦）。
`source` 一律写「皮肤自查记录（虚构）」这类可读来源；页脚常驻「全部为虚构合成数据」。

外部信息合同（疾病概要）：来源、版本、是否取得原件、页码状态逐条登记在 `research/SOURCES-LEDGER.md`；
「获取成功 ≠ 已核实」——只标 `original:true` 的是**链接指向文件本身**，不代表我通读并校对了每一句；
未取得原件的行标 `original:false` + 二次来源链接。

## 6. 设置与配置页面

| 项 | 设计 |
|---|---|
| 入口 | 顶栏「设置」按钮 → 弹窗（单字段小修改级，按 32 号 §3 判据属"弹窗"） |
| 主题 | 暖纸古蓝（默认）/ 夜墨 / 青瓷 —— 三套 CSS 变量，切换即时生效 |
| 字号 | 标准 16px / 大 17.6px / 更大 19.2px（根字号 + `rem`） |
| 动效 | 正常 / 减少动效（`data-motion="off"`，与 `prefers-reduced-motion` 同一套规则） |
| 持久化 | 只写 `localStorage` 的显示偏好；**不写记录**。原型无业务持久化 |
| 凭据 | 无。原型零网络请求（CDP B2 断言） |
| 患者资料目录 / 云能力 | **未实现**（一期不做），界面不占位 |

## 7. UI 与原型一致性

| 项 | 值 |
|---|---|
| 原型文件 | `prototypes/v0.1/index.html`（sha256[:24] `d5e3ea506f66fe99beaab0ff`，81,015 B / 1,325 行） |
| 数据文件 | `demo-data.js`（`5c8a2be4e4edbb774a1a91e0`，30,783 B）· `primer-data.js`（`5d6e5312d0924519f8768c61`，22,329 B） |
| 版本 | **v0.1.0**（顶栏 chip 可见；`package.json` 0.1.0 与 `demo-data.js` `meta.version` 同源） |
| 令牌 | `--brand #A4443C` / `--accent #3A5A78` / `--bg #FAF7F0` / `--ink #333A40`，三套主题共用一套语义名 |
| 大字 / 减少动效 | 见 §6；`html[data-motion="off"]` 与媒体查询双写 |
| 键盘 | 所有可交互元素是原生 `button`；整页视图内 Tab 循环 + Esc 退一层 |
| PARITY | `docs/PARITY.csv` 本轮未整表填写（原型阶段无 `public/` 派生页）；偏离逐条记在 `docs/PROTOTYPE-REVIEW.md` §5 |

## 8. 资源与 Agent

- 资源：无第三方 JS/CSS/字体/图标库；图标用 Unicode（✿ ? ✕ ← →）。`assets/` 里脚手架自带文件不参与原型加载。
- 本地与云：**纯本机**，零外部请求；无降级路径需要设计（因为没有远端）。
- DSH 原生 AI 对话面板：**本轮不接入**（原型是单文件 HTML，未进 `public/`，也不在宿主内加载）。
  按规范本项应写清"入口/默认开合/状态/宽度边界"——本轮**不适用**，理由是未接入宿主；
  接入时必须补 `prompts/DSH-AGENT-PANE-INTEGRATION.md` 的全套验收，不得用自制聊天窗冒充。

## 9. 实施与验证

| 里程碑 | 内容 | 证据 |
|---|---|---|
| M1 研究 | USER-RESEARCH / DIFF-MATRIX / SCENARIOS | 本仓 4 份文档 + `research/SOURCES-LEDGER.md` 9 条实测 |
| M2 规格 | BRIEF / SPEC（本文件，G1 草案） | 未签 |
| M3 数据 | `demo-data.js` 两套档案 + 指标目录 | `npm run check` 通过；无判定列字段 |
| M4 原型 | 单文件 HTML + 四段 primer | `probe-cdp-universal` 11/11；独立核验 18/18 |
| M5 移植 | `public/` 派生页 + ui-parity | **未开始**（等 G2 签认） |
| M6 装机 | 打包 / profile 安装 / Desktop 真加载 | **未验证**（本轮未打包） |

## 10. 交付与发布

- 版本：`0.1.0`；包名 `@xyb-community/gorlin-workbench`；**未打包、未安装**（本轮只做原型，按任务范围）。
- 本机 / Git / Release / 市场投稿：**均未执行**；市场投稿写「不适用」（任务未要求，也未授权）。
- 回滚：原型阶段无迁移脚本，回滚 = 换回上一版 `prototypes/v0.1/*` 文件；无数据兼容问题（无持久化）。

## 11. 互动设计与确认关口

| 关口 | 状态 | 说明 |
|---|---|---|
| G1 需求/规格 | **未签** | 本文件与 `BRIEF.md` 均为草案；零访谈（`USER-RESEARCH.md` §0） |
| G2 HTML 原型 | **未签** | 见 `docs/PROTOTYPE-REVIEW.md`（§6 签认栏空着） |
| UI 技能 | 未调用外部 UI 技能 | 视觉按本机偏好（暖纸古蓝）落令牌；不是用户选出来的 |

## 12. HTML 原型先行（业务开发前关口）

- HTML 路径 / 版本 / hash：`prototypes/v0.1/index.html` · v0.1.0 · `d5e3ea506f66fe99beaab0ff`
- 实际浏览器与尺寸：本机 Chrome（headless=new）1440×900 与 390×844 两档，逐页签验零横向溢出
- 关键交互证据：`docs/MILESTONE-EVIDENCE.md` §3（内置探针 11 条 + 独立行为核验 18 条原文）
- **用户确认：待确认**。未确认范围不得进入正式业务开发。

## 13. 数据模型演进关口

| 变化类型 | 本设计的应对 |
|---|---|
| 加页签 / 改导航 | 事实层不随页签变；新增页签只是新的读模型函数，`ROUTES` 加一条即可 |
| 加指标 | 往 `metrics[]` 加一条 + `metricGroups[]` 里挂组；指标卡与一图秀同一目录，不需要两处改 |
| 新增皮损状态 | `state` 是受控词表（new/treated/pending）；加第四态需要同时改三态计数文案与规格 —— 属**语义变化**，要走 SPEC 变更，不在代码里悄悄加 |
| 来源纠正 / 删除 | 每条记录有稳定 `id`；删除后指标序列重算（派生值只算不存） |
| 插入新随访节点 | `imaging[]` 加一项，`viewImaging` 自动多一行；不建新表 |
| 旧库 / 旧客户端 | 原型无持久化；接生产时按「事实表 + 版本化读模型」迁移，不按页签建表 |

完整要求见 `docs/14-HTML-AND-DATA-CONTRACT.md`。**模拟原型结构不是最终表。**
