/* GorlinPal · 高林综合征（痣样基底细胞癌综合征）患者与家属工作台 · 原型 v0.1
 * 演示数据（window.DEMO_DATA）—— 两套虚构档案 A / B。
 * ------------------------------------------------------------------
 * 【虚构声明】本文件里所有人名、日期、数值、照片占位、报告原文摘录全部为虚构演示数据，
 * 不含任何真实病历；界面页脚常驻同一句声明。
 *
 * 数据分层（docs/14-HTML-AND-DATA-CONTRACT.md）：
 *   ① 事实层 = 每条记录带 id / date / source，只抄写不判断；
 *   ② 读模型 = metrics 的 series 由事实层派生，界面只读派生值，不回写。
 * 本文件里**没有任何** severity / riskLevel / diagnosis / judgment 字段：
 * 本病种最容易踩的线是"给皮损判良恶性"和"给整体打一个负荷分"，数据结构层面就不给位置。
 *
 * 三处硬约束（docs/DIFF-MATRIX.md D1–D4）：
 *   D1 同一部位前后照片并置 + 只记录拍摄日期与你自己的原话描述，不判断皮损性质与处置；
 *   D2 颌骨囊肿的「影像发现 / 处置方式 / 复发记录」三条轨道分开存，不合成一条时间线；
 *   D3 家族成员只记「是否已评估」，不存任何遗传概率；
 *   D4 BCC 只按「新发 / 已处理 / 待处理」三态分开计数，不合成"负荷评分"。
 * ------------------------------------------------------------------
 */
window.DEMO_DATA = {
  meta: {
    brand: '小痣宝 GorlinPal',  // leftover-allow：任务书指定的品牌占位名，本仓病种为高林综合征，非底本残留
    brandNote: '品牌占位名',
    version: '0.1.0',
    updated: '2026-11-25',
    disease: '高林综合征',
    diseaseEn: 'Gorlin syndrome（nevoid basal cell carcinoma syndrome, NBCCS；OMIM #109400）',
    disclaimer: '本原型全部档案、日期、数值、照片占位与报告原文摘录均为虚构演示数据，不含任何真实病历。',
    storageNote: '记录只存本机；原型不联网、不上传。'
  },

  /* 指标目录：指标卡与一图秀共用这一份（docs/24-METRIC-TREND-TAB-DESIGN.md「同一目录供两页共用」） */
  metricGroups: [
    { id: 'skin', label: '皮肤（BCC 三态分开记）', metrics: ['bcc_new', 'bcc_treated', 'bcc_pending', 'skin_sites'] },
    { id: 'jaw', label: '颌骨与牙科（三条轨道）', metrics: ['okc_lesions', 'dental_proc', 'okc_recur'] },
    { id: 'imaging', label: '影像与随访节点', metrics: ['imaging_done'] },
    { id: 'family', label: '家族筛查', metrics: ['fam_assessed'] }
  ],

  metrics: [
    { code: 'bcc_new', group: 'skin', label: '本次自查新记录处数', short: '新发', unit: '处', cat: 'count', changeMode: 'abs',
      def: '这一次自查里你自己新记下来的皮损处数。本台不判断它是什么，也不判断要不要处理。', source: '皮肤自查记录（虚构）' },
    { code: 'bcc_treated', group: 'skin', label: '本次记录为「已处理」处数', short: '已处理', unit: '处', cat: 'count', changeMode: 'abs',
      def: '按处置记录的日期归类：这一次记录到"已经做过处置"的处数。处置方式照抄处置单原话。', source: '处置记录（虚构）' },
    { code: 'bcc_pending', group: 'skin', label: '当前「待处理」处数', short: '待处理', unit: '处', cat: 'count', changeMode: 'abs',
      def: '你自己标记为"还没处理"的处数。它不是"该切"的判断，只是你记的待办状态。', source: '皮肤自查记录（虚构）' },
    { code: 'skin_sites', group: 'skin', label: '已建档部位数', short: '部位', unit: '个', cat: 'count', changeMode: 'abs',
      def: '你为它单独建了照片档案的身体部位个数。', source: '照片档案（虚构）' },
    { code: 'okc_lesions', group: 'jaw', label: '影像报告记录的颌骨病变处数', short: '影像所见', unit: '处', cat: 'count', changeMode: 'abs',
      def: '这是把影像报告原文里的处数抄下来，不是本台的读数。', source: '颌面影像报告摘录（虚构）' },
    { code: 'dental_proc', group: 'jaw', label: '牙科/颌面处置次数', short: '处置', unit: '次', cat: 'count', changeMode: 'abs',
      def: '有处置记录的次数。术式名称照抄处置记录原话。', source: '处置记录（虚构）' },
    { code: 'okc_recur', group: 'jaw', label: '影像报告写到的复发/新增处数', short: '复发记录', unit: '处', cat: 'count', changeMode: 'abs',
      def: '影像报告里写到"再次出现/较前新增"的处数，只抄原文，不做判断。', source: '颌面影像报告摘录（虚构）' },
    { code: 'imaging_done', group: 'imaging', label: '这一轮完成的随访项数', short: '随访项', unit: '项', cat: 'count', changeMode: 'abs',
      def: '这一轮随访里，记录到"已经做了"的检查项数（含皮肤科、牙科、心脏、眼科等）。', source: '随访节点记录（虚构）' },
    { code: 'fam_assessed', group: 'family', label: '已评估的一级亲属数', short: '已评估', unit: '人', cat: 'count', changeMode: 'abs',
      def: '只统计"是否已评估"这一列填了已评估的人数；不计算任何遗传概率。', source: '家族筛查矩阵（虚构）' }
  ],

  profiles: {
    /* ================= 档案 A · 青少年刚确诊，记录少 ================= */
    A: {
      id: 'A',
      label: '档案 A · 刚确诊（记录少）',
      name: '小舟（化名）',
      ageText: '14 岁',
      diagnosedAt: '2026-08-20',
      diagnosedWhere: '演示医院 口腔颌面外科 + 皮肤科（虚构）',
      geneRaw: 'PTCH1（报告原文摘录；报告编号已隐去）',
      stage: '刚建立档案 · 正在补第一次基线检查',
      nextEvent: { date: '2026-12-05', what: '皮肤科全身检查（6 个月节点）', place: '演示医院 皮肤科' },

      skin: {
        sites: [
          { id: 'nasal-right', label: '鼻翼右侧', region: '面部',
            photos: [
              { date: '2026-09-02', tone: 1, note: '这一小块和刚发现时差不多，摸起来有点凸。', source: '手机自拍（虚构）' },
              { date: '2026-11-08', tone: 2, note: '比 9 月看着大了一点，我用尺子比了一下大概 4 毫米。', source: '手机自拍（虚构）' }
            ] },
          { id: 'forehead', label: '额部发际线内', region: '面部',
            photos: [ { date: '2026-09-02', tone: 3, note: '原来没注意，梳头时摸到一个小点。', source: '手机自拍（虚构）' } ] },
          { id: 'forearm-left', label: '左前臂外侧', region: '四肢',
            photos: [ { date: '2026-10-15', tone: 1, note: '晒过太阳之后有点红，不确定是不是新长的。', source: '手机自拍（虚构）' } ] }
        ],
        records: [
          { id: 'A-s1', date: '2026-09-02', siteId: 'nasal-right', state: 'new', sizeText: '约 3 毫米（自述）',
            note: '和刚发现时差不多，摸起来有点凸。', source: '皮肤自查记录（虚构）' },
          { id: 'A-s2', date: '2026-09-02', siteId: 'forehead', state: 'new', sizeText: '很小，未量（自述）',
            note: '梳头时摸到一个小点。', source: '皮肤自查记录（虚构）' },
          { id: 'A-s3', date: '2026-10-15', siteId: 'forearm-left', state: 'pending', sizeText: '约 2 毫米（自述）',
            note: '晒过太阳之后有点红，不确定是不是新长的。', source: '皮肤自查记录（虚构）' },
          { id: 'A-s4', date: '2026-11-08', siteId: 'nasal-right', state: 'new', sizeText: '约 4 毫米（自述）',
            note: '比 9 月看着大了一点。', source: '皮肤自查记录（虚构）' }
        ]
      },

      jaw: {
        imaging: [
          { id: 'A-j1', date: '2026-08-22', modality: '口腔全景片',
            findingRaw: '（演示原文）右下颌骨见边界清楚的透射影，约 18 mm，邻近牙根轻度移位。',
            place: '演示医院 口腔颌面外科', source: '影像报告摘录（虚构）' }
        ],
        procedures: [
          { id: 'A-j2', date: '2026-09-18', kind: '开窗减压（照抄处置单原文）',
            place: '演示医院 口腔颌面外科', noteRaw: '（演示原文）本次行开窗减压，术后 3 个月复查影像。',
            source: '处置记录（虚构）' }
        ],
        recurrences: []
      },

      imaging: [
        { id: 'skin-exam', label: '皮肤科全身检查', lastDate: '2026-11-08', nextDue: '2027-05-08',
          interval: '10 岁前每年 1 次；首次记录到 BCC 后按医生安排加密（指南原文口径）',
          place: '演示医院 皮肤科', findingRaw: '（演示原文）面部见数处色素性小斑丘疹，建议照片随访。',
          status: 'done' },
        { id: 'dental', label: '牙科检查 + 口腔全景片 / 颌面 MRI', lastDate: '2026-08-22', nextDue: '2027-08-22',
          interval: '从 8 岁起；无异常每 2 年 1 次，发现病变后每年 1 次（指南原文口径）',
          place: '演示医院 口腔颌面外科', findingRaw: '（演示原文）右下颌骨透射影，见「颌骨与牙科」轨道。',
          status: 'done' },
        { id: 'echo', label: '心脏超声（基线）', lastDate: '2026-08-25', nextDue: '',
          interval: '诊断时做基线；有指征时复查（指南原文口径）',
          place: '演示医院 超声科', findingRaw: '（演示原文）心脏结构未见明显异常。',
          status: 'done' },
        { id: 'eye', label: '眼科检查（含眼压）', lastDate: '', nextDue: '',
          interval: '从 8 岁起做基线，有指征时复查（指南原文口径）',
          place: '', findingRaw: '', status: 'todo' },
        { id: 'brain-mri', label: '头颅 MRI（髓母细胞瘤筛查）', lastDate: '', nextDue: '',
          interval: '未安排：是否做、多久做一次由神经科/主诊医生按基因型与体征决定',
          place: '', findingRaw: '', status: 'todo' },
        { id: 'spine', label: '脊柱 / 肋骨影像', lastDate: '', nextDue: '',
          interval: '按骨科安排；本台只记录做没做',
          place: '', findingRaw: '', status: 'todo' }
      ],

      family: [
        { id: 'A-f1', relation: '父亲', assessed: '未评估', date: '', place: '', noteRaw: '尚未安排（演示）。' },
        { id: 'A-f2', relation: '母亲', assessed: '未评估', date: '', place: '', noteRaw: '尚未安排（演示）。' },
        { id: 'A-f3', relation: '妹妹（12 岁）', assessed: '未评估', date: '', place: '', noteRaw: '医生说等她再大一点再谈（演示原话）。' }
      ],

      visitPrep: {
        bring: ['既往病理报告（演示）', '颌面影像报告与原始光盘', '最近 3 次的皮损照片（手机相册按部位分好）'],
        questions: ['我这次新记的那处，什么时候需要再来看看？', '牙科那颗囊肿（演示）下次什么时候复查？'],
        lastVisit: { date: '2026-09-18', summaryRaw: '（演示原文）本次行颌骨病变开窗减压，术后 3 个月复查影像。' }
      },

      metrics: {
        bcc_new: [
          { date: '2026-09-02', value: 2, source: '皮肤自查记录（虚构）' },
          { date: '2026-10-15', value: 1, source: '皮肤自查记录（虚构）' },
          { date: '2026-11-08', value: 1, source: '皮肤自查记录（虚构）' }
        ],
        bcc_treated: [{ date: '2026-11-08', value: 0, source: '处置记录（虚构）' }],
        bcc_pending: [
          { date: '2026-09-02', value: 2, source: '皮肤自查记录（虚构）' },
          { date: '2026-10-15', value: 3, source: '皮肤自查记录（虚构）' },
          { date: '2026-11-08', value: 4, source: '皮肤自查记录（虚构）' }
        ],
        skin_sites: [
          { date: '2026-09-02', value: 2, source: '照片档案（虚构）' },
          { date: '2026-10-15', value: 3, source: '照片档案（虚构）' }
        ],
        okc_lesions: [{ date: '2026-08-22', value: 1, source: '颌面影像报告摘录（虚构）' }],
        dental_proc: [{ date: '2026-09-18', value: 1, source: '处置记录（虚构）' }],
        okc_recur: [{ date: '2026-08-22', value: 0, source: '颌面影像报告摘录（虚构）' }],
        imaging_done: [
          { date: '2026-08-25', value: 2, source: '随访节点记录（虚构）' },
          { date: '2026-11-08', value: 3, source: '随访节点记录（虚构）' }
        ],
        fam_assessed: [{ date: '2026-11-08', value: 0, source: '家族筛查矩阵（虚构）' }]
      }
    },

    /* ================= 档案 B · 成年长期随访，记录多 ================= */
    B: {
      id: 'B',
      label: '档案 B · 长期随访（记录多）',
      name: '阿岚（化名）',
      ageText: '38 岁',
      diagnosedAt: '2011-05-16',
      diagnosedWhere: '演示医院 皮肤科 + 口腔颌面外科（虚构）',
      geneRaw: 'PTCH1（报告原文摘录；报告编号已隐去）',
      stage: '长期随访 · 皮肤每 6 个月、牙科每年',
      nextEvent: { date: '2027-01-14', what: '皮肤科全身检查 + 皮损照片补拍', place: '演示医院 皮肤科' },

      skin: {
        sites: [
          { id: 'nasal-dorsum', label: '鼻背', region: '面部',
            photos: [
              { date: '2019-04-12', tone: 2, note: '鼻背上那个小疙瘩，摸起来比去年硬一点。', source: '手机自拍（虚构）' },
              { date: '2022-07-14', tone: 3, note: '原来那一块旁边又多了一个小的。', source: '手机自拍（虚构）' },
              { date: '2026-09-10', tone: 1, note: '现在这块摸起来平的，颜色比周围浅一点。', source: '手机自拍（虚构）' }
            ] },
          { id: 'cheek-right', label: '右颧部', region: '面部',
            photos: [
              { date: '2020-06-18', tone: 1, note: '戴口罩磨到的地方长了一个，红红的。', source: '手机自拍（虚构）' },
              { date: '2024-08-22', tone: 3, note: '同一位置又起来一个，比上次大。', source: '手机自拍（虚构）' }
            ] },
          { id: 'ear-back-left', label: '左耳后', region: '头颈',
            photos: [
              { date: '2021-05-20', tone: 2, note: '洗澡时摸到的，自己看不见，让家里人帮拍的。', source: '家属代拍（虚构）' },
              { date: '2025-03-18', tone: 1, note: '做完处置以后留了一道浅印子。', source: '手机自拍（虚构）' }
            ] },
          { id: 'back-upper', label: '上背部', region: '躯干',
            photos: [
              { date: '2019-06-05', tone: 3, note: '背上一片，数不清，先拍个整体。', source: '家属代拍（虚构）' },
              { date: '2023-04-06', tone: 2, note: '和上次比，右边肩胛骨附近多了一个。', source: '家属代拍（虚构）' }
            ] },
          { id: 'leg-right', label: '右小腿前侧', region: '四肢',
            photos: [ { date: '2022-09-08', tone: 1, note: '夏天穿短裤晒到的位置，有一个小点。', source: '手机自拍（虚构）' } ] },
          { id: 'forehead', label: '额部', region: '面部',
            photos: [ { date: '2026-11-05', tone: 3, note: '这次新拍的，之前没单独建过这个部位。', source: '手机自拍（虚构）' } ] }
        ],
        records: [
          { id: 'B-s1', date: '2019-04-12', siteId: 'nasal-dorsum', state: 'new', sizeText: '约 5 毫米（自述）', note: '摸起来比去年硬一点。', source: '皮肤自查记录（虚构）' },
          { id: 'B-s2', date: '2019-06-05', siteId: 'back-upper', state: 'new', sizeText: '一片，未逐个数（自述）', note: '背上一片，数不清。', source: '皮肤自查记录（虚构）' },
          { id: 'B-s3', date: '2019-06-05', siteId: 'nasal-dorsum', state: 'treated', sizeText: '约 5 毫米（自述）', note: '照抄处置单：已做切除（演示）。', source: '处置记录（虚构）' },
          { id: 'B-s4', date: '2020-06-18', siteId: 'cheek-right', state: 'new', sizeText: '约 3 毫米（自述）', note: '戴口罩磨到的地方长了一个。', source: '皮肤自查记录（虚构）' },
          { id: 'B-s5', date: '2022-07-14', siteId: 'nasal-dorsum', state: 'new', sizeText: '约 4 毫米（自述）', note: '原来那一块旁边又多了一个小的。', source: '皮肤自查记录（虚构）' },
          { id: 'B-s6', date: '2022-07-14', siteId: 'back-upper', state: 'pending', sizeText: '多处，未逐个量（自述）', note: '背上这一片比三年前多了几个。', source: '皮肤自查记录（虚构）' },
          { id: 'B-s7', date: '2022-09-08', siteId: 'leg-right', state: 'new', sizeText: '约 2 毫米（自述）', note: '晒到的位置有一个小点。', source: '皮肤自查记录（虚构）' },
          { id: 'B-s8', date: '2022-09-08', siteId: 'back-upper', state: 'treated', sizeText: '多处（自述）', note: '照抄处置单：已做刮除 + 电干燥（演示）。', source: '处置记录（虚构）' },
          { id: 'B-s9', date: '2023-04-06', siteId: 'back-upper', state: 'new', sizeText: '约 3 毫米（自述）', note: '右边肩胛骨附近多了一个。', source: '皮肤自查记录（虚构）' },
          { id: 'B-s10', date: '2023-06-15', siteId: 'back-upper', state: 'treated', sizeText: '约 3 毫米（自述）', note: '照抄处置单：已做切除（演示）。', source: '处置记录（虚构）' },
          { id: 'B-s11', date: '2024-08-22', siteId: 'cheek-right', state: 'new', sizeText: '约 6 毫米（自述）', note: '同一位置又起来一个，比上次大。', source: '皮肤自查记录（虚构）' },
          { id: 'B-s12', date: '2024-10-10', siteId: 'cheek-right', state: 'treated', sizeText: '约 6 毫米（自述）', note: '照抄处置单：已做显微描记式切除（演示）。', source: '处置记录（虚构）' },
          { id: 'B-s13', date: '2025-03-18', siteId: 'ear-back-left', state: 'new', sizeText: '约 4 毫米（自述）', note: '洗澡时摸到的。', source: '皮肤自查记录（虚构）' },
          { id: 'B-s14', date: '2025-05-22', siteId: 'ear-back-left', state: 'treated', sizeText: '约 4 毫米（自述）', note: '照抄处置单：已做切除（演示）。', source: '处置记录（虚构）' },
          { id: 'B-s15', date: '2026-09-10', siteId: 'nasal-dorsum', state: 'new', sizeText: '约 2 毫米（自述）', note: '在原来那道印子旁边。', source: '皮肤自查记录（虚构）' },
          { id: 'B-s16', date: '2026-09-10', siteId: 'forehead', state: 'new', sizeText: '约 3 毫米（自述）', note: '这次新拍的部位，之前没单独记过。', source: '皮肤自查记录（虚构）' },
          { id: 'B-s17', date: '2026-11-05', siteId: 'nasal-dorsum', state: 'treated', sizeText: '约 2 毫米（自述）', note: '照抄处置单：已做刮除 + 电干燥（演示）。', source: '处置记录（虚构）' }
        ]
      },

      jaw: {
        imaging: [
          { id: 'B-j1', date: '2019-03-08', modality: '口腔全景片',
            findingRaw: '（演示原文）左下颌骨见两处透射影，最大约 22 mm。', place: '演示医院 口腔颌面外科', source: '影像报告摘录（虚构）' },
          { id: 'B-j2', date: '2021-03-11', modality: '颌面 MRI',
            findingRaw: '（演示原文）左下颌骨术区旁见新发囊性信号，约 9 mm。', place: '演示医院 影像科', source: '影像报告摘录（虚构）' },
          { id: 'B-j3', date: '2023-02-16', modality: '口腔全景片',
            findingRaw: '（演示原文）下颌骨术区骨质改建，未见明确新发病变。', place: '演示医院 口腔颌面外科', source: '影像报告摘录（虚构）' },
          { id: 'B-j4', date: '2025-02-20', modality: '颌面 MRI',
            findingRaw: '（演示原文）右下颌骨见新发囊性病变两处，最大约 11 mm。', place: '演示医院 影像科', source: '影像报告摘录（虚构）' }
        ],
        procedures: [
          { id: 'B-j5', date: '2019-05-10', kind: '摘除 + 刮治（照抄处置单原文）', place: '演示医院 口腔颌面外科',
            noteRaw: '（演示原文）左下颌骨两处病变摘除并刮治，术后每年影像复查。', source: '处置记录（虚构）' },
          { id: 'B-j6', date: '2021-04-22', kind: '开窗减压（照抄处置单原文）', place: '演示医院 口腔颌面外科',
            noteRaw: '（演示原文）左下颌骨新发病变行开窗减压，6 个月后复查。', source: '处置记录（虚构）' },
          { id: 'B-j7', date: '2025-04-17', kind: '摘除（照抄处置单原文）', place: '演示医院 口腔颌面外科',
            noteRaw: '（演示原文）右下颌骨两处病变摘除，术后病理见「口腔颌面外科病理报告（演示）」。', source: '处置记录（虚构）' }
        ],
        recurrences: [
          { id: 'B-j8', date: '2021-03-11', imagingId: 'B-j2', noteRaw: '（演示原文）术区旁新发囊性信号，约 9 mm。', source: '影像报告摘录（虚构）' },
          { id: 'B-j9', date: '2025-02-20', imagingId: 'B-j4', noteRaw: '（演示原文）右下颌骨新发两处，最大约 11 mm。', source: '影像报告摘录（虚构）' }
        ]
      },

      imaging: [
        { id: 'skin-exam', label: '皮肤科全身检查', lastDate: '2026-11-05', nextDue: '2027-05-05',
          interval: '每 6 个月（首次记录到 BCC 后按医生安排加密）',
          place: '演示医院 皮肤科', findingRaw: '（演示原文）面部、背部见多处处置后改变，建议继续照片随访。', status: 'done' },
        { id: 'dental', label: '牙科检查 + 口腔全景片 / 颌面 MRI', lastDate: '2025-02-20', nextDue: '2027-02-20',
          interval: '发现病变后每年 1 次（指南原文口径）',
          place: '演示医院 口腔颌面外科', findingRaw: '（演示原文）右下颌骨新发两处，见「颌骨与牙科」轨道。', status: 'done' },
        { id: 'echo', label: '心脏超声（基线）', lastDate: '2019-07-18', nextDue: '',
          interval: '诊断时做基线；有指征时复查', place: '演示医院 超声科',
          findingRaw: '（演示原文）心脏结构未见明显异常。', status: 'done' },
        { id: 'eye', label: '眼科检查（含眼压）', lastDate: '2026-08-20', nextDue: '2027-08-20',
          interval: '有指征时复查；本次按主诊医生安排在年度随访里做', place: '演示医院 眼科',
          findingRaw: '（演示原文）双眼眼压正常范围，眼底未见明显异常。', status: 'done' },
        { id: 'brain-mri', label: '头颅 MRI（髓母细胞瘤筛查）', lastDate: '2019-07-18', nextDue: '',
          interval: '未继续安排：是否做由神经科/主诊医生按基因型与体征决定', place: '演示医院 影像科',
          findingRaw: '（演示原文）未见异常。', status: 'done' },
        { id: 'spine', label: '脊柱 / 肋骨影像', lastDate: '2022-08-04', nextDue: '',
          interval: '按骨科安排；本台只记录做没做', place: '演示医院 骨科',
          findingRaw: '（演示原文）胸椎轻度侧弯，建议随访观察。', status: 'done' }
      ],

      family: [
        { id: 'B-f1', relation: '母亲', assessed: '已评估', date: '2012-03-14', place: '演示医院 遗传咨询门诊',
          noteRaw: '（演示原文）临床评估后按遗传咨询方案安排（演示）。' },
        { id: 'B-f2', relation: '弟弟', assessed: '已评估', date: '2018-09-20', place: '演示医院 皮肤科',
          noteRaw: '（演示原文）皮肤科查体 + 颌面影像，未见明确病变（演示）。' },
        { id: 'B-f3', relation: '女儿（9 岁）', assessed: '未评估', date: '', place: '',
          noteRaw: '医生说按她的年龄与体征再看时机（演示原话）。' },
        { id: 'B-f4', relation: '父亲', assessed: '不清楚', date: '', place: '',
          noteRaw: '家里没人说得清当年查没查过（演示）。' },
        { id: 'B-f5', relation: '表姐', assessed: '不清楚', date: '', place: '',
          noteRaw: '旁系亲属，本台只记一笔，不判断（演示）。' }
      ],

      visitPrep: {
        bring: ['近 5 年的皮损处置记录（按日期）', '最近一次颌面 MRI 报告与光盘', '家族成员评估记录（谁哪年做过什么检查）',
          '这次想问的问题（见右列）'],
        questions: ['我背上这一片，哪些是你希望我继续拍照片跟的？',
          '牙科上次处置的地方，下次影像是明年 2 月还是更早？',
          '我女儿现在 9 岁，什么时候该带她去评估？'],
        lastVisit: { date: '2026-08-20', summaryRaw: '（演示原文）年度随访：皮肤、眼科完成；颌面影像按 2027-02 安排；家属评估记录已更新。' }
      },

      metrics: {
        bcc_new: [
          { date: '2019-04-12', value: 3, source: '皮肤自查记录（虚构）' },
          { date: '2020-06-18', value: 2, source: '皮肤自查记录（虚构）' },
          { date: '2021-05-20', value: 1, source: '皮肤自查记录（虚构）' },
          { date: '2022-07-14', value: 4, source: '皮肤自查记录（虚构）' },
          { date: '2023-04-06', value: 2, source: '皮肤自查记录（虚构）' },
          { date: '2024-08-22', value: 3, source: '皮肤自查记录（虚构）' },
          { date: '2025-03-18', value: 1, source: '皮肤自查记录（虚构）' },
          { date: '2026-09-10', value: 2, source: '皮肤自查记录（虚构）' }
        ],
        bcc_treated: [
          { date: '2019-06-05', value: 3, source: '处置记录（虚构）' },
          { date: '2020-08-13', value: 2, source: '处置记录（虚构）' },
          { date: '2021-07-01', value: 1, source: '处置记录（虚构）' },
          { date: '2022-09-08', value: 4, source: '处置记录（虚构）' },
          { date: '2023-06-15', value: 2, source: '处置记录（虚构）' },
          { date: '2024-10-10', value: 3, source: '处置记录（虚构）' },
          { date: '2025-05-22', value: 1, source: '处置记录（虚构）' },
          { date: '2026-11-05', value: 1, source: '处置记录（虚构）' }
        ],
        bcc_pending: [
          { date: '2019-04-12', value: 3, source: '皮肤自查记录（虚构）' },
          { date: '2019-06-05', value: 0, source: '皮肤自查记录（虚构）' },
          { date: '2020-06-18', value: 2, source: '皮肤自查记录（虚构）' },
          { date: '2020-08-13', value: 0, source: '皮肤自查记录（虚构）' },
          { date: '2021-05-20', value: 1, source: '皮肤自查记录（虚构）' },
          { date: '2021-07-01', value: 0, source: '皮肤自查记录（虚构）' },
          { date: '2022-07-14', value: 4, source: '皮肤自查记录（虚构）' },
          { date: '2022-09-08', value: 0, source: '皮肤自查记录（虚构）' },
          { date: '2023-04-06', value: 2, source: '皮肤自查记录（虚构）' },
          { date: '2023-06-15', value: 0, source: '皮肤自查记录（虚构）' },
          { date: '2024-08-22', value: 3, source: '皮肤自查记录（虚构）' },
          { date: '2024-10-10', value: 0, source: '皮肤自查记录（虚构）' },
          { date: '2025-03-18', value: 1, source: '皮肤自查记录（虚构）' },
          { date: '2025-05-22', value: 0, source: '皮肤自查记录（虚构）' },
          { date: '2026-09-10', value: 2, source: '皮肤自查记录（虚构）' },
          { date: '2026-11-05', value: 1, source: '皮肤自查记录（虚构）' }
        ],
        skin_sites: [
          { date: '2019-04-12', value: 2, source: '照片档案（虚构）' },
          { date: '2020-06-18', value: 3, source: '照片档案（虚构）' },
          { date: '2022-07-14', value: 4, source: '照片档案（虚构）' },
          { date: '2024-08-22', value: 5, source: '照片档案（虚构）' },
          { date: '2026-09-10', value: 6, source: '照片档案（虚构）' }
        ],
        okc_lesions: [
          { date: '2019-03-08', value: 2, source: '颌面影像报告摘录（虚构）' },
          { date: '2021-03-11', value: 1, source: '颌面影像报告摘录（虚构）' },
          { date: '2023-02-16', value: 0, source: '颌面影像报告摘录（虚构）' },
          { date: '2025-02-20', value: 2, source: '颌面影像报告摘录（虚构）' }
        ],
        dental_proc: [
          { date: '2019-05-10', value: 1, source: '处置记录（虚构）' },
          { date: '2021-04-22', value: 1, source: '处置记录（虚构）' },
          { date: '2023-03-30', value: 1, source: '处置记录（虚构）' },
          { date: '2025-04-17', value: 1, source: '处置记录（虚构）' }
        ],
        okc_recur: [
          { date: '2019-03-08', value: 0, source: '颌面影像报告摘录（虚构）' },
          { date: '2021-03-11', value: 1, source: '颌面影像报告摘录（虚构）' },
          { date: '2023-02-16', value: 0, source: '颌面影像报告摘录（虚构）' },
          { date: '2025-02-20', value: 2, source: '颌面影像报告摘录（虚构）' }
        ],
        imaging_done: [
          { date: '2019-07-18', value: 3, source: '随访节点记录（虚构）' },
          { date: '2020-07-09', value: 4, source: '随访节点记录（虚构）' },
          { date: '2021-08-12', value: 5, source: '随访节点记录（虚构）' },
          { date: '2022-08-04', value: 5, source: '随访节点记录（虚构）' },
          { date: '2023-07-27', value: 6, source: '随访节点记录（虚构）' },
          { date: '2024-08-15', value: 5, source: '随访节点记录（虚构）' },
          { date: '2025-08-07', value: 6, source: '随访节点记录（虚构）' },
          { date: '2026-08-20', value: 6, source: '随访节点记录（虚构）' }
        ],
        fam_assessed: [
          { date: '2015-05-14', value: 1, source: '家族筛查矩阵（虚构）' },
          { date: '2018-09-20', value: 2, source: '家族筛查矩阵（虚构）' },
          { date: '2022-06-16', value: 3, source: '家族筛查矩阵（虚构）' }
        ]
      }
    }
  }
};
