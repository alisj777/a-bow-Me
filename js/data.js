/* ==========================================================================
 *  网站内容全部在这个文件里 —— 改文案 / 作品 / 链接只需要改这里。
 *  All site content lives here. Every text field is { zh: '…', en: '…' }.
 *
 *  标记 TODO 的地方是占位文案，等你定稿后替换即可。
 * ========================================================================== */
/* 中英文两套截图，随语言切换：img('名字') → zh/名字.jpg + en/名字.jpg（目前用于 JobMe） */
const img = (n, dir = 'jobme') => ({ zh: `assets/projects/${dir}/zh/${n}.jpg`, en: `assets/projects/${dir}/en/${n}.jpg` });

window.SITE = {
  profile: {
    name: 'ALIS LI 李若槿',
    logo: 'ALIS.LI',
    role: { zh: 'AI Builder · 产品 × 工程', en: 'AI Builder · Product × Engineering' },
    // TODO: 文案待定
    tagline: {
      zh: ' AI 有效赋能，做高效、有审美、解决问题的产品。',
      en: 'Efficiently build creative, useful products with AI.',
    },
    status: { zh: '正在寻找实习/秋招', en: 'Open to internships/graduate program' },
    email: '13820682602@163.com', // TODO
    resume: 'assets/resume.pdf', // 把简历 PDF 放到 assets/resume.pdf
    socials: [
      { label: 'GITHUB', url: 'https://github.com/alisj777' }, // TODO: 填链接；留空则不显示

    ],
    stats: [
      { value: '04', label: { zh: '代表作品', en: 'PROJECTS' } },
      { value: 'AI', label: { zh: 'RAG · AGENT', en: 'RAG · AGENT' } },
      { value: '3D', label: { zh: '游戏开发', en: 'GAME DEV' } },
    ],
  },

  /* 开场动画：小鸡跟着进度条走，下方依次出现这些关键词（TODO: 文案待定） */
  intro: {
    keywords: [
      { zh: 'RAG + 多智能体', en: 'RAG + MULTI-AGENT' },
      { zh: 'AI 工作流', en: 'AI WORKFLOW' },
      { zh: 'toB + toC ', en: 'toB + toC PRODUCT' },
      { zh: '3D GAME DEV', en: '3D GAME DEV' },
      { zh: 'AI BUILDER', en: 'AI BUILDER' },
    ],
  },

  /* 向导 RJ —— 机器小鸡 */
  guide: {
    name: 'RJ',
    role: { zh: '机器小鸡 · 向导', en: 'ROBO-CHICK · GUIDE' },
    lines: [
      {
        zh: '叽——！我是 RJ，一只机器小鸡，也是这里的向导。',
        en: "Beep-chirp! I'm RJ, a robo-chick and your guide around here.",
      },
      {
        zh: 'Alice 是一名 AI Builder：做 RAG、多智能体和 AI 工作流，也做2D、 3D 小游戏。',
        en: 'Alice is an AI builder — RAG, multi-agent systems, AI workflows, and 3D games too.',
      },
      {
        zh: '下面的作品看板里，点开任意卡片就能看到视频、PDF 和截图。想先去哪？',
        en: 'Open any card on the quest board for videos, PDFs and screenshots. Where to first?',
      },
    ],
    choices: [
      { id: 'works', label: { zh: '看看作品', en: 'View works' } },
      { id: 'about', label: { zh: '关于 Alice', en: 'About Alice' } },
      { id: 'skip', label: { zh: '我自己逛逛', en: "I'll explore" } },
    ],
    skipLine: {
      zh: '好的！需要我的时候，点右下角的我就行。叽！',
      en: "Got it! Tap me in the bottom-right corner whenever you need me. Chirp!",
    },
    dockHome: {
      zh: '点开任意作品卡片，看看视频、PDF 和截图吧！',
      en: 'Open any project card for videos, PDFs and screenshots!',
    },
    dockDetail: {
      zh: '往下滑能看到功能亮点和演示资料，左上角可以返回看板。',
      en: 'Scroll down for features and demo media. BACK returns to the board.',
    },
    cardHint: { zh: '「{title}」—— 点击进入 >>', en: '“{title}” — click to enter >>' },
  },

  categories: [
    { id: 'all', label: { zh: '全部', en: 'ALL' } },
    { id: 'ai', label: { zh: 'AI 应用', en: 'AI APPS' } },
    { id: 'game', label: { zh: '游戏', en: 'GAMES' } },
  ],

  /* ------------------------------------------------------------------------
   * 作品
   * cover:  封面图路径，如 'assets/projects/rag-agent/cover.png'；留空则显示像素占位图
   * scene:  占位图样式：graph | city | sea | dusk | blocks
   * media:  附件。type = video | pdf | image | link
   *   video: url 支持 YouTube / Bilibili 链接，或 .mp4 文件路径
   *   pdf:   url 为 PDF 路径或链接
   *   image: src 为图片路径
   *   link:  url 为任意外部链接
   *   url / src 留空 = 显示「即将上传」
   * ---------------------------------------------------------------------- */
  projects: [
    {
      id: 'rag-agent',
      featured: true,
      cat: 'ai',
      no: '01',
      year: '2025 / 2026',
      cover: 'assets/projects/rag-agent/dashboard.jpg',
      // 详情页封面播放演示视频，中英文各一个（填好路径后封面变成可点击播放的视频；留空则显示截图）
      // 不写 zh 时中文页面也播放英文版；中文版上传后加一行 zh: '链接'
      coverVideo: { en: 'https://youtu.be/tCdBjYTMX5k' }, // TODO: zh 中文版演示
      scene: 'graph',
      title: { zh: 'SelfStudyStudio · Multi-RAG + Agent 的 AI 语培督学系统', en: 'SelfStudyStudio · AI Language Tutoring on Multi-RAG + Agents' },
      tagline: {
        zh: 'toB + toC 的 AI 语培平台：听说读写四科，学生、老师、家长三端，24H 督学 + 答疑 + 记录。',
        en: 'A toB + toC AI language-tutoring platform: four skills, three roles (student / teacher / parent), 24/7 coaching, Q&A and tracking.',
      },
      actions: [
        { label: { zh: 'GitHub 仓库 ↗', en: 'GITHUB REPO ↗' }, url: 'https://github.com/alisj777/selfstudystudio', primary: true },
      ],
      // 「项目介绍」
      summary: {
        zh: '面向雅思备考的 **AI 语培平台**，覆盖**听说读写**四科和**学生、老师、家长**三端。以**知识图谱 + 三路 RAG** 作检索底座、**LangGraph 多 Agent** 编排批改，语音在本地评估保护隐私；同时支持机构教材入库与内容付费，打通 **toB + toC**。',
        en: 'An **AI tutoring platform** for IELTS prep covering all **four skills** and **three roles — students, teachers and parents**. A **knowledge graph + three-way RAG** powers retrieval, **LangGraph multi-agent** chains handle grading, and speech is assessed on-device for privacy; institutions can upload their own materials and sell content, spanning **toB + toC**.',
      },
      // 项目介绍下方的关键指标
      kpis: [
        { v: '0.82', l: { zh: '检索 hit@1', en: 'Retrieval hit@1' } },
        { v: '0.88', l: { zh: '检索 MRR', en: 'Retrieval MRR' } },
        { v: '0.70', l: { zh: '写作评分 QWK', en: 'Writing QWK' } },
        { v: '85%', l: { zh: '重音准确率', en: 'Stress accuracy' } },
        { v: '5,768', l: { zh: '结构化题目', en: 'Structured questions' } },
        { v: '72', l: { zh: '自动化测试', en: 'Automated tests' } },
      ],
      tags: ['RAG', 'MULTI-AGENT', 'KG', 'ASR', 'TOB + TOC'],
      facts: {
        role: { zh: '产品负责人 + 开发（AI 辅助）', en: 'Product Owner + Dev (AI-assisted)' },
        time: { zh: '2025.05 · 2026.11 两轮迭代', en: '2025.05 · 2026.11 (two iterations)' },
        team: { zh: '个人独立', en: 'Solo project' },
        stack: { zh: 'Python · FastAPI · LangGraph · OpenAI API · sentence-transformers · scikit-learn · faster-whisper · Tesseract · PWA', en: 'Python · FastAPI · LangGraph · OpenAI API · sentence-transformers · scikit-learn · faster-whisper · Tesseract · PWA' },
      },
      /* 我做了什么：分区块展示（技术为主，产品截图放在后面、用小图）
       *   kind 'arch'  = 架构图（rows 从上到下；flow: true 的一行显示为带箭头的流程；warn: true 为金色守护节点）
       *   kind 'mini'  = 无图卡片（青色），big = 卡片顶部的大号指标
       *   kind 'cards' = 带小图的功能卡片（cols 列数，compact = 小图） */
      did: {
        root: { zh: '产品负责人 + 开发', en: 'Product Owner + Dev' },
        sections: [
          {
            kind: 'arch',
            title: { zh: '系统架构', en: 'SYSTEM ARCHITECTURE' },
            rows: [
              { label: { zh: '三端', en: 'CLIENTS' }, nodes: [
                { t: { zh: '学生端', en: 'Student' }, s: { zh: '机考 · 错题本 · 宠物督学', en: 'Mock exams · mistakes · pet coach' } },
                { t: { zh: '老师端', en: 'Teacher' }, s: { zh: '教材入库 · 分级 · 下发计划', en: 'Materials · levels · plans' } },
                { t: { zh: '家长端', en: 'Parent' }, s: { zh: '计划完成 · 成绩 · 留言', en: 'Plan progress · scores · notes' } },
              ] },
              { label: { zh: '多 Agent', en: 'AGENTS' }, via: 'FastAPI · PWA', flow: true, nodes: [
                { t: { zh: '规划', en: 'Plan' } }, { t: { zh: '出题', en: 'Generate' } }, { t: { zh: '作答分析', en: 'Analyse' } },
                { t: { zh: '评分', en: 'Score' } }, { t: { zh: '反馈', en: 'Feedback' } }, { t: { zh: '学生建模', en: 'Learner model' } },
              ] },
              { label: { zh: '知识层', en: 'KNOWLEDGE' }, via: 'LangGraph', nodes: [
                { hl: true, t: { zh: '知识图谱 · NetworkX', en: 'Knowledge graph · NetworkX' }, s: { zh: '**233** 节点 · **339** 关系：题型、话题、语法点、错因、评分维度', en: '**233** nodes · **339** edges: question types, topics, grammar, error types, criteria' } },
                { hl: true, t: { zh: '三路 RAG', en: 'Three-way RAG' }, s: { zh: '语料 / 评分 / 话题 三路检索，BM25 + 向量混合，**RRF** 融合 · **8,600** 片段', en: 'Corpus / rubric / topic routes, BM25 + vector hybrid, **RRF** fusion · **8,600** chunks' } },
              ] },
              { label: { zh: '模型层', en: 'MODELS' }, nodes: [
                { hl: true, t: { zh: '融合评分', en: 'Fused scoring' }, s: { zh: '特征 + 向量 + GBR 模型 : LLM = **5 : 5**', en: 'Features + vectors + GBR : LLM = **5 : 5**' } },
                { hl: true, t: { zh: '本地语音', en: 'On-device speech' }, s: { zh: 'faster-whisper + **7** 项流利度特征 + GOP', en: 'faster-whisper + **7** fluency features + GOP' } },
                { hl: true, t: { zh: 'LLM 可切换', en: 'Swappable LLM' }, s: { zh: 'GPT / Claude', en: 'GPT / Claude' } },
              ] },
              { label: { zh: '防幻觉', en: 'GUARDRAILS' }, nodes: [
                { warn: true, t: { zh: '错误片段必须在原文出现', en: 'Flagged errors must exist in the text' } },
                { warn: true, t: { zh: '反馈必须引用检索证据 id', en: 'Feedback must cite retrieved evidence ids' } },
                { warn: true, t: { zh: '模型与 LLM 分歧 > 1 档 → 复查 → 人工复核', en: 'Model–LLM gap > 1 band → recheck → human review' } },
              ] },
              { label: { zh: '数据层', en: 'DATA' }, nodes: [
                { t: { zh: 'Tesseract OCR 多遍识别投票', en: 'Multi-pass Tesseract OCR voting' }, s: { zh: '**136** 套考卷 · **5,768** 道题 · 答案覆盖率 **96.8%** · 版权内容只存本地', en: '**136** papers · **5,768** questions · **96.8%** answer coverage · copyrighted data stays local' } },
              ] },
            ],
          },
          {
            kind: 'mini', cols: 2,
            title: { zh: '技术实现', en: 'ENGINEERING' },
            items: [
              {
                big: '0.82 / 0.88', bigL: 'hit@1 / MRR',
                title: { zh: '检索：知识图谱 + 三路 RAG', en: 'Retrieval: KG + three-way RAG' },
                action: {
                  zh: '**知识图谱**（233 个节点、339 条关系）加**三路 RAG 混合检索**（8,600 个片段）；出题选型、错因归类、薄弱点推荐都基于图谱。',
                  en: 'A **knowledge graph** (233 nodes, 339 edges) plus **three-way hybrid RAG** over 8,600 chunks; question picking, error tagging and weak-point drills all run on the graph.',
                },
                result: { zh: '40 条评测查询：hit@1 **0.82**，MRR **0.88**', en: '40 eval queries: hit@1 **0.82**, MRR **0.88**' },
              },
              {
                big: '3–4', bigL: { zh: '次 LLM 调用 / 次测评', en: 'LLM calls per assessment' },
                title: { zh: '批改：LangGraph 多 Agent', en: 'Grading: LangGraph multi-agent' },
                action: {
                  zh: '用 **LangGraph** 编排写作批改链：规划 → 出题 → 作答分析 → 评分 → 反馈 → 学生建模，分歧过大时只复查一次。',
                  en: '**LangGraph** chains plan → generate → analyse → score → feedback → learner model, with at most one recheck on disagreement.',
                },
                result: { zh: '单次测评只需 **3–4 次 LLM 调用**', en: 'Only **3–4 LLM calls** per assessment' },
              },
              {
                big: '85%', bigL: { zh: '重音准确率', en: 'Stress accuracy' },
                title: { zh: '语音：本地评估', en: 'Speech: on-device assessment' },
                action: {
                  zh: '本地 **faster-whisper** 转写 + **7 项流利度特征** + **GOP** 发音评估，再交给 GPT5.5 评分。',
                  en: 'On-device **faster-whisper** transcription + **7 fluency features** + **GOP** pronunciation scoring, then GPT5.5 grades.',
                },
                result: { zh: '**录音不上传**；QWK **0.70**，重音准确率 **85%**', en: '**Audio never leaves the device**; QWK **0.70**, stress accuracy **85%**' },
              },
              {
                big: '96.8%', bigL: { zh: '答案覆盖率', en: 'Answer coverage' },
                title: { zh: '数据：OCR 结构化题库', en: 'Data: OCR question bank' },
                action: {
                  zh: '**Tesseract OCR** 多遍识别投票，把扫描真题结构化为可自动判分的题库。',
                  en: 'Multi-pass **Tesseract OCR** voting turns scanned papers into an auto-gradable question bank.',
                },
                result: { zh: '**136** 套考卷、**5,768** 道题', en: '**136** papers, **5,768** questions' },
              },
            ],
          },
          {
            kind: 'mini',
            title: { zh: '评估与决策', en: 'EVALUATION & DECISIONS' },
            items: [
              {
                title: { zh: '三类评估指标', en: 'Three metric families' },
                action: { zh: '设计**检索**、**评分一致性**、**成本**三类指标。', en: 'Designed metrics for **retrieval**, **scoring agreement** and **cost**.' },
                result: { zh: '评估总成本控制在约 **300 次调用**', en: 'Whole evaluation kept to ~**300 calls**' },
              },
              {
                title: { zh: '融合评分决策', en: 'Fused-scoring decision' },
                action: { zh: '对比**纯 LLM** 与**特征模型**后，选定 **5:5 融合评分**。', en: 'Compared **pure LLM** vs a **feature model** and chose a **5:5 fusion**.' },
                result: { zh: '写作 QWK **0.70**', en: 'Writing QWK **0.70**' },
              },
              {
                title: { zh: 'AI 辅助开发', en: 'AI-assisted development' },
                action: { zh: '用 **Claude Code** 辅助开发，配套 **72 项自动化测试**。', en: 'Built with **Claude Code**, backed by **72 automated tests**.' },
              },
            ],
          },
          {
            kind: 'cards', cols: 4, compact: true,
            title: { zh: '产品特色', en: 'PRODUCT FEATURES' },
            items: [
              {
                title: { zh: '全真机考', en: 'Real-exam simulation' },
                action: { zh: '1:1 还原机考：**计时**、**题号导航**、阅读**标黄**、口语**模拟考官**。', en: 'A 1:1 exam replica: **timer**, **navigator**, reading **highlights**, **mock examiner**.' },
                result: { zh: '交卷即出**分数段和逐题解析**', en: '**Band + per-question review** on submit' },
                imgs: [{ src: 'assets/projects/rag-agent/reading.jpg', cap: { zh: '阅读：左文右题 + 标黄', en: 'Reading: split view + highlights' } }],
              },
              {
                title: { zh: '错因诊断', en: 'Error diagnosis' },
                action: { zh: '自主设计 **20 类错因体系**，错题自动归因并挂到图谱，推送**专项练习**。', en: 'A **20-type error taxonomy**: mistakes are auto-tagged onto the graph with **targeted drills**.' },
                result: { zh: '解决「**刷题不提分**」', en: 'Fixes "**practice without progress**"' },
                imgs: [{ src: 'assets/projects/rag-agent/kg-card.jpg', cap: { zh: '错题 → 图谱知识点 → 专练', en: 'Mistake → concept → drill' } }],
              },
              {
                title: { zh: '宠物督学', en: 'Pet coaching' },
                action: { zh: '**游戏化激励**与**断签衰减**：计划没完成，小猫健康值下降；家长端同步。', en: '**Gamified rewards** with **streak decay**: skip the plan and the cat’s health drops; parents stay in sync.' },
                result: { zh: '以 **DAU、7 日留存、功能渗透率**设计 **A/B 验证**', en: '**A/B tests** on **DAU, D7 retention, adoption**' },
                imgs: [{ src: 'assets/projects/rag-agent/pet.jpg', cap: { zh: '我的小猫 · 糯米', en: 'My cat' } }],
              },
              {
                title: { zh: 'B 端变现', en: 'B2B monetisation' },
                action: { zh: '机构教材入库并**权限隔离**，AI 生成配套练习；老师分级、下发计划。', en: 'Institution materials with **access isolation** and AI exercises; teachers set levels and plans.' },
                result: { zh: '商城售卖资料，形成**内容付费**', en: 'A store turns materials into **paid content**' },
                imgs: [{ src: 'assets/projects/rag-agent/teacher.jpg', cap: { zh: '老师端：班级概览', en: 'Teacher: class overview' } }],
              },
            ],
          },
        ],
      },
      media: [
        { type: 'video', title: { zh: '产品演示视频（英文版 · 中文版即将上传）', en: 'Product demo' }, url: { en: 'https://youtu.be/tCdBjYTMX5k' } }, // TODO: 中文版上传后加 zh: '链接'，并改标题
        { type: 'image', title: { zh: '机构版：老师 / 学生 / 家长三种身份', en: 'Institution: teacher / student / parent' }, src: 'assets/projects/rag-agent/roles.jpg' },
        { type: 'image', title: { zh: '学生首页：今日任务 + 宠物 + 小紫助手', en: 'Student home: tasks + pet + assistant' }, src: 'assets/projects/rag-agent/dashboard.jpg' },
        { type: 'image', title: { zh: '家长端：计划完成、成绩、留言鼓励', en: 'Parent view: plan, scores, notes' }, src: 'assets/projects/rag-agent/parent.jpg' },
        { type: 'image', title: { zh: '错题本：按错因归类', en: 'Mistake log by error type' }, src: 'assets/projects/rag-agent/mistakes.jpg' },
        { type: 'image', title: { zh: '知识点抽屉：图谱 + 讲解 + 专练', en: 'Concept drawer: graph + drills' }, src: 'assets/projects/rag-agent/kg-drawer.jpg' },
        { type: 'image', title: { zh: '写作报告：四项分 + 原文标注', en: 'Writing report: scores + inline marks' }, src: 'assets/projects/rag-agent/writing-report.jpg' },
        { type: 'image', title: { zh: '口语报告：流利度 + 转写标注', en: 'Speaking report: fluency + transcript' }, src: 'assets/projects/rag-agent/speaking-report.jpg' },
        { type: 'image', title: { zh: '5 秒压力模式', en: '5-second pressure mode' }, src: 'assets/projects/rag-agent/pressure.jpg' },
        { type: 'image', title: { zh: '月度总结：同步给家长', en: 'Monthly report, shared with parents' }, src: 'assets/projects/rag-agent/monthly.jpg' },
        { type: 'image', title: { zh: '题库商城：折扣季购买', en: 'Content store: seasonal discount' }, src: 'assets/projects/rag-agent/purchase.jpg' },
        { type: 'link', title: { zh: 'GitHub 仓库', en: 'GitHub repo' }, url: 'https://github.com/alisj777/selfstudystudio' },
      ],
    },
    {
      id: 'src-chatbot',
      cat: 'ai',
      no: '2',
      year: '2026',
      cover: 'assets/projects/src-chatbot/ask.jpg', // 首页卡片用的那一张
      scene: 'city',
      title: { zh: 'Concept-to-Response 问卷查询与预测 AI Chatbot', en: ' Concept-to-Response Survey search and prediction AI Chatbot for SRC' },
      tagline: {
        zh: '为澳洲社会研究中心（SRC）定制：用大模型估计不同人群会怎样回答问卷里从没问过的问题。',
        en: "Custom-built for Social Research Centre (SRC): an LLM estimates how surveyed groups would answer questions the survey never asked.",
      },
      // 页面顺序：项目介绍 → 我做了什么（树状图）→ 演示资料
      // 用 **…** 包起来的文字会金色高亮（对应简历里的粗体）；result = 成果，前面带黄色奖杯图标
      tree: {
        root: { zh: '产品经理 + 模型组开发', en: 'Product Manager + Model Dev' },
        branches: [
          {
            title: { zh: '模型与评估', en: 'MODEL & EVALUATION' },
            items: [
              {
                title: { zh: '数据驱动的模型决策', en: 'Data-driven model decisions' },
                action: {
                  zh: '设计 **LoRA 微调**与模型规模的**消融实验**，推动团队从本地微调转向 **API zero-shot**。',
                  en: 'Designed **ablation studies** on **LoRA fine-tuning** and model size; moved the team from local fine-tuning to **API zero-shot**.',
                },
                result: { zh: '约 4 万次调用仅花费 **$3.28**', en: '~40k API calls for just **$3.28**' },
              },
              {
                title: { zh: '评估体系', en: 'Evaluation system' },
                action: {
                  zh: '**搭建**团队统一的**模型评估流程**，用 Correlation、Sensitivity Ratio、JSD、TVD、ECE 衡量预测与真实分布的一致性和校准。',
                  en: '**Built** the team-wide **model evaluation pipeline**, using Correlation, Sensitivity Ratio, JSD, TVD and ECE.',
                },
                result: { zh: '覆盖 **22 个留出问题 × 24 个人群分组**', en: 'Covers **22 held-out questions × 24 groups**' },
              },
              {
                title: { zh: '负面结果洞察', en: 'Insight from negative results' },
                action: {
                  zh: '测试 **persona** 与 **full-context prompt** 两种策略，发现个体信号越强、模型越易过度自信。',
                  en: 'Tested **persona** and **full-context** prompts; stronger individual signals made the model over-confident.',
                },
                result: { zh: '用数据**决定策略选择**，避免模型过度自信', en: '**Choose strategy** based on the data, reduce overconfidence' },
              },
            ],
          },
          {
            title: { zh: '产品与交付', en: 'PRODUCT & DELIVERY' },
            items: [
              {
                title: { zh: '需求与规划', en: 'Requirements & planning' },
                action: {
                  zh: '从零编写 **PRD** 并输出 **Figma 原型**；建立**可溯源**需求库（20 余条）与**风险**登记表。',
                  en: 'Wrote the **PRD** and **Figma prototype** from scratch; kept a **traceable** requirements log (20+) and a **risk** register.',
                },
                result: { zh: '**6 个 sprint 全部按时交付**', en: '**6 sprints, all delivered on time**' },
              },
              {
                title: { zh: '用户导向迭代', en: 'User-driven iteration' },
                action: {
                  zh: '基于用户反馈推动**两个大版本迭代（Web → AI chatbot）**。',
                  en: 'Drove **two major versions (web app → AI chatbot)** from user feedback.',
                },
                result: { zh: '上线 **10 余项用户引导优化**', en: 'Shipped **10+ onboarding improvements**' },
              },
              {
                title: { zh: '测试、交付与对外沟通', en: 'Testing, delivery & demos' },
                action: {
                  zh: '规划 chatbot 测试用例，主导编写研究员用户手册；规划高管 **demo 演示**，为参展**编写脚本**。',
                  en: 'Planned chatbot test cases and led the researcher manual; planned executive **demos** and **wrote the expo script**.',
                },
                result: { zh: '覆盖 **23 个场景**，制作项目**宣传视频**', en: '**23 scenarios** covered; produced the **promo video**' },
              },
            ],
          },
        ],
      },
      // 「项目介绍」：两句话
      summary: {
        zh: '一个**数据安全**的问卷预测与分布查找 **AI chatbot**。研究员用**日常语言**提问，就能**查**看真实问卷在不同人群中的回答**分布**，或让 **LLM 预测**这些人群会如何回答问卷里没问过的问题，并自动**生成图表**。',
        en: 'A **data-secure** **AI chatbot** for survey prediction and distribution lookup. Researchers ask in **plain language** to **look up** how real survey groups answered (their **distributions**), or have an **LLM predict** how those groups would answer questions the survey never asked — and it **generates charts** automatically.',
      },
      notice: { zh: '机构定制项目，无公开展示权限', en: 'Custom client project — not available for public demo' },
      tags: ['LLM', 'EVALUATION', 'CHATBOT', 'PM'],
      facts: {
        role: { zh: '产品经理 + 模型组开发', en: 'Product Manager + Model Dev' },
        time: { zh: '2026.02 – 2026.11', en: '2026.02 – 2026.11' },
        team: { zh: 'ANU TechLauncher · 客户 SRC', en: 'ANU TechLauncher · Client: SRC' },
        stack: { zh: 'gpt · LoRA / PEFT · Python · Figma', en: 'gpt · LoRA / PEFT · Python · Figma' },
      },
      media: [
        { type: 'image', title: { zh: '用日常语言提问', en: 'Ask in everyday words' }, src: 'assets/projects/src-chatbot/ask.jpg' },
        { type: 'image', title: { zh: '问题宽泛时主动追问', en: 'Clarifies broad questions' }, src: 'assets/projects/src-chatbot/understand.jpg' },
        { type: 'image', title: { zh: '用真实加权数据作答', en: 'Answers with real weighted data' }, src: 'assets/projects/src-chatbot/answer.jpg' },
      ],
    },
    {
      id: 'jobme',
      cat: 'ai',
      no: '03',
      year: '2026',
      cover: { zh: 'assets/projects/jobme/zh/jobs-board.jpg', en: 'assets/projects/jobme/en/jobs-board.jpg' }, // 中英文各一张，随语言切换
      scene: 'sea',
      title: { zh: 'JobMe · 本地优先的求职全流程 AI 助手', en: 'JobMe · Local-first AI Job-Hunt Workflow' },
      // 标题下的按钮
      actions: [
        { label: { zh: '项目手册 · 中文 ↗', en: 'PRODUCT DOC · 中文 ↗' }, url: 'https://drive.google.com/file/d/1QEinnp_zhvivo1Y5EWgP9bHh6mmi0yEh/view?usp=sharing', primary: true },
        { label: { zh: '项目手册 · English ↗', en: 'PRODUCT DOC · EN ↗' }, url: 'https://drive.google.com/file/d/1aEPNPCyZZCpu9K6BYEVxpQIQ8S5f14cj/view?usp=sharing' },
      ],
      tagline: {
        zh: '把求职中最耗时的重复劳动交给 AI：从岗位发现、简历定制、投递到面试复盘，一站打通。',
        en: 'Hands the most repetitive parts of job hunting to AI — from finding roles and tailoring resumes to applying and interview review.',
      },
      // 「项目介绍」：两句话
      summary: {
        zh: '针对求职中最耗时的重复劳动——每个岗位改一版简历、各官网重复填表、记不清投的是哪一版——做的**本地优先** AI workflow 助手。打通从**岗位发现**、**简历定制**、**投递**到**面试复盘**的完整闭环。',
        en: 'A **local-first** AI workflow assistant for the most tedious parts of job hunting — a new resume for every role, re-filling the same forms, forgetting which version you sent. It closes the loop from **finding roles** and **tailoring resumes** to **applying** and **interview review**.',
      },
      tags: ['AI WORKFLOW', 'LLM EVAL', 'INTENT', 'EXTENSION'],
      facts: {
        role: { zh: '产品负责人 + 开发（AI 辅助）', en: 'Product Owner + Dev (AI-assisted)' },
        time: { zh: '2026.11 – 至今', en: '2026.11 – now' },
        team: { zh: '个人独立', en: 'Solo project' },
        stack: { zh: 'Claude Opus / Sonnet · Prompt 工程 · LLM 评估 · 意图识别 · 浏览器扩展', en: 'Claude Opus / Sonnet · Prompt engineering · LLM evaluation · Intent recognition · Browser extension' },
      },
      /* 我做了什么：顶部 AI 底座 → 流程条 → 功能卡片并排（lead 阶段放最前、占满左列），每个功能可配小图（点击放大）
       * img('文件名') = 同时指定中文版 zh/xxx.jpg 和英文版 en/xxx.jpg，切换语言时自动换图 */
      journey: {
        root: { zh: '产品负责人 + 开发', en: 'Product Owner + Dev' },
        flowTitle: { zh: '用户旅程 · 核心功能', en: 'USER JOURNEY · CORE FEATURES' },
        stages: [
          {
            no: '∞', lead: true, title: { zh: '全程陪伴', en: 'Always on' }, sub: 'AI ASSISTANT', // lead: 放在最前、占满左列
            items: [
              {
                title: { zh: 'AI 助手「啾啾」', en: 'AI assistant' },
                action: {
                  zh: '**意图识别**后提供功能指导和流程提示；在用户被拒或疲惫时给予**情感支持**。',
                  en: '**Recognises intent** to guide users through features; offers **emotional support** after rejections or burnout.',
                },
                result: { zh: '提升**功能渗透率**、**粘性和留存**', en: 'Lifts **feature adoption**, **stickiness and retention**' },
                portrait: true,
                imgs: [
                  { src: img('assistant-howto'), cap: { zh: '功能指导', en: 'How-to guidance' } },
                  { src: img('assistant-comfort'), cap: { zh: '情感支持', en: 'Emotional support' } },
                ],
              },
            ],
          },
          {
            no: '01', title: { zh: '找岗位', en: 'Find roles' }, sub: 'FIND & FIT',
            items: [
              {
                title: { zh: '岗位定位', en: 'Role fit' },
                action: {
                  zh: 'AI 按 JD **逐项打分**，用**红黄绿**标注覆盖情况，并列出优势与短板。',
                  en: 'AI **scores each JD requirement**, marks coverage in **red / amber / green** and lists strengths and gaps.',
                },
                result: { zh: '帮用户判断**哪些岗位值得投**、自己还缺什么', en: 'Shows **which roles are worth applying to** and what is missing' },
                imgs: [
                  { src: img('jd-coverage'), cap: { zh: 'JD 逐句标注覆盖情况', en: 'JD coverage, line by line' } },
                  { src: img('strengths-gaps'), cap: { zh: '优势 / 不足分析', en: 'Strengths & gaps' } },
                ],
              },
            ],
          },
          {
            no: '02', title: { zh: '改简历', en: 'Tailor resume' }, sub: 'TAILOR',
            items: [
              {
                title: { zh: '简历定制', en: 'Resume tailoring' },
                action: {
                  zh: '针对库内每个岗位做**差异化定制**，每处改动都**附上理由**；AI 评审逐项打分并给出改进建议。',
                  en: '**Tailors the resume for every saved role**, with a **reason for every change**; an AI reviewer scores it item by item and suggests fixes.',
                },
                result: { zh: '改动**可解释、可溯源**， 数据不出库，**隐私安全**', en: 'Edits are **explainable and traceable**; data stays local — **privacy-safe**' },
                imgs: [{ src: img('ai-review'), cap: { zh: 'AI 评审：分项打分 + 改进建议', en: 'AI review: itemised score + suggestions' } }],
              },
              {
                title: { zh: '低幻觉生成', en: 'Low-hallucination generation' },
                action: {
                  zh: '以用户确认过的**素材库**作为**唯一内容来源**。',
                  en: 'Uses the user-confirmed **material library** as the **only source of content**.',
                },
                result: { zh: '约束 AI 编造 **只基于真实经历生成**', en: 'Curbs AI fabrication — writes **only from real experience**' },
                imgs: [{ src: img('library'), cap: { zh: '素材库：简历的唯一内容来源', en: 'Material library: the only content source' } }],
              },
            ],
          },
          {
            no: '03', title: { zh: '投递与跟进', en: 'Apply & track' }, sub: 'APPLY & TRACK',
            items: [
              {
                title: { zh: '一键投递与捕捉', en: 'One-click apply & capture' },
                action: {
                  zh: '**浏览器插件**一键填写招聘官网表单，一键捕捉岗位和面经并自动落库；也支持粘贴 JD、订阅职位邮件等多种渠道。',
                  en: 'A **browser extension** fills application forms and captures roles and interview notes in one click; pasted JDs and job-alert emails work too.',
                },
                result: { zh: '告别**各官网重复填表**', en: '**No more re-filling the same forms**' },
                imgs: [{ src: img('add-job'), cap: { zh: '多渠道添加岗位', en: 'Add roles from any channel' } }],
              },
              {
                title: { zh: '进度管理', en: 'Progress tracking' },
                action: {
                  zh: '岗位、简历版本、投递状态、面试排期和复盘整合进**一站式看板**。',
                  en: 'Roles, resume versions, status, interviews and reviews in **one kanban**.',
                },
                result: { zh: '投递时**自动记录所用简历版本**', en: '**Auto-records which resume version** was sent' },
                imgs: [
                  { src: img('job-page'), cap: { zh: '单个岗位：进度 + 简历版本', en: 'Role page: progress + resume version' } },
                  { src: img('jobs-board'), cap: { zh: '岗位看板：按匹配度排序', en: 'Roles board, sorted by fit' } },
                ],
              },
            ],
          },
          {
            no: '04', title: { zh: '面试准备', en: 'Interview prep' }, sub: 'INTERVIEW',
            items: [
              {
                title: { zh: '面经沉淀与刷题', en: 'Question bank & practice' },
                action: {
                  zh: '浏览器捕捉到的面经和笔试题一键落库为**学习资料库**，按岗位**匹配相关试题**，也可让 AI 生成必会题并回答。',
                  en: 'Interview notes and test questions captured in the browser go into a **question bank** in one click, **matched to each role**; AI can also generate must-know questions and answer them.',
                },
                result: { zh: '面经**回流**给 AI，提高**推荐与建议的准确性**', en: 'Interview notes **feed back** into the AI for **more accurate recommendations and suggestions**' },
                imgs: [
                  { src: img('interview'), cap: { zh: '面试页：按岗位匹配相关试题', en: 'Interview page: matched questions' } },
                  { src: img('study-library'), cap: { zh: '学习资料库 + AI 生成必会题', en: 'Question bank + AI questions' } },
                ],
              },
            ],
          },
        ],
        // 底座：贯穿所有阶段的 AI 架构与评估（无配图）
        base: {
          title: { zh: 'AI 底座 · 架构与评估', en: 'AI FOUNDATION · ARCHITECTURE & EVAL' },
          items: [
            {
              title: { zh: '行为回流校准', en: 'Behaviour-feedback calibration' },
              action: {
                zh: '把用户「**投 / 不投**」的真实决策回流为**评估信号**。',
                en: 'Feeds users\' real **apply / skip** decisions back as an **evaluation signal**.',
              },
              result: { zh: '打分与用户决策一致率 **62.5% → 75%**', en: 'Score–decision agreement **62.5% → 75%**' },
            },
            {
              title: { zh: '评估体系', en: 'Evaluation system' },
              action: {
                zh: '在 **5 类 AI 任务**上对比模型与 Prompt，自建**编造率、漏报率、误报率**等指标。',
                en: 'Compared models and prompts across **5 AI tasks** with custom **fabrication, miss and false-alarm rates**.',
              },
              result: { zh: '指标作为 **AI 功能上线标准**', en: 'Metrics serve as the **launch bar for AI features**' },
            },
            {
              title: { zh: '分层模型路由', en: 'Tiered model routing' },
              action: {
                zh: '以「**每美元换来的准确率**」选型：简历定制用 **Opus**，评审用 **Sonnet**。',
                en: 'Picks models by **accuracy per dollar**: **Opus** for tailoring, **Sonnet** for review.',
              },
              result: { zh: '成本降低 **30% 以上**', en: 'Cost cut by **30%+**' },
            },
          ],
        },
      },
      media: [
        { type: 'image', title: { zh: '新手引导 + AI 助手', en: 'Onboarding + AI assistant' }, src: img('onboarding') },
        { type: 'image', title: { zh: '一站式岗位看板', en: 'All-in-one roles board' }, src: img('jobs-board') },
        { type: 'image', title: { zh: '岗位定位：JD 覆盖分析', en: 'Role fit: JD coverage' }, src: img('jd-coverage') },
        { type: 'link', title: { zh: '项目手册（中文版）', en: 'Product doc (Chinese)' }, url: 'https://drive.google.com/file/d/1QEinnp_zhvivo1Y5EWgP9bHh6mmi0yEh/view?usp=sharing' },
        { type: 'link', title: { zh: '项目手册（英文版）', en: 'Product doc (English)' }, url: 'https://drive.google.com/file/d/1aEPNPCyZZCpu9K6BYEVxpQIQ8S5f14cj/view?usp=sharing' },
      ],
    },
    {
      id: 'naiwa-legend',
      cat: 'game',
      no: '04',
      year: '2026',
      cover: 'assets/projects/naiwa-legend/cover.jpg',
      scene: 'dusk',
      title: { zh: '轻RPG 策略 对抗 游戏 ·《重生之奶娃传奇》', en: 'Light RPG Strategy Battle Game · Naiwa Legend' },
      tagline: {
        zh: '8 人同场实时阵营对抗 + 轻 RPG 成长的网页游戏，序章 + 4 章，已上线可试玩。',
        en: 'An 8-player real-time faction battle with light RPG progression — prologue + 4 chapters, live on the web.',
      },
      // 标题下的按钮
      actions: [
        { label: { zh: '▶ 立即试玩', en: '▶ PLAY NOW' }, url: 'https://alisj777.github.io/NaiWaLegend/', primary: true },
        // 设计手册：中文版 + 英文版（英文链接上传后填到 url 里，留空显示「即将上传」）
        { label: { zh: '设计手册 · 中文 ↗', en: 'DESIGN DOC · 中文 ↗' }, url: 'https://drive.google.com/file/d/1IYLOnh4mTnVKod-Ab5TXsOda3k6DD_Ar/view?usp=sharing' },
        { label: { zh: '设计手册 · English ↗', en: 'DESIGN DOC · EN ↗' }, url: '' },
      ],
      // 「项目介绍」：两句话
      summary: {
        zh: '一款 **8 人同场实时阵营对抗** + **轻 RPG 成长**的网页游戏，包含序章和 4 章，已上线可试玩。核心玩法是**动态阵营**：被天雷劈中就黑化换边，配合 5v3 人数不对等，让猜忌、伪装和反水在局内自然发生。',
        en: 'An **8-player real-time faction battle** with **light RPG progression** — a prologue and 4 chapters, playable on the web. The core twist is **dynamic factions**: get struck by lightning and you switch sides, so suspicion, disguise and betrayal emerge naturally in a 5v3 match.',
      },
      tags: ['GAME', 'PVP', 'RPG', 'GAME AI'],
      facts: {
        role: { zh: '产品负责人 + 开发（AI 辅助）', en: 'Product Owner + Dev (AI-assisted)' },
        time: { zh: '2026.11 – 至今', en: '2026.11 – now' },
        team: { zh: '个人独立', en: 'Solo project' },
        stack: { zh: 'Phaser 3 · Three.js · TypeScript · Vite · Capacitor · Blender · Claude Code · Midjourney · Meshy', en: 'Phaser 3 · Three.js · TypeScript · Vite · Capacitor · Blender · Claude Code · Midjourney · Meshy' },
      },
      // 我做了什么（树状图）：action = 做了什么，result = 成果（奖杯行，**…** 显示为黄色）
      tree: {
        root: { zh: '产品负责人 + 开发', en: 'Product Owner + Dev' },
        branches: [
          {
            title: { zh: '玩法设计', en: 'GAME DESIGN' },
            items: [
              {
                title: { zh: '核心创新 · 动态阵营', en: 'Core twist · dynamic factions' },
                action: {
                  zh: '区别于主流固定阵营，设计「**被天雷劈中即黑化换边**」规则，配合 **5v3 人数不对等**；结合网络热梗隐藏玩法「**串子**」配套专属卡牌、音乐和结局分支。',
                  en: 'Unlike fixed-faction games, **lightning flips your side**, combined with **5v3 uneven teams**; a meme-inspired hidden **double-agent** role comes with its own cards, music and endings.',
                },
                result: { zh: '无需额外系统，自然产生**猜忌、伪装和反水**', en: '**Suspicion, disguise and betrayal** emerge with no extra systems' },
              },
              {
                title: { zh: '反滚雪球', en: 'Anti-snowball' },
                action: {
                  zh: '用**金币经济**、中期「**降温**」冰冻翻盘和**地形取舍**平衡局势。',
                  en: 'Balanced matches with a **coin economy**, a mid-game **freeze comeback** and **terrain trade-offs**.',
                },
                result: { zh: '每局局势不同，后半局始终有悬念，**提高产品使用率**', en: 'Every match plays out differently and the late game stays tense — **boosting engagement**' },
              },
              {
                title: { zh: '重玩与传播', en: 'Replay & sharing' },
                action: {
                  zh: '跨章继承组合出**多结局**；把有梗成就做成**一键分享卡牌**。',
                  en: 'Cross-chapter carry-over creates **branching endings**; meme-worthy achievements become **one-tap share cards**.',
                },
                result: { zh: '6 种结局、11 张成就分享卡，每张都是**传播入口**', en: '6 endings and 11 share cards — each one a **sharing hook**' },
              },
            ],
          },
          {
            title: { zh: 'AI 与工程', en: 'AI & ENGINEERING' },
            items: [
              {
                title: { zh: '团队型游戏 AI', en: 'Team-play game AI' },
                action: {
                  zh: '**7 个 AI 补位**避免冷启动；**分层决策**加可调拟人参数，AI 与玩家共用操作接口，支持真人替换和掉线托管。',
                  en: '**7 AI players** fill empty seats; **layered decisions** with tunable human-likeness, sharing the player input API for hot-swap and disconnect takeover.',
                },
                result: { zh: '同队扎堆时间 42% → 30%，**AI 更像真人**', en: 'Team clumping time 42% → 30% — **more human-like AI**' },
              },
              {
                title: { zh: '模拟驱动平衡', en: 'Simulation-driven balance' },
                action: {
                  zh: '批量跑 **40–400 局 AI 对局**，定位玩家失败原因并修复。',
                  en: 'Ran **40–400 AI matches** in batches to find why players lose, then fixed it.',
                },
                result: { zh: '奶家队胜率 **45% → 77%**，保障**新手体验**', en: 'Nai team win rate **45% → 77%** for a **smoother first run**' },
              },
              {
                title: { zh: 'AI 开发与美术流水线', en: 'AI dev & art pipeline' },
                action: {
                  zh: '用 **Claude Code** 迭代约 **2.3 万行 TypeScript**；用 **Midjourney、Meshy、Blender** 产出美术与 3D 模型，自建素材流水线。',
                  en: 'Iterated ~**23k lines of TypeScript** with **Claude Code**; produced art and 3D models with **Midjourney, Meshy and Blender** via a custom asset **pipeline**.',
                },
                result: { zh: '**90+ 张美术**、**40+ 个 3D 模型**，新角色几分钟加进游戏', en: '**90+ artworks**, **40+ 3D models** — adding new characters in minutes' },
              },
              {
                title: { zh: '可扩展架构', en: 'Extensible architecture' },
                action: {
                  zh: '数值和文案**配置化**；封装平台层，实现 **GitHub Pages 自动发布**和 **Capacitor 安卓打包**。',
                  en: '**Config-driven** numbers and copy; a platform layer for **GitHub Pages auto-deploy** and **Capacitor Android builds**.',
                },
                result: { zh: '可低成本迁移到**微信小游戏**', en: 'Cheap to port to **WeChat mini-games**' },
              },
            ],
          },
        ],
      },
      media: [
        { type: 'video', title: { zh: '游戏实机演示', en: 'Gameplay demo' }, url: 'assets/projects/naiwa-legend/trailer.mp4', poster: 'assets/projects/naiwa-legend/cover.jpg' },
        { type: 'image', title: { zh: '第一关 · 狂风夜：衔砖搭庇护所', en: 'Stage 1 · Storm Night: build a shelter' }, src: 'assets/projects/naiwa-legend/ch1-storm.jpg' },
        { type: 'image', title: { zh: '选择角色：5 种奶家成员各有定位', en: 'Pick a character: 5 roles' }, src: 'assets/projects/naiwa-legend/select.jpg' },
        { type: 'image', title: { zh: '第三章 · 分化：阵营对抗与天雷', en: 'Chapter 3 · Split: faction battle & lightning' }, src: 'assets/projects/naiwa-legend/ch3-split.jpg' },
        { type: 'image', title: { zh: '第四章 · 终极决斗：西格玛斗士', en: 'Chapter 4 · Final Duel' }, src: 'assets/projects/naiwa-legend/ch4-duel.jpg' },
        { type: 'link', title: { zh: '立即试玩（网页版）', en: 'Play on the web' }, url: 'https://alisj777.github.io/NaiWaLegend/' },
        { type: 'link', title: { zh: '游戏设计手册（中文版）', en: 'Game design doc (Chinese)' }, url: 'https://drive.google.com/file/d/1IYLOnh4mTnVKod-Ab5TXsOda3k6DD_Ar/view?usp=sharing' },
        { type: 'link', title: { zh: '游戏设计手册（英文版）', en: 'Game design doc (English)' }, url: '' }, // TODO: 英文链接
      ],
    },
  ],

  /* 关于我 / 技能树 / 经历 */
  about: {
    text: {
      zh: '我习惯从真实体验里**发现问题**，再借助 AI 等工具把方案**快速做出来、上线验证**。长期活跃在内容平台，**熟悉网络热梗与内容趋势**，擅长把热门内容转化为玩法和传播点——比如《奶娃传奇》里的「串子」隐藏玩法和一键分享成就卡。我相信好产品不只靠 AI：**AI 负责放大效率，审美和边界由人把关**——幻觉要有护栏，数据要守隐私，体验要有分寸。',
      en: 'I start from **real problems I notice in everyday use**, then use AI and other tools to **build, ship and validate fast**. As a long-time user of content platforms, I **follow memes and content trends closely** and turn them into gameplay and sharing hooks — like the meme-inspired double-agent role and one-tap share cards in Naiwa Legend. Good products take more than AI: **AI amplifies speed, while taste and boundaries stay human** — guardrails against hallucination, privacy by default, and restraint in the experience.',
    },
    // 可实习时间（岗位要求写明）
    availability: { zh: '可实习：每周 5 天 · 3 个月以上', en: 'Available: 5 days/week · 3+ months' },
    keywords: ['AI BUILDER', 'PRODUCT × ENGINEERING', 'CONTENT TRENDS', 'A/B TESTING', 'LLM EVAL', 'BILINGUAL'],
  },
  /* 技能树：全部「点亮」展示，不分等级 */
  skillTree: [
    { icon: 'target', name: { zh: '产品', en: 'PRODUCT' }, nodes: [
      { zh: '用户研究', en: 'User research' }, { zh: '需求调研', en: 'Requirements' }, { zh: '竞品分析', en: 'Competitive analysis' },
      { zh: 'PRD 撰写', en: 'PRDs' }, { zh: 'Figma 原型', en: 'Figma prototyping' }, { zh: 'A/B 测试', en: 'A/B testing' }, { zh: '数据分析', en: 'Data analysis' },
    ] },
    { icon: 'agents', name: { zh: 'AI', en: 'AI' }, nodes: [
      { zh: 'Prompt 设计', en: 'Prompt design' }, 'RAG', 'Multi-Agent', { zh: '模型评估', en: 'Model evaluation' }, 'LoRA / PEFT', 'Transformer', 'Diffusion',
    ] },
    { icon: 'cube', name: { zh: '工程', en: 'BUILD' }, nodes: ['Python', 'Java', 'PyTorch', 'pandas', 'SQL', 'Git', 'Claude Code'] },
    { icon: 'spark', name: { zh: '内容与创作', en: 'CONTENT' }, nodes: [
      { zh: '内容趋势洞察', en: 'Trend spotting' }, { zh: '二创内容运营', en: 'Remix content creation' }, { zh: '热梗玩法设计', en: 'Meme-driven design' }, { zh: '视频脚本与剪辑', en: 'Video scripting & editing' },
      'Midjourney', 'Meshy', 'Blender',
    ] },
    { icon: 'chat', name: { zh: '语言', en: 'LANGUAGE' }, nodes: [
      { zh: '英语 · 工作语言', en: 'English · working language' }, { zh: '雅思 7.0', en: 'IELTS 7.0' }, { zh: '专八 TEM-8', en: 'TEM-8' }, { zh: '中文 · 母语', en: 'Chinese · native' },
    ] },
  ],
  /* 经历：教育 + 实习 + 创业 + 竞赛（项目细节见上面的作品看板，这里不重复） */
  experience: [
    {
      time: '2024.07 — 2027.12',
      title: { zh: '计算机科学与技术硕士（AI + ML）', en: 'Master of Computing (AI + ML)' },
      org: { zh: '澳洲国立大学 ANU · QS 30', en: 'Australian National University · QS 30' },
      desc: [{ zh: '机器学习、深度学习、计算机视觉、人机交互', en: 'ML, deep learning, computer vision, HCI' }],
    },
    {
      time: '2025.09 — 2026.02',
      title: { zh: '文档产品经理（实习）', en: 'Product Manager Intern · Docs' },
      org: { zh: 'Beem · 出海 SaaS 协同办公', en: 'Beem · global collaboration SaaS' },
      desc: [
        { zh: '7 个编辑器核心功能 PRD', en: '7 PRDs for core editor features' },
        { zh: '百余个体验问题分级 P0–P2，含阿拉伯语等 RTL 适配', en: '100+ UX issues triaged P0–P2, incl. RTL (Arabic) layouts' },
        { zh: '对接海外团队与客户反馈闭环', en: 'Closed the loop with overseas teams and customers' },
      ],
    },
    {
      time: { zh: '持续运营', en: 'ONGOING' },
      title: { zh: '内容创作者 · 粉丝周边二创', en: 'Content creator · fan-merch remixes' },
      org: { zh: '社交平台个人账号（匿名）', en: 'Personal account on a social platform (anonymous)' }, // 不公开账号名
      desc: [
        { zh: '累计获赞 **5.2 万**', en: '**52K** likes in total' },
        { zh: '小众圈层内篇均 **100+ 赞**，每条作品点赞稳定', en: '**100+ likes per post** on average in a niche community, consistently' },
        { zh: '约 400 条作品、520 粉丝，赞粉比约 **100 : 1**，粉丝粘性高', en: '~400 posts, 520 followers — a **100 : 1** like-to-follower ratio and a loyal audience' },
        { zh: '跟进热门 IP 与热梗，持续产出二创内容', en: 'Rides trending IPs and memes with steady remix output' },
      ],
    },
    {
      time: '2017 — 2019',
      title: { zh: '创业实践 · Startup', en: 'Startup founder experience' },
      org: { zh: '大学期间', en: 'During undergrad' },
      desc: [
        { zh: '2018 Enactus 创行中国赛区**全国四强**', en: '2018 Enactus China — **national top 4**' },
        { zh: '国家级大学生创新创业训练项目 · 项目经理', en: 'National Innovation & Entrepreneurship project · PM' },
      ],
    },
    {
      time: '2016.09 — 2020.06',
      title: { zh: '金融英语 · 学士', en: 'B.A. Financial English' },
      org: { zh: '天津财经大学', en: 'Tianjin University of Finance & Economics' },
      desc: [{ zh: '三好学生（前 3%）· 优秀毕业论文', en: 'Merit Student (top 3%) · Outstanding Thesis' }],
    },
  ],
};
