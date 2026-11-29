import { researchDetails, type ResearchDetail } from "./research/content.ts";

export type ContentLink = { label: string; href: string; enabled: boolean };
export type NavigationLink = ContentLink & { id: string };
export type SectionHeading = { number: string; eyebrow: string; title: string; description: string };
export type HomeModuleId = "hero" | "stats" | "research" | "platforms" | "stories" | "gallery" | "banner";
export type HomeModule = { id: HomeModuleId; enabled: boolean };
export type ResearchDirection = {
  id: string; enabled: boolean; number: string; title: string; en: string;
  desc: string; tags: string[]; detail: ResearchDetail;
};
export type PlatformItem = {
  id: string; enabled: boolean; kind: string; title: string; subtitle: string;
  count: string; unit: string; description: string; image: string; imageAlt: string;
  link: ContentLink;
};
export type HeroSlide = { id: string; enabled: boolean; url: string; alt: string; caption: string; credit: string };
export type StatItem = { id: string; enabled: boolean; value: string; unit: string; label: string };
export type GalleryItem = { id: string; enabled: boolean; type: "image" | "video"; url: string; caption: string; href: string };
export type FieldType = "text" | "textarea" | "email" | "tel" | "url" | "number" | "date" | "select" | "radio" | "checkboxes" | "checkbox";
export type FieldOption = { value: string; label: string };
export type FormField = {
  id: string; label: string; type: FieldType; enabled: boolean; required: boolean;
  placeholder: string; help: string; width: "half" | "full";
  minLength: number; maxLength: number; optionsSource: "custom" | "research"; options: FieldOption[];
};
export type FormAnswer = string | string[] | boolean;
export type RegistrationConfig = {
  version: number; eyebrow: string; title: string; intro: string;
  mode: "internal" | "external"; externalUrl: string; externalButton: string; externalNote: string;
  infoTitle: string; infoBody: string; directionsTitle: string; directionsNote: string;
  formEyebrow: string; formTitle: string; formDescription: string; closedMessage: string;
  submitLabel: string; closedButtonLabel: string; consentText: string; privacyNote: string;
  successTitle: string; successMessage: string; successLink: ContentLink;
  layout: "split" | "centered"; fields: FormField[];
};
export type Settings = {
  /** Incremented by the API, used to reject overwrites from stale editor tabs. */
  revision: number;
  // Keep these established keys so existing stored settings and old clients remain compatible.
  registrationOpen: boolean; deadline: string; contact: string; heroImage: string;
  heroVideo: string; intro: string; location: string;
  site: {
    title: string; description: string; name: string; subtitle: string; logo: string; logoAlt: string;
    joinLabel: string; showJoin: boolean; adminLabel: string; workbenchLabel: string; showAdminLink: boolean;
    navLinks: NavigationLink[];
  };
  theme: {
    accentColor: string; backgroundColor: string; contentWidth: "compact" | "standard" | "wide";
    spacing: "compact" | "comfortable"; cornerStyle: "square" | "rounded"; stickyHeader: boolean;
  };
  home: {
    modules: HomeModule[];
    hero: {
      eyebrow: string; title: string; highlight: string; note: string;
      layout: "image-right" | "image-left" | "centered";
      imageAlt: string; imageCredit: string; photoLabel: string; photoLabelEn: string;
      visualLeft: string; visualRight: string; primary: ContentLink; secondary: ContentLink; slides: HeroSlide[];
    };
    stats: { items: StatItem[]; statement: string };
    research: { heading: SectionHeading; columns: 2 | 3 | 4; directions: ResearchDirection[] };
    platforms: { heading: SectionHeading; columns: 1 | 2 | 3; items: PlatformItem[]; note: string; sources: ContentLink[] };
    projects: { heading: SectionHeading; columns: 1 | 2 | 3; items: PlatformItem[]; note: string; sources: ContentLink[] };
    stories: { heading: SectionHeading; moreLink: ContentLink; limit: number; columns: 1 | 2 | 3 | 4; excludeRecruitment: boolean; featuredIds: string[] };
    gallery: { heading: SectionHeading; source: "articles" | "manual"; limit: number; columns: 1 | 2 | 3 | 4; items: GalleryItem[] };
    banner: { eyebrow: string; title: string; description: string; button: ContentLink; symbol: string; symbolCaption: string };
  };
  footer: {
    title: string; tagline: string; contactTitle: string; exploreTitle: string;
    aboutLink: ContentLink; links: NavigationLink[]; adminLabel: string;
    bottomLeft: string; bottomRight: string;
  };
  articles: {
    eyebrow: string; title: string; description: string; emptyText: string;
    undatedLabel: string; coverLeft: string; coverRight: string; coverCaption: string;
    categories: string[];
  };
  registration: RegistrationConfig;
};

export const homeModuleLabels: Record<HomeModuleId, string> = {
  hero: "首屏介绍", stats: "数据概览", research: "研究方向", platforms: "拟开展项目",
  stories: "项目与动态", gallery: "图片与视频", banner: "底部展示横幅",
};
export const fieldTypeLabels: Record<FieldType, string> = {
  text: "单行文字", textarea: "多行文字", email: "电子邮箱", tel: "电话号码", url: "网址",
  number: "数字", date: "日期", select: "下拉单选", radio: "单选按钮", checkboxes: "多选", checkbox: "确认勾选",
};
export const defaultDirections = [
  { id: "agent", number: "01", title: "专用智能体开发", en: "TASK AGENTS", desc: "大模型本质上只是在生成一连串 Token。怎么让它读懂目标、查资料、调用合适的功能模块，并在反馈回来后决定下一步，就是 Agent 要做的事。", tags: ["任务拆解", "模块调用", "执行反馈"] },
  { id: "model", number: "02", title: "开源语言模型微调", en: "LANGUAGE MODELS", desc: "通用大模型很会聊天，但面对真实机器人接口和有限算力，常常不够稳、也不够快。我们从具体任务数据出发，微调并评测更懂机器人场景的开源模型。", tags: ["任务数据", "指令微调", "评测与部署"] },
  { id: "system", number: "03", title: "机器人功能模块", en: "ROBOT SYSTEMS", desc: "不能每次让机器人向前走两米，都让大模型重新写一遍代码。我们基于 ROS 和设备 SDK，沉淀一套粒度合适、参数清晰、能稳定复用的“积木模块”。", tags: ["ROS / SDK", "功能封装", "实机联调"] },
  { id: "vision", number: "04", title: "计算机视觉", en: "COMPUTER VISION", desc: "雷达能告诉机器人前面哪里有障碍，但要知道那里是不是一扇门、哪一份才是目标外卖，还得靠视觉。我们研究怎么把相机画面变成行动系统信得过的判断。", tags: ["目标识别", "场景理解", "多传感对齐"] },
];

export function blankResearchDetail(): ResearchDetail {
  return { introduction: "", question: "", input: "", output: "", connects: "", topics: [], steps: [],
    example: { title: "", description: "", observations: [] }, evaluation: [], articleIds: [], keywords: [] };
}
export function newFormField(id: string, label = "新问题", type: FieldType = "text"): FormField {
  return { id, label, type, enabled: true, required: false, placeholder: "", help: "", width: "full",
    minLength: 0, maxLength: type === "textarea" ? 2000 : 200, optionsSource: "custom", options: [] };
}
const optionList = (labels: string[]): FieldOption[] => labels.map((label) => ({ value: label, label }));
const initialFields: FormField[] = [
  { ...newFormField("name", "姓名"), required: true, minLength: 2, maxLength: 40, width: "half", placeholder: "你的姓名" },
  { ...newFormField("grade", "年级", "select"), required: true, maxLength: 40, width: "half", placeholder: "请选择年级", options: optionList(["本科一年级", "本科二年级", "本科三年级", "本科四年级及以上", "硕士研究生", "博士研究生"]) },
  { ...newFormField("college", "学院与专业"), required: true, minLength: 2, maxLength: 100, placeholder: "例如：数学与统计学院 · 信息与计算科学" },
  { ...newFormField("contact", "联系方式"), required: true, minLength: 5, maxLength: 100, placeholder: "常用手机号或邮箱" },
  { ...newFormField("directions", "感兴趣的研究方向", "checkboxes"), required: true, help: "可多选", optionsSource: "research", options: defaultDirections.map((d) => ({ value: d.id, label: d.title })) },
  { ...newFormField("experience", "简单介绍一下自己", "textarea"), required: true, minLength: 10, placeholder: "可以谈谈你的兴趣、学习基础、做过的小项目，或想研究的问题。没有项目经历也可以从学习计划说起。" },
  { ...newFormField("availability", "每周可投入时间", "select"), required: true, maxLength: 100, width: "half", placeholder: "请选择", options: optionList(["每周3小时以内", "每周3–6小时", "每周6–10小时", "每周10小时以上", "可进一步沟通"]) },
  { ...newFormField("portfolio", "作品或个人主页", "url"), width: "half", maxLength: 2000, placeholder: "https://" },
];

export const defaultSettings: Settings = {
  revision: 0, registrationOpen: false, deadline: "", contact: "", heroImage: "/media/a2-scene.jpg", heroVideo: "",
  intro: "在已经具备运动能力的机器人身上，怎么让它听懂一句话、看清周围环境，并自己把一件事做完？我们依托数学、统计、计算机与控制方法，在真实机器人平台上一步步拆解这些问题。",
  location: "中南大学数学与统计学院\n数理楼238（实验室） · 数理楼236（办公室）",
  site: {
    title: "CSU 机器人实验室 · 中南大学数学与统计学院", description: "中南大学数学与统计学院机器人实验室（数理楼238），专注在真实机器人平台上探索软件智能化：从大语言模型、专用智能体到功能模块与计算机视觉。",
    name: "机器人实验室", subtitle: "中南大学 · 数学与统计学院", logo: "", logoAlt: "实验室标志",
    joinLabel: "加入我们", showJoin: true, adminLabel: "管理员登录", workbenchLabel: "管理工作台", showAdminLink: true,
    navLinks: [
      { id: "about", label: "关于实验室", href: "/#about", enabled: true },
      { id: "research", label: "研究方向", href: "/#research", enabled: true },
      { id: "platforms", label: "拟开展项目", href: "/#platforms", enabled: true },
      { id: "articles", label: "项目与动态", href: "/articles", enabled: true },
    ],
  },
  theme: { accentColor: "#244bd8", backgroundColor: "#ffffff", contentWidth: "standard", spacing: "comfortable", cornerStyle: "square", stickyHeader: true },
  home: {
    modules: ["hero", "stats", "research", "platforms", "stories", "gallery", "banner"].map((id) => ({ id: id as HomeModuleId, enabled: true })),
    hero: {
      eyebrow: "CSU ROBOTICS LAB", title: "让机器人\n听懂一件事，", highlight: "自己把它做完。", note: "数理楼238实验室 · 236办公室｜欢迎对机器人软件开发有好奇心的同学", layout: "image-right",
      imageAlt: "宇树 A2-W PRO 狗形机器人官方展示图", imageCredit: "设备展示图来自宇树官方资料，非实验室实拍",
      photoLabel: "从一行代码，到走出实验室的门。", photoLabelEn: "FROM TOKENS TO REAL ACTIONS", visualLeft: "ROBOTICS × MATHEMATICS", visualRight: "拆解问题 · 动手验证",
      primary: { label: "看看四个研究方向", href: "/#research", enabled: true }, secondary: { label: "了解拟开展项目", href: "/#platforms", enabled: true },
      slides: [{ id: "hero-h2", enabled: true, url: "/media/h2-scene.jpg", alt: "宇树 H2 教育旗舰版人形机器人官方展示图", caption: "硬件已经能走能跑，软件怎么成为它的大脑？", credit: "设备展示图来自宇树官方资料，非实验室实拍" }],
    },
    stats: { items: [
      { id: "robots", enabled: true, value: "06", unit: "台", label: "宇树 A2-W PRO 与 H2 实机平台" },
      { id: "directions", enabled: true, value: "04", unit: "个", label: "围绕软件智能化的研究方向" },
      { id: "room", enabled: true, value: "238", unit: "室", label: "数理楼238实验室 · 236办公室" },
    ], statement: "硬件不是我们现阶段的重点，\n我们更关心机器人怎么知道自己该做什么。" },
    research: {
      heading: { number: "01", eyebrow: "RESEARCH DIRECTIONS", title: "把“智能化”拆成四个具体问题。", description: "让机器人完成一次导览或取一趟外卖，看起来很日常，\n拆开之后，正好落在下面这四块工作里。" }, columns: 4,
      directions: defaultDirections.map((direction) => ({ ...direction, enabled: true, detail: structuredClone(researchDetails[direction.id as keyof typeof researchDetails]) })),
    },
    platforms: {
      heading: { number: "02", eyebrow: "EXPERIMENTAL PLATFORMS", title: "在真实平台上，\n验证每一步探索。", description: "两种机器人形态，六台实机。\n为算法开发、功能联调与实验验证提供基础。" }, columns: 2,
      items: [
        { id: "a2", enabled: true, kind: "狗形机器人", title: "A2-W PRO", subtitle: "", count: "03", unit: "台", description: "可围绕移动感知、定位导航与自主任务流程开展探索。", image: "/media/a2-scene.jpg", imageAlt: "A2-W狗形机器人官方展示", link: { label: "了解实验平台", href: "/articles/our-six-robots-and-sim-to-real", enabled: true } },
        { id: "h2", enabled: true, kind: "人形机器人", title: "H2", subtitle: "教育旗舰版", count: "03", unit: "台", description: "可结合设备接口，探索视觉感知、语言交互与系统集成。", image: "/media/h2-scene.jpg", imageAlt: "H2人形机器人官方展示", link: { label: "了解实验平台", href: "/articles/our-six-robots-and-sim-to-real", enabled: true } },
      ],
      note: "设备展示图来源如下；具体研究以实际设备配置及开放接口为基础。",
      sources: [ { label: "宇树A2-W", href: "https://www.unitree.com/cn/mobile/A2-W/", enabled: true }, { label: "宇树H2", href: "https://www.unitree.com/cn/mobile/H2/", enabled: true } ],
    },
    projects: {
      heading: { number: "02", eyebrow: "PLANNED PROJECTS", title: "先拿三件身边的事，\n当作练手和检验的考题。", description: "比起空谈“通用智能”，我们更想从真实校园场景切入。\n以下三个项目目前均处于规划与前期拆解阶段，欢迎一起把积木搭起来。" }, columns: 3,
      items: [
        { id: "museum-guide", enabled: true, kind: "拟开展项目 · 01", title: "机器人院史馆导览", subtitle: "", count: "", unit: "", description: "人带路讲解很简单，但让机器人在展厅里认清点位、避开参观人群、按节奏讲解并回答临时提问，正好能把室内导航、语音交互和 Agent 串联起来。", image: "", imageAlt: "", link: { label: "看看项目拆解", href: "/articles/three-planned-projects-explained", enabled: true } },
        { id: "robot-delivery", enabled: true, kind: "拟开展项目 · 02", title: "机器狗拿外卖", subtitle: "", count: "", unit: "", description: "从数理楼238走出楼门、穿过校园道路、辨认取餐点与目标袋子再带回来——这件对人再普通不过的小事，几乎把导航、视觉识别和异常恢复全考了一遍。", image: "", imageAlt: "", link: { label: "看看项目拆解", href: "/articles/three-planned-projects-explained", enabled: true } },
        { id: "robot-performance", enabled: true, kind: "拟开展项目 · 03", title: "机器人表演", subtitle: "", count: "", unit: "", description: "比起自由发挥，一场靠谱的校园表演考验的是动作模块的粒度设计、音乐节拍同步与多机配合稳定性。我们计划从基础动作库开始，逐步拼出完整节目。", image: "", imageAlt: "", link: { label: "看看项目拆解", href: "/articles/three-planned-projects-explained", enabled: true } },
      ],
      note: "以上三个项目目前均处于规划与方案拆解阶段，尚未形成最终成品；具体实现路径会随着实机调试不断调整。", sources: [],
    },
    stories: {
      heading: { number: "03", eyebrow: "IDEAS & UPDATES", title: "把想清楚的，和还在琢磨的，都写下来。", description: "比起只展示光鲜的结果，我们更想记录问题是怎么一步步拆开的。" },
      moreLink: { label: "查看全部图文", href: "/articles", enabled: true }, limit: 6, columns: 3, excludeRecruitment: true,
      featuredIds: ["what-we-mean-by-robotics-development", "why-math-students-build-robots", "three-planned-projects-explained", "from-general-llm-to-robot-brain", "how-a-robot-sees-the-room", "our-six-robots-and-sim-to-real"],
    },
    gallery: { heading: { number: "04", eyebrow: "VISUAL NOTES", title: "一些设备与技术视角的图文切片。", description: "含宇树官方设备展示图与开源技术参考图（非实验室现场实拍），点击可阅读对应文章。" }, source: "articles", limit: 6, columns: 3, items: [] },
    banner: { eyebrow: "START FROM ONE QUESTION", title: "先看懂一个具体问题，再决定要不要动手。", description: "如果你也好奇大语言模型怎么跨过 Token 去控制一台真实机器人，\n不妨先读读我们的导读文章和项目拆解，看看哪一块积木最让你感兴趣。", button: { label: "阅读全部图文", href: "/articles", enabled: true }, symbol: "∑", symbolCaption: "MATH → CODE → ROBOT" },
  },
  footer: {
    title: "中南大学数学与统计学院\n机器人实验室", tagline: "实验室：数理楼238 · 办公室：数理楼236\n让机器人从理解一句话，走向自己把事做完。", contactTitle: "联系与地点", exploreTitle: "继续浏览",
    aboutLink: { label: "回到首页概览", href: "/#about", enabled: true },
    links: [ { id: "articles", label: "项目与动态", href: "/articles", enabled: true }, { id: "platforms", label: "拟开展项目", href: "/#platforms", enabled: true } ],
    adminLabel: "管理入口", bottomLeft: "CSU · SCHOOL OF MATHEMATICS & STATISTICS · ROBOTICS LAB", bottomRight: "问题拆得够细，机器人就离真实世界更近一步。",
  },
  articles: {
    eyebrow: "IDEAS & UPDATES", title: "项目与动态", description: "这里放着我们对机器人软件开发的思考、几个拟开展项目的拆解、设备平台说明，以及后续的实验记录。", emptyText: "暂时没有匹配的内容。",
    undatedLabel: "实验室介绍", coverLeft: "PERCEIVE", coverRight: "ACT", coverCaption: "从指令到行动",
    categories: ["招新通知", "研究导读", "平台介绍", "实验记录", "实验室动态"],
  },
  registration: {
    mode: "internal", externalUrl: "", externalButton: "前往问卷星填写报名表", externalNote: "点击下方按钮前往问卷星填写报名表（约 3–5 分钟）。我们收到后会通过你留下的联系方式与你约时间交流。",
    version: 1, eyebrow: "JOIN THE LAB", title: "如果你也想让它\n走出 238 的门。", intro: "不用一上来就会造整台机器人。带着你的好奇心，\n从一块模块、一组数据或一个视觉小问题开始，我们在数理楼238一起搭积木。",
    infoTitle: "我们想找怎样的同行者", infoBody: "比起现成的履历，我们更看重你是不是真的对“让机器自己做判断”这件事好奇，愿不愿意沉下心查文档、写代码、对着报错一点点复盘。\n\n无论你是数学、统计、计算科学，还是计算机、自动化等其他专业的本科生或研究生，哪怕以前没碰过真机，只要有基础的编程或数学功底、能稳定投入时间，都很欢迎来聊聊。",
    directionsTitle: "你可以先挑一块方向切入", directionsNote: "日常项目实践也可以自然衔接 2027 年大学生创新创业训练计划，以及后续科研、升学或工程履历积累。",
    formEyebrow: "APPLICATION", formTitle: "加入实验室", formDescription: "请认真填写以下信息，便于后续交流。", closedMessage: "报名通道尚未开放。你可以先了解填写内容，开放时间请关注实验室通知。",
    submitLabel: "提交报名", closedButtonLabel: "报名暂未开放", consentText: "我确认填写的信息真实，并同意实验室仅为招新评估与联系使用这些信息。", privacyNote: "报名信息仅供实验室管理员查看",
    successTitle: "报名已收到", successMessage: "感谢你对实验室的关注。我们会通过你留下的联系方式与你沟通。", successLink: { label: "继续了解实验室", href: "/articles", enabled: true },
    layout: "split", fields: initialFields,
  },
};

/** Merge only known defaults. Arrays replace as a whole, so hiding/removing items remains intentional. */
function mergeKnown(base: unknown, incoming: unknown): any {
  if (Array.isArray(base)) return Array.isArray(incoming) ? structuredClone(incoming) : structuredClone(base);
  if (base && typeof base === "object") {
    const value = incoming && typeof incoming === "object" && !Array.isArray(incoming) ? incoming as Record<string, unknown> : {};
    return Object.fromEntries(Object.entries(base).map(([key, fallback]) => [key, mergeKnown(fallback, value[key])]));
  }
  return typeof incoming === typeof base && incoming !== null ? incoming : base;
}
export function normalizeSettings(value?: unknown): Settings {
  const result = mergeKnown(defaultSettings, value) as Settings;
  // Keep existing customized navigation labels. Only migrate the exact former defaults.
  const source = value as Partial<Settings> | undefined;
  if (!source?.home?.projects) {
    for (const link of [...result.site.navLinks, ...result.footer.links]) {
      if (link.href === "/#platforms" && link.label === "实验平台") link.label = "拟开展项目";
    }
    if (result.home.hero.secondary.href === "/#platforms" && result.home.hero.secondary.label === "了解实验平台") result.home.hero.secondary.label = "了解拟开展项目";
  }
  return result;
}
/** Allow only known questionnaire providers and their public HTTPS form paths. */
export function isExternalQuestionnaireUrl(value: string): boolean {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.port) return false;
    if (["wjx.top", "www.wjx.top", "wjx.cn", "www.wjx.cn", "v.wjx.cn"].includes(url.hostname)) {
      return /^\/(?:vm|vj|jq)\/[A-Za-z0-9_-]+\.aspx$/i.test(url.pathname);
    }
    if (url.hostname === "wj.qq.com") return /^\/s2\/[A-Za-z0-9_-]+\/?$/.test(url.pathname);
    return false;
  } catch { return false; }
}
/** Used for authorized settings patches after schema validation. Never reset omitted nested fields. */
export function mergeSettings(current: Settings, patch: unknown): Settings {
  return mergeKnown(current, patch) as Settings;
}
export function fieldOptions(field: FormField, settings: Settings): FieldOption[] {
  return field.optionsSource === "research"
    ? settings.home.research.directions.filter((direction) => direction.enabled).map((direction) => ({ value: direction.id, label: direction.title }))
    : field.options;
}
