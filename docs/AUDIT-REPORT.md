# 独立只读审计报告（AUDIT-REPORT）

- **项目名称**：`@xyb-community/gorlin-workbench`（小高林宝 GorlinPal · 高林综合征 / 痣样基底细胞癌综合征工作台 · 罕见病 #39 · Issue #145）
- **版本**：`0.1.0`
- **审计目录**：`/Users/qinxiaoqiang/Downloads/gorlin-workbench`
- **审计角色**：`auditor-a4`（Track A 独立 Auditor）
- **审计日期**：`2026-11-28`
- **审计结论**：**PASS（`[audit-pass]`，全量门禁、单测、浏览器探针、源码/数据库红线与四张实渲截图肉眼核验全部通过）**

---

## 一、执行环境与命令门禁核验

在独立环境中加载指定工具链路径：

```bash
export PATH="/opt/homebrew/bin:/Users/qinxiaoqiang/.nvm/versions/node/v22.19.0/bin:$PATH"
```

| 门禁命令 | 核验结果 | 关键证据与输出摘要 |
| --- | --- | --- |
| `npm run check` | **PASS（exit 0）** | 确认 `package.json` `scripts.check` 首两项为 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .`；28 个 JS 文件语法全过；使用 **98 个 CSS 类、未定义 0 类（`<= 2`）**；宿主注册契约（`customFrame=true · businessSide=left · businessWidth=0.65`）、烟测、静态引用、断言强度、`check-derivative-leftovers.mjs`（83 文件 0 命中）、`check-trial-snapshot.mjs`（5/5 通过）、`check-primer-links.mjs`、AI 面板契约、资料目录闸门、临床试验四段链路与匹配契约、患者建档闸门、Schema 禁词与 SHA-256、占位符与文案红线（0 命中）、`ui-parity`、路由前缀同源（`gorlin-workbench` / `gorlin` / `/gorlin/`）及末尾 14 项单测全部通过。 |
| `npm test` | **PASS（14/14）** | SQLite 演示种子播种 + 3 组 8 指标 + 新建/写入/删除闭环、`dsh/index.js` 静态契约、`identity` 常量一致、MinerU 密钥 `0600` 落盘与 `32MB` 限制及冲突去重、随包白名单（4 项）、三出口私密隔离强制排除 `is_private=1`、Schema 逐字节与冻结 SHA-256 一致、17 张 Gorlin 规范表零判读列、HTTP 层 `/api/health` 与 `/api/bootstrap` 及 `413` 守卫、`TrialMatch` 健康志愿者硬排除 `pct=0`、`ui-parity` 10 件一致，共 **14/14 通过，0 失败**。 |
| `npm run verify:m2` | **PASS（14/14）** | 8/8 一级路由（`dashboard` / `metrics` / `timeline` / `treatment` / `care` / `trials` / `records` / `visits`）渲染正常且零横向溢出；3D 翻转等待 `>= 750ms`（实测 `800ms`）且 `.flip-front`/`.flip-back` 显式 `backface-visibility: hidden`；一图秀开关泳道曲线 `path[d]` 坐标完全不变；离散指标 `bcc_active_count` 仅绘圆点不连折线；临床试验健康志愿者硬排除 `0%` / `硬性条件不满足`；390×844 移动端横向 0 溢出；0 JS/Console 错误。 |

---

## 二、源码、医学红线与数据库审计明细

1. **前任疾病词条与 TODO 残留清零（含首轮退回闭环复核）**：
   - 首轮独立扫描与视觉审阅检出 `prototypes/v0.1/style.css:882`（及 `public/style.css:882`）注释含前任病种词条、`docs/shots/03-timeline-chart.png` 底部 X 轴被视口裁切与右侧长标签贴边，以及病灶直径/处数非零值显示 `参考内` 标签等项，已于留言板 `#48` 退回 `@builder-a4`，并经 `#50` 全量修复重构建。
   - 复审扫描全仓业务代码、样式、配置、文档、Schema 与测试（共扫描 332 个文件，排除门禁词表与历史批次提示模板）：前任疾病词条残留 **0 处**，`TODO / FIXME / XXX / HACK` 残留 **0 处**。
2. **Schema 与持久化层合规性**：
   - `schema/0001_initial.sql` 与 `schema/schema.sql` 逐字节一致，SHA-256 均为 `159db918e6e373c521d5ca8b76662dbc82307fb25b8069a2886af963a61443a8`，与 `schema/freeze-contract.md` 完全一致。
   - 共 **17 张规范化表，0 判读列**（无 `diagnosis`、`risk_level`、`eligible`、`severity`、`suitability`、`match_score`、`is_conclusion` 等临床裁定字段）；`lib/privacy.mjs` 在看板摘要、复诊导出与 AI 对话草稿三出口统一过滤 `is_private=1` 记录。
   - 完整保留 D1–D4 四条病种纪律：D1 皮肤 BCC 按解剖部位对照原话（不做良恶性判断）、D2 颌骨 OKC 三轨道分离（影像发现 / 处置方式 / 复发记录）、D3 家族筛查受控三态（`已评估` / `未评估` / `不清楚`，不计算遗传概率）、D4 BCC 按 `新发` / `已处理` / `待处理` 三态分账（不合成总负荷评分）。
3. **双安全红线完整落地**：
   - **红线 1（严格防晒与终生避免非必要电离辐射）**：*PTCH1* / *SUFU* 胚系失活对紫外线及电离辐射（X 线、CT、放疗）极度敏感，易诱发照射野成批新发 BCC 及脑膜瘤等二次肿瘤；颌面 OKC、颅脑髓母细胞瘤/脑膜瘤（尤其 *SUFU* 变异儿童高危）及心脏/盆腔随访首选无辐射 **MRI 与超声**，对电离辐射暴露客观计数标记（`gorlin_followups.ionizing_radiation`），并追踪血清 `25(OH)D` 规范口服补充维生素 D3。
   - **红线 2（Hedgehog 通路抑制剂强致畸性妊娠禁忌与双重避孕洗脱期 + 不良反应监测）**：维莫德吉（Vismodegib，女停药后 24 个月 / 男 3 个月）与索立德吉（Sonidegib，女 20 个月 / 男 8 个月）具极强致畸性与胚胎-胎儿致死性，妊娠绝对禁忌，强制登记用药前 7 天内孕检阴性、双重避孕及停药洗脱期（`gorlin_followups.pregnancy_test_date / washout_note`），儿童期禁用以防骨骺早闭；同步监测血清 `CK`、`ALT` 及味觉障碍/肌痉挛/脱发 CTCAE 分级。
4. **前端视觉与交互硬指标**：
   - **双合成患者档案**：`gorlin-a`（林女士·34 岁 *PTCH1* c.2560+1G>A 面部多发 BCC 伴左下颌 OKC 维莫德吉靶向缩瘤与防晒监测期）与 `gorlin-b`（辰辰·11 岁 *SUFU* c.71dupG 伴掌跖点状凹陷及大脑镰钙化儿童期无辐射 MRI 严密随访与严禁电离辐射管理期）。
   - **离散指标散点模式（`chartMode: 'dots'`）**：6 项连续指标（`max_bcc_diam`、`okc_max_diam`、`vit_d_25oh`、`ck`、`alt`、`hb`）采用 `chartMode: 'curve'`；2 项离散节点（`bcc_active_count` 新发/在管 BCC 病灶数、`hh_ae_ctcae` 味觉/肌痉挛 CTCAE 分级）显式声明 `chartMode: 'dots'`，一图秀与指标卡迷你图仅绘制圆点、不连折线；非零病灶径/处数采用中性 `客观追踪` 标签。
   - **3D 翻转指标卡防透叠**：`prototypes/v0.1/style.css` 与 `public/style.css` 中 `.flip-face`（第 473 行）、`.flip-front`（第 855 行）、`.flip-back`（第 856 行）均显式声明 `backface-visibility: hidden; -webkit-backface-visibility: hidden;`。
   - **一图秀 `padR >= 168` 与错行泳道**：`prototypes/v0.1/app.js` 与 `public/app.js` 中设置 `padR = 188`（`>= 168`），配合 `shortTitle` 与双向间距避让使右侧末端标签完整无截断、无重叠；顶部 4 条治疗泳道（`严格防晒 + 维D3补充`、`皮肤科 PDT / Mohs 切除`、`维莫德吉 150mg qd 靶向缩瘤`、`颌面 OKC 刮治 + 无辐射 MRI`）在 `padT = 88` 独立区域错行绘制，切换泳道开关不改变曲线 `path[d]` 坐标。
   - **临床试验健康受试者硬性排除**：`TrialMatch.matchTrial` 对健康志愿者或预防性疫苗临床试验强制返回 `{ pct: 0, tier: '硬性条件不满足' }`（单测与浏览器探针均显式验证通过）。

---

## 三、截图墙 `read_file` 视觉肉眼验收结论

审计员已通过 `read_file` 逐张审阅复审后的四张实渲截图，确认外观端正且对齐家族两栏视觉基线：

1. [01-dashboard-overview.png](file:///Users/qinxiaoqiang/Downloads/gorlin-workbench/docs/shots/01-dashboard-overview.png)：左侧栏品牌角标、档案切换器与 8 项一级导航清晰；右侧 `gorlin-a` 档案头卡（含「非必要 CT/X线 0 次（零电离辐射）」与「私密隔离 2 条」徽章、主诊医生随访计划原话照录）、4 张关键指标卡（`最大 BCC 病灶直径 6.2 mm · 客观追踪`、`颌骨角化囊肿 (OKC) 最大径 4.0 mm · 客观追踪`、`血清 25-羟维生素 D 36.8 ng/mL · 参考内`、`肌酸激酶 (CK) 148 U/L · 高于参考`）及底部「Gorlin 安全双红线核对」横幅排版整洁，无文字裁切或重叠。
2. [02-metrics-cards-flip.png](file:///Users/qinxiaoqiang/Downloads/gorlin-workbench/docs/shots/02-metrics-cards-flip.png)：「最大 BCC 病灶直径 · 最近记录」卡片 3D 翻转至背面后，4 次历史测量明细（`14.2 mm` → `10.6 mm` → `7.8 mm` → `6.2 mm`）清晰可读，正面折线与数值零透叠、零镜像反字、零越界。
3. [03-timeline-chart.png](file:///Users/qinxiaoqiang/Downloads/gorlin-workbench/docs/shots/03-timeline-chart.png)：上方 8 个指标胶囊单行排布；顶部 4 条治疗泳道分 4 行错位展示无挤压；`最大BCC径`、`颌骨OKC径`、`25(OH)D` 三条连续曲线与 `在管BCC数` 橙色离散散点（无连线）层次分明；右侧 `padR = 188` 留白充足，4 行末端标签（`25(OH)D 36.8 ng/mL`、`最大BCC径 6.2 mm`、`颌骨OKC径 4.0 mm`、`在管BCC数 2 处`）及底部 5 个日期刻度（`04-09`…`11-27`）、`.chart-note` 与泳道图例均完整显示，零裁切、零贴边、零重叠。
4. [04-mobile-390.png](file:///Users/qinxiaoqiang/Downloads/gorlin-workbench/docs/shots/04-mobile-390.png)：390×844 窄屏视口下顶栏、档案选择与主导航自适应单列堆叠，无横向溢出或边缘裁切。
