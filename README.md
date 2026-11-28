# 小高林宝 GorlinPal · 高林综合征（NBCCS）患者与家属工作台

> 罕见病 #39 · 高林综合征 / 痣样基底细胞癌综合征（Gorlin Syndrome / Nevoid Basal Cell Carcinoma Syndrome, NBCCS · OMIM #109400 · Issue #145）
> 本机 SQLite 优先、零临床裁定、私密记录三出口强制隔离（`is_private=1`）。

## 1. 疾病定位与双安全红线

- **红线 1：严格防晒与终生避免非必要电离辐射**：*PTCH1* / *SUFU* 胚系变异对紫外线与 X 线/CT/放疗极度敏感；颌面 OKC、颅脑髓母细胞瘤/脑膜瘤及心脏/盆腔筛查首选无辐射 MRI 与超声；同步追踪血清 `25(OH)D` 规范口服补充维生素 D3。
- **红线 2：Hedgehog 抑制剂强致畸性及肌痉挛/味觉障碍/脱发监测**：维莫德吉（女停药后 24 个月/男 3 个月）与索立德吉（女 20 个月/男 8 个月）妊娠绝对禁忌，须登记用药前 7 天孕检阴性与双重避孕洗脱期；儿童期禁用防骨骺早闭；定期监测 `CK`、`ALT` 与 CTCAE 分级。

## 2. 核心设计纪律（D1–D4 零自动临床裁定）

- **D1**：皮肤 BCC 按解剖部位前后照片对照并置，只记日期与患者原话，不做良恶性判断。
- **D2**：颌骨角化囊肿（OKC）影像发现 / 处置方式 / 复发记录三条轨道独立建表。
- **D3**：家族筛查矩阵仅使用受控三态（`已评估` / `未评估` / `不清楚`），不计算遗传概率。
- **D4**：BCC 数量按 `新发` / `已处理` / `待处理` 三态分账，不合成总负荷评分。

## 3. 快速验证

```bash
npm run build:version && npm run build
npm run check
npm test
npm run verify:m2
```

## 4. 界面实渲截图

- [01-dashboard-overview.png](docs/shots/01-dashboard-overview.png)
- [02-metrics-cards-flip.png](docs/shots/02-metrics-cards-flip.png)
- [03-timeline-chart.png](docs/shots/03-timeline-chart.png)
- [04-mobile-390.png](docs/shots/04-mobile-390.png)

## 疾病概要

### 定义
高林综合征（Gorlin syndrome / 痣样基底细胞癌综合征 NBCCS，OMIM #109400）是由 *PTCH1* 或 *SUFU* 等 Hedgehog 通路抑癌基因胚系致病性变异引起的常染色体显性遗传多系统肿瘤易感与发育异常综合征。

### 医学资料规范和指南情况
主要依据国家卫健委《86 个罕见病病种诊疗指南（2025 年版）》高林综合征一章、NCBI GeneReviews（NBK1151）、Verkouteren et al. *Br J Dermatol* 2022 国际管理指南、Smith et al. *J Clin Oncol* 2014（*SUFU* 儿童髓母细胞瘤队列）及 FDA Vismodegib/Sonidegib 黑框警告。

### 目前治疗全景概要
按受累器官与病情轻重排列手段类别：皮肤多发 BCC 局部处置（Mohs/切除/PDT/外用）与成人局部晚期 Hedgehog 抑制剂靶向治疗、颌骨 OKC 手术刮治与开窗减压、无辐射 MRI/超声多系统监测及严格防晒补维 D；选哪一项需问主诊医生。

### 发展趋势
2012 年 1 月 FDA 批准 Vismodegib、2015 年 7 月批准 Sonidegib 用于成人局部晚期或转移性 BCC；2025 年 7 月国家卫健委公开发布《86 个罕见病病种诊疗指南（2025 年版）》纳入高林综合征规范。

