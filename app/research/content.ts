export type ResearchTopic = {
  title: string;
  description: string;
  detail: string;
};

export type ResearchDetail = {
  introduction: string;
  question: string;
  input: string;
  output: string;
  connects: string;
  topics: ResearchTopic[];
  steps: { title: string; description: string }[];
  example: { title: string; description: string; observations: string[] };
  evaluation: { title: string; description: string }[];
  articleIds: string[];
  keywords: string[];
};

export const researchDetails = {
  agent: {
    introduction:
      "大语言模型本身只负责生成文字，直接输出一句“向前走一米”，机器人是不会动的。专用智能体主要解决怎么把任务拆开、怎么调用已经写好的功能模块，以及在拿到反馈之后决定下一步该做什么。",
    question: "一句话的任务，怎么拆成机器人能执行的步骤？",
    input: "自然语言指令、已有记忆与环境反馈",
    output: "任务步骤、模块调用与后续调整",
    connects: "语言模型 · 记忆检索 · 机器人功能模块",
    topics: [
      {
        title: "理解目标和边界",
        description: "先弄清楚任务到底要做什么、做到什么程度算完成。如果指令本身含糊，或者缺少必要条件，应该先确认，而不是让模型自己猜。",
        detail: "任务描述 → 明确目标",
      },
      {
        title: "选择合适的模块粒度",
        description: "每走一步都让模型重新思考，时间成本会很高；如果全写成固定脚本，换个环境又容易失效。这里需要琢磨怎么组合不同粒度的模块。",
        detail: "任务拆解 → 模块调用",
      },
      {
        title: "根据反馈决定下一步",
        description: "程序运行结束，不代表机器人真的完成了动作。需要结合传感和状态回传判断实际情况，出错时能重试或者调整计划。",
        detail: "状态反馈 → 后续决策",
      },
    ],
    steps: [
      { title: "理解任务", description: "明确要做什么和完成条件" },
      { title: "安排步骤", description: "根据已有经验挑选功能模块" },
      { title: "调用执行", description: "发出指令并接收状态反馈" },
      { title: "核对结果", description: "判断完成，或按情况调整" },
    ],
    example: {
      title: "让机器人从 238 实验室走出去，到走廊确认一下门口的情况。",
      description: "看起来是很简单的一件事，但拆开后会涉及定位、识别门、移动控制和结果回报。可以用这样范围清楚的小任务，检验智能体能不能把各环节接顺。",
      observations: [
        "起初看不到门，或者指令里缺了条件时，模型会不会乱猜？",
        "某一步执行失败或被挡住时，能不能根据反馈调整步骤？",
        "整件事跑下来，模型调用了多少次，耗时在什么范围？",
      ],
    },
    evaluation: [
      { title: "任务完成情况", description: "在尽量少人工干预的前提下，结果是否符合原本的目标。" },
      { title: "思考与执行耗时", description: "分别统计模型推理时间和模块运行时间，看看瓶颈在哪里。" },
      { title: "异常处理表现", description: "记录失败出在哪一步，以及系统有没有做出合理的应对。" },
    ],
    articleIds: [
      "what-we-mean-by-robotics-development",
      "from-general-llm-to-robot-brain",
      "three-planned-projects-explained",
    ],
    keywords: ["智能体", "Agent", "任务规划", "工具调用", "模块", "执行反馈"],
  },
  model: {
    introduction:
      "通用的大语言模型很擅长聊天，但直接用来控制机器人，往往会遇到输出格式不稳、不熟悉具体接口或者响应太慢的问题。我们从具体的机器人任务数据出发，做开源模型的指令微调、对照评测和本地部署。",
    question: "怎么让开源语言模型更适合机器人任务？",
    input: "任务指令、接口调用样例与执行记录",
    output: "微调后的模型与可复现的评测结果",
    connects: "任务数据 · 模型微调 · 评测与部署",
    topics: [
      {
        title: "整理任务数据",
        description: "结合导航、导览、目标寻找等实际场景整理指令和工具调用样例，把训练数据和独立测试数据分开，方便后面判断效果。",
        detail: "实际任务 → 训练与测试数据",
      },
      {
        title: "对照测试微调效果",
        description: "先测清楚基线模型在哪里容易出错，再比较不同数据和训练设置对意图理解、参数格式准确性的影响。",
        detail: "基线模型 → 对照实验",
      },
      {
        title: "权衡速度与算力开销",
        description: "实验室的本地算力总是有限的。需要结合实际机器条件，观察模型体量、量化方式、响应延迟和输出质量之间的关系。",
        detail: "离线评测 → 本地部署验证",
      },
    ],
    steps: [
      { title: "明确任务", description: "定义输入输出和常见错误" },
      { title: "构建数据", description: "整理样例并划分测试集" },
      { title: "训练对照", description: "对比基线与微调后的结果" },
      { title: "部署检查", description: "测试新表达和实际运行开销" },
    ],
    example: {
      title: "同一个意思换几种说法，模型还能给出一致的调用参数吗？",
      description: "人的表达比较随意，但机器人的底层接口要求严格。可以用一组独立收集的指令，检查模型能不能准确提取参数，以及信息不全时会不会提醒。",
      observations: [
        "换一种日常说法之后，模型对目标的理解有没有偏？",
        "输出的函数名和参数格式，能不能直接交给程序执行？",
        "碰到训练集里没出现过的说法，回答是否依然稳妥？",
      ],
    },
    evaluation: [
      { title: "理解与格式准确率", description: "分别检查意图判断是否正确，以及输出格式是否合法。" },
      { title: "泛化情况", description: "用未参与训练的数据测试模型在新问法下的表现。" },
      { title: "延迟与资源占用", description: "记录响应时间和显存占用，判断是否适合实机使用。" },
    ],
    articleIds: [
      "from-general-llm-to-robot-brain",
      "what-we-mean-by-robotics-development",
      "why-math-students-build-robots",
    ],
    keywords: ["语言模型", "大模型", "微调", "数据集", "评测", "Token"],
  },
  system: {
    introduction:
      "让机器人向前走一米之后，下一次要走两米，没必要让大模型重新查资料、重写代码。我们基于 ROS 和厂商提供的 SDK，把定位导航、运动控制、语音交互等能力封装成参数清楚、状态可查的功能模块，方便复用和组合。",
    question: "怎么把底层控制接口做成可复用的功能模块？",
    input: "传感数据、地图信息、模块参数与设备接口",
    output: "动作执行、状态反馈与实验日志",
    connects: "ROS / SDK · 定位导航 · 实机联调",
    topics: [
      {
        title: "整理传感与状态接口",
        description: "把里程计、激光雷达和设备本体状态整理成统一可读的数据，理清坐标系和时间同步，让上层程序拿到可靠的状态。",
        detail: "原始数据 → 可用状态",
      },
      {
        title: "封装参数化的功能模块",
        description: "针对移动、绕障、语音播报、动作序列等常见需求，留好参数和状态回传接口，避免每次任务都从头写一遍脚本。",
        detail: "常见动作 → 参数化模块",
      },
      {
        title: "仿真测试与实机复盘",
        description: "能先在仿真和可视化工具里检查的逻辑就先跑一遍，再上真机联调，并把参数、日志和失败原因记下来。",
        detail: "单模块测试 → 实机验证",
      },
    ],
    steps: [
      { title: "核对接口", description: "确认开放的 SDK 与话题" },
      { title: "编写模块", description: "定好输入参数和返回状态" },
      { title: "仿真检查", description: "先排查逻辑和坐标系错误" },
      { title: "实机记录", description: "真机测试并复盘异常情况" },
    ],
    example: {
      title: "从起点走到指定位置，并如实返回“已到达”还是“被挡住了”。",
      description: "点到点移动是最常见的基础能力，但在真实走廊或室外会遇到定位漂移和临时障碍。把这类基础模块做稳，后面的复杂任务才好往上接。",
      observations: [
        "出发前，模块如何确认定位和设备状态正常？",
        "路上遇到行人或障碍时，怎么判断是绕行还是暂停？",
        "同一条路线多跑几次，成功率和耗时波动有多大？",
      ],
    },
    evaluation: [
      { title: "多次运行稳定性", description: "在相同条件下重复测试，而不只看碰巧成功的那一次。" },
      { title: "状态反馈准确性", description: "完成、超时和受阻等情况能否准确回传给上层。" },
      { title: "跨场景复用度", description: "换个房间或调整参数时，模块是否容易适配。" },
    ],
    articleIds: [
      "our-six-robots-and-sim-to-real",
      "what-we-mean-by-robotics-development",
      "three-planned-projects-explained",
    ],
    keywords: ["功能模块", "ROS", "SDK", "导航", "实机", "宇树", "仿真"],
  },
  vision: {
    introduction:
      "激光雷达可以告诉机器人前方多远有障碍物，但要知道那个地方是不是一扇门、桌上哪份是目标物品，还得借助计算机视觉。我们关注怎么在光照、视角和遮挡不断变化的实际环境里，把图像变成行动系统能用的判断。",
    question: "机器人看到的图像，怎么转化为行动依据？",
    input: "机载相机画面、连续视频帧与辅助测距信息",
    output: "目标类别、空间位置线索与置信度状态",
    connects: "目标检测 · 场景理解 · 视觉与雷达对齐",
    topics: [
      {
        title: "移动视角下的检测与跟踪",
        description: "机器人相机的高度、晃动和光照条件与常见的桌面图片不同，需要重点观察实际移动中的漏检、误检和跟踪连续性。",
        detail: "图像序列 → 目标信息",
      },
      {
        title: "结合任务理解场景",
        description: "根据当下要完成的任务判断哪些信息重要，比如区分门开着还是关着、目标是否被遮挡，以及哪些情况还需要再确认。",
        detail: "画面观测 → 场景判断",
      },
      {
        title: "与雷达和坐标对齐",
        description: "把二维图像里的识别框，结合雷达距离和里程计换算到机器人的空间坐标里；识别拿不准时，把不确定性如实传给上层。",
        detail: "多源观测 → 空间位置",
      },
    ],
    steps: [
      { title: "采集场景", description: "明确实际视角、距离与光照" },
      { title: "识别目标", description: "完成检测并换算空间位置" },
      { title: "连续跟踪", description: "处理短暂遮挡与视角变化" },
      { title: "回传状态", description: "把结果与置信度交给任务系统" },
    ],
    example: {
      title: "在逆光、偏角或者有人经过的时候，还能稳稳认出一扇门吗？",
      description: "静态照片里的物体识别已经比较成熟，但在真实走廊里，光照、遮挡和相似物体经常会同时出现，很适合用来检验视觉模块到底靠不靠谱。",
      observations: [
        "画面里出现外形相近的物体时，会不会认混？",
        "行人挡住目标一两秒后，能不能重新跟上？",
        "画面模糊或把握不大时，系统会不会换个角度再看一次？",
      ],
    },
    evaluation: [
      { title: "现场识别准确率", description: "重点检查移动视角、逆光和部分遮挡下的表现。" },
      { title: "空间定位误差", description: "看换算到机器人坐标系后的距离和方向是否够导航用。" },
      { title: "运行帧率与延迟", description: "在实际算力下，处理速度能不能跟上机器人移动。" },
    ],
    articleIds: [
      "how-a-robot-sees-the-room",
      "what-we-mean-by-robotics-development",
      "three-planned-projects-explained",
    ],
    keywords: ["计算机视觉", "视觉", "目标检测", "YOLO", "雷达", "感知", "门"],
  },
} satisfies Record<string, ResearchDetail>;

export type ResearchId = keyof typeof researchDetails;

export function isResearchId(id: string): id is ResearchId {
  return Object.prototype.hasOwnProperty.call(researchDetails, id);
}
