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
      "大语言模型本身只负责生成一连串 Token，直接输出一句“向前走一米”，机器人是听不懂的。专用智能体要解决的，是怎么让模型读懂目标、查清接口、挑选合适的功能模块，并在模块把真实状态反馈回来之后，决定下一步该怎么走。",
    question: "大模型生成的文字，怎么真正变成机器人的行动？",
    input: "自然语言任务、历史记忆与环境状态反馈",
    output: "拆解后的步骤、功能模块调用与异常处理决策",
    connects: "语言模型 · 记忆检索 · 机器人功能模块",
    topics: [
      {
        title: "听懂任务，也知道什么时候该先问一句",
        description: "从日常口语里拆出目标、地点和完成条件；遇到说得含糊的地方，不急着瞎猜，而是先核对已有记忆或向人确认。",
        detail: "口语指令 → 明确目标与约束",
      },
      {
        title: "在“小积木”和“大积木”之间找平衡",
        description: "每走一步都让模型思考太慢，全写成死脚本又不够灵活。我们研究怎么组织模块说明书与调用策略，兼顾响应速度与泛化能力。",
        detail: "任务拆解 → 模块组合调用",
      },
      {
        title: "程序跑完了，不等于事情真办成了",
        description: "结合里程计、视觉与雷达回传的状态，判断动作是不是真的到位；碰到门没开或目标被挡住，能复盘卡在哪一步并调整计划。",
        detail: "真实状态反馈 → 重试或改道",
      },
    ],
    steps: [
      { title: "明确目标", description: "拆出想做的事与完成标准" },
      { title: "检索与规划", description: "结合已有经验选出合适模块" },
      { title: "调用并观察", description: "执行动作并等待真实反馈" },
      { title: "判断收尾", description: "确认完成，或依据异常调整" },
    ],
    example: {
      title: "“先走出 238 实验室，去走廊确认一下门口有没有人。”",
      description: "看似一句话的事，背后要串联定位、视觉认门、移动模块和结果回报。我们可以拿这样范围清楚的小任务，检查智能体能不能把每一步衔接稳当。",
      observations: [
        "目标没说清或者视野里看不到门时，智能体会不会乱猜？",
        "某一步模块返回超时或受阻时，它能不能换一种策略继续？",
        "整个任务下来，模型一共思考了几次、耗时能不能接受？",
      ],
    },
    evaluation: [
      { title: "端到端完成率", description: "在尽量少人工介入的条件下，任务是否真正达到完成标准。" },
      { title: "调用次数与耗时", description: "分别统计模型思考耗时和模块执行耗时，避免卡在反复推理里。" },
      { title: "异常恢复能力", description: "记录失败发生在哪一环，以及系统有没有合理地兜底或求助。" },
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
      "通用大模型很会聊天，但把它直接接到真实机器人上，常常会暴露两个问题：一是接口参数不够稳，二是在有限算力下思考太慢。我们从具体机器人任务的数据出发，通过微调、对照评测和部署优化，让开源模型更懂自己手里的这台机器。",
    question: "怎么让开源模型更稳、更快地听懂机器人任务？",
    input: "真实任务指令、工具调用样例与执行日志",
    output: "微调后的开源模型与可复现的评测结果",
    connects: "任务数据 · 开源微调 · 本地推理部署",
    topics: [
      {
        title: "从真实场景里攒出干净的数据",
        description: "围绕导航、导览、目标寻找等高频任务整理指令与接口调用样例，把训练集和独立测试集划干净，避免自欺欺人。",
        detail: "具体任务 → 结构化数据集",
      },
      {
        title: "用对照实验说话，不靠感觉调参",
        description: "先测清楚未微调的基线模型错在哪，再比较不同数据配比与训练方法对意图理解、格式遵循和拒答能力的影响。",
        detail: "基线模型 → 对照微调实验",
      },
      {
        title: "算力有限时，怎么跑得又稳又快",
        description: "结合实验室实际硬件条件测试量化与本地部署方案，在输出质量、响应延迟和显存开销之间找到工程上站得住脚的平衡。",
        detail: "离线评测 → 真实延迟与开销",
      },
    ],
    steps: [
      { title: "定清任务", description: "写明输入输出与错误类型" },
      { title: "整理数据", description: "收集、校对并拆分测试集" },
      { title: "基线对照", description: "比较微调前后的真实差异" },
      { title: "实景部署", description: "核对新问法表现与运行耗时" },
    ],
    example: {
      title: "同一个人换三种说法下指令，模型还能调对同一个模块吗？",
      description: "日常口语千变万化，但机器人底层模块的接口参数是严格的。我们可以用一组独立测试指令，检验模型能不能稳稳提取参数，并在信息缺失时主动提醒。",
      observations: [
        "换一种更口语化的表达后，模型还能不能准确识别意图？",
        "输出的工具名和参数格式，能不能直接通过严格接口校验？",
        "面对训练集里没见过的新场景，模型有没有出现胡乱编造？",
      ],
    },
    evaluation: [
      { title: "意图与格式准确率", description: "同时检查“理解对不对”和“参数能不能直接交给程序跑”。" },
      { title: "未见表达的泛化", description: "用独立测试集检查模型是不是只背熟了几种固定句式。" },
      { title: "推理速度与资源占用", description: "记录首字延迟、完整响应时间以及实际显存和算力开销。" },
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
      "让机器人向前走一米之后，下一次要走两米，显然没必要让大模型重新查一遍文档再写代码。我们基于 ROS 与设备开放 SDK，把定位、导航、交互和基础动作封装成参数清楚、状态可查的功能模块，让复杂任务像搭积木一样拼得起来。",
    question: "怎样把零散的底层接口，打磨成能复用的“大积木”？",
    input: "传感状态、地图信息、模块参数与设备接口",
    output: "可控动作执行、实时进度反馈与实验日志",
    connects: "ROS / SDK · 定位导航 · 实机系统联调",
    topics: [
      {
        title: "先对齐坐标系、时间和传感状态",
        description: "把里程计、激光雷达和设备本体状态整理成统一可读的接口，确保上层决策拿到的不是滞后或错位的数据。",
        detail: "原始传感流 → 可信状态信息",
      },
      {
        title: "设计粒度合适的功能模块",
        description: "围绕定点移动、避障绕行、语音播报、动作序列等常见需求，留好参数接口和状态回传，既不过于死板，也不至于太碎。",
        detail: "需求拆解 → 参数化功能单元",
      },
      {
        title: "先仿真排错，再上真机留日志",
        description: "在可视化与仿真环境跑顺逻辑后再上实机联调，完整记录每次运行的参数、异常和复盘结果，让实验真正可重复。",
        detail: "单模块测试 → 真机完整闭环",
      },
    ],
    steps: [
      { title: "摸清接口", description: "确认开放 SDK 与状态话题" },
      { title: "封装模块", description: "定义清楚输入参数与返回状态" },
      { title: "仿真预演", description: "先排查逻辑与坐标系问题" },
      { title: "真机复盘", description: "实机运行并记录异常与耗时" },
    ],
    example: {
      title: "从起点走到指定位置，并如实汇报“到了”还是“被挡住了”。",
      description: "看似基础的点到点导航，真正放到走廊或校园里就会遇到定位漂移、临时障碍和路线切换。把这一小段打磨稳，后面很多复杂任务才能站得住。",
      observations: [
        "出发前，模块怎么确认定位已经收敛、设备状态正常？",
        "半路被行人或桌椅挡住时，怎么区分“绕一下”和“过不去”？",
        "同样一条路线连续跑几次，稳定性和耗时波动有多大？",
      ],
    },
    evaluation: [
      { title: "重复运行的稳定性", description: "不看碰巧成功的那一次，看相同条件下连续多次跑的表现。" },
      { title: "状态反馈的诚实度", description: "成功、超时和受阻是否都能准确回传给上层智能体。" },
      { title: "模块复用成本", description: "换一个房间或换一个任务参数时，需要改多少代码。" },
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
      "激光雷达能告诉机器人前方障碍物的距离和分布，但要知道那里是不是一扇门、哪一份才是目标外卖，还得靠计算机视觉。我们研究怎么在光照、视角和遮挡不断变化的真实场景里，把相机画面变成机器人信得过的行动依据。",
    question: "机器人看到的画面，怎样变成行动系统信得过的判断？",
    input: "机载相机图像、连续视频帧与辅助距离观测",
    output: "目标类别、空间位置线索与置信度判断",
    connects: "目标检测 · 场景理解 · 视觉与雷达对齐",
    topics: [
      {
        title: "在移动视角下认准并跟住目标",
        description: "机器狗和人形机器人的相机高度、晃动与光照条件和网上的标准数据集很不一样，我们关注真实移动中的检测与跟踪表现。",
        detail: "连续画面 → 稳定目标信息",
      },
      {
        title: "从“框出物体”走向“理解任务场景”",
        description: "结合当下要做的事判断画面里哪些信息关键：这扇门开着还是关着？前面是展板还是通道？哪些情况需要走近再看一眼？",
        detail: "视觉特征 → 任务可用判断",
      },
      {
        title: "结合雷达与坐标，且如实汇报不确定性",
        description: "把二维检测结果和深度、雷达或地图信息对齐成空间位置；当画面模糊或目标相似拿不准时，把不确定性明确传给上层。",
        detail: "多源感知对齐 → 稳妥决策依据",
      },
    ],
    steps: [
      { title: "采准场景", description: "明确机载视角、光照与距离" },
      { title: "识别定位", description: "检测目标并换算空间位置" },
      { title: "跨帧关联", description: "应对遮挡、移动与短暂丢失" },
      { title: "交接任务", description: "连同置信度交给导航与智能体" },
    ],
    example: {
      title: "逆光、偏角或者有人走过时，机器人还能认出那扇门吗？",
      description: "在桌上识别一个水杯很容易，但让移动中的机器人在走廊里稳定认出门、展牌或指定物品，往往要直面光照变化、遮挡和相似物干扰。",
      observations: [
        "画面里出现外形接近的物体时，模型会不会认混？",
        "行人挡住目标一两秒之后，系统能不能重新接上跟踪？",
        "识别置信度偏低时，任务系统会不会先调整视角再确认？",
      ],
    },
    evaluation: [
      { title: "真实场景识别率", description: "重点看移动视角、逆光和部分遮挡下的准确度与误报率。" },
      { title: "定位与对齐误差", description: "检查换算到真实空间坐标后的距离和方向是否够导航使用。" },
      { title: "帧率与端侧延迟", description: "在机载或局域算力条件下，视觉输出能不能跟得上运动节奏。" },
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
