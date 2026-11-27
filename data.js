"use strict";
const competitions = [
  {
    "id": "4c",
    "name": "中国大学生计算机设计大赛（4C）",
    "short": "计算机设计，让技术有表达。",
    "en": "COMPUTER DESIGN / 4C",
    "image": "01-code.svg",
    "tags": [
      "技术开发",
      "视觉设计",
      "AIGC",
      "游戏与交互"
    ],
    "keywords": "4c 计算机设计 软件 程序 人工智能 AI 数据可视化 动画 交互 游戏 代码",
    "intro": "以计算机技术与作品创作为连接点。官网列有软件应用与开发、人工智能应用、信息可视化、数媒静态设计、动漫与短片、游戏与交互等类别，适合用完整作品呈现技术与表达能力。",
    "directions": "软件应用与开发、人工智能应用、信息可视化、数媒游戏与交互等（官网类别摘要）。",
    "time": "常规时间未核实。官网可见 2026 年 4 月作品提交要求及 7—8 月决赛动态；仅作当年进程参考，不代表当前可报名。",
    "prep": "围绕真实问题完成可运行原型；同步整理技术文档、交互流程与作品演示，提前向学校确认校内选拔安排。",
    "url": "https://jsjds.blcu.edu.cn/",
    "status": "已读取官网内容",
    "route": [
      "核心冲刺"
    ]
  },
  {
    "id": "cmit",
    "name": "全国大学生数字媒体科技作品及创意竞赛",
    "short": "把想象，做成可体验的世界。",
    "en": "DIGITAL MEDIA / CMIT",
    "image": "02-media.svg",
    "tags": [
      "技术开发",
      "AIGC",
      "游戏与交互"
    ],
    "keywords": "数媒 科技 创意 cmit 数字媒体 VR AR 虚拟现实 游戏 人工智能 AI",
    "intro": "面向高校学生的数字媒体科技与创意实践赛事。官方介绍强调数字媒体、人工智能、虚拟现实与数字创意，通过作品创作和展示答辩连接技术实践与创意表达。",
    "directions": "数字媒体、人工智能、虚拟现实、数字创意；具体类别与命题须查当届参赛指南。",
    "time": "常规时间未核实。2026 官网公布 10 月作品提交、11 月选拔与总决赛、12 月颁奖计划；本页不判断实时报名状态。",
    "prep": "优先完成一个可体验的核心交互；为视听、游戏或智能应用准备清晰的演示视频，并记录素材版权与 AI 工具使用情况。",
    "url": "https://www.cmit.cn/",
    "status": "已读取官网内容",
    "route": [
      "核心冲刺"
    ]
  },
  {
    "id": "3c",
    "name": "中国好创意暨全国数字艺术设计大赛（3C）",
    "short": "让好创意，拥有自己的语言。",
    "en": "GOOD IDEA / 3C",
    "image": "03-creative.svg",
    "tags": [
      "视觉设计",
      "AIGC",
      "游戏与交互"
    ],
    "keywords": "3c 中国好创意 艺术 平面 视觉 动画 数字艺术 AIGC 创意",
    "intro": "聚焦创意与数字艺术表达的赛事入口。可从视觉叙事、数字影像与交互表达等兴趣出发寻找适合的当届类别；本页专业标签用于选赛导航，不等同于官方赛道名称。",
    "directions": "本站匹配方向：视觉传达、数字艺术、动画影像、创意交互。正式类别请查当届官方公告。",
    "time": "常规举办时间待核实；不同专项赛或组别可能采用独立日程，请查看当届官方征稿通知。",
    "prep": "从一个鲜明的视觉概念出发，形成完整的创作逻辑、视觉系统与过程记录；使用 AIGC 前核对对应类别的工具与版权要求。",
    "url": "https://www.cdec.org.cn/",
    "status": "已读取官网内容",
    "route": [
      "创意设计"
    ]
  },
  {
    "id": "innovation",
    "name": "中国国际大学生创新大赛",
    "short": "从一个想法，到真实的改变。",
    "en": "INNOVATION / ENTREPRENEURSHIP",
    "image": "04-innovation.svg",
    "tags": [
      "创新创业",
      "技术开发"
    ],
    "keywords": "互联网+ 互联网加 创新创业 商业计划 产品 创新大赛 创业",
    "intro": "面向大学生创新实践的赛事。官方平台展示高教主赛道、青年红色筑梦之旅、职教与产业等赛道；数字媒体项目可结合技术产品、文化创意服务与真实应用场景探索参赛方向。",
    "directions": "高教主赛道、青年红色筑梦之旅、产业赛道等；须按团队身份与项目阶段确认适用组别。",
    "time": "常规举办时间待核实。校级选拔、省级复赛与总决赛安排可能不同，请同步关注学校通知和官方当届日程。",
    "prep": "先验证用户需求，再制作产品原型；准备用户访谈、试用反馈、团队分工、商业模式与路演材料，避免只停留在概念。",
    "url": "https://cy.ncss.cn/",
    "status": "已读取官方平台内容",
    "route": [
      "创新创业"
    ]
  },
  {
    "id": "lanqiao",
    "name": "蓝桥杯视觉艺术设计赛",
    "short": "用设计，建立被记住的表达。",
    "en": "VISUAL ART / LANQIAO",
    "image": "05-type.svg",
    "tags": [
      "视觉设计",
      "AIGC"
    ],
    "keywords": "蓝桥杯 视觉艺术 字体 海报 品牌 平面 设计 lanqiao",
    "intro": "蓝桥杯视觉艺术设计赛入口，适合关注视觉表达与设计实践的学生。当前官网返回页面但未提取到正文，因此具体组别、命题与提交要求尚未核实。",
    "directions": "本站匹配方向：字体、海报、品牌视觉、数字设计。是否设对应类别及是否允许 AIGC，以当届规则为准。",
    "time": "常规举办时间待核实；请在官方站点查看当届报名、作品提交与评审安排。",
    "prep": "选择一个明确命题，开展视觉调研和版式推敲；整理设计说明、创作过程与规范导出文件，按实际征稿规格提交。",
    "url": "https://design.lanqiao.cn/",
    "status": "页面已响应；动态正文未提取，赛制待人工确认",
    "route": [
      "创意设计"
    ]
  },
  {
    "id": "ncccu",
    "name": "全国高校计算机能力挑战赛",
    "short": "把基础能力，连接成解决力。",
    "en": "COMPUTING / NCCCU",
    "image": "06-system.svg",
    "tags": [
      "技术开发",
      "视觉设计"
    ],
    "keywords": "计算机能力 挑战赛 ncccu 程序设计 数据 算法 办公 软件",
    "intro": "以计算机能力为主题的竞赛入口。本站建议将其作为专项能力训练的选赛起点，结合个人基础选择当届开放项目；这一建议不代表赛事官方难度评级。",
    "directions": "本站匹配方向：程序设计、数据处理、数字内容与计算机应用。具体赛项、参赛资格请核对官方通知。",
    "time": "常规举办时间待核实；各赛项可能分别安排报名和考试，请以当届对应赛项通知为准。",
    "prep": "先确认赛项与考核方式，再按知识点安排训练；为程序类方向建立错题与代码复盘，为作品类方向积累完整案例。",
    "url": "https://www.ncccu.org.cn/",
    "status": "已读取官网内容",
    "route": [
      "入门练手"
    ]
  },
  {
    "id": "beijing",
    "name": "北京市大学生数字媒体设计竞赛",
    "short": "以城市为灵感，以数字为媒介。",
    "en": "CITY & MEDIA / BEIJING",
    "image": "07-city.svg",
    "tags": [
      "视觉设计",
      "技术开发",
      "游戏与交互"
    ],
    "keywords": "北京 数媒 城市 数字媒体设计 动画 CG 游戏 虚拟现实 APP",
    "intro": "北京市教育委员会主办、北京印刷学院承办。2026 年官方通知面向北京地区普通高校全日制在校生，鼓励跨学科、跨专业参与，主题为“数字创意，协同创新”。",
    "directions": "2026 通知：数字创意、互联网及多媒体应用、游戏与虚拟现实、数字媒体视听艺术四类。",
    "time": "2026 年通知：7 月 1 日—9 月 20 日报名，9 月 20 日作品截止，10 月 15—30 日评审。该报名期已结束；不代表后续届次安排。",
    "prep": "围绕文化与城市体验形成原创选题；区分创意类展示与应用类可运行作品要求，并提前联系学校完成汇总与盖章。",
    "url": "https://jw.beijing.gov.cn/gjc/tzgg_15688/202606/t20260623_4711507.html",
    "status": "已读取北京市教委 2026 年官方通知",
    "route": [
      "本地优势"
    ]
  },
  {
    "id": "huacan",
    "name": "新锐设计竞赛·华灿奖",
    "short": "让文化，在当代重新绽放。",
    "en": "CULTURE & DESIGN / HUACAN",
    "image": "08-culture.svg",
    "tags": [
      "视觉设计",
      "创新创业"
    ],
    "keywords": "华灿奖 新锐 文创 文化 当代 艺术 设计 huacan",
    "intro": "作为扩展赛事收录的设计竞赛入口，供关注文化创意与当代设计的学生进一步了解。当前指定官网抓取超时，赛事介绍、组别与时间尚未取得官方内容验证。",
    "directions": "本站兴趣匹配：文创设计、文化表达、当代视觉。正式参赛方向与学生参赛资格待官方核实。",
    "time": "常规举办时间待核实；官网本次抓取超时，请稍后访问用户提供的原始官网确认当届征集安排。",
    "prep": "从文化调研出发，提炼可转化为当代产品或视觉系统的设计语言；保留出处、设计迭代与实物或场景呈现。",
    "url": "https://www.huacanjiang.com/",
    "status": "抓取超时，未验证可访问性；保留用户提供的原始地址",
    "route": [
      "创意设计"
    ],
    "extension": true
  }
];
const officialCovers = {
  "4c": {
    "name": "中国大学生计算机设计大赛（4C）",
    "page": "https://jsjds.blcu.edu.cn/",
    "url": "https://2026.jsjds.com.cn/assets/logo-e7c8b0a1.svg",
    "kind": "logo",
    "license": "approved",
    "file": "4c-official-logo.svg",
    "width": 442.8,
    "height": 419.3,
    "bg": "#F2F1EC",
    "year": "官方独立 SVG 无年份、届次或日期",
    "description": "官网链接的竞赛平台提供的独立彩色赛事标识；官方 SVG 原文件完整保留，未经重绘、改色或裁切",
    "category": "COMPUTER DESIGN",
    "shortLabel": "4C",
    "theme": "CODE / CREATE",
    "visualBounds": [
      442.8,
      419.3
    ],
    "visualCenter": [
      221.4,
      209.65
    ],
    "originalSha256": "e7c8b0a111cad575df90ba0cae8dd702b480b6bdb1c4d14e09ab6f970c33dd7f"
  },
  "cmit": {
    "name": "全国大学生数字媒体科技作品及创意竞赛",
    "page": "https://www.cmit.cn/",
    "url": "https://static.cmit.cn/statics2026/images/logo.png",
    "kind": "logo",
    "license": "approved",
    "file": "cmit-header.webp",
    "width": 1200,
    "height": 900,
    "bg": "#F2F1EC",
    "year": "无年份、届次或日期",
    "description": "官网页眉的完整赛事标识与中英文标准字，保留原始比例和颜色；以深色底衬显示白字。",
    "category": "DIGITAL MEDIA",
    "shortLabel": "CMIT",
    "theme": "MEDIA / EXPERIENCE",
    "visualBounds": [
      859,
      179
    ],
    "visualCenter": [
      600,
      450
    ],
    "originalSha256": "3bb4698ed3c679b97cd4f763361354c249e0fe634817defcc86f857cc64841bf"
  },
  "3c": {
    "name": "中国好创意暨全国数字艺术设计大赛（3C）",
    "page": "https://www.cdec.org.cn/articleDetail/2265",
    "url": "https://storage.cdec.org.cn/hcy/2025/12/20251210140342267-daj5.pdf",
    "kind": "logo",
    "license": "approved",
    "file": "cdec-exhibition.webp",
    "width": 1200,
    "height": 900,
    "bg": "#F2F1EC",
    "year": "无年份、届次或日期",
    "description": "官网资料下载提供的红绿人物与像素图案完整 Logo",
    "category": "CREATIVE ARTS",
    "shortLabel": "中国好创意",
    "theme": "IDEA / EXPRESSION",
    "visualBounds": [
      580,
      343
    ],
    "visualCenter": [
      600,
      435
    ]
  },
  "innovation": {
    "name": "中国国际大学生创新大赛",
    "page": "https://cxcy.jisu.edu.cn/info/1069/1182.htm",
    "url": "https://cxcy.jisu.edu.cn/__local/D/5A/33/B043865CE027A14CDCA7512EB3E_283B3E49_1168A.jpg",
    "kind": "logo",
    "license": "approved",
    "file": "innovation-exhibition.webp",
    "width": 1200,
    "height": 900,
    "bg": "#F2F1EC",
    "year": "无年份、届次或日期",
    "description": "红蓝赛事标识；官网同形标识与高校官方 Logo 释义交叉核验",
    "category": "INNOVATION",
    "shortLabel": "创新大赛",
    "theme": "IDEA / IMPACT",
    "visualBounds": [
      480,
      376
    ],
    "visualCenter": [
      600,
      435
    ]
  },
  "lanqiao": {
    "name": "蓝桥杯视觉艺术设计赛",
    "page": "https://design.lanqiao.cn/",
    "url": "https://lanqiaobei-dasai.oss-cn-hangzhou.aliyuncs.com/resources/%E8%93%9D%E6%A1%A5%E6%9D%AF%E5%A4%A7%E8%B5%9BLOGO%E6%B0%B4%E5%8D%B0.rar",
    "kind": "logo",
    "license": "approved",
    "file": "lanqiao-exhibition.webp",
    "width": 1200,
    "height": 900,
    "bg": "#F2F1EC",
    "year": "无年份、届次或日期",
    "description": "设计赛官网提供的蓝桥杯大赛 Logo 与视觉艺术设计赛名称",
    "category": "VISUAL DESIGN",
    "shortLabel": "蓝桥杯",
    "theme": "FORM / COMMUNICATION",
    "visualBounds": [
      760,
      153
    ],
    "visualCenter": [
      600,
      435
    ]
  },
  "ncccu": {
    "name": "全国高校计算机能力挑战赛",
    "page": "https://www.ncccu.org.cn/",
    "url": "https://www.ncccu.org.cn/static/index/images/logo.png",
    "kind": "logo",
    "license": "approved",
    "file": "ncccu-exhibition.webp",
    "width": 1200,
    "height": 900,
    "bg": "#F2F1EC",
    "year": "无年份、届次或日期",
    "description": "NCCCU 官网常设白色标识；原图 166×62，清晰度受源文件限制",
    "category": "COMPUTING",
    "shortLabel": "NCCCU",
    "theme": "SKILL / POSSIBILITY",
    "visualBounds": [
      430,
      161
    ],
    "visualCenter": [
      600,
      435
    ]
  },
  "beijing": {
    "name": "北京市大学生数字媒体设计竞赛",
    "page": "https://jw.beijing.gov.cn/gjc/tzgg_15688/202606/t20260623_4711507.html",
    "url": "",
    "kind": "text",
    "license": "original-text",
    "file": "digital-media-design.svg",
    "width": 1200,
    "height": 900,
    "bg": "#F2F1EC",
    "year": "无年份、届次或日期",
    "description": "本站原创数字媒体设计主题文字展板；未核实赛事专用常设标识。",
    "category": "DIGITAL CULTURE",
    "shortLabel": "数字媒体设计",
    "theme": "CITY / IMAGINATION",
    "visualBounds": [
      1040,
      540
    ],
    "visualCenter": [
      600,
      444
    ]
  },
  "huacan": {
    "name": "新锐设计竞赛·华灿奖",
    "page": "https://www.cahe.edu.cn/site/term/906.html",
    "url": "https://cmsfiles.zhongkefu.com.cn/caheedu/gdjy/6347d5edbfbd9.jpg",
    "kind": "logo",
    "license": "approved",
    "file": "huacan-exhibition.webp",
    "width": 1200,
    "height": 900,
    "bg": "#F2F1EC",
    "year": "无年份、届次或日期",
    "description": "中国高等教育学会赛事入口的常设华灿奖品牌图，完整保留原图",
    "category": "CULTURE & DESIGN",
    "shortLabel": "华灿奖",
    "theme": "CULTURE / RENEWAL",
    "visualBounds": [
      580,
      269
    ],
    "visualCenter": [
      600,
      435
    ]
  }
};
