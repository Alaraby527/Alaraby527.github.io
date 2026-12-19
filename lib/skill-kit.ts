// 没有单独写方法论卡片、直接固化成可执行 Skill 的工具（求职线）
// 大部分属于 AI PM SkillKit（ai-pm-skills），ai-pm-resume-writing 是独立深版简历 SOP 仓库

const KIT = "https://github.com/Alaraby527/ai-pm-skills/tree/main/skills"

export type StandaloneSkill = {
  slug: string
  title: string
  category: string
  summary: string
  effect: string
  outputs: string[]
  repoUrl: string
  standalone?: boolean
  // job=求职发展；tool=AI 工程化 / 职场提效
  group?: "job" | "tool"
}

export const standaloneSkills: StandaloneSkill[] = [
  {
    slug: "resume-jd-align",
    title: "简历-JD 对齐",
    category: "SkillKit · 求职发展",
    summary: "把目标 JD 当需求文档、把简历当产品方案：三步挖词，按岗位精准改写经历并排出投递梯队。",
    effect: "给一份 JD 和简历，产出关键词匹配分析、改写后的项目描述、自我评价和三梯队投递表",
    outputs: ["JD 三类关键词", "简历结构体检", "万能项目描述公式", "三梯队投递策略"],
    repoUrl: `${KIT}/resume-jd-align`,
  },
  {
    slug: "interview-prep",
    title: "面试备战",
    category: "SkillKit · 求职发展",
    summary: "把项目素材标准化，搭好项目深挖、行业认知、行为面试、费米估算四大题型的答题框架。",
    effect: "给目标岗位，产出项目标准化素材包、四大题型答题框架和分轮次备战清单",
    outputs: ["5 维度素材法", "四大题型框架", "AI PM 专项考点", "分轮次清单"],
    repoUrl: `${KIT}/interview-prep`,
  },
  {
    slug: "interview-retro",
    title: "面卡 · 面试全量复盘",
    category: "SkillKit · 求职发展",
    summary: "把面后记忆碎片、转写稿或纪要喂进来，逐题还原并评估（不只复盘被问倒的题），产出双答案、盲区警示和 P0/P1 改进清单，并按六个考察维度沉淀成可累积题库。",
    effect: "复盘一场面试，产出岗位拆解、完整还原、全量题表、双答案、短板四分类与改进清单",
    outputs: ["逐题还原", "双答案", "盲区警示", "P0/P1 改进清单", "可累积题库"],
    repoUrl: `${KIT}/mianka-interview-retro`,
  },
  {
    slug: "script-polish",
    title: "逐字稿打磨",
    category: "SkillKit · 求职发展",
    summary: "诊断面试逐字稿里的逻辑跳跃、数据缺失、AI 味和口头禅，逐句打磨成有数据、有洞察的回答。",
    effect: "给一段面试逐字稿，产出问题诊断和 1/3/5 分钟多个时长的打磨版本",
    outputs: ["6 类表达诊断", "四段式重构", "多时长版本", "口语化打磨"],
    repoUrl: `${KIT}/script-polish`,
  },
  {
    slug: "ai-pm-resume-writing",
    title: "AI PM 简历写作 SOP",
    category: "独立 Skill 仓库",
    summary: "比 SkillKit 版更深的简历 SOP：JD 三步挖词、五级匹配诊断、STAR/XYZ 量化、三个投递方向多版本定制，内置 5 条红线和 29 项成稿自检。",
    effect: "读完即可独立产出 AI 应用/Agent、AI 增长、AI 策略三个方向的成稿简历，且不虚构任何数据",
    outputs: ["JD-证据映射表", "五级匹配诊断", "STAR/XYZ 量化", "三方向多版本", "5 红线 + 29 项自检"],
    repoUrl: "https://github.com/Alaraby527/ai-pm-resume-writing",
    standalone: true,
    group: "job",
  },
  {
    slug: "ai-product-portfolio-review",
    title: "AI PM 作品集审核",
    category: "SkillKit · 求职发展",
    summary: "用评审视角审 AI 产品作品集：先证据后结论，区分概念/Demo/试点/生产四种成熟度，按六维度找硬伤并排修复优先级。",
    effect: "给一份作品集或项目页，产出证据分级、成熟度判定、P0/P1/P2 问题清单和最小高影响修复动作",
    outputs: ["证据四级分级", "成熟度判定", "六维审核", "P0/P1/P2 修复单"],
    repoUrl: `${KIT}/ai-product-portfolio-review`,
    group: "job",
  },
  {
    slug: "prompt-writing",
    title: "提示词写作",
    category: "SkillKit · AI 工程化",
    summary: "把模糊需求或业务策略转成可直接运行的提示词：先澄清任务/输入/输出/红线/好坏标准，再套单轮五要素或 Agent 四层骨架。",
    effect: "给一个任务和真实输入样例，产出角色-任务-流程-约束-输出格式齐全、带 Few-shot 和自检的可运行提示词",
    outputs: ["单轮五要素骨架", "Agent 四层架构", "Few-shot 设计", "调试与评测"],
    repoUrl: `${KIT}/prompt-writing`,
    group: "tool",
  },
  {
    slug: "dialogue-strategy-designer",
    title: "对话策略设计器",
    category: "SkillKit · AI 工程化",
    summary: "把业务调研结果转成可执行的对话战略地图：先判营销/服务场景选模型，再设计阶段蓝图、话术、异议处理和情绪分支。",
    effect: "给业务目标、人群和已核验事实，产出场景模型选择、阶段化策略蓝图、分状态话术和拒绝/情绪分支",
    outputs: ["场景与模型判定", "阶段策略蓝图", "分支话术", "验收观察点"],
    repoUrl: `${KIT}/dialogue-strategy-designer`,
    group: "tool",
  },
  {
    slug: "skill-creator",
    title: "Skill 创建器",
    category: "SkillKit · AI 工程化",
    summary: "把一套工作流封装成可调用、可执行、可验证、可发布的 Skill，质量标准在需求澄清阶段就前置成硬约束，而不是写完再补。",
    effect: "描述一个想固化的工作流，先产出创建前质量合同，再产出带触发边界、输入、流程、异常兜底和发布门槛的 SKILL.md",
    outputs: ["创建前质量合同", "触发与路由", "工作流约束", "发布门槛"],
    repoUrl: `${KIT}/skill-creator`,
    group: "tool",
  },
  {
    slug: "weekly-report",
    title: "周报助手",
    category: "SkillKit · 职场提效",
    summary: "把一周的工作记录整理成以数据指标为主线的中文周报：一张核心表格承载进度 + 指标变化 + 卡点，表下写改进方法，最后列下周计划。",
    effect: "给一周的零散记录，产出一张核心表 + 改进方法 + 下周计划组成的周报",
    outputs: ["指标主线", "核心进度表", "改进方法", "下周计划"],
    repoUrl: `${KIT}/weekly-report`,
    group: "tool",
  },
  {
    slug: "campus-apply-pipeline",
    title: "校招投递全流程",
    category: "SkillKit · 求职发展",
    summary: "校招/实习投递整条流水线：读履历 → 官方门户收岗去重 → 四维评分排优先级 → 只微调在线简历 → 官方网申 → 回填主表并双写看板。",
    effect: "给一份履历和目标方向，产出评分排序后的岗位清单，并按确认闸门逐岗投递、自动回填投递表与看板",
    outputs: ["履历解析", "四维评分排序", "在线简历微调", "三次确认闸门", "投递台账回填"],
    repoUrl: `${KIT}/campus-apply-pipeline`,
    group: "job",
  },
  {
    slug: "retro-landing-sop",
    title: "复盘 + 入职落地 SOP",
    category: "SkillKit · 求职发展",
    summary: "实习与校招场景的复盘执行器：先问后判，从周复盘、项目复盘、面试复盘到入职 landing、怎么跟 mentor 沟通，都有可套用的招式。",
    effect: "给一段实习 / 面试 / 入职的处境描述，产出结构化复盘报告、改进动作和下一阶段的 landing 计划",
    outputs: ["30+ 复盘招式", "先问后判引导", "改进动作清单", "Landing 计划"],
    repoUrl: `${KIT}/retro-landing-sop`,
    group: "job",
  },
  {
    slug: "ai-native-project-checklist",
    title: "AI Native 项目启动 Checklist",
    category: "SkillKit · AI 工程化",
    summary: "新项目从第一天就与 AI 协同：按工作区部署、上下文喂养、Skill 沉淀、AI 共创、生命力放大、心法自检六个维度逐项对照检查。",
    effect: "给一个准备启动或正在推进的项目，产出六维体检表、缺项清单和补齐动作",
    outputs: ["六维检查表", "上下文喂养清单", "Skill 沉淀路径", "缺项补齐动作"],
    repoUrl: `${KIT}/ai-native-project-checklist`,
    group: "tool",
  },
  {
    slug: "search-pm-perspective",
    title: "搜推 PM 决策视角",
    category: "SkillKit · 职场提效",
    summary: "搜推产品经理的排查框架：搜不到怎么拆、新品没曝光怎么办、点击率掉了先查什么、竞对评测怎么做、策略要不要下线。",
    effect: "给一个搜推业务问题，产出问题判断、证据缺口、验证步骤和验收标准",
    outputs: ["问题拆解", "证据缺口", "验证步骤", "验收标准"],
    repoUrl: `${KIT}/search-pm-perspective`,
    group: "tool",
  },
  {
    slug: "vibe-coding-project",
    title: "Vibe Coding 项目流程",
    category: "SkillKit · AI 工程化",
    summary: "用一个 AI 在不同对话里模拟产品、UX、架构、开发、测试组成的完整团队，按七阶段推进；用 spec / design / decisions / plan / tasks 事实文件解决跨对话丢上下文、需求与开发不一致。",
    effect: "给一个新项目想法，产出规格、方案、任务清单和逐阶段交付物，全程带角色写入边界与验收",
    outputs: ["七阶段流程", "事实源文件", "角色写入边界", "29 个 Prompt 模板"],
    repoUrl: `${KIT}/vibe-coding-project`,
    group: "tool",
  },
  {
    slug: "code-video",
    title: "代码做视频",
    category: "SkillKit · AI 工程化",
    summary: "不靠 AI 视频模型，用 HTML/React 把内容渲染成视频并导出 MP4：HyperFrames（HTML + data-* 时间轴 + GSAP）或 Remotion 两套框架，内置两套已验证模板。",
    effect: "给一份内容稿，产出分镜表、视觉令牌、样片到全片渲染的可复现工程",
    outputs: ["需求归一", "分镜表", "视觉令牌", "两套框架模板"],
    repoUrl: `${KIT}/code-video`,
    group: "tool",
  },
  {
    slug: "tenx-learning",
    title: "十倍速自学陌生领域",
    category: "SkillKit · 职场提效",
    summary: "接手新业务、快速入门陌生主题的十步引导法：五视角分析 → 矛盾清单 → 收成简报 → 可信度挑刺 → 精选资料 → 五级学习阶梯 → 20 小时核心课 → 逐题考问 → 一页速查表。",
    effect: "给一个陌生领域和目标期限，一次只推进一步地产出行业地图、核心课和速查表",
    outputs: ["五视角分析", "矛盾清单", "五级学习阶梯", "一页速查表"],
    repoUrl: `${KIT}/tenx-learning`,
    group: "tool",
  },
]
