// ============================================================
// 全年学习计划数据（2026.9 – 2027.8）—— 后端 + AI 应用方向（大二 · 多段实习）
// 每个 month：key / year / month(0-11) / label / title / theme
//            / core / aux / project / leetcodeGoal / modules[]
// 每个 module：name / range / goal / items[]
// 目标：大二暑假拿下第一段实习（中厂暑期优先，大厂日常也试）→ 大三冲大厂暑期转正实习。
// 主线：数据结构(学校) → TS → Node/后端 → LLM → RAG/Agent → Agent 工程化 + 研读开源
// 副线：Python 够用即停（到「字典+文件+函数」就停）；后端 TS/Node 为主、FastAPI 为辅。不加第二门语言，专注 TS/Node。
// 刷题：只用 C++（STL 方言）。题目统一在「数据结构学习地图 DS_MAP」一处，每天 2 新 + 1 旧（约 12 新/周），第一段实习前累计 250+ 题，不刷题海。
// 八股：计网 / OS / 数据库 / Redis 从本月起每周碎化一点，6 月只做收口冲刺。
// 项目：整体提前约 1 个月；每个项目加一个「深度点」（SQL 注入防护 / 重排评估等）进简历。
// 每日节奏：白天看数据结构 → 下午 Python + 小练习 → 晚上 TS 主线 + 数据结构手写/刷题 + 八股碎片。
// ============================================================

const YEAR_MONTHS = [
  {
    key: "2026-09", year: 2026, month: 8, label: "2026.9",
    title: "数据结构收尾 + Python 够用 + TS 起步",
    theme: "学校数据结构快速推进；Python 只学到「会读会改」；TS 开始打底。算法每周稳定刷 5-7 道，本月养成习惯。",
    core: "数据结构 / TS 起步", aux: "Python 够用 / git", project: "LeetCode 30 题",
    leetcodeGoal: 30,
    modules: [
      {
        name: "数据结构（学校课）", range: "全月 · 快速过", goal: "从第 8 节推进到第 13 节",
        items: [
          "树 / 二叉搜索树 / 堆（第 8-10 节）",
          "图的概念与存储（第 12 节）",
          "DFS / BFS / 最小生成树（第 13 节）",
          "每节配套 LeetCode 手写一遍",
        ],
      },
      {
        name: "Python 够用", range: "9.1 – 9.12", goal: "够用即停：到「字典+文件+函数」就停",
        items: [
          "语法快速过（对比 C/C++）",
          "列表 / 字典 / 集合 / 函数",
          "文件读写 + 常用内置模块",
          "每章学完写一个 10 行小脚本（统计词频 / 列表去重）",
        ],
      },
      {
        name: "TS 起步：类型主线（JS 语法顺带学）", range: "9.13 – 9.30", goal: "会写会跑，不是会看",
        items: [
          "环境 & 第一个 .ts：装 Node + tsx，跑通 hello.ts（体会 TS=JS+类型）",
          "基本类型 + 类型推断：number/string/boolean/数组/元组/any/unknown",
          "函数：参数/返回值/可选/默认 + 函数类型",
          "对象 + interface / type：给「学生/商品」写类型",
          "联合类型 + 字面量 + 类型收窄/守卫",
          "class + 继承 + 访问修饰符",
          "泛型 generics：first<T> + 约束",
          "（运行时能力：模块/异步/fetch/文件读写 → 10 月单独成段集中学，不穿插）",
        ],
      },
      {
        name: "git 基础", range: "全月", goal: "版本控制",
        items: [
          "git 常用命令 / 分支 / 合并",
          "远程仓库与推送",
          "GitHub 仓库整理",
        ],
      },
    ],
  },
  {
    key: "2026-10", year: 2026, month: 9, label: "2026.10",
    title: "数据结构收尾 + TS 收尾 + Node 提前",
    theme: "学校数据结构到查找/排序收尾；TS 只补最后一课「泛型」就收工，然后提前进 Node（黑马 4 天课）。八股碎片开始：计网每周啃一点。",
    core: "数据结构 / TS 收尾 / Node", aux: "刷题", project: "LeetCode 30 题",
    leetcodeGoal: 30,
    modules: [
      {
        name: "数据结构（学校课）", range: "10.1 – 10.31", goal: "第 14-25 节收尾",
        items: [
          "查找 / BST / AVL（第 16-17 节）",
          "B 树 / B+ 树 / 散列表（第 18-19 节）",
          "排序：冒泡/插入 → 快排/归并/堆排（第 20-23 节）",
          "外部排序（第 24-25 节）",
        ],
      },
      {
        name: "TS 收尾：泛型（尚硅谷 P19–P20）", range: "10.7 – 10.8", goal: "TS 类型最后一课，学完就收工",
        items: [
          "尚硅谷 P19：属性封装（public / private / readonly，快过）",
          "尚硅谷 P20：泛型 generics（重点，后面 Node/TS 天天见）",
          "TS 类型到此结束，剩下的进 Node",
        ],
      },
      {
        name: "Node 提前起步（黑马 Node 4 天课）", range: "10.9 – 10.21", goal: "跟着黑马 Node 课走完 4 天，一路有视频不瞎搜",
        items: [
          "Day01：初识 Node + fs 文件读写 + path 模块（整理成绩案例）",
          "Day02：模块化 require/module.exports + import/export + http 模块",
          "Day03–04：npm + express 起步（路由 / 中间件 / 接口）",
          "异步补漏：Promise / async-await（黑马 es6 章节，或千锋 P17）",
          "HTML / CSS 快速回顾（够部署展示页即可）",
        ],
      },
      {
        name: "GitHub 上手", range: "10.26 – 10.30", goal: "会托管 / 部署 / 协作，项目①前打好底",
        items: [
          "注册 + 建仓库 + 写 README（Markdown 语法）",
          "git push 到 GitHub + clone / fork / Pull Request 流程",
          "GitHub Pages 部署静态页（把展示页 / 个人主页发上线）",
          "Issues + Actions 入门（自动部署，够用即可）",
          "整理 GitHub 个人主页（profile README），进简历",
        ],
      },
    ],
  },
  {
    key: "2026-11", year: 2026, month: 10, label: "2026.11",
    title: "期中复习占满 → 11.22 起补课 + 六级套卷冲刺",
    theme: "11.1–11.21 全在复习学校科目，CS 一点没推进；11.22 起用 9 天把 Node 异步补漏 + Express + 部署接上，六级从 11.20 起改成「每两天一套整卷」。",
    core: "Node 异步 / Express 起步", aux: "六级套卷", project: "项目① 起步",
    leetcodeGoal: 15,
    modules: [
      {
        name: "期中复习（学校科目）", range: "11.1 – 11.21", goal: "学校考试优先，CS 暂停；六级卷①–② 照常做",
        items: [
          "11.1–11.19：学校科目复习，CS 计划全部暂停",
          "11.20–11.21：复习收尾 + 六级卷①（2021.12）",
          "不补 11 月前半程的 CS 内容，直接 11.22 接主线",
        ],
      },
      {
        name: "Node 异步补漏（压缩版）", range: "11.22 – 11.25", goal: "事件循环 / Promise / async-await 一条线过完",
        items: [
          "事件循环 / 宏任务 / 微任务（执行顺序）",
          "回调地狱 → Promise 链 → async/await 逐层改写",
          "async/await 实战 + Promise.all / race + 错误处理",
        ],
      },
      {
        name: "Express + 部署", range: "11.26 – 11.30", goal: "能写出 CRUD 接口并部署上线",
        items: [
          "Express 起步：服务 / 路由 / 中间件",
          "REST 接口设计 + 完整 CRUD + fetch 自测",
          "部署：Vercel / Cloudflare Workers（拿到公网地址）",
          "（NestJS、MySQL 推迟到做问数系统时再学）",
        ],
      },
    ],
  },
  {
    key: "2026-12", year: 2026, month: 11, label: "2026.12",
    title: "项目① 收尾 + 六级冲刺 + 后端进阶 / 计网 / LLM 起步",
    theme: "上半月一边刷六级套卷一边把项目① 做完上线，12.12 考试；考完转后端进阶（JWT）、计网八股、LLM API 入门，给 1 月问数系统铺路。",
    core: "项目① / 后端进阶 / 计网 / LLM API", aux: "六级冲刺", project: "项目① AI 资讯日报",
    leetcodeGoal: 50,
    modules: [
      {
        name: "项目① AI 资讯日报", range: "12.2 – 12.11", goal: "第一个真正上线的项目",
        items: [
          "需求拆解 + 技术选型（Workers + 定时 + Gemini）",
          "定时抓取资讯源 + 去重",
          "调 Gemini 生成中文摘要",
          "生成静态页 + 部署 GitHub Pages",
          "README + 简历条目（带量化结果）",
        ],
      },
      {
        name: "后端进阶：JWT / 配置", range: "12.13 – 12.18", goal: "鉴权 + 密钥管理",
        items: [
          "JWT 原理：签发 / 校验 / 过期",
          "登录接口 + 鉴权中间件",
          "环境变量 / 配置管理（密钥不进仓库）",
          "部署到 Vercel / Workers secrets",
        ],
      },
      {
        name: "计算机网络", range: "12.20 – 12.25", goal: "八股能开口讲",
        items: [
          "OSI / TCP-IP 分层",
          "TCP 三次握手 / 四次挥手",
          "HTTP 方法 / 状态码 / HTTPS / DNS",
          "串讲：输入 URL 到页面出现",
        ],
      },
      {
        name: "LLM API 入门 + 问数前置", range: "12.27 – 12.31", goal: "会调大模型，为 1 月问数系统铺路",
        items: [
          "调大模型 API（fetch + JSON）",
          "Prompt 设计 + 结构化输出（只返回 JSON）",
          "流式输出 / 限流 / 成本控制",
          "问数前置：自然语言 → SQL 的拆解思路",
        ],
      },
    ],
  },
  {
    key: "2027-01", year: 2027, month: 0, label: "2027.1",
    title: "问数系统② + 开源研读起步（寒假）",
    theme: "寒假集中：把「自然语言转 SQL」问数系统做成旗舰项目，同时开始研读第一个大厂开源项目。",
    core: "问数系统 / 开源研读", aux: "寒假刷题", project: "项目② 问数系统【强烈推荐】",
    leetcodeGoal: 40,
    modules: [
      {
        name: "项目② 大模型问数系统", range: "1.1 – 1.20", goal: "旗舰项目",
        items: [
          "自然语言 → SQL 的 Prompt 设计",
          "后端：FastAPI 或 Node 接 LLM",
          "连数据库执行 SQL + 结果可视化",
          "安全：SQL 注入防护 / 权限（深度点）",
          "写 README + 进简历",
        ],
      },
      {
        name: "开源研读（第一个）", range: "1.21 – 1.31", goal: "跑通源码",
        items: [
          "选一个大厂开源项目（Agent / RAG 方向）",
          "跑通源码 + 读核心模块",
          "写一份读后笔记（面试能讲）",
        ],
      },
    ],
  },
  {
    key: "2027-02", year: 2027, month: 1, label: "2027.2",
    title: "RAG + 知识库③ + 开源研读继续（寒假）",
    theme: "RAG 检索增强 + 向量库，做出知识库问答系统（加深度点：重排 + 评估），并继续开源研读。",
    core: "RAG / 向量库", aux: "刷题 / 开源研读", project: "项目③ 知识库问答",
    leetcodeGoal: 35,
    modules: [
      {
        name: "向量检索基础", range: "2.1 – 2.8", goal: "Embedding",
        items: [
          "Embedding 概念与选型",
          "向量库：FAISS / Chroma / Milvus",
        ],
      },
      {
        name: "RAG 实战", range: "2.9 – 2.18", goal: "检索增强",
        items: [
          "文档切分 / 检索 / 生成全流程",
          "重排 / 引用 / 优化",
          "LangChain / LlamaIndex 入门",
        ],
      },
      {
        name: "项目③ 知识库问答", range: "2.19 – 2.28", goal: "项目",
        items: [
          "做私有知识库问答（语析 / PandaWiki 风格）",
          "多文档 + 来源引用 + 重排/评估（深度点）",
          "写 README + 进简历",
        ],
      },
    ],
  },
  {
    key: "2027-03", year: 2027, month: 2, label: "2027.3",
    title: "Agent 开发 + 项目④ + 投第一段实习",
    theme: "从 LLM 到 Agent：Function Calling + 多智能体编排，做出客服/业务 Agent；本月开始投第一段实习（中厂日常/暑期）。",
    core: "Agent / 工具调用", aux: "刷题 / 投递", project: "项目④ 客服/业务 Agent",
    leetcodeGoal: 30,
    modules: [
      {
        name: "Agent 基础", range: "3.1 – 3.10", goal: "Function Calling",
        items: [
          "Agent 概念 / ReAct",
          "Function Calling / 工具调用",
          "多步推理",
        ],
      },
      {
        name: "多智能体编排", range: "3.11 – 3.20", goal: "LangGraph",
        items: [
          "LangGraph / 多智能体编排",
          "子智能体 / 专家协同",
          "记忆与上下文管理",
        ],
      },
      {
        name: "项目④ 业务 Agent", range: "3.21 – 3.27", goal: "项目",
        items: [
          "闲鱼客服 / 简历投递 Agent 选一",
          "多专家协同 + 上下文对话",
          "写 README + 进简历",
        ],
      },
      {
        name: "投第一段实习", range: "3.28 – 3.31", goal: "简历 + 海投",
        items: [
          "简历初版（2-3 个 AI 项目 + 量化结果）",
          "牛客 / 官网 / 内推投递（中厂优先，大厂日常也试）",
          "笔试准备：算法高频题 + 八股",
        ],
      },
    ],
  },
  {
    key: "2027-04", year: 2027, month: 3, label: "2027.4",
    title: "Agent 工程化 + 研读开源 + 项目⑤",
    theme: "进阶关键月：读大厂开源项目、搞懂 harness/loop，把 Agent 做成工程化产品。",
    core: "Agent 工程化 / 开源研读", aux: "刷题 / 投递", project: "项目⑤ 内容发现 Agent",
    leetcodeGoal: 30,
    modules: [
      {
        name: "Agent 工程化", range: "4.1 – 4.12", goal: "harness / loop",
        items: [
          "Agent 循环机制（GPT-6 Astra Loop）",
          "harness / 评测 / 可观测性",
          "错误处理 / 重试 / 工具沙箱",
        ],
      },
      {
        name: "研读大厂开源（加深）", range: "4.13 – 4.22", goal: "吃透 2-3 个",
        items: [
          "阿里 zg(zvec-grep) 代码检索",
          "TencentDB Agent Memory 记忆方案",
          "WorkBuddy 的 Skill 设计",
          "跑通源码 + 写读后笔记",
        ],
      },
      {
        name: "项目⑤ 内容发现 Agent", range: "4.23 – 4.30", goal: "项目",
        items: [
          "跨平台内容抓取（B站/小红书/知乎）",
          "用户画像 + 主动推送",
          "本地私有运行",
        ],
      },
    ],
  },
  {
    key: "2027-05", year: 2027, month: 4, label: "2027.5",
    title: "后端强化 + 操作系统 + 项目⑥",
    theme: "后端补 Redis/缓存/OS 八股（此前八股碎化的系统化收口），微调(LoRA)够用即可，再做一个多智能体项目。",
    core: "操作系统 / Redis", aux: "八股 / 微调", project: "项目⑥ 文旅/办公 Agent",
    leetcodeGoal: 20,
    modules: [
      {
        name: "操作系统", range: "5.1 – 5.14", goal: "八股",
        items: [
          "进程 / 线程 / 调度",
          "内存管理 / 虚拟内存",
          "死锁 / 进程间通信",
        ],
      },
      {
        name: "后端强化：Redis / 缓存", range: "5.15 – 5.22", goal: "缓存",
        items: [
          "Redis 数据类型 / 持久化",
          "缓存穿透 / 击穿 / 雪崩",
          "分布式锁入门",
        ],
      },
      {
        name: "微调够用 + FastAPI", range: "5.23 – 5.27", goal: "模型服务",
        items: [
          "LoRA 微调入门（够用即可）",
          "FastAPI 封装模型推理服务",
        ],
      },
      {
        name: "项目⑥ 文旅/办公 Agent", range: "5.28 – 5.31", goal: "项目",
        items: [
          "TripStar 文旅 / AI-PPT 选一",
          "多智能体框架（HelloAgents）",
        ],
      },
    ],
  },
  {
    key: "2027-06", year: 2027, month: 5, label: "2027.6",
    title: "算法冲刺 + 八股收口 + 项目深挖",
    theme: "面试硬门槛收口冲刺：LeetCode 高频题 + 各科八股（此前已碎化学过，本月系统收口），项目打磨成简历语言。",
    core: "算法 / 八股", aux: "LeetCode 冲刺", project: "LeetCode 50 题",
    leetcodeGoal: 50,
    modules: [
      {
        name: "数据结构全面复习", range: "6.1 – 6.10", goal: "全部手写",
        items: [
          "链表 / 栈 / 队列",
          "树 / 堆 / 哈希 / 图",
          "排序",
        ],
      },
      {
        name: "算法专题", range: "6.11 – 6.20", goal: "专题突破",
        items: [
          "双指针 / 滑动窗口 / 二分",
          "DFS / BFS / 回溯",
          "动态规划",
        ],
      },
      {
        name: "八股收口 + 项目深挖", range: "6.21 – 6.30", goal: "面试语言",
        items: [
          "Python / TS / ML / Agent 八股",
          "计网 / OS / 数据库 / Node 八股",
          "项目 STAR 话术打磨",
        ],
      },
    ],
  },
  {
    key: "2027-07", year: 2027, month: 6, label: "2027.7",
    title: "项目成型 + 简历 + 部署",
    theme: "把 2-3 个核心项目打磨上线，简历成型，GitHub 整理，为入职/下一段实习做准备。",
    core: "项目打磨 / 简历", aux: "GitHub / 部署", project: "简历 + GitHub 整理",
    leetcodeGoal: 20,
    modules: [
      {
        name: "核心项目打磨", range: "7.1 – 7.15", goal: "上线",
        items: [
          "问数系统 / 知识库 / Agent 项目完善",
          "部署上线（Vercel / Cloudflare）",
          "性能 / 边界 / 亮点整理",
        ],
      },
      {
        name: "简历 + GitHub", range: "7.16 – 7.31", goal: "成型",
        items: [
          "简历：2-3 个 AI 项目 + 量化结果",
          "GitHub README / 项目结构整理",
          "技术博客 / 项目笔记沉淀",
        ],
      },
    ],
  },
  {
    key: "2027-08", year: 2027, month: 7, label: "2027.8",
    title: "第一段实习（大二暑假）进行中 + 复盘",
    theme: "大二暑假 = 第一段实习进行时（中厂暑期 / 大厂日常）。以工作为主，周末复盘补漏，并为秋季冲大厂日常实习做规划。",
    core: "实习 / 复盘", aux: "周末补漏", project: "第一段实习复盘 + 下一段规划",
    leetcodeGoal: 15,
    modules: [
      {
        name: "实习（工作优先）", range: "8.1 – 8.31", goal: "边做边学",
        items: [
          "以实习任务为第一优先级",
          "记录工作中学到的工程/业务经验",
          "积累简历可写的「实习产出」",
        ],
      },
      {
        name: "周末复盘 + 补漏", range: "全月周末", goal: "稳住基本功",
        items: [
          "复习本周遇到的知识盲区",
          "保持每周 3-4 道算法手感",
          "复盘：这段实习哪里没做好、下一段怎么挑",
        ],
      },
      {
        name: "下一段规划", range: "8 月下旬", goal: "冲大厂日常",
        items: [
          "更新简历（加这段实习经历）",
          "梳理秋季大厂日常实习目标 + 内推资源",
        ],
      },
    ],
  },
];

// ============================================================
// 项目完成时间表（Agent 项目 · 按月份）
// 每个 project：no / name / scene / when / level / stack / value / star
// star 为 true 表示「必做 · 强烈推荐」，是进简历的旗舰项目。
// 完整 13 个选题已合并到 10 行：语析/PandaWiki 并入知识库，闲鱼/简历投递并入业务 Agent，
// TripStar/AI-PPT 并入文旅办公，其余单独列出。
// ============================================================

const PROJECTS = [
  { no: 1, name: "AI 资讯日报", scene: "资讯 / 内容", when: "2026.12", level: "必做·入门", stack: "TS · Cloudflare Workers · Gemini API", value: "第一个上线项目，练 TS + 调 API + 部署", star: false },
  { no: 2, name: "大模型问数系统", scene: "数据查询", when: "2027.1", level: "必做·旗舰", stack: "LLM · SQL · FastAPI / Node", value: "自然语言转 SQL，企业高频，简历含金量最高；深度点：SQL 注入防护", star: true },
  { no: 3, name: "知识库问答（RAG）", scene: "知识库 / RAG", when: "2027.1–2", level: "必做·旗舰", stack: "RAG · 向量库 · LangChain", value: "AI 岗最核心的落地能力（语析 / PandaWiki 风格）；深度点：重排 + 来源引用评估", star: true },
  { no: 4, name: "客服 / 业务 Agent", scene: "客服 / 自动化", when: "2027.3", level: "必做", stack: "Agent · Function Calling · LangGraph", value: "闲鱼客服 / 简历投递选一，多专家协同", star: true },
  { no: 5, name: "跨平台内容发现 Agent", scene: "内容推荐", when: "2027.4", level: "必做", stack: "Agent · 爬虫 · 用户画像", value: "结合开源研读，本地私有运行", star: false },
  { no: 6, name: "文旅 / 办公多智能体", scene: "生活 / 办公", when: "2027.5", level: "选做", stack: "HelloAgents · 多智能体", value: "TripStar 文旅 / AI-PPT 选一", star: false },
  { no: 7, name: "通用电商 SaaS 客服", scene: "客服 / SaaS", when: "选做", level: "选做·较难", stack: "多平台对接 · SaaS", value: "淘宝/抖音/拼多多统一客服，量力而行", star: false },
  { no: 8, name: "LLM 影视字幕助手", scene: "音视频", when: "选做", level: "选做", stack: "LLM · 字幕 / 翻译", value: "字幕生成、断句纠错、翻译", star: false },
  { no: 9, name: "AI 营销视频工厂", scene: "音视频", when: "选做", level: "选做", stack: "LLM · 剪辑 / 配音", value: "提示词+素材自动剪辑营销短视频", star: false },
  { no: 10, name: "全流程 AI 影视生产", scene: "音视频", when: "选做", level: "选做·最难", stack: "多模态 · 视频生成", value: "小说→分镜→短剧，最后有余力再做", star: false },
];

// （已移除 LEETCODE_PLAN：刷题题目统一放在下面的「数据结构学习地图」DS_MAP，每节 2-3 道，用 C++。）

// ============================================================
// 数据结构学习地图（25 节 · 按真实课程顺序）—— 刷题唯一入口
// 每个 section：no / part(1|2) / title / points[] / problems[]
// problems 为空表示本节以概念理解与手写为主，暂无直接对应题。
// 刷题规则：跟着「当前节」走，每节挑 2-3 道 problems 用 C++ 手写，不刷题海。
// ============================================================

const DS_MAP = [
  // ===== 第 1 部分 =====
  {
    no: 1, part: 1, title: "数据结构基本认知与必要知识点复习",
    points: [
      "逻辑结构：线性（表 / 栈 / 队列 / 串）与非线性（树 / 图）",
      "存储结构：顺序存储 vs 链式存储",
      "算法五特性：有穷、确定、可行、输入、输出",
      "时间 / 空间复杂度：大 O 记法，常见量级排序",
    ],
    problems: [
      { id: 509, name: "斐波那契数", slug: "fibonacci-number", diff: "简单" },
    ],
  },
  {
    no: 2, part: 1, title: "指针 · 结构体 · 动态内存分配 · 算法时间复杂度",
    points: [
      "指针与指针运算（&、*、指针偏移）",
      "struct 结构体与 typedef",
      "malloc / free 动态内存分配",
      "数组与指针的关系",
    ],
    problems: [
      { id: 27, name: "移除元素", slug: "remove-element", diff: "简单" },
      { id: 344, name: "反转字符串", slug: "reverse-string", diff: "简单" },
    ],
  },
  {
    no: 3, part: 1, title: "顺序表与链表",
    points: [
      "顺序表：随机访问 O(1)，插入删除 O(n)",
      "单链表：结点结构、头插 / 尾插",
      "头结点的作用：统一空表与首元素操作",
      "顺序 vs 链式 的取舍",
    ],
    problems: [
      { id: 27, name: "移除元素", slug: "remove-element", diff: "简单" },
      { id: 203, name: "移除链表元素", slug: "remove-linked-list-elements", diff: "简单" },
      { id: 206, name: "反转链表", slug: "reverse-linked-list", diff: "简单" },
    ],
  },
  {
    no: 4, part: 1, title: "链表应用 · 循环链表",
    points: [
      "循环链表：尾指针指向头",
      "快慢指针：判环 / 找中点",
      "约瑟夫环问题",
    ],
    problems: [
      { id: 141, name: "环形链表", slug: "linked-list-cycle", diff: "简单" },
      { id: 876, name: "链表的中间结点", slug: "middle-of-the-linked-list", diff: "简单" },
      { id: 142, name: "环形链表 II", slug: "linked-list-cycle-ii", diff: "中等" },
    ],
  },
  {
    no: 5, part: 1, title: "双向链表 · 栈 · 队列",
    points: [
      "双向链表：prev + next 指针",
      "栈：LIFO，顺序栈 / 链栈，入栈出栈",
      "队列：FIFO，队头队尾",
      "栈的应用：括号匹配、递归、表达式",
    ],
    problems: [
      { id: 707, name: "设计链表", slug: "design-linked-list", diff: "中等" },
      { id: 20, name: "有效的括号", slug: "valid-parentheses", diff: "简单" },
      { id: 232, name: "用栈实现队列", slug: "implement-queue-using-stacks", diff: "简单" },
      { id: 225, name: "用队列实现栈", slug: "implement-stack-using-queues", diff: "简单" },
    ],
  },
  {
    no: 6, part: 1, title: "循环队列 · 讲题 · 递归",
    points: [
      "循环队列：队满 (rear+1)%n == front",
      "队列元素个数：(rear - front + n) % n",
      "递归三要素：终止条件 / 递推 / 返回",
    ],
    problems: [
      { id: 622, name: "设计循环队列", slug: "design-circular-queue", diff: "中等" },
      { id: 509, name: "斐波那契数", slug: "fibonacci-number", diff: "简单" },
      { id: 70, name: "爬楼梯", slug: "climbing-stairs", diff: "简单" },
    ],
  },
  {
    no: 7, part: 1, title: "表达式求值 · 树开头",
    points: [
      "中缀 → 后缀（栈）",
      "逆波兰表达式求值",
      "树的基本概念：根 / 结点 / 度 / 深度",
    ],
    problems: [
      { id: 150, name: "逆波兰表达式求值", slug: "evaluate-reverse-polish-notation", diff: "中等" },
      { id: 227, name: "基本计算器 II", slug: "basic-calculator-ii", diff: "中等" },
    ],
  },
  {
    no: 8, part: 1, title: "二叉树与遍历",
    points: [
      "二叉树性质：第 i 层最多 2^(i-1) 个结点",
      "前 / 中 / 后序遍历（递归 + 非递归）",
      "层序遍历（队列）",
      "完全二叉树 / 满二叉树",
    ],
    problems: [
      { id: 144, name: "二叉树的前序遍历", slug: "binary-tree-preorder-traversal", diff: "简单" },
      { id: 94, name: "二叉树的中序遍历", slug: "binary-tree-inorder-traversal", diff: "简单" },
      { id: 145, name: "二叉树的后序遍历", slug: "binary-tree-postorder-traversal", diff: "简单" },
      { id: 102, name: "二叉树的层序遍历", slug: "binary-tree-level-order-traversal", diff: "中等" },
    ],
  },
  {
    no: 9, part: 1, title: "遍历结果推导 · 线索二叉树",
    points: [
      "由 前+中 / 中+后 唯一确定二叉树",
      "线索二叉树：利用空指针指向前驱 / 后继",
      "中序线索化",
    ],
    problems: [
      { id: 105, name: "从前序与中序遍历序列构造二叉树", slug: "construct-binary-tree-from-preorder-and-inorder-traversal", diff: "中等" },
      { id: 106, name: "从中序与后序遍历序列构造二叉树", slug: "construct-binary-tree-from-inorder-and-postorder-traversal", diff: "中等" },
      { id: 889, name: "根据前序和后序遍历构造二叉树", slug: "construct-binary-tree-from-preorder-and-postorder-traversal", diff: "中等" },
    ],
  },
  {
    no: 10, part: 1, title: "哈夫曼树 · 树森林与二叉树转换",
    points: [
      "哈夫曼树：带权路径长度 WPL 最小",
      "哈夫曼编码：前缀编码",
      "森林 ↔ 二叉树 的转换",
    ],
    problems: [],
  },
  {
    no: 11, part: 1, title: "树森林二叉树转换 · 层序遍历 · 综合应用题",
    points: [
      "森林 ↔ 二叉树 相互转换",
      "层序遍历变体（按层输出 / 层平均）",
      "N 叉树",
    ],
    problems: [
      { id: 429, name: "N 叉树的层序遍历", slug: "n-ary-tree-level-order-traversal", diff: "中等" },
      { id: 637, name: "二叉树的层平均值", slug: "average-of-levels-in-binary-tree", diff: "简单" },
      { id: 102, name: "二叉树的层序遍历", slug: "binary-tree-level-order-traversal", diff: "中等" },
    ],
  },
  {
    no: 12, part: 1, title: "图基本概念与存储结构",
    points: [
      "图：顶点 / 边 / 有向 / 无向 / 带权",
      "邻接矩阵 vs 邻接表（空间、适用场景）",
      "度 / 入度 / 出度",
    ],
    problems: [
      { id: 1791, name: "找出星型图的中心节点", slug: "find-center-of-star-graph", diff: "简单" },
      { id: 997, name: "找到小镇的法官", slug: "find-the-town-judge", diff: "简单" },
    ],
  },
  {
    no: 13, part: 1, title: "深度优先 · 广度优先 · 最小生成树",
    points: [
      "DFS：递归 / 栈",
      "BFS：队列",
      "最小生成树：Prim / Kruskal",
    ],
    problems: [
      { id: 200, name: "岛屿数量", slug: "number-of-islands", diff: "中等" },
      { id: 733, name: "图像渲染", slug: "flood-fill", diff: "简单" },
      { id: 547, name: "省份数量", slug: "number-of-provinces", diff: "中等" },
    ],
  },
  // ===== 第 2 部分 =====
  {
    no: 14, part: 2, title: "最短路径",
    points: [
      "Dijkstra（非负权，单源）",
      "Floyd（多源）",
      "Bellman-Ford（可处理负权）",
    ],
    problems: [
      { id: 743, name: "网络延迟时间", slug: "network-delay-time", diff: "中等" },
      { id: 787, name: "K 站中转内最便宜的航班", slug: "cheapest-flights-within-k-stops", diff: "中等" },
    ],
  },
  {
    no: 15, part: 2, title: "拓扑排序 · 关键路径",
    points: [
      "AOV 网 → 拓扑排序（入度表）",
      "AOE 网 → 关键路径",
      "入度表 / 队列实现",
    ],
    problems: [
      { id: 207, name: "课程表", slug: "course-schedule", diff: "中等" },
      { id: 210, name: "课程表 II", slug: "course-schedule-ii", diff: "中等" },
    ],
  },
  {
    no: 16, part: 2, title: "顺序查找 · 折半查找 · 二叉排序树",
    points: [
      "顺序查找 O(n)",
      "折半查找 O(logn)（需有序）",
      "BST：左小右大，插入 / 删除",
    ],
    problems: [
      { id: 704, name: "二分查找", slug: "binary-search", diff: "简单" },
      { id: 35, name: "搜索插入位置", slug: "search-insert-position", diff: "简单" },
      { id: 700, name: "二叉搜索树中的搜索", slug: "search-in-a-binary-search-tree", diff: "简单" },
    ],
  },
  {
    no: 17, part: 2, title: "折半查找判定树 · 平衡二叉树 · 题目讲解",
    points: [
      "折半查找判定树",
      "AVL：平衡因子、旋转（LL / RR / LR / RL）",
      "平衡二叉树高度推导",
    ],
    problems: [
      { id: 110, name: "平衡二叉树", slug: "balanced-binary-tree", diff: "简单" },
      { id: 108, name: "将有序数组转换为二叉搜索树", slug: "convert-sorted-array-to-binary-search-tree", diff: "简单" },
    ],
  },
  {
    no: 18, part: 2, title: "B 树与 B+ 树 · 真题解析",
    points: [
      "B 树：多路平衡、阶 m、分裂",
      "B+ 树：数据在叶子、叶子链",
      "与 BST / AVL 的区别",
    ],
    problems: [],
  },
  {
    no: 19, part: 2, title: "散列表 · 真题解析",
    points: [
      "哈希函数、冲突处理（拉链 / 开放定址）",
      "装填因子",
      "平均查找长度 ASL",
    ],
    problems: [
      { id: 1, name: "两数之和", slug: "two-sum", diff: "简单" },
      { id: 242, name: "有效的字母异位词", slug: "valid-anagram", diff: "简单" },
      { id: 49, name: "字母异位词分组", slug: "group-anagrams", diff: "中等" },
      { id: 128, name: "最长连续序列", slug: "longest-consecutive-sequence", diff: "中等" },
    ],
  },
  {
    no: 20, part: 2, title: "简单的排序算法",
    points: [
      "冒泡 / 选择 / 插入 O(n²)",
      "稳定性、是否原地",
      "直接插入 vs 折半插入",
    ],
    problems: [
      { id: 912, name: "排序数组", slug: "sort-an-array", diff: "中等" },
      { id: 283, name: "移动零", slug: "move-zeroes", diff: "简单" },
      { id: 147, name: "对链表进行插入排序", slug: "insertion-sort-list", diff: "中等" },
    ],
  },
  {
    no: 21, part: 2, title: "堆与堆排序",
    points: [
      "堆：大顶堆 / 小顶堆，完全二叉树",
      "建堆 O(n)、堆排 O(nlogn)",
      "优先队列",
    ],
    problems: [
      { id: 215, name: "数组中的第K个最大元素", slug: "kth-largest-element-in-an-array", diff: "中等" },
      { id: 347, name: "前 K 个高频元素", slug: "top-k-frequent-elements", diff: "中等" },
      { id: 703, name: "数据流中的第 K 大元素", slug: "kth-largest-element-in-a-stream", diff: "简单" },
    ],
  },
  {
    no: 22, part: 2, title: "高效的排序算法（希尔 · 归并 · 快速 · 基数）",
    points: [
      "希尔：分组插入",
      "归并：分治、稳定 O(nlogn)",
      "快排：partition、最坏 O(n²)",
      "基数：按位、稳定",
    ],
    problems: [
      { id: 912, name: "排序数组", slug: "sort-an-array", diff: "中等" },
      { id: 148, name: "排序链表", slug: "sort-list", diff: "中等" },
      { id: 215, name: "数组中的第K个最大元素", slug: "kth-largest-element-in-an-array", diff: "中等" },
    ],
  },
  {
    no: 23, part: 2, title: "内部排序真题讲解",
    points: [
      "各排序对比：时间 / 空间 / 稳定",
      "真题综合",
    ],
    problems: [
      { id: 75, name: "颜色分类", slug: "sort-colors", diff: "中等" },
      { id: 912, name: "排序数组", slug: "sort-an-array", diff: "中等" },
    ],
  },
  {
    no: 24, part: 2, title: "外部排序",
    points: [
      "多路归并、败者树",
      "置换-选择排序",
      "归并趟数计算",
    ],
    problems: [],
  },
  {
    no: 25, part: 2, title: "几道查找与排序大题讲解",
    points: [
      "查找 + 排序综合大题",
    ],
    problems: [
      { id: 33, name: "搜索旋转排序数组", slug: "search-in-rotated-sorted-array", diff: "中等" },
      { id: 34, name: "在排序数组中查找元素的第一个和最后一个位置", slug: "find-first-and-last-position-of-element-in-sorted-array", diff: "中等" },
      { id: 4, name: "寻找两个正序数组的中位数", slug: "median-of-two-sorted-arrays", diff: "困难" },
    ],
  },
];

// 当前学到第几节（改这个数字即可，地图会自动高亮「当前」并把前面的标为「已学」）
const DS_CURRENT = 8;

// ============================================================
// 英语专区：六级 + 雅思
// ============================================================

const ENGLISH = [
  {
    key: "cet6",
    title: "大学英语六级 (CET-6)",
    tag: "12.12 考试 · 大厂简历常设门槛 · 目标 550+ 高分",
    advice: [
      "总时间线：12.12 考试倒推——9.21–10.18 打基础（词汇 + 听力 + 阅读入门）→ 10.19–11.19 强化刷真题 + 专项突破 → 11.20–12.11 冲刺：每两天一套完整真题（第一天听力+阅读，第二天写译+复盘）。",
      "每天固定节奏：早背 40 个主题核心词 + 精听 1 段真题听力 + 限时做 1 篇真题阅读 + 作文/翻译轮换（每周 2 篇完整作文 + 2 篇完整翻译），晚上 BBC 六分钟练语感。",
      "词汇：核心 5500 词按主题背（教育/科技/环境…），40 词/天 + 错词复习，用「不背单词 / 墨墨」。",
      "听力：11.20 起跟着「每两天一套卷」走，每套卷听力限时 30 分钟一次做完，错题再逐句精听；周六只做错题精听（30 分钟）。",
      "阅读：先题后文定位，仔细阅读 30 分钟 2 篇、选词填空先标词性、段落匹配扫关键词。",
      "写作：背 3–5 个万能模板 + 三段式，每天的具体作文题目见「逐日计划」，写完用 AI 批改。",
      "翻译：每天具体主题见「逐日计划」，重点积累中国文化词 + 四字格 + 固定搭配。",
      "真题来源：近 5 年真题（2021.12–2026.6，星火 / 华研 / 新东方六级真题均可）；11.20 起每两天一套，正好刷完 10 套到考前。",
    ],
    modules: [
      {
        name: "9 月 · 打基础", range: "9.21 – 9.30", goal: "词汇开背 + 听力/阅读入门",
        items: [
          "词汇：核心词开背，40 词/天，主题式（教育/科技/环境…）",
          "听力：真题精听入门，长对话 + 听力篇章逐句听写",
          "阅读：认识三大题型（选词填空/段落匹配/仔细阅读），先题后文",
          "写作：背 3 个万能模板 + 好句，每天列 1 个三段式提纲",
          "翻译：每天 1 段短句汉译英，积累中国文化词",
        ],
      },
      {
        name: "10 月 · 强化", range: "10.1 – 10.31", goal: "分项刷真题 + 开始完整写译",
        items: [
          "词汇：核心词过半，加真题高频词 + 易混词",
          "听力：每周一套卷逐篇精听，周六重听前半张、周日重听后半张",
          "阅读：限时刷真题（仔细阅读 30 分钟 2 篇 / 选词填空 / 段落匹配）",
          "写作：每周 2 篇完整作文 + AI 批改（具体题目见逐日计划）",
          "翻译：每周 2 篇完整汉译英（中国文化主题）",
        ],
      },
      {
        name: "11 月下 · 套卷冲刺", range: "11.20 – 11.30", goal: "每两天一套整卷",
        items: [
          "节奏：第一天听力 30 分钟 + 阅读 40 分钟（连做）",
          "第二天作文 30 分钟 + 翻译 30 分钟 + 对答案复盘",
          "错题：听力逐句精听、阅读定位复盘、生词进错词本",
          "卷子顺序：2021.12 → 2026.6，越靠近考试用越新的卷",
          "周六不排新卷，只做 30 分钟错题精听",
        ],
      },
      {
        name: "12 月 · 模考收口", range: "12.1 – 12.12", goal: "保持手感 + 考前复盘",
        items: [
          "继续保持每两天一套，最后两套用 2025.12 / 2026.6（最新、最像真考）",
          "12.9–12.11：只看错词本 + 作文模板，不再开新题",
          "12.12 考试日：准考证 / 身份证 / 调频耳机 / 2B 铅笔",
        ],
      },
    ],
    links: [
      { text: "🎧 BBC 6 Minute English（泛听练语感）", url: "https://www.bbc.com/learningenglish/features/6-minute-english" },
      { text: "📱 不背单词（真实语境背词）", url: "https://bbdc.cn/" },
      { text: "📱 墨墨背单词（遗忘曲线复习）", url: "https://www.maimemo.com/" },
      { text: "📄 四六级历年真题（近四年 PDF + 听力音频）", url: "https://zhenti.burningvocabulary.com/" },
      { text: "📚 星火数媒资源库（真题 / 解析 / 听力音频）", url: "https://xinghuoshumei.com.cn/" },
    ],
  },
  {
    key: "ielts",
    title: "雅思 (IELTS)",
    tag: "外派 / 留学用 · 目标 6.5–7.0 · 建议 2027 春首考",
    advice: [
      "时间线：六级 12 月考完 → 2027 年 1–2 月打基础（词汇 + 题型）→ 3–4 月首考（目标 6.5）→ 5–6 月留刷分空间，赶在暑期实习投递（7 月）前拿下分数。",
      "每天学什么（备考期每天约 1–1.5 小时）：精听 30 分钟 + 背 30 个学术词汇 + 口语开口 15 分钟，阅读 / 写作轮换。",
      "目标：外派 / 留学一般 6.5 起，冲 7.0 更稳，口语和写作是多数人短板，务必重点补。",
      "听力：剑桥真题 4–18 精听，重点练地图题、多选题、同义替换。",
      "阅读：限时 60 分钟 3 篇，练定位 + 判断题（True / False / Not Given）。",
      "写作：Task 1（图表）+ Task 2（议论文）都要练，务必找人或用 AI 批改。",
      "口语：Part 1 / 2 / 3 题库逐项过，每天开口 15 分钟并录音自评。",
    ],
    modules: [
      {
        name: "词汇（每日 30 词）", goal: "学术词汇 AWL 550",
        items: ["学术词汇 AWL 550", "话题词汇：教育 / 环境 / 科技", "同义替换积累"],
      },
      {
        name: "听力（每日精听 30 分钟）", goal: "剑桥真题精听",
        items: ["剑桥真题精听", "地图题 + 多选题专项", "整套听力限时（30 分钟）"],
      },
      {
        name: "阅读（每日 1 篇限时）", goal: "限时 60 分钟",
        items: ["限时 60 分钟 3 篇", "定位 + 判断题", "段落匹配 + 填空题"],
      },
      {
        name: "写作（每周 2 篇）", goal: "Task 1 + Task 2",
        items: ["Task 1 图表：线 / 柱 / 饼 / 表", "Task 2 议论文结构", "每周 1 篇 Task1 + 1 篇 Task2", "AI / 老师批改 + 复盘"],
      },
      {
        name: "口语（每日开口 15 分钟）", goal: "题库 + 录音自评",
        items: ["Part 1 常见话题", "Part 2 题库 + 1 分钟准备", "Part 3 展开论述", "每天开口 15 分钟 + 录音自评"],
      },
    ],
  },
];

// ============================================================
// 健身专区：增肌塑形 + 护腰修复
// ============================================================

const FITNESS = [
  {
    key: "gym",
    title: "健身 · 增肌塑形（伏黑甚尔式倒三角）",
    tag: "181cm / 67kg 起步 · 目标 80kg+ · 护腰优先",
    advice: [
      "增重第一：每天 3000–3300 kcal、蛋白 140–160g，3 餐 + 2 加餐；连续两周体重没涨就再加 200–300 kcal。",
      "目标节奏：每周体重 +0.25~0.5kg；卧推 50kg → 3 个月 70kg → 12 个月 90–100kg。",
      "护腰：压腰椎的大重量动作一律避让（杠铃深蹲 / 硬拉 / 大重量俯身划船），改用腿举、高脚杯深蹲、胸靠凳划船。",
      "腰劳损提醒：以下是保守方向；若腰疼急性、或疼麻往下窜到腿脚，先看骨科 / 康复科。",
    ],
    modules: [
      {
        name: "训练分化（14 天循环）", range: "一个部位一天 · 胸→背→肩→腿胸", goal: "胸 / 背 / 肩 / 腿 + 护腰",
        items: [
          "循环：胸 → 背 → 肩 → 腿+胸 → 休 → 胸 → 背 → 肩 → 休 → 胸 → 背 → 肩 → 腿+胸 → 休（周而复始）",
          "胸日：卧推 / 上斜哑铃 / 双杠 / 夹胸",
          "背日：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉",
          "肩日：坐姿推举 / 侧平举 / 后束面拉 / 耸肩",
          "腿+胸日（腿胸同日）：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃",
          "休息日：不训练，只做每日腰修复 + 全身拉伸",
          "固定没空 → 一律休息：周一全天 / 双周周二 / 单周周四",
          "腹：隔天一次，跟训练日走（卷腹 / 悬垂举腿 / 平板支撑 / 侧平板）",
        ],
      },
      {
        name: "每日腰部修复（掰直）", range: "每天 5–8 分钟", goal: "先掰直→活动→强化→放松",
        items: [
          "麦肯基撑起 2×10（掰直核心，越疼越停）",
          "猫牛式 2×10",
          "臀桥 2×15",
          "死虫式 2×8/侧",
          "鸟狗式 2×8/侧",
          "婴儿式 / 跪姿前趴 30s×2",
          "单杠悬垂 15–30s×2",
        ],
      },
      {
        name: "腹 / 核心 finisher", range: "隔天一次（跟训练日）", goal: "每次 5–8 分钟",
        items: [
          "卷腹 3×15",
          "平板支撑 3×30–60s（腰不塌）",
          "死虫式 3×10/侧",
          "鸟狗式 3×10/侧",
          "悬垂举腿 3×12（控制住不甩）",
          "侧平板 3×20–30s/侧",
        ],
      },
      {
        name: "增重营养", range: "每天", goal: "3000+ kcal · 蛋白 140–160g",
        items: [
          "每天 3000–3300 kcal，3 餐 + 2 加餐",
          "蛋白 140–160g：每顿都要有鸡胸 / 鸡蛋 / 奶 / 牛肉 / 鱼",
          "加餐：牛奶 / 花生酱 / 燕麦 / 酸奶 / 鸡蛋",
          "每周晨起空腹称重，看 7 天平均",
        ],
      },
      {
        name: "检验指标 / 里程碑", range: "固定频率", goal: "体重 + 围度 + 力量 + 引体 + 平板 + 照片",
        items: [
          "体重：晨起空腹周均，+0.25~0.5kg/周",
          "围度：胸 / 臂 / 肩 / 腿 / 腰，每月量一次",
          "力量：卧推 / 划船 / 推举 / 腿举记录，每周 +1.25~2.5kg",
          "引体：每月测极限 0→3→8→12→15",
          "平板支撑：每月计时 1→2→3min",
          "照片：正 / 侧 / 背三张，每月同光线",
        ],
      },
    ],
  },
];

// ============================================================
// 每日安排（固定时间表 + 每日任务清单）
// ============================================================

const DAILY = {
  schedule: [
    { time: "早上空闲", title: "背 40 个六级单词", note: "晨起 / 课间碎片时间，用「不背单词 / 墨墨」" },
    { time: "午间 / 课间", title: "六级作文 + 翻译", note: "背作文模板好句 + 练汉译英，当天具体题目见「逐日计划」" },
    { time: "白天", title: "数据结构看 1 节", note: "学校课 / 网课，只「看」这一节，晚上再动手" },
    { time: "下午", title: "Python 看 1 章 + 写 20 分钟", note: "看到「字典+文件+函数」就停；看完立刻写个小脚本" },
    { time: "晚上（整块）", title: "① TS 主线（先）", note: "学 20 分钟 + 写 40 分钟，从装 Node 写第一个 .ts 开始" },
    { time: "晚上（整块）", title: "② 数据结构手写 + C++ 刷题", note: "每天 2 新 + 1 旧（约 12 新/周），用 C++ 刷对应节 2-3 道题" },
    { time: "晚上（收尾）", title: "③ 八股碎片（计网/OS/DB/Redis 轮换）", note: "每周 2-3 次，每次 15 分钟啃一个点，6 月只收口" },
    { time: "晚上（收尾）", title: "④ 复盘 + 每周产出", note: "写笔记、勾任务、日历打卡；每周一份可交付产出（能跑的代码 / 笔记）" },
  ],
  weekend: "周末：把「晚上整块」延长；周六集中复习本周学过的题（按下面的遗忘曲线表），周日补漏 + 完整模块，或加刷 2-3 道新题。每月一次里程碑复盘，对照月度目标查漏。",
  tasks: [
    { id: "words", label: "背 40 个六级单词" },
    { id: "bbc", label: "听 BBC 六分钟英语" },
    { id: "cet-listen", label: "六级精听 1 篇真题听力" },
    { id: "cet-write", label: "六级作文（每周 2 篇完整 + AI 批改，题目见逐日计划）" },
    { id: "cet-trans", label: "六级翻译（每周 2 篇完整 + 每天积累表达）" },
    { id: "ts", label: "写 TS（主线，学 + 写）" },
    { id: "ds", label: "数据结构手写 + C++ 刷当前节 2-3 题" },
    { id: "py", label: "Python 小练习（当天那章）" },
    { id: "bagu", label: "八股碎片（计网/OS/DB/Redis 轮换）" },
    { id: "review", label: "复盘 + 每周产出" },
  ],
};

// ============================================================
// 遗忘曲线复习（艾宾浩斯：学后 1 / 2 / 4 / 7 / 15 天复习）
// ============================================================

const REVIEW = {
  intervals: [
    "当天学完 → 次日复习（间隔 1 天）",
    "第 2 次复习 · 间隔 2 天",
    "第 3 次复习 · 间隔 4 天",
    "第 4 次复习 · 间隔 7 天",
    "第 5 次复习 · 间隔 15 天",
  ],
  week: [
    { day: "周一", review: "（从今天开始）", learn: "新学 2 道题" },
    { day: "周二", review: "复习周一内容（1 天前）", learn: "新学 2 道题" },
    { day: "周三", review: "复习周二（1 天前）+ 周一（2 天前）", learn: "新学 2 道题" },
    { day: "周四", review: "复习周三（1 天前）+ 周二（2 天前）", learn: "新学 2 道题" },
    { day: "周五", review: "复习周四（1 天前）+ 周三（2 天前）+ 周一（4 天前）", learn: "新学 2 道题" },
    { day: "周六", review: "复习周五（1 天前）+ 周四（2 天前）+ 周二（4 天前）", learn: "新学 2 道题" },
    { day: "周日", review: "复习周六（1 天前）+ 周五（2 天前）+ 周三（4 天前）+ 周一（7 天前）", learn: "弹性补漏 / 休整" },
  ],
};

// ============================================================
// 逐日具体计划（全年 12 个月 · 按月份 key 组织，点月份导航即切换）
// 每天：{ date:"M.D", week:"周X", lines:[ {c,label,text} ] } 或 { date, week, rest:"休息说明" }
// c（颜色）: lc=刷题橙 · main=主线蓝 · aux=副线/课业绿 · proj=项目/投递紫 · bagu=八股青 · en=六级绿 · fit=健身红
// 每周六固定休息（rest）。
// ============================================================

const DAILY_PLAN = {
  "2026-09": [
    { date: "9.13", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "二叉树前序遍历 · LC144（C++） + 二叉树的中序遍历 · LC94" },
      { c: "lc", label: "🔁 复习旧题", text: "（暂无旧题 · 先专注新题）" },
      { c: "aux", label: "🐍 Python", text: "字典：统计一句话每个词出现次数" },
      { c: "main", label: "💙 TS", text: "装 Node + tsx，跑通第一个 hello.ts（顺带看 .js 版本，体会 TS=JS+类型）" },
      { c: "proj", label: "🧩 本周综合小项目", text: "装好 Node+tsx，把本周语法（变量/函数/数组）串成一个「命令行问候」小脚本并跑通" },
    ]},
    { date: "9.14", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "二叉树中序遍历 · LC94 + 二叉树的后序遍历 · LC145" },
      { c: "lc", label: "🔁 复习旧题", text: "（暂无旧题 · 先专注新题）" },
      { c: "aux", label: "🐍 Python", text: "字典进阶：写「姓名→分数」查分脚本（增删改查）" },
      { c: "main", label: "💙 TS", text: "TS 变量 let/const + 数组 [] / 对象 {}（把 C++ 的 struct 翻译成 TS 对象）" },
    ]},
    { date: "9.15", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "二叉树后序遍历 · LC145 + 二叉树的层序遍历 · LC102" },
      { c: "lc", label: "🔁 复习旧题", text: "（暂无旧题 · 先专注新题）" },
      { c: "aux", label: "🐍 Python", text: "字典收尾 + 集合 set：列表去重 / 交集差集" },
      { c: "main", label: "💙 TS", text: "TS 函数 function vs 箭头函数 + 默认参数 + 回调（重点）" },
    ]},
    { date: "9.16", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "层序遍历 · LC102（+ 手写三种遍历再一遍） + 二叉树的层平均值 · LC637" },
      { c: "lc", label: "🔁 复习旧题", text: "（暂无旧题 · 先专注新题）" },
      { c: "aux", label: "🐍 Python", text: "函数：写判断素数 / 斐波那契" },
      { c: "main", label: "💙 TS", text: "数组高阶方法 map / filter / find（拿一道 LC 题用 TS 重写）" },
    ]},
    { date: "9.17", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "前+中序构造二叉树 · LC105 + 从中序与后序遍历序列构造二叉树 · LC106" },
      { c: "lc", label: "🔁 复习旧题", text: "（暂无旧题 · 先专注新题）" },
      { c: "aux", label: "🐍 Python", text: "文件读写：读一个 txt 统计词频 top5" },
      { c: "main", label: "💙 TS", text: "对象 + this + class + 继承 extends（语法糖）+ 模块 import / export（Node）" },
    ]},
    { date: "9.18", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "中+后序构造二叉树 · LC106 + 根据前序和后序遍历构造二叉树 · LC889" },
      { c: "lc", label: "🔁 复习旧题", text: "（暂无旧题 · 先专注新题）" },
      { c: "aux", label: "🐍 Python", text: "文件读写：把数据写进文件再读回来（✅ Python 已够用，停）" },
      { c: "main", label: "💙 TS", text: "异步：回调 → Promise → async/await（写读文件例子）" },
    ]},
    { date: "9.19", week: "六", rest: "周六休息：不排学习，出去走走 / 补觉 / 打游戏" },
    { date: "9.20", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "前+后序构造 · LC889（选做）+ 线索二叉树概念 + 从前序与中序遍历序列构造二叉树 · LC105" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.13 学过的：LC144 · LC94" },
      { c: "main", label: "💙 TS", text: "TS 基本类型注解 + 接口 interface：给「学生 / 商品」对象写类型并打印" },
      { c: "proj", label: "🧩 本周综合小项目", text: "给「学生成绩单」写完整 TS 类型（interface + 函数类型 + 泛型），编译 0 报错" },
    ]},
    { date: "9.21", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "第10节 哈夫曼树（概念手写，无题）" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.14 学过的：LC94 · LC145" },
      { c: "main", label: "💙 TS", text: "函数类型 + 可选/默认参数：写个带类型的计算器函数" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "9.22", week: "二", lines: [
      { c: "en", label: "🎧 六级听力", text: "2021.12 卷 Section B 听力篇章×2（逐句听写）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「科技/AI」核心词 40 个 + 复习错词 ｜ 2021.12 卷 仔细阅读 Pass 2（限时 15 分钟）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "作文：『Should College Students Use AI to Finish Homework?（大学生用 AI 完成作业是否可取）』三段式（限时 30 分钟 · 写完用 AI 批改）" },
      { c: "lc", label: "🧱 刷题", text: "N 叉树层序遍历 · LC429 + 二叉树的层平均值 · LC637" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.15 学过的：LC145 · LC102" },
      { c: "main", label: "💙 TS", text: "类 class + 继承 + 类型：写一个类、子类继承并实例化" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "主胸 + 三头 + 腿(护腰版)：卧推 / 上斜哑铃 / 双杠 / 夹胸 + 绳索下压 + 腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥" },
    ]},
    { date: "9.23", week: "三", lines: [
      { c: "en", label: "🎧 六级听力", text: "2022.6 卷 Section C 讲座×1（精听 · 记主旨+细节）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「环境/环保」核心词 40 个 + 复习错词 ｜ 2022.6 卷 选词填空（限时 10 分钟 · 先标词性）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "翻译：汉译英「移动支付」段落（约 150 字 · 限时 30 分钟 · 积累文化词/四字格）" },
      { c: "lc", label: "🧱 刷题", text: "二叉树层平均值 · LC637 + 二叉树的层序遍历 · LC102" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.16 学过的：LC102 · LC637" },
      { c: "main", label: "💙 TS", text: "泛型 generics：写 first<T> 和一个泛型函数" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背 + 二头：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉 + 弯举" },
    ]},
    { date: "9.24", week: "四", lines: [
      { c: "en", label: "🎧 六级听力", text: "2022.12 卷 Section C 讲座×2（精听）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「社会/民生」核心词 40 个 + 复习错词 ｜ 2022.12 卷 段落匹配（限时 12 分钟 · 扫关键词）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "作文提纲：『The Impact of Short Videos on Young People（短视频对年轻人的影响）』列三段式大纲 + 好句 3 句 ｜ 翻译积累：「茶文化」核心表达" },
      { c: "lc", label: "🧱 刷题", text: "星型图中心节点 · LC1791 + 岛屿数量 · LC200" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.17 学过的：LC105 · LC106" },
      { c: "main", label: "💙 TS", text: "联合类型 + 类型守卫：写类型收窄的例子" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "轻恢复：快走 20min + 核心 10min + 全身拉伸" },
    ]},
    { date: "9.25", week: "五", rest: "休息：9.25–9.27 停摆，不排学习任务" },
    { date: "9.26", week: "六", rest: "周六休息：不排 CS 学习；健身照常——次胸 + 中束 + 斜方 + 每日腰修复" },
    { date: "9.27", week: "日", rest: "休息：9.25–9.27 停摆，不排学习任务" },
    { date: "9.28", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "图像渲染 · LC733 + 岛屿数量 · LC200" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.20 学过的：LC889 · LC105" },
      { c: "main", label: "💙 TS", text: "补 异步①：回调 → Promise（写一个读文件 / 定时的 Promise，理解「等结果再往下走」）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "en", label: "🎧 六级听力", text: "2023.6 卷 Section A 长对话 + 听力篇章×1（半套）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「经济/职场」核心词 40 个 + 复习错词 ｜ 2023.6 卷 仔细阅读 Pass 1 + 选词填空（限时 25 分钟）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "翻译：短句汉译英「中国书法」5 句 + 背固定搭配" },
      { c: "lc", label: "🧱 刷题", text: "小镇法官 · LC997 + 图像渲染 · LC733" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.18 学过的：LC106 · LC889" },
      { c: "main", label: "💙 TS", text: "补 异步②：async / await 重写上面的例子（对比 Promise.then 和 async/await 两种写法）" },
    ]},
    { date: "9.29", week: "二", lines: [
      { c: "en", label: "🎧 六级听力", text: "2024.12 卷 Section B 听力篇章×2（逐句听写）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「网络/传媒」核心词 40 个 + 复习错词 ｜ 2024.12 卷 仔细阅读 Pass 2（限时 15 分钟）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "作文：『Online Education: Pros and Cons（在线教育的利弊）』三段式（限时 30 分钟 · 写完用 AI 批改）" },
      { c: "lc", label: "🧱 刷题", text: "省份数量 · LC547 + 腐烂的橘子 · LC994" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.22 学过的：LC429 · LC637" },
      { c: "main", label: "💙 TS", text: "补 模块：import / export，把两个函数拆到两个文件里互相调用跑通" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "主胸 + 三头 + 腿(护腰版)：卧推 / 上斜哑铃 / 双杠 / 夹胸 + 绳索下压 + 腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥" },
      { c: "lc", label: "🧱 刷题", text: "岛屿数量 · LC200 + 腐烂的橘子 · LC994" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.20 学过的：LC889 · LC105" },
      { c: "main", label: "💙 TS", text: "补 文件读写：用 node:fs 读一个 txt → JSON.parse / stringify（为 10 月文件持久化打底）" },
      { c: "proj", label: "🧩 本周综合小项目", text: "迷你练习：写一个 async 函数读文件、统计词频、打印 top5（把异步 + 模块串起来）" },
    ]},
    { date: "9.30", week: "三", lines: [
      { c: "en", label: "🎧 六级听力", text: "2025.6 卷 Section C 讲座×1（精听 · 记主旨+细节）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「心理/情感」核心词 40 个 + 复习错词 ｜ 2025.6 卷 选词填空（限时 10 分钟 · 先标词性）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "翻译：汉译英「四大发明」段落（约 150 字 · 限时 30 分钟 · 积累文化词/四字格）" },
      { c: "lc", label: "🧱 刷题", text: "月底复盘：手写完整结构（反转链表 + 二叉树遍历）" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.23 学过的：LC637 · LC102" },
      { c: "main", label: "💙 TS", text: "迷你收口：跑通「读 JSON → 改 → 写回」小脚本 + 写「我会/不会」清单，进 10 月" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背 + 二头：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉 + 弯举" },
    ]},
  ],
  "2026-10": [
    { date: "10.1", week: "四", lines: [
      { c: "main", label: "💙 TS", text: "补 命令行输入：process.argv 拿参数 + readline 读一行输入（为待办清单「增删改查」做准备）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "10.2", week: "五", lines: [
      { c: "main", label: "💙 TS", text: "补 fetch：调一个公开 JSON 接口（查天气 / 查 IP），把 async/await 真正用起来" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "10.3", week: "六", lines: [
      { c: "main", label: "💙 TS", text: "综合小练：async 读文件统计词频 / 查天气，把异步 + 模块 + 文件读写串起来跑通" },
      { c: "proj", label: "🧩 本周综合小项目", text: "收口小脚本：把 async + 模块 + 文件读写拼成一个能跑的东西，整理进笔记" },
      { c: "fit", label: "💪 训练", text: "次胸 + 中束 + 斜方 + 每日腰修复" },
    ]},
    { date: "10.4", week: "日", rest: "轻量：背 40 个单词 + 回顾本周异步/模块代码，不学新内容" },
    { date: "10.5", week: "一", rest: "轻量：背单词 + 整理本周笔记到 GitHub，不排新学习" },
    { date: "10.6", week: "二", rest: "轻量：背单词 + 重跑一遍本周小工具，不排新学习" },
    { date: "10.7", week: "三", lines: [
      { c: "main", label: "💙 TS", text: "TS 收尾①：尚硅谷 P19 属性封装（public / private / readonly，快过）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "10.8", week: "四", lines: [
      { c: "en", label: "🎧 六级听力", text: "2023.6 卷 Section C 讲座×2（精听）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「社会/民生」核心词 40 个 + 复习错词 ｜ 2023.6 卷 段落匹配（限时 12 分钟 · 扫关键词）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "作文提纲：『The Importance of Physical Exercise（体育锻炼的重要性）』列三段式大纲 + 好句 3 句 ｜ 翻译积累：「教育公平」核心表达" },
      { c: "lc", label: "🧱 刷题", text: "平衡二叉树 · LC110 + 将有序数组转换为二叉搜索树 · LC108" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷假期前最后内容：LC547 · LC994" },
      { c: "main", label: "💙 TS", text: "TS 收尾②：尚硅谷 P20 泛型（重点，写 first<T> + 带约束的泛型函数）" },
      { c: "aux", label: "📚 数据结构", text: "第17节 AVL 旋转（LL/RR/LR/RL）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "轻恢复：快走 20min + 核心 10min + 全身拉伸" },
      { c: "lc", label: "🧱 刷题", text: "二分查找 · LC704 + 二叉搜索树中的搜索 · LC700" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.24 学过的：LC1791 · LC200" },
      { c: "main", label: "🟩 Node", text: "Node Day01 ①：装 Node + 初识 Node（用 node 跑 js）" },
      { c: "aux", label: "📚 数据结构", text: "第16节 顺序查找 / 折半查找 / BST" },
    ]},
    { date: "10.9", week: "五", lines: [
      { c: "en", label: "🎧 六级听力", text: "2023.12 卷 Section A 长对话 + 听力篇章×1（半套）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「经济/职场」核心词 40 个 + 复习错词 ｜ 2023.12 卷 仔细阅读 Pass 1 + 选词填空（限时 25 分钟）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "翻译：短句汉译英「环境保护」5 句 + 背固定搭配" },
      { c: "lc", label: "🧱 刷题", text: "将有序数组转换为二叉搜索树 · LC108 + 验证二叉搜索树 · LC98" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷假期前：LC733 · LC200" },
      { c: "main", label: "🟩 Node", text: "Node Day01 ②：fs 文件读写 + path 路径模块（整理成绩案例）" },
      { c: "aux", label: "📚 数据结构", text: "第18节 B 树 / B+ 树" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩 + 核心：坐姿推举 / 侧平举 / 后束面拉 / 耸肩 + 核心 finisher" },
      { c: "lc", label: "🧱 刷题", text: "搜索插入位置 · LC35 + 二分查找 · LC704" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.28 学过的：LC997 · LC733" },
      { c: "main", label: "🟩 Node", text: "Node Day02 ①：模块化 require/module.exports + import/export" },
      { c: "aux", label: "📚 数据结构", text: "第17节 折半查找判定树 / AVL" },
    ]},
    { date: "10.10", week: "六", rest: "周六休息：不排 CS 学习；健身照常——次胸 + 中束 + 斜方 + 每日腰修复" },
    { date: "10.11", week: "日", lines: [
      { c: "en", label: "🎧 六级听力", text: "整套听力（25 题 · 限时 30 分钟 · 对答案精听错题）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「文化/传统」核心词 40 个 + 复习错词 ｜ 整套阅读（选词填空 + 段落匹配 + 仔细阅读×2 · 限时 40 分钟）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "作文：『How to Live a Low-Carbon Life（如何践行低碳生活）』三段式（限时 30 分钟 · 写完用 AI 批改）" },
      { c: "lc", label: "🧱 刷题", text: "两数之和 · LC1 + 字母异位词分组 · LC49" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷假期前：LC733 · LC200 + LC547 · LC994" },
      { c: "main", label: "🟩 Node", text: "Node Day02 ②：http 模块（建最简 web 服务器）" },
      { c: "aux", label: "📚 数据结构", text: "第19节 散列表 / 哈希冲突" },
      { c: "proj", label: "🧩 本周综合小项目", text: "跟黑马 Day01「整理成绩」案例：fs 读文件 → 算成绩 → 写回" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿(护腰版) + 核心：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 核心 finisher" },
      { c: "lc", label: "🧱 刷题", text: "网络延迟时间 · LC743（Dijkstra） + K 站中转内最便宜的航班 · LC787" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.29 学过的：LC200 · LC994" },
      { c: "main", label: "🟩 Node", text: "Node Day03 ①：npm + 包管理（package.json）" },
      { c: "aux", label: "📚 数据结构", text: "第14节 最短路径" },
      { c: "proj", label: "🧩 本周综合小项目", text: "跟黑马 Day02「时钟 web 服务器」案例：http 模块返回 html" },
    ]},
    { date: "10.12", week: "一", lines: [
      { c: "en", label: "🎧 六级听力", text: "2021.6 卷 Section A 长对话 1（逐句听写）" },
      { c: "lc", label: "🧱 刷题", text: "有效的字母异位词 · LC242 + 最长连续序列 · LC128" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.8 学过的：LC110 · LC108" },
      { c: "main", label: "🟩 Node", text: "Node Day03 ②：express 起步（建服务器 + 路由）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "lc", label: "🧱 刷题", text: "K 站中转内最便宜的航班 · LC787 + 网络延迟时间 · LC743" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.28 学过的：LC733 · LC200" },
      { c: "main", label: "🟩 Node", text: "Node Day04 ①：express 路由 + 中间件" },
      { c: "aux", label: "📚 数据结构", text: "第15节 拓扑排序 / 关键路径" },
    ]},
    { date: "10.13", week: "二", lines: [
      { c: "en", label: "🎧 六级听力", text: "2021.6 卷 Section A 长对话 2（逐句听写）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「网络/传媒」核心词 40 个 + 复习错词 ｜ 2025.6 卷 仔细阅读 Pass 2（限时 15 分钟）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "作文：『The Value of Traditional Culture（传统文化的价值）』三段式（限时 30 分钟 · 写完用 AI 批改）" },
      { c: "lc", label: "🧱 刷题", text: "字母异位词分组 · LC49 + 两数之和 · LC1" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.9 学过的：LC108 · LC98" },
      { c: "main", label: "🟩 Node", text: "Node Day04 ②：express 接口（GET/POST + cors）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "主胸 + 三头 + 腿(护腰版)：卧推 / 上斜哑铃 / 双杠 / 夹胸 + 绳索下压 + 腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥" },
      { c: "lc", label: "🧱 刷题", text: "课程表 · LC207（拓扑排序） + 课程表 II · LC210" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.29 学过的：LC547 · LC994" },
      { c: "main", label: "🟩 Node", text: "异步补漏：Promise / async-await（黑马 es6 章节 / 千锋 P17）" },
      { c: "aux", label: "📚 数据结构", text: "第15节 AOE 网 / 关键路径" },
    ]},
    { date: "10.14", week: "三", lines: [
      { c: "en", label: "🎧 六级听力", text: "2021.6 卷 Section B 听力篇章 1（逐句听写）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「心理/情感」核心词 40 个 + 复习错词 ｜ 2025.12 卷 选词填空（限时 10 分钟 · 先标词性）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "翻译：汉译英「丝绸之路」段落（约 150 字 · 限时 30 分钟 · 积累文化词/四字格）" },
      { c: "lc", label: "🧱 刷题", text: "最长连续序列 · LC128 + 有效的字母异位词 · LC242" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.11 学过的：LC1 · LC49" },
      { c: "main", label: "🟩 Node", text: "综合：用 express 写一个能调的接口，再用 fetch 调通" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背 + 二头：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉 + 弯举" },
      { c: "lc", label: "🧱 刷题", text: "课程表 II · LC210 + 课程表 · LC207" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 9.29 学过的：LC547 · LC994" },
      { c: "main", label: "🟩 Node", text: "复盘 Node Day01–04 + 写「我会/不会」清单" },
    ]},
    { date: "10.15", week: "四", lines: [
      { c: "en", label: "🎧 六级听力", text: "2021.6 卷 Section B 听力篇章 2（逐句听写）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「成长/成功」核心词 40 个 + 复习错词 ｜ 2026.6 卷 段落匹配（限时 12 分钟 · 扫关键词）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "作文提纲：『Never Judge a Book by Its Cover（不以貌取人）』列三段式大纲 + 好句 3 句 ｜ 翻译积累：「长城」核心表达" },
      { c: "lc", label: "🧱 刷题", text: "排序数组 · LC912（手写冒泡 / 插入） + 颜色分类 · LC75" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.8 学过的：LC110 · LC108" },
      { c: "main", label: "🟩 Node", text: "缓冲：重跑黑马 Node 案例（整理成绩 / 时钟）" },
      { c: "aux", label: "📚 数据结构", text: "第20节 简单排序" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "轻恢复：快走 20min + 核心 10min + 全身拉伸" },
    ]},
    { date: "10.16", week: "五", lines: [
      { c: "en", label: "🎧 六级听力", text: "2021.6 卷 Section C 讲座×3（精听 · 记主旨+细节）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「创新/创业」核心词 40 个 + 复习错词 ｜ 2021.6 卷 仔细阅读 Pass 1 + 选词填空（限时 25 分钟）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "翻译：短句汉译英「汉字与汉语热」5 句 + 背固定搭配" },
      { c: "lc", label: "🧱 刷题", text: "移动零 · LC283 + 排序数组 · LC912" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.9 学过的：LC108 · LC98" },
      { c: "main", label: "🟩 Node", text: "缓冲：整理 Node 笔记到 GitHub" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩 + 核心：坐姿推举 / 侧平举 / 后束面拉 / 耸肩 + 核心 finisher" },
    ]},
    { date: "10.17", week: "六", rest: "周六休息：不排 CS 学习；健身照常——次胸 + 中束 + 斜方 + 每日腰修复 ｜ 🎧 重听 2021.6 卷 前半张（Section A 长对话 + Section B 听力篇章 · Q1–15）" },
    { date: "10.18", week: "日", lines: [
      { c: "en", label: "🎧 六级听力", text: "重听 2021.6 卷 后半张（Section C 讲座 · Q16–25）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「国际/热点」核心词 40 个 + 复习错词 ｜ 整套阅读（选词填空 + 段落匹配 + 仔细阅读×2 · 限时 40 分钟）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "作文：『Mobile Payment: Pros and Cons（移动支付的利弊）』三段式（限时 30 分钟 · 写完用 AI 批改）" },
      { c: "lc", label: "🧱 刷题", text: "对链表进行插入排序 · LC147 + 排序链表 · LC148" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.11 学过的：LC1 · LC49" },
      { c: "main", label: "🟩 Node", text: "缓冲：回顾本周 Node，不学新内容" },
      { c: "proj", label: "🧩 本周综合小项目", text: "跟黑马案例：express 起服务 + 一个 JSON 接口" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿(护腰版) + 核心：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 核心 finisher" },
    ]},
    { date: "10.19", week: "一", lines: [
      { c: "en", label: "🎧 六级听力", text: "2021.12 卷 Section A 长对话 1（逐句听写）" },
      { c: "lc", label: "🧱 刷题", text: "数组中的第 K 个最大元素 · LC215（堆） + 数据流中的第 K 大元素 · LC703" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.12 学过的：LC242 · LC128" },
      { c: "main", label: "🟩 Node", text: "缓冲：补漏 + 重跑 express 接口" },
      { c: "aux", label: "📚 数据结构", text: "第21节 堆 / 堆排序" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "10.20", week: "二", lines: [
      { c: "en", label: "🎧 六级听力", text: "2021.12 卷 Section A 长对话 2（逐句听写）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「科技/AI」核心词 40 个 + 复习错词 ｜ 2022.12 卷 仔细阅读 Pass 2（限时 15 分钟）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "作文：『On the Spirit of Innovation（论创新精神）』三段式（限时 30 分钟 · 写完用 AI 批改）" },
      { c: "lc", label: "🧱 刷题", text: "前 K 个高频元素 · LC347 + 数组中的第K个最大元素 · LC215" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.13 学过的：LC49 · LC1" },
      { c: "main", label: "🟩 Node", text: "Node 复盘：写「我会/不会」清单，进 11 月 express 进阶" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "主胸 + 三头 + 腿(护腰版)：卧推 / 上斜哑铃 / 双杠 / 夹胸 + 绳索下压 + 腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥" },
    ]},
    { date: "10.21", week: "三", lines: [
      { c: "en", label: "🎧 六级听力", text: "2021.12 卷 Section B 听力篇章 1（逐句听写）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「环境/环保」核心词 40 个 + 复习错词 ｜ 2023.6 卷 选词填空（限时 10 分钟 · 先标词性）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "翻译：汉译英「乡村振兴」段落（约 150 字 · 限时 30 分钟 · 积累文化词/四字格）" },
      { c: "lc", label: "🧱 刷题", text: "数据流中的第 K 大元素 · LC703 + 前 K 个高频元素 · LC347" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.14 学过的：LC128 · LC242" },
      { c: "main", label: "🟩 Node", text: "缓冲：回顾 Node Day01–04 笔记，不学新内容" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背 + 二头：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉 + 弯举" },
    ]},
    { date: "10.22", week: "四", lines: [
      { c: "en", label: "🎧 六级听力", text: "2021.12 卷 Section B 听力篇章 2（逐句听写）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「社会/民生」核心词 40 个 + 复习错词 ｜ 2023.12 卷 段落匹配（限时 12 分钟 · 扫关键词）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "作文提纲：『How to Bridge the Generation Gap（如何弥合代沟）』列三段式大纲 + 好句 3 句 ｜ 翻译积累：「中华美食」核心表达" },
      { c: "lc", label: "🧱 刷题", text: "排序链表 · LC148（归并） + 对链表进行插入排序 · LC147" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.15 学过的：LC912 · LC75" },
      { c: "main", label: "🟩 Node", text: "缓冲：整理 Node 笔记到 GitHub" },
      { c: "aux", label: "📚 数据结构", text: "第22节 高效排序" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "轻恢复：快走 20min + 核心 10min + 全身拉伸" },
    ]},
    { date: "10.23", week: "五", lines: [
      { c: "en", label: "🎧 六级听力", text: "2021.12 卷 Section C 讲座×3（精听 · 记主旨+细节）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「经济/职场」核心词 40 个 + 复习错词 ｜ 2024.6 卷 仔细阅读 Pass 1 + 选词填空（限时 25 分钟）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "翻译：短句汉译英「中国航天」5 句 + 背固定搭配" },
      { c: "lc", label: "🧱 刷题", text: "颜色分类 · LC75 + 排序数组 · LC912" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.16 学过的：LC283 · LC912" },
      { c: "main", label: "🟩 Node", text: "缓冲：补漏，准备进 11 月" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩 + 核心：坐姿推举 / 侧平举 / 后束面拉 / 耸肩 + 核心 finisher" },
    ]},
    { date: "10.24", week: "六", rest: "周六休息：不排 CS 学习；健身照常——次胸 + 中束 + 斜方 + 每日腰修复 ｜ 🎧 重听 2021.12 卷 前半张（Section A 长对话 + Section B 听力篇章 · Q1–15）" },
    { date: "10.25", week: "日", lines: [
      { c: "en", label: "🎧 六级听力", text: "重听 2021.12 卷 后半张（Section C 讲座 · Q16–25）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「文化/传统」核心词 40 个 + 复习错词 ｜ 整套阅读（选词填空 + 段落匹配 + 仔细阅读×2 · 限时 40 分钟）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "作文：『The Importance of Perseverance（坚持的重要性）』三段式（限时 30 分钟 · 写完用 AI 批改）" },
      { c: "lc", label: "🧱 刷题", text: "搜索旋转排序数组 · LC33 + 寻找旋转排序数组中的最小值 · LC153" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.18 学过的：LC147 · LC148" },
      { c: "main", label: "🟩 Node", text: "缓冲：重跑黑马案例，准备进 11 月" },
      { c: "proj", label: "🧩 本周综合小项目", text: "个人主页展示页：HTML/CSS/Flex/响应式 串成一张能上线的页面" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿(护腰版) + 核心：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 核心 finisher" },
    ]},
    { date: "10.26", week: "一", lines: [
      { c: "en", label: "🎧 六级听力", text: "2022.6 卷 Section A 长对话 1（逐句听写）" },
      { c: "lc", label: "🧱 刷题", text: "在排序数组中查找首末位置 · LC34 + 二分查找 · LC704" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.19 学过的：LC215 · LC703" },
      { c: "main", label: "🟩 Node", text: "缓冲：整理 Node 笔记到 GitHub，准备进 11 月 express 进阶" },
      { c: "main", label: "🌿 GitHub", text: "注册账号 + 建第一个仓库 + git push 本地代码上去" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "10.27", week: "二", lines: [
      { c: "en", label: "🎧 六级听力", text: "2022.6 卷 Section A 长对话 2（逐句听写）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「网络/传媒」核心词 40 个 + 复习错词 ｜ 2025.12 卷 仔细阅读 Pass 2（限时 15 分钟）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "作文：『Internet Security and Personal Privacy（网络安全与个人隐私）』三段式（限时 30 分钟 · 写完用 AI 批改）" },
      { c: "lc", label: "🧱 刷题", text: "两个正序数组的中位数 · LC4 + 在排序数组中查找元素的第一个和最后一个位置 · LC34" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.20 学过的：LC347 · LC215" },
      { c: "main", label: "💙 TS", text: "HTML / CSS 快速回顾①：结构 + 语义标签" },
      { c: "main", label: "🌿 GitHub", text: "写 README（Markdown 语法）+ clone / fork / Pull Request 流程" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "主胸 + 三头 + 腿(护腰版)：卧推 / 上斜哑铃 / 双杠 / 夹胸 + 绳索下压 + 腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥" },
    ]},
    { date: "10.28", week: "三", lines: [
      { c: "en", label: "🎧 六级听力", text: "2022.6 卷 Section B 听力篇章 1（逐句听写）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「心理/情感」核心词 40 个 + 复习错词 ｜ 2026.6 卷 选词填空（限时 10 分钟 · 先标词性）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "翻译：汉译英「孔子与儒家思想」段落（约 150 字 · 限时 30 分钟 · 积累文化词/四字格）" },
      { c: "lc", label: "🧱 刷题", text: "排序综合：手写快排 + 归并" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.21 学过的：LC703 · LC347" },
      { c: "main", label: "💙 TS", text: "HTML / CSS 快速回顾②：Flex + 布局" },
      { c: "main", label: "🌿 GitHub", text: "GitHub Pages 部署静态页（把展示页发上线）" },
      { c: "aux", label: "📚 数据结构", text: "第23节 内部排序真题" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背 + 二头：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉 + 弯举" },
    ]},
    { date: "10.29", week: "四", lines: [
      { c: "en", label: "🎧 六级听力", text: "2022.6 卷 Section B 听力篇章 2（逐句听写）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「成长/成功」核心词 40 个 + 复习错词 ｜ 2021.6 卷 段落匹配（限时 12 分钟 · 扫关键词）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "作文提纲：『What Does Success Mean to You?（成功的意义）』列三段式大纲 + 好句 3 句 ｜ 翻译积累：「中国高铁」核心表达" },
      { c: "lc", label: "🧱 刷题", text: "查找综合：二分 + 哈希各 1 题" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.22 学过的：LC148 · LC147" },
      { c: "main", label: "💙 TS", text: "HTML / CSS 快速回顾③：响应式 + 表单" },
      { c: "main", label: "🌿 GitHub", text: "Issues + Actions 入门（自动部署，够用即可）" },
      { c: "aux", label: "📚 数据结构", text: "第24节 外部排序" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "轻恢复：快走 20min + 核心 10min + 全身拉伸" },
    ]},
    { date: "10.30", week: "五", lines: [
      { c: "en", label: "🎧 六级听力", text: "2022.6 卷 Section C 讲座×3（精听 · 记主旨+细节）" },
      { c: "en", label: "📖 六级词汇·阅读", text: "背「创新/创业」核心词 40 个 + 复习错词 ｜ 2021.12 卷 仔细阅读 Pass 1 + 选词填空（限时 25 分钟）" },
      { c: "en", label: "✍️ 六级写作·翻译", text: "翻译：短句汉译英「移动支付」5 句 + 背固定搭配" },
      { c: "lc", label: "🧱 刷题", text: "月底复盘：排序 + 查找各手写 1 题" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 10.23 学过的：LC75 · LC912" },
      { c: "main", label: "💙 TS", text: "HTML / CSS 回顾④：做一个部署展示页" },
      { c: "main", label: "🌿 GitHub", text: "整理 GitHub 个人主页（profile README）+ 仓库结构" },
      { c: "aux", label: "📚 数据结构", text: "第25节 查找与排序大题" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩 + 核心：坐姿推举 / 侧平举 / 后束面拉 / 耸肩 + 核心 finisher" },
    ]},
    { date: "10.31", week: "六", rest: "周六休息：不排 CS 学习；健身照常——次胸 + 中束 + 斜方 + 每日腰修复 ｜ 🎧 重听 2022.6 卷 前半张（Section A 长对话 + Section B 听力篇章 · Q1–15）" },
  ],
  "2026-11": [
    { date: "11.1", week: "日", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.2", week: "一", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.3", week: "二", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.4", week: "三", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.5", week: "四", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.6", week: "五", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.7", week: "六", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.8", week: "日", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.9", week: "一", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.10", week: "二", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.11", week: "三", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.12", week: "四", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.13", week: "五", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.14", week: "六", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.15", week: "日", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.16", week: "一", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.17", week: "二", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.18", week: "三", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.19", week: "四", lines: [
      { c: "aux", label: "📚 期中复习", text: "学校科目优先，CS 计划暂停（这周都在复习考试）" },
    ]},
    { date: "11.20", week: "五", lines: [
      { c: "en", label: "🎧 六级卷① · 听力+阅读", text: "2021.12 卷：听力 30 分钟 + 阅读 40 分钟（连做不中场，练考场节奏）" },
      { c: "aux", label: "📚 学校科目", text: "期中复习：按科目优先级刷题 / 背重点（CS 计划暂停，11.22 起恢复）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "11.21", week: "六", lines: [
      { c: "en", label: "✍️ 六级卷① · 写译+复盘", text: "2021.12 卷：作文 30 分钟 + 翻译 30 分钟 → 对答案，错题精听/定位，作文丢给 AI 批改，生词进错词本" },
      { c: "aux", label: "📚 学校科目", text: "期中复习最后一天：把明天的科目过一遍，早点睡（明天开始六级卷②）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "11.22", week: "日", lines: [
      { c: "en", label: "🎧 六级卷② · 听力+阅读", text: "2022.6 卷：听力 30 分钟 + 阅读 40 分钟（连做不中场，练考场节奏）" },
      { c: "main", label: "🟩 Node", text: "异步补漏①：事件循环 / 宏任务 / 微任务（setTimeout 与 Promise 的输出顺序）" },
      { c: "proj", label: "🧩 本周综合小项目", text: "把「读文件 → 处理 → 写回」用 Promise 串成一条链，跑通" },
      { c: "lc", label: "🧱 刷题", text: "打家劫舍 · LC198 + 最大子数组和 · LC53" },
      { c: "lc", label: "🔁 复习旧题", text: "（本阶段刚开始 · 先专注新题）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "11.23", week: "一", lines: [
      { c: "en", label: "✍️ 六级卷② · 写译+复盘", text: "2022.6 卷：作文 30 分钟 + 翻译 30 分钟 → 对答案，错题精听/定位，作文丢给 AI 批改，生词进错词本" },
      { c: "main", label: "🟩 Node", text: "异步补漏②：回调地狱 → Promise 链 → async/await，同一段代码逐层改写" },
      { c: "lc", label: "🧱 刷题", text: "不同路径 · LC62 + 打家劫舍 · LC198" },
      { c: "lc", label: "🔁 复习旧题", text: "（本阶段刚开始 · 先专注新题）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "11.24", week: "二", lines: [
      { c: "en", label: "🎧 六级卷③ · 听力+阅读", text: "2022.12 卷：听力 30 分钟 + 阅读 40 分钟（连做不中场，练考场节奏）" },
      { c: "main", label: "🟩 Node", text: "异步补漏③：async/await 实战（读文件 + 定时器 + 网络请求串起来）" },
      { c: "lc", label: "🧱 刷题", text: "全排列 · LC46 + 子集 · LC78" },
      { c: "lc", label: "🔁 复习旧题", text: "（本阶段刚开始 · 先专注新题）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "11.25", week: "三", lines: [
      { c: "en", label: "✍️ 六级卷③ · 写译+复盘", text: "2022.12 卷：作文 30 分钟 + 翻译 30 分钟 → 对答案，错题精听/定位，作文丢给 AI 批改，生词进错词本" },
      { c: "main", label: "🟩 Node", text: "异步补漏④：Promise.all / Promise.race + try/catch 错误处理" },
      { c: "lc", label: "🧱 刷题", text: "组合总和 · LC39 + 全排列 · LC46" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 3 天前：LC198 · LC53" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "11.26", week: "四", lines: [
      { c: "en", label: "🎧 六级卷④ · 听力+阅读", text: "2023.6 卷：听力 30 分钟 + 阅读 40 分钟（连做不中场，练考场节奏）" },
      { c: "main", label: "🟩 Express", text: "Express 起步：装依赖、起服务、路由 + 中间件最小例子" },
      { c: "lc", label: "🧱 刷题", text: "括号生成 · LC22 + 子集 · LC78" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 3 天前：LC62 · LC198" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "11.27", week: "五", lines: [
      { c: "en", label: "✍️ 六级卷④ · 写译+复盘", text: "2023.6 卷：作文 30 分钟 + 翻译 30 分钟 → 对答案，错题精听/定位，作文丢给 AI 批改，生词进错词本" },
      { c: "main", label: "🟩 Express", text: "Express：请求 / 响应对象 + REST 接口设计（GET / POST / PUT / DELETE）" },
      { c: "lc", label: "🧱 刷题", text: "最长回文子串 · LC5 + 编辑距离 · LC72" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 3 天前：LC46 · LC78" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "11.28", week: "六", rest: "周六休息：不排 CS 学习；健身照常——背 + 腹 + 每日腰修复 ｜ 🎧 六级卷③ 错题精听（30 分钟，不算新卷）" },
    { date: "11.29", week: "日", lines: [
      { c: "en", label: "🎧 六级卷⑤ · 听力+阅读", text: "2023.12 卷：听力 30 分钟 + 阅读 40 分钟（连做不中场，练考场节奏）" },
      { c: "main", label: "🟩 Express", text: "完整 CRUD 接口：路由 + body 解析 + 统一错误返回" },
      { c: "proj", label: "🧩 本周综合小项目", text: "Express 版 todo CRUD，写完用 fetch 把每个接口自测一遍" },
      { c: "lc", label: "🧱 刷题", text: "搜索旋转排序数组 · LC33 + 旋转数组最小值 · LC153" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 3 天前：LC39 · LC46" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "11.30", week: "一", lines: [
      { c: "en", label: "✍️ 六级卷⑤ · 写译+复盘", text: "2023.12 卷：作文 30 分钟 + 翻译 30 分钟 → 对答案，错题精听/定位，作文丢给 AI 批改，生词进错词本" },
      { c: "main", label: "🚀 部署", text: "部署：Vercel / Cloudflare Workers 各跑通一个接口，拿到公网地址" },
      { c: "lc", label: "🧱 刷题", text: "两个正序数组的中位数 · LC4 + 搜索旋转排序数组 · LC33" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷 3 天前：LC22 · LC78" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
  ],
  "2026-12": [
    { date: "12.1", week: "二", lines: [
      { c: "en", label: "🎧 六级卷⑥ · 听力+阅读", text: "2024.6 卷：听力 30 分钟 + 阅读 40 分钟（连做不中场，练考场节奏）" },
      { c: "main", label: "🟩 Express", text: "收尾：fetch 调自己的线上接口 + 错误码约定（4xx / 5xx）" },
      { c: "lc", label: "🧱 刷题", text: "两数之和 II - 输入有序数组 · LC167 + 长度最小的子数组 · LC209" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC46 · LC78" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "12.2", week: "三", lines: [
      { c: "en", label: "✍️ 六级卷⑥ · 写译+复盘", text: "2024.6 卷：作文 30 分钟 + 翻译 30 分钟 → 对答案，错题精听/定位，作文丢给 AI 批改，生词进错词本" },
      { c: "proj", label: "🛠 项目①", text: "需求拆解 + 技术选型：Workers + 定时触发 + Gemini 摘要，画一张流程图" },
      { c: "lc", label: "🧱 刷题", text: "字符串的排列 · LC567 + 替换后的最长重复字符 · LC424" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC39 · LC46" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "12.3", week: "四", lines: [
      { c: "en", label: "🎧 六级卷⑦ · 听力+阅读", text: "2024.12 卷：听力 30 分钟 + 阅读 40 分钟（连做不中场，练考场节奏）" },
      { c: "proj", label: "🛠 项目①", text: "Worker 项目初始化 + 定时触发器跑通（先返回假数据上线）" },
      { c: "lc", label: "🧱 刷题", text: "和为 K 的子数组 · LC560 + 四数相加 II · LC454" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC22 · LC78" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "12.4", week: "五", lines: [
      { c: "en", label: "✍️ 六级卷⑦ · 写译+复盘", text: "2024.12 卷：作文 30 分钟 + 翻译 30 分钟 → 对答案，错题精听/定位，作文丢给 AI 批改，生词进错词本" },
      { c: "proj", label: "🛠 项目①", text: "抓取资讯源（RSS / API）+ 设计数据结构（去重靠链接哈希）" },
      { c: "lc", label: "🧱 刷题", text: "合并两个有序链表 · LC21 + 删除链表的倒数第 N 个结点 · LC19" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC5 · LC72" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "12.5", week: "六", rest: "周六休息：不排 CS 学习；健身照常——腿 + 胸 + 每日腰修复 ｜ 🎧 六级卷⑦ 错题精听（30 分钟，不算新卷）" },
    { date: "12.6", week: "日", lines: [
      { c: "en", label: "🎧 六级卷⑧ · 听力+阅读", text: "2025.6 卷：听力 30 分钟 + 阅读 40 分钟（连做不中场，练考场节奏）" },
      { c: "proj", label: "🛠 项目①", text: "调 Gemini 生成中文摘要（限长 + 失败兜底）" },
      { c: "proj", label: "🧩 本周综合小项目", text: "把「抓取 → 摘要 → 存」串成一条流水线，手动跑一次" },
      { c: "lc", label: "🧱 刷题", text: "环形链表 II · LC142 + 重排链表 · LC143" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC33 · LC153" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "12.7", week: "一", lines: [
      { c: "en", label: "✍️ 六级卷⑧ · 写译+复盘", text: "2025.6 卷：作文 30 分钟 + 翻译 30 分钟 → 对答案，错题精听/定位，作文丢给 AI 批改，生词进错词本" },
      { c: "proj", label: "🛠 项目①", text: "生成静态页面 + 部署到 GitHub Pages（手机能打开）" },
      { c: "lc", label: "🧱 刷题", text: "二叉树的最大深度 · LC104 + 翻转二叉树 · LC226" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC4 · LC33" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "12.8", week: "二", lines: [
      { c: "en", label: "🎧 六级卷⑨ · 听力+阅读", text: "2025.12 卷：听力 30 分钟 + 阅读 40 分钟（连做不中场，练考场节奏）" },
      { c: "proj", label: "🛠 项目①", text: "定时任务 + 失败重试 + 去重，跑满 24 小时看稳定性" },
      { c: "lc", label: "🧱 刷题", text: "对称二叉树 · LC101 + 二叉树的直径 · LC543" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC167 · LC209" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "12.9", week: "三", lines: [
      { c: "en", label: "✍️ 六级卷⑨ · 写译+复盘", text: "2025.12 卷：作文 30 分钟 + 翻译 30 分钟 → 对答案，错题精听/定位，作文丢给 AI 批改，生词进错词本" },
      { c: "proj", label: "🛠 项目①", text: "写 README：架构图 + 截图 + 技术栈 + 怎么跑" },
      { c: "lc", label: "🧱 刷题", text: "路径总和 · LC112 + 路径总和 II · LC113" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC567 · LC424" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "12.10", week: "四", lines: [
      { c: "en", label: "🎧 六级卷⑩ · 听力+阅读", text: "2026.6 卷：听力 30 分钟 + 阅读 40 分钟（连做不中场，练考场节奏）" },
      { c: "proj", label: "🛠 项目①", text: "写简历条目：量化结果（每天多少条资讯 / 抓取耗时 / 调用成本）" },
      { c: "lc", label: "🧱 刷题", text: "二叉树的最近公共祖先 · LC236 + 二叉树的右视图 · LC199" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC560 · LC454" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
    ]},
    { date: "12.11", week: "五", lines: [
      { c: "en", label: "✍️ 六级卷⑩ · 写译+复盘", text: "2026.6 卷：作文 30 分钟 + 翻译 30 分钟 → 对答案，错题精听/定位，作文丢给 AI 批改，生词进错词本" },
      { c: "proj", label: "🛠 项目①", text: "上线验收 + 复盘「学到什么 / 卡在哪」；晚上早点睡，明天考试" },
      { c: "lc", label: "🧱 刷题", text: "二叉搜索树中第 K 小的元素 · LC230 + 二叉搜索树的最近公共祖先 · LC235" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC21 · LC19" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "12.12", week: "六", rest: "🏆 六级考试日：上午 9:00 开考（作文 30 + 听力 30 + 阅读 40 + 翻译 30），带齐准考证 / 身份证 / 调频耳机 / 2B 铅笔；考完彻底放空" },
    { date: "12.13", week: "日", lines: [
      { c: "main", label: "🔐 后端进阶", text: "JWT 原理：header / payload / signature，装 jsonwebtoken 跑通签发与校验" },
      { c: "proj", label: "🧩 本周综合小项目", text: "给项目① 加一个「管理接口」并用 token 保护起来" },
      { c: "lc", label: "🧱 刷题", text: "最接近原点的 K 个点 · LC973 + 数据流的中位数 · LC295" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC142 · LC143" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "12.14", week: "一", lines: [
      { c: "main", label: "🔐 后端进阶", text: "JWT 实战：登录接口 → 校验用户名密码 → 下发 token" },
      { c: "lc", label: "🧱 刷题", text: "合并 K 个升序链表 · LC23 + 实现 Trie (前缀树) · LC208" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC104 · LC226" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "12.15", week: "二", lines: [
      { c: "main", label: "🔐 后端进阶", text: "鉴权中间件：没有 token / token 过期分别怎么返回" },
      { c: "lc", label: "🧱 刷题", text: "判断二分图 · LC785 + 所有可能的路径 · LC797" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC101 · LC543" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "12.16", week: "三", lines: [
      { c: "main", label: "🔐 后端进阶", text: "环境变量 / 配置管理：.env 用法 + 密钥绝不进仓库" },
      { c: "lc", label: "🧱 刷题", text: "电话号码的字母组合 · LC17 + 单词搜索 · LC79" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC112 · LC113" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
    ]},
    { date: "12.17", week: "四", lines: [
      { c: "main", label: "🚀 部署", text: "部署：Vercel 环境变量 / Workers secrets，把密钥从代码里挪走" },
      { c: "lc", label: "🧱 刷题", text: "分割回文串 · LC131 + 复原 IP 地址 · LC93" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC236 · LC199" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "12.18", week: "五", lines: [
      { c: "main", label: "🔐 后端进阶", text: "收口：给项目① 全链路加鉴权 + 复测一遍接口" },
      { c: "lc", label: "🧱 刷题", text: "x 的平方根 · LC69 + 搜索二维矩阵 II · LC240" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC230 · LC235" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "12.19", week: "六", rest: "周六休息：不排 CS 学习；健身照常——胸 + 腹 + 每日腰修复（六级考完，第一次真正的休息日）" },
    { date: "12.20", week: "日", lines: [
      { c: "main", label: "🌐 计网", text: "八股①：OSI 七层 / TCP-IP 四层，每层解决什么问题" },
      { c: "proj", label: "🧩 本周综合小项目", text: "画一张「浏览器输入网址 → 页面出现」的完整链路图" },
      { c: "lc", label: "🧱 刷题", text: "使用最小花费爬楼梯 · LC746 + 最小路径和 · LC64" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC973 · LC295" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "12.21", week: "一", lines: [
      { c: "main", label: "🌐 计网", text: "八股②：TCP 三次握手 / 四次挥手，为什么是 3 次和 4 次" },
      { c: "lc", label: "🧱 刷题", text: "打家劫舍 II · LC213 + 删除并获得点数 · LC740" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC23 · LC208" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "12.22", week: "二", lines: [
      { c: "main", label: "🌐 计网", text: "八股③：HTTP 方法 / 常见状态码 / 报文结构" },
      { c: "lc", label: "🧱 刷题", text: "分割等和子集 · LC416 + 完全平方数 · LC279" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC785 · LC797" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "12.23", week: "三", lines: [
      { c: "main", label: "🌐 计网", text: "八股④：HTTPS / TLS 握手 / DNS 解析过程" },
      { c: "lc", label: "🧱 刷题", text: "解码方法 · LC91 + 三角形最小路径和 · LC120" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC17 · LC79" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "12.24", week: "四", lines: [
      { c: "main", label: "🌐 计网", text: "八股⑤：串起来口述「输入 URL 到页面出现」，录一遍音自查" },
      { c: "lc", label: "🧱 刷题", text: "买卖股票的最佳时机 · LC121 + 买卖股票的最佳时机 II · LC122" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC131 · LC93" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "12.25", week: "五", lines: [
      { c: "main", label: "🌐 计网", text: "八股⑥：自测 20 问（计网为主，连带 OS / 数据库各 3 问）" },
      { c: "lc", label: "🧱 刷题", text: "跳跃游戏 · LC55 + 跳跃游戏 II · LC45" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC69 · LC240" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "12.26", week: "六", rest: "周六休息：不排 CS 学习；健身照常——背 + 腹 + 每日腰修复" },
    { date: "12.27", week: "日", lines: [
      { c: "main", label: "🤖 LLM API", text: "入门①：调大模型 API（fetch + JSON），跑通第一次对话" },
      { c: "proj", label: "🧩 本周综合小项目", text: "命令行聊天小工具：能多轮对话 + 记住上下文" },
      { c: "lc", label: "🧱 刷题", text: "合并区间 · LC56 + 无重叠区间 · LC435" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC746 · LC64" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "12.28", week: "一", lines: [
      { c: "main", label: "🤖 LLM API", text: "入门②：Prompt 设计 + 结构化输出（要求模型只返回 JSON）" },
      { c: "lc", label: "🧱 刷题", text: "只出现一次的数字 · LC136 + 比特位计数 · LC338" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC213 · LC740" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "12.29", week: "二", lines: [
      { c: "main", label: "🤖 LLM API", text: "入门③：流式输出 + 错误处理 / 限流 / 成本控制" },
      { c: "lc", label: "🧱 刷题", text: "字符串相乘 · LC43 + 字符串相加 · LC415" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC416 · LC279" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "12.30", week: "三", lines: [
      { c: "main", label: "🤖 问数前置", text: "自然语言 → SQL 的思路：先把问题拆成「表 / 字段 / 条件 / 聚合」" },
      { c: "lc", label: "🧱 刷题", text: "LRU 缓存 · LC146 + O(1) 时间插入、删除和获取随机元素 · LC380" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC91 · LC120" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "12.31", week: "四", lines: [
      { c: "main", label: "🤖 月度复盘", text: "12 月复盘 + 1 月问数系统准备（列需求 / 选库 / 定接口）" },
      { c: "lc", label: "🧱 刷题", text: "跨年复盘：八股 + 算法各挑 2 题自测，本月错题本里标红的闭卷重做一遍" },
      { c: "lc", label: "🔁 复习旧题", text: "回刷一周前：LC121 · LC122" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
  ],
  "2027-01": [
    { date: "1.1", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "两数之和 · LC1 + 三数之和 · LC15" },
      { c: "proj", label: "🛠 问数", text: "项目②：自然语言 → SQL 的 Prompt 设计" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "1.2", week: "六", rest: "周六休息：不排 CS 学习；健身照常——背 + 腹 + 每日腰修复" },
    { date: "1.3", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "无重复字符的最长子串 · LC3" },
      { c: "proj", label: "🛠 问数", text: "后端：FastAPI / Node 接 LLM" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "1.4", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "反转链表 · LC206 + 合并有序链表 · LC21" },
      { c: "proj", label: "🛠 问数", text: "连数据库执行 SQL" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "1.5", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "有效的括号 · LC20 + 最小栈 · LC155" },
      { c: "proj", label: "🛠 问数", text: "结果可视化：表格 / 图表展示" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "1.6", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "二叉树的层序遍历 · LC102" },
      { c: "proj", label: "🛠 问数", text: "安全：SQL 注入防护（深度点）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "1.7", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "验证二叉搜索树 · LC98" },
      { c: "proj", label: "🛠 问数", text: "安全：权限控制" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "1.8", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "爬楼梯 · LC70 + 最大子数组和 · LC53" },
      { c: "proj", label: "🛠 问数", text: "打磨：边界 + 错误处理" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "1.9", week: "六", rest: "周六休息：不排 CS 学习；健身照常——背 + 腹 + 每日腰修复" },
    { date: "1.10", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "最长递增子序列 · LC300" },
      { c: "proj", label: "🛠 问数", text: "问数系统联调：全流程跑通" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "1.11", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "零钱兑换 · LC322" },
      { c: "proj", label: "🛠 问数", text: "上线部署 + 测试" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "1.12", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "全排列 · LC46 + 子集 · LC78" },
      { c: "proj", label: "🛠 问数", text: "写 README + 进简历" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "1.13", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "组合总和 · LC39" },
      { c: "proj", label: "🛠 问数", text: "问数系统复盘：难点 + 亮点" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "1.14", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "括号生成 · LC22" },
      { c: "proj", label: "🛠 问数", text: "问数系统：补测 + 打磨" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "1.15", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "最长回文子串 · LC5" },
      { c: "proj", label: "🛠 问数", text: "问数系统收尾：量化结果写简历" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "1.16", week: "六", rest: "周六休息：不排 CS 学习；健身照常——肩 + 腹 + 每日腰修复" },
    { date: "1.17", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "岛屿数量 · LC200 + 省份数量 · LC547" },
      { c: "proj", label: "🛠 问数", text: "问数系统：补充文档 / 录 demo" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
    ]},
    { date: "1.18", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "课程表 · LC207 + 课程表 II · LC210" },
      { c: "proj", label: "🛠 问数", text: "问数系统：面试话术演练" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "1.19", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "数组中的第 K 大 · LC215" },
      { c: "proj", label: "🛠 问数", text: "问数系统收尾 + 进简历" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "1.20", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "前 K 个高频元素 · LC347" },
      { c: "proj", label: "🛠 问数", text: "项目② 里程碑：完成旗舰项目" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "1.21", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "LRU 缓存 · LC146" },
      { c: "aux", label: "📖 开源", text: "开源研读：选一个大厂项目（Agent / RAG 方向）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "1.22", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "合并 K 个升序链表 · LC23" },
      { c: "aux", label: "📖 开源", text: "跑通源码：环境搭建 + 运行" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "1.23", week: "六", rest: "周六休息：不排 CS 学习；健身照常——肩 + 腹 + 每日腰修复" },
    { date: "1.24", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "搜索旋转排序数组 · LC33" },
      { c: "aux", label: "📖 开源", text: "读核心模块①：入口 / 主流程" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
    ]},
    { date: "1.25", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "在排序数组中查找首末位置 · LC34" },
      { c: "aux", label: "📖 开源", text: "读核心模块②：关键数据结构" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "1.26", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "最小覆盖子串 · LC76" },
      { c: "aux", label: "📖 开源", text: "读核心模块③：核心算法 / 循环" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "1.27", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "滑动窗口最大值 · LC239" },
      { c: "aux", label: "📖 开源", text: "读源码笔记：画流程图" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "1.28", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "接雨水 · LC42" },
      { c: "aux", label: "📖 开源", text: "写读后笔记（面试能讲）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "1.29", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "盛最多水的容器 · LC11" },
      { c: "aux", label: "📖 开源", text: "开源研读复盘 + 笔记整理" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "1.30", week: "六", rest: "周六休息：不排 CS 学习；健身照常——肩 + 腹 + 每日腰修复" },
    { date: "1.31", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "1 月复盘：算法 + 项目各挑 2 题" },
      { c: "aux", label: "📖 开源", text: "1 月复盘：寒假成果盘点" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
  ],
  "2027-02": [
    { date: "2.1", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "两数之和 · LC1 + 三数之和 · LC15" },
      { c: "main", label: "🤖 RAG", text: "Embedding 概念与选型" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "2.2", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "无重复字符的最长子串 · LC3" },
      { c: "main", label: "🤖 RAG", text: "向量库：FAISS / Chroma / Milvus" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "2.3", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "反转链表 · LC206 + 合并有序链表 · LC21" },
      { c: "main", label: "🤖 RAG", text: "向量库实战：存向量 + 检索" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "2.4", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "有效的括号 · LC20 + 最小栈 · LC155" },
      { c: "main", label: "🤖 RAG", text: "向量检索基础收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "2.5", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "二叉树的层序遍历 · LC102" },
      { c: "main", label: "🤖 RAG", text: "向量检索阶段复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "2.6", week: "六", rest: "周六休息：不排 CS 学习；健身照常——腿 + 胸 + 腹 + 每日腰修复" },
    { date: "2.7", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "验证二叉搜索树 · LC98 + 最近公共祖先 · LC236" },
      { c: "main", label: "🤖 RAG", text: "文档切分 / 检索 / 生成全流程" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "2.8", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "爬楼梯 · LC70 + 最大子数组和 · LC53" },
      { c: "main", label: "🤖 RAG", text: "文档切分：chunk 策略" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "2.9", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "最长递增子序列 · LC300" },
      { c: "main", label: "🤖 RAG", text: "检索：召回 + 相似度" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "2.10", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "零钱兑换 · LC322" },
      { c: "main", label: "🤖 RAG", text: "生成：拼接上下文 + 回答" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "2.11", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "全排列 · LC46 + 子集 · LC78" },
      { c: "main", label: "🤖 RAG", text: "重排 / 引用 / 优化（深度点）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "2.12", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "组合总和 · LC39" },
      { c: "main", label: "🤖 RAG", text: "LangChain / LlamaIndex 入门" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "2.13", week: "六", rest: "周六休息：不排 CS 学习；健身照常——腿 + 胸 + 腹 + 每日腰修复" },
    { date: "2.14", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "括号生成 · LC22" },
      { c: "main", label: "🤖 RAG", text: "LangChain 实战：搭一个检索链" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "2.15", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "最长回文子串 · LC5" },
      { c: "main", label: "🤖 RAG", text: "RAG 实战收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "2.16", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "岛屿数量 · LC200" },
      { c: "main", label: "🤖 RAG", text: "RAG 阶段复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "2.17", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "省份数量 · LC547" },
      { c: "main", label: "🤖 RAG", text: "项目③ 规划：私有知识库问答" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "2.18", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "课程表 · LC207" },
      { c: "main", label: "🤖 RAG", text: "项目③：搭框架 + 数据准备" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "2.19", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "数组中的第 K 大 · LC215" },
      { c: "main", label: "🤖 RAG", text: "项目③：多文档 + 来源引用" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "2.20", week: "六", rest: "周六休息：不排 CS 学习；健身照常——每日腰修复" },
    { date: "2.21", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "前 K 个高频元素 · LC347" },
      { c: "main", label: "🤖 RAG", text: "项目③：重排 + 评估（深度点）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "2.22", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "LRU 缓存 · LC146" },
      { c: "main", label: "🤖 RAG", text: "项目③：联调 + 测试" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "2.23", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "合并 K 个升序链表 · LC23" },
      { c: "main", label: "🤖 RAG", text: "项目③：上线部署" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "2.24", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "搜索旋转排序数组 · LC33" },
      { c: "main", label: "🤖 RAG", text: "项目③：写 README + 进简历" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "2.25", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "最小覆盖子串 · LC76" },
      { c: "main", label: "🤖 RAG", text: "项目③：复盘 + 量化结果" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "2.26", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "滑动窗口最大值 · LC239" },
      { c: "main", label: "🤖 RAG", text: "项目③ 收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
    ]},
    { date: "2.27", week: "六", rest: "周六休息：不排 CS 学习；健身照常——每日腰修复" },
    { date: "2.28", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "2 月复盘：算法 + RAG 各挑 2 题" },
      { c: "main", label: "🤖 RAG", text: "2 月复盘：准备 3 月 Agent" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
  ],
  "2027-03": [
    { date: "3.1", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "两数之和 · LC1 + 三数之和 · LC15" },
      { c: "main", label: "🤖 Agent", text: "Agent 概念 / ReAct" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "3.2", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "无重复字符的最长子串 · LC3" },
      { c: "main", label: "🤖 Agent", text: "Function Calling / 工具调用" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "3.3", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "反转链表 · LC206 + 合并有序链表 · LC21" },
      { c: "main", label: "🤖 Agent", text: "Function Calling 实战：写一个工具调用" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "3.4", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "有效的括号 · LC20 + 最小栈 · LC155" },
      { c: "main", label: "🤖 Agent", text: "多步推理：ReAct 循环" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "3.5", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "二叉树的层序遍历 · LC102" },
      { c: "main", label: "🤖 Agent", text: "Agent 基础收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
    ]},
    { date: "3.6", week: "六", rest: "周六休息：不排 CS 学习；健身照常——每日腰修复" },
    { date: "3.7", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "验证二叉搜索树 · LC98 + 最近公共祖先 · LC236" },
      { c: "main", label: "🤖 Agent", text: "Agent 基础阶段复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "3.8", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "爬楼梯 · LC70 + 最大子数组和 · LC53" },
      { c: "main", label: "🤖 Agent", text: "多智能体编排：LangGraph" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "3.9", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "最长递增子序列 · LC300" },
      { c: "main", label: "🤖 Agent", text: "LangGraph 实战：搭一条流程" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "3.10", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "零钱兑换 · LC322" },
      { c: "main", label: "🤖 Agent", text: "子智能体 / 专家协同" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "3.11", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "全排列 · LC46 + 子集 · LC78" },
      { c: "main", label: "🤖 Agent", text: "多智能体实战：专家分工" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "3.12", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "组合总和 · LC39" },
      { c: "main", label: "🤖 Agent", text: "记忆与上下文管理" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "3.13", week: "六", rest: "周六休息：不排 CS 学习；健身照常——胸 + 每日腰修复" },
    { date: "3.14", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "括号生成 · LC22" },
      { c: "main", label: "🤖 Agent", text: "多智能体阶段复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "3.15", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "最长回文子串 · LC5" },
      { c: "main", label: "🤖 Agent", text: "多智能体收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "3.16", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "岛屿数量 · LC200" },
      { c: "main", label: "🤖 Agent", text: "Agent 阶段复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "3.17", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "省份数量 · LC547" },
      { c: "main", label: "🤖 Agent", text: "Agent 阶段收口" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "3.18", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "课程表 · LC207" },
      { c: "main", label: "🤖 Agent", text: "项目④ 规划：客服 / 业务 Agent" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "3.19", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "数组中的第 K 大 · LC215" },
      { c: "main", label: "🤖 Agent", text: "项目④：选型（闲鱼客服 / 简历投递）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "3.20", week: "六", rest: "周六休息：不排 CS 学习；健身照常——胸 + 每日腰修复" },
    { date: "3.21", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "前 K 个高频元素 · LC347" },
      { c: "main", label: "🤖 Agent", text: "项目④：搭框架 + 工具定义" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "3.22", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "LRU 缓存 · LC146" },
      { c: "main", label: "🤖 Agent", text: "项目④：多专家协同" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "3.23", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "合并 K 个升序链表 · LC23" },
      { c: "main", label: "🤖 Agent", text: "项目④：上下文对话" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "3.24", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "搜索旋转排序数组 · LC33" },
      { c: "main", label: "🤖 Agent", text: "项目④：联调 + 测试" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "3.25", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "最小覆盖子串 · LC76" },
      { c: "main", label: "🤖 Agent", text: "项目④：上线 + README" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "3.26", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "滑动窗口最大值 · LC239" },
      { c: "main", label: "🤖 Agent", text: "项目④：写简历条目" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "3.27", week: "六", rest: "周六休息：不排 CS 学习；健身照常——胸 + 每日腰修复" },
    { date: "3.28", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "接雨水 · LC42" },
      { c: "proj", label: "🎯 投递", text: "简历初版：2-3 个 AI 项目 + 量化结果" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "3.29", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "盛最多水的容器 · LC11" },
      { c: "proj", label: "🎯 投递", text: "牛客 / 官网 / 内推投递（中厂优先）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "3.30", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "爬楼梯 · LC70 + 最长递增子序列 · LC300" },
      { c: "proj", label: "🎯 投递", text: "笔试准备：算法高频题 + 八股" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "3.31", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "3 月复盘：算法 + Agent 各挑 2 题" },
      { c: "proj", label: "🎯 投递", text: "3 月复盘：投递情况 + 面试准备" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
  ],
  "2027-04": [
    { date: "4.1", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "两数之和 · LC1 + 三数之和 · LC15" },
      { c: "main", label: "🤖 Agent工程", text: "Agent 循环机制（harness / loop）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "4.2", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "无重复字符的最长子串 · LC3" },
      { c: "main", label: "🤖 Agent工程", text: "harness / 评测 / 可观测性" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "4.3", week: "六", rest: "周六休息：不排 CS 学习；健身照常——背 + 每日腰修复" },
    { date: "4.4", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "反转链表 · LC206 + 合并有序链表 · LC21" },
      { c: "main", label: "🤖 Agent工程", text: "错误处理 / 重试" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "4.5", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "有效的括号 · LC20 + 最小栈 · LC155" },
      { c: "main", label: "🤖 Agent工程", text: "工具沙箱 / 安全" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "4.6", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "二叉树的层序遍历 · LC102" },
      { c: "main", label: "🤖 Agent工程", text: "Agent 工程化实战：搭一个 loop" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
    ]},
    { date: "4.7", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "验证二叉搜索树 · LC98" },
      { c: "main", label: "🤖 Agent工程", text: "可观测性：日志 / 追踪" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "4.8", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "爬楼梯 · LC70 + 最大子数组和 · LC53" },
      { c: "main", label: "🤖 Agent工程", text: "Agent 工程化收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "4.9", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "最长递增子序列 · LC300" },
      { c: "main", label: "🤖 Agent工程", text: "Agent 工程化阶段复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "4.10", week: "六", rest: "周六休息：不排 CS 学习；健身照常——背 + 每日腰修复" },
    { date: "4.11", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "零钱兑换 · LC322" },
      { c: "aux", label: "📖 开源", text: "研读：阿里 zg(zvec-grep) 代码检索" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "4.12", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "全排列 · LC46 + 子集 · LC78" },
      { c: "aux", label: "📖 开源", text: "研读：zg 代码检索核心" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "4.13", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "组合总和 · LC39" },
      { c: "aux", label: "📖 开源", text: "研读：TencentDB Agent Memory 记忆方案" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "4.14", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "括号生成 · LC22" },
      { c: "aux", label: "📖 开源", text: "研读：Memory 记忆方案核心" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
    ]},
    { date: "4.15", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "最长回文子串 · LC5" },
      { c: "aux", label: "📖 开源", text: "研读：WorkBuddy 的 Skill 设计" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "4.16", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "岛屿数量 · LC200" },
      { c: "aux", label: "📖 开源", text: "研读：Skill 设计核心" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "4.17", week: "六", rest: "周六休息：不排 CS 学习；健身照常——背 + 每日腰修复" },
    { date: "4.18", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "省份数量 · LC547" },
      { c: "aux", label: "📖 开源", text: "研读：跑通源码 + 写读后笔记" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "4.19", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "课程表 · LC207" },
      { c: "aux", label: "📖 开源", text: "研读：读后笔记整理" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "4.20", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "数组中的第 K 大 · LC215" },
      { c: "aux", label: "📖 开源", text: "开源研读复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "4.21", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "前 K 个高频元素 · LC347" },
      { c: "aux", label: "📖 开源", text: "研读收尾：吃透 2-3 个" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "4.22", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "LRU 缓存 · LC146" },
      { c: "aux", label: "📖 开源", text: "研读阶段复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "4.23", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "合并 K 个升序链表 · LC23" },
      { c: "proj", label: "🛠 项目⑤", text: "内容发现 Agent：跨平台内容抓取" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "4.24", week: "六", rest: "周六休息：不排 CS 学习；健身照常——肩 + 每日腰修复" },
    { date: "4.25", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "搜索旋转排序数组 · LC33" },
      { c: "proj", label: "🛠 项目⑤", text: "B站 / 小红书 / 知乎抓取" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "4.26", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "最小覆盖子串 · LC76" },
      { c: "proj", label: "🛠 项目⑤", text: "用户画像 + 主动推送" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "4.27", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "滑动窗口最大值 · LC239" },
      { c: "proj", label: "🛠 项目⑤", text: "本地私有运行" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "4.28", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "接雨水 · LC42" },
      { c: "proj", label: "🛠 项目⑤", text: "联调 + 测试" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "4.29", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "盛最多水的容器 · LC11" },
      { c: "proj", label: "🛠 项目⑤", text: "上线 + README + 简历" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "4.30", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "4 月复盘：算法 + 开源各挑 2 题" },
      { c: "proj", label: "🛠 项目⑤", text: "4 月复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
  ],
  "2027-05": [
    { date: "5.1", week: "六", rest: "周六休息：不排 CS 学习；健身照常——肩 + 每日腰修复" },
    { date: "5.2", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "两数之和 · LC1 + 三数之和 · LC15" },
      { c: "bagu", label: "🧠 OS", text: "进程 / 线程 / 调度" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "5.3", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "无重复字符的最长子串 · LC3" },
      { c: "bagu", label: "🧠 OS", text: "进程 / 线程区别 + 上下文切换" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "5.4", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "反转链表 · LC206 + 合并有序链表 · LC21" },
      { c: "bagu", label: "🧠 OS", text: "内存管理 / 虚拟内存" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "5.5", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "有效的括号 · LC20 + 最小栈 · LC155" },
      { c: "bagu", label: "🧠 OS", text: "死锁 / 进程间通信" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "5.6", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "二叉树的层序遍历 · LC102" },
      { c: "bagu", label: "🧠 OS", text: "OS 八股过一遍：高频题自测" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "5.7", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "验证二叉搜索树 · LC98" },
      { c: "bagu", label: "🧠 OS", text: "OS 收口：错题 + 重点复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "5.8", week: "六", rest: "周六休息：不排 CS 学习；健身照常——肩 + 每日腰修复" },
    { date: "5.9", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "爬楼梯 · LC70 + 最大子数组和 · LC53" },
      { c: "bagu", label: "🧠 OS", text: "OS 阶段复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "5.10", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "最长递增子序列 · LC300" },
      { c: "bagu", label: "🧠 Redis", text: "Redis 数据类型 / 持久化" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "5.11", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "零钱兑换 · LC322" },
      { c: "bagu", label: "🧠 Redis", text: "缓存穿透 / 击穿 / 雪崩" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "5.12", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "全排列 · LC46 + 子集 · LC78" },
      { c: "bagu", label: "🧠 Redis", text: "分布式锁入门" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "5.13", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "组合总和 · LC39" },
      { c: "bagu", label: "🧠 Redis", text: "Redis 收口：高频题自测" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "5.14", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "括号生成 · LC22" },
      { c: "bagu", label: "🧠 Redis", text: "后端强化阶段复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "5.15", week: "六", rest: "周六休息：不排 CS 学习；健身照常——腿 + 胸 + 每日腰修复" },
    { date: "5.16", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "最长回文子串 · LC5" },
      { c: "main", label: "🧪 微调", text: "LoRA 微调入门（够用即可）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "5.17", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "岛屿数量 · LC200" },
      { c: "main", label: "🧪 微调", text: "FastAPI 封装模型推理服务" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "5.18", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "省份数量 · LC547" },
      { c: "main", label: "🧪 微调", text: "模型服务：接口 + 调用" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "5.19", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "课程表 · LC207" },
      { c: "main", label: "🧪 微调", text: "微调阶段复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "5.20", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "数组中的第 K 大 · LC215" },
      { c: "main", label: "🧪 微调", text: "微调 + FastAPI 收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "5.21", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "前 K 个高频元素 · LC347" },
      { c: "main", label: "🧪 微调", text: "模型服务阶段复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "5.22", week: "六", rest: "周六休息：不排 CS 学习；健身照常——腿 + 胸 + 每日腰修复" },
    { date: "5.23", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "LRU 缓存 · LC146" },
      { c: "proj", label: "🛠 项目⑥", text: "文旅 / 办公 Agent：选型（TripStar / AI-PPT）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "5.24", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "合并 K 个升序链表 · LC23" },
      { c: "proj", label: "🛠 项目⑥", text: "多智能体框架（HelloAgents）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "5.25", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "搜索旋转排序数组 · LC33" },
      { c: "proj", label: "🛠 项目⑥", text: "搭框架 + 核心功能" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "5.26", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "最小覆盖子串 · LC76" },
      { c: "proj", label: "🛠 项目⑥", text: "联调 + 测试" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "5.27", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "滑动窗口最大值 · LC239" },
      { c: "proj", label: "🛠 项目⑥", text: "上线 + README" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "5.28", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "接雨水 · LC42" },
      { c: "proj", label: "🛠 项目⑥", text: "写简历条目" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "5.29", week: "六", rest: "周六休息：不排 CS 学习；健身照常——每日腰修复" },
    { date: "5.30", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "盛最多水的容器 · LC11" },
      { c: "proj", label: "🛠 项目⑥", text: "项目⑥ 复盘 + 收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "5.31", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "5 月复盘：算法 + 后端各挑 2 题" },
      { c: "proj", label: "🛠 项目⑥", text: "5 月复盘：准备 6 月冲刺" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
  ],
  "2027-06": [
    { date: "6.1", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "链表专题：反转 LC206 + 合并 LC21 + 环 LC141" },
      { c: "bagu", label: "📚 八股", text: "数据结构全面复习：链表 / 栈 / 队列" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "6.2", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "链表专题：删除倒数 LC19 + 两数相加 LC2 + LRU LC146" },
      { c: "bagu", label: "📚 八股", text: "数据结构：栈 / 队列应用" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "6.3", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "栈专题：括号 LC20 + 最小栈 LC155 + 每日温度 LC739" },
      { c: "bagu", label: "📚 八股", text: "数据结构：树 / 堆" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "6.4", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "树专题：遍历 LC94/102 + 验证 LC98" },
      { c: "bagu", label: "📚 八股", text: "数据结构：哈希 / 图" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "6.5", week: "六", rest: "周六休息：不排 CS 学习；健身照常——每日腰修复" },
    { date: "6.6", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "树专题：构造 LC105/106 + 公共祖先 LC236" },
      { c: "bagu", label: "📚 八股", text: "数据结构：排序" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "6.7", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "图专题：岛屿 LC200 + 省份 LC547 + 拓扑 LC207" },
      { c: "bagu", label: "📚 八股", text: "数据结构全面复习收口" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "6.8", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "双指针专题：三数之和 LC15 + 盛水 LC11 + 移动零 LC283" },
      { c: "bagu", label: "📚 八股", text: "数据结构：手写链表 / 二叉树" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "6.9", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "双指针专题：接雨水 LC42 + 环形链表II LC142" },
      { c: "bagu", label: "📚 八股", text: "数据结构：手写快排 / 堆排" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "6.10", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "滑动窗口：LC3 + LC76 + LC438" },
      { c: "bagu", label: "📚 八股", text: "数据结构阶段复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "6.11", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "滑动窗口 + 二分：LC239 + LC704" },
      { c: "bagu", label: "📚 八股", text: "算法专题：双指针 / 滑动窗口 / 二分" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "6.12", week: "六", rest: "周六休息：不排 CS 学习；健身照常——每日腰修复" },
    { date: "6.13", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "二分专题：LC33 + LC34 + LC153" },
      { c: "bagu", label: "📚 八股", text: "算法专题：二分" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "6.14", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "DFS/BFS：LC200 + LC733 + LC994" },
      { c: "bagu", label: "📚 八股", text: "算法专题：DFS / BFS" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "6.15", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "回溯：LC46 + LC78 + LC39 + LC22" },
      { c: "bagu", label: "📚 八股", text: "算法专题：回溯" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "6.16", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "动态规划：LC70 + LC53 + LC300" },
      { c: "bagu", label: "📚 八股", text: "算法专题：动态规划（一）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "6.17", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "动态规划：LC322 + LC1143 + LC198" },
      { c: "bagu", label: "📚 八股", text: "算法专题：动态规划（二）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "6.18", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "动态规划：LC5 + LC62 + LC72" },
      { c: "bagu", label: "📚 八股", text: "算法专题：动态规划收口" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "6.19", week: "六", rest: "周六休息：不排 CS 学习；健身照常——胸 + 腹 + 每日腰修复" },
    { date: "6.20", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "贪心：LC55 + LC45 + LC763" },
      { c: "bagu", label: "📚 八股", text: "算法专题收口 + 复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "6.21", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "堆/优先队列：LC215 + LC347 + LC23" },
      { c: "bagu", label: "📚 八股", text: "Python / TS / ML / Agent 八股" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "6.22", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "哈希：LC1 + LC242 + LC49 + LC128" },
      { c: "bagu", label: "📚 八股", text: "计网 / OS / 数据库 / Node 八股" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "6.23", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "高频综合：LRU LC146 + 三数之和 LC15" },
      { c: "bagu", label: "📚 八股", text: "八股收口：错题重刷" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "6.24", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "高频综合：接雨水 LC42 + 最小覆盖 LC76" },
      { c: "bagu", label: "📚 八股", text: "项目 STAR 话术打磨①" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
    ]},
    { date: "6.25", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "高频综合：岛屿 LC200 + 最长递增 LC300" },
      { c: "bagu", label: "📚 八股", text: "项目 STAR 话术打磨②" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "6.26", week: "六", rest: "周六休息：不排 CS 学习；健身照常——胸 + 腹 + 每日腰修复" },
    { date: "6.27", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "高频综合：中位数 LC4 + 搜索旋转 LC33" },
      { c: "bagu", label: "📚 八股", text: "项目 STAR 话术打磨③" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "6.28", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "高频综合：K 大 LC215 + 括号 LC22" },
      { c: "bagu", label: "📚 八股", text: "面试语言：项目深挖" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "6.29", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "6 月冲刺复盘：错题重刷 3 题" },
      { c: "bagu", label: "📚 八股", text: "八股收口 + 项目深挖复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "6.30", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "6 月复盘：算法 + 八股查漏" },
      { c: "bagu", label: "📚 八股", text: "6 月复盘：准备 7 月项目成型" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
    ]},
  ],
  "2027-07": [
    { date: "7.1", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "两数之和 · LC1 + 三数之和 · LC15" },
      { c: "proj", label: "🛠 项目", text: "核心项目打磨：问数系统完善" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "7.2", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "无重复字符的最长子串 · LC3" },
      { c: "proj", label: "🛠 项目", text: "问数系统：性能 / 边界 / 亮点" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "7.3", week: "六", rest: "周六休息：不排 CS 学习；健身照常——胸 + 腹 + 每日腰修复" },
    { date: "7.4", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "反转链表 · LC206 + 合并有序链表 · LC21" },
      { c: "proj", label: "🛠 项目", text: "知识库问答：完善 + 亮点" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "7.5", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "有效的括号 · LC20 + 最小栈 · LC155" },
      { c: "proj", label: "🛠 项目", text: "Agent 项目：完善 + 亮点" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "7.6", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "二叉树的层序遍历 · LC102" },
      { c: "proj", label: "🛠 项目", text: "项目部署上线（Vercel / Cloudflare）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "7.7", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "验证二叉搜索树 · LC98" },
      { c: "proj", label: "🛠 项目", text: "项目部署收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "7.8", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "爬楼梯 · LC70 + 最大子数组和 · LC53" },
      { c: "proj", label: "🛠 项目", text: "项目打磨收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "7.9", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "最长递增子序列 · LC300" },
      { c: "proj", label: "🛠 项目", text: "项目复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "7.10", week: "六", rest: "周六休息：不排 CS 学习；健身照常——背 + 腹 + 每日腰修复" },
    { date: "7.11", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "零钱兑换 · LC322" },
      { c: "proj", label: "🛠 项目", text: "项目打磨收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "7.12", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "全排列 · LC46 + 子集 · LC78" },
      { c: "proj", label: "🛠 项目", text: "项目打磨阶段复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "7.13", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "组合总和 · LC39" },
      { c: "proj", label: "🛠 项目", text: "项目打磨收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "7.14", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "括号生成 · LC22" },
      { c: "proj", label: "🛠 项目", text: "项目成型里程碑" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "7.15", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "最长回文子串 · LC5" },
      { c: "proj", label: "🛠 项目", text: "核心项目打磨收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "7.16", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "岛屿数量 · LC200" },
      { c: "proj", label: "📄 简历", text: "简历：2-3 个 AI 项目 + 量化结果" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "7.17", week: "六", rest: "周六休息：不排 CS 学习；健身照常——背 + 腹 + 每日腰修复" },
    { date: "7.18", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "省份数量 · LC547" },
      { c: "proj", label: "📄 简历", text: "简历：项目经历润色" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "7.19", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "课程表 · LC207" },
      { c: "proj", label: "📄 简历", text: "GitHub README / 项目结构整理" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "7.20", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "数组中的第 K 大 · LC215" },
      { c: "proj", label: "📄 简历", text: "GitHub 整理" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "7.21", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "前 K 个高频元素 · LC347" },
      { c: "proj", label: "📄 简历", text: "技术博客 / 项目笔记沉淀" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "7.22", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "LRU 缓存 · LC146" },
      { c: "proj", label: "📄 简历", text: "简历初版完成" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "7.23", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "合并 K 个升序链表 · LC23" },
      { c: "proj", label: "📄 简历", text: "简历打磨：找内推 / 前辈看" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "7.24", week: "六", rest: "周六休息：不排 CS 学习；健身照常——背 + 腹 + 每日腰修复" },
    { date: "7.25", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "搜索旋转排序数组 · LC33" },
      { c: "proj", label: "📄 简历", text: "简历定稿" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "7.26", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "最小覆盖子串 · LC76" },
      { c: "proj", label: "📄 简历", text: "GitHub 收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "7.27", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "滑动窗口最大值 · LC239" },
      { c: "proj", label: "📄 简历", text: "博客 / 笔记沉淀" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "7.28", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "接雨水 · LC42" },
      { c: "proj", label: "📄 简历", text: "简历 + GitHub 成型" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "7.29", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "盛最多水的容器 · LC11" },
      { c: "proj", label: "📄 简历", text: "简历收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "7.30", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "7 月复盘：算法 + 项目各挑 2 题" },
      { c: "proj", label: "📄 简历", text: "7 月复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "7.31", week: "六", rest: "周六休息：不排 CS 学习；健身照常——肩 + 腹 + 每日腰修复" },
  ],
  "2027-08": [
    { date: "8.1", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "两数之和 · LC1 + 三数之和 · LC15" },
      { c: "main", label: "💼 实习", text: "实习任务为第一优先级" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
    ]},
    { date: "8.2", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "无重复字符的最长子串 · LC3" },
      { c: "main", label: "💼 实习", text: "记录工作中学到的工程 / 业务经验" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "8.3", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "反转链表 · LC206 + 合并有序链表 · LC21" },
      { c: "main", label: "💼 实习", text: "积累简历可写的「实习产出」" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "8.4", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "有效的括号 · LC20 + 最小栈 · LC155" },
      { c: "main", label: "💼 实习", text: "实习：边做边学" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "8.5", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "二叉树的层序遍历 · LC102" },
      { c: "main", label: "💼 实习", text: "实习：本周工程经验记录" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "8.6", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "验证二叉搜索树 · LC98" },
      { c: "main", label: "💼 实习", text: "实习：周复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "8.7", week: "六", rest: "周六休息：不排 CS 学习；健身照常——肩 + 腹 + 每日腰修复" },
    { date: "8.8", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "爬楼梯 · LC70 + 最大子数组和 · LC53" },
      { c: "aux", label: "📝 周末补漏", text: "复习本周遇到的知识盲区" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "腿 + 胸：腿举 / 高脚杯深蹲 / 腿屈伸 / 腿弯举 / 臀桥 + 卧推 / 上斜哑铃" },
    ]},
    { date: "8.9", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "最长递增子序列 · LC300" },
      { c: "main", label: "💼 实习", text: "实习任务优先" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "8.10", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "零钱兑换 · LC322" },
      { c: "main", label: "💼 实习", text: "记录工程 / 业务经验" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "8.11", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "全排列 · LC46 + 子集 · LC78" },
      { c: "main", label: "💼 实习", text: "积累实习产出" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "8.12", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "组合总和 · LC39" },
      { c: "main", label: "💼 实习", text: "实习边做边学" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "8.13", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "括号生成 · LC22" },
      { c: "main", label: "💼 实习", text: "实习周复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
    ]},
    { date: "8.14", week: "六", rest: "周六休息：不排 CS 学习；健身照常——肩 + 腹 + 每日腰修复" },
    { date: "8.15", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "最长回文子串 · LC5" },
      { c: "aux", label: "📝 周末补漏", text: "保持每周 3-4 道算法手感" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "8.16", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "岛屿数量 · LC200" },
      { c: "main", label: "💼 实习", text: "实习任务优先" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "8.17", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "省份数量 · LC547" },
      { c: "main", label: "💼 实习", text: "记录工程 / 业务经验" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "8.18", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "课程表 · LC207" },
      { c: "main", label: "💼 实习", text: "积累实习产出" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "8.19", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "数组中的第 K 大 · LC215" },
      { c: "main", label: "💼 实习", text: "实习边做边学" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "8.20", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "前 K 个高频元素 · LC347" },
      { c: "main", label: "💼 实习", text: "实习周复盘" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "8.21", week: "六", rest: "周六休息：不排 CS 学习；健身照常——腿 + 胸 + 腹 + 每日腰修复" },
    { date: "8.22", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "LRU 缓存 · LC146" },
      { c: "aux", label: "📝 周末补漏", text: "复习本周知识盲区" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "8.23", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "合并 K 个升序链表 · LC23" },
      { c: "main", label: "💼 实习", text: "实习任务优先" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "8.24", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "搜索旋转排序数组 · LC33" },
      { c: "main", label: "💼 实习", text: "记录工程 / 业务经验" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "胸：卧推 / 上斜哑铃 / 双杠 / 夹胸" },
    ]},
    { date: "8.25", week: "三", lines: [
      { c: "lc", label: "🧱 刷题", text: "最小覆盖子串 · LC76" },
      { c: "main", label: "💼 实习", text: "积累实习产出" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "背：引体 / 胸靠凳划船 / 高位下拉 / 绳索划船 / 面拉" },
      { c: "fit", label: "💪 腹", text: "腹：卷腹 / 悬垂举腿 / 平板支撑 / 侧平板（隔天一次，跟训练日走）" },
    ]},
    { date: "8.26", week: "四", lines: [
      { c: "lc", label: "🧱 刷题", text: "滑动窗口最大值 · LC239" },
      { c: "proj", label: "🎯 规划", text: "更新简历（加这段实习经历）" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "8.27", week: "五", lines: [
      { c: "lc", label: "🧱 刷题", text: "接雨水 · LC42" },
      { c: "proj", label: "🎯 规划", text: "梳理秋季大厂日常实习目标 + 内推资源" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
      { c: "fit", label: "💪 训练", text: "肩：坐姿推举 / 侧平举 / 后束面拉 / 耸肩" },
    ]},
    { date: "8.28", week: "六", rest: "周六休息：不排 CS 学习；健身照常——腿 + 胸 + 腹 + 每日腰修复" },
    { date: "8.29", week: "日", lines: [
      { c: "lc", label: "🧱 刷题", text: "8 月复盘：算法手感保持 2 题" },
      { c: "aux", label: "📝 复盘", text: "这段实习哪里没做好、下一段怎么挑" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "8.30", week: "一", lines: [
      { c: "lc", label: "🧱 刷题", text: "保持每周 3-4 道算法手感" },
      { c: "proj", label: "🎯 规划", text: "下一段实习规划收尾" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
    { date: "8.31", week: "二", lines: [
      { c: "lc", label: "🧱 刷题", text: "8 月复盘 + 年度收口" },
      { c: "proj", label: "🎯 规划", text: "8 月复盘：冲大厂日常实习" },
      { c: "fit", label: "💪 腰修复", text: "每日腰修复：麦肯基撑起→猫牛→臀桥→死虫→鸟狗→婴儿式→悬垂（5–8 分钟）" },
    ]},
  ],
};

// ============================================================
// 学习进度总览（科目进度条 · 备注起始时间）
// 每个 skill：id / emoji / name / color(进度条颜色) / start(起始时间)
//            / end(截止时间，空 = 无明确截止) / note(一句话说明)
//            / src + 对应数据源：
//              - src:"ds"        → 数据结构，进度 = DS_CURRENT / DS_MAP 节数
//              - src:"mods"      → 按月模块，mods:[ [月份key, 模块下标], ... ]
//              - src:"problems"  → 刷题，进度 = 地图里已勾题 / 总题数
//              - src:"en"        → 英语，en:"cet6" / "ielts"
// 想加新科目：照抄一行，src 选对数据源即可。
// ============================================================

const SKILLS = [
  // —— 语言与基础（9–10 月）——
  { id: "ds",   emoji: "🧱", name: "数据结构",   color: "#ff9f0a", start: "2026.9.1",  end: "",            note: "学校课 · 25 节地图 · 6 月全面复习", src: "ds" },
  { id: "py",   emoji: "🐍", name: "Python",     color: "#34c759", start: "2026.9.1",  end: "2026.9.18",   note: "够用即停（到字典+文件+函数）", src: "mods", mods: [["2026-09", 1]] },
  { id: "ts",   emoji: "💙", name: "TypeScript", color: "#0071e3", start: "2026.9.13", end: "2026.10.8",   note: "主线 · 类型到此收工", src: "mods", mods: [["2026-09", 2], ["2026-10", 1]] },
  { id: "git",  emoji: "🌿", name: "git",        color: "#5856d6", start: "2026.9.1",  end: "",            note: "版本控制", src: "mods", mods: [["2026-09", 3]] },
  { id: "github", emoji: "🐙", name: "GitHub",  color: "#24292f", start: "2026.10.26", end: "",            note: "仓库 / README / PR / Pages 部署", src: "mods", mods: [["2026-10", 3]] },
  // —— 后端（11–12 月）——
  { id: "node", emoji: "⚙️", name: "Node + Express", color: "#30b0c7", start: "2026.10.9",  end: "",        note: "后端主线 · 部署上线", src: "mods", mods: [["2026-10", 2], ["2026-11", 1], ["2026-11", 2]] },
  { id: "sec",  emoji: "🔐", name: "后端进阶",   color: "#af52de", start: "2026.12.13", end: "",            note: "JWT 鉴权 / 环境变量 / 部署", src: "mods", mods: [["2026-12", 1]] },
  { id: "net",  emoji: "🌐", name: "计算机网络", color: "#ff2d55", start: "2026.12.20", end: "",            note: "八股 · TCP / HTTP / DNS", src: "mods", mods: [["2026-12", 2]] },
  { id: "llm",  emoji: "🤖", name: "LLM API",    color: "#0a84ff", start: "2026.12.27", end: "",            note: "调大模型 · Prompt · 结构化输出", src: "mods", mods: [["2026-12", 3]] },
  // —— AI 主线（2027.1–4 月）——
  { id: "oss",  emoji: "📚", name: "开源研读",   color: "#8e8e93", start: "2027.1.21", end: "",            note: "跑通大厂 Agent / RAG 源码", src: "mods", mods: [["2027-01", 1], ["2027-04", 1]] },
  { id: "rag",  emoji: "🔍", name: "RAG / 向量库", color: "#ff9f0a", start: "2027.2.1",  end: "",          note: "Embedding · 检索 · 重排", src: "mods", mods: [["2027-02", 0], ["2027-02", 1]] },
  { id: "agent", emoji: "🧠", name: "Agent 开发", color: "#5856d6", start: "2027.3.1",  end: "",            note: "Function Calling · 多智能体", src: "mods", mods: [["2027-03", 0], ["2027-03", 1]] },
  { id: "agent-eng", emoji: "⚡", name: "Agent 工程化", color: "#30b0c7", start: "2027.4.1", end: "",        note: "harness / loop / 评测", src: "mods", mods: [["2027-04", 0]] },
  // —— 强化与收口（2027.5 月）——
  { id: "os",   emoji: "🖥️", name: "操作系统",   color: "#ff9500", start: "2027.5.1",  end: "",            note: "八股 · 进程 / 内存 / 死锁", src: "mods", mods: [["2027-05", 0]] },
  { id: "redis", emoji: "💾", name: "Redis / 缓存", color: "#ff3b30", start: "2027.5.15", end: "",          note: "缓存穿透 / 击穿 / 雪崩", src: "mods", mods: [["2027-05", 1]] },
  { id: "ft",   emoji: "🎛️", name: "微调 + FastAPI", color: "#34c759", start: "2027.5.23", end: "",         note: "LoRA 入门 · 模型服务", src: "mods", mods: [["2027-05", 2]] },
  // —— 全程 & 英语 ——
  { id: "lc",   emoji: "🔥", name: "刷题 / 算法", color: "#ff3b30", start: "2026.9.13", end: "",            note: "全程 · 只用 C++ · 跟地图每节 2-3 道", src: "problems" },
  { id: "en6",  emoji: "🌍", name: "英语六级",   color: "#0071e3", start: "2026.9.1",  end: "2026.12",     note: "目标 550+ · 每日固定任务", src: "en", en: "cet6" },
  { id: "ielts", emoji: "🎓", name: "雅思",      color: "#af52de", start: "2027.1.1",  end: "",            note: "目标 6.5–7.0 · 2027 春首考", src: "en", en: "ielts" },
];

// ============================================================
// 版本 / 更新日志（每次大更新记一笔，最新在最上面）
// 想看历史改动就翻这里；想加新版本，照抄一行放在数组最前面即可。
// ============================================================

const VERSIONS = [
  { v: "v11", date: "2026-12-01", title: "12 月刷题改成「每天全新题 + 一周前回刷」", desc: "原来 12 月很多天在重复同一对题（12.13 与 12.15 都是 LC46·LC78，12.21 与 12.22 都是 LC207·LC210，12.23 与 12.24 都是 LC215·LC347），等于新题没往前走。改成 27 个学习日每天 2 道全新题、全月 52 道互不重复（也不和 9–11 月刷过的重），按「双指针 → 栈 / 哈希 → 链表 → 二叉树 → 堆 → 图 → 回溯 → 二分 → 动规 → 贪心 → 位运算 → 设计题」推进；旧题全部挪到「🔁 复习旧题」，每次回刷正好一周前那一对，卡在遗忘曲线上。12 月刷题目标 25 → 50。" },
  { v: "v10", date: "2026-11-20", title: "期中复习后重排 11–12 月 + 六级改套卷冲刺", desc: "11.1–11.21 因学校期中复习，CS 内容全部未完成；11.22 起用 9 天压缩补上 Node 异步 + Express + 部署，项目① 挪到 12 月上半月做完上线。六级从 11.20 起改为「每两天一套完整真题」（第一天听力+阅读，第二天写译+对答案复盘），按 2021.12 → 2026.6 顺序刷到 12.11，12.12 考试。后端进阶 / 计网 / LLM API 压缩到 12.13 之后；2027 年 1 月计划暂不动。" },
  { v: "v9", date: "2026-11-02", title: "健身分化改「一个部位一天」", desc: "训练分化从「胸背肩腿/胸背肩整组练」改为「一个部位一天」：胸→背→肩→腿+胸→休→胸→背→肩→休→胸→背→肩→腿+胸→休 的 14 天循环，从 11.3 起由胸开始；没空日（周一/双周周二/单周周四）仍休息；腹隔天一次跟训练日走。" },
  { v: "v8", date: "2026-11-02", title: "健身改隔天循环 + 固定没空日", desc: "训练分化从「每周 5 练 2 休」改为「6 天循环：胸背肩腿（腿胸同日）→ 休 → 胸背肩 → 休 → 胸背肩腿 → 休」；固定没空日一律休息（周一全天 / 双周周二 / 单周周四）；腹隔天一次跟训练日走。从 11.2 起重排逐日计划。" },
  { v: "v7", date: "2026-10-08", title: "六级听力重排：一周一套卷", desc: "听力从散点刷改为「每周一套真题」，从 10.12（周一）起按 2021.6 顺序往后刷：周一~周五逐篇精听（长对话/篇章/讲座），周六重听前半张、周日重听后半张。" },
  { v: "v0", date: "2026-08-29", title: "网站初版", desc: "AI 向学习计划 + 每日安排（时间表 / 任务清单）+ 英语专区上线。" },
  { v: "v1", date: "2026-09-06", title: "主线改版 + 苹果风视觉", desc: "主线改为 Agent 工程化 + 后端（TS 为主）；新增项目完成时间表；整体苹果风视觉。" },
  { v: "v2", date: "2026-09-15", title: "逐日计划全年 12 个月", desc: "逐日具体计划从只有 9 月扩展到全年 12 个月，每天带具体刷题题目；点上方月份即可切换对应月份的逐日计划；TS 起步前前置 JS 速成。" },
  { v: "v3", date: "2026-09-20", title: "逐日计划加入六级", desc: "逐日具体计划 9.21–12 月底每天加一条「🌍 六级」（背 40 词 + 精听 + 作文/翻译，随阶段推进到冲刺模考），周六休息日跳过。" },
  { v: "v4", date: "2026-09-21", title: "新增健身专区 + 健身进逐日计划", desc: "新增「💪 健身专区」（训练分化 / 每日腰部修复 / 核心 / 增重营养 / 检验指标）；逐日计划 9.21 起每天加「腰修复 + 当日训练」两条，周六休息并入健身提示。" },
  { v: "v5", date: "2026-09-24", title: "逐日计划加重：刷题 2 新 + 1 旧", desc: "逐日计划 9–12 月刷题从每天 1 道加到「2 新 + 1 旧」（每天补一道同专题伴生题 + 一条按遗忘曲线复习旧题）；TS 主线保留每天语法点，每周日加一条「综合小项目」串起本周内容。" },
  { v: "v6", date: "2026-10-08", title: "TS 收尾 + Node 提前 + 英语去重", desc: "TS 主线收尾=泛型（尚硅谷 P19–P20）；后端主线提前，10 月进 Node（黑马 4 天课），11 月改为异步+事件循环补漏；逐日计划英语任务去重，每天只保留一组六级（听力/词汇/写作）。" },
];

// ============================================================
// LeetCode 题号 → slug 补充表（逐日计划里点题跳转用）
// 数据结构地图（DS_MAP）里已带 slug 的题会自动复用，这里只补地图没覆盖到的题号。
// 题号顺序按数字排，方便查找。
// ============================================================

const LC_SLUG_EXTRA = {
  2: "add-two-numbers",
  3: "longest-substring-without-repeating-characters",
  5: "longest-palindromic-substring",
  11: "container-with-most-water",
  15: "3sum",
  19: "remove-nth-node-from-end-of-list",
  21: "merge-two-sorted-lists",
  22: "generate-parentheses",
  23: "merge-k-sorted-lists",
  39: "combination-sum",
  42: "trapping-rain-water",
  45: "jump-game-ii",
  46: "permutations",
  53: "maximum-subarray",
  55: "jump-game",
  62: "unique-paths",
  72: "edit-distance",
  76: "minimum-window-substring",
  78: "subsets",
  98: "validate-binary-search-tree",
  146: "lru-cache",
  153: "find-minimum-in-rotated-sorted-array",
  155: "min-stack",
  198: "house-robber",
  236: "lowest-common-ancestor-of-a-binary-tree",
  239: "sliding-window-maximum",
  300: "longest-increasing-subsequence",
  322: "coin-change",
  438: "find-all-anagrams-in-a-string",
  739: "daily-temperatures",
  763: "partition-labels",
  994: "rotting-oranges",
  1143: "longest-common-subsequence",
};
