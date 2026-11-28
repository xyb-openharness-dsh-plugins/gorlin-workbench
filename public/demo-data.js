/* GorlinPal · 高林综合征（NBCCS）患者与家属工作台 · 合成演示数据（window.DEMO_DATA）
 * 严格对齐 docs/g1-medical-spec.md & docs/DIFF-MATRIX.md（D1–D4 零自动临床裁定）：
 *   - 8 项核心指标（6 连续 curve + 2 离散 dots：bcc_active_count、hh_ae_ctcae）
 *   - 4 条治疗与监测泳道（photoprotection_vitd、derm_local_therapy、hh_inhibitor、okc_neuro_mri）
 *   - 双合成档案：gorlin-a（34 岁 PTCH1 靶向缩瘤与防晒监测期）与 gorlin-b（11 岁 SUFU 无辐射 MRI 严密随访期）
 */
;(function (global) {
  'use strict'

  var TODAY = '2026-11-28'

  var METRIC_GROUPS = [
    { key: 'lesion_core', title: '1. 皮肤与颌骨靶病灶直径（BCC / OKC）' },
    { key: 'safety_biochem', title: '2. 防晒维生素D与靶向安全生化（25(OH)D / CK / ALT / Hb）' },
    { key: 'discrete_nodes', title: '3. 离散临床与不良反应节点（在管 BCC 处数 / CTCAE 分级）' },
  ]

  var METRIC_DEFS = [
    {
      key: 'max_bcc_diam', title: '最大 BCC 病灶直径', shortTitle: '最大BCC径', category: 'lesion_core', unit: 'mm', decimals: 1,
      chartMode: 'curve', changeMode: 'abs', color: '#1f6a52', ctcaeTerm: null,
      note: '在管/靶病灶基底细胞癌的最大长径（皮肤镜标尺测量）；仅记测量值，不自动判断良恶性或手术指征。'
    },
    {
      key: 'okc_max_diam', title: '颌骨角化囊肿 (OKC) 最大径', shortTitle: '颌骨OKC径', category: 'lesion_core', unit: 'mm', decimals: 1,
      chartMode: 'curve', changeMode: 'abs', color: '#2b5f8c', ctcaeTerm: null,
      note: '无辐射颌面 MRI（首选）或必要口腔影像测得的 OKC 最大囊腔直径，配合颌骨三轨道原文留档。'
    },
    {
      key: 'vit_d_25oh', title: '血清 25-羟维生素 D', shortTitle: '25(OH)D', category: 'safety_biochem', unit: 'ng/mL', decimals: 1,
      chartMode: 'curve', changeMode: 'abs', color: '#b96d1b', ctcaeTerm: null,
      note: '红线 1 必查伴随指标：终生严格防晒易致 25(OH)D 缺乏（<20），需定期检测并遵医嘱口服补充达标（30–100）。'
    },
    {
      key: 'ck', title: '肌酸激酶 (CK)', shortTitle: 'CK', category: 'safety_biochem', unit: 'U/L', decimals: 0,
      chartMode: 'curve', changeMode: 'abs', color: '#a8422c', ctcaeTerm: 'Creatine phosphokinase increased',
      note: '红线 2 核心安全指标：监测 Hedgehog 抑制剂相关肌痉挛与肌毒性；若显著升高（>2.5×ULN）须立即就医排查横纹肌溶解。'
    },
    {
      key: 'alt', title: '丙氨酸氨基转移酶 (ALT)', shortTitle: 'ALT', category: 'safety_biochem', unit: 'U/L', decimals: 0,
      chartMode: 'curve', changeMode: 'abs', color: '#6b4c9a', ctcaeTerm: 'Alanine aminotransferase increased',
      note: '反映肝细胞完整性与长期靶向服药期肝脏耐受性。'
    },
    {
      key: 'hb', title: '血红蛋白 (Hb)', shortTitle: 'Hb', category: 'safety_biochem', unit: 'g/L', decimals: 0,
      chartMode: 'curve', changeMode: 'abs', color: '#2b7a78', ctcaeTerm: 'Anemia',
      note: '反映整体营养状态与味觉障碍导致的进食不足风险。'
    },
    {
      key: 'bcc_active_count', title: '新发/在管 BCC 病灶数', shortTitle: '在管BCC数', category: 'discrete_nodes', unit: '处', decimals: 0,
      chartMode: 'dots', changeMode: 'abs', color: '#b45309', ctcaeTerm: null,
      note: '离散节点（不连折线）：按部位自查与复诊登记的当前在管/新发 BCC 处数，皮肤模块内按「新发/已处理/待处理」三态分账。'
    },
    {
      key: 'hh_ae_ctcae', title: '味觉/肌痉挛 CTCAE 分级', shortTitle: 'CTCAE分级', category: 'discrete_nodes', unit: '级', decimals: 0,
      chartMode: 'dots', changeMode: 'abs', color: '#be123c', ctcaeTerm: 'Dysgeusia / Muscle cramp',
      note: '红线 2 离散节点（0–4 级，不连折线）：按 NCI-CTCAE v5.0 记录肌痉挛、味觉障碍或脱发最高客观分级。'
    },
  ]

  var profiles = [
    {
      id: 'gorlin-a',
      name: '林女士（34岁 · PTCH1 靶向缩瘤期）',
      ageYears: 34,
      tag: 'PTCH1 c.2560+1G>A · 维莫德吉靶向缩瘤与防晒监测期',
      headline: '34 岁 PTCH1 胚系变异，面部多发 BCC 经维莫德吉靶向缩瘤中；已登记用药前 7 天孕检阴性、高效双重避孕与停药后 24 个月洗脱期红线，左下颌 OKC 刮治术后无辐射颌面 MRI 随访中。',
      geneVariantText: 'PTCH1 杂合致病性变异（c.2560+1G>A，常染色体显性遗传）；伴双侧掌跖点状凹陷及大脑镰钙化。',
      anchorDate: '2026-04-15',
      anchorLabel: '维莫德吉靶向缩瘤启动日',
      actionPlan: '【主诊医生原话照录】1) 维莫德吉 150 mg qd 口服，坚持双重避孕及停药后 24 个月洗脱期；2) 严格 UPF50+ 物理防晒 + SPF50+ 防晒霜，口服维生素 D3 2000 IU/日；3) 严禁非必要 X 线/CT/放疗，颌面 OKC 与盆腔随访首选 MRI 与超声。',
      dashKeys: ['max_bcc_diam', 'okc_max_diam', 'vit_d_25oh', 'ck'],
      isDemo: true,
      followups: [
        { followupDate: '2026-04-10', eventKind: 'hh_safety', siteOrRegion: '全身育龄安全核对', imagingModality: '血清β-hCG', ionizingRadiation: false, pregnancyTestDate: '2026-04-10', washoutNote: '维莫德吉：用药前5天孕检阴性；已登记双重避孕及停药后24个月内严禁妊娠/哺乳/献血', verbatimText: '用药前 5 天血清 β-hCG 阴性，已落实宫内节育器+避孕套双重避孕。', org: '演示医院 皮肤科' },
        { followupDate: '2026-04-12', eventKind: 'skin_bcc', siteOrRegion: '鼻翼右侧', bccState: 'pending', imagingModality: '皮肤镜', ionizingRadiation: false, verbatimText: '鼻翼右侧结节型 BCC 融合增大，标尺测量约 18.5 mm，待靶向缩瘤后评估 Mohs 切除。', org: '演示医院 皮肤科' },
        { followupDate: '2026-04-22', eventKind: 'skin_bcc', siteOrRegion: '前额及上背部', bccState: 'treated', imagingModality: '皮肤镜', ionizingRadiation: false, verbatimText: '前额及上背部 3 处浅表型 BCC 行光动力疗法（PDT），术后按部位拍照留档。', org: '演示医院 皮肤科' },
        { followupDate: '2026-08-15', eventKind: 'skin_bcc', siteOrRegion: '左颞部', bccState: 'treated', imagingModality: '皮肤镜', ionizingRadiation: false, verbatimText: '左颞部 1 处局限结节型 BCC 行 Mohs 显微描记切除。', org: '演示医院 皮肤科' },
        { followupDate: '2026-11-08', eventKind: 'skin_bcc', siteOrRegion: '左前臂外侧', bccState: 'new', imagingModality: '手机自拍对照', ionizingRadiation: false, verbatimText: '新发现约 2 mm 微红小丘疹，已拍照建档待下次皮肤科复诊核对。', org: '患者自录' },
        { followupDate: '2026-05-02', eventKind: 'jaw_imaging', siteOrRegion: '左下颌骨', imagingModality: '无辐射颌面MRI', ionizingRadiation: false, verbatimText: '【报告原文】左下颌骨体部见边界清晰囊性信号灶，最大径约 28.0 mm，未见皮质突破。', org: '演示医院 放射科' },
        { followupDate: '2026-05-12', eventKind: 'jaw_procedure', siteOrRegion: '左下颌骨', imagingModality: '口腔颌面外科', ionizingRadiation: false, verbatimText: '【术式原话】全麻下行左下颌骨牙源性角化囊肿（OKC）刮治术+骨壁打磨。', org: '演示医院 口腔颌面外科' },
        { followupDate: '2026-11-10', eventKind: 'jaw_recurrence', siteOrRegion: '左下颌骨', imagingModality: '无辐射颌面MRI', ionizingRadiation: false, verbatimText: '【报告原文】术后 6 个月无辐射颌面 MRI 复查见骨腔渐进性成骨缩窄（4.0 mm），暂未见明确复发征象。', org: '演示医院 放射科' },
        { followupDate: '2026-06-10', eventKind: 'neuro_mri', siteOrRegion: '盆腔超声（卵巢纤维瘤排查）', imagingModality: '盆腔超声', ionizingRadiation: false, verbatimText: '【报告原文】双侧卵巢未见明确纤维瘤样实性占位（零电离辐射）。', org: '演示医院 超声科' },
        { followupDate: '2026-04-20', eventKind: 'family_screening', siteOrRegion: '父亲', familyAssessed: '已评估', verbatimText: '既往颌骨囊肿史，外院确认符合 NBCCS 表型。', org: '外院遗传咨询' },
        { followupDate: '2026-04-20', eventKind: 'family_screening', siteOrRegion: '妹妹（29岁）', familyAssessed: '未评估', verbatimText: '计划下季度预约遗传咨询门诊。', org: '家属登记' },
        { followupDate: '2026-04-20', eventKind: 'family_screening', siteOrRegion: '女儿（6岁）', familyAssessed: '不清楚', verbatimText: '儿科随访中，待与遗传科医生沟通评估时机。', org: '家属登记' },
      ],
      treatments: [
        { courseKind: 'photoprotection_vitd', title: '严格防晒 + 维D3补充', regimenText: '全年 UPF50+ 物理防晒 + SPF50+/PA++++ 防晒霜 + 维生素 D3 2000 IU/日口服', startDate: '2026-04-10', endDate: '2026-11-28', cycleLabel: '全周期', safetyNote: '红线 1：防晒致 25(OH)D 偏低，口服补充后稳步达标', statusText: '进行中', org: '演示医院 皮肤科' },
        { courseKind: 'derm_local_therapy', title: '皮肤科 PDT / Mohs 切除', regimenText: '前额及上背部 3 处浅表 BCC 行光动力疗法（PDT）2 次 + 左颞部 Mohs 切除', startDate: '2026-04-22', endDate: '2026-08-15', doseCount: 3, cycleLabel: '局部处置', safetyNote: '严禁以放疗替代皮肤科手术', statusText: '已完成', org: '演示医院 皮肤科' },
        { courseKind: 'hh_inhibitor', title: '维莫德吉 150mg qd 靶向缩瘤', regimenText: 'Vismodegib 150 mg qd（2026-08-01 至 08-28 医师指导间歇休药 4 周缓解肌痉挛）', startDate: '2026-04-15', endDate: '2026-11-28', cycleLabel: '间歇管理', safetyNote: '红线 2：孕检阴性+双重避孕+停药后 24 个月洗脱期；密切监测 CK 与 CTCAE 分级', statusText: '进行中', org: '演示医院 皮肤科' },
        { courseKind: 'okc_neuro_mri', title: '颌面 OKC 刮治 + 无辐射 MRI', regimenText: '左下颌骨 OKC 刮治术 + 术后 3/6 个月无辐射颌面 MRI + 年度盆腔超声', startDate: '2026-05-12', endDate: '2026-11-28', cycleLabel: '零CT/X线', safetyNote: '红线 1：全程采用 MRI 与超声，累积非必要 CT = 0 次', statusText: '进行中', org: '演示医院 口腔颌面外科' },
      ],
      labs: [
        { metricKey: 'max_bcc_diam', date: '2026-04-10', carePhase: '基线评估', value: 18.5, unit: 'mm', refLow: 0, refHigh: 0, method: '皮肤镜标尺', org: '演示医院 皮肤科' },
        { metricKey: 'max_bcc_diam', date: '2026-06-05', carePhase: '靶向缩瘤期', value: 14.2, unit: 'mm', refLow: 0, refHigh: 0, method: '皮肤镜标尺', org: '演示医院 皮肤科' },
        { metricKey: 'max_bcc_diam', date: '2026-07-28', carePhase: '靶向缩瘤期', value: 10.6, unit: 'mm', refLow: 0, refHigh: 0, method: '皮肤镜标尺', org: '演示医院 皮肤科' },
        { metricKey: 'max_bcc_diam', date: '2026-09-18', carePhase: '间歇休药后', value: 7.8, unit: 'mm', refLow: 0, refHigh: 0, method: '皮肤镜标尺', org: '演示医院 皮肤科' },
        { metricKey: 'max_bcc_diam', date: '2026-11-10', carePhase: '靶向巩固期', value: 6.2, unit: 'mm', refLow: 0, refHigh: 0, method: '皮肤镜标尺', org: '演示医院 皮肤科' },

        { metricKey: 'okc_max_diam', date: '2026-04-10', carePhase: '术前基线', value: 28.0, unit: 'mm', refLow: 0, refHigh: 0, method: '无辐射颌面MRI', org: '演示医院 放射科' },
        { metricKey: 'okc_max_diam', date: '2026-06-05', carePhase: '刮治术后', value: 8.5, unit: 'mm', refLow: 0, refHigh: 0, method: '无辐射颌面MRI', org: '演示医院 放射科' },
        { metricKey: 'okc_max_diam', date: '2026-07-28', carePhase: '术后随访', value: 5.2, unit: 'mm', refLow: 0, refHigh: 0, method: '无辐射颌面MRI', org: '演示医院 放射科' },
        { metricKey: 'okc_max_diam', date: '2026-09-18', carePhase: '术后随访', value: 4.4, unit: 'mm', refLow: 0, refHigh: 0, method: '无辐射颌面MRI', org: '演示医院 放射科' },
        { metricKey: 'okc_max_diam', date: '2026-11-10', carePhase: '6月复查', value: 4.0, unit: 'mm', refLow: 0, refHigh: 0, method: '无辐射颌面MRI', org: '演示医院 放射科' },

        { metricKey: 'vit_d_25oh', date: '2026-04-10', carePhase: '基线评估', value: 16.4, unit: 'ng/mL', refLow: 30, refHigh: 100, method: '化学发光法', org: '演示医院 检验科' },
        { metricKey: 'vit_d_25oh', date: '2026-06-05', carePhase: '补维D后', value: 22.8, unit: 'ng/mL', refLow: 30, refHigh: 100, method: '化学发光法', org: '演示医院 检验科' },
        { metricKey: 'vit_d_25oh', date: '2026-07-28', carePhase: '补维D后', value: 28.5, unit: 'ng/mL', refLow: 30, refHigh: 100, method: '化学发光法', org: '演示医院 检验科' },
        { metricKey: 'vit_d_25oh', date: '2026-09-18', carePhase: '达标随访', value: 33.2, unit: 'ng/mL', refLow: 30, refHigh: 100, method: '化学发光法', org: '演示医院 检验科' },
        { metricKey: 'vit_d_25oh', date: '2026-11-10', carePhase: '稳态随访', value: 36.8, unit: 'ng/mL', refLow: 30, refHigh: 100, method: '化学发光法', org: '演示医院 检验科' },

        { metricKey: 'ck', date: '2026-04-10', carePhase: '基线评估', value: 92, unit: 'U/L', refLow: 30, refHigh: 145, method: '速率法', org: '演示医院 检验科' },
        { metricKey: 'ck', date: '2026-06-05', carePhase: '靶向服药期', value: 268, unit: 'U/L', refLow: 30, refHigh: 145, method: '速率法', org: '演示医院 检验科' },
        { metricKey: 'ck', date: '2026-07-28', carePhase: '肌痉挛高峰', value: 345, unit: 'U/L', refLow: 30, refHigh: 145, method: '速率法', org: '演示医院 检验科' },
        { metricKey: 'ck', date: '2026-09-18', carePhase: '间歇休药后', value: 210, unit: 'U/L', refLow: 30, refHigh: 145, method: '速率法', org: '演示医院 检验科' },
        { metricKey: 'ck', date: '2026-11-10', carePhase: '稳定恢复', value: 148, unit: 'U/L', refLow: 30, refHigh: 145, method: '速率法', org: '演示医院 检验科' },

        { metricKey: 'alt', date: '2026-04-10', carePhase: '基线评估', value: 22, unit: 'U/L', refLow: 7, refHigh: 40, method: '酶法', org: '演示医院 检验科' },
        { metricKey: 'alt', date: '2026-06-05', carePhase: '靶向服药期', value: 36, unit: 'U/L', refLow: 7, refHigh: 40, method: '酶法', org: '演示医院 检验科' },
        { metricKey: 'alt', date: '2026-07-28', carePhase: '靶向服药期', value: 44, unit: 'U/L', refLow: 7, refHigh: 40, method: '酶法', org: '演示医院 检验科' },
        { metricKey: 'alt', date: '2026-09-18', carePhase: '间歇休药后', value: 31, unit: 'U/L', refLow: 7, refHigh: 40, method: '酶法', org: '演示医院 检验科' },
        { metricKey: 'alt', date: '2026-11-10', carePhase: '稳态随访', value: 26, unit: 'U/L', refLow: 7, refHigh: 40, method: '酶法', org: '演示医院 检验科' },

        { metricKey: 'hb', date: '2026-04-10', carePhase: '基线评估', value: 128, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析', org: '演示医院 检验科' },
        { metricKey: 'hb', date: '2026-06-05', carePhase: '靶向服药期', value: 126, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析', org: '演示医院 检验科' },
        { metricKey: 'hb', date: '2026-07-28', carePhase: '味觉减退期', value: 124, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析', org: '演示医院 检验科' },
        { metricKey: 'hb', date: '2026-09-18', carePhase: '营养调整后', value: 129, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析', org: '演示医院 检验科' },
        { metricKey: 'hb', date: '2026-11-10', carePhase: '稳态随访', value: 134, unit: 'g/L', refLow: 115, refHigh: 150, method: '血细胞分析', org: '演示医院 检验科' },

        { metricKey: 'bcc_active_count', date: '2026-04-10', carePhase: '基线评估', value: 7, unit: '处', refLow: 0, refHigh: 0, method: '皮肤科登记', org: '演示医院 皮肤科' },
        { metricKey: 'bcc_active_count', date: '2026-06-05', carePhase: '局部处置后', value: 5, unit: '处', refLow: 0, refHigh: 0, method: '皮肤科登记', org: '演示医院 皮肤科' },
        { metricKey: 'bcc_active_count', date: '2026-07-28', carePhase: '靶向缩瘤期', value: 4, unit: '处', refLow: 0, refHigh: 0, method: '皮肤科登记', org: '演示医院 皮肤科' },
        { metricKey: 'bcc_active_count', date: '2026-09-18', carePhase: 'Mohs切除后', value: 3, unit: '处', refLow: 0, refHigh: 0, method: '皮肤科登记', org: '演示医院 皮肤科' },
        { metricKey: 'bcc_active_count', date: '2026-11-10', carePhase: '近期随访', value: 2, unit: '处', refLow: 0, refHigh: 0, method: '皮肤科登记', org: '演示医院 皮肤科' },

        { metricKey: 'hh_ae_ctcae', date: '2026-04-10', carePhase: '基线评估', value: 0, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '演示医院 皮肤科' },
        { metricKey: 'hh_ae_ctcae', date: '2026-06-05', carePhase: '靶向服药期', value: 2, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '演示医院 皮肤科' },
        { metricKey: 'hh_ae_ctcae', date: '2026-07-28', carePhase: '靶向服药期', value: 2, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '演示医院 皮肤科' },
        { metricKey: 'hh_ae_ctcae', date: '2026-09-18', carePhase: '间歇休药后', value: 1, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '演示医院 皮肤科' },
        { metricKey: 'hh_ae_ctcae', date: '2026-11-10', carePhase: '稳态随访', value: 1, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '演示医院 皮肤科' },
      ],
      meds: [
        { name: '维莫德吉 (Vismodegib)', schedule: '150 mg 口服 每日 1 次（按医嘱间歇休药管理）', since: '2026-04-15', note: '红线 2：孕检阴性+双重避孕+停药后 24 个月洗脱期，严禁哺乳/献血' },
        { name: '维生素 D3 软胶囊', schedule: '2000 IU 口服 每日 1 次', since: '2026-04-15', note: '红线 1 伴随补充：严格防晒下维持 25(OH)D ≥ 30 ng/mL' },
      ],
      visitPrep: [
        { kind: 'redline', content: '向任何接诊科室出示：高林综合征（PTCH1）终生严禁非必要 X 线/CT/放疗，颌面与颅脑随访首选无辐射 MRI 与超声。', sourceRef: '红线 1 · 辐射严控', selectedForExport: true, addedOn: '2026-11-10' },
        { kind: 'redline', content: '确认维莫德吉停药后 24 个月洗脱期双重避孕登记及下一次血清 β-hCG / CK 复查时间。', sourceRef: '红线 2 · 强致畸洗脱期', selectedForExport: true, addedOn: '2026-11-10' },
        { kind: 'question', content: '鼻翼右侧靶病灶已缩小至 6.2 mm，是否适合在下次门诊评估择期行 Mohs 切除，并讨论后续间歇休药方案？', sourceRef: '皮肤病灶对照', selectedForExport: true, addedOn: '2026-11-12' },
        { kind: 'checklist', content: '携带 2026-11-10 皮肤部位前后对比照片、无辐射颌面 MRI 报告原件及近 3 次 CK/25(OH)D 化验单。', sourceRef: '门诊资料清单', selectedForExport: true, addedOn: '2026-11-12' },
      ],
      feelings: [
        { kind: 'feel', notedOn: '2026-11-09', topic: '肌痉挛与睡眠困扰', body: '7 月夜间小腿抽筋最明显，按医生建议休药 4 周并补镁后好了很多，现在只是偶尔轻微发紧。', author: '患者自述', private: true },
        { kind: 'appearance_anxiety', notedOn: '2026-10-20', topic: '外貌与防晒压力', body: '鼻翼旁那块缩到 6 毫米多后心里踏实了些，出门还是坚持戴宽檐帽和防晒口罩。', author: '患者自述', private: true },
      ],
      reports: [
        { reportKey: 'RPT-G-01', title: '胚系基因检测报告（PTCH1 c.2560+1G>A）', kind: '基因检测报告', reportedOn: '2026-04-08', sourceState: '原件已登记', keyFinding: '检出 PTCH1 杂合致病性剪接位点变异 c.2560+1G>A。' },
        { reportKey: 'RPT-G-02', title: '无辐射颌面 MRI 术后 6 个月复查', kind: '颌面MRI', reportedOn: '2026-11-10', sourceState: '原件已登记', keyFinding: '左下颌骨 OKC 刮治术后骨腔缩窄至 4.0 mm，未见明确复发征象，未使用电离辐射。' },
      ],
      docs: [
        { name: 'PTCH1 基因检测报告原件.pdf', docType: '基因检测报告', docDate: '2026-04-08', state: '已核对' },
        { name: '2026-11-10_无辐射颌面MRI报告.pdf', docType: '影像报告', docDate: '2026-11-10', state: '已核对' },
      ],
      hospitals: [
        { name: '演示大学附属第一医院', dept: '皮肤科 / 口腔颌面外科 MDT', contact: '门诊随访档案号 GOR-A01' },
      ],
      savedTrials: [
        { nctId: 'NCT01556009', recordId: 'ctv:NCT01556009', tierLabel: '字段都对得上', matchedCount: 4, checkedCount: 4, unknownCount: 0, statusNote: '登记状态，未核实' },
      ],
    },
    {
      id: 'gorlin-b',
      name: '辰辰（11岁 · SUFU 无辐射 MRI 随访期）',
      ageYears: 11,
      tag: 'SUFU c.71dupG · 掌跖凹陷+大脑镰钙化 · 零辐射随访期',
      headline: '11 岁 SUFU 胚系变异男童（父母代记），见双侧掌跖点状凹陷与大脑镰早期钙化；全程坚持无辐射脑部/颌面 MRI 与超声监测（非必要 CT = 0 次），因儿童骨骼生长期严禁 Hedgehog 抑制剂防骨骺早闭。',
      geneVariantText: 'SUFU 杂合致病性变异（c.71dupG，常染色体显性遗传）；双侧掌跖点状凹陷、大脑镰早期钙化。',
      anchorDate: '2026-05-20',
      anchorLabel: '本年度儿童多学科无辐射随访节点',
      actionPlan: '【主诊医生原话照录】1) 严禁非必要 X 线/CT/放疗，外伤或牙科评估优先超声与 MRI；2) 年度无辐射脑部 MRI 排查髓母细胞瘤/脑膜瘤 + 颌面 MRI 排查早期 OKC；3) 严格防晒并口服儿童维生素 D3 800–1000 IU/日；4) 当前无活动性 BCC，儿童期禁用 Hedgehog 抑制剂。',
      dashKeys: ['vit_d_25oh', 'hb', 'ck', 'alt'],
      isDemo: true,
      followups: [
        { followupDate: '2026-05-20', eventKind: 'skin_bcc', siteOrRegion: '手掌/足底（掌跖点状凹陷）', bccState: 'new', imagingModality: '皮肤镜', ionizingRadiation: false, verbatimText: '双侧掌跖见多发 1–2 mm 点状凹陷，全身皮肤镜检查未见可疑活动性 BCC（0 处）。', org: '演示儿童医院 皮肤科' },
        { followupDate: '2026-08-22', eventKind: 'jaw_imaging', siteOrRegion: '上下颌骨恒牙萌出区', imagingModality: '无辐射颌面MRI', ionizingRadiation: false, verbatimText: '【报告原文】无辐射颌面 MRI 示恒牙胚排列尚可，上下颌骨未见明确牙源性角化囊肿（OKC）囊腔（0 mm）。', org: '演示儿童医院 放射科' },
        { followupDate: '2026-11-12', eventKind: 'neuro_mri', siteOrRegion: '颅脑（SUFU 儿童期 MRI 监测）', imagingModality: '无辐射脑部MRI', ionizingRadiation: false, verbatimText: '【报告原文】大脑镰早期钙化同前，后颅窝及脑实质未见髓母细胞瘤或脑膜瘤占位（累计非必要 CT = 0 次）。', org: '演示儿童医院 神经肿瘤随访门诊' },
        { followupDate: '2026-05-20', eventKind: 'family_screening', siteOrRegion: '母亲（38岁）', familyAssessed: '已评估', verbatimText: '检出同源 SUFU 变异，定期皮肤科与脑部 MRI 随访中。', org: '演示医院 遗传咨询' },
        { followupDate: '2026-05-20', eventKind: 'family_screening', siteOrRegion: '父亲（40岁）', familyAssessed: '已评估', verbatimText: '基因检测未检出 SUFU 致病性变异。', org: '演示医院 遗传咨询' },
        { followupDate: '2026-05-20', eventKind: 'family_screening', siteOrRegion: '弟弟（6岁）', familyAssessed: '已评估', verbatimText: '家系位点验证未检出致病性变异。', org: '演示医院 遗传咨询' },
      ],
      treatments: [
        { courseKind: 'photoprotection_vitd', title: '校园防晒 + 儿童维D3补充', regimenText: '校园/户外 UPF50+ 防晒衣+遮阳帽 + 儿童 SPF50+ 防晒霜 + 维生素 D3 800–1000 IU/日', startDate: '2025-11-15', endDate: '2026-11-28', cycleLabel: '年度管理', safetyNote: '红线 1：25(OH)D 由 21.5 升至 38.4 ng/mL 达标', statusText: '进行中', org: '演示儿童医院 儿保科' },
        { courseKind: 'derm_local_therapy', title: '年度皮肤镜全身基线筛查', regimenText: '年度皮肤科全身皮肤镜筛查 + 掌跖凹陷建档（无活动性 BCC，无需手术）', startDate: '2026-05-20', endDate: '2026-11-28', cycleLabel: '年度随访', safetyNote: '无需创伤性处置', statusText: '进行中', org: '演示儿童医院 皮肤科' },
        { courseKind: 'hh_inhibitor', title: 'Hedgehog 抑制剂（儿童期禁用）', regimenText: '未启用（11 岁骨骼发育期且无活动性 BCC，严格规避骨骺早闭风险）', startDate: '2025-11-15', endDate: '2026-11-28', cycleLabel: '红线规避', safetyNote: '红线 2：儿童骨骺未闭禁用 SMO 抑制剂', statusText: '儿童期未启用', org: '演示儿童医院 MDT' },
        { courseKind: 'okc_neuro_mri', title: 'SUFU 儿童无辐射脑部/颌面 MRI', regimenText: '年度无辐射脑部 MRI + 无辐射颌面 MRI 替代全景 X 线 + 眼科眼压基线复查', startDate: '2025-11-15', endDate: '2026-11-28', cycleLabel: '零电离辐射', safetyNote: '红线 1：随身携带禁非必要 X 线/CT 医疗警示卡', statusText: '进行中', org: '演示儿童医院 神经肿瘤/口腔科' },
      ],
      labs: [
        { metricKey: 'max_bcc_diam', date: '2025-11-15', carePhase: '儿童随访', value: 0, unit: 'mm', refLow: 0, refHigh: 0, method: '皮肤镜筛查', org: '演示儿童医院 皮肤科' },
        { metricKey: 'max_bcc_diam', date: '2026-02-18', carePhase: '儿童随访', value: 0, unit: 'mm', refLow: 0, refHigh: 0, method: '家长拍照对照', org: '家属自录' },
        { metricKey: 'max_bcc_diam', date: '2026-05-20', carePhase: '年度复查', value: 0, unit: 'mm', refLow: 0, refHigh: 0, method: '皮肤镜筛查', org: '演示儿童医院 皮肤科' },
        { metricKey: 'max_bcc_diam', date: '2026-08-22', carePhase: '儿童随访', value: 0, unit: 'mm', refLow: 0, refHigh: 0, method: '家长拍照对照', org: '家属自录' },
        { metricKey: 'max_bcc_diam', date: '2026-11-12', carePhase: '年度复查', value: 0, unit: 'mm', refLow: 0, refHigh: 0, method: '皮肤镜筛查', org: '演示儿童医院 皮肤科' },

        { metricKey: 'okc_max_diam', date: '2025-11-15', carePhase: '儿童随访', value: 0, unit: 'mm', refLow: 0, refHigh: 0, method: '无辐射颌面MRI', org: '演示儿童医院 放射科' },
        { metricKey: 'okc_max_diam', date: '2026-02-18', carePhase: '儿童随访', value: 0, unit: 'mm', refLow: 0, refHigh: 0, method: '口腔科体格检查', org: '演示儿童医院 口腔科' },
        { metricKey: 'okc_max_diam', date: '2026-05-20', carePhase: '年度复查', value: 0, unit: 'mm', refLow: 0, refHigh: 0, method: '口腔科体格检查', org: '演示儿童医院 口腔科' },
        { metricKey: 'okc_max_diam', date: '2026-08-22', carePhase: '年度MRI', value: 0, unit: 'mm', refLow: 0, refHigh: 0, method: '无辐射颌面MRI', org: '演示儿童医院 放射科' },
        { metricKey: 'okc_max_diam', date: '2026-11-12', carePhase: '儿童随访', value: 0, unit: 'mm', refLow: 0, refHigh: 0, method: '口腔科体格检查', org: '演示儿童医院 口腔科' },

        { metricKey: 'vit_d_25oh', date: '2025-11-15', carePhase: '防晒基线', value: 21.5, unit: 'ng/mL', refLow: 30, refHigh: 100, method: '化学发光法', org: '演示儿童医院 检验科' },
        { metricKey: 'vit_d_25oh', date: '2026-02-18', carePhase: '补维D3期', value: 26.8, unit: 'ng/mL', refLow: 30, refHigh: 100, method: '化学发光法', org: '演示儿童医院 检验科' },
        { metricKey: 'vit_d_25oh', date: '2026-05-20', carePhase: '达标随访', value: 31.2, unit: 'ng/mL', refLow: 30, refHigh: 100, method: '化学发光法', org: '演示儿童医院 检验科' },
        { metricKey: 'vit_d_25oh', date: '2026-08-22', carePhase: '达标随访', value: 35.6, unit: 'ng/mL', refLow: 30, refHigh: 100, method: '化学发光法', org: '演示儿童医院 检验科' },
        { metricKey: 'vit_d_25oh', date: '2026-11-12', carePhase: '稳态随访', value: 38.4, unit: 'ng/mL', refLow: 30, refHigh: 100, method: '化学发光法', org: '演示儿童医院 检验科' },

        { metricKey: 'ck', date: '2025-11-15', carePhase: '基线体检', value: 96, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '演示儿童医院 检验科' },
        { metricKey: 'ck', date: '2026-02-18', carePhase: '儿童随访', value: 104, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '演示儿童医院 检验科' },
        { metricKey: 'ck', date: '2026-05-20', carePhase: '年度体检', value: 88, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '演示儿童医院 检验科' },
        { metricKey: 'ck', date: '2026-08-22', carePhase: '儿童随访', value: 112, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '演示儿童医院 检验科' },
        { metricKey: 'ck', date: '2026-11-12', carePhase: '年度复查', value: 94, unit: 'U/L', refLow: 30, refHigh: 200, method: '速率法', org: '演示儿童医院 检验科' },

        { metricKey: 'alt', date: '2025-11-15', carePhase: '基线体检', value: 16, unit: 'U/L', refLow: 7, refHigh: 40, method: '酶法', org: '演示儿童医院 检验科' },
        { metricKey: 'alt', date: '2026-02-18', carePhase: '儿童随访', value: 18, unit: 'U/L', refLow: 7, refHigh: 40, method: '酶法', org: '演示儿童医院 检验科' },
        { metricKey: 'alt', date: '2026-05-20', carePhase: '年度体检', value: 15, unit: 'U/L', refLow: 7, refHigh: 40, method: '酶法', org: '演示儿童医院 检验科' },
        { metricKey: 'alt', date: '2026-08-22', carePhase: '儿童随访', value: 19, unit: 'U/L', refLow: 7, refHigh: 40, method: '酶法', org: '演示儿童医院 检验科' },
        { metricKey: 'alt', date: '2026-11-12', carePhase: '年度复查', value: 17, unit: 'U/L', refLow: 7, refHigh: 40, method: '酶法', org: '演示儿童医院 检验科' },

        { metricKey: 'hb', date: '2025-11-15', carePhase: '基线体检', value: 126, unit: 'g/L', refLow: 115, refHigh: 155, method: '血细胞分析', org: '演示儿童医院 检验科' },
        { metricKey: 'hb', date: '2026-02-18', carePhase: '儿童随访', value: 128, unit: 'g/L', refLow: 115, refHigh: 155, method: '血细胞分析', org: '演示儿童医院 检验科' },
        { metricKey: 'hb', date: '2026-05-20', carePhase: '年度体检', value: 130, unit: 'g/L', refLow: 115, refHigh: 155, method: '血细胞分析', org: '演示儿童医院 检验科' },
        { metricKey: 'hb', date: '2026-08-22', carePhase: '儿童随访', value: 131, unit: 'g/L', refLow: 115, refHigh: 155, method: '血细胞分析', org: '演示儿童医院 检验科' },
        { metricKey: 'hb', date: '2026-11-12', carePhase: '年度复查', value: 133, unit: 'g/L', refLow: 115, refHigh: 155, method: '血细胞分析', org: '演示儿童医院 检验科' },

        { metricKey: 'bcc_active_count', date: '2025-11-15', carePhase: '儿童随访', value: 0, unit: '处', refLow: 0, refHigh: 0, method: '皮肤镜筛查', org: '演示儿童医院 皮肤科' },
        { metricKey: 'bcc_active_count', date: '2026-02-18', carePhase: '儿童随访', value: 0, unit: '处', refLow: 0, refHigh: 0, method: '家长拍照对照', org: '家属自录' },
        { metricKey: 'bcc_active_count', date: '2026-05-20', carePhase: '年度复查', value: 0, unit: '处', refLow: 0, refHigh: 0, method: '皮肤镜筛查', org: '演示儿童医院 皮肤科' },
        { metricKey: 'bcc_active_count', date: '2026-08-22', carePhase: '儿童随访', value: 0, unit: '处', refLow: 0, refHigh: 0, method: '家长拍照对照', org: '家属自录' },
        { metricKey: 'bcc_active_count', date: '2026-11-12', carePhase: '年度复查', value: 0, unit: '处', refLow: 0, refHigh: 0, method: '皮肤镜筛查', org: '演示儿童医院 皮肤科' },

        { metricKey: 'hh_ae_ctcae', date: '2025-11-15', carePhase: '未用药', value: 0, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '演示儿童医院 皮肤科' },
        { metricKey: 'hh_ae_ctcae', date: '2026-02-18', carePhase: '未用药', value: 0, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '演示儿童医院 皮肤科' },
        { metricKey: 'hh_ae_ctcae', date: '2026-05-20', carePhase: '未用药', value: 0, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '演示儿童医院 皮肤科' },
        { metricKey: 'hh_ae_ctcae', date: '2026-08-22', carePhase: '未用药', value: 0, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '演示儿童医院 皮肤科' },
        { metricKey: 'hh_ae_ctcae', date: '2026-11-12', carePhase: '未用药', value: 0, unit: '级', refLow: 0, refHigh: 0, method: 'CTCAE v5.0', org: '演示儿童医院 皮肤科' },
      ],
      meds: [
        { name: '儿童维生素 D3 滴剂', schedule: '800–1000 IU 口服 每日 1 次', since: '2025-11-15', note: '红线 1 伴随补充：防晒下维持骨骼发育所需 25(OH)D 水平' },
      ],
      visitPrep: [
        { kind: 'redline', content: '向校医、口腔科及急诊科出示医疗警示卡：SUFU 高林综合征儿童终生严禁非必要 X 线/CT/放疗，外伤或牙科评估首选超声与 MRI。', sourceRef: '红线 1 · 儿童零辐射', selectedForExport: true, addedOn: '2026-11-12' },
        { kind: 'question', content: '孩子即将进入青春期，恒牙萌出期颌面 MRI 复查频率是否继续维持每年 1 次？', sourceRef: '颌骨 OKC 监测', selectedForExport: true, addedOn: '2026-11-12' },
      ],
      feelings: [
        { kind: 'radiation_worry', notedOn: '2026-11-05', topic: '儿童 MRI 随访焦虑', body: '每次进核磁共振室前都会提前跟孩子演练躺平呼吸，虽然不用镇静剂配合得很好，但父母还是会紧张结果。', author: '家长自述', private: true },
      ],
      reports: [
        { reportKey: 'RPT-B-01', title: '无辐射脑部 MRI 年度监测（SUFU 队列）', kind: '脑部MRI', reportedOn: '2026-11-12', sourceState: '原件已登记', keyFinding: '大脑镰早期钙化同前，未见髓母细胞瘤或脑膜瘤占位。' },
      ],
      docs: [
        { name: 'SUFU_基因检测报告_家系验证.pdf', docType: '基因检测报告', docDate: '2025-11-10', state: '已核对' },
        { name: '2026-11-12_无辐射脑部MRI报告.pdf', docType: '影像报告', docDate: '2026-11-12', state: '已核对' },
      ],
      hospitals: [
        { name: '演示儿童医学中心', dept: '神经肿瘤 / 皮肤科 / 口腔科 MDT', contact: '随访卡号 GOR-B02' },
      ],
      savedTrials: [
        { nctId: 'NCT05842109', recordId: 'ctv:NCT05842109', tierLabel: '字段都对得上', matchedCount: 3, checkedCount: 3, unknownCount: 0, statusNote: '登记状态，未核实' },
      ],
    },
  ]

  var TRIAL_STUDIES = [
    {
      nctId: 'NCT04155190',
      title: 'Phase 3 Study of Patidegib Gel 2% for Reduction of BCCs in Gorlin Syndrome',
      rawStudyType: 'INTERVENTIONAL',
      phase: 'Phase 3',
      overallStatus: 'COMPLETED',
      hasChinaSite: false,
      healthyVolunteers: false,
      snapshotDate: '2026-11-28',
      url: 'https://clinicaltrials.gov/study/NCT04155190',
      conditions: ['Basal Cell Nevus Syndrome', 'Gorlin Syndrome', 'Basal Cell Carcinoma']
    },
    {
      nctId: 'NCT01556009',
      title: 'Intermittent Vismodegib Regimens in Patients With Multiple BCCs Including Gorlin Syndrome (MIKIE)',
      rawStudyType: 'INTERVENTIONAL',
      phase: 'Phase 2',
      overallStatus: 'COMPLETED',
      hasChinaSite: true,
      healthyVolunteers: false,
      snapshotDate: '2026-11-28',
      url: 'https://clinicaltrials.gov/study/NCT01556009',
      conditions: ['Gorlin Syndrome', 'Basal Cell Carcinoma']
    },
    {
      nctId: 'NCT05842109',
      title: 'Multicenter Natural History & Genotype-Phenotype Registry of PTCH1 and SUFU NBCCS',
      rawStudyType: 'OBSERVATIONAL',
      phase: 'N/A',
      overallStatus: 'RECRUITING',
      hasChinaSite: false,
      healthyVolunteers: false,
      snapshotDate: '2026-11-28',
      url: 'https://clinicaltrials.gov/study/NCT05842109',
      conditions: ['Gorlin Syndrome', 'NBCCS', 'PTCH1', 'SUFU']
    },
    {
      nctId: 'NCT06421901',
      title: 'Phase 1 Pharmacokinetics Study of Oral Hedgehog Pathway Inhibitor in Healthy Volunteers',
      rawStudyType: 'INTERVENTIONAL',
      phase: 'Phase 1',
      overallStatus: 'RECRUITING',
      hasChinaSite: false,
      healthyVolunteers: true,
      acceptsHealthyVolunteersOnly: true,
      snapshotDate: '2026-11-28',
      url: 'https://clinicaltrials.gov/study/NCT06421901',
      conditions: ['Healthy Volunteers']
    }
  ]

  global.DEMO_DATA = {
    TODAY: TODAY,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    TRIAL_STUDIES: TRIAL_STUDIES,
    profiles: profiles,
  }
})(typeof window !== 'undefined' ? window : globalThis)
