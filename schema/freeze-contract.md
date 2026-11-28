# Schema 冻结契约（小高林宝 GorlinPal · 高林综合征 NBCCS · Issue #145）

- 冻结迁移文件：`schema/0001_initial.sql`
- 全量镜像文件：`schema/schema.sql`
- SHA-256：`159db918e6e373c521d5ca8b76662dbc82307fb25b8069a2886af963a61443a8`
- 冻结日期：`2026-11-28`

## 不可变契约

1. `0001_initial.sql` 冻结后禁止原地修改，后续变更只能新增 `0002_*.sql` 增量迁移。
2. `schema/schema.sql` 必须与 `schema/0001_initial.sql` 保持逐字节一致。
3. 全库 17 张表严禁出现任何判读类、风险分层推算类、良恶性判断类或入选资格类列名（零 `diagnosis` / `risk_level` / `eligible` / `severity` / `suitability` / `match_score` / `is_conclusion`）；严格防晒与终生避免非必要电离辐射红线、Hedgehog 抑制剂强致畸双重避孕洗脱期红线、D1–D4 皮肤部位照片原话/颌骨三轨道/家族三态/BCC 三态分账仅原话照录与客观测量。
4. 所有私密敏感表均带 `is_private` 字段（`feelings_logs` 缺省为 `1`），看板摘要 / 复诊导出 / AI 对话上下文三出口共享 `lib/privacy.mjs` 强制隔离。
