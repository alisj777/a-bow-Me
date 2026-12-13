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
    // 简历 PDF：中英文各一份，切换语言自动换；不写 en 时英文页面也下载中文版
    resume: { zh: 'assets/resume-zh.pdf' }, // TODO: 英文版上传后加 en: 'assets/resume-en.pdf'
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
      title: { zh: 'SelfStudyStudio · 端侧多模态 + Multi-RAG + Agent 的雅思 AI 督学平台', en: 'SelfStudyStudio · IELTS AI Tutor with On-Device Multimodal + Multi-RAG + Agents' },
      tagline: {
        zh: 'toB + toC 的雅思 AI 督学平台：8 GB 的 M1 上跑起「看 + 听 + 说」的实时口语考官，音视频不出设备；知识图谱 + 多 Agent 负责诊断与讲解。',
        en: 'A toB + toC IELTS tutor: a live "see + hear + speak" speaking examiner running on an 8 GB M1, with audio and video never leaving the device; a knowledge graph + multi-agent pipeline handles diagnosis and feedback.',
      },
      // 「项目介绍」
      summary: {
        zh: '独立开发的**雅思 AI 督学平台**（toB + toC）。基于 **5 位机构老师和 20 名学生**的访谈确定需求：**5,768 道纸质题** OCR 入库，按 **20 类错因**归因，通过**知识图谱 + 混合检索**推送练习（hit@1 **0.82**），**LangGraph 多 Agent** 协作。第二轮迭代回答一个问题：**8 GB 内存的 M1 笔记本上，哪些能力端侧小模型够用、哪些必须上云**，怎样分工才能让录音和画面不出设备，同时不牺牲反馈质量。',
        en: 'A solo-built **IELTS AI tutoring platform** (toB + toC). Requirements came from interviews with **5 institution teachers and 20 students**: **5,768 paper questions** were OCR-ed into a bank, mistakes are tagged with **20 error types**, and a **knowledge graph + hybrid retrieval** pushes targeted practice (hit@1 **0.82**), all coordinated by **LangGraph agents**. The second iteration asks one question: **on an 8 GB M1 laptop, which abilities can a small on-device model handle and which must go to the cloud** — and how to split the work so recordings and camera frames never leave the device without hurting feedback quality.',
      },
      // 项目介绍下方的关键指标
      kpis: [
        { v: '3.2 s', l: { zh: '考官回应延迟（原 6.1 s）', en: 'Examiner reply (was 6.1 s)' } },
        { v: '1.6 GB', l: { zh: '端侧内存（原 9.4 GB）', en: 'On-device RAM (was 9.4 GB)' } },
        { v: '0.64', l: { zh: '写作融合评分 QWK', en: 'Fused writing QWK' } },
        { v: '0.82', l: { zh: '检索 hit@1', en: 'Retrieval hit@1' } },
        { v: '5,768', l: { zh: 'OCR 结构化题目', en: 'OCR-structured questions' } },
        { v: '5 + 20', l: { zh: '访谈：老师 + 学生', en: 'Interviews: teachers + students' } },
      ],
      tags: ['ON-DEVICE', 'MULTIMODAL', 'RAG', 'MULTI-AGENT', 'TOB + TOC'],
      facts: {
        role: { zh: '产品负责人 + 开发（AI 辅助）', en: 'Product Owner + Dev (AI-assisted)' },
        time: { zh: '2025.05 · 2026.11 两轮迭代', en: '2025.05 · 2026.11 (two iterations)' },
        team: { zh: '个人独立', en: 'Solo project' },
        stack: { zh: 'llama.cpp · MiniCPM-V · faster-whisper · MediaPipe · FastAPI · LangGraph · GPT-5.5 · scikit-learn · bge-small · NetworkX', en: 'llama.cpp · MiniCPM-V · faster-whisper · MediaPipe · FastAPI · LangGraph · GPT-5.5 · scikit-learn · bge-small · NetworkX' },
      },
      /* 我做了什么：分区块展示
       *   kind 'live'  = 主打功能：演示窗口（demo.url 留空 = 显示「新功能即将上线」）+ 延迟指标 + 看/听/说/评 + 工程问题
       *   kind 'tiers' = 三栏架构图：浏览器 | 端侧 | 云端，中间是数据流向
       *   kind 'mini'  = 无图卡片（青色），big = 卡片顶部的大号指标；badge = 标题旁的小标签；conclusion = 底部结论
       *   kind 'cards' = 带小图的功能卡片（cols 列数，compact = 小图） */
      did: {
        root: { zh: '产品负责人 + 开发', en: 'Product Owner + Dev' },
        sections: [
          {
            kind: 'roadmap', nav: { zh: '版本路线', en: 'Roadmap' },
            title: { zh: '版本路线 · v1.0 → v1.2', en: 'ROADMAP · v1.0 → v1.2' },
            stages: [
              {
                v: 'v1.0', status: 'done', date: '2025.05',
                name: { zh: '基础功能', en: 'Core features' },
                media: { type: 'video', label: { zh: 'v1.0 演示视频', en: 'v1.0 demo' }, url: { en: 'https://youtu.be/tCdBjYTMX5k' } }, // TODO: 中文版演示上传后加 zh: '链接'
                desc: {
                  zh: '听说读写四科练习与**全真机考**；学生、老师、家长**三端**。',
                  en: 'Practice and **real-exam simulation** for all four skills; **three roles**: student, teacher, parent.',
                },
                points: [
                  { zh: '**5,768 道**纸质题 OCR 入库', en: '**5,768** paper questions OCR-ed into a bank' },
                  { zh: '**20 类错因**归因 + 知识图谱推送专练', en: '**20 error types** + knowledge-graph drills' },
                  { zh: 'LangGraph **多 Agent** 批改', en: 'LangGraph **multi-agent** grading' },
                ],
              },
              {
                v: 'v1.1', status: 'done',
                name: { zh: '督学与留存', en: 'Coaching & retention' },
                media: { type: 'images', imgs: [
                  { src: 'assets/projects/rag-agent/pet.jpg', cap: { zh: '宠物督学', en: 'Pet coaching' } },
                  { src: 'assets/projects/rag-agent/pressure.jpg', cap: { zh: '5 秒压力模式', en: '5-second pressure mode' } },
                ] },
                desc: {
                  zh: '加入**宠物督学**、**压力模式**等，让学生每天愿意回来练。',
                  en: 'Added **pet coaching**, a **pressure mode** and more, so students come back every day.',
                },
                points: [
                  { zh: '宠物督学：游戏化激励 + 断签衰减；A/B 测试留存提升约 **30%**', en: 'Pet coaching: gamified rewards + streak decay; A/B test lifted retention ~**30%**' },
                  { zh: '5 秒压力模式：模拟考场节奏', en: '5-second pressure mode: real exam pacing' },
                ],
              },
              {
                v: 'v1.2', status: 'soon', date: '2026.11',
                name: { zh: '端侧口语视频考试', en: 'On-device video speaking exam' },
                // 正式上线后删掉 soonTag 即可
                media: { type: 'video', url: { en: 'https://youtu.be/oty9rUMU2s8' }, label: { zh: '内测录屏', en: 'Preview' }, soonTag: { zh: '新功能 · 即将上线', en: 'NEW · COMING SOON' } },
                desc: {
                  zh: '在 **8 GB 的 M1** 上跑起「看 + 听 + 说」的实时考官，**音视频不出设备**，云端只收文字。',
                  en: 'A live "see + hear + speak" examiner on an **8 GB M1**: **audio and video stay on the device**, the cloud only gets text.',
                },
                points: [
                  { zh: '说完 → 考官开口：**6.1 s → 3.2 s**', en: 'Answer → reply: **6.1 s → 3.2 s**' },
                  { zh: '端侧内存 **9.4 GB → 1.6 GB**', en: 'On-device RAM **9.4 GB → 1.6 GB**' },
                ],
              },
            ],
          },
          {
            kind: 'live', nav: { zh: 'v1.2 口语考官', en: 'v1.2 examiner' },
            title: { zh: 'v1.2 详解 · 端侧实时口语考官（看 + 听 + 说）', en: 'v1.2 IN DEPTH · ON-DEVICE LIVE SPEAKING EXAMINER' },
            stat: {
              l: { zh: '说完 → 考官开口', en: 'Answer ends → examiner replies' },
              from: '6.1 s',
              to: '3.2 s',
              note: {
                zh: '中位数，带画面模式（前者自动测试，后者真人测试）。每轮读入画面占 **1.3–1.6 s**，生成文字仅 **0.1–0.3 s**。',
                en: 'Median, camera-on mode (before: automated test; after: live user test). Reading the frame takes **1.3–1.6 s** per turn; generating text only **0.1–0.3 s**.',
              },
            },
            lead: {
              zh: '在 **8 GB 内存的 M1** 上搭出「看 + 听 + 说」的实时考官：**音视频不出设备**，云端只收转写文字。',
              en: 'A live "see + hear + speak" examiner on an **8 GB M1**: **audio and video never leave the device**; the cloud only ever receives transcript text.',
            },
            senses: [
              {
                icon: 'mic', t: { zh: '听', en: 'Hear' },
                s: {
                  zh: '**faster-whisper** base.en（int8，CPU），每句约 **0.6–0.9 秒**；实时不加提示词、去静音、丢弃不像人声的片段，防止「幻听」。口语评分改用 small.en（WER 56% → 27%）。',
                  en: '**faster-whisper** base.en (int8, CPU), ~**0.6–0.9 s** per answer; no prompt live, silence and non-speech clips dropped to prevent "phantom" transcripts. Scoring uses small.en (WER 56% → 27%).',
                },
              },
              {
                icon: 'target', t: { zh: '看', en: 'See' },
                s: {
                  zh: '浏览器内 **MediaPipe** 逐帧（约 33 ms）判断专注 / 低头 / 离开；**llama.cpp** 部署 **MiniCPM-V-4.7-1B** 隔几秒确认一次手机（约 3.5 s / 帧），需两次确认才提醒。',
                  en: 'In-browser **MediaPipe** tracks focus / looking down / leaving per frame (~33 ms); **MiniCPM-V-4.7-1B** on **llama.cpp** checks for a phone every few seconds (~3.5 s / frame), alerting only after two confirmations.',
                },
              },
              {
                icon: 'chat', t: { zh: '说', en: 'Speak' },
                s: {
                  zh: '剑桥 Part 1 真题剧本决定问题顺序，模型只给一句 ≤ 8 词的回应；系统语音合成 **0.1 秒内**出声。',
                  en: 'A Cambridge Part 1 script sets the question order; the model adds one reply of ≤ 8 words; system speech synthesis starts in **under 0.1 s**.',
                },
              },
              {
                icon: 'trophy', t: { zh: '评', en: 'Score' },
                s: {
                  zh: '流利度：逐词时间戳规则分与 GPT 按 **3 : 7** 加权；词汇、语法由 GPT 只看转写稿评。',
                  en: 'Fluency: word-timestamp rule score and GPT weighted **3 : 7**; vocabulary and grammar are graded by GPT from the transcript only.',
                },
              },
            ],
            fixes: {
              title: { zh: '解决的三个工程问题', en: 'THREE ENGINEERING FIXES' },
              items: [
                {
                  t: { zh: 'M1 不支持 bf16', en: 'No bf16 on M1' },
                  s: { zh: '把视觉编码器转成 **f16**，并修补 Metal 拷贝。', en: 'Converted the vision encoder to **f16** and patched a Metal copy.' },
                },
                {
                  t: { zh: '推理缓存把整机压进交换区', en: 'The inference cache pushed the Mac into swap' },
                  s: { zh: '上限从默认 8 GB 改为 **256 MB**：单项降 **1 秒**，内存 **9.4 GB → 1.6 GB**。', en: 'Capped it at **256 MB** instead of the default 8 GB: **−1 s** on its own, RAM **9.4 GB → 1.6 GB**.' },
                },
                {
                  t: { zh: '读入画面是延迟瓶颈', en: 'Reading the frame is the bottleneck' },
                  s: { zh: '画面 640 → **448 px**，单帧 **4.0 s → 1.35 s**；下一步：回应时不带画面。', en: 'Frames 640 → **448 px**, per-frame **4.0 s → 1.35 s**; next step: reply without the frame.' },
                },
              ],
            },
          },
          {
            // 实时口语考官一轮对话的流程图：main = 对话主循环；side = 部署 / ④ 的模式；par = 并行视觉循环
            kind: 'loopflow', nav: { zh: '考官流程', en: 'Examiner loop' },
            title: { zh: '实时口语考官 · 一轮对话的处理流程与技术栈', en: 'LIVE EXAMINER · ONE TURN, STEP BY STEP' },
            lead: {
              zh: '独立服务（live.py），**不走 6 个 Agent 的评分流程**；问题由剑桥 Part 1 剧本决定，模型只说**一句回应**。数字来自一次真人试用。',
              en: 'A separate service (live.py), **outside the 6-agent scoring graph**; questions come from a Cambridge Part 1 script and the model only adds **one reply**. Numbers from one live trial.',
            },
            main: {
              title: { zh: '对话主循环 · 每道题一轮', en: 'MAIN LOOP · ONE TURN PER QUESTION' },
              start: { zh: '开考', en: 'START' },
              startNote: { zh: '采 1 秒环境音定音量阈值', en: '1 s of room noise sets the threshold' },
              end: { zh: '结束', en: 'END' },
              endNote: { zh: '剧本问完 · 不打分', en: 'Script done · no scoring' },
              steps: [
                { no: '①', t: { zh: '考官提问', en: 'Ask' }, where: { k: 'browser', t: { zh: '浏览器', en: 'Browser' } }, s: { zh: '朗读剧本里的当前问题；朗读超时自动结束，防卡住', en: 'Reads the current script question; times out so it never hangs' }, tech: 'Web Speech API', time: '0.03–0.08 s', inTag: { zh: '视觉提醒也从这里朗读', en: 'Vision alerts are spoken here too' } },
                { no: '②', t: { zh: '听，判断说完', en: 'Listen' }, where: { k: 'browser', t: { zh: '浏览器', en: 'Browser' } }, s: { zh: '低于阈值 **0.7 s** → 答完；短于 0.5 s 的声音忽略（咳嗽、键盘）', en: 'Below threshold for **0.7 s** → done; sounds under 0.5 s ignored' }, tech: 'Web Audio · MediaRecorder', time: '0.70 s' },
                { no: '③', t: { zh: '转写', en: 'Transcribe' }, where: { k: 'mac', t: 'Mac · /asr' }, s: { zh: 'VAD 去静音，丢弃疑似非人声；空结果且 > 1.5 s → 不过滤再试一次', en: 'VAD drops silence and non-speech; empty result on > 1.5 s audio → retry unfiltered' }, tech: 'faster-whisper base.en int8', time: '0.72–0.86 s' },
                { no: '④', t: { zh: '生成回应', en: 'Reply' }, where: { k: 'mac', t: 'Mac · /turn' }, s: { zh: '只发「上一题 + 这一句」，不发整段历史；最多 **24 token**；4 种模式见下', en: 'Sends only "last question + this answer", max **24 tokens**; 4 modes below' }, tech: 'llama.cpp + Metal · MiniCPM 1B / 2B', time: { zh: '1.5–1.9 s（带画面）', en: '1.5–1.9 s (with frame)' } },
                { no: '⑤', t: { zh: '过滤回应', en: 'Filter' }, where: { k: 'mac', t: 'Mac' }, s: { zh: '删掉评价学生、提到摄像头、角色混乱、重复问题；全删光 → "Thank you."', en: 'Strips judging, camera mentions, role mix-ups, repeated questions; all gone → "Thank you."' }, tech: 'clean_reaction()' },
                { no: '⑥', t: { zh: '接下一题', en: 'Next question' }, where: { k: 'mac', t: 'Mac' }, s: { zh: '回应 + 剧本下一题；下一题**永远来自剧本**，不由模型决定（防跑偏）', en: 'Reply + next scripted question; the next question **always comes from the script**' }, tech: { zh: '代码模板 · Part 1 剧本', en: 'Template · Part 1 script' } },
              ],
              links: [{ zh: '学生开口', en: 'speaks' }, { zh: '录音', en: 'audio' }, { zh: '文字', en: 'text' }, { zh: '回应', en: 'reply' }, { zh: '干净回应', en: 'clean' }],
              back: { zh: '回到 ①，直到剧本问完 · 一轮合计 **3.1–3.4 s**（说完 → 考官开口）', en: 'Back to ① until the script ends · **3.1–3.4 s** per turn (answer → examiner speaks)' },
            },
            side: [
              { key: 'deploy', icon: 'cube', t: { zh: '服务与部署 · 全部在一台 M1 / 8 GB Mac 上', en: 'Deployment · all on one M1 / 8 GB Mac' }, rows: [
                { k: { zh: '网页与接口', en: 'Web + API' }, v: 'FastAPI + uvicorn' },
                { k: { zh: '模型服务', en: 'Models' }, v: { zh: 'llama-server :8081（1B，看图）· :8082（2B）', en: 'llama-server :8081 (1B, vision) · :8082 (2B)' } },
                { k: { zh: 'iPad 访问', en: 'iPad' }, v: { zh: '局域网 HTTPS（开麦克风和摄像头必须）+ 链接口令', en: 'LAN HTTPS (needed for mic + camera) + link token' } },
                { k: { zh: '一键启动', en: 'Launch' }, v: 'scripts/start_local.sh' },
                { k: { zh: '埋点', en: 'Metrics' }, v: { zh: '每轮各环节耗时写入 live_metrics.jsonl，延迟拆分即来自这里', en: 'Per-step timings logged to live_metrics.jsonl (source of the latency breakdown)' } },
              ] },
              { key: 'modes', icon: 'plug', t: { zh: '④ 的 4 种模式', en: '4 modes of step ④' }, rows: [
                { k: 'vlm', v: { zh: '本地 MiniCPM-V-4.7-1B，**带当前画面**（可看图，最慢）', en: 'Local MiniCPM-V-4.7-1B **with the current frame** (slowest)' } },
                { k: 'vlm_state', v: { zh: '同一个 1B，只发文字；画面由视觉循环处理', en: 'Same 1B, text only; frames handled by the vision loop' } },
                { k: 'text2b', v: { zh: '本地 MiniCPM5-2B，只发文字', en: 'Local MiniCPM5-2B, text only' } },
                { k: 'cloud', cloud: true, v: { zh: 'GPT-5.5，**只发文字**（约 120 输入 / 30 输出 token）', en: 'GPT-5.5, **text only** (~120 in / 30 out tokens)' } },
                { k: { zh: '质量', en: 'Quality' }, v: { zh: '20 条盲评（满分 2）：云端 **1.6** · 本地 1B 0.5；纯文字生成本地约 0.3 s，云端约 1.7 s', en: '20 blind-rated (max 2): cloud **1.6** · local 1B 0.5; text-only local ~0.3 s, cloud ~1.7 s' } },
              ] },
            ],
            par: {
              title: { zh: '并行 · 视觉循环（不阻塞对话）', en: 'IN PARALLEL · VISION LOOP (NEVER BLOCKS THE TALK)' },
              steps: [
                { no: 'V1', t: { zh: '第一层：每帧都看', en: 'Layer 1: every frame' }, where: { k: 'browser', t: { zh: '浏览器内', en: 'In browser' } }, s: { zh: '人脸关键点 → 头部角度、视线，取相对开头 15 帧的偏移 → 专注 / 低头 / 离开', en: 'Face landmarks → head angle, gaze, relative to the first 15 frames → focused / down / away' }, tech: 'MediaPipe (WASM)', time: { zh: '约 33 ms / 帧', en: '~33 ms / frame' } },
                { no: 'V2', t: { zh: '第二层：认手机', en: 'Layer 2: phone check' }, where: { k: 'mac', t: 'Mac · /watch' }, s: { zh: '每 10 s 送一帧，考官思考时暂停（避免和转写抢内存）；只认肯定句里的"拿着手机"', en: 'One frame every 10 s, paused while the examiner thinks; only positive "holding a phone" counts' }, tech: 'llama.cpp · MiniCPM-V-4.7-1B', time: { zh: '约 1.9–3.5 s / 帧', en: '~1.9–3.5 s / frame' } },
                { no: 'V3', t: { zh: '判定', en: 'Decide' }, where: { k: 'browser', t: { zh: '浏览器', en: 'Browser' } }, s: { zh: '手机：1.5 s 内物体检测命中 ≥ 2 次，或 12 s 内 V2 报手机且正在低头；校准前一律当"在看屏幕"', en: 'Phone: ≥ 2 detector hits in 1.5 s, or V2 saw a phone in 12 s while looking down' }, tech: { zh: 'EfficientDet + 规则', en: 'EfficientDet + rules' }, time: { zh: '49 张照片粗分类 80%', en: '80% on 49 photos' } },
                { no: 'V4', t: { zh: '口头提醒', en: 'Spoken alert' }, where: { k: 'browser', t: { zh: '浏览器', en: 'Browser' } }, s: { zh: '刚提问后 6 s 内不提醒，每道题最多一次；考官用语音说出提醒', en: 'Silent for 6 s after a question, max once per question; the examiner says it aloud' }, tech: 'Web Speech API' },
              ],
              links: [{ zh: '状态', en: 'state' }, { zh: '手机?', en: 'phone?' }, { zh: '提醒', en: 'alert' }],
              out: { zh: '插入对话 → 走 ① 的朗读', en: 'Inserted → spoken via ①' },
              back: { zh: '持续循环，直到考试结束', en: 'Repeats until the exam ends' },
            },
            legend: [
              { k: 'browser', t: { zh: '浏览器（Mac / iPad）', en: 'Browser (Mac / iPad)' } },
              { k: 'edge', t: { zh: 'Mac 本地服务', en: 'Local Mac service' } },
              { k: 'cloud', t: { zh: '云端（可选，只收文字）', en: 'Cloud (optional, text only)' } },
              { k: 'flow', t: { zh: '流程 / 循环', en: 'Flow / loop' } },
              { k: 'back', t: { zh: '插入主循环', en: 'Inserted into main loop' } },
            ],
            foot: { zh: '不打分：实时考官只在每轮显示语速；考完的录音目前不送进评分流程（下一步）。录音和画面都不出本机，云端模式也只发文字。', en: 'No scoring yet: the live examiner only shows speaking rate per turn; recordings are not sent to the scoring chain (next step). Audio and video never leave the Mac; cloud mode sends text only.' },
          },
          {
            kind: 'tiers', nav: { zh: '整体架构', en: 'Architecture' },
            title: { zh: '整体架构 · 端侧感知与评分 + 云端讲解', en: 'ARCHITECTURE · ON-DEVICE PERCEPTION & SCORING + CLOUD FEEDBACK' },
            note: {
              zh: '设备：Apple **M1 / 8 GB**。所有本地模块都在这台 Mac 上运行，iPad 只作为浏览器访问（局域网 HTTPS）。',
              en: 'Hardware: Apple **M1 / 8 GB**. Every local module runs on this one Mac; an iPad only connects as a browser (LAN HTTPS).',
            },
            cols: [
              {
                key: 'client', no: '01',
                title: { zh: '浏览器（Mac / iPad）', en: 'Browser (Mac / iPad)' },
                nodes: [
                  { t: { zh: '练习页面', en: 'Practice pages' }, s: { zh: '写作 · 听力 · 阅读 · 口语 · 学习计划；实时口语考官', en: 'Writing · listening · reading · speaking · study plan; live examiner' } },
                  { t: { zh: '摄像头 / 麦克风', en: 'Camera / mic' }, s: { zh: 'MediaRecorder 录音；音量阈值判断说完（停顿 0.7 s）', en: 'MediaRecorder; volume threshold detects the end of an answer (0.7 s pause)' } },
                  { hl: true, t: { zh: '本地视觉 · MediaPipe', en: 'Local vision · MediaPipe' }, s: { zh: '人脸关键点 → 头部角度、视线；约 10 次/秒，每帧 **25–60 ms**', en: 'Face landmarks → head pose and gaze; ~10 fps, **25–60 ms** per frame' } },
                  { hl: true, t: { zh: '语音合成', en: 'Speech synthesis' }, s: { zh: '系统自带 speechSynthesis，起播 **< 0.1 s**', en: 'Built-in speechSynthesis, starts in **< 0.1 s**' } },
                  { t: { zh: '主动督学提醒', en: 'Proactive nudges' }, s: { zh: '看手机 / 低头 / 离开超过阈值时提醒', en: 'Nudges when phone use, looking down or leaving passes a threshold' } },
                ],
              },
              {
                key: 'edge', no: '02',
                title: { zh: 'Mac 本地服务（端侧）', en: 'Mac local services (on-device)' },
                sub: { zh: '录音、画面只在本机处理', en: 'Audio and frames are processed only here' },
                nodes: [
                  { t: { zh: 'FastAPI · LangGraph 6 个 Agent', en: 'FastAPI · 6 LangGraph agents' }, s: { zh: '规划 → 出题 → 错误分析 → 评分 → 反馈 → 学习者画像；云端失败时每个 Agent 改用本地方式重跑（离线兜底）', en: 'Plan → generate → error analysis → score → feedback → learner profile; if the cloud fails, each agent re-runs locally (offline fallback)' } },
                  { hl: true, t: { zh: '实时考官服务', en: 'Live examiner service' }, s: { zh: '真题剧本决定问题顺序，回应 ≤ 8 词；转写过滤防「幻听」；说完 → 开口中位 **3.2 s**（基线 6.1 s）', en: 'Exam script sets the order, replies ≤ 8 words; transcript filtering; answer → reply median **3.2 s** (baseline 6.1 s)' } },
                  { hl: true, t: { zh: 'llama.cpp 端侧大模型（Metal）', en: 'llama.cpp on-device models (Metal)' }, s: { zh: '**MiniCPM-V-4.7-1B**（Q4_K_M）：每 10 s 看一次画面 + 考官回应；**MiniCPM5-2B**（Q4_K_M）：纯文本回应、写作评分对比实验', en: '**MiniCPM-V-4.7-1B** (Q4_K_M): checks a frame every 10 s + examiner replies; **MiniCPM5-2B** (Q4_K_M): text-only replies and writing-score comparison' } },
                  { hl: true, t: { zh: '本地评分与转写', en: 'Local scoring & transcription' }, s: { zh: '写作：语言特征 + HistGradientBoosting + kNN 相近范文，**74 ms**；转写：faster-whisper base.en（实时）/ small.en（评分）int8；流利度：语速、停顿、重复', en: 'Writing: language features + HistGradientBoosting + kNN on similar graded essays, **74 ms**; ASR: faster-whisper base.en (live) / small.en (scoring) int8; fluency: rate, pauses, repeats' } },
                  { t: { zh: '知识与检索', en: 'Knowledge & retrieval' }, s: { zh: '知识图谱 **233** 节点（含 20 类错因）；BM25 + bge-small + RRF；题库 136 套 / **5,768** 题', en: 'Knowledge graph, **233** nodes (incl. 20 error types); BM25 + bge-small + RRF; 136 papers / **5,768** questions' } },
                  { t: { zh: '本地数据（不上传）', en: 'Local data (never uploaded)' }, s: { zh: '真题与音频、练习记录、学习者画像、评测日志', en: 'Past papers and audio, practice logs, learner profiles, eval logs' } },
                ],
              },
              {
                key: 'cloud', no: '03',
                title: { zh: '云端 GPT-5.5', en: 'Cloud GPT-5.5' },
                sub: { zh: '**只接收文字**：作文、转写稿、题目', en: '**Text only**: essays, transcripts, questions' },
                nodes: [
                  { t: { zh: '错误分析', en: 'Error analysis' }, s: { zh: '错误片段必须能在原文找到', en: 'Every flagged error must exist in the text' } },
                  { hl: true, t: { zh: '四项评审', en: 'Four-criteria grading' }, s: { zh: '与本地分 **5 : 5** 融合', en: 'Fused **5 : 5** with the local score' } },
                  { t: { zh: '讲解反馈 · 学习计划', en: 'Feedback · study plan' }, s: { zh: '每条建议必须引用证据', en: 'Every suggestion must cite evidence' } },
                  { t: { zh: '出题', en: 'Question generation' }, s: { zh: '与真题太像会被拒绝重出', en: 'Rejected and regenerated if too close to a real paper' } },
                  { t: { zh: '考官回应（可选模式）', en: 'Examiner reply (optional mode)' }, s: { zh: '每轮约 150 token 纯文字', en: '~150 tokens of text per turn' } },
                ],
              },
            ],
            links: [
              { kind: 'av', fwd: { zh: '录音 · 画面帧 · 作答', en: 'Audio · frames · answers' }, back: { zh: '回应文字', en: 'Reply text' } },
              { kind: 'txt', fwd: { zh: '只有文字上云', en: 'Text only' }, back: { zh: '讲解 · 分数', en: 'Feedback · scores' } },
            ],
            foot: {
              zh: '云端单步 **8–24 s**，端侧单步多为毫秒级 → **即时反馈放端侧，深度讲解放云端**；断网时只出本地分与规则建议。',
              en: 'A cloud step takes **8–24 s**; most on-device steps take milliseconds → **instant feedback stays on-device, in-depth explanation goes to the cloud**; offline, only local scores and rule-based tips are shown.',
            },
            legend: [
              { k: 'av', t: { zh: '音频、画面：只在本机处理，不出设备', en: 'Audio & video: processed locally, never leave the device' } },
              { k: 'txt', t: { zh: '只有文字上云', en: 'Only text goes to the cloud' } },
              { k: 'edge', t: { zh: '端侧模型 / 本地推理', en: 'On-device model / local inference' } },
              { k: 'cloud', t: { zh: '云端大模型', en: 'Cloud LLM' } },
            ],
          },
          {
            // Agent 交互流程图：router = 入口分流；lanes = 出题 / 评分两条链；cycle = 学习闭环；base = 共享底座
            kind: 'agents', nav: { zh: 'Agent 流程', en: 'Agent graph' },
            title: { zh: 'Agent 交互流程 · LangGraph 6 个 Agent', en: 'AGENT GRAPH · 6 AGENTS ON LANGGRAPH' },
            lead: {
              zh: '每次调用都从**同一个入口**进入同一张状态图，按「是否已有作答」分流。Agent 之间**不互相调用**，只读写共享的 Session。',
              en: 'Every call enters the **same entry** of one state graph and is routed by whether an answer exists. Agents **never call each other**; they only read and write a shared Session.',
            },
            router: {
              start: { zh: '入口', en: 'ENTRY' },
              startNote: { zh: 'graph.invoke(session)', en: 'graph.invoke(session)' },
              q: { zh: '已有作答？', en: 'Answer exists?' },
            },
            lanes: [
              {
                branch: { zh: '否', en: 'NO' }, no: '①', label: { zh: '出题 start()', en: 'Generate · start()' },
                nodes: [
                  { icon: 'map', t: { zh: '规划器', en: 'Planner' }, id: 'planner', s: { zh: '按掌握度挑**最薄弱**的题型 · 话题 · 评分项', en: 'Picks the **weakest** task type · topic · criterion from mastery' }, tags: [{ k: 'local', t: { zh: 'KG · 画像', en: 'KG · profile' } }] },
                  { icon: 'spark', t: { zh: '出题', en: 'Generator' }, id: 'question_generator', s: { zh: '优先真题；新题由检索种子 + LLM 生成，与真题相似 **≥ 0.92** 重生成', en: 'Real questions first; new ones from retrieved seeds + LLM, regenerated if **≥ 0.92** similar' }, tags: [{ k: 'local', t: 'RAG' }, { k: 'cloud', t: 'LLM' }] },
                  { icon: 'doc', user: true, t: { zh: '学生收到题目', en: 'Student gets it' }, s: { zh: '写作 Task 1 / 2 · 口语 Part 1 / 2 / 3；也可自带题目', en: 'Writing Task 1 / 2 · Speaking Part 1 / 2 / 3; own questions allowed' } },
                  { icon: 'mic', user: true, t: { zh: '学生作答', en: 'Student answers' }, s: { zh: '写作交文本；口语录音在本机转写', en: 'Writing: text; speaking: audio transcribed on-device' }, tags: [{ k: 'local', t: 'faster-whisper' }] },
                ],
                links: [{ zh: '目标', en: 'target' }, { zh: '题目', en: 'item' }, { zh: '作答', en: 'answer' }],
                exit: { zh: '交卷 submit()：带着作答再次调用同一张图 → 走「是」', en: 'submit(): call the same graph again with the answer → takes "YES"' },
              },
              {
                branch: { zh: '是', en: 'YES' }, no: '②', label: { zh: '评分链 submit()', en: 'Scoring chain · submit()' },
                nodes: [
                  { icon: 'search', t: { zh: '作答分析', en: 'Analyzer' }, id: 'response_analyzer', s: { zh: '本地特征 + LLM 标错；片段不在原文即**丢弃**（防编造）', en: 'Local features + LLM error spans; spans not in the text are **dropped**' }, tags: [{ k: 'local', t: { zh: '特征 · KG', en: 'Features · KG' } }, { k: 'cloud', t: 'LLM' }] },
                  { icon: 'target', t: { zh: '评分', en: 'Scorer' }, id: 'scorer', s: { zh: '本地模型 × LLM **5 : 5 融合**逐项给分', en: 'Local model × LLM, **fused 5 : 5** per criterion' }, tags: [{ k: 'local', t: '74 ms' }, { k: 'cloud', t: 'LLM' }] },
                  { icon: 'chat', t: { zh: '反馈', en: 'Feedback' }, id: 'feedback_coach', s: { zh: '每条建议须引用检索到的**证据 id**，否则丢弃', en: 'Every tip must cite a retrieved **evidence id** or is dropped' }, tags: [{ k: 'local', t: 'RAG' }, { k: 'cloud', t: 'LLM' }] },
                  { icon: 'graph', t: { zh: '学习者建模', en: 'Learner modeler' }, id: 'learner_modeler', s: { zh: 'EMA 更新掌握度；错误 → KG 语法点扣分', en: 'EMA mastery update; errors → KG grammar points' }, tags: [{ k: 'local', t: { zh: '本地 · KG', en: 'Local · KG' } }] },
                ],
                links: [{ zh: '错误', en: 'errors' }, { zh: '分数', en: 'scores' }, { zh: '建议', en: 'tips' }],
                end: { icon: 'trophy', t: { zh: '成绩单', en: 'Report' } },
                loop: { zh: '本地与 LLM 分歧 **> 1.0 band** → 退回作答分析重看（最多 1 次）；仍分歧 → **人工复核**', en: 'Local vs LLM gap **> 1.0 band** → back to the analyzer once; still apart → **human review**' },
              },
            ],
            cycle: {
              title: { zh: '③ 学习闭环', en: '③ LEARNING LOOP' },
              nodes: [
                { icon: 'graph', t: { zh: '学习者建模', en: 'Learner modeler' } },
                { icon: 'cube', t: { zh: '学习者画像', en: 'Learner profile' }, s: { zh: '挂在 KG 节点上的掌握度', en: 'Mastery on KG nodes' } },
                { icon: 'map', t: { zh: '规划器', en: 'Planner' } },
              ],
              links: [{ zh: '写入掌握度', en: 'writes mastery' }, { zh: '下次出题读取', en: 'read next round' }],
              back: { zh: '出题 → 作答 → 评分 → 再更新画像', en: 'generate → answer → score → update again' },
            },
            base: {
              title: { zh: '④ 共享底座', en: '④ SHARED LAYER' },
              items: [
                { icon: 'board', key: 'session', t: { zh: 'Session · 唯一共享状态', en: 'Session · only shared state' }, s: [{ zh: 'Agent 只读写 Session，互不直接调用', en: 'Agents only read / write the Session' }, { zh: '要上游重跑就设 session.next（即上面的回退虚线）', en: 'Re-running upstream sets session.next (the dashed loop above)' }, { zh: '每步写 trace：耗时、LLM 次数、摘要', en: 'Each step traces time, LLM calls, summary' }] },
                { icon: 'shield', key: 'toolkit', t: { zh: 'Toolkit + @agent · 离线兜底', en: 'Toolkit + @agent · offline fallback' }, s: [{ zh: '共用 KG、RAG、本地模型、LLM', en: 'Shared KG, RAG, local models, LLM' }, { zh: '云端失败 → 同一 Agent 以 llm=None 用**规则版本**重跑', en: 'Cloud fails → the same agent re-runs **rule-based** with llm=None' }, { zh: '断网仍能出分、出反馈，trace 标 offline fallback', en: 'Offline still scores and gives feedback (traced)' }] },
              ],
            },
            legend: [
              { k: 'flow', t: { zh: '数据流', en: 'Data flow' } },
              { k: 'back', t: { zh: '回退 / 再次调用', en: 'Loop back / re-invoke' } },
              { k: 'local', t: { zh: '本地', en: 'Local' } },
              { k: 'cloud', t: { zh: '云端 LLM（可缺省）', en: 'Cloud LLM (optional)' } },
              { k: 'user', t: { zh: '学生侧', en: 'Student side' } },
            ],
            foot: { zh: '注：实时口语考官（看 + 听 + 说）是独立的固定剧本服务，不走这张图，见上方整体架构。', en: 'Note: the live speaking examiner (see + hear + speak) is a separate script-driven service, see the architecture above.' },
          },
          {
            kind: 'mini', cols: 2, nav: { zh: '能力边界评测', en: 'Capability eval' },
            title: { zh: '端侧能力边界评测', en: 'ON-DEVICE CAPABILITY BOUNDARIES' },
            badge: { zh: '小样本初步验证', en: 'Small-sample, preliminary' },
            lead: {
              zh: '要回答的问题：**哪些能力端侧小模型够用、哪些必须上云？** 怎样分工才能让录音和画面不出设备，同时不牺牲反馈质量。',
              en: 'The question: **which abilities can a small on-device model handle, and which must go to the cloud?** How should the work be split so recordings and frames stay on the device without hurting feedback quality?',
            },
            setup: {
              title: { zh: '实验设置', en: 'EXPERIMENT SETUP' },
              rows: [
                { k: { zh: '硬件', en: 'Hardware' }, v: { zh: 'Apple **M1 · 8 GB** 统一内存，llama.cpp + Metal 本地推理；iPad 只作为浏览器访问', en: 'Apple **M1 · 8 GB** unified memory; local inference with llama.cpp + Metal; iPad only as a browser' } },
                { k: { zh: '端侧模型', en: 'On-device models' }, v: { zh: '**MiniCPM-V-4.7-1B**（Q4_K_M，看画面 + 考官回应）· **MiniCPM5-2B**（Q4_K_M，纯文本回应 / 写作评分）· faster-whisper **base.en / small.en** int8 · MediaPipe 人脸关键点 + 物体检测', en: '**MiniCPM-V-4.7-1B** (Q4_K_M, vision + examiner replies) · **MiniCPM5-2B** (Q4_K_M, text replies / essay scoring) · faster-whisper **base.en / small.en** int8 · MediaPipe face landmarks + object detection' } },
                { k: { zh: '对照组', en: 'Baselines' }, v: { zh: '**GPT-5.5**（云端，只收文字；同一套提示词；盲评时当评委）· **本地特征模型**（词汇 / 语法 / 衔接 / 篇幅特征 + HistGradientBoosting + kNN 范文参考）', en: '**GPT-5.5** (cloud, text only; same prompts; also the blind judge) · **local feature model** (lexical / grammar / cohesion / length features + HistGradientBoosting + kNN exemplars)' } },
                { k: { zh: '技术栈', en: 'Stack' }, v: { zh: 'Python · FastAPI · llama.cpp · scikit-learn · faster-whisper · MediaPipe · 浏览器 speechSynthesis', en: 'Python · FastAPI · llama.cpp · scikit-learn · faster-whisper · MediaPipe · browser speechSynthesis' } },
                { k: { zh: '数据', en: 'Data' }, v: { zh: '写作：mazlumi **113 篇留出作文** · 语音：**speechocean762** 测试集（2,500 句非母语朗读，125 位中文母语说话人，含人工发音分 0–10）· 视觉：**49 张**本人标注照片 · 考官回应：自写 Part 1 回答，开发 / 测试集各 **20 条**', en: 'Writing: mazlumi **113 held-out essays** · Speech: **speechocean762** test set (2,500 non-native read sentences, 125 Mandarin speakers, human pronunciation scores 0–10) · Vision: **49** self-labelled photos · Examiner: hand-written Part 1 answers, **20** dev + **20** test' } },
                { k: { zh: 'Eval 重点', en: 'Eval focus' }, v: { zh: '① 写作 **QWK** + 配对 bootstrap 95% 区间 ② 语音识别 **WER** 与编造句数 ③ 发音分与人工分的 **Spearman** 及校准后误差 ④ 每轮**延迟拆分** ⑤ 考官回应**盲评** 0–2 分 ⑥ 视觉分类准确率与**误提醒**', en: '① Writing **QWK** + paired-bootstrap 95% CI ② ASR **WER** and fabricated sentences ③ Pronunciation score vs human **Spearman** and post-calibration error ④ Per-turn **latency breakdown** ⑤ **Blind rating** of examiner replies, 0–2 ⑥ Vision accuracy and **false alerts**' } },
              ],
            },
            items: [
              {
                big: '0.19 · 0.59 · 0.64', bigL: { zh: '写作 QWK：2B · 本地/GPT · 融合', en: 'Writing QWK: 2B · local/GPT · fused' },
                title: { zh: '写作评分：2B 能否接手？', en: 'Writing scores: can the 2B take over?' },
                action: {
                  zh: '**113 篇留出作文**上，本地模型和 GPT 的 QWK **都是 0.59**；端侧 MiniCPM5-2B 只有 **0.19**（比 GPT 低 0.39，95% 区间 −0.54 至 −0.24），111 / 113 篇四项给同分，与本地分融合反降到 0.41。',
                  en: 'On **113 held-out essays**, the local model and GPT **both reach QWK 0.59**; on-device MiniCPM5-2B gets only **0.19** (−0.39 vs GPT, 95% CI −0.54 to −0.24), gives the same score on all four criteria for 111 / 113 essays, and fusing it with the local score drops to 0.41.',
                },
                result: { zh: '本地 + GPT 融合 **0.64**（+0.05，区间 0.01–0.11）；端侧继续用本地模型（**74 ms** / 篇，2B 要 22 s）', en: 'Local + GPT fused **0.64** (+0.05, CI 0.01–0.11); on-device keeps the local model (**74 ms** / essay vs 22 s for the 2B)' },
              },
              {
                big: '56% → 27%', bigL: { zh: '口语评分转写的 WER', en: 'WER of scoring transcripts' },
                title: { zh: '语音识别：分场景选模型', en: 'Speech recognition: model per use case' },
                action: {
                  zh: '原来带提示词的 base.en 在 250 句里有 **60 句编出原文没有的话**（不带只有 4 句）。口语评分换 small.en 后 WER 降到 27%（500 句差值 −31 个百分点，95% 区间 −36 至 −26），而且更快。',
                  en: 'The prompted base.en **invented words in 60 of 250 sentences** (4 without the prompt). Switching scoring to small.en cuts WER to 27% (−31 pts on 500 sentences, 95% CI −36 to −26) and is faster too.',
                },
                result: { zh: '实时考官保留 base.en（32%，**0.6 s** / 句）：small.en 只准 5.5 个点，每轮却慢约 0.9 s', en: 'The live examiner keeps base.en (32%, **0.6 s** / sentence): small.en is only 5.5 pts better but ~0.9 s slower per turn' },
              },
              {
                big: '0.9 → 0.6', bigL: { zh: '发音分平均误差（分）', en: 'Pronunciation MAE (band)' },
                title: { zh: '发音评分校准', en: 'Pronunciation score calibration' },
                action: {
                  zh: '识别置信度与人工发音分的 Spearman **0.50**（按说话人平均 0.65），方向对但分数线系统性偏低：原组合下 500 句有 267 句被打成最低的 4.5。按说话人分两半交叉校准后，±0.5 分以内从 47–50% 升到 **67–73%**。',
                  en: 'Recognition confidence vs human pronunciation: Spearman **0.50** (0.65 per speaker) — right direction, but thresholds ran low: 267 of 500 sentences got the floor score 4.5. After speaker-split cross-calibration, scores within ±0.5 rose from 47–50% to **67–73%**.',
                },
                result: { zh: '分数线按识别模型分别存；只能证明排序，口语分保留**人工复核**', en: 'Thresholds stored per ASR model; only the ranking is proven, so speaking scores keep **human review**' },
              },
              {
                big: '3.1–3.4 s', bigL: { zh: '说完 → 考官开口', en: 'End of answer → examiner speaks' },
                title: { zh: '延迟拆分', en: 'Latency breakdown' },
                action: {
                  zh: '判断说完 0.7 s + 识别 0.72–0.86 s + 1B 回应 1.5–1.9 s（其中**读入画面 1.3–1.6 s**）+ 朗读启动 < 0.1 s。不带画面时本地生成约 **0.3 s**，比云端 GPT-5.5（约 1.7 s）更快。',
                  en: 'End-of-speech 0.7 s + ASR 0.72–0.86 s + 1B reply 1.5–1.9 s (**frame ingestion 1.3–1.6 s**) + TTS start < 0.1 s. Without the frame, local generation takes ~**0.3 s**, faster than cloud GPT-5.5 (~1.7 s).',
                },
                result: { zh: '瓶颈在**读入画面**，下一步回应时不带画面', en: 'The bottleneck is **frame ingestion**; next, reply without the frame' },
              },
              {
                big: '1.6 / 1.0 / 0.5', bigL: { zh: '考官回应盲评（满分 2）', en: 'Examiner reply blind score (max 2)' },
                title: { zh: '考官回应：定位 "Thank you." 问题', en: 'Examiner replies: the "Thank you." bug' },
                action: {
                  zh: '测试集 20 条盲评：云端 **1.6**，2B **1.0**（20 条全是 "Thank you."），1B **0.5**（常评价学生）。逐项排除后定位到**提示词里的示例**：去掉后 2B 不同回应从 1 条变 13 条；开发集迭代 5 版提示词，2B 最佳 16 / 20 不同、0 条评价性回应。',
                  en: '20 blind-rated test replies: cloud **1.6**, 2B **1.0** (all 20 were "Thank you."), 1B **0.5** (often judges the student). Ablation traced it to the **example in the prompt**: removing it took the 2B from 1 to 13 distinct replies; across 5 prompt versions on the dev set, the best 2B gave 16 / 20 distinct, 0 evaluative.',
                },
                result: { zh: '测试集复核待跑；目前自然接话**仍以云端为主**', en: 'Test-set re-check pending; natural replies **still lean on the cloud**' },
              },
              {
                big: '33 ms · 3.5 s', bigL: { zh: '每帧：MediaPipe · 1B 视觉', en: 'Per frame: MediaPipe · 1B vision' },
                title: { zh: '视觉：两层分工', en: 'Vision: two layers' },
                action: {
                  zh: '49 张标注照片：浏览器 MediaPipe + 逻辑回归粗分类 80%；1B 视觉模型认手机 **15 / 15**，但正常在场只判对 **5 / 11**。头部角度改为相对开头 15 帧的偏移后，摄像头移位也不误判。',
                  en: '49 labelled photos: in-browser MediaPipe + logistic regression gets 80% coarse accuracy; the 1B vision model spots phones **15 / 15** but gets normal presence right only **5 / 11**. Head angles relative to the first 15 frames survive camera moves.',
                },
                result: { zh: '手机需**两次确认**、只认肯定句、每题最多提醒 1 次，压住误提醒', en: 'Phones need **two confirmations**, only positive statements count, max one alert per question' },
              },
            ],
            conclusion: {
              label: { zh: '结论', en: 'TAKEAWAY' },
              text: {
                zh: '识别、合成、写作评分（本地特征模型）、专注检测和断网兜底放在**端侧**（断网时 8 项功能 6 项可用）；语音识别**分场景选模型**：评分用 small.en 求准，实时考官用 base.en 求快。自然接话和写作评分 2B 暂时**接不了**，自然接话仍需**云端**；两者都只测了少量提示词，下一步在测试集复核新提示词。延迟瓶颈在读入画面，下一步是回应时不带画面。',
                en: 'Recognition, synthesis, writing scores (local feature model), focus detection and the offline fallback belong **on-device** (6 of 8 features work offline); ASR is **chosen per use case**: small.en for accurate scoring, base.en for a fast examiner. The 2B **cannot yet** handle natural replies or writing scores, so replies still need the **cloud**; both were tested with few prompts — next, re-check new prompts on the test set. Latency is dominated by frame ingestion, so the next step is replying without the frame.',
              },
            },
            slots: [
              { type: 'file', src: 'https://claude.ai/artifact/Y61jXdc5pQQsh6pMXQLFzt#78c6f20a-3718', title: { zh: '写作评分实验结果', en: 'Writing-score experiment' }, desc: { zh: 'MiniCPM5-2B vs 本地模型 vs GPT-5.5：QWK、bootstrap 区间、诊断与 6 个归因假设', en: 'MiniCPM5-2B vs local model vs GPT-5.5: QWK, bootstrap CI, diagnosis and 6 hypotheses' } },
              { type: 'file', src: 'https://claude.ai/artifact/WxZ1nkJwQF2Vmet8r1GTo2#8be7c57a-4982', title: { zh: '语音 + 视频实验结果', en: 'Speech + video experiments' }, desc: { zh: 'WER 与编造 · 发音分校准 · 延迟拆分 · 考官回应盲评 · 视觉两层', en: 'WER & fabrication · pronunciation calibration · latency · blind-rated replies · two-layer vision' } },
            ],
          },
          {
            kind: 'mini', cols: 3, nav: { zh: '数据与知识', en: 'Data & knowledge' },
            title: { zh: '数据与知识底座', en: 'DATA & KNOWLEDGE FOUNDATION' },
            items: [
              {
                big: '0.82 / 0.88', bigL: 'hit@1 / MRR',
                title: { zh: '检索：知识图谱 + 混合检索', en: 'Retrieval: KG + hybrid search' },
                action: {
                  zh: '**知识图谱**（233 个节点、339 条关系）加 **BM25 + 向量 + RRF** 混合检索；出题选型、错因归类、薄弱点推荐都基于图谱。',
                  en: 'A **knowledge graph** (233 nodes, 339 edges) plus **BM25 + vector + RRF** hybrid search; question picking, error tagging and weak-point drills all run on the graph.',
                },
                result: { zh: '40 条评测查询：hit@1 **0.82**，MRR **0.88**', en: '40 eval queries: hit@1 **0.82**, MRR **0.88**' },
              },
              {
                big: '6', bigL: { zh: '个协作 Agent', en: 'cooperating agents' },
                title: { zh: 'LangGraph 多 Agent', en: 'LangGraph multi-agent' },
                action: {
                  zh: '规划 → 出题 → 错误分析 → 评分 → 反馈 → 学习者画像；云端失败时每个 Agent 改用本地方式重跑。',
                  en: 'Plan → generate → error analysis → score → feedback → learner profile; if the cloud fails, each agent re-runs locally.',
                },
                result: { zh: '写作测评单次只需 **3–4 次 LLM 调用**', en: 'Only **3–4 LLM calls** per writing assessment' },
              },
              {
                big: '96.8%', bigL: { zh: '答案覆盖率', en: 'Answer coverage' },
                title: { zh: 'OCR 结构化题库', en: 'OCR question bank' },
                action: {
                  zh: '**Tesseract OCR** 多遍识别投票，把扫描真题结构化为可自动判分的题库；版权内容只存本地。',
                  en: 'Multi-pass **Tesseract OCR** voting turns scanned papers into an auto-gradable bank; copyrighted content stays local.',
                },
                result: { zh: '**136** 套考卷、**5,768** 道题', en: '**136** papers, **5,768** questions' },
              },
            ],
          },
          {
            kind: 'mini', cols: 3, nav: { zh: '需求与决策', en: 'Decisions' },
            title: { zh: '需求与决策', en: 'REQUIREMENTS & DECISIONS' },
            items: [
              {
                title: { zh: '用户访谈定需求', en: 'Interview-driven requirements' },
                action: { zh: '访谈 **5 位机构老师、20 名学生**，定位「刷题不提分」：练习数据没沉淀、错因追踪不到，口语写作缺少及时可信的反馈。', en: 'Interviewed **5 institution teachers and 20 students** to locate "practice without progress": practice data isn’t kept, errors can’t be traced, and speaking / writing lack timely, credible feedback.' },
                result: { zh: '确定**数据闭环 + 端侧反馈**两条主线', en: 'Set two tracks: **data loop + on-device feedback**' },
              },
              {
                title: { zh: '端云分工', en: 'On-device vs cloud split' },
                action: { zh: '学生在意录音隐私，机构在意评测成本：**音视频只在本机处理**，云端只收文字。', en: 'Students care about recording privacy, institutions about cost: **audio and video stay on the device**, the cloud only gets text.' },
                result: { zh: '断网 **6 / 8** 项功能可用', en: '**6 / 8** features work offline' },
              },
              {
                title: { zh: 'AI 辅助开发', en: 'AI-assisted development' },
                action: { zh: '用 **Claude Code** 独立开发上线，配套 **72 项自动化测试**；评估总成本控制在约 **300 次调用**。', en: 'Built solo with **Claude Code**, backed by **72 automated tests**; the whole evaluation kept to ~**300 calls**.' },
              },
            ],
          },
          {
            kind: 'cards', cols: 4, compact: true, nav: { zh: '产品特色', en: 'Features' },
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
                result: { zh: '埋点 + **A/B 测试**：留存提升约 **30%**', en: 'Event tracking + **A/B test**: retention up ~**30%**' },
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
