/* 高林综合征/痣样基底细胞癌综合征（NBCCS · 小高林宝 GorlinPal · Issue #145）规范化数据模型（schema.sql / 0001_initial）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是患者/家属视角记录，无 is_conclusion 列）；
 *   2. 显式 null ≠ 0：未知日期、缺失测量值一律 NULL，不用空串或 0 冒充；
 *   3. 更正只新增版本，不覆盖（事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（原始文件 / 导入候选 / 核对事实 / 指标观测分表存放）。
 *
 * Gorlin 数据层红线（0 判读列）：
 *   A. 全库 17 张表不设任何判读类、风险分层推算类、良恶性判断类或入选资格类列名；
 *   B. 严格防晒与终生避免非必要电离辐射红线（首选超声与 MRI）、Hedgehog 抑制剂强致畸双重避孕洗脱期红线仅记录客观事实与原话照录，工作台绝不推算；
 *   C. 核心指标（max_bcc_diam、okc_max_diam、vit_d_25oh、ck、alt、hb 及 bcc_active_count、hh_ae_ctcae 离散节点）仅存客观测量值与自带参考区间；
 *   D. 临床试验匹配仅存核对项数（matched_count / checked_count / unknown_count），pct 读时计算；
 *   E. 私密记录三出口隔离：所有含隐私敏感风险的表均设 is_private（feelings_logs 缺省为 1），
 *      读模型看板摘要 / 复诊导出 / AI 上下文三出口共用同一 filterPublicRecords() 强制排除 is_private=1。
 */

PRAGMA foreign_keys = ON;

/* ---------- 一、档案与指标定义（2） ---------- */

CREATE TABLE IF NOT EXISTS subjects (
  profile_key        TEXT PRIMARY KEY,
  name               TEXT NOT NULL,
  age_years          INTEGER,
  meta               TEXT,            -- 侧栏第二行（如 PTCH1 变异 · 维莫德吉缩瘤期）
  headline           TEXT,            -- 看板顶部客观事实摘要
  gene_variant_text  TEXT,            -- 基因变异与遗传学背景原话（如 PTCH1 c.2560+1G>A / SUFU c.71dupG）
  anchor_date        TEXT,            -- 本轮随访或靶向治疗锚点（YYYY-MM-DD，无则 NULL）
  anchor_label       TEXT,            -- 锚点说明
  action_plan        TEXT,            -- 医生随访计划【原话照录】，界面不生成；无则 NULL
  dash_keys          TEXT,            -- JSON 数组：看板快捷卡键序
  created_on         TEXT,
  is_demo            INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,   -- 随访分组 key
  unit          TEXT NOT NULL,
  decimals      INTEGER NOT NULL DEFAULT 1,
  chart_mode    TEXT NOT NULL DEFAULT 'curve', -- curve（连续曲线） / dots（离散散点，不连折线）
  change_mode   TEXT NOT NULL DEFAULT 'abs',   -- pct / abs
  color         TEXT NOT NULL,
  ctcae_term    TEXT,            -- 关联 CTCAE 条目，无则 NULL
  note          TEXT,
  ord           INTEGER NOT NULL DEFAULT 0
);

/* ---------- 二、核心化验与测量观测（1） ---------- */

CREATE TABLE IF NOT EXISTS lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- YYYY-MM-DD 或 YYYY-MM-DD HH:MM，未知则 NULL
  care_phase    TEXT,            -- 基线评估 / 靶向缩瘤与手术期 / 间歇休药与恢复 / 儿童无辐射MRI随访期
  value         REAL,            -- 数值型测量值
  value_text    TEXT,            -- 补充文本
  unit          TEXT,
  ref_low       REAL,            -- 报告自带参考下限
  ref_high      REAL,            -- 报告自带参考上限
  method        TEXT,            -- 皮肤镜标尺 / 无辐射颌面MRI / 化学发光法 / 酶法 / 患者自录
  org           TEXT,            -- 检验机构或「患者自录」
  report_id     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  note          TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 三、Gorlin 专属临床实体（2） ---------- */

/* 1. 多系统随访事实（D1 皮肤部位照片原话 / D2 颌骨OKC三轨道 / D3 家族三态 / D4 三态分账 / 无辐射影像登记 / 避孕洗脱期登记） */
CREATE TABLE IF NOT EXISTS gorlin_followups (
  id                        INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key               TEXT NOT NULL REFERENCES subjects(profile_key),
  followup_date             TEXT NOT NULL,   -- 记录日期 YYYY-MM-DD
  event_kind                TEXT NOT NULL,   -- skin_bcc / jaw_imaging / jaw_procedure / jaw_recurrence / neuro_mri / family_screening / hh_safety
  site_or_region            TEXT,            -- 解剖部位/器官/亲属关系（如 鼻翼右侧 / 左下颌骨 / 颅脑 / 妹妹）
  bcc_state                 TEXT,            -- new / treated / pending（D4 三态分账，无则 NULL）
  imaging_modality          TEXT,            -- 脑部MRI / 颌面MRI / 超声 / 口腔全景片 / 皮肤镜（无则 NULL）
  ionizing_radiation        INTEGER NOT NULL DEFAULT 0, -- 0=无电离辐射 / 1=含电离辐射（仅客观标记）
  family_assessed           TEXT,            -- 已评估 / 未评估 / 不清楚（D3 受控三态，无则 NULL）
  pregnancy_test_date       TEXT,            -- 用药前7天内孕检阴性日期（无则 NULL）
  washout_note              TEXT,            -- 维莫德吉(女24月/男3月)或索立德吉(女20月/男8月)洗脱期登记原话
  verbatim_text             TEXT,            -- 患者原话 / 影像报告原文摘录 / 术式原话
  org                       TEXT,
  note                      TEXT,
  is_private                INTEGER NOT NULL DEFAULT 0,
  ver                       INTEGER NOT NULL DEFAULT 1,
  superseded_by             INTEGER,
  created_on                TEXT
);

/* 2. 4 条治疗与监测泳道：严格防晒+维D / 皮肤科局部处置 / Hedgehog抑制剂 / 颌面OKC与神经肿瘤MRI监测 */
CREATE TABLE IF NOT EXISTS treatment_courses (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key      TEXT NOT NULL REFERENCES subjects(profile_key),
  course_kind      TEXT NOT NULL,     -- photoprotection_vitd / derm_local_therapy / hh_inhibitor / okc_neuro_mri / other
  title            TEXT NOT NULL,     -- 简短标签（用于一图秀泳道）
  regimen_text     TEXT,              -- 完整方案原话（如 维莫德吉 150mg qd / UPF50+防晒+维D3 2000IU / 颌面OKC刮治+脑部MRI）
  start_date       TEXT NOT NULL,
  end_date         TEXT,              -- NULL 表示进行中
  dose_count       INTEGER,           -- 处置次数或周期数
  cycle_label      TEXT,              -- 阶段关联（如 M1-M7 / 年度随访）
  safety_note      TEXT,              -- 洗脱期/CK肌痉挛/味觉障碍/无辐射MRI备注
  status_text      TEXT,              -- 进行中 / 已完成 / 间歇休药 / 儿童期未启用
  org              TEXT,
  note             TEXT,
  is_private       INTEGER NOT NULL DEFAULT 0,
  ver              INTEGER NOT NULL DEFAULT 1,
  superseded_by    INTEGER,
  created_on       TEXT
);

/* ---------- 四、私密感受、门诊复诊准备与临床试验（4） ---------- */

CREATE TABLE IF NOT EXISTS feelings_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  kind          TEXT NOT NULL,   -- feel / appearance_anxiety / radiation_worry / family
  noted_on      TEXT NOT NULL,
  topic         TEXT,            -- 外貌与防晒压力 / 肌痉挛睡眠困扰 / 儿童MRI随访焦虑 / 家族遗传沟通
  body          TEXT NOT NULL,
  author        TEXT,            -- 患者 / 家属自述
  is_private    INTEGER NOT NULL DEFAULT 1,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS visit_prep_items (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  item_kind           TEXT NOT NULL, -- question / checklist / redline
  content             TEXT NOT NULL,
  source_ref          TEXT,          -- 来源说明（如 红线1禁非必要辐射 / 红线2洗脱期 / D2颌骨三轨道）
  selected_for_export INTEGER NOT NULL DEFAULT 1,
  added_on            TEXT,
  answered_on         TEXT,          -- NULL = 待问
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

CREATE TABLE IF NOT EXISTS trials_matches (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  nct_id            TEXT NOT NULL,
  record_id         TEXT NOT NULL,
  snapshot_date     TEXT NOT NULL,
  tier_label        TEXT NOT NULL, -- 字段都对得上 / 部分对得上 / 需补充信息 / 硬性条件不满足
  matched_count     INTEGER NOT NULL DEFAULT 0,
  checked_count     INTEGER NOT NULL DEFAULT 0,
  unknown_count     INTEGER NOT NULL DEFAULT 0,
  evidence_json     TEXT,
  status_note       TEXT NOT NULL DEFAULT '登记状态，未核实',
  is_saved          INTEGER NOT NULL DEFAULT 0,
  user_track_state  TEXT,          -- 在跟 / 准备问 / 已归档
  saved_on          TEXT,
  note              TEXT,
  UNIQUE (profile_key, nct_id)
);

CREATE TABLE IF NOT EXISTS viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scope         TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 五、资料档案、用药、医院与导入闭环（8） ---------- */

CREATE TABLE IF NOT EXISTS reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_key    TEXT,
  title         TEXT NOT NULL,
  kind          TEXT,            -- 基因检测报告 / 皮肤病理 / 颌面MRI / 脑部MRI / 血液生化25OHD与CK
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 官方入口 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 报告原话摘录
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE IF NOT EXISTS import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,
  payload       TEXT NOT NULL,
  in_use        INTEGER NOT NULL DEFAULT 0,
  is_private    INTEGER NOT NULL DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE IF NOT EXISTS import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

/* ---------- 六、查询索引 ---------- */

CREATE INDEX IF NOT EXISTS idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_gorlin_followups_profile ON gorlin_followups(profile_key, followup_date);
CREATE INDEX IF NOT EXISTS idx_treatments_profile ON treatment_courses(profile_key, start_date);
CREATE INDEX IF NOT EXISTS idx_feelings_profile ON feelings_logs(profile_key, noted_on, is_private);
CREATE INDEX IF NOT EXISTS idx_visits_profile ON visit_prep_items(profile_key, added_on);
CREATE INDEX IF NOT EXISTS idx_trials_profile ON trials_matches(profile_key, is_saved);
