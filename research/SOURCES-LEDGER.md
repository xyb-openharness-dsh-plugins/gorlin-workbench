# SOURCES-LEDGER · 来源账本（S 编号）

> 作用：`primer-data.js` / `README.md` / `docs/USER-RESEARCH.md` 里出现的每一个事实，都能回到这里的 S 编号。
> 采集方式：2026-11-25 逐条检索 → **逐条发 HTTP 请求核对可达性与 content-type** → 只把「点开就是文件本身」的记作 `original: true`。
> **没拿到原件的写「未取得原件」**，页码不明写「页码待核」，不编。
> `check-primer-links.mjs`（静态 34 项）与 `--http`（联网实测）都对着 `primer-data.js` 跑；本文件是它的**人读版**。

## 0. 本次实测结论速览

| 编号 | 机构 / 文件 | 链接形态 | 实测结果 | 本台账判定 |
|---|---|---|---|---|
| S1 | 国家卫健委《86 个罕见病病种诊疗指南（2025 年版）》合订 PDF | `nhc.gov.cn/.../*.pdf` | **206 · `application/pdf`** | 原件（PDF 直链可用）；**未逐页核对页码 → 页码待核** |
| S2 | 中国罕见病综合云服务平台 · 高林综合征（该章全文页） | `chard.org.cn/detail/database/2953` | **200 · `text/html; charset=utf-8` · 179,933 B** | 二次来源（收录全文，页面日期 2025-07-10）；**不是**官方 PDF 原件 |
| S3 | NCBI GeneReviews · NBCCS（NBK1151） | `ncbi.nlm.nih.gov/books/NBK1151/` | **200 · `text/html` · 20,483 B** | 原件（条目全文页）；版本页未取得 → 更新日期待核 |
| S4 | MedlinePlus Genetics · Gorlin syndrome | `medlineplus.gov/genetics/condition/gorlin-syndrome/` | **200 · `text/html` · 44,819 B** | 原件（面向公众的条目页）；只作可读性参照 |
| S5 | NCBI Bookshelf · StatPearls · Gorlin Syndrome（NBK430921） | `ncbi.nlm.nih.gov/books/NBK430921/` | **200 · `text/html` · 20,491 B** | 原件；更新日期未核 → 不引用其版本表述 |
| S6 | FDA · Erivedge（vismodegib）批准件 PDF（NDA 203388） | `accessdata.fda.gov/.../203388Orig1s000Approv.pdf` | **404（死链）** | **弃用**（见 §3） |
| S6′ | Clin Cancer Res ·《U.S. FDA approval: vismodegib…》PubMed 记录页（PMID 23515405） | `pubmed.ncbi.nlm.nih.gov/23515405/` | **200 · `text/html` · 5,590 B** | 原件（期刊记录页）；**替代 S6** |
| S7 | NCI ·《FDA Approves Sonidegib…》（2015-07） | `cancer.gov/news-events/...` | **206（Range）· `text/html; charset=UTF-8` · 2,294 B** | 原件（公告页） |
| S8 | Br J Dermatol 2022;186(2):215-226（Gorlin–Goltz 综合征临床管理指南） | 无（只见参考文献条目） | 未取得链接 | `nolink: true` + note |
| S9 | PMC2607262（NBCCS 综述，Orphanet J Rare Dis 2008） | `pmc.ncbi.nlm.nih.gov/articles/PMC2607262/` | **200 · `text/html` · 337,905 B** | 可达但**本轮未采用**（内容与 S2 重复，留作备用） |

> 说明：「实测」列是**本次请求的真实返回**，不是推测。测试方式：`Invoke-WebRequest` 带 `Range: bytes=0-2047`，UA 用桌面 Chrome，超时 40s，最多 5 次重定向。Range 请求返回 206 属正常（只取前若干字节），关键是 content-type。

## 1. 逐条明细

### S1 · 国家卫健委《86 个罕见病病种诊疗指南（2025 年版）》· 高林综合征

- 全名：86 个罕见病病种诊疗指南（2025 年版）（国卫办医政函〔2025〕252 号；2025-06-17 印发，2025-07-10 公开发布）
- 链接：<https://www.nhc.gov.cn/yzygj/c100068/202507/5b3f41180a42465eb9eec34597bacaf2/files/86%E4%B8%AA%E7%BD%95%E8%A7%81%E7%97%85%E7%97%85%E7%A7%8D%E8%AF%8A%E7%96%97%E6%8C%87%E5%8D%97%EF%BC%882025%E5%B9%B4%E7%89%88%EF%BC%89-20250709181724664.pdf>
- 形态：`kind: 'pdf'`，`original: true`
- 页码状态：**页码待核**。高林综合征在合订本中的项次，据 S2 页面标注为**第 160 项**；本台**没有**逐页打开合订 PDF 核对，所以引用一律写「该章」，不写具体页。
- 本台用途：国内诊疗与随访口径的并列引用；疾病概要四段的国内依据。
- **注意**：S1 与 S2 描述的是**同一份文件**。S1 是官方 PDF，S2 是第三方平台收录的该章全文。本台的中文表述主要读的是 S2（可逐段读），S1 用来证明"官方 PDF 确实存在且可下载"。

### S2 · 中国罕见病综合云服务平台 · 高林综合征

- 链接：<https://www.chard.org.cn/detail/database/2953>
- 形态：`original: false` + `secondaryUrl`（未取得原件，据二次来源）
- 页面标注：`罕见病诊疗指南（2025年版） 2025-07-10`；页内给出「概述 / 流行病学 / 病因及发病机制 / 临床表现 / 辅助检查 / 诊断 / 鉴别诊断 / 治疗 / 遗传咨询 / 预后 / 诊疗流程（图39-1）/ 参考文献 11 条」。
- 本台引用的具体事实（逐条可回指）：患病率 1/31,000–1/256,000；外显率约 97%；PTCH1 约 70%、SUFU/PTCH2 少见、25%–30% 未找到变异；主要标准 5 条 / 次要标准 7 条；诊断组合（1 主要+遗传学 / 2 主要 / 1 主要+2 次要）；监测节点（皮肤科 10 岁前每年、首次 BCC 后 3–6 个月；牙科 8 岁起、无异常每 2 年、有病变每年；心脏基线超声；眼科 8 岁起含眼压；SUFU 变异者脑 MRI 4 个月一次至 3 岁、之后 6 个月一次至 5 岁）；影像应尽量减少（对电离辐射较敏感，尤其儿童）；BCC 治疗方式清单；OKC 治疗（手术为主 + 有报告药物可使囊腔缩小）；遗传咨询（70%–80% 有一名受累父母、后代 50%）。
- **我没做的事**：没有把它当"官方指南原文"引用，标的是二次来源；也没有把它的治疗段转成任何建议。

### S3 · GeneReviews · NBCCS（NBK1151）

- 链接：<https://www.ncbi.nlm.nih.gov/books/NBK1151/>
- 形态：`kind: 'fulltext'`，`original: true`；`page: '页码待核'`
- 本台引用：基因比例（PTCH1 67%–79%、SUFU 约 6%、未检出 15%–27%）、卵巢纤维瘤约 20%、心脏纤维瘤约 2%、脑膜瘤 2%（PTCH1）/ 11%–30%（SUFU）。
- **证据强度声明**：这些百分比来自**检索摘要与条目页摘要段**；本台**未逐节通读全文**，因此一律标「据 GeneReviews」而不给章节号。
- 更新日期：**待核**（未取得其版本页原件）——所以任何地方都不写"某年某月更新"。

### S4 · MedlinePlus Genetics · Gorlin syndrome

- 链接：<https://medlineplus.gov/genetics/condition/gorlin-syndrome/>
- 用途：只用于**公众可读性参照**（例如"别称"的写法：basal cell nevus syndrome / BCNS / Gorlin-Goltz syndrome / NBCCS）。**不作临床依据。**

### S5 · StatPearls · Gorlin Syndrome（NBK430921）

- 链接：<https://www.ncbi.nlm.nih.gov/books/NBK430921/>
- 用途：通路机制与临床表现的旁证。更新日期未核 → 不引用其版本表述。

### S6 → S6′ · vismodegib 的 2012-01-30 批准（**换源**）

- 原计划用 FDA 批准件 PDF（`203388Orig1s000Approv.pdf`）：**实测 404**。这类"看起来像官方直链"的地址是典型的假直链——`--http` 那一档就是抓这个的（L10/L11）。
- 换成 S6′：Clin Cancer Res 2013;19(9):2289-93《U.S. FDA approval: vismodegib for recurrent, locally advanced, or metastatic basal cell carcinoma》，PubMed 记录页 <https://pubmed.ncbi.nlm.nih.gov/23515405/>，实测 200。
- 表述随之改成：「本台未取得 FDA 批件 PDF（实测其直链已失效），本条据 Clin Cancer Res 2013 的 FDA 批准记录」。
- 这一处是**本轮唯一被实测推翻并改写的引用**，留痕在此。

### S7 · NCI ·《FDA Approves Sonidegib…》（2015-07）

- 链接：<https://www.cancer.gov/news-events/cancer-currents-blog/2015/sonidegib-bcc>
- 用途：「2015-07-24 FDA 批准 sonidegib 用于局部晚期 BCC」这一条事实；文中同时提到 vismodegib 于 2012 年 1 月获批。

### S8 · Br J Dermatol 2022 版管理指南

- 只见于 S2 的参考文献第 [10] 条：`Verkouteren BJA, Cosgun B, Reinders MGHC, et al. A guideline for the clinical management of basal cell naevus syndrome (Gorlin-Goltz syndrome). Br J Dermatol, 2022, 186(2):215-226.`
- **未取得链接与全文** → `nolink: true` + note；「发展趋势」段引用时写明"据 2025 指南参考文献"。

### S9 · PMC2607262（备用，未采用）

- 链接可达（200），但内容与 S2 高度重叠，本轮不引入，避免同一事实挂两个来源造成"来源很多"的错觉。

## 2. 「发展趋势」段每条事实与来源的对应

| 事实（带日期/版本） | 来源 |
|---|---|
| 2012-01-30 FDA 批准 vismodegib（适应症：转移性 BCC / 术后复发或不适合手术与放疗的局部晚期 BCC） | S6′（+ S7 文中提及） |
| 2015-07-24 FDA 批准 sonidegib（局部晚期 BCC） | S7 |
| 2014-09-20 J Clin Oncol 2014;32(36):4155-4161 刊出 SUFU 与儿童髓母细胞瘤关联报告 | S3 检索摘要 + S2 参考文献 [1] |
| 2022 Br J Dermatol 2022;186(2):215-226 刊出该综合征临床管理指南 | S2 参考文献 [10]（S8，未取得原件） |
| 2025-06-17 印发 / 2025-07-10 发布《86 个罕见病病种诊疗指南（2025 年版）》（国卫办医政函〔2025〕252 号），高林综合征为其中一章 | S1（PDF 实测可用）+ S2（页面标注） |
| 2025-07-10 中国罕见病综合云服务平台上线该章全文 | S2（页面日期） |

> 这一段**只写已发生的事**：没有"即将""有望""前景"，也没有对任何药物做优劣比较。

## 3. 弃用 / 未采用的候选（留痕，避免下次重走）

| 候选 | 结果 | 处置 |
|---|---|---|
| `accessdata.fda.gov/.../203388Orig1s000Approv.pdf` | 404 | 弃用，改 S6′ |
| `accessdata.fda.gov/.../label/2012/203388s000lbl.pdf` | 404 | 弃用（同上一族） |
| `accessdata.fda.gov/scripts/cder/daf/...ApplNo=203388` | 404 | 弃用 |
| PMC2607262（NBCCS 综述） | 200 可达 | 备用未采用（S9） |
| 各类病友组织/科普站点的"Gorlin 生存率/癌变率"说法 | 未取 | **不采用**：与本台"不写预后、不写概率"的边界冲突，且无法核到原始队列 |

## 4. 本台账不负责的事

- 不替代 `check-primer-links.mjs --http` 的自动断言（本文件是人读版，脚本是机器版，两者不能互相顶替）。
- 不证明医学内容**正确**：它只记录「我读到了什么、从哪读到、有没有拿到原件」。医学措辞**没有医生审校**（`ACCEPTANCE.md` §5）。
