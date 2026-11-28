export const assets = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;

export const profile = {
  name: "耿江山",
  englishName: "Ethan",
  username: "Ethan3114",
  role: "AI 产品经理",
  github: "https://github.com/Ethan3114",
  repositories: "https://github.com/Ethan3114?tab=repositories",
  publication: "江上算峰",
  authorPage: "https://www.woshipm.com/u/1690339",
  bio: "把产品问题做成能试用的原型，记录 AI 工具如何被使用。"
};

export type Category = 'all' | 'ai' | 'tools' | 'creative';
export const categories: { id: Category; label: string; subtitle: string }[] = [
  { id: 'all', label: '全部作品', subtitle: '把好奇变成可以使用的东西。' },
  { id: 'ai', label: 'AI 应用与知识库', subtitle: '从语音访谈到企业知识检索。' },
  { id: 'tools', label: '工具与 Skills', subtitle: '为日常工作，做一点有用的工具。' },
  { id: 'creative', label: '交互与表达', subtitle: '用网页、图像和文字呈现想法。' },
];
type Project = {
  id: string;
  name: string;
  shortName: string;
  category: Exclude<Category, 'all'>;
  description: string;
  tags: string[];
  url: string;
  cover?: string;
  live?: string;
  year: string;
};

export const projects: Project[] = [
  {
    id: "yitan", name: "忆谈", shortName: "忆谈", category: "ai",
    description: "用手机陪长辈聊往事，保留语音原声，再把一次次访谈整理成供家人翻阅的回忆录。",
    tags: ["语音交互", "AI 访谈", "家庭回忆录"],
    url: "https://github.com/Ethan3114/yitan",
    cover: "project-covers/yitan.jpg", year: "FAMILY MEMOIR",
  },
  {
    id: "sceneturn", name: "SceneTurn 互动影像创作平台", shortName: "SceneTurn", category: "creative",
    description: "把观众的每个选择做成可以试玩的剧情分支，在同一个工作台编排影像、试玩和发布。",
    tags: ["AI 视频生成", "分支叙事", "互动影像游戏"],
    url: "https://github.com/Ethan3114/SceneTurn",
    cover: "project-covers/sceneturn.jpg", year: "INTERACTIVE VIDEO",
  },
  {
    id: "knowledge", name: "企业知识库中台", shortName: "知识库中台", category: "ai",
    description: "同时检索多个知识库中的文档、方案和复盘，把已有资料用到团队决策、文章和周报中。",
    tags: ["RAG", "跨库检索", "企业知识管理", "TypeScript", "Python"],
    url: "https://github.com/Ethan3114/enterprise-knowledge-hub",
    cover: "project-covers/knowledge-hub.jpg", year: "AI APPLICATION",
  },
  {
    id: "cyberpunk", name: "Cyberpunk Memory Stream", shortName: "赛博朋克交互", category: "creative",
    description: "由滚动推动的实时 3D 网页影像，串联金属字标、粒子和玻璃折射。",
    tags: ["Three.js", "GLSL", "网页交互影像", "React"],
    url: "https://github.com/Ethan3114/cyberpunk-memory-stream",
    cover: "project-covers/cyberpunk-memory-stream.jpg", live: "https://ethan3114.github.io/cyberpunk-memory-stream/", year: "INTERACTIVE WEB",
  },
  {
    id: "canvas", name: "无限画布", shortName: "无限画布", category: "creative",
    description: "在一张节点画布上连接参考图、生成素材和分镜，从一张图继续做出一套商品图，或把一帧扩展成一段视频。",
    tags: ["节点式工作流", "AI 图像与视频", "电商视觉", "短剧分镜"],
    url: "https://github.com/Ethan3114/infinite-canvas",
    cover: "project-covers/infinite-canvas.jpg", year: "CREATIVE WORKFLOW",
  },
  {
    id: "workbench", name: "个人会话工作台", shortName: "个人会话工作台", category: "ai",
    description: "在同一个会话里把讨论整理成可交接的需求简报，也可以把内容点子写成供后续修改的初稿。",
    tags: ["LLM 对话", "产品需求简报", "内容创作"],
    url: "https://github.com/Ethan3114/conversation-workbench",
    cover: "project-covers/conversation-workbench.jpg", year: "AGENT WORKBENCH",
  },
  { id: 'health', name: 'Apple Health Review', shortName: '健康数据核对', category: 'tools', description: '规范化苹果健康导出数据，生成每日汇总，核对健康 App 数值并辅助生成中文报告。', tags: ['Python', 'Codex Skill', '数据核对'], url: 'https://github.com/Ethan3114/apple-health-review', live: 'https://ethan3114.github.io/apple-health-review/', year: 'LOCAL DATA' },
  { id: 'wechat', name: '微信会话导出 Skill', shortName: '微信会话导出', category: 'tools', description: '导出 macOS 微信指定会话，读取 WAL，生成可搜索的 HTML、文本和 JSON，并保存可关联附件。', tags: ['Python', 'SQLite', 'Codex Skill'], url: 'https://github.com/Ethan3114/wechat-chat-export-skill', year: 'AGENT TOOL' },
  { id: 'crop', name: 'Center Crop', shortName: '图片裁剪插件', category: 'ai', description: 'Dify 图片中心裁剪工具，接收图片 URL 或上传文件，输出 PNG 与裁剪信息，供 Agent 调用。', tags: ['Python', 'Dify Plugin', '图片处理'], url: 'https://github.com/Ethan3114/dify-center-crop', year: 'DIFY PLUGIN' },
  { id: 'personal', name: 'Personal Notes', shortName: '个人网站', category: 'creative', description: '一个属于自己的互联网角落。用水彩日落、交互桌面与可打开的窗口，收藏项目、文字和生活里的发现。', tags: ['React', 'TypeScript', 'GSAP'], url: 'https://github.com/Ethan3114/personal-site', year: 'PERSONAL SPACE' },
];

type Note = {
  id: string;
  category: string;
  label: string;
  title: string;
  introduction: string;
  paragraphs?: string[];
  published?: {
    date: string;
    url: string;
    cover?: string;
    monthlyChart?: string;
  };
};

export const notes: Note[] = [
  {
    id: "ai-comics", category: "AI 漫剧", label: "AI 漫剧",
    title: "旧平台长不出新生态，漫剧正在等它的滴滴时刻",
    introduction: "AI 压低了漫剧制作成本，为什么创作者还是难赚钱？从竞价投流和收益分配看平台的作用。",
    published: {date:"2026-11-24",url:"https://www.woshipm.com/ai/6498581.html"},
  },
  {
    id: "openclaw-collaboration", category: "Agent 协作", label: "Agent 协作",
    title: "龙虾突然撕掉单人标签，整个科技圈的Agent可能都要换一种活法",
    introduction: "从 OpenClaw 的多人协作演示出发，讨论两个人共用一个 Agent 时，会话归谁、任务怎么排队。",
    published: {date:"2026-11-07",url:"https://www.woshipm.com/ai/6490314.html",cover:"writing/openclaw-agent-collaboration.jpg",monthlyChart:"https://www.woshipm.com/hot-post"},
  },
  {
    id: "personal-agent", category: "个人 Agent", label: "个人 Agent",
    title: "字节：翻译翻译，什么叫 Personal Agent？",
    introduction: "从桌面上的 TRAE 宝说起，比较本地桌面助手与云端工作站在持续运行和执行任务上的差别。",
    published: {date:"2026-11-05",url:"https://www.woshipm.com/ai/6489415.html"},
  },
  {
    id: "apple-qwen", category: "AI 产品", label: "AI 产品",
    title: "苹果的中国 AI 困局：谈了一圈，为什么是千问？",
    introduction: "从系统集成、合规和平台合作的角度，分析苹果在中国市场选择模型合作伙伴的考量。",
    published: {date:"2026-11-04",url:"https://www.woshipm.com/ai/6488857.html"},
  },
  { id: 'curiosity', category: '思考', label: 'ON CURIOSITY', title: '为好奇心留一扇门', introduction: '一个新的问题，就是一个新的开始。', paragraphs: ['一个新的问题，往往比一个熟悉的答案更有吸引力。试着把每天遇到的疑问记录下来，再选择一个值得追究的问题，认真寻找答案。', '允许自己暂时没有答案，也愿意多问一句“为什么”。那些看似微小的疑惑，可能把我们带到从未想过的地方。'] },
  { id: 'creating', category: '创造', label: 'ON MAKING THINGS', title: '从一个小小的想法开始', introduction: '让灵感，拥有一个具体的形状。', paragraphs: ['写下想法，让它有一个具体的形状。可以是一段文字、一张草图，或一个可以点击的页面。创造的乐趣，藏在想法逐渐清晰的过程中。', '亲手完成一件事，会让我们更清楚地理解它。每一个具体的选择，也都在帮助那个想法长出自己的样子。'] },
  { id: 'everyday', category: '日常', label: 'ON EVERYDAY LIFE', title: '留意那些容易错过的瞬间', introduction: '寻常的一天，也有值得收藏的细节。', paragraphs: ['窗边的光线、路上的树影、一段意外的对话。记录这些片刻，让寻常的一天拥有可供回看的细节。', '偶尔慢下来，看看身边的变化。同一条路，在不同的时间走过，也会有不同的发现。'] },
];

export const skills = [
  ['AI 工具', 'Dify 插件、Codex Skills、模型 API'],
  ['数据处理', 'Python、JSON、SQLite、数据规范化与核对'],
  ['网页开发', 'TypeScript、JavaScript、React、HTML、CSS'],
  ['实时 3D', 'Three.js、GLSL、粒子效果与滚动交互'],
  ['工程验证', 'pytest、Playwright、GitHub Actions、GitHub Pages'],
];
