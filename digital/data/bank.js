'use strict';
window.DIGITAL_BANK = {
  "chapters": [
    {
      "id": "ch1",
      "symbol": "01",
      "name": "第1章 数制和码制",
      "short": "数制码制",
      "desc": "进制互转、补码加减防溢出、8421BCD / 余3 / 格雷码与最小编码位数"
    },
    {
      "id": "ch2",
      "symbol": "02",
      "name": "第2章 逻辑代数基础",
      "short": "逻辑代数",
      "desc": "逻辑运算、反演/对偶定理、标准项展开、卡诺图与或/或与式化简"
    },
    {
      "id": "ch3",
      "symbol": "03",
      "name": "第3章 门电路",
      "short": "门电路",
      "desc": "TTL/CMOS 开关特性、噪声容限、扇出系数、多余端悬空/下拉、OC/OD 与三态总线"
    },
    {
      "id": "ch4",
      "symbol": "04",
      "name": "第4章 组合逻辑电路",
      "short": "组合逻辑",
      "desc": "组合分析与门级设计、74LS138/154、74LS151/153、74LS283、CC14585 与竞争冒险"
    },
    {
      "id": "ch5",
      "symbol": "05",
      "name": "第5章 触发器与存储器",
      "short": "触发与存储",
      "desc": "SR/JK/D/T 触发器特性方程与转换、一次翻转、RAM2114 字位扩展与 ROM/PROM"
    },
    {
      "id": "ch6",
      "symbol": "06",
      "name": "第6章 时序逻辑电路",
      "short": "时序电路",
      "desc": "同步/异步时序五步法与自启动、74LS160/161 改任意进制与级联、序列发生器"
    },
    {
      "id": "ch7",
      "symbol": "07",
      "name": "第7章 脉冲产生与整形",
      "short": "脉冲与555",
      "desc": "RC 充放电通用公式、施密特/单稳态/多谐振荡器、555 定时器与占空比调节"
    },
    {
      "id": "ch8",
      "symbol": "08",
      "name": "第8章 数模与模数转换",
      "short": "DAC/ADC",
      "desc": "权电阻/倒T型 DAC、线性 ADC 换算、并联比较/逐次逼近/双积分 ADC 对比"
    },
    {
      "id": "verilog",
      "symbol": "HDL",
      "name": "Verilog 与可编程器件",
      "short": "Verilog/PLD",
      "desc": "Verilog 识读、位拼接/归约/integer、阻塞与非阻塞、不完整条件推断触发器与 PLD"
    },
    {
      "id": "lecture",
      "symbol": "考",
      "name": "期末重点与答题特训",
      "short": "考前特训",
      "desc": "期末高频新题特训：噪声容限符号、教材规范辨析、波形规范、分点简答与顶层框图"
    }
  ],
  "papers": [
    {
      "id": "mock-a",
      "name": "全真模拟卷 A（高频母题精选）",
      "subtitle": "100 分闭卷冲刺 · 保底 85+ 必刷",
      "kind": "mock",
      "minutes": 120,
      "source": "10 单选 (20 分) + 7 组高频必考大题 (80 分)"
    },
    {
      "id": "mock-b",
      "name": "全真模拟卷 B（易错压轴冲刺）",
      "subtitle": "100 分闭卷冲刺 · 易错压轴 95+",
      "kind": "mock",
      "minutes": 120,
      "source": "10 单选 (20 分) + 7 组压轴易错大题 (80 分)"
    },
    {
      "id": "2023s-b",
      "name": "2022-2023 第二学期 B 卷",
      "subtitle": "历年期末真题 · 含 Verilog 新题",
      "kind": "past",
      "minutes": 120,
      "source": "PDF P3–11 · 已补全大题八 RAM2114 解析"
    },
    {
      "id": "2023s-a",
      "name": "2022-2023 第二学期 A 卷",
      "subtitle": "历年期末真题 · 含最简或与式 / PROM / Verilog",
      "kind": "past",
      "minutes": 120,
      "source": "PDF P12–22 · 已订正单选 05 与大题二"
    },
    {
      "id": "2022f",
      "name": "2022-2023 第一学期卷",
      "subtitle": "历年真题精简卷 · 74154 / 4-T / 双 74191",
      "kind": "past",
      "minutes": 90,
      "source": "PDF P23–29 · 已订正填空 07 与大题九"
    },
    {
      "id": "2021s",
      "name": "2020-2021 第二学期卷",
      "subtitle": "历年期末真题 · CC14585 / 555+161+138",
      "kind": "past",
      "minutes": 120,
      "source": "PDF P30–35 · 已全卷补全详解"
    },
    {
      "id": "2020s",
      "name": "2019-2020 第二学期卷",
      "subtitle": "历年期末真题 · 全卷独立补全详解",
      "kind": "past",
      "minutes": 120,
      "source": "PDF P37–42 · 已全卷补全详解"
    },
    {
      "id": "2018f",
      "name": "2018-2019 第一学期卷",
      "subtitle": "历年期末真题 · 8 填空 + 10 判断 + 7 大题",
      "kind": "past",
      "minutes": 120,
      "source": "PDF P44–50 · 已全卷补全详解"
    },
    {
      "id": "2018s",
      "name": "2017-2018 第二学期 A/B 卷",
      "subtitle": "历年期末真题 · 血型匹配 / 74138 全加器",
      "kind": "past",
      "minutes": 120,
      "source": "PDF P52–66 · A/B 同卷合并"
    },
    {
      "id": "2016s",
      "name": "2015-2016 第二学期 A 卷",
      "subtitle": "历年期末真题 · 六门判错 / 555 门铃",
      "kind": "past",
      "minutes": 120,
      "source": "PDF P67–75 · 已订正多处原解错漏"
    },
    {
      "id": "2015s",
      "name": "2014-2015 第二学期 A 卷",
      "subtitle": "历年期末真题 · 高频母题蓝本",
      "kind": "past",
      "minutes": 120,
      "source": "PDF P76–86 · 已订正 6 处高危错解"
    },
    {
      "id": "2014s",
      "name": "2013-2014 第二学期 A 卷",
      "subtitle": "历年期末真题 · 双 74160 模 66 / RAM2114",
      "kind": "past",
      "minutes": 120,
      "source": "PDF P87–96 · 完整真题解析"
    }
  ],
  "topics": [
    {
      "id": "t1",
      "name": "专项 01 · 数制编码与逻辑化简",
      "desc": "第 1–2 章 + Verilog 基础",
      "variantCount": 2,
      "questionIds": [
        "var-t1-01",
        "var-t1-02",
        "past-2023s-b-01",
        "past-2023s-b-02",
        "past-2023s-b-03",
        "past-2023s-b-09",
        "past-2023s-b-10",
        "past-2023s-b-11",
        "past-2023s-a-01",
        "past-2023s-a-02",
        "past-2023s-a-09",
        "past-2023s-a-10",
        "past-2023s-a-11",
        "past-2022f-01",
        "past-2022f-02",
        "past-2022f-03",
        "past-2022f-04",
        "past-2022f-07",
        "past-2021s-01",
        "past-2021s-02",
        "past-2021s-11",
        "past-2020s-01",
        "past-2020s-02",
        "past-2020s-03",
        "past-2020s-12",
        "past-2018f-01",
        "past-2018f-02",
        "past-2018f-19",
        "past-2018f-20",
        "past-2018s-01",
        "past-2018s-02",
        "past-2018s-04",
        "past-2018s-11",
        "past-2016s-01",
        "past-2016s-02",
        "past-2016s-03",
        "past-2016s-04",
        "past-2016s-12",
        "past-2015s-01",
        "past-2015s-03",
        "past-2015s-07",
        "past-2014s-01",
        "past-2014s-02",
        "past-2014s-04",
        "past-2014s-11"
      ]
    },
    {
      "id": "t2",
      "name": "专项 02 · 门电路判错与电平分析",
      "desc": "第 3 章 TTL/CMOS 门电路与总线",
      "variantCount": 2,
      "questionIds": [
        "var-t2-03",
        "var-t2-04",
        "past-2023s-b-12",
        "past-2023s-a-03",
        "past-2023s-a-04",
        "past-2023s-a-12",
        "past-2021s-04",
        "past-2021s-05",
        "past-2021s-11",
        "past-2020s-04",
        "past-2020s-13",
        "past-2018f-11",
        "past-2018f-17",
        "past-2018f-03",
        "past-2018f-08",
        "past-2018f-20",
        "past-2018s-05",
        "past-2018s-07",
        "past-2016s-05",
        "past-2016s-11",
        "past-2015s-04",
        "past-2014s-03"
      ]
    },
    {
      "id": "t3",
      "name": "专项 03 · 组合逻辑设计与 MSI 芯片",
      "desc": "第 4 章水箱/血型/74138/151/CC14585 与冒险",
      "variantCount": 2,
      "questionIds": [
        "var-t3-05",
        "var-t3-06",
        "past-2023s-b-07",
        "past-2023s-b-13",
        "past-2023s-a-16",
        "past-2023s-a-13",
        "past-2022f-05",
        "past-2022f-08",
        "past-2021s-08",
        "past-2021s-12",
        "past-2021s-11",
        "past-2021s-13",
        "past-2020s-05",
        "past-2020s-12",
        "past-2020s-11",
        "past-2018f-15",
        "past-2018f-18",
        "past-2018f-06",
        "past-2018f-21",
        "past-2018f-22",
        "past-2018s-03",
        "past-2018s-08",
        "past-2018s-12",
        "past-2018s-13",
        "past-2016s-06",
        "past-2016s-13",
        "past-2015s-05",
        "past-2015s-11",
        "past-2015s-13",
        "past-2014s-05",
        "past-2014s-12",
        "past-2014s-13"
      ]
    },
    {
      "id": "t4",
      "name": "专项 04 · 触发器转换与半导体存储器",
      "desc": "第 5 章触发器、RAM2114 扩展与 PROM/ROM",
      "variantCount": 2,
      "questionIds": [
        "var-t4-07",
        "var-t4-08",
        "past-2023s-b-17",
        "past-2023s-a-05",
        "past-2023s-a-17",
        "past-2021s-10",
        "past-2021s-16",
        "past-2020s-06",
        "past-2020s-07",
        "past-2020s-09",
        "past-2020s-16",
        "past-2018f-12",
        "past-2018f-14",
        "past-2018f-05",
        "past-2018f-06",
        "past-2018f-07",
        "past-2018s-06",
        "past-2018s-17",
        "past-2016s-07",
        "past-2016s-08",
        "past-2016s-09",
        "past-2016s-17",
        "past-2015s-02",
        "past-2015s-06",
        "past-2015s-10",
        "past-2015s-14",
        "past-2014s-06",
        "past-2014s-07",
        "past-2014s-08",
        "past-2014s-09",
        "past-2014s-16"
      ]
    },
    {
      "id": "t5",
      "name": "专项 05 · 时序电路分析与波形状态图",
      "desc": "第 6 章（上）分立同步/异步时序五步法",
      "variantCount": 2,
      "questionIds": [
        "var-t5-09",
        "var-t5-10",
        "past-2023s-b-14",
        "past-2023s-a-06",
        "past-2023s-a-14",
        "past-2022f-05",
        "past-2022f-09",
        "past-2021s-07",
        "past-2021s-14",
        "past-2020s-14",
        "past-2018f-24",
        "past-2018s-06",
        "past-2018s-14",
        "past-2016s-08",
        "past-2016s-14",
        "past-2015s-16",
        "past-2014s-14"
      ]
    },
    {
      "id": "t6",
      "name": "专项 06 · 集成计数器与序列发生器",
      "desc": "第 6 章（下）74160/161 改进制、级联与序列",
      "variantCount": 2,
      "questionIds": [
        "var-t6-11",
        "var-t6-12",
        "past-2023s-b-04",
        "past-2023s-b-06",
        "past-2023s-b-16",
        "past-2023s-a-07",
        "past-2023s-a-16",
        "past-2022f-06",
        "past-2022f-09",
        "past-2022f-10",
        "past-2021s-09",
        "past-2021s-17",
        "past-2021s-15",
        "past-2020s-08",
        "past-2020s-17",
        "past-2020s-15",
        "past-2018f-13",
        "past-2018f-16",
        "past-2018f-23",
        "past-2018s-03",
        "past-2018s-16",
        "past-2016s-06",
        "past-2016s-16",
        "past-2015s-08",
        "past-2015s-12",
        "past-2014s-17",
        "past-2014s-15"
      ]
    },
    {
      "id": "t7",
      "name": "专项 07 · 555 定时器与 DAC/ADC",
      "desc": "第 7–8 章脉冲电路与数据转换",
      "variantCount": 2,
      "questionIds": [
        "var-t7-13",
        "var-t7-14",
        "past-2023s-b-05",
        "past-2023s-b-08",
        "past-2023s-b-15",
        "past-2023s-a-08",
        "past-2023s-a-15",
        "past-2021s-03",
        "past-2021s-06",
        "past-2021s-17",
        "past-2020s-10",
        "past-2020s-17",
        "past-2018f-09",
        "past-2018f-10",
        "past-2018f-04",
        "past-2018f-25",
        "past-2018s-09",
        "past-2018s-10",
        "past-2018s-15",
        "past-2016s-10",
        "past-2016s-15",
        "past-2015s-09",
        "past-2015s-15",
        "past-2014s-10"
      ]
    }
  ],
  "kps": [
    {
      "id": "30",
      "title": "如何用74LS160与74LS161异步清零和同步置数改任意进制？",
      "chapter": "ch6",
      "tier": "★★★ 高频",
      "freq": 12,
      "bigFreq": 10,
      "summary": "**同步置数（$\\overline{LD}$）测最后一个有效态 $M-1$，异步清零（$\\overline{R}$）测第一个无效态 $M$；差 1 个数整题进制全错。**\n- 74LS160 模 10（`0000~1001`）、74LS161 模 16（`0000~1111`），均需 $S_1=S_2=1$、上升沿 $CP\\uparrow$；未用的控制端（$\\overline{R}$ 或 $\\overline{LD}$）必须明确接高电平 `1`。\n- 从 `0000` 计数改模 $M$：优先用无毛刺的**同步置数法**（$D_3D_2D_1D_0=0000$，检测 $M-1$ 用与非门输出接 $\\overline{LD}$）；题目指定异步清零时，检测瞬态 $M$ 接 $\\overline{R}$。\n- 写完反馈逻辑式后，务必检验所有无效态能否落入有效循环并画出完整状态图。",
      "questionIds": [
        "past-2023s-b-06",
        "past-2023s-a-16",
        "past-2022f-06",
        "past-2022f-10",
        "past-2021s-15",
        "past-2021s-17",
        "past-2020s-15",
        "past-2020s-17",
        "past-2018f-23",
        "past-2018s-16",
        "past-2016s-16",
        "past-2015s-12",
        "hw-ch6-33",
        "hw-ch6-35"
      ]
    },
    {
      "id": "09",
      "title": "如何用卡诺图求最简与或式（含约束项与无关项）？",
      "chapter": "ch2",
      "tier": "★★★ 高频",
      "freq": 12,
      "bigFreq": 7,
      "summary": "**行列按格雷码 `00, 01, 11, 10` 排布；先展开约束条件填 `×`，再圈最大最少的 $2^i$ 格 `1` 圈（`1` 写原变量、`0` 写反变量）。**\n- 约束条件如 $AB+BC=0$ 须先展开为使左式为 `1` 的全部最小项 $\\sum d(\\cdots)$（如 $m_6,m_7,m_{12}\\sim m_{15}$）。\n- `×` 只在能把 `1` 圈扩成更大 $2^i$ 方块时当 `1` 用，绝不能为凑圈而单独圈 `×`；先找只被一个大圈覆盖的孤立 `1`（本质蕴含项）。\n- 交卷前任抽原函数 1 个最小项和 1 个非最小项代回化简式验算，5 秒排错。",
      "questionIds": [
        "past-2023s-b-02",
        "past-2023s-b-11",
        "past-2022f-04",
        "past-2021s-11",
        "past-2020s-03",
        "past-2020s-12",
        "past-2018f-19",
        "past-2018s-11",
        "past-2016s-12",
        "past-2015s-03",
        "past-2014s-04",
        "past-2014s-11",
        "hw-ch2-14",
        "hw-ch2-15"
      ]
    },
    {
      "id": "32",
      "title": "移位寄存器与74160加74151序列信号发生器怎么设计？",
      "chapter": "ch6",
      "tier": "★★★ 高频",
      "freq": 12,
      "bigFreq": 5,
      "summary": "**计数型序列发生器两步秒杀：先用 74160/161 构成模 $M$（序列长度）计数器，再把 $Q_2Q_1Q_0$ 接 74151 地址端、按序列逐位填 $D_0\\sim D_{M-1}$。**\n- 常见 7 位序列（如 `0110011`、`1011001`）：74160 置数端预置 `0000`，用与非门测末态 `0110` 得 $\\overline{LD}=\\overline{Q_2Q_1}$（切勿像 `16A 七` 原解那样漏画反馈门！），74151 使能 $\\overline{S}=0$。\n- 移位寄存器客观题必背：串/并转换用移位寄存器；$n$ 位环形计数器模 $M=n$，$n$ 位扭环形（约翰逊）计数器模 $M=2n$。",
      "questionIds": [
        "past-2023s-b-04",
        "past-2023s-b-16",
        "past-2023s-a-07",
        "past-2022f-09",
        "past-2020s-08",
        "past-2018f-13",
        "past-2018s-03",
        "past-2018s-16",
        "past-2016s-06",
        "past-2016s-16",
        "past-2015s-08",
        "past-2014s-17",
        "hw-ch6-36",
        "hw-ch6-37"
      ]
    },
    {
      "id": "29",
      "title": "异步与混合时序电路如何判时钟沿、画波形与判自启动？",
      "chapter": "ch6",
      "tier": "★★★ 高频",
      "freq": 9,
      "bigFreq": 7,
      "summary": "**五步法铁律：先写时钟方程盯紧触发沿（$\\overline{Q_0}\\downarrow \\iff Q_0\\uparrow$），没来有效沿的触发器次态直接保持原值。**\n- 完整写齐：① 时钟方程（标触发沿）→ ② 驱动方程 → ③ 状态方程（注明生效边沿）→ ④ 填满 $2^n$ 行状态表与至少 6 拍波形 → ⑤ 完整状态图（含偏离态）与自启动结论。\n- 高频母题（`23B 五`/`20 五`/`15A 七`/`16A 五`）：3-JK 混合异步五进制循环为 `000→011→110→010→001→000`，`110→010` 并非自锁，**能够自启动**。",
      "questionIds": [
        "past-2023s-b-14",
        "past-2023s-a-06",
        "past-2023s-a-14",
        "past-2021s-07",
        "past-2020s-14",
        "past-2018s-14",
        "past-2016s-14",
        "past-2015s-16",
        "past-2014s-14"
      ]
    },
    {
      "id": "16",
      "title": "组合逻辑电路如何分析（含OC线与、传输门与全加器）？",
      "chapter": "ch4",
      "tier": "★★★ 高频",
      "freq": 9,
      "bigFreq": 5,
      "summary": "**从左到右逐级写逻辑式 → 德摩根化简 → 列完整真值表 → 一句话点破工程功能（全加器、奇偶校验、多数表决、译码比较）。**\n- 国标框图符号 `=1` 是**异或门**（不是同或门！`15A 二` 原解因此全错）；常见两位门组成全加器必化为 $S = A\\oplus B\\oplus C_I$、$C_O = AB + (A\\oplus B)C_I$。\n- 遇到 OC 门并联节点直接做逻辑与（线与），遇到传输门先看控制端谁导通再分段合并。",
      "questionIds": [
        "past-2022f-05",
        "past-2022f-08",
        "past-2020s-11",
        "past-2018f-06",
        "past-2018f-21",
        "past-2018s-03",
        "past-2016s-06",
        "past-2015s-11",
        "past-2014s-12",
        "hw-ch4-23",
        "hw-ch4-24"
      ]
    },
    {
      "id": "26",
      "title": "RAM字位扩展与74LS138片选十六进制地址范围怎么算和画？",
      "chapter": "ch5",
      "tier": "★★★ 高频",
      "freq": 8,
      "bigFreq": 6,
      "summary": "**芯片数 $= \\dfrac{M_{\\text{总}}}{M_{\\text{片}}}\\times\\dfrac{N_{\\text{总}}}{N_{\\text{片}}}$；算十六进制地址按「使能高位 + 译码位 + 片内全 `0` 到全 `1`」四位一分组直读。**\n- **位扩展**（扩字长）：地址线、片选、读写全并联，数据线拼接；**字扩展**（扩字数）：低位地址与数据线并联，高位地址经反相器或 74LS138 选各片 $\\overline{CS}$。\n- **看清 74LS138 接了哪几脚**：接 $\\overline{Y_1},\\overline{Y_3},\\overline{Y_5}$ 得 `2400H~27FFH`、`2C00H~2FFFH`、`3400H~37FFH`（`14A/15A/20`）；接 $\\overline{Y_2},\\overline{Y_4},\\overline{Y_6}$ 得 `2800H~2BFFH`、`3000H~33FFH`、`3800H~3BFFH`（`21`），绝不能死背范围。",
      "questionIds": [
        "past-2023s-b-17",
        "past-2021s-10",
        "past-2021s-16",
        "past-2020s-16",
        "past-2018s-17",
        "past-2015s-14",
        "past-2014s-09",
        "past-2014s-16"
      ]
    },
    {
      "id": "05",
      "title": "基本逻辑运算、异或同或与波形辨门怎么判？",
      "chapter": "ch2",
      "tier": "★★★ 高频",
      "freq": 8,
      "bigFreq": 1,
      "summary": "**异或相异为 1（奇数个 1 得 1），同或相同为 1；波形辨门抓「同 0、同 1、一 0 一 1」三段对齐直接淘汰错误选项。**\n- 常用速算：$A\\oplus 0=A$，$A\\oplus 1=\\overline{A}$，$A\\oplus A=0$，$A\\oplus\\overline{A}=1$；调换律 $A\\oplus B=C \\Rightarrow A\\oplus C=B$。\n- 二变量下 $A\\odot B=\\overline{A\\oplus B}$；但三变量时**奇异或与偶同或等价**（$A\\oplus B\\oplus C = A\\odot B\\odot C$），切勿直接把多变量同或当异或取反！",
      "questionIds": [
        "past-2023s-b-03",
        "past-2023s-a-02",
        "past-2022f-02",
        "past-2020s-02",
        "past-2018f-20",
        "past-2016s-03",
        "past-2016s-04",
        "past-2015s-07",
        "hw-ch2-08"
      ]
    },
    {
      "id": "01",
      "title": "不同数制之间如何互转（含小数精度控制）？",
      "chapter": "ch1",
      "tier": "★★★ 高频",
      "freq": 8,
      "bigFreq": 0,
      "summary": "**十转 $R$：整数除 $R$ 取余逆序读，小数乘 $R$ 取整顺序读；二/八/十六互转以小数点为界按 3 位/4 位分组直换。**\n- 常见小数速记：$0.5=(0.1)_2$，$0.25=(0.01)_2$，$0.125=(0.001)_2$，$0.625=(0.101)_2$，$0.375=(0.011)_2$，$0.75=(0.11)_2$。\n- 精度控制：要求转换误差 $\\le\\varepsilon$ 时，小数保留位 $k$ 满足 $R^{-k}\\le\\varepsilon$（或四舍五入时 $\\frac{1}{2}R^{-k}\\le\\varepsilon$）。选择题直接把四个选项统一转回十进制比对最快最稳。",
      "questionIds": [
        "past-2022f-01",
        "past-2021s-01",
        "past-2020s-01",
        "past-2018f-01",
        "past-2018s-01",
        "past-2016s-01",
        "past-2015s-01",
        "past-2014s-01",
        "hw-ch1-01",
        "hw-ch1-02"
      ]
    },
    {
      "id": "23",
      "title": "SR、JK、D、T触发器的特性方程与触发方式怎么区分？",
      "chapter": "ch5",
      "tier": "★★★ 高频",
      "freq": 8,
      "bigFreq": 0,
      "summary": "**背死四大特性方程，选接法题把 $J,K,D,T$ 代回方程直接验算是否得 $Q^{n+1}=\\overline{Q^n}$、$0$、$1$ 或 $Q^n$。**\n- **SR**：$Q^{n+1}=S+\\overline{R}Q^n$（约束 $SR=0$）；**JK**：$Q^{n+1}=J\\overline{Q^n}+\\overline{K}Q^n$（无约束，$J=K=1$ 翻转）。\n- **D**：$Q^{n+1}=D$（接 $D=\\overline{Q}$ 实现二分频翻转）；**T**：$Q^{n+1}=T\\oplus Q^n$。\n- **抗干扰与空翻**：边沿触发器只在 $CP$ 上升沿 `>` 或下降沿 `o>` 瞬间采样，**无空翻、抗干扰能力最强**；电位/电平触发有空翻，主从 JK 有一次变化现象。",
      "questionIds": [
        "past-2020s-07",
        "past-2018f-06",
        "past-2018f-12",
        "past-2018s-06",
        "past-2016s-08",
        "past-2015s-02",
        "past-2014s-07",
        "past-2014s-08"
      ]
    },
    {
      "id": "39",
      "title": "线性ADC换算（2V对应66H）与分辨率量化误差怎么算？",
      "chapter": "ch8",
      "tier": "★★★ 高频",
      "freq": 8,
      "bigFreq": 0,
      "summary": "**理想线性比例速算：$D = \\dfrac{v_I}{V_{\\text{满量程}}}\\times (2^n-1)$；8 套真题原题「$0\\text{V}\\to\\text{00H},\\ 5\\text{V}\\to\\text{FFH}$」，输入 $2\\text{V}$ 必得 $\\frac{2}{5}\\times 255 = 102 = \\text{66H}$。**\n- $n$ 位 ADC 相对分辨率 $= \\dfrac{1}{2^n-1}$（有时按 $\\frac{1}{2^n}$ 估），电压分辨率（1 LSB）$= \\dfrac{V_{\\text{满量程}}}{2^n-1}$；位数越多，量化误差越小、转换精度越高。\n- 奈奎斯特采样定理：$f_S \\ge 2 f_{I\\max}$；ADC 完整转换四步顺序：**采样 → 保持 → 量化 → 编码**。",
      "questionIds": [
        "past-2023s-b-08",
        "past-2021s-03",
        "past-2020s-10",
        "past-2018f-10",
        "past-2018s-10",
        "past-2016s-10",
        "past-2015s-09",
        "past-2014s-10",
        "hw-ch8-48"
      ]
    },
    {
      "id": "14",
      "title": "三态门总线与门电路输出并联怎么判对错？",
      "chapter": "ch3",
      "tier": "★★★ 高频",
      "freq": 7,
      "bigFreq": 5,
      "summary": "**普通推拉门严禁输出并联（一高一低短路烧毁），唯一例外是输入端完全对应并联；三态门挂总线必须保证任一时刻仅 1 路使能有效。**\n- 看到三态门先盯使能端**有无小圆圈**：高有效（无圈）接 `1` 通、接 `0` 高阻态；低有效（有圈）接 `0` 通、接 `1` 高阻态。\n- 两三态门使能一接 $C$、一经反相器接 $\\overline{C}$ 时无总线冲突，直接按分时选通写出 $Y = C\\cdot Y_1 + \\overline{C}\\cdot Y_2$；若同高或同低有效则判不能正常工作。",
      "questionIds": [
        "past-2023s-b-12",
        "past-2023s-a-04",
        "past-2023s-a-12",
        "past-2020s-13",
        "past-2018f-03",
        "past-2018f-20",
        "past-2016s-11",
        "hw-ch3-19",
        "hw-ch3-22"
      ]
    },
    {
      "id": "12",
      "title": "TTL和CMOS门的多余输入端、悬空与接地电阻怎么判电平？",
      "chapter": "ch3",
      "tier": "★★★ 高频",
      "freq": 7,
      "bigFreq": 3,
      "summary": "**TTL 悬空 = `1`，接地电阻看 $R_{\\text{off}}/R_{\\text{on}}$；CMOS 严禁悬空，经任意电阻接地恒 = `0`、接 $V_{DD}$ 恒 = `1`。**\n- **TTL 下拉电阻分界**：$R < R_{\\text{off}}$（约 $0.7\\text{ k}\\Omega$）等效逻辑 **`0`**；$R > R_{\\text{on}}$（约 $2.0\\sim 2.9\\text{ k}\\Omega$）等效逻辑 **`1`**（$10\\text{ k}\\Omega$ 或 $1\\text{ M}\\Omega$ 接地对 TTL 全是 `1`！）；介于两者之间电平不确定判错。\n- **多余输入端正确处理**：与门/与非门接高电平或与使用端并联；或门/或非门接地或与使用端并联。",
      "questionIds": [
        "past-2023s-a-03",
        "past-2023s-a-12",
        "past-2021s-04",
        "past-2021s-11",
        "past-2018f-08",
        "past-2018f-17",
        "past-2016s-11",
        "hw-ch3-19",
        "hw-ch3-20",
        "hw-ch3-21"
      ]
    },
    {
      "id": "19",
      "title": "如何用74LS151与74LS153数据选择器读图与降维设计？",
      "chapter": "ch4",
      "tier": "★★★ 高频",
      "freq": 7,
      "bigFreq": 1,
      "summary": "**直接套输出公式 $Y = \\sum_{i} D_i m_i$；读图抄 $D_i$ 拼最小项再化简，降维设计把多余变量填进 $D_i \\in \\{0, 1, D, \\overline{D}\\}$。**\n- 74LS151（8 选 1，3 根地址线 $A_2A_1A_0$，低有效使能 $\\overline{E}=0$）；74LS153（双 4 选 1，共用 $A_1A_0$，各自低有效使能 $\\overline{S}=0$）；$2^n$ 路选择器需要 $n$ 根地址线（如 32 选 1 需 5 根）。\n- 4 套真题高频原题：$S_2S_1S_0=CBA$ 且 $D_1=D_4=D_5=D_7=1$，必化简得 $L = \\overline{B}A + CA + C\\overline{B}$。",
      "questionIds": [
        "past-2023s-b-07",
        "past-2021s-08",
        "past-2021s-13",
        "past-2020s-05",
        "past-2018s-08",
        "past-2015s-05",
        "past-2014s-05",
        "hw-ch4-27",
        "hw-ch4-28",
        "hw-ch6-37"
      ]
    },
    {
      "id": "25",
      "title": "SRAM、DRAM、ROM结构特点与容量地址数据线怎么算？",
      "chapter": "ch5",
      "tier": "★★★ 高频",
      "freq": 7,
      "bigFreq": 1,
      "summary": "**总容量 $= 2^n \\times m$（$n$ 根地址线，$m$ 根数据线，$1\\text{K}=2^{10}=1024$）；掉电不丢选 ROM，需定时刷新选 DRAM，靠触发器存数据选 SRAM。**\n- 常见芯片参数：RAM2114 为 $1024\\times 4$ 位（10 根地址线、4 根数据线）；$64\\text{K}\\times 8$ 位需 16 根地址线、8 根数据线。\n- DRAM 靠电容电荷存信息，集成度高于 SRAM 但必须周期性刷新；ROM 正常工作只能读不能随机写、断电不丢失，且可用作固定组合逻辑发生器。",
      "questionIds": [
        "past-2021s-16",
        "past-2020s-09",
        "past-2018f-05",
        "past-2018f-07",
        "past-2016s-09",
        "past-2015s-10",
        "past-2014s-09"
      ]
    },
    {
      "id": "17",
      "title": "如何用与非门或或非门设计含无关项的实际组合电路？",
      "chapter": "ch4",
      "tier": "★★★ 高频",
      "freq": 6,
      "bigFreq": 6,
      "summary": "**四步必拿满分：定义逻辑赋值 → 列含物理无关项 `×` 的完整真值表 → 卡诺图化简并两次取反成指定门型 → 只用指定门画图。**\n- 要求**与非门**：求最简与或式，再两次取反得 $F = \\overline{\\overline{P_1}\\cdot\\overline{P_2}\\cdots}$；要求**或非门**：圈 `0` 求最简或与式，再两次取反得 $F = \\overline{\\overline{S_1}+\\overline{S_2}+\\cdots}$。\n- 非门统一用两输入端短接的与非门/或非门代替；必刷高频场景：**水箱三液位**（4 个无关项 $010,100,101,110$）与 **ABO 血型匹配**（抗原位编码 $O=00,A=01,B=10,AB=11$）。",
      "questionIds": [
        "past-2023s-b-13",
        "past-2023s-a-13",
        "past-2020s-12",
        "past-2018s-12",
        "past-2016s-13",
        "past-2015s-13",
        "hw-ch4-25",
        "hw-ch4-28"
      ]
    },
    {
      "id": "13",
      "title": "OC与OD门线与如何写逻辑式并计算上拉电阻？",
      "chapter": "ch3",
      "tier": "★★ 重点",
      "freq": 6,
      "bigFreq": 4,
      "summary": "**OC/OD 门输出并联必须经上拉电阻 $R_L$ 接 $V_{CC}/V_{DD}$（接下拉电阻到地判错！），输出直接等于各门独立输出之逻辑与（线与）。**\n- 写表达式直接连乘：$Y = Y_1 \\cdot Y_2 = \\overline{AB}\\cdot\\overline{CD}$（无需额外加非号）。\n- 上拉电阻取值区间：$R_{L\\min} = \\dfrac{V_{CC}-V_{OL}}{I_{OL\\max}-m'I_{IL}}$（防灌电流过载），$R_{L\\max} = \\dfrac{V_{CC}-V_{OH}}{nI_{OH}+mI_{IH}}$（保高电平够高）。",
      "questionIds": [
        "past-2023s-b-12",
        "past-2021s-05",
        "past-2020s-13",
        "past-2018f-11",
        "past-2018f-20",
        "past-2016s-11",
        "hw-ch3-18",
        "hw-ch3-20",
        "hw-ch3-22",
        "hw-ch4-23"
      ]
    },
    {
      "id": "28",
      "title": "同步时序逻辑电路如何按五步法分析并判自启动？",
      "chapter": "ch6",
      "tier": "★★ 重点",
      "freq": 6,
      "bigFreq": 3,
      "summary": "**全员共用同一 $CP$ 同沿翻转：写出驱动方程 → 代入特性方程得次态方程 → 列满 $2^n$ 行真值表 → 画状态图判主循环与自启动。**\n- 务必列满全部 $2^n$ 个状态，哪怕 `000` 也不一定在主循环内（如 `21 五` 主循环是 `001→010→101→110→001`，`000` 只是 1 拍切入的无效态）。\n- 若无效态形成封闭副循环（如 `23上 九` 4-T 扭环形存在 8 态副循环）或自锁态，即判**不能自启动**。",
      "questionIds": [
        "past-2022f-05",
        "past-2022f-09",
        "past-2021s-14",
        "past-2018f-24",
        "past-2018s-06",
        "past-2016s-08",
        "hw-ch6-31",
        "hw-ch6-32"
      ]
    },
    {
      "id": "03",
      "title": "8421BCD码、余3码和格雷码怎么读写与转换？",
      "chapter": "ch1",
      "tier": "★★ 重点",
      "freq": 6,
      "bigFreq": 0,
      "summary": "**8421BCD 码按十进制每一位独立拆成 4 位二进制（`1010~1111` 为 6 个非法码），绝不能把整个数直接转纯二进制。**\n- **余 3 码** $= 8421\\text{BCD} + 0011$（无权码，自补码：按位取反即对 9 的补码）。\n- **二进制转格雷码**：最高位不变，其余各位 $G_i = B_{i+1}\\oplus B_i$；格雷码相邻代码仅差 1 位，可避免状态跳变竞争。",
      "questionIds": [
        "past-2023s-b-01",
        "past-2020s-01",
        "past-2018s-01",
        "past-2016s-01",
        "past-2015s-01",
        "past-2014s-01"
      ]
    },
    {
      "id": "11",
      "title": "TTL与CMOS门电路的开关特性、功耗与扇出怎么判？",
      "chapter": "ch3",
      "tier": "★★ 重点",
      "freq": 6,
      "bigFreq": 0,
      "summary": "**CMOS 相比 TTL 最突出优点是静态功耗极低（nW 级）；扇出系数必取高低电平负载能力的较小值。**\n- 扇出计算：$N = \\min\\!\\left(\\dfrac{I_{OH\\max}}{I_{IH\\max}},\\, \\dfrac{I_{OL\\max}}{|I_{IL\\max}|}\\right)$（高频原题：灌 4 mA/1 mA 得 4，拉 2 mA/0.1 mA 得 20，取 $N=4$）。\n- CMOS 阈值 $V_{th}\\approx 0.5 V_{DD}$、动态功耗 $P_D = C_L V_{DD}^2 f$；TTL 阈值 $V_{th}\\approx 1.4\\text{ V}$、输出典型高/低电平 $3.6\\text{ V}/0.3\\text{ V}$。",
      "questionIds": [
        "past-2020s-04",
        "past-2018s-05",
        "past-2018s-07",
        "past-2016s-05",
        "past-2015s-04",
        "past-2014s-03",
        "hw-ch3-16"
      ]
    },
    {
      "id": "18",
      "title": "如何用74LS138与74LS154译码器实现多输出函数与全加器？",
      "chapter": "ch4",
      "tier": "★★★ 高频",
      "freq": 5,
      "bigFreq": 5,
      "summary": "**低有效译码输出即最小项之非 $\\overline{Y_i}=\\overline{m_i}$，直接二次取反写成 $F = \\overline{\\prod \\overline{Y_i}}$，把对应 $\\overline{Y_i}$ 送入一个与非门即完工。**\n- **74LS138（3-8 译码）**：必须先接好使能端 **$S_1=1,\\ \\overline{S_2}=\\overline{S_3}=0$**，地址 $A_2A_1A_0$ 对齐高到低变量；实现一位全加器：$S=\\overline{\\overline{Y_1}\\overline{Y_2}\\overline{Y_4}\\overline{Y_7}}$，$C_o=\\overline{\\overline{Y_3}\\overline{Y_5}\\overline{Y_6}\\overline{Y_7}}$。\n- **74LS154（4-16 译码）**：双低有效使能 $\\overline{G_1}=\\overline{G_2}=0$，适合 4 变量多输出（如可控全加/全减器）；若最小项超过一半，可改用与门汇总未选通项减少输入脚。",
      "questionIds": [
        "past-2023s-a-16",
        "past-2022f-08",
        "past-2018f-22",
        "past-2018s-13",
        "past-2014s-13",
        "hw-ch4-26"
      ]
    },
    {
      "id": "36",
      "title": "如何用555构成多谐振荡器（周期、占空比与脚4启停控制）？",
      "chapter": "ch7",
      "tier": "★★★ 高频",
      "freq": 5,
      "bigFreq": 5,
      "summary": "**脚 2、6 短接接 $C$、脚 7 夹在 $R_1, R_2$ 之间即多谐振荡器；背死三式：$t_{W1}\\approx 0.7(R_1+R_2)C$、$t_{W2}\\approx 0.7R_2C$、$T\\approx 0.7(R_1+2R_2)C$。**\n- 占空比 $q = \\dfrac{R_1+R_2}{R_1+2R_2} > 50\\%$（若在 $R_2$ 两端反并联二极管分开充放电通路，可得 $q \\le 50\\%$）。\n- 画波形必填纵轴 $\\frac{1}{3}V_{CC}$ 与 $\\frac{2}{3}V_{CC}$ 虚线（$v_C$ 在其间锯齿充放）；**脚 4（$\\overline{R_D}$）低电平强制复位**：脚 4 为 `0` 时 $v_O\\equiv 0$ 停振，脚 4 为 `1` 时恢复振荡（常考两级 555 间歇报警）。",
      "questionIds": [
        "past-2021s-17",
        "past-2020s-17",
        "past-2018s-15",
        "past-2016s-15",
        "past-2015s-15",
        "hw-ch7-44"
      ]
    },
    {
      "id": "24",
      "title": "触发器之间如何相互转换（D转T接Q还是接Q非）？",
      "chapter": "ch5",
      "tier": "★★ 重点",
      "freq": 5,
      "bigFreq": 0,
      "summary": "**令待求触发器与目标触发器的次态方程恒等；D 转 T 铁律：反馈接 $Q$ 选异或门，反馈接 $\\overline{Q}$ 选同或门。**\n- 推导速记：$Q^{n+1} = D = T\\oplus Q^n = T\\odot \\overline{Q^n}$——看清电路图反馈线从哪个脚引出，切忌照抄 `23A 一.5` / `15A 一.6` 原版错解！\n- 常用互转：JK 转 D 令 $J=D,\\ K=\\overline{D}$；JK 转 T 令 $J=K=T$；D 转 JK 令 $D=J\\overline{Q}+\\overline{K}Q$。",
      "questionIds": [
        "past-2023s-a-05",
        "past-2020s-06",
        "past-2016s-07",
        "past-2015s-06",
        "past-2014s-06"
      ]
    },
    {
      "id": "35",
      "title": "如何用门电路与555构成单稳态触发器并算脉宽画波形？",
      "chapter": "ch7",
      "tier": "★★ 重点",
      "freq": 4,
      "bigFreq": 2,
      "summary": "**脚 6、7 短接接 $C$、脚 2 外接负触发脉冲即 555 单稳态；暂稳态脉宽 $T_W = RC\\ln 3 \\approx 1.1RC$，只取决于 $R、C$ 参数。**\n- 波形要点：平时稳态 $v_O=0, v_C=0$；脚 2 遇负脉冲（$<\\frac{1}{3}V_{CC}$）瞬间 $v_O$ 跳高至 $V_{CC}$，$v_C$ 从 $0$ 按指数充至 $\\frac{2}{3}V_{CC}$（历时 $T_W$）后经脚 7 迅速归零，$v_O$ 回到 `0`。\n- 常见数值核对：$R=200\\text{ k}\\Omega,\\ C=50\\ \\mu\\text{F} \\Rightarrow T_W = 1.1\\times 2\\times 10^5 \\times 50\\times 10^{-6} = 11\\text{ s}$。",
      "questionIds": [
        "past-2023s-b-05",
        "past-2023s-b-15",
        "past-2023s-a-15",
        "past-2018f-09",
        "hw-ch7-41",
        "hw-ch7-43",
        "hw-ch7-44"
      ]
    },
    {
      "id": "06",
      "title": "反演定理和对偶定理怎么用（长非号与优先级陷阱）？",
      "chapter": "ch2",
      "tier": "★★ 重点",
      "freq": 4,
      "bigFreq": 0,
      "summary": "**反演求 $\\overline{F}$（换 `·/+`、`0/1`、原/反，长非号不动）；对偶求 $F^*$（只换 `·/+`、`0/1`，变量绝不取反），两者都必须保原运算优先级。**\n- 换完 `·/+` 后，原来先乘后加的括号必须显式补上，避免乘法优先把和项拆散。\n- 最小项求对偶必背公式：$F^*(x) = \\overline{F(\\overline{x})}$——先将每个最小项编号反转 $i \\mapsto 2^n - 1 - i$，再对 $0\\sim 2^n-1$ 取补集！",
      "questionIds": [
        "past-2022f-03",
        "past-2022f-07",
        "past-2018f-02",
        "past-2018s-04"
      ]
    },
    {
      "id": "41",
      "title": "Verilog高频运算符（位拼接、归约与integer位宽）怎么判？",
      "chapter": "verilog",
      "tier": "★★ 重点",
      "freq": 4,
      "bigFreq": 0,
      "summary": "**2023 A/B 卷起稳出 4 分送分单选：位拼接 `{a,b}` 左高右低拼位宽，归约单目 `&/^/|` 输出恒为 1 位，`integer` 恒为 32 位有符号整数。**\n- 复制拼接 `{n{x}}` 将 `x` 重复 $n$ 遍（如 `{2{1'b1, 1'b0}} = 4'b1010`）；位拼接中每一项必须有明确位宽。\n- 归约运算：`&a` 全 1 得 `1'b1` 否则 `1'b0`；`|a` 有 1 得 `1'b1`；`^a` 奇数个 1 得 `1'b1`（区分单目归约 `&a` 与双目按位与 `a & b`）。",
      "questionIds": [
        "past-2023s-b-09",
        "past-2023s-b-10",
        "past-2023s-a-09",
        "past-2023s-a-10"
      ]
    },
    {
      "id": "37",
      "title": "555多谐振荡器加74161加74138综合时序电路怎么拆解？",
      "chapter": "ch7",
      "tier": "★★ 重点",
      "freq": 3,
      "bigFreq": 3,
      "summary": "**三段切片法稳拿 14 分：555 算时钟 $T, q$ → 74161 看预置数与 $\\overline{LD}$ 定模值序列 → 74138 盯使能与末级与非门读输出序列 $L$。**\n- 经典母题（`21 八`/`20 八`/`15A 六`）：555 周期 $T=0.7(R_1+2R_2)C=0.21\\text{ ms}$、$q=66.7\\%$；74161 预置 `1011`、$C$ 反相接 $\\overline{LD}$ 构成 `1011~1111` 模 5 计数；74138 接 $S_1=Q_3\\equiv 1$，看清末级与非门接哪三根 $\\overline{Y_i}$（接 $\\overline{Y_3},\\overline{Y_5},\\overline{Y_6}$ 输出 `1,0,1,1,0`）。",
      "questionIds": [
        "past-2021s-17",
        "past-2020s-17",
        "past-2015s-15"
      ]
    },
    {
      "id": "27",
      "title": "如何用ROM与PROM存储阵列实现组合逻辑与码制转换？",
      "chapter": "ch5",
      "tier": "★★ 重点",
      "freq": 3,
      "bigFreq": 2,
      "summary": "**ROM = 固定与阵列（地址译码生成全部 $2^n$ 个最小项）+ 可编程或阵列（在对应最小项与输出线交叉点打点/接二极管）。**\n- 做题三步：列输入-输出真值表 → 写出各输出 $D_i = \\sum m(\\cdots)$ → 在与或阵列图对应交叉点画熔丝/二极管连接点（不需卡诺图化简！）。\n- 注意看清图例约定：交叉点画圆点/二极管代表存 `1` 还是存 `0`，以及输出端是否有反相缓冲器。",
      "questionIds": [
        "past-2023s-a-17",
        "past-2018f-14",
        "past-2016s-17"
      ]
    },
    {
      "id": "31",
      "title": "两片集成计数器如何级联构成大模值计数器？",
      "chapter": "ch6",
      "tier": "★★ 重点",
      "freq": 3,
      "bigFreq": 2,
      "summary": "**能分解因数的模值 $M=M_1\\times M_2$ 分片级联；任意大模值（如模 66）用两片 74160 同步级联成 00–99，再整体反馈截断。**\n- **同步级联**（推荐）：两片共 $CP$，低位片进位 $C_L$ 接高位片使能 $S_1, S_2$；截断模 66 用同步置零检测 `65`（十位 `0110`、个位 `0101`），$\\overline{LD}=\\overline{Q_{H2}Q_{H1}Q_{L2}Q_{L0}}$。\n- **审题防坑**：74LS191 的 $\\overline{LD}$ 是**异步置数**（立即生效，如 `23上 十` 模 51），与 74LS160/161 同步置数相反！",
      "questionIds": [
        "past-2022f-10",
        "past-2021s-09",
        "past-2014s-15",
        "hw-ch6-34"
      ]
    },
    {
      "id": "34",
      "title": "如何用门电路与555构成施密特触发器并算阈值和回差？",
      "chapter": "ch7",
      "tier": "★★ 重点",
      "freq": 3,
      "bigFreq": 1,
      "summary": "**施密特触发器用于波形整形（三角/正弦变矩形波）与抗干扰；555 脚 2、6 短接作输入即构成反相施密特，$V_{T+}=\\frac{2}{3}V_{CC},\\ V_{T-}=\\frac{1}{3}V_{CC},\\ \\Delta V_T=\\frac{1}{3}V_{CC}$。**\n- 若脚 5 外接控制电压 $V_{CO}$，则阈值改为 $V_{T+}=V_{CO}$、$V_{T-}=\\frac{1}{2}V_{CO}$、回差 $\\Delta V_T=\\frac{1}{2}V_{CO}$。\n- 画输出波形口诀：**输入上升越过 $V_{T+}$ 输出下跳为 `0`，输入下降越过 $V_{T-}$ 输出上跳为 `1`**，中间回差区保持不变。",
      "questionIds": [
        "past-2018f-04",
        "past-2018f-25",
        "past-2018s-09",
        "hw-ch7-39",
        "hw-ch7-40",
        "hw-ch7-42"
      ]
    },
    {
      "id": "04",
      "title": "对N个对象编码最少需要几位二进制码？",
      "chapter": "ch1",
      "tier": "★★ 重点",
      "freq": 3,
      "bigFreq": 0,
      "summary": "**最小整数 $n$ 满足 $2^{n-1} < N \\le 2^n$，即 $n = \\lceil \\log_2 N \\rceil$。**\n- 必背 2 的幂分界：$2^5=32$，$2^6=64$，$2^7=128$，$2^8=256$，$2^{10}=1024$。\n- 真题秒杀：93 个对象 $\\Rightarrow 64 < 93 \\le 128 \\Rightarrow 7$ 位；100 个状态 $\\Rightarrow 7$ 位；200 个对象 $\\Rightarrow 8$ 位。",
      "questionIds": [
        "past-2023s-a-01",
        "past-2021s-02",
        "past-2018s-02"
      ]
    },
    {
      "id": "07",
      "title": "最小项之和与最大项之积如何互转与展开？",
      "chapter": "ch2",
      "tier": "★★ 重点",
      "freq": 3,
      "bigFreq": 0,
      "summary": "**同一逻辑函数的最小项编号集与最大项编号集互为补集：$\\sum m(S) = \\prod M(\\overline{S})$，且 $\\overline{m_i}=M_i$。**\n- 最小项里 `1` 取原变量、`0` 取反变量（如 $m_5 = A\\overline{B}C$）；最大项里 **`0` 取原变量、`1` 取反变量**（如 $M_5 = \\overline{A}+B+\\overline{C}$）。\n- 缺变量展开：最小项补乘 $(X+\\overline{X})$，最大项补加 $X\\overline{X}$；$n$ 变量全体最小项之和恒为 `1`，任意两不同最小项之积恒为 `0`。",
      "questionIds": [
        "past-2022f-07",
        "past-2016s-02",
        "past-2014s-02",
        "hw-ch2-07",
        "hw-ch2-08",
        "hw-ch2-09"
      ]
    },
    {
      "id": "08",
      "title": "逻辑代数公式法化简与互斥变量证明有哪些常用招？",
      "chapter": "ch2",
      "tier": "★★ 重点",
      "freq": 2,
      "bigFreq": 2,
      "summary": "**公式法化简牢记五板斧：并项（$AB+A\\overline{B}=A$）、吸收（$A+AB=A$）、消因子（$A+\\overline{A}B=A+B$）、配项消冗余（$AB+\\overline{A}C+BC=AB+\\overline{A}C$）、德摩根拆长非号。**\n- 题目要求用“公式法”时，可在草稿纸先用卡诺图偷看最简答案，再反向配项写出严谨代数步骤，既快又不漏步。\n- 遇到互斥条件（如 $AB=0$）证明等式，直接把 $AB$ 替换为 `0` 或利用 $\\overline{A}+\\overline{B}=1$ 构造吸收项。",
      "questionIds": [
        "past-2023s-b-11",
        "past-2018s-11",
        "hw-ch2-10",
        "hw-ch2-11",
        "hw-ch2-12",
        "hw-ch2-13"
      ]
    },
    {
      "id": "22",
      "title": "如何判别并消除组合逻辑电路中的竞争冒险？",
      "chapter": "ch4",
      "tier": "★ 基础",
      "freq": 2,
      "bigFreq": 1,
      "summary": "",
      "questionIds": [
        "past-2021s-11",
        "past-2018f-18",
        "hw-ch4-30"
      ]
    },
    {
      "id": "38",
      "title": "权电阻与倒T形DAC（AD7520、AD7533）输出电压怎么算？",
      "chapter": "ch8",
      "tier": "★ 基础",
      "freq": 2,
      "bigFreq": 0,
      "summary": "",
      "questionIds": [
        "past-2023s-a-08",
        "past-2021s-06",
        "hw-ch8-45",
        "hw-ch8-46",
        "hw-ch8-47"
      ]
    },
    {
      "id": "10",
      "title": "如何用卡诺图圈0法求最简或与式（含无关项）？",
      "chapter": "ch2",
      "tier": "★ 基础",
      "freq": 1,
      "bigFreq": 1,
      "summary": "",
      "questionIds": [
        "past-2023s-a-11"
      ]
    },
    {
      "id": "21",
      "title": "如何用CC14585数值比较器与74LS148优先编码器设计电路？",
      "chapter": "ch4",
      "tier": "★ 基础",
      "freq": 1,
      "bigFreq": 1,
      "summary": "",
      "questionIds": [
        "past-2021s-12",
        "hw-ch6-35"
      ]
    },
    {
      "id": "20",
      "title": "如何用74LS283加法器构成加减器与BCD加法器？",
      "chapter": "ch4",
      "tier": "★ 基础",
      "freq": 1,
      "bigFreq": 0,
      "summary": "",
      "questionIds": [
        "past-2018f-15",
        "hw-ch4-29"
      ]
    },
    {
      "id": "33",
      "title": "如何用分立触发器从状态表设计同步计数器（含格雷码）？",
      "chapter": "ch6",
      "tier": "★ 基础",
      "freq": 1,
      "bigFreq": 0,
      "summary": "",
      "questionIds": [
        "past-2018f-16",
        "hw-ch6-38"
      ]
    },
    {
      "id": "42",
      "title": "可编程逻辑器件（PROM、PLA、PAL、GAL、FPGA）怎么选型？",
      "chapter": "verilog",
      "tier": "★ 基础",
      "freq": 1,
      "bigFreq": 0,
      "summary": "",
      "questionIds": [
        "past-2018f-14"
      ]
    },
    {
      "id": "02",
      "title": "如何用二进制补码做加减运算（防溢出与负数求绝对值）？",
      "chapter": "ch1",
      "tier": "教材要求",
      "freq": 0,
      "bigFreq": 0,
      "summary": "",
      "questionIds": [
        "hw-ch1-03",
        "hw-ch1-04",
        "hw-ch1-05",
        "hw-ch1-06"
      ]
    },
    {
      "id": "15",
      "title": "如何从CMOS晶体管与传输门电路推导逻辑函数？",
      "chapter": "ch3",
      "tier": "教材要求",
      "freq": 0,
      "bigFreq": 0,
      "summary": "",
      "questionIds": [
        "hw-ch3-17",
        "hw-ch4-24"
      ]
    },
    {
      "id": "40",
      "title": "并联比较、逐次逼近与双积分ADC原理和时钟怎么算？",
      "chapter": "ch8",
      "tier": "教材要求",
      "freq": 0,
      "bigFreq": 0,
      "summary": "",
      "questionIds": [
        "hw-ch8-49"
      ]
    }
  ],
  "errata": [
    {
      "no": "1",
      "source": "23A 单选 05 & 15A 单选 06",
      "wrong": "照抄 `14A 一.6` 错选同或门",
      "right": "反馈端接自 **$Q$**，必须 $D=T\\oplus Q$，正解为**异或门**（接 $\\overline{Q}$ 才选同或门）",
      "qid": "past-2023s-a-05"
    },
    {
      "no": "2",
      "source": "15A 大题 二",
      "wrong": "把国标 `=1` 误当同或门，整题全错",
      "right": "`=1` 是**异或门**，电路为一位二进制全加器：$S=A\\oplus B\\oplus C_I$、$C_O=AB+(A\\oplus B)C_I$",
      "qid": "past-2015s-11"
    },
    {
      "no": "3",
      "source": "15A 大题 三 (2)",
      "wrong": "74161 异步清零错接 $Q_3, Q_1$（测 `1010` = 10）",
      "right": "9 进制第一个无效态为 **`1001`（9）**，应接 **$Q_3, Q_0$** 即 $\\overline{R}=\\overline{Q_3Q_0}$",
      "qid": "past-2015s-12"
    },
    {
      "no": "4",
      "source": "15A 大题 五 (2)",
      "wrong": "RAM2114+74138 地址范围笼统错写 `0000H~FFFFH`",
      "right": "$\\overline{Y_1},\\overline{Y_3},\\overline{Y_5}$ 对应三段 1K 区间：**`2400H~27FFH`、`2C00H~2FFFH`、`3400H~37FFH`**",
      "qid": "past-2015s-14"
    },
    {
      "no": "5",
      "source": "15A 大题 七 & 16A 大题 五",
      "wrong": "状态表算漏 $Q_2^{n+1}$，错成 `110→110` 自锁且判不能自启动",
      "right": "严格代入得 **`110→010`**，主循环 `000→011→110→010→001→000`，**能自启动**",
      "qid": "past-2015s-16"
    },
    {
      "no": "6",
      "source": "23上 填空 07",
      "wrong": "$F^*$ 错写成近乎 $\\overline{F}$ 且末项印重 `12, 12`",
      "right": "先 $i\\mapsto 15-i$ 再取补，正解 **$F^*=\\sum m(2,3,6,7,8,10,12,13,14)$**",
      "qid": "past-2022f-07"
    },
    {
      "no": "7",
      "source": "23上 大题 九",
      "wrong": "整题错画成 16 态二进制计数器且判能自启动",
      "right": "实为 4 位扭环形同步**八进制**计数器，另含 8 态无效副循环，**不能自启动**（见 专项 05）",
      "qid": "past-2022f-09"
    },
    {
      "no": "8",
      "source": "16A 大题 二",
      "wrong": "6 门判错中错印 4 项，混淆三态与 CMOS 下拉电平",
      "right": "逐图验算仅 **(d)** 可正常工作，其余 (a)(b)(c)(e)(f) 均错（见 专项 02）",
      "qid": "past-2016s-11"
    },
    {
      "no": "9",
      "source": "16A 大题 七",
      "wrong": "74160+74151 接线图漏画反馈与非门，$\\overline{LD},\\overline{R}$ 全接 `1`",
      "right": "必须补画同步置数反馈门 **$\\overline{LD}=\\overline{Q_2Q_1}$** 才能构成模 7 序列发生器（见 专项 06）",
      "qid": "past-2016s-16"
    },
    {
      "no": "10",
      "source": "15A 大题 六",
      "wrong": "555+74161+74138 波形 $L$ 错画成 `0,1,1,0,0`",
      "right": "题图与非门接 $\\overline{Y_3},\\overline{Y_5},\\overline{Y_6}$，正确输出周期序列为 **`1,0,1,1,0`**（见 专项 07）",
      "qid": "past-2015s-15"
    }
  ],
  "warmup": [
    {
      "no": 1,
      "q": "十进制数 $(25)_{10}$ 的纯二进制数和 8421BCD 码分别是什么？若要给 93 个对象编码，最少需几位二进制？",
      "a": "- 纯二进制：$(25)_{10} = (11001)_2$；\n- 8421BCD 码：按位拆分得 **`0010 0101`**；\n- 最小编码位数：$2^6=64 < 93 \\le 128=2^7 \\implies$ 最少 **7 位**。"
    },
    {
      "no": 2,
      "q": "已知 $F(A,B,C,D) = \\overline{A}B + B\\overline{C} + \\overline{C}D$，如何在卡诺图上直接求出它的**最简或与式（POS）**？",
      "a": "- 把 `1` 填入卡诺图后，在其余格子填 `0`，然后**圈最大、最少的 `0` 圈**；\n- 每个 `0` 圈写成或项（**`0` 取原变量、`1` 取反变量**），相与得：\n  $$F = (\\overline{A}+\\overline{C})(B+\\overline{C})(B+D)$$"
    },
    {
      "no": 3,
      "q": "两个普通 TTL 与非门的输出端直接短接并经 $5\\text{k}\\Omega$ 电阻接地，能否实现“线与”？CMOS 与非门有多余输入端可以悬空吗？",
      "a": "- **都不能！**\n- 普通 TTL 为推拉输出级，输出短接会造成一高一低直接导通短路烧毁（必须换 **OC 门 + 上拉电阻接 $V_{CC}$**）；\n- CMOS 门输入阻抗极高，多余输入端**严禁悬空**（与非门接 $V_{DD}$ 或并联，或非门接地或并联）。"
    },
    {
      "no": 4,
      "q": "8 选 1 数据选择器 74151 使能端 $\\overline{E}=0$，地址端 $S_2S_1S_0 = CBA$，当 $D_1=D_4=D_5=D_7=1$、其余数据端为 $0$ 时，输出最简表达式 $L$ 是什么？",
      "a": "- 直接写出对应最小项：$L = m_1 + m_4 + m_5 + m_7 = \\overline{C}\\overline{B}A + C\\overline{B}\\overline{A} + C\\overline{B}A + CBA$；\n- 合并相邻项得：**$L = \\overline{B}A + CA + C\\overline{B}$**（4 套真题原题）。"
    },
    {
      "no": 5,
      "q": "把一个上升沿 D 触发器改接成 T 触发器：若外接门电路一端接 $T$、另一端接 **$Q$**，虚线框内是什么门？若另一端改接 **$\\overline{Q}$** 呢？",
      "a": "- T 触发器要求 $Q^{n+1} = T \\oplus Q^n$，D 触发器 $Q^{n+1} = D$：\n- 反馈接 **$Q$** $\\implies D = T \\oplus Q \\implies$ **异或门**；\n- 反馈接 **$\\overline{Q}$** $\\implies D = T \\odot \\overline{Q} = T \\oplus Q \\implies$ **同或门**。"
    },
    {
      "no": 6,
      "q": "用单片 74LS161（从 `0000` 开始计数）设计 9 进制计数器：分别写出**异步清零法（$\\overline{R}$）**和**同步置数法（$\\overline{LD}$）**的反馈与非门表达式。",
      "a": "- 有效态为 `0000 ~ 1000`（0~8）：\n- **异步清零法**：检测第一个无效态 `1001`（9）$\\implies$ **$\\overline{R} = \\overline{Q_3 Q_0}$**（此时 $\\overline{LD}=1$）；\n- **同步置数法**：检测最后一个有效态 `1000`（8）$\\implies$ **$\\overline{LD} = \\overline{Q_3}$**（或 $\\overline{Q_3\\overline{Q_2}\\overline{Q_1}\\overline{Q_0}}$，预置 $D_3D_2D_1D_0=0000$，$\\overline{R}=1$）。"
    },
    {
      "no": 7,
      "q": "用 RAM2114（$1024\\times 4$）组成 $2048\\times 8$ 存储器，共需几片芯片？需要做字扩展、位扩展还是字位同时扩展？最终系统有几根地址线和数据线？",
      "a": "- 芯片数：$(2048/1024) \\times (8/4) = 2 \\times 2 =$ **4 片**；\n- 扩展方式：**字扩展 + 位扩展同时进行**（2 组 × 每组 2 片）；\n- 总线规模：$2048 = 2^{11} \\implies$ **11 根地址线**（$A_9\\sim A_0$ 接芯片，$A_{10}$ 经反相器做两组片选），**8 根数据线**。"
    },
    {
      "no": 8,
      "q": "一个 555 单稳态电路 $R=200\\text{k}\\Omega, C=50\\mu\\text{F}$，求暂稳态脉宽 $T_W$；若换成一个 555 多谐振荡器 $R_1=10\\text{k}\\Omega, R_2=10\\text{k}\\Omega, C=0.01\\mu\\text{F}$，求周期 $T$ 与占空比 $q$。",
      "a": "- 单稳态：$T_W = 1.1RC = 1.1 \\times 200\\times 10^3 \\times 50\\times 10^{-6} =$ **$11\\text{ s}$**（`23A`/`23B` 原题）；\n- 多谐振荡器：$T = 0.7(R_1+2R_2)C = 0.7\\times 30\\times 10^3 \\times 0.01\\times 10^{-6} =$ **$0.21\\text{ ms}$**（`15A`/`20`/`21` 原题），占空比 $q = \\frac{10+10}{10+20} =$ **$66.7\\%$**。"
    },
    {
      "no": 9,
      "q": "理想线性 ADC 在输入 $0\\text{V}$、$5\\text{V}$ 时分别输出 `00H`、`FFH`，求输入 $2\\text{V}$ 时的十六进制输出；另外，10 位倒 T 型 DAC（$V_{REF}=8\\text{V}, R_F=R$）输入 `1001000000`（$D_9=1, D_6=1$），求 $u_o$。",
      "a": "- 线性 ADC：$255 \\times \\frac{2}{5} = 102 = 6\\times 16 + 6 =$ **`66H`**（8 套真题原题）；\n- 10 位倒 T 型 DAC：$u_o = -\\frac{8}{2^{10}}(2^9 + 2^6) = -\\frac{8}{1024}(512 + 64) = -\\frac{8\\times 576}{1024} =$ **$-4.5\\text{ V}$**（`23A 一.8` 原题）。"
    },
    {
      "no": 10,
      "q": "Verilog 中已知 `a = 1'b1; b = 3'b101; c = 4'b1011;`，写出 `{a, b}`、`{2{a, 1'b0}}`、`&c` 和 `^c` 的结果（含位宽）。",
      "a": "- `{a, b}` = **`4'b1101`**（位宽 $1+3=4$）；\n- `{2{a, 1'b0}}` = **`4'b1010`**（`2'b10` 复制 2 次）；\n- `&c` = **`1'b0`**（归约与，含 0 即 0，1 位宽）；\n- `^c` = **`1'b1`**（归约异或，3 个 1 为奇数，1 位宽）。"
    }
  ],
  "questions": [
    {
      "id": "past-2023s-b-01",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 单选 01",
      "number": "单选 01",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "03"
      ],
      "stem": "十进制数 $25$ 用 8421BCD 码表示为（　）。",
      "options": [
        "$10101$",
        "$00100101$",
        "$100101$",
        "$00011001$"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　8421BCD 码按十进制的每一位分别用 4 位二进制数表示：$2 \\to 0010$，$5 \\to 0101$，拼接得 $(25)_{10} = (0010\\,0101)_{\\text{8421BCD}}$。注意 D 项 $00011001$ 是 $25$ 的自然二进制数 $(25)_{10}=(11001)_2$，切勿与 BCD 码混淆。"
    },
    {
      "id": "past-2023s-b-02",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 单选 02",
      "number": "单选 02",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "09"
      ],
      "stem": "下列几种说法中错误的是（　）。",
      "options": [
        "任何逻辑函数都可以用卡诺图表示。",
        "逻辑函数的卡诺图是唯一的。",
        "同一个卡诺图化简结果可能不是唯一的。",
        "卡诺图中 $1$ 的个数和 $0$ 的个数相同。"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　任意 $n$ 变量逻辑函数都能唯一展开为最小项之和，因此卡诺图存在且唯一（A、B 正确）；当卡诺图存在多个等大的可选覆盖圈时，最简表达式可以不唯一（C 正确）；卡诺图中 $1$ 和 $0$ 的数量由函数本身决定，完全不必相等（D 错误）。"
    },
    {
      "id": "past-2023s-b-03",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 单选 03",
      "number": "单选 03",
      "type": "填空题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "05"
      ],
      "stem": "逻辑函数 $F = A \\oplus (A \\oplus B) =$（　）。（注：原卷扫描件缺失选项）",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　$B$（原卷无选项）\n\n**解析**　异或运算满足结合律与自反律 $A \\oplus A = 0$、$0 \\oplus B = B$：\n\n$$F = A \\oplus (A \\oplus B) = (A \\oplus A) \\oplus B = 0 \\oplus B = B$$"
    },
    {
      "id": "past-2023s-b-04",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 单选 04",
      "number": "单选 04",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "32"
      ],
      "stem": "为了把串行输入的数据转换为并行输出的数据，可以使用（　）。",
      "options": [
        "数码寄存器",
        "移位寄存器",
        "计数器",
        "存储器"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　移位寄存器在时钟脉冲控制下逐位移入串行数据，经过 $n$ 个时钟周期后由各位触发器输出端同时读出，即可完成串行输入—并行输出（SIPO）转换；数码寄存器仅支持并行输入/输出与清零，无移位功能。"
    },
    {
      "id": "past-2023s-b-05",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 单选 05",
      "number": "单选 05",
      "type": "单选题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "35"
      ],
      "stem": "单稳态触发器的输出脉冲的宽度取决于（　）。",
      "options": [
        "触发脉冲的宽度",
        "触发脉冲的幅度",
        "电路本身的电容、电阻的参数",
        "电源电压的数值"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　单稳态触发器进入暂稳态后，定时电容通过定时电阻充放电直至达到阈值电压自动翻转回稳态，输出脉宽仅由电路自身的 $R$、$C$ 参数决定（如 555 单稳态 $T_W \\approx 1.1RC$），与触发脉冲的宽窄、幅度及电源电压（在允许范围内）无关。"
    },
    {
      "id": "past-2023s-b-06",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 单选 06",
      "number": "单选 06",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "30"
      ],
      "stem": "已知时钟脉冲频率为 $f_{cp}$，欲得到频率为 $0.2 f_{cp}$ 的矩形波形，应采用（　）。",
      "options": [
        "五进制计数器",
        "五位二进制计数器",
        "单稳态触发器",
        "多谐振荡器"
      ],
      "correct": 0,
      "solution": "**参考答案**　A\n\n**解析**　目标输出频率 $f_o = 0.2 f_{cp} = \\dfrac{f_{cp}}{5}$，需要 5 分频器，即模值为 5 的五进制计数器（A 正确）。B 项“五位二进制计数器”含 5 个触发器，为 $2^5 = 32$ 进制（32 分频），是典型文字干扰项。"
    },
    {
      "id": "past-2023s-b-07",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 单选 07",
      "number": "单选 07",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "19"
      ],
      "stem": "八选一数据选择器 74151 组成的电路如图一.7 所示，则输出函数为（　）。\n\n![图真题-23B-74HC151](./img/图真题-23B-74HC151.png)",
      "options": [
        "$L = BA + CA + C\\overline{B}$",
        "$L = \\overline{B}A + C\\overline{A} + C\\overline{B}$",
        "$L = \\overline{B}A + CA + C\\overline{B}$",
        "$L = \\overline{B}A + CA + CB$"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　使能端 $\\overline{E} = 0$，芯片正常工作；地址选择端 $S_2 S_1 S_0 = CBA$。数据输入端中 $D_1 = D_4 = D_5 = D_7 = 1$，其余 $D_0 = D_2 = D_3 = D_6 = 0$，故输出函数为：\n\n$$L(C,B,A) = \\sum m(1,4,5,7) = \\overline{C}\\overline{B}A + C\\overline{B}\\overline{A} + C\\overline{B}A + CBA$$\n\n两两合并（$m_5$ 复用三次）：\n- $m_1 + m_5 = \\overline{C}\\overline{B}A + C\\overline{B}A = \\overline{B}A$\n- $m_5 + m_7 = C\\overline{B}A + CBA = CA$\n- $m_4 + m_5 = C\\overline{B}\\overline{A} + C\\overline{B}A = C\\overline{B}$\n\n因此 $L = \\overline{B}A + CA + C\\overline{B}$，选 C。"
    },
    {
      "id": "past-2023s-b-08",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 单选 08",
      "number": "单选 08",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "39"
      ],
      "stem": "有一 A/D 转换器，其输入和输出有理想的线性关系。当分别输入 $0\\text{V}$ 和 $5\\text{V}$ 电压时，输出的数字量为 $\\text{00H}$ 和 $\\text{FFH}$，可求得当输入 $2\\text{V}$ 电压时，电路输出的数字量为（　）。",
      "options": [
        "$\\text{80H}$",
        "$\\text{67H}$",
        "$\\text{66H}$",
        "$\\text{6FH}$"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　$\\text{FFH} = (255)_{10}$，表明满量程 $5\\text{V}$ 对应十进制数字量 $255$（8 位 ADC）。由线性比例关系，输入 $2\\text{V}$ 时输出数字量为：\n\n$$D = \\frac{2\\text{V}}{5\\text{V}} \\times 255 = 102 = 6 \\times 16 + 6 = \\text{66H}$$\n\n（若按 $2 / (5/2^8) = 102.4$ 向下取整同样得 $102 = \\text{66H}$），故选 C。"
    },
    {
      "id": "past-2023s-b-09",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 单选 09",
      "number": "单选 09",
      "type": "单选题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "在 Verilog 语言中，`a = 4'b1011`（原卷写作 `4b'1011`），那么 `&a =`（　）。",
      "options": [
        "`4b'1011`",
        "`a=4b'1111`",
        "`1b'1`",
        "`1b'0`"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　单目运算符 `&` 是**归约与**（reduction AND），将向量的所有位依次相与并输出 1 位结果：`&4'b1011 = 1 & 0 & 1 & 1 = 1'b0`（因向量中存在 `0`，结果为 `0`）。（注：标准 Verilog 语法应写为 `4'b1011`、`1'b0`，原卷将单引号位置误印在 `b` 后。）"
    },
    {
      "id": "past-2023s-b-10",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 单选 10",
      "number": "单选 10",
      "type": "单选题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "已知 `a = 1'b1, b = 3'b001`（原卷写作 `a=1b'1, b=3b'001`），那么 `{a, b} =`（　）。",
      "options": [
        "`4b'0011`",
        "`3b'001`",
        "`4b'1001`",
        "`3b'101`"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　花括号 `{}` 为 Verilog **位拼接运算符**，按从左（高位）到右（低位）的顺序首尾拼接：1 位 `1` 拼在 3 位 `001` 左侧，得到 4 位二进制数 `4'b1001`，选 C。"
    },
    {
      "id": "past-2023s-b-11",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 大题 二",
      "number": "大题 二",
      "type": "综合大题",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "08",
        "09"
      ],
      "stem": "（本题 10 分，每小题 5 分）化简下列两个函数，写出它们的最简与或表达式。\n\n1. $Y_1 = \\overline{A}B\\overline{C} + AB\\overline{C} + ABC + \\overline{B}\\overline{C}D$\n2. $\\begin{cases} Y_2(A,B,C,D) = \\sum m(0,2,5,8,9), \\\\ AB + BC = 0 \\end{cases}$",
      "options": [],
      "correct": null,
      "solution": "**参考答案**\n1. $Y_1 = B\\overline{C} + AB + \\overline{C}D$\n2. $Y_2 = BD + A\\overline{C} + \\overline{A}\\overline{B}\\overline{D}$\n\n**解析**\n**（1）公式法化简 $Y_1$**：\n\n$$\\begin{aligned}\nY_1 &= (\\overline{A}B\\overline{C} + AB\\overline{C}) + (AB\\overline{C} + ABC) + \\overline{B}\\overline{C}D \\\\\n    &= B\\overline{C} + AB + \\overline{B}\\overline{C}D \\\\\n    &= \\overline{C}(B + \\overline{B}D) + AB \\\\\n    &= \\overline{C}(B + D) + AB \\\\\n    &= B\\overline{C} + AB + \\overline{C}D\n\\end{aligned}$$\n\n检验：三项均为实质蕴含项（$B\\overline{C}$ 独含 $m_4$，$AB$ 独含 $m_{14},m_{15}$，$\\overline{C}D$ 独含 $m_1,m_9$），不可再简。\n\n**（2）卡诺图化简含约束条件的 $Y_2$**：\n约束条件 $AB + BC = 0$ 说明使 $AB = 1$ 或 $BC = 1$ 的输入组合不可能出现，构成无关项集合：\n- $AB = 1 \\implies m_{12}, m_{13}, m_{14}, m_{15}$\n- $BC = 1 \\implies m_6, m_7, m_{14}, m_{15}$\n\n故 $\\sum d(6, 7, 12, 13, 14, 15)$。作出 $Y_2(A,B,C,D)$ 的卡诺图：\n\n| $AB \\backslash CD$ | 00 | 01 | 11 | 10 |\n| :-: | :-: | :-: | :-: | :-: |\n| **00** | **1** ($m_0$) | 0 ($m_1$) | 0 ($m_3$) | **1** ($m_2$) |\n| **01** | 0 ($m_4$) | **1** ($m_5$) | $\\times$ ($m_7$) | $\\times$ ($m_6$) |\n| **11** | $\\times$ ($m_{12}$) | $\\times$ ($m_{13}$) | $\\times$ ($m_{15}$) | $\\times$ ($m_{14}$) |\n| **10** | **1** ($m_8$) | **1** ($m_9$) | 0 ($m_{11}$) | 0 ($m_{10}$) |\n\n圈 1 覆盖（借用 $\\times$ 扩大圈面）：\n- 4 格圈 $\\{m_5, m_7, m_{13}, m_{15}\\} \\to BD$\n- 4 格圈 $\\{m_8, m_9, m_{12}, m_{13}\\} \\to A\\overline{C}$\n- 2 格圈 $\\{m_0, m_2\\} \\to \\overline{A}\\overline{B}\\overline{D}$\n\n合并得最简与或式：\n\n$$Y_2 = BD + A\\overline{C} + \\overline{A}\\overline{B}\\overline{D}$$\n\n**勘误提醒**：原卷参考答案排版时将 $\\overline{A}\\,\\overline{B}\\,\\overline{D}$ 的三段短非号黏连成一条长横线（看似 $\\overline{ABD}$），实际上它对应 2 格圈 $\\{m_0, m_2\\}$，必须拆写为三个独立非号 $\\overline{A}\\overline{B}\\overline{D}$。"
    },
    {
      "id": "past-2023s-b-12",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 大题 三",
      "number": "大题 三",
      "type": "综合大题",
      "chapter": "ch3",
      "points": 10,
      "kps": [
        "13",
        "14"
      ],
      "stem": "（本题 10 分，每小题 2 分）分析图三所示各 TTL 门电路，判断哪些电路是可以正常工作的？并写出其输出函数 $Y$ 的逻辑表达式。设 TTL 门的开门电阻为 $2.0\\text{k}\\Omega$，关门电阻为 $0.7\\text{k}\\Omega$。\n\n![图真题-23B-五门电路](./img/图真题-23B-五门电路.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**\n- **(a)** 可正常工作，$Y_1 = \\overline{AB} \\cdot \\overline{CD}$\n- **(b)** 不能正常工作\n- **(c)** 不能正常工作\n- **(d)** 可正常工作，$Y_4 = \\overline{AB}$\n- **(e)** 可正常工作，$Y_5 = C\\overline{B} + \\overline{C}\\overline{A}$（注：原卷答案中该小题标号误印为“(c)”，实际对应 (e)）\n\n**解析**\n- **(a)** 两只二输入 OC 与非门输出端直接相连，并经 $10\\text{k}\\Omega$ 上拉电阻接 $+5\\text{V}$ 电源，符合 OC 门“线与”规范：任一门输出低电平即把公共节点拉低，两门均截止时由上拉电阻拉高，故 $Y_1 = \\overline{AB} \\cdot \\overline{CD}$。\n- **(b)** 两只 OC 与非门输出相连后仅经 $10\\text{k}\\Omega$ 电阻接地、没有外接上拉电源。OC 门内部输出级只有下拉三极管，缺乏上拉通路，输出永远无法建立高电平，不能正常工作。\n- **(c)** 两只普通推拉输出（图腾柱结构）的 TTL 与非门输入不同（分别为 $A,B$ 与 $C,D$），输出直接短接。当一个门输出高电平、另一个门输出低电平时，电源经导通的上方管和下方管直接对地形成低阻大电流短路，不仅逻辑出错，还会烧毁器件。\n- **(d)** 两只同型号普通 TTL 与非门的输入端并联均接 $A,B$，输出端也并联。由于两门输入始终完全相同，输出状态同步一致，不会出现一高一低冲突（实际工程中常用来提高带负载能力），故可正常工作，输出 $Y_4 = \\overline{AB}$。\n- **(e)** 两只三态反相门输出并联接成二选一数据总线：上方三态门由 $C$ 直接控制使能（$C=1$ 导通输出 $\\overline{B}$），下方三态门经反相器由 $\\overline{C}$ 控制使能（$C=0$ 导通输出 $\\overline{A}$）。任意时刻两门互补选通、必有一路呈高阻态，不会产生总线竞争，故可正常工作，输出 $Y_5 = C\\overline{B} + \\overline{C}\\overline{A}$。"
    },
    {
      "id": "past-2023s-b-13",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 大题 四",
      "number": "大题 四",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 13,
      "kps": [
        "17"
      ],
      "stem": "（本题 13 分）如图四所示，为检测水箱的液位，在 $A$、$B$、$C$ 三个地方安置了三个水位检测元件。当水面低于检测元件时，检测元件输出低电平，水面高于检测元件时，检测元件输出高电平。试用与非门设计一个水位状态显示电路。要求：当水面在 $A$、$B$ 之间的正常状态时，仅绿灯 $G$ 亮；水面在 $B$、$C$ 间或 $A$ 以上的异常状态时，仅黄灯 $Y$ 亮；水面在 $C$ 以下的危险状态时，仅红灯 $R$ 亮。\n\n![图HW4-6-水箱液位](./img/图HW4-6-水箱液位.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　与非-与非表达式：\n\n$$R = \\overline{C}, \\qquad Y = \\overline{\\overline{A} \\cdot \\overline{\\overline{B}C}}, \\qquad G = \\overline{\\overline{\\overline{A}B}}$$\n\n**解析**\n**1. 列真值表（识别物理无关项）**\n检测元件自上而下依次为 $A$、$B$、$C$，水位升高必然先淹没 $C$、再淹没 $B$、最后淹没 $A$，因此只存在 $000$、$001$、$011$、$111$ 这 4 种合法组合，其余 4 种（$010, 100, 101, 110$）为无关项 $\\times$。设灯亮为 `1`、灯灭为 `0`：\n\n| $A$ | $B$ | $C$ | 液位状态 | $R$ | $Y$ | $G$ |\n| :-: | :-: | :-: | :-: | :-: | :-: | :-: |\n| 0 | 0 | 0 | $C$ 以下（危险） | 1 | 0 | 0 |\n| 0 | 0 | 1 | $B$、$C$ 间（异常） | 0 | 1 | 0 |\n| 0 | 1 | 0 | 不可能 | $\\times$ | $\\times$ | $\\times$ |\n| 0 | 1 | 1 | $A$、$B$ 间（正常） | 0 | 0 | 1 |\n| 1 | 0 | 0 | 不可能 | $\\times$ | $\\times$ | $\\times$ |\n| 1 | 0 | 1 | 不可能 | $\\times$ | $\\times$ | $\\times$ |\n| 1 | 1 | 0 | 不可能 | $\\times$ | $\\times$ | $\\times$ |\n| 1 | 1 | 1 | $A$ 以上（异常） | 0 | 1 | 0 |\n\n**2. 卡诺图化简并转换为与非-与非式**\n\n- **$R$ 的卡诺图**（圈 $\\{m_0, m_2, m_4, m_6\\}$）：\n\n| $A \\backslash BC$ | 00 | 01 | 11 | 10 |\n| :-: | :-: | :-: | :-: | :-: |\n| **0** | **1** | 0 | 0 | $\\times$ |\n| **1** | $\\times$ | $\\times$ | 0 | $\\times$ |\n\n$$R = \\overline{C}$$\n\n- **$Y$ 的卡诺图**（圈 $A$ 整行 4 格 + 圈 $\\{m_1, m_5\\}$）：\n\n| $A \\backslash BC$ | 00 | 01 | 11 | 10 |\n| :-: | :-: | :-: | :-: | :-: |\n| **0** | 0 | **1** | 0 | $\\times$ |\n| **1** | $\\times$ | $\\times$ | **1** | $\\times$ |\n\n$$Y = A + \\overline{B}C = \\overline{\\overline{A} \\cdot \\overline{\\overline{B}C}}$$\n\n- **$G$ 的卡诺图**（圈 $\\{m_2, m_3\\}$）：\n\n| $A \\backslash BC$ | 00 | 01 | 11 | 10 |\n| :-: | :-: | :-: | :-: | :-: |\n| **0** | 0 | 0 | **1** | $\\times$ |\n| **1** | $\\times$ | $\\times$ | 0 | $\\times$ |\n\n$$G = \\overline{A}B = \\overline{\\overline{\\overline{A}B}}$$\n\n**3. 全与非门电路实现（共用 7 只二输入与非门）**\n- 用 3 只二输入与非门（两输入端短接作反相器）分别得到 $\\overline{A}$、$\\overline{B}$ 和 $R = \\overline{C}$；\n- $Y$ 支路：$\\overline{B}$ 与 $C$ 接与非门得 $\\overline{\\overline{B}C}$，再与 $\\overline{A}$ 接第二级与非门输出 $Y$；\n- $G$ 支路：$\\overline{A}$ 与 $B$ 接与非门得 $\\overline{\\overline{A}B}$，再经一级短接与非门反相输出 $G$。\n\n```mermaid\nflowchart LR\n  A[\"A\"] --> N1[\"与非(反相) → A'\"]\n  B[\"B\"] --> N2[\"与非(反相) → B'\"]\n  C[\"C\"] --> N3[\"与非(反相)\"] --> R[\"R = C'\"]\n  N2 --> N4[\"与非(B'·C)'\"]\n  C --> N4\n  N1 --> N5[\"与非 → Y\"]\n  N4 --> N5\n  N1 --> N6[\"与非(A'·B)'\"]\n  B --> N6\n  N6 --> N7[\"与非(反相) → G\"]\n```"
    },
    {
      "id": "past-2023s-b-14",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 大题 五",
      "number": "大题 五",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 15,
      "kps": [
        "29"
      ],
      "stem": "（本题 15 分）分析图五所示时序逻辑电路。（设触发器的初态均为 $0$）\n\n1. 写出各触发器的时钟方程、驱动方程、状态方程；\n2. 画出在 $CP$ 作用下的 $Q_0, Q_1$ 及 $Q_2$ 的波形；\n3. 画出完整的状态图，判断电路能否自启动，说明电路的逻辑功能。\n\n![图真题-23B-JK异步时序](./img/图真题-23B-JK异步时序.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　异步五进制计数器，能自启动，有效循环（按 $Q_2 Q_1 Q_0$）为 $000 \\to 011 \\to 110 \\to 010 \\to 001 \\to 000$。\n\n**解析**\n**1. 时钟方程、驱动方程与状态方程**\n三个触发器均为下降沿触发的 JK 触发器（特性方程 $Q^{n+1} = J\\overline{Q^n} + \\overline{K}Q^n$）：\n- **时钟方程**：\n  $$CP_0 = CP\\ (\\downarrow), \\qquad CP_1 = \\overline{Q_0}\\ (\\downarrow \\text{，即 } Q_0 \\uparrow), \\qquad CP_2 = CP\\ (\\downarrow)$$\n- **驱动方程**：\n  $$J_0 = \\overline{Q_2^n},\\ K_0 = 1; \\qquad J_1 = K_1 = 1; \\qquad J_2 = Q_1^n Q_0^n,\\ K_2 = 1$$\n- **状态方程**（因 $K_0 = K_2 = 1$，故 $\\overline{K_0}=\\overline{K_2}=0$）：\n  $$Q_0^{n+1} = \\overline{Q_2^n}\\overline{Q_0^n} \\quad (CP \\downarrow)$$\n  $$Q_1^{n+1} = \\overline{Q_1^n} \\quad (\\overline{Q_0}\\downarrow \\text{，即 } Q_0 \\uparrow)$$\n  $$Q_2^{n+1} = Q_1^n Q_0^n \\overline{Q_2^n} \\quad (CP \\downarrow)$$\n\n**2. 状态转换表与 $CP$ 作用下的波形**\n逐个 $CP\\downarrow$ 验算（先算 $Q_0^{n+1}$ 与 $Q_2^{n+1}$，再看 $Q_0$ 是否出现 $0 \\to 1$ 上升沿来决定 $Q_1$ 是否翻转）：\n\n| 现态 $Q_2^n Q_1^n Q_0^n$ | $Q_0^{n+1} = \\overline{Q_2^n}\\overline{Q_0^n}$ | $Q_0$ 跳变 | $Q_1^{n+1}$ | $Q_2^{n+1} = Q_1^n Q_0^n \\overline{Q_2^n}$ | 次态 $Q_2^{n+1} Q_1^{n+1} Q_0^{n+1}$ |\n| :-: | :-: | :-: | :-: | :-: | :-: |\n| 000 | 1 | $0\\to 1\\ (\\uparrow)$ | 1（翻转） | 0 | **011** |\n| 011 | 0 | $1\\to 0\\ (\\downarrow)$ | 1（保持） | 1 | **110** |\n| 110 | 0 | $0\\to 0$ | 1（保持） | 0 | **010** |\n| 010 | 1 | $0\\to 1\\ (\\uparrow)$ | 0（翻转） | 0 | **001** |\n| 001 | 0 | $1\\to 0\\ (\\downarrow)$ | 0（保持） | 0 | **000** |\n| 100（无效） | 0 | $0\\to 0$ | 0（保持） | 0 | **000** |\n| 101（无效） | 0 | $1\\to 0\\ (\\downarrow)$ | 0（保持） | 0 | **000** |\n| 111（无效） | 0 | $1\\to 0\\ (\\downarrow)$ | 1（保持） | 0 | **010** |\n\n初态 $000$ 经 6 个 $CP$ 下降沿的波形电平序列（每个格代表 1 个 $CP$ 周期）：\n\n```text\nCP下降沿: 初态 |  1  |  2  |  3  |  4  |  5  |  6  |\nQ0      :  0  |  1  |  0  |  0  |  1  |  0  |  1  |  (在第1、4、6个CP↓出现上升沿)\nQ1      :  0  |  1  |  1  |  1  |  0  |  0  |  1  |  (在Q0↑瞬间同步翻转)\nQ2      :  0  |  0  |  1  |  0  |  0  |  0  |  0  |  (仅在第2个CP↓为高，周期=5T_CP)\n```\n\n**3. 完整状态图与功能结论**\n\n```mermaid\nflowchart LR\n  S000[\"000\"] --> S011[\"011\"] --> S110[\"110\"] --> S010[\"010\"] --> S001[\"001\"] --> S000\n  S100[\"100\"] --> S000\n  S101[\"101\"] --> S000\n  S111[\"111\"] --> S010\n```\n\n- **自启动判别**：全部 3 个无效状态（$100$、$101$、$111$）经过 1 个时钟脉冲即可进入有效循环，故电路**能自启动**。\n- **逻辑功能**：**异步五进制计数器**（有效循环含 5 个状态）。"
    },
    {
      "id": "past-2023s-b-15",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 大题 六",
      "number": "大题 六",
      "type": "综合大题",
      "chapter": "ch7",
      "points": 10,
      "kps": [
        "35"
      ],
      "stem": "（本题 10 分）图六电路是一简易触摸开关电路，当手摸金属片 $T_1$ 时间时，发光二极管亮；经过一定时间 $T_W$，发光二极管熄灭。\n\n1. 试问 555 定时器接成何种电路？\n2. 发光二极管能亮的时间 $T_W$ 是多少？\n3. 根据图六(b)给出的输入电压 $v_I$ 的波形，画出 $v_C$ 及输出电压 $v_O$ 的波形图（设 $v_I$ 的负脉冲足够窄）。\n\n![图真题-23B-555触摸单稳](./img/图真题-23B-555触摸单稳.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**\n1. 单稳态触发器；\n2. $T_W = 1.1RC = 11\\text{s}$；\n3. 工作波形图如下：\n\n![图真题-23B-555波形答](./img/图真题-23B-555波形答.png)\n\n**解析**\n1. **电路类型**：引脚 6（$\\text{TH}$）与引脚 7（$\\text{DIS}$）短接后经定时电阻 $R$ 接 $V_{DD}$、经定时电容 $C$ 接地，引脚 2（$\\overline{\\text{TRIG}}$）作为低电平触发输入端，脚 4 接高电平，这是典型的 **555 单稳态触发器**接法。\n2. **暂稳态脉宽（LED 亮灯时间）**：手摸金属片引入人体工频感应/低电平负脉冲使 $v_I < \\dfrac{1}{3}V_{DD}$，电路翻转进入暂稳态（$v_O = V_{DD}$，LED 亮），同时内部放电管截止，$V_{DD}$ 经 $R$ 向 $C$ 充电，当 $v_C$ 充至 $\\dfrac{2}{3}V_{DD}$ 时电路翻回稳态（$v_O = 0$，LED 灭，电容经脚 7 迅速放电回 $0$）。脉宽为：\n\n$$T_W = RC \\ln 3 \\approx 1.1RC = 1.1 \\times (200 \\times 10^3\\,\\Omega) \\times (50 \\times 10^{-6}\\,\\text{F}) = 11\\,\\text{s}$$\n\n3. **波形绘制要点**：\n   - 稳态时 $v_C = 0$、$v_O = 0$；\n   - 在 $v_I$ 负脉冲下降沿，$v_O$ 跃升至 $V_{DD}$，$v_C$ 由 $0$ 按指数曲线上升；\n   - 经过 $T_W = 11\\text{s}$ 后 $v_C$ 升至 $\\dfrac{2}{3}V_{DD}$，$v_O$ 跳回 $0$，$v_C$ 迅速放电归零。\n   - **严谨补充**：原卷标准答案图按两次独立触发（前一次暂稳态已结束）绘出两个完整的宽 $T_W$ 脉冲；需留意题图 (b) 中标注的两脉冲间隔为 $8\\text{s} < T_W = 11\\text{s}$，而 555 单稳态属于**不可重复触发型**——严格按时间标尺，在第一次暂稳态未结束时到来的第二个窄负脉冲不会重触发（若第二个负脉冲持续覆盖至 $16\\text{s}$ 之后才会继续维持高电平）。考试作图按标准单稳态触发波形规范标注 $\\dfrac{2}{3}V_{DD}$ 与 $T_W = 11\\text{s}$ 即可。"
    },
    {
      "id": "past-2023s-b-16",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 大题 七",
      "number": "大题 七",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 12,
      "kps": [
        "32"
      ],
      "stem": "（本题 12 分）试用 74160 和数据选择器 74151 设计一个 `0110011` 七位序列信号发生器。要求：列出 74160 的状态转换图，画出接线图。",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　将 74160 接成七进制计数器（同步置数法 $\\overline{LD} = \\overline{Q_2 Q_1}$，预置 $D_3 D_2 D_1 D_0 = 0000$），其低三位输出 $Q_2 Q_1 Q_0$ 接 74151 地址端 $A_2 A_1 A_0$，数据端依次接 $D_0 \\sim D_6 = 0,1,1,0,0,1,1$。\n\n**解析**\n**1. 用 74160 构成七进制计数器**\n序列长度 $M = 7$，取有效计数状态为 $0000 \\sim 0110$（十进制 $0 \\sim 6$）。采用**同步置数法**：\n- 令异步清零端 $\\overline{R} = 1$，计数使能端 $S_1 = S_2 = 1$，并行预置输入 $D_3 D_2 D_1 D_0 = 0000$；\n- 在第 7 个状态 $0110$ 时令同步置数端 $\\overline{LD} = 0$，则下一个 $CP\\uparrow$ 到来时同步置回 $0000$。在 $0000 \\sim 0110$ 中仅 $0110$ 满足 $Q_2 = Q_1 = 1$，故最简反馈式为：\n\n$$\\overline{LD} = \\overline{Q_2 Q_1} \\qquad (\\text{也可写完整译码 } \\overline{LD} = \\overline{Q_2 Q_1 \\overline{Q_0}})$$\n\n- **74160 状态转换图**（以 $\\overline{LD} = \\overline{Q_2 Q_1}$ 为例，含无效态自启动验证）：\n  无效态 $0111$ 同样满足 $Q_2 Q_1 = 1$，下一拍直接置回 $0000$；$1000 \\to 1001 \\to 0000$（十进制自然进位回零），电路可自启动。\n\n```mermaid\nflowchart LR\n  S0[\"0000\"] --> S1[\"0001\"] --> S2[\"0010\"] --> S3[\"0011\"] --> S4[\"0100\"] --> S5[\"0101\"] --> S6[\"0110\"] --> S0\n  S7[\"0111\"] --> S0\n  S8[\"1000\"] --> S9[\"1001\"] --> S0\n```\n\n**2. 用 74151 映射序列 `0110011`**\n使能端 $\\overline{E} = 0$，地址端 $A_2 = Q_2, A_1 = Q_1, A_0 = Q_0$。按计数顺序填入数据输入端：\n\n| 计数状态 $Q_2 Q_1 Q_0$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 |\n| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |\n| 74151 选通端 | $D_0$ | $D_1$ | $D_2$ | $D_3$ | $D_4$ | $D_5$ | $D_6$ |\n| 目标输出序列 $Y$ | **0** | **1** | **1** | **0** | **0** | **1** | **1** |\n\n$D_7$ 未被有效态选中，悬空或接任意固定电平即可。\n\n**3. 完整接线图**\n\n![图真题-23B-160加151序列答](./img/图真题-23B-160加151序列答.png)"
    },
    {
      "id": "past-2023s-b-17",
      "paper": "2023s-b",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 B 卷 · 大题 八",
      "number": "大题 八",
      "type": "综合大题",
      "chapter": "ch5",
      "points": 10,
      "kps": [
        "26"
      ],
      "stem": "（本题 10 分）试用图八所示 RAM2114（$1024$ 字 $\\times 4$ 位的 RAM）芯片组成 $2048$ 字 $\\times 8$ 位的存储器，画出扩展图。（注：原卷题图与参考答案缺失，以下为补全解析）",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　需 **4 片 RAM2114**（先 2 片位扩展为 $1024 \\times 8$，再 2 组字扩展为 $2048 \\times 8$）；10 位片内地址 $A_9 \\sim A_0$ 全并联，高位地址 $A_{10}$ 经直接/反相产生两组片选信号 $\\overline{CS}_0 = A_{10}$（地址 `000H`–`3FFH`）与 $\\overline{CS}_1 = \\overline{A_{10}}$（地址 `400H`–`7FFH`）。\n\n**解析**\n**1. 芯片数量计算（字位同时扩展）**\n- **位扩展**：目标字长 8 位，单片 4 位，每组需 $\\dfrac{8}{4} = 2$ 片并联（分别提供低 4 位 $D_3 \\sim D_0$ 与高 4 位 $D_7 \\sim D_4$）。\n- **字扩展**：目标字数 $2048$，单片 $1024$，共需 $\\dfrac{2048}{1024} = 2$ 组。\n- **总片数**：$2 \\times 2 = 4$ 片 RAM2114（记组 0 为芯片 1、芯片 2；组 1 为芯片 3、芯片 4）。\n\n**2. 地址线、片选线与地址范围分配**\n- 单片容量 $1024 = 2^{10}$ $\\implies$ 片内地址线为 10 根 **$A_9 \\sim A_0$**，全部并联接到 4 片 RAM2114 的 $A_9 \\sim A_0$ 端。\n- 总容量 $2048 = 2^{11}$ $\\implies$ 共需 11 根地址线 **$A_{10} \\sim A_0$**，多出的最高位 $A_{10}$ 用于两组片选（RAM2114 的 $\\overline{CS}$ 低电平有效）：\n\n| 组别 | 包含芯片 | 片选连接 | $A_{10}$ 取值 | 十六进制地址范围 |\n| :-: | :-: | :-: | :-: | :-: |\n| 组 0 | 芯片 1（$D_3\\sim D_0$）、芯片 2（$D_7\\sim D_4$） | $\\overline{CS}_0 = A_{10}$ | 0 | `000H` ~ `3FFH` |\n| 组 1 | 芯片 3（$D_3\\sim D_0$）、芯片 4（$D_7\\sim D_4$） | $\\overline{CS}_1 = \\overline{A_{10}}$（经反相器） | 1 | `400H` ~ `7FFH` |\n\n**3. 数据线与读写控制线连接**\n- 芯片 1 与芯片 3 的 4 位 I/O 数据端并联接入系统低 4 位数据总线 $D_3 \\sim D_0$；\n- 芯片 2 与芯片 4 的 4 位 I/O 数据端并联接入系统高 4 位数据总线 $D_7 \\sim D_4$；\n- 4 片芯片的读写控制端 $\\overline{WE}$ 全部并联接系统读写控制信号 $\\overline{WE}$。\n\n**4. $2048 \\times 8$ 字位扩展结构图**\n\n```mermaid\nflowchart LR\n  Alow[\"地址总线 A9~A0\"] --> C1[\"组0 · 芯片1 (1024×4)\"]\n  Alow --> C2[\"组0 · 芯片2 (1024×4)\"]\n  Alow --> C3[\"组1 · 芯片3 (1024×4)\"]\n  Alow --> C4[\"组1 · 芯片4 (1024×4)\"]\n  WE[\"控制线 WE'\"] --> C1\n  WE --> C2\n  WE --> C3\n  WE --> C4\n  A10[\"高位地址 A10\"] -->|\"直接接 CS'\"| C1\n  A10 -->|\"直接接 CS'\"| C2\n  A10 --> INV[\"反相器\"]\n  INV -->|\"接 CS'\"| C3\n  INV -->|\"接 CS'\"| C4\n  C1 <--> DL[\"数据总线 D3~D0\"]\n  C3 <--> DL\n  C2 <--> DH[\"数据总线 D7~D4\"]\n  C4 <--> DH\n```"
    },
    {
      "id": "past-2023s-a-01",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 单选 01",
      "number": "单选 01",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "04"
      ],
      "stem": "欲对全班 93 个学生以二进制编码表示，最少需要二进制码的位数是（　）。",
      "options": [
        "6",
        "7",
        "8",
        "9"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　$n$ 位二进制码最多可表示 $2^n$ 个不同状态，要求 $2^n \\ge 93$。因 $2^6 = 64 < 93 \\le 128 = 2^7$，故最少需要 $n = 7$ 位，选 B。"
    },
    {
      "id": "past-2023s-a-02",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 单选 02",
      "number": "单选 02",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "05"
      ],
      "stem": "将 2023 个“1”异或起来得到的结果是（　）。",
      "options": [
        "0",
        "1",
        "2023",
        "10"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　多变量异或即奇偶校验：奇数个 `1` 相异或结果为 `1`，偶数个 `1` 相异或结果为 `0`。$2023$ 为奇数，故结果为 `1`，选 B。"
    },
    {
      "id": "past-2023s-a-03",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 单选 03",
      "number": "单选 03",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "12"
      ],
      "stem": "TTL 或非门多余输入端的处理是（　）。",
      "options": [
        "悬空",
        "接高电平",
        "接低电平",
        "接“1”"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　或非门遵循“有 1 出 0”，多余输入端必须接逻辑 `0`（低电平）才不影响其他输入端的逻辑功能。TTL 门输入端悬空等效于逻辑 `1`（高电平），若接高电平、接 `1` 或悬空，都会把或非门输出永久锁死为 `0`。故选 C。"
    },
    {
      "id": "past-2023s-a-04",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 单选 04",
      "number": "单选 04",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "14"
      ],
      "stem": "能实现分时传送数据逻辑功能的是（　）。",
      "options": [
        "TTL 与非门",
        "三态逻辑门",
        "集电极开路门",
        "CMOS 或非门"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　三态逻辑门除高、低电平外还具有高阻态（悬浮态），可将多路输出挂接在同一条数据总线上，通过使能端轮流选通实现分时传送且避免总线冲突，选 B。"
    },
    {
      "id": "past-2023s-a-05",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 单选 05",
      "number": "单选 05",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "24"
      ],
      "stem": "为将 D 触发器转换为 T 触发器，图一、5 所示电路的虚线框内应是（　）。\n\n![图真题-23A-D转T触发器](./img/图真题-23A-D转T触发器.png)",
      "options": [
        "或非门",
        "与非门",
        "异或门",
        "同或门"
      ],
      "correct": 2,
      "solution": "**参考答案**　**C**（勘误订正：原卷参考答案错选 D）\n\n**解析**　D 触发器特性方程为 $Q^{n+1} = D$，目标 T 触发器特性方程为：\n\n$$Q^{n+1} = T\\overline{Q^n} + \\overline{T}Q^n = T \\oplus Q^n$$\n\n观察电路图，虚线框的两个输入端分别接外部输入 $T$ 和触发器原输出 **$Q$**（并非 $\\overline{Q}$），故要求 $D = T \\oplus Q$，虚线框内必须接入**异或门（C）**。\n\n**勘误说明**：原卷解析在把 $T\\overline{Q^n} + \\overline{T}Q^n$ 改写为逻辑符号时误写成 $T \\odot Q^n$ 从而错选 D（同或门）。只有当反馈线接自 $\\overline{Q}$ 时，利用 $T \\odot \\overline{Q} = T \\oplus Q$ 才应选同或门；本题反馈线明确接自 $Q$，正解唯一为 **C**。"
    },
    {
      "id": "past-2023s-a-06",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 单选 06",
      "number": "单选 06",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "29"
      ],
      "stem": "同步时序电路和异步时序电路比较，其差异在于后者（　）。",
      "options": [
        "没有触发器",
        "没有统一的时钟脉冲控制",
        "没有稳定状态",
        "输出只与内部状态有关"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　同步时序电路中所有触发器共用同一个时钟脉冲 $CP$，状态在同一时钟有效沿同步更新；异步时序电路中各触发器的时钟输入不统一（常由前级触发器输出充当后级时钟），状态翻转存在先后延迟。故选 B。"
    },
    {
      "id": "past-2023s-a-07",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 单选 07",
      "number": "单选 07",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "32"
      ],
      "stem": "数码寄存器的功能是（　）。",
      "options": [
        "寄存数码和清除原有数码",
        "寄存数码和实现移位",
        "清除数码和实现移位\n（注：原卷扫描件未印出 D 选项）"
      ],
      "correct": 0,
      "solution": "**参考答案**　A\n\n**解析**　数码寄存器仅用于并行接收并暂存一组二进制数码，通常配有清零端用于清除原有数码；具备移位功能的是**移位寄存器**而非普通数码寄存器，故选 A。"
    },
    {
      "id": "past-2023s-a-08",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 单选 08",
      "number": "单选 08",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "38"
      ],
      "stem": "D/A 转换电路如图一、8 所示，电路的输出电压 $u_o$ 等于（　）。\n\n![图真题-23A-AD7533DAC](./img/图真题-23A-AD7533DAC.png)",
      "options": [
        "$4.5\\text{V}$",
        "$-4.5\\text{V}$",
        "$4.25\\text{V}$",
        "$-8.25\\text{V}$"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　AD7533 是 10 位倒 T 形电阻网络 DAC，图中参考电压 $V_{REF} = 8\\text{V}$，片内反馈电阻 $R_f$ 接运放输出端构成反相比例求和，故输出电压公式为：\n\n$$u_o = -\\frac{V_{REF}}{2^{10}} \\sum_{i=0}^{9} D_i 2^i$$\n\n读取底部引脚（自左向右为 $D_0 \\sim D_9$）输入数码 `0 0 0 0 0 0 1 0 0 1`，可见仅 $D_9 = 1$、$D_6 = 1$，其余各位均为 $0$，代入得：\n\n$$u_o = -\\frac{8}{1024} \\times (2^9 + 2^6) = -\\frac{8}{1024} \\times (512 + 64) = -\\frac{8 \\times 576}{1024} = -4.5\\,\\text{V}$$\n\n故选 B（务必留意运放反相输入端带来的负号）。"
    },
    {
      "id": "past-2023s-a-09",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 单选 09",
      "number": "单选 09",
      "type": "单选题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "在 Verilog 语言中，整型数据（`integer`）与（　）位寄存器数据在实际意义上是相同的。",
      "options": [
        "8",
        "16",
        "32",
        "64"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　在 Verilog HDL 中，`integer` 默认是 **32 位**有符号整型变量（与 32 位寄存器 `reg signed [31:0]` 位宽相同），常用于循环计数等场景，选 C。"
    },
    {
      "id": "past-2023s-a-10",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 单选 10",
      "number": "单选 10",
      "type": "单选题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "已知 `a = 1'b1; b = 3'b101;`（原卷写作 `a=1b'1; b=3b'101;`），那么 `{a, b}` 为（　）。",
      "options": [
        "`4b0011`",
        "`3b001`",
        "`4b1101`",
        "`3b101`"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　`{a, b}` 表示位拼接运算，高位 `a`（`1`）在左、低位 `b`（`101`）在右，拼接为 4 位宽二进制数 `4'b1101`（原卷省略了单引号写作 `4b1101`），选 C。"
    },
    {
      "id": "past-2023s-a-11",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 大题 二",
      "number": "大题 二",
      "type": "综合大题",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "10"
      ],
      "stem": "（本题 10 分，每小题 5 分）将下列函数化简成为**最简或与式**，$\\sum d$ 为约束项之和：\n\n1. $F_1(A,B,C,D) = \\sum m(1,2,4,12,14) + \\sum d(5,6,7,8,9,10)$\n2. $F_2(A,B,C,D) = \\overline{A}B + B\\overline{C} + \\overline{C}D$",
      "options": [],
      "correct": null,
      "solution": "**参考答案**\n1. 两个等价的 7 文字最简或与式（任写其一即可）：\n   $$F_1 = (B + C + D)(\\overline{B} + \\overline{D})(\\overline{C} + \\overline{D}) \\qquad \\text{或} \\qquad F_1 = (B + C + D)(\\overline{A} + \\overline{D})(\\overline{C} + \\overline{D})$$\n2. $F_2 = (\\overline{A} + \\overline{C})(B + \\overline{C})(B + D)$\n\n**解析**\n求最简或与式统一使用**卡诺图圈 0 法**：先借用 $\\times$ 圈出所有 `0` 格得到 $\\overline{F}$ 的最简与或式，再对整体求反（应用德摩根定理）即得 $F$ 的最简或与式。\n\n**（1）化简 $F_1$**\n$1$ 格为 $\\{1,2,4,12,14\\}$，$\\times$ 格为 $\\{5,6,7,8,9,10\\}$，其余 $0$ 格为 $\\{0,3,11,13,15\\}$。作出卡诺图：\n\n| $AB \\backslash CD$ | 00 | 01 | 11 | 10 |\n| :-: | :-: | :-: | :-: | :-: |\n| **00** | **0** ($m_0$) | 1 ($m_1$) | **0** ($m_3$) | 1 ($m_2$) |\n| **01** | 1 ($m_4$) | $\\times$ ($m_5$) | $\\times$ ($m_7$) | $\\times$ ($m_6$) |\n| **11** | 1 ($m_{12}$) | **0** ($m_{13}$) | **0** ($m_{15}$) | 1 ($m_{14}$) |\n| **10** | $\\times$ ($m_8$) | $\\times$ ($m_9$) | **0** ($m_{11}$) | $\\times$ ($m_{10}$) |\n\n对 $\\overline{F_1}$ 圈 0（充分利用 $\\times$ 扩大圈面）：\n- 覆盖 $m_0$：与 $m_8(\\times)$ 构成 2 格圈 $\\{m_0, m_8\\} \\to \\overline{B}\\overline{C}\\overline{D}$；\n- 覆盖 $m_3, m_{11}, m_{15}$：与 $m_7(\\times)$ 构成整列 4 格圈 $\\{m_3, m_7, m_{11}, m_{15}\\} \\to CD$；\n- 覆盖 $m_{13}$：有两种等价 4 格圈可选：\n  - 方案一：$\\{m_5, m_7, m_{13}, m_{15}\\} \\to BD$；\n  - 方案二：$\\{m_9, m_{11}, m_{13}, m_{15}\\} \\to AD$。\n\n故 $\\overline{F_1} = \\overline{B}\\overline{C}\\overline{D} + BD + CD$ 或 $\\overline{F_1} = \\overline{B}\\overline{C}\\overline{D} + AD + CD$。两边求反得最简或与式（3 项、7 文字）：\n\n$$F_1 = (B + C + D)(\\overline{B} + \\overline{D})(\\overline{C} + \\overline{D}) \\qquad \\text{或} \\qquad F_1 = (B + C + D)(\\overline{A} + \\overline{D})(\\overline{C} + \\overline{D})$$\n\n**勘误说明**：原卷参考答案给出的 $(A+B+C+D)(\\overline{A}+\\overline{B}+\\overline{D})(B+\\overline{C}+\\overline{D})$（10 文字）没有充分利用无关项 $m_8, m_5, m_7, m_9$ 扩圈，三个圈分别少扩了 1 格，**不是最简式**；上述两个 7 文字解才是最简或与式。\n\n**（2）化简 $F_2 = \\overline{A}B + B\\overline{C} + \\overline{C}D$**\n展开为最小项：$\\overline{A}B = \\{4,5,6,7\\}$，$B\\overline{C} = \\{4,5,12,13\\}$，$\\overline{C}D = \\{1,5,9,13\\}$，并集为 $\\{1,4,5,6,7,9,12,13\\}$，故 $0$ 格为 $\\{0,2,3,8,10,11,14,15\\}$。作出卡诺图：\n\n| $AB \\backslash CD$ | 00 | 01 | 11 | 10 |\n| :-: | :-: | :-: | :-: | :-: |\n| **00** | **0** ($m_0$) | 1 ($m_1$) | **0** ($m_3$) | **0** ($m_2$) |\n| **01** | 1 ($m_4$) | 1 ($m_5$) | 1 ($m_7$) | 1 ($m_6$) |\n| **11** | 1 ($m_{12}$) | 1 ($m_{13}$) | **0** ($m_{15}$) | **0** ($m_{14}$) |\n| **10** | **0** ($m_8$) | 1 ($m_9$) | **0** ($m_{11}$) | **0** ($m_{10}$) |\n\n对 $\\overline{F_2}$ 圈 0（三个 4 格实质蕴含圈）：\n- $\\{m_{10}, m_{11}, m_{14}, m_{15}\\} \\to AC$\n- $\\{m_2, m_3, m_{10}, m_{11}\\} \\to \\overline{B}C$\n- $\\{m_0, m_2, m_8, m_{10}\\} \\to \\overline{B}\\overline{D}$\n\n得 $\\overline{F_2} = AC + \\overline{B}C + \\overline{B}\\overline{D}$，求反得唯一最简或与式：\n\n$$F_2 = (\\overline{A} + \\overline{C})(B + \\overline{C})(B + D)$$"
    },
    {
      "id": "past-2023s-a-12",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 大题 三",
      "number": "大题 三",
      "type": "综合大题",
      "chapter": "ch3",
      "points": 10,
      "kps": [
        "12",
        "14"
      ],
      "stem": "（本题 10 分，每小题 2 分）试判断图三中各电路能否实现指定的逻辑功能，请在“（ ）”中用“$\\sqrt{}$”和“$\\times$”符号分别表示“能”和“不能”。设 TTL 门的开门电阻为 $2.0\\text{k}\\Omega$，关门电阻为 $0.7\\text{k}\\Omega$。\n\n![图真题-23A-五门判错](./img/图真题-23A-五门判错.png)\n\n- (a) TTL 门：$Y = \\overline{AB} \\cdot \\overline{CD}$　（　）\n- (b) TTL 门：$Y = \\overline{A+B}$　（　）\n- (c) TTL 门：$Y = \\overline{A \\oplus B}$　（　）\n- (d) TTL 门：$Y = \\overline{AB} \\cdot \\overline{CD}$　（　）\n- (e) CMOS 门：$Y = \\overline{A+B}$　（　）",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　(a) $\\times$　(b) $\\times$　(c) $\\sqrt{}$　(d) $\\sqrt{}$　(e) $\\times$\n\n**解析**\n- **(a) $\\times$**：两只普通推拉输出 TTL 与非门不可将输出直接并联作“线与”（一高一低时会电源对地短路损坏器件），且不能靠下拉电阻构成线与。\n- **(b) $\\times$**：第二级 TTL 与门的下输入端经 $0.5\\text{k}\\Omega$ 电阻接地。因 $0.5\\text{k}\\Omega < R_{\\text{ON}} = 0.7\\text{k}\\Omega$，该端等效输入逻辑 `0`；与门有 `0` 出 `0`，故输出恒为 $Y \\equiv 0 \\neq \\overline{A+B}$。\n- **(c) $\\sqrt{}$**：图中三态门为**低电平使能（$\\overline{\\text{EN}}$ 带非圈）的三态反相门**（输出带非圈）。$\\overline{\\text{EN}}$ 接地使能有效，该门正常输出 $\\overline{B}$（输出端的 $5\\text{k}\\Omega$ 上拉电阻不影响正常推拉输出电平）；后级异或门两输入分别为 $A$ 与 $\\overline{B}$，故 $Y = A \\oplus \\overline{B} = \\overline{A \\oplus B}$，符合要求。\n- **(d) $\\sqrt{}$**：两只二输入 OC 与非门输出并联并经 $5\\text{k}\\Omega$ 上拉电阻接 $5\\text{V}$，是标准 OC 门线与电路，输出 $Y = \\overline{AB} \\cdot \\overline{CD}$。\n- **(e) $\\times$**：CMOS 门输入阻抗极高（输入漏电流几乎为 $0$），无论接地电阻多大，经 $5\\text{k}\\Omega$ 电阻接地的输入端电平均为 $0\\text{V}$（逻辑 `0`）。切勿套用 TTL 门的开门/关门电阻判据！因此下方与门输入为 $B \\cdot 0 = 0$，上方与门输入为 $1 \\cdot A = A$，与或非门输出 $Y = \\overline{A + 0} = \\overline{A} \\neq \\overline{A+B}$。"
    },
    {
      "id": "past-2023s-a-13",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 大题 四",
      "number": "大题 四",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 13,
      "kps": [
        "17"
      ],
      "stem": "（本题 13 分）设计一个组合逻辑电路。电路输入 $DCBA$ 为 8421BCD 码，当输入代码所对应的十进制数能被 $4$ 整除时，输出 $L$ 为 $1$，其他情况为 $0$。用或非门实现。（$0$ 可被任何数整除，要求有设计过程，最后画出电路图）",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　$L = \\overline{A + B}$，仅需 1 只二输入或非门即可实现。\n\n**解析**\n**1. 列真值表**\n8421BCD 码仅使用 $0000 \\sim 1001$（十进制 $0 \\sim 9$），$1010 \\sim 1111$ 为无关项 $\\times$。$0 \\sim 9$ 中能被 $4$ 整除的数只有 $0$（$0000$）、$4$（$0100$）、$8$（$1000$），对应 $L = 1$：\n\n| 十进制 | $D$ | $C$ | $B$ | $A$ | $L$ |\n| :-: | :-: | :-: | :-: | :-: | :-: |\n| 0 | 0 | 0 | 0 | 0 | **1** |\n| 1 | 0 | 0 | 0 | 1 | 0 |\n| 2 | 0 | 0 | 1 | 0 | 0 |\n| 3 | 0 | 0 | 1 | 1 | 0 |\n| 4 | 0 | 1 | 0 | 0 | **1** |\n| 5 | 0 | 1 | 0 | 1 | 0 |\n| 6 | 0 | 1 | 1 | 0 | 0 |\n| 7 | 0 | 1 | 1 | 1 | 0 |\n| 8 | 1 | 0 | 0 | 0 | **1** |\n| 9 | 1 | 0 | 0 | 1 | 0 |\n| 10~15 | 1 | 0/1 | 1/0 | 0/1 | $\\times$ |\n\n**2. 卡诺图化简与或非式转换**\n\n| $DC \\backslash BA$ | 00 | 01 | 11 | 10 |\n| :-: | :-: | :-: | :-: | :-: |\n| **00** | **1** | 0 | 0 | 0 |\n| **01** | **1** | 0 | 0 | 0 |\n| **11** | $\\times$ | $\\times$ | $\\times$ | $\\times$ |\n| **10** | **1** | 0 | $\\times$ | $\\times$ |\n\n借用 $m_{12}(\\times)$ 将 $BA = 00$ 整列圈成 4 格圈，得：\n\n$$L = \\overline{B}\\overline{A} = \\overline{A + B}$$\n\n（直观理解：二进制数能被 $4 = 2^2$ 整除的充要条件正是最低两位 $B=0$ 且 $A=0$。）\n\n**3. 或非门电路图**\n\n```mermaid\nflowchart LR\n  A[\"A\"] --> NOR[\"二输入或非门 (≥1, 输出非圈)\"]\n  B[\"B\"] --> NOR\n  NOR --> L[\"L = (A + B)'\"]\n```"
    },
    {
      "id": "past-2023s-a-14",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 大题 五",
      "number": "大题 五",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 15,
      "kps": [
        "29"
      ],
      "stem": "（本题 15 分）分析图五所示时序逻辑电路。（设触发器的初态均为 $0$）\n\n1. 写出各触发器的时钟方程、驱动方程、状态方程；\n2. 画出在 $CP$ 作用下的 $Q_1, Q_2, Q_3$ 端输出电压的波形（触发器为边沿触发结构）。\n\n![图真题-23A-JK异步时序](./img/图真题-23A-JK异步时序.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　异步八进制计数器（周期为 $8 T_{CP}$）；8 个 $CP\\downarrow$ 后的状态序列 $(Q_1,Q_2,Q_3)$ 依次为 $000 \\to 110 \\to 011 \\to 101 \\to 001 \\to 111 \\to 010 \\to 100 \\to 000$。\n\n**解析**\n**1. 时钟方程、驱动方程与状态方程**\n三个触发器均为下降沿触发的 JK 触发器（特性方程 $Q^{n+1} = J\\overline{Q^n} + \\overline{K}Q^n$），细读连线可见 $Q_2$ 同时引至 $FF_3$ 的 $1J$ 与 $1K$（$\\overline{Q_2}$ 悬空）：\n- **时钟方程**：\n  $$CP_1 = CP\\ (\\downarrow), \\qquad CP_2 = \\overline{Q_1}\\ (\\downarrow \\text{，即 } Q_1 \\uparrow), \\qquad CP_3 = Q_1\\ (\\downarrow)$$\n- **驱动方程**：\n  $$J_1 = K_1 = 1; \\qquad J_2 = K_2 = 1; \\qquad J_3 = K_3 = Q_2^n$$\n- **状态方程**（当 $J=K$ 时为 T 触发器，$Q^{n+1} = J \\oplus Q^n$）：\n  $$Q_1^{n+1} = \\overline{Q_1^n} \\quad (CP \\downarrow)$$\n  $$Q_2^{n+1} = \\overline{Q_2^n} \\quad (\\overline{Q_1} \\downarrow \\text{，即 } Q_1 \\uparrow)$$\n  $$Q_3^{n+1} = Q_2^n \\oplus Q_3^n \\quad (Q_1 \\downarrow)$$\n\n**2. 逐拍推演与输出波形**\n- $Q_1$ 在每个 $CP\\downarrow$ 翻转（2 分频）；\n- $Q_2$ 仅在 $Q_1$ **上升沿**（即第 1、3、5、7 个 $CP\\downarrow$）翻转（4 分频）；\n- $Q_3$ 仅在 $Q_1$ **下降沿**（即第 2、4、6、8 个 $CP\\downarrow$）更新：此时若 $Q_2^n = 1$ 则翻转，若 $Q_2^n = 0$ 则保持。\n\n| $CP\\downarrow$ 序号 | 0（初态） | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |\n| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |\n| $Q_1$ 跳变 | — | $0\\to 1\\ (\\uparrow)$ | $1\\to 0\\ (\\downarrow)$ | $0\\to 1\\ (\\uparrow)$ | $1\\to 0\\ (\\downarrow)$ | $0\\to 1\\ (\\uparrow)$ | $1\\to 0\\ (\\downarrow)$ | $0\\to 1\\ (\\uparrow)$ | $1\\to 0\\ (\\downarrow)$ |\n| $Q_1$ | 0 | **1** | **0** | **1** | **0** | **1** | **0** | **1** | **0** |\n| $Q_2$（$Q_1\\uparrow$ 翻转） | 0 | **1** | 1 | **0** | 0 | **1** | 1 | **0** | 0 |\n| $Q_3$（$Q_1\\downarrow$ 按 $Q_2^n\\oplus Q_3^n$） | 0 | 0 | **1** | 1 | **1** | 1 | **0** | 0 | **0** |\n\n时序波形示意图（每格为 1 个 $CP$ 周期）：\n\n```text\nCP↓ : 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |\nQ1  : 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 |  (T = 2 T_CP)\nQ2  : 0 | 1 | 1 | 0 | 0 | 1 | 1 | 0 | 0 |  (T = 4 T_CP，相对Q1前沿对齐第1个CP↓)\nQ3  : 0 | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 0 |  (T = 8 T_CP，在第2个CP↓拉高、第6个CP↓拉低)\n```"
    },
    {
      "id": "past-2023s-a-15",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 大题 六",
      "number": "大题 六",
      "type": "综合大题",
      "chapter": "ch7",
      "points": 12,
      "kps": [
        "35"
      ],
      "stem": "（本题 12 分）图六电路是一简易触摸开关电路，当手摸金属片 $T_1$ 时间时，发光二极管亮；经过一定时间 $T_W$，发光二极管熄灭。\n\n1. 试问 555 定时器接成何种电路？\n2. 发光二极管能亮的时间 $T_W$ 是多少？\n3. 根据图六(b)给出的输入电压 $v_i$ 的波形，画出 $v_c$ 及输出电压 $v_o$ 的波形图（设 $v_i$ 的负脉冲足够窄）。\n\n![图真题-23B-555触摸单稳](./img/图真题-23B-555触摸单稳.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**\n1. 单稳态触发器；\n2. $T_W = 1.1RC = 11\\text{s}$；\n3. 工作波形图如下（本题与同期 B 卷大题六完全同题同图）：\n\n![图真题-23B-555波形答](./img/图真题-23B-555波形答.png)\n\n**解析**\n1. 引脚 6、7 并接于定时 $RC$ 节点，引脚 2 为低电平触发输入，引脚 4 接 $V_{DD}$，构成 **555 单稳态触发器**。\n2. 输出高电平（LED 点亮）的暂稳态持续时间为：\n\n$$T_W \\approx 1.1RC = 1.1 \\times (200 \\times 10^3\\,\\Omega) \\times (50 \\times 10^{-6}\\,\\text{F}) = 11\\,\\text{s}$$\n\n3. 画图要点：每次负触发脉冲下降沿触发后，$v_o$ 由 $0$ 跃升至 $V_{DD}$，$v_c$ 由 $0$ 指数充电至 $\\dfrac{2}{3}V_{DD}$（耗时 $T_W = 11\\text{s}$），到达 $\\dfrac{2}{3}V_{DD}$ 瞬间 $v_o$ 跳回 $0$，$v_c$ 通过脚 7 内部放电管迅速放电回 $0$。（注：若严格按题图 $8\\text{s} < 11\\text{s}$ 间隔考量，不可重复触发的 555 对暂稳态内到来的第二个窄负脉冲不应答；原卷标准答案按两次独立触发绘制两个完整脉冲。）"
    },
    {
      "id": "past-2023s-a-16",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 大题 七",
      "number": "大题 七",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "30",
        "18"
      ],
      "stem": "（本题 10 分）图七所示为一个可变进制计数器。其中 74LS138 为 3 线/8 线译码器，74LS153 为四选一数据选择器，74LS161 为同步四位二进制加法计数器。试问当 $MN$ 分别为 $00$、$01$ 时，电路组成几进制的计数器？并分别画出当 $MN$ 为 $00$、$01$ 时 74LS161 输出的完整状态图。\n\n![图真题-23A-161加138加153](./img/图真题-23A-161加138加153.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　$MN = 00$ 时为 **11 进制计数器**；$MN = 01$ 时为 **12 进制计数器**（两者均能自启动）。\n\n**解析**\n**1. 逐片拆解控制关系**\n- **74LS161**：$\\overline{R} = 1$（不清零），$S_1 = S_2 = 1$（允许计数），预置数据 $D_3 D_2 D_1 D_0 = 0000$，同步置数端 $\\overline{LD} = L$。一旦 $L = 0$，将在**下一个 $CP\\uparrow$** 同步置数回 $0000$（注意：使 $L=0$ 的那个状态本身是有效循环的最后一个状态！）。\n- **74LS138**：低有效使能 $\\overline{S_2} = \\overline{S_3} = 0$，高有效使能 $S_1 = Q_3$；地址 $CBA = Q_2 Q_1 Q_0$。因此仅当 $Q_3 = 1$ 时译码器使能，使 $\\overline{Y_k} = 0$ 对应的 4 位状态为 $Q_3 Q_2 Q_1 Q_0 = (8 + k)_{10}$。\n- **74LS153**：$\\overline{S} = 0$ 使能有效，地址 $A_1 A_0 = MN$。核对原图连线：\n  $$D_0 = \\overline{Y_2}, \\quad D_1 = \\overline{Y_3}, \\quad D_2 = \\overline{Y_4}, \\quad D_3 = \\overline{Y_6}$$\n\n**2. $MN = 00$ 情形（11 进制）**\n选通 $L = D_0 = \\overline{Y_2}$，当且仅当 $Q_3 Q_2 Q_1 Q_0 = 1010$（十进制 10）时 $\\overline{LD} = 0$，下一拍置为 $0000$。有效状态为 $0000 \\sim 1010$，共 **11 个状态**；无效态 $1011 \\to 1100 \\to 1101 \\to 1110 \\to 1111 \\to 0000$ 经自然溢出回到 $0000$，能自启动。\n\n```mermaid\nflowchart LR\n  S0[\"0000\"] --> S1[\"0001\"] --> S2[\"0010\"] --> S3[\"0011\"] --> S4[\"0100\"] --> S5[\"0101\"] --> S6[\"0110\"] --> S7[\"0111\"] --> S8[\"1000\"] --> S9[\"1001\"] --> S10[\"1010\"] --> S0\n  S11[\"1011\"] --> S12[\"1100\"] --> S13[\"1101\"] --> S14[\"1110\"] --> S15[\"1111\"] --> S0\n```\n\n**3. $MN = 01$ 情形（12 进制）**\n选通 $L = D_1 = \\overline{Y_3}$，当且仅当 $Q_3 Q_2 Q_1 Q_0 = 1011$（十进制 11）时 $\\overline{LD} = 0$，下一拍置为 $0000$。有效状态为 $0000 \\sim 1011$，共 **12 个状态**；无效态 $1100 \\to 1101 \\to 1110 \\to 1111 \\to 0000$ 自然回到 $0000$，能自启动。\n\n```mermaid\nflowchart LR\n  T0[\"0000\"] --> T1[\"0001\"] --> T2[\"0010\"] --> T3[\"0011\"] --> T4[\"0100\"] --> T5[\"0101\"] --> T6[\"0110\"] --> T7[\"0111\"] --> T8[\"1000\"] --> T9[\"1001\"] --> T10[\"1010\"] --> T11[\"1011\"] --> T0\n  T12[\"1100\"] --> T13[\"1101\"] --> T14[\"1110\"] --> T15[\"1111\"] --> T0\n```\n\n（延伸：$MN=10$ 选 $\\overline{Y_4}$ 为 13 进制，$MN=11$ 选 $\\overline{Y_6}$ 为 15 进制。）"
    },
    {
      "id": "past-2023s-a-17",
      "paper": "2023s-a",
      "sourceGroup": "past",
      "source": "2022-2023 第二学期 A 卷 · 大题 八",
      "number": "大题 八",
      "type": "综合大题",
      "chapter": "ch5",
      "points": 10,
      "kps": [
        "27"
      ],
      "stem": "（本题 10 分）试用图八(a)所示 $8 \\times 3$ 位 PROM 存储 3 变量 $A$、$B$、$C$ 的逻辑运算：与非 $F_3 = \\overline{ABC}$、或非 $F_2 = \\overline{A+B+C}$ 和异或 $F_1 = A \\oplus B \\oplus C$。（图中“$\\bullet$”表示固定连接，“$\\times$”表示可编程连接）\n\n1. 写出 3 种运算的标准与或式；\n2. 列出真值表；\n3. 在图八(b)中画出 PROM 的存储阵列图形。\n\n![图真题-23A-PROM阵列](./img/图真题-23A-PROM阵列.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**\n1. $F_3 = \\sum m(0,1,2,3,4,5,6)$，$F_2 = m_0$，$F_1 = \\sum m(1,2,4,7)$；\n2. 完整 8 行真值表见下；\n3. 存储阵列编程图见下。\n\n**解析**\n**1. 标准与或式（最小项之和）**\n- 与非 $F_3 = \\overline{ABC}$：仅 $ABC = 111$（$m_7$）时为 0，其余 7 项均为 1：\n  $$F_3 = m_0 + m_1 + m_2 + m_3 + m_4 + m_5 + m_6$$\n- 或非 $F_2 = \\overline{A+B+C}$：仅 $ABC = 000$（$m_0$）时为 1：\n  $$F_2 = m_0$$\n- 异或 $F_1 = A \\oplus B \\oplus C$：输入中含奇数个 1 时输出为 1：\n  $$F_1 = m_1 + m_2 + m_4 + m_7$$\n\n**2. 完整真值表**（已补齐原卷答案被裁切的 `110` 和 `111` 两行）\n\n| 最小项 | $A$ | $B$ | $C$ | $F_3 = \\overline{ABC}$ | $F_2 = \\overline{A+B+C}$ | $F_1 = A\\oplus B\\oplus C$ |\n| :-: | :-: | :-: | :-: | :-: | :-: | :-: |\n| $m_0$ | 0 | 0 | 0 | 1 | 1 | 0 |\n| $m_1$ | 0 | 0 | 1 | 1 | 0 | 1 |\n| $m_2$ | 0 | 1 | 0 | 1 | 0 | 1 |\n| $m_3$ | 0 | 1 | 1 | 1 | 0 | 0 |\n| $m_4$ | 1 | 0 | 0 | 1 | 0 | 1 |\n| $m_5$ | 1 | 0 | 1 | 1 | 0 | 0 |\n| $m_6$ | 1 | 1 | 0 | **1** | **0** | **0** |\n| $m_7$ | 1 | 1 | 1 | **0** | **0** | **1** |\n\n**3. PROM 或阵列编程图**\nPROM 左侧与阵列固定译出 $m_0 \\sim m_7$，只需在右侧可编程或阵列对应输出列标出“$\\times$”：\n- $F_3$ 列接 $m_0, m_1, m_2, m_3, m_4, m_5, m_6$；\n- $F_2$ 列仅接 $m_0$；\n- $F_1$ 列接 $m_1, m_2, m_4, m_7$。\n\n![图真题-23A-PROM阵列答](./img/图真题-23A-PROM阵列答.png)"
    },
    {
      "id": "past-2022f-01",
      "paper": "2022f",
      "sourceGroup": "past",
      "source": "2022-2023 第一学期卷 · 单选 01",
      "number": "单选 01",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "01"
      ],
      "stem": "将十进制数 $(22.875)_{10}$ 转换成二进制数是（　）",
      "options": [
        "$(1011.0111)_2$",
        "$(10101.111)_2$",
        "$(10110.111)_2$",
        "$(10110.011)_2$"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　整数部分除 2 取余：$(22)_{10} = 16 + 4 + 2 = (10110)_2$；小数部分乘 2 取整：$(0.875)_{10} = \\frac{7}{8} = \\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} = (0.111)_2$。合并得 $(22.875)_{10} = (10110.111)_2$，选 C。"
    },
    {
      "id": "past-2022f-02",
      "paper": "2022f",
      "sourceGroup": "past",
      "source": "2022-2023 第一学期卷 · 单选 02",
      "number": "单选 02",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "05"
      ],
      "stem": "下列关于“或非逻辑运算规则”的描述中，正确的是（　）",
      "options": [
        "只要有一个输入为 0，则输出为 0",
        "只要有一个输入为 0，则输出为 1",
        "只要有一个输入为 1，则输出为 1",
        "只要有一个输入为 1，则输出为 0"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　或非门逻辑式为 $Y = \\overline{A + B}$，运算规律是“有 1 出 0，全 0 出 1”：只要任意一个输入端为 1，或运算结果必为 1，取反后输出必为 0，选 D。"
    },
    {
      "id": "past-2022f-03",
      "paper": "2022f",
      "sourceGroup": "past",
      "source": "2022-2023 第一学期卷 · 单选 03",
      "number": "单选 03",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "06"
      ],
      "stem": "设 $F = \\overline{AC} + \\overline{B + \\overline{\\overline{C}D}}$，则直接用反演规则写出的 $F$ 的反函数 $\\overline{F} =$（　）",
      "options": [
        "$\\overline{\\overline{A} + \\overline{C}} \\cdot \\overline{\\overline{B} \\cdot \\overline{C + \\overline{D}}}$",
        "$(\\overline{A} + \\overline{C}) \\cdot \\overline{B}\\overline{C + \\overline{D}}$",
        "$\\overline{\\overline{A} + \\overline{C}} \\cdot \\overline{\\overline{B} \\cdot (C + \\overline{D})}$",
        "$\\overline{A + C} \\cdot \\overline{B \\cdot \\overline{\\overline{C} + D}}$"
      ],
      "correct": 0,
      "solution": "**参考答案**　A\n\n**解析**　反演规则要求：将所有“$\\cdot$”与“$+$”互换、“$0$”与“$1$”互换、原变量与反变量互换，同时**保持原运算顺序且不属于单个变量的长非号位置保持不变**。逐层替换：\n- $\\overline{AC} \\to \\overline{\\overline{A} + \\overline{C}}$；\n- 外层“$+$”$\\to$“$\\cdot$”；\n- $\\overline{B + \\overline{\\overline{C}D}} \\to \\overline{\\overline{B} \\cdot \\overline{C + \\overline{D}}}$。\n\n合并得 $\\overline{F} = \\overline{\\overline{A} + \\overline{C}} \\cdot \\overline{\\overline{B} \\cdot \\overline{C + \\overline{D}}}$，选 A（B、C 漏留长非号，D 未将变量取反）。"
    },
    {
      "id": "past-2022f-04",
      "paper": "2022f",
      "sourceGroup": "past",
      "source": "2022-2023 第一学期卷 · 单选 04",
      "number": "单选 04",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "09"
      ],
      "stem": "下表所示卡诺图对应的逻辑函数是（　）\n\n| $AB \\backslash CD$ | 00 | 01 | 11 | 10 |\n| :---: | :---: | :---: | :---: | :---: |\n| 00 | 1 | 1 | 1 | 1 |\n| 01 | 0 | 1 | 0 | 0 |\n| 11 | 0 | 1 | 1 | 1 |\n| 10 | 0 | 0 | 1 | 1 |",
      "options": [
        "$F = AB + \\overline{A}\\overline{C} + \\overline{B}C\\overline{D}$",
        "$F = AB + \\overline{A}\\overline{C} + B\\overline{C}D$",
        "$F = \\overline{A}\\overline{B} + AC + B\\overline{C}D$",
        "$F = \\overline{A}\\overline{B} + AC + \\overline{B}C\\overline{D}$"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　按卡诺图画最大圈覆盖全部 1 格：\n1. 第 1 行 $AB = 00$ 的 4 个 1 格合并为 $\\overline{A}\\overline{B}$；\n2. 右下角 $2\\times 2$ 方格（$AB \\in \\{11, 10\\}$ 且 $CD \\in \\{11, 10\\}$）合并为 $AC$；\n3. 剩余 $m_5(0101)$ 与下方相邻的 $m_{13}(1101)$ 合并为 $B\\overline{C}D$。\n\n故最简与-或式为 $F = \\overline{A}\\overline{B} + AC + B\\overline{C}D$，选 C。"
    },
    {
      "id": "past-2022f-05",
      "paper": "2022f",
      "sourceGroup": "past",
      "source": "2022-2023 第一学期卷 · 单选 05",
      "number": "单选 05",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "16",
        "28"
      ],
      "stem": "下列电路中，不属于组合逻辑电路的是（　）",
      "options": [
        "4 位优先编码器",
        "数据选择器",
        "加法计数器",
        "1 位二进制全加器"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　组合逻辑电路任意时刻的输出仅取决于当前时刻的输入，不含记忆元件；编码器、数据选择器、全加器均为组合逻辑电路。加法计数器由触发器构成，输出与电路原有状态有关，属于时序逻辑电路，选 C。"
    },
    {
      "id": "past-2022f-06",
      "paper": "2022f",
      "sourceGroup": "past",
      "source": "2022-2023 第一学期卷 · 单选 06",
      "number": "单选 06",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "30"
      ],
      "stem": "一个 $1.5\\text{MHz}$ 的时钟信号加到一个 8 位二进制计数器上，下列哪个选项能正确表示其计数模值、最大计数值、以及电路的输出频率？（　）",
      "options": [
        "128; 127; 23,437.5Hz",
        "512; 511; 2,929.69Hz",
        "256; 255; 5,859.38Hz",
        "256; 255; 11,718.75Hz"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　8 位二进制计数器共有 $2^8 = 256$ 个有效状态（模值 $M = 256$），状态范围为 $0 \\sim 255$（最大计数值 $2^8 - 1 = 255$），最高位输出频率经 256 分频后为：\n$$f_o = \\frac{1.5 \\times 10^6\\text{Hz}}{256} = 5859.375\\text{Hz} \\approx 5859.38\\text{Hz}$$\n选 C。"
    },
    {
      "id": "past-2022f-07",
      "paper": "2022f",
      "sourceGroup": "past",
      "source": "2022-2023 第一学期卷 · 填空 07",
      "number": "填空 07",
      "type": "填空题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "06",
        "07"
      ],
      "stem": "已知一个四变量的逻辑函数的标准最大项表示为 $F(a,b,c,d)=\\prod M(1,2,3,5,7,8,9,12,13)$，那么用最小项标准表示的 $F$ 的对偶函数 $F^*=$ ________，以及反函数 $\\overline{F}=$ ________。",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　$F^* = \\sum m(2,3,6,7,8,10,12,13,14)$；$\\overline{F} = \\sum m(1,2,3,5,7,8,9,12,13)$\n\n**解析**　\n1. **求反函数 $\\overline{F}$**：由最小项与最大项的互补关系（$M_i = \\overline{m_i}$），对 $F = \\prod M(1,2,3,5,7,8,9,12,13)$ 两边取反，直接得：\n   $$\\overline{F} = \\sum m(1,2,3,5,7,8,9,12,13)$$\n2. **求对偶函数 $F^*$**：对偶函数与反函数之间满足恒等式 $F^*(a,b,c,d) = \\overline{F(\\overline{a},\\overline{b},\\overline{c},\\overline{d})}$。对四变量而言，自变量全部取反相当于把每个最小项编号 $i$ 映射为补码编号 $2^4 - 1 - i = 15 - i$。因此只需将 $\\overline{F}$ 的全部最小项编号逐一做 $15 - i$ 变换：\n   - $15 - 13 = 2$，$15 - 12 = 3$，$15 - 9 = 6$，$15 - 8 = 7$，$15 - 7 = 8$，\n   - $15 - 5 = 10$，$15 - 3 = 12$，$15 - 2 = 13$，$15 - 1 = 14$。\n\n   按升序整理即得 $F^* = \\sum m(2,3,6,7,8,10,12,13,14)$。\n\n**原解勘误**：原参考答案错将 $F^*$ 写成与 $\\overline{F}$ 几乎相同的 $\\sum m(1,2,3,5,7,8,9,12,12)$（既漏做变量取反映射，末项还印成重复的 `12,12`），正确答案应为 $F^* = \\sum m(2,3,6,7,8,10,12,13,14)$。"
    },
    {
      "id": "past-2022f-08",
      "paper": "2022f",
      "sourceGroup": "past",
      "source": "2022-2023 第一学期卷 · 大题 八",
      "number": "大题 八",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "18",
        "16"
      ],
      "stem": "根据电路图回答问题。其中 4-16 译码器 74154 参考真值表如下（注：原试卷所印电路图呈左右镜像排版，实际接法为地址输入 $D=S, C=X, B=Y, A=CI$，使能端 $G1N=G2N=0$，两片 8 输入与非门分别输出 $Z$ 与 $CO$）。\n\n![图真题-23上-74154译码](./img/图真题-23上-74154译码.png)\n\n| `G1N` | `G2N` | `D C B A` | `O0N O1N ... O15N` |\n| :---: | :---: | :---: | :---: |\n| 1 | $\\times$ | $\\times\\ \\times\\ \\times\\ \\times$ | 1 1 ... 1 |\n| $\\times$ | 1 | $\\times\\ \\times\\ \\times\\ \\times$ | 1 1 ... 1 |\n| 0 | 0 | 0 0 0 0 | 0 1 ... 1 |\n| 0 | 0 | 0 0 0 1 | 1 0 ... 1 |\n| $\\vdots$ | $\\vdots$ | $\\vdots$ | $\\vdots$ |\n| 0 | 0 | 1 1 1 1 | 1 1 ... 0 |\n\n(1) 列出电路的输入输出真值表并写出各个输出端口 $CO$，$Z$ 的逻辑表达式；\n\n(2) 分析 $S$ 输入端为 0 和为 1 两种情况下，$X$，$Y$，$CI$ 与 $CO$，$Z$ 构成的逻辑功能。",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n(1) $Z = X \\oplus Y \\oplus CI = \\overline{X}\\overline{Y}CI + \\overline{X}Y\\overline{CI} + X\\overline{Y}\\overline{CI} + XYCI$；$CO = Y\\cdot CI + \\overline{S}X\\cdot CI + \\overline{S}XY + S\\overline{X}\\cdot CI + S\\overline{X}Y$。  \n(2) $S=0$ 时为 **1 位二进制全加器**；$S=1$ 时为 **1 位二进制全减器**（$X$ 为被减数，$Y$ 为减数，$CI$ 为低位借位，$Z$ 为差，$CO$ 为向高位借位）。\n\n**解析**　\n### (1) 最小项读图、真值表与最简表达式\n使能端 $G1N = G2N = 0$，74154 正常工作，输出低有效最小项 $O_i N = \\overline{m_i(S, X, Y, CI)}$。接入 8 输入与非门后，由摩根定律直接得最小项之和：\n- $Z = \\overline{O_1 N \\cdot O_2 N \\cdot O_4 N \\cdot O_7 N \\cdot O_9 N \\cdot O_{10} N \\cdot O_{12} N \\cdot O_{15} N} = \\sum m(1,2,4,7,9,10,12,15)$\n- $CO = \\overline{O_3 N \\cdot O_5 N \\cdot O_6 N \\cdot O_7 N \\cdot O_9 N \\cdot O_{10} N \\cdot O_{11} N \\cdot O_{15} N} = \\sum m(3,5,6,7,9,10,11,15)$\n\n完整输入输出真值表：\n\n| $S$ | $X$ | $Y$ | $CI$ | 对应最小项 | $CO$ | $Z$ |\n| :-: | :-: | :-: | :-: | :-: | :-: | :-: |\n| 0 | 0 | 0 | 0 | $m_0$ | 0 | 0 |\n| 0 | 0 | 0 | 1 | $m_1$ | 0 | 1 |\n| 0 | 0 | 1 | 0 | $m_2$ | 0 | 1 |\n| 0 | 0 | 1 | 1 | $m_3$ | 1 | 0 |\n| 0 | 1 | 0 | 0 | $m_4$ | 0 | 1 |\n| 0 | 1 | 0 | 1 | $m_5$ | 1 | 0 |\n| 0 | 1 | 1 | 0 | $m_6$ | 1 | 0 |\n| 0 | 1 | 1 | 1 | $m_7$ | 1 | 1 |\n| 1 | 0 | 0 | 0 | $m_8$ | 0 | 0 |\n| 1 | 0 | 0 | 1 | $m_9$ | 1 | 1 |\n| 1 | 0 | 1 | 0 | $m_{10}$ | 1 | 1 |\n| 1 | 0 | 1 | 1 | $m_{11}$ | 1 | 0 |\n| 1 | 1 | 0 | 0 | $m_{12}$ | 0 | 1 |\n| 1 | 1 | 0 | 1 | $m_{13}$ | 0 | 0 |\n| 1 | 1 | 1 | 0 | $m_{14}$ | 0 | 0 |\n| 1 | 1 | 1 | 1 | $m_{15}$ | 1 | 1 |\n\n化简表达式：\n- 观察 $Z$ 在 $S=0$（$m_1,m_2,m_4,m_7$）与 $S=1$（$m_9,m_{10},m_{12},m_{15}$）时关于 $(X,Y,CI)$ 完全相同，与 $S$ 无关：\n  $$Z = \\overline{X}\\overline{Y}CI + \\overline{X}Y\\overline{CI} + X\\overline{Y}\\overline{CI} + XYCI = X \\oplus Y \\oplus CI$$\n- 对 $CO$ 分 $S=0$ 与 $S=1$ 分别化简并合并公共项 $Y\\cdot CI$：\n  $$CO = Y\\cdot CI + \\overline{S}X\\cdot CI + \\overline{S}XY + S\\overline{X}\\cdot CI + S\\overline{X}Y$$\n\n### (2) 逻辑功能分析\n- **当 $S = 0$ 时**：$Z = X \\oplus Y \\oplus CI$，$CO = XY + X\\cdot CI + Y\\cdot CI$。电路构成 **1 位二进制全加器**，其中 $X$ 为被加数，$Y$ 为加数，$CI$ 为来自低位的进位，$Z$ 为本位和，$CO$ 为向高位的进位。\n- **当 $S = 1$ 时**：$Z = X \\oplus Y \\oplus CI$，$CO = \\overline{X}Y + \\overline{X}\\cdot CI + Y\\cdot CI$。电路构成 **1 位二进制全减器**，其中 $X$ 为被减数，$Y$ 为减数，$CI$ 为来自低位的借位，$Z$ 为本位差，$CO$ 为向高位的借位。\n- 综上，该电路是以 $S$ 为加/减控制端的可控**全加/全减运算器**。"
    },
    {
      "id": "past-2022f-09",
      "paper": "2022f",
      "sourceGroup": "past",
      "source": "2022-2023 第一学期卷 · 大题 九",
      "number": "大题 九",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "28",
        "32"
      ],
      "stem": "如图所示电路，其中触发器为 T 触发器，$CP$ 为时钟输入端，试回答下列问题。\n\n![图真题-23上-四T同步时序](./img/图真题-23上-四T同步时序.png)\n\n(1) 给出 $Q_3Q_2Q_1Q_0$ 为输出变量的状态转移图。\n\n(2) 以 $0001$ 为初始状态，试分析电路逻辑功能，电路是否具有自启动功能？",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n(1) 存在两个互相独立的 8 状态闭环：  \n主循环：`0000 → 0001 → 0011 → 0111 → 1111 → 1110 → 1100 → 1000 → 0000`；  \n副循环：`0010 → 0101 → 1011 → 0110 → 1101 → 1010 → 0100 → 1001 → 0010`。  \n(2) 以 `0001` 为初态时，电路是 **4 位扭环形（约翰逊）同步八进制计数器**；由于存在 8 态独立副循环，电路**不能自启动**。\n\n**解析**　\n### (1) 方程推导与完整状态转移图\n4 个上升沿触发 T 触发器共用外部时钟 $CP$，为同步时序电路。由图写出驱动方程：\n$$T_0 = Q_0 \\oplus \\overline{Q_3}, \\quad T_1 = Q_1 \\oplus Q_0, \\quad T_2 = Q_2 \\oplus Q_1, \\quad T_3 = Q_3 \\oplus Q_2$$\n代入 T 触发器特性方程 $Q^{n+1} = T \\oplus Q^n$，利用 $A \\oplus (A \\oplus B) = B$ 化简得状态方程：\n$$\\begin{cases} Q_0^{n+1} = (Q_0^n \\oplus \\overline{Q_3^n}) \\oplus Q_0^n = \\overline{Q_3^n} \\\\ Q_1^{n+1} = (Q_1^n \\oplus Q_0^n) \\oplus Q_1^n = Q_0^n \\\\ Q_2^{n+1} = (Q_2^n \\oplus Q_1^n) \\oplus Q_2^n = Q_1^n \\\\ Q_3^{n+1} = (Q_3^n \\oplus Q_2^n) \\oplus Q_3^n = Q_2^n \\end{cases}$$\n可见每个时钟上升沿将 4 位状态整体左移 1 位，最低位 $Q_0$ 补入 $\\overline{Q_3}$（标准 4 位扭环形移位寄存器结构）。列出全部 16 个状态的转移：\n\n| 现态 $Q_3Q_2Q_1Q_0$ | 次态 $Q_3^*Q_2^*Q_1^*Q_0^*$ | 所属循环 | 现态 $Q_3Q_2Q_1Q_0$ | 次态 $Q_3^*Q_2^*Q_1^*Q_0^*$ | 所属循环 |\n| :-: | :-: | :-: | :-: | :-: | :-: |\n| `0000` | `0001` | 主循环 | `0010` | `0101` | 副循环 |\n| `0001` | `0011` | 主循环 | `0101` | `1011` | 副循环 |\n| `0011` | `0111` | 主循环 | `1011` | `0110` | 副循环 |\n| `0111` | `1111` | 主循环 | `0110` | `1101` | 副循环 |\n| `1111` | `1110` | 主循环 | `1101` | `1010` | 副循环 |\n| `1110` | `1100` | 主循环 | `1010` | `0100` | 副循环 |\n| `1100` | `1000` | 主循环 | `0100` | `1001` | 副循环 |\n| `1000` | `0000` | 主循环 | `1001` | `0010` | 副循环 |\n\n状态转移图：\n```mermaid\nflowchart LR\n    subgraph 主循环[\"主循环（含初态0001，模8）\"]\n        S0000[\"0000\"] --> S0001[\"0001\"] --> S0011[\"0011\"] --> S0111[\"0111\"] --> S1111[\"1111\"] --> S1110[\"1110\"] --> S1100[\"1100\"] --> S1000[\"1000\"] --> S0000\n    end\n    subgraph 副循环[\"独立副循环（无效态，8态）\"]\n        S0010[\"0010\"] --> S0101[\"0101\"] --> S1011[\"1011\"] --> S0110[\"0110\"] --> S1101[\"1101\"] --> S1010[\"1010\"] --> S0100[\"0100\"] --> S1001[\"1001\"] --> S0010\n    end\n```\n\n### (2) 逻辑功能与自启动判别\n- 以 `0001` 为初态时，状态依次按 `0001 → 0011 → 0111 → 1111 → 1110 → 1100 → 1000 → 0000 → 0001` 循环，共 8 个有效状态，故该电路为 **4 位扭环形同步八进制（模 8）计数器**（每 8 个 $CP$ 周期循环一次，各输出端输出 8 分频对称方波）。\n- 由于其余 8 个无效状态自身构成封闭副循环，电路一旦误入副循环就永远无法返回主循环，因此**不具有自启动功能**。\n\n**原解勘误**：原参考答案错将状态转移图画成 `0000 → 0001 → ... → 1111 → 0000` 的 16 状态二进制计数器并误判为“能自启动”，完全违背电路状态方程，请以本订正为准。"
    },
    {
      "id": "past-2022f-10",
      "paper": "2022f",
      "sourceGroup": "past",
      "source": "2022-2023 第一学期卷 · 大题 十",
      "number": "大题 十",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "31",
        "30"
      ],
      "stem": "根据图所示电路，计数器 74191（$Q_0$ 为 74191 计数低位，$Q_3$ 为计数高位）逻辑功能见表，回答下列问题。\n\n![图真题-23上-双74191模51](./img/图真题-23上-双74191模51.png)\n\n| $\\overline{LD}$ | $\\overline{CE}$ | $\\overline{U}/D$ | `clk` | $P_0\\ P_1\\ P_2\\ P_3$ | $Q_0\\ Q_1\\ Q_2\\ Q_3$ |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| 0 | $\\times$ | $\\times$ | $\\times$ | $d_0\\ d_1\\ d_2\\ d_3$ | $d_0\\ d_1\\ d_2\\ d_3$ |\n| 1 | 0 | 0 | $\\uparrow$ | $\\times\\ \\times\\ \\times\\ \\times$ | 加法计数 |\n| 1 | 0 | 1 | $\\uparrow$ | $\\times\\ \\times\\ \\times\\ \\times$ | 减法计数 |\n| 1 | 1 | $\\times$ | $\\times$ | $\\times\\ \\times\\ \\times\\ \\times$ | 保 持 |\n\n(1) 74191 的 $\\text{LD}'$ 端口是什么功能？是同步还是异步功能端口？\n\n(2) 计数电路输出（$A_3A_2A_1A_0$ 与 $B_3B_2B_1B_0$）为何值时，逻辑门 3 输出低电平？\n\n(3) 试分析电路的逻辑功能（视 $A$ 为低位，$B$ 为高位）。",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n(1) 低电平有效的**异步并行置数端**。  \n(2) 逻辑门 3 输出低电平的一般条件为 $A_3A_1=11$ 或 $B_2B_0A_0=111$；从 `0000 0000` 正常计数过程中，具体在 **$B_3B_2B_1B_0 < 0101$ 且 $A_3A_2A_1A_0 = 1010$** 以及 **$B_3B_2B_1B_0 = 0101$ 且 $A_3A_2A_1A_0 = 0001$** 时，逻辑门 3 输出低电平。  \n(3) **模 51（五十一进制）BCD 码加法计数器**（有效状态 `00 ~ 50`，$A_3A_2A_1A_0$ 为个位，$B_3B_2B_1B_0$ 为十位）。\n\n**解析**　\n### (1) $\\text{LD}'$（$\\overline{LD}$）功能判别\n查 74191 功能表第 1 行：只要 $\\overline{LD}=0$，无论 $\\overline{CE}$、$\\overline{U}/D$ 和 `clk` 取何值，输出立即等于预置数 $d_0d_1d_2d_3$。故 $\\overline{LD}$ 是低电平有效的**异步并行置数端**（本电路中两片预置端 $P_3P_2P_1P_0$ 均接地，因此置数即实现异步清零）。\n\n### (2) 逻辑门 3 输出低电平的条件\n写出三个外接门的逻辑式：\n- 逻辑门 1（3 输入与非门）：$Y_1 = \\overline{B_2 B_0 A_0}$；\n- 逻辑门 2（2 输入与非门）：$Y_2 = \\overline{A_3 A_1}$；\n- 逻辑门 3（2 输入与门）：$Y_3 = Y_1 \\cdot Y_2$。\n\n$Y_3 = 0$ 当且仅当 $Y_1 = 0$ 或 $Y_2 = 0$：\n1. 当低位片 II 从 `0000` 向上计数首次到达 **`1010`**（十进制 10，此时 $B_3B_2B_1B_0 < 0101$）时，$A_3=A_1=1 \\implies Y_2=0 \\implies Y_3=0$；\n2. 当高位片 I 计到 `0101`（十进制 5）、低位片 II 计到 **`0001`**（十进制 1，合称 51）时，$B_2=B_0=A_0=1 \\implies Y_1=0 \\implies Y_3=0$。\n\n### (3) 整体逻辑功能分析\n两片 74191 的 $\\overline{CE}=0,\\; \\overline{U}/D=0,\\; P_3P_2P_1P_0=0000$，均处于加法计数、异步清零配置：\n- **低位片 II（个位 $A_3A_2A_1A_0$）**：在外部 `clk` 驱动下从 `0000` 计至 `1001`（9）；第 10 个脉冲使其瞬间进入过渡态 `1010`，触发 $Y_2 = 0 \\implies Y_3 = 0$，将片 II 立即异步置零回 `0000`。与此同时，$Y_2$ 随之由 `0` 跳变回 `1`，产生一个上升沿送至高位片 I 的 `clk` 端，驱动高位加 1。因此片 II 构成异步清零**十进制（8421 BCD 码）加法计数器**。\n- **整体反馈清零**：计数依次经过 `00, 01, ..., 09, 10, ..., 49, 50`（共 51 个稳定状态）。当计至 `50`（`0101 0000`）后的下一个外部 `clk` 上升沿到来时，电路短暂进入过渡态 `51`（`0101 0001`），触发 $Y_1 = 0$，同时令片 I 的 $\\overline{LD}=0$ 且 $Y_3=0$（片 II 的 $\\overline{LD}=0$），两片同步立即异步清零回 `0000 0000`。\n- 综上，电路构成 **模 51（五十一进制）BCD 码加法计数器**，计数范围 `00 ~ 50`。\n\n**原解勘误**：原参考答案第 (3) 问开头误将低位清零过渡态印作 `1011`，结合 $Y_2 = \\overline{A_3 A_1}$ 与第 (2) 问可知实为 **`1010`**（笔误订正）。"
    },
    {
      "id": "past-2021s-01",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 单选 01",
      "number": "单选 01",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "01"
      ],
      "stem": "将十进制数 $(375)_{10}$ 与哪个数相等（　）",
      "options": [
        "$(11101101)_2$",
        "$(567)_8$",
        "$(11101110)_{BCD}$",
        "$(1F5)_{16}$"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　十进制转八进制（除 8 取余）：\n- $375 \\div 8 = 46 \\cdots 7$；\n- $46 \\div 8 = 5 \\cdots 6$；\n- $5 \\div 8 = 0 \\cdots 5$。\n\n从下向上读余数得 $(375)_{10} = (567)_8$，选 B。核验其余选项：$(375)_{10} = (101110111)_2 = (177)_{16} = (0011\\ 0111\\ 0101)_{8421BCD}$，均与 A、C、D 不符。"
    },
    {
      "id": "past-2021s-02",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 单选 02",
      "number": "单选 02",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "04"
      ],
      "stem": "若在编码器中有 100 个编码对象，则要求输出二进制代码最小位数为（　）位。",
      "options": [
        "5",
        "7",
        "10",
        "50"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　$n$ 位二进制码最多可表示 $2^n$ 个不同状态，需满足 $2^n \\ge 100$。因为 $2^6 = 64 < 100 \\le 128 = 2^7$，故最少需要 7 位二进制码，选 B。"
    },
    {
      "id": "past-2021s-03",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 单选 03",
      "number": "单选 03",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "39"
      ],
      "stem": "有一 A/D 转换器，其输入和输出有理想的线性关系。当分别输入 $0\\text{V}$ 与 $5\\text{V}$ 电压时，输出数字量为 $\\text{00H}$ 和 $\\text{FFH}$，可求得当输入为 $2\\text{V}$ 电压时输出的数字量为（　）",
      "options": [
        "$\\text{80H}$",
        "$\\text{67H}$",
        "$\\text{66H}$",
        "$\\text{5FH}$"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　$\\text{FFH} = (255)_{10}$。按线性比例换算：\n$$D = \\frac{2\\text{V}}{5\\text{V}} \\times 255 = 102 = 6 \\times 16 + 6 = \\text{66H}$$\n选 C。"
    },
    {
      "id": "past-2021s-04",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 单选 04",
      "number": "单选 04",
      "type": "填空题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "12"
      ],
      "stem": "下列（　）电路可以实现 $F = \\overline{A}$ 的功能，已知开门电阻为 $R_{\\text{on}} = 2.93\\text{k}\\Omega$，关门电阻 $R_{\\text{off}} = 0.93\\text{k}\\Omega$。\n\n![图真题-21-门悬空下拉](./img/图真题-21-门悬空下拉.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　D\n\n**解析**　逐项判别 TTL 与 CMOS 多余输入端电平：\n- **A（CMOS 与非门下端悬空）**：CMOS 输入阻抗极高，输入端严禁悬空（电平不定且易损坏），错；\n- **B（TTL 或非门下端悬空）**：TTL 悬空等效逻辑 `1`，输出 $F = \\overline{A + 1} = 0$，恒为 0，错；\n- **C（CMOS 与非门下端经 $1\\text{M}\\Omega$ 接地）**：CMOS 输入电流几乎为零，经大电阻接地仍等效逻辑 `0`，输出 $F = \\overline{A \\cdot 0} = 1$，恒为 1，错；\n- **D（TTL 异或门下端经 $1\\text{M}\\Omega$ 接地）**：下拉电阻 $R = 1\\text{M}\\Omega \\gg R_{\\text{on}} = 2.93\\text{k}\\Omega$，对 TTL 门等效接高电平逻辑 `1`，输出 $F = A \\oplus 1 = \\overline{A}$，正确。\n\n选 D。"
    },
    {
      "id": "past-2021s-05",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 单选 05",
      "number": "单选 05",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "13"
      ],
      "stem": "OC 门在使用时须在（　）之间接一电阻。",
      "options": [
        "输出与地",
        "输出与电源",
        "输出与输入",
        "输入与地"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　集电极开路门（OC 门）输出级缺少内部上拉管，必须在**输出端与正电源之间**外接上拉电阻 $R_L$，才能正常输出高电平并实现“线与”功能，选 B。"
    },
    {
      "id": "past-2021s-06",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 单选 06",
      "number": "单选 06",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "38"
      ],
      "stem": "一个 4 位 R-2R 倒 T 型电阻网络 D/A 转换器中，当输入数字量为 $1101$ 时，对应的输出模拟电压为 $0.26\\text{V}$，计算当数字量为 $1001$ 时输出电压为（　）",
      "options": [
        "$0.6\\text{V}$",
        "$1.2\\text{V}$",
        "$1.8\\text{V}$",
        "$5\\text{V}$"
      ],
      "correct": 2,
      "solution": "**参考答案**　C（原卷题干印误订正：`0.26V` 实为 `2.6V`）\n\n**解析**　倒 T 型 DAC 输出模拟电压与输入数字量成正比：$v_o = K \\cdot D$。已知 $(1101)_2 = 13$，$(1001)_2 = 9$。\n- 若照原卷字面 `0.26V` 计算，得 $v_o = 0.26 \\times \\frac{9}{13} = 0.18\\text{V}$，四个选项均无此值；\n- 显然原卷将 **`2.6V`** 误印为 `0.26V`（单步分辨率 $\\Delta = \\frac{2.6}{13} = 0.2\\text{V}$），按 `2.6V` 计算得：\n  $$v_o = 2.6 \\times \\frac{9}{13} = 1.8\\text{V}$$\n\n选 C。"
    },
    {
      "id": "past-2021s-07",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 单选 07",
      "number": "单选 07",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "29"
      ],
      "stem": "异步 3 位二进制减法计数器能实现（　）分频。",
      "options": [
        "12",
        "32",
        "8",
        "16"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　3 位二进制计数器（无论加法还是减法、同步还是异步）共有 $2^3 = 8$ 个状态，模值 $M = 8$，最高位输出频率为输入时钟频率的 $\\frac{1}{8}$，实现 **8 分频**，选 C。"
    },
    {
      "id": "past-2021s-08",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 单选 08",
      "number": "单选 08",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "19"
      ],
      "stem": "三十二路数据选择器的地址输入（即选择控制）端有（　）个。",
      "options": [
        "5",
        "6",
        "7",
        "8"
      ],
      "correct": 0,
      "solution": "**参考答案**　A\n\n**解析**　$2^n$ 选 1 数据选择器需要 $n$ 个地址选择输入端。令 $2^n = 32$，得 $n = 5$，选 A。"
    },
    {
      "id": "past-2021s-09",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 单选 09",
      "number": "单选 09",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "31"
      ],
      "stem": "下图所示电路可实现（　）进制计数器。\n\n![图真题-21-双74160模60](./img/图真题-21-双74160模60.png)",
      "options": [
        "59",
        "45",
        "100",
        "60"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　两片 74160（同步十进制加法计数器）采用同步级联（左侧个位片进位输出 $C$ 接右侧十位片使能端 $S_1, S_2$），两片并行预置端 $D_3D_2D_1D_0$ 均接地（置数初态 `0000`），$\\overline{R_D}=1$。\n- 反馈四输入与非门接个位 $Q_3, Q_0$ 与十位 $Q_2, Q_0$，输出接两片**同步置数端** $\\overline{LD}$：\n  $$\\overline{LD} = \\overline{Q_{2(\\text{十})} Q_{0(\\text{十})} Q_{3(\\text{个})} Q_{0(\\text{个})}}$$\n- 从 `0000 0000`（00）开始计数，首次触发 $\\overline{LD} = 0$ 的状态为 `0101 1001`（十进制 **59**）；\n- 因 $\\overline{LD}$ 为同步置数端，电路需保持在 `59` 直到下一个 `CP` 上升沿到来才置零回 `00`。有效状态为 `00 ~ 59` 共 **60** 个状态，构成 **60 进制计数器**，选 D。"
    },
    {
      "id": "past-2021s-10",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 单选 10",
      "number": "单选 10",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "26"
      ],
      "stem": "用若干 RAM 实现位扩展时，不需要将下列（　）线并联连接在一起。",
      "options": [
        "地址线",
        "数据线",
        "片选信号线",
        "读/写线"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　RAM **位扩展**用于增加字长（数据位数）、保持存储字数不变：各芯片的地址线、片选线 $\\overline{CS}$、读/写控制线 $R/\\overline{W}$ 全部并联（同一时刻所有芯片选中同一单元并同步读写），唯有各芯片的**数据线各自独立引出**拼成更宽的数据总线，不并联，选 B。"
    },
    {
      "id": "past-2021s-11",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 大题 二",
      "number": "大题 二",
      "type": "综合大题",
      "chapter": "ch2",
      "points": 12,
      "kps": [
        "09",
        "22",
        "12"
      ],
      "stem": "（本题 12 分，每小题各 6 分）\n\n2.1 用卡诺图化简法将下列具有约束条件的逻辑函数化简为最简与或式。\n\n$$F_1(A, B, C, D) = \\sum m(0, 2, 5, 8, 9), \\quad \\text{约束条件 } AB + BC = 0$$\n\n2.2 求出下图二中 $Y$ 的最简逻辑表达式，其中门均为 TTL 电路，并判断是否存在竞争冒险现象，若存在指出在 $A, B, C$ 什么取值情况下存在竞争冒险。\n\n![图真题-21-TTL冒险电路](./img/图真题-21-TTL冒险电路.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n- 2.1：$F_1 = BD + A\\overline{C} + \\overline{A}\\overline{B}\\overline{D}$。  \n- 2.2：最简表达式 $Y = AB + C$；就图二实画 TTL 电路（$G_5$ 悬空端等效 `1`，未化简式 $Y = AB + \\overline{A}C + C$）而言，单变量跳变时**不存在竞争-冒险**（若无 $G_5$ 冗余支路仅剩 $Y = AB + \\overline{A}C$，则在 $B=1, C=1$ 且 $A$ 变化时会出现 $Y = A + \\overline{A}$，即阎石口径的**静态 1 冒险 / “0”型负毛刺**）。\n\n**解析**　\n### 2.1 含约束条件卡诺图化简\n1. **求无关项**：约束条件 $AB + BC = 0$ 说明 $AB = 1$（$m_{12}, m_{13}, m_{14}, m_{15}$）或 $BC = 1$（$m_6, m_7, m_{14}, m_{15}$）的输入组合不可能出现，合并得无关项集合：\n   $$\\sum d(6, 7, 12, 13, 14, 15)$$\n2. **填 4 变量卡诺图**：\n\n   | $AB \\backslash CD$ | 00 | 01 | 11 | 10 |\n   | :---: | :---: | :---: | :---: | :---: |\n   | **00** | **1** ($m_0$) | 0 ($m_1$) | 0 ($m_3$) | **1** ($m_2$) |\n   | **01** | 0 ($m_4$) | **1** ($m_5$) | $\\times$ ($m_7$) | $\\times$ ($m_6$) |\n   | **11** | $\\times$ ($m_{12}$) | $\\times$ ($m_{13}$) | $\\times$ ($m_{15}$) | $\\times$ ($m_{14}$) |\n   | **10** | **1** ($m_8$) | **1** ($m_9$) | 0 ($m_{11}$) | 0 ($m_{10}$) |\n\n3. **画最大 1 圈**：\n   - 圈 1（覆盖 $m_5$）：$\\{m_5, m_7, m_{13}, m_{15}\\} \\implies BD$；\n   - 圈 2（覆盖 $m_8, m_9$）：$\\{m_8, m_9, m_{12}, m_{13}\\} \\implies A\\overline{C}$；\n   - 圈 3（覆盖 $m_0, m_2$）：$\\{m_0, m_2\\} \\implies \\overline{A}\\overline{B}\\overline{D}$（左右卷绕相邻）。\n\n   最简与-或式：$F_1 = BD + A\\overline{C} + \\overline{A}\\overline{B}\\overline{D}$。\n\n### 2.2 TTL 组合电路表达式与竞争-冒险分析\n1. **写出未化简的电路真实表达式**（判冒险前不可先化简）：\n   - $G_1$ 输出 $AB$；$G_2$ 输出 $\\overline{A}$；$G_3$ 输出 $\\overline{A}C$；\n   - 题目强调“门均为 TTL 电路”，与门 $G_5$ 仅接入 $C$、另一输入端悬空，对 TTL 门悬空等效高电平 `1`，故 $G_5 = C \\cdot 1 = C$；\n   - 或门 $G_4$ 输出：$Y_{\\text{电路}} = AB + \\overline{A}C + C$。\n2. **求最简逻辑表达式**：\n   $$Y = AB + C(\\overline{A} + 1) = AB + C$$\n3. **竞争-冒险判别（统一采用阎石第 6 版口径）**：\n   - 检查未化简式 $Y_{\\text{电路}} = AB + \\overline{A}C + C$：变量 $B, C$ 均仅以原变量出现，不存在自身互补竞争；变量 $A$ 同时以 $A$（经 $G_1$）和 $\\overline{A}$（经 $G_2 \\to G_3$）汇入 $G_4$。\n   - 代入所有 $(B, C)$ 组合考察 $A$ 单独跳变：\n     - $B=0, C=0 \\implies Y = 0$（无冒险）；\n     - $B=1, C=0 \\implies Y = A$（无冒险）；\n     - $B=0, C=1 \\implies Y = \\overline{A} + 1 \\equiv 1$（$G_5=1$ 恒定钳位，无冒险）；\n     - $B=1, C=1 \\implies Y = A + \\overline{A} + 1 \\equiv 1$：虽然 $G_1 = A$ 与 $G_3 = \\overline{A}$ 存在竞争，但支路 $G_5 = C = 1$ 将或门 $G_4$ 的输出稳态钳位在 `1`，阻断了负毛刺传出！\n   - **结论**：按图二.1 实画 TTL 电路，**不存在单变量竞争-冒险**。\n   - **对照提醒**：若去掉 $G_5$ 支路（即电路为 $Y = AB + \\overline{A}C$），则在 $B=1, C=1$ 且 $A$ 变化时化为 $Y = A + \\overline{A}$，会产生**静态 1 冒险（阎石口径亦称“0”型负毛刺）**；图中 $G_5 = C$ 起到了包含冗余项 $BC$ 的消冒险作用。"
    },
    {
      "id": "past-2021s-12",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 大题 三",
      "number": "大题 三",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "21"
      ],
      "stem": "（本题 10 分）用 CMOS 芯片 CC14585（即 4 位数值比较器）和必要的逻辑门设计一个输血指示器，其中输入是一对要求“输入-接受”的血型，符合下述情况输出为“1”：O 型血可以给任何血型，但自己只能接受 O 型；AB 型能接收任何血型，却只能输出给 AB 型；A 型血可以给 A 与 AB 型，能接受 A 与 O 型；B 型血能给 B 与 AB 型，但只能接受 B 与 O 型；其他情况输出为“0”。\n\n![图真题-21-CC14585比较器](./img/图真题-21-CC14585比较器.png)\n\n| $A_3, B_3$ | $A_2, B_2$ | $A_1, B_1$ | $A_0, B_0$ | $A>B$ | $A<B$ | $A=B$ | $Y_{A>B}$ | $Y_{A<B}$ | $Y_{A=B}$ |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| $A_3>B_3$ | $\\times$ | $\\times$ | $\\times$ | $\\times$ | $\\times$ | $\\times$ | 1 | 0 | 0 |\n| $A_3<B_3$ | $\\times$ | $\\times$ | $\\times$ | $\\times$ | $\\times$ | $\\times$ | 0 | 1 | 0 |\n| $A_3=B_3$ | $A_2>B_2$ | $\\times$ | $\\times$ | $\\times$ | $\\times$ | $\\times$ | 1 | 0 | 0 |\n| $A_3=B_3$ | $A_2<B_2$ | $\\times$ | $\\times$ | $\\times$ | $\\times$ | $\\times$ | 0 | 1 | 0 |\n| $A_3=B_3$ | $A_2=B_2$ | $A_1>B_1$ | $\\times$ | $\\times$ | $\\times$ | $\\times$ | 1 | 0 | 0 |\n| $A_3=B_3$ | $A_2=B_2$ | $A_1<B_1$ | $\\times$ | $\\times$ | $\\times$ | $\\times$ | 0 | 1 | 0 |\n| $A_3=B_3$ | $A_2=B_2$ | $A_1=B_1$ | $A_0>B_0$ | $\\times$ | $\\times$ | $\\times$ | 1 | 0 | 0 |\n| $A_3=B_3$ | $A_2=B_2$ | $A_1=B_1$ | $A_0<B_0$ | $\\times$ | $\\times$ | $\\times$ | 0 | 1 | 0 |\n| $A_3=B_3$ | $A_2=B_2$ | $A_1=B_1$ | $A_0=B_0$ | 1 | 0 | 0 | 1 | 0 | 0 |\n| $A_3=B_3$ | $A_2=B_2$ | $A_1=B_1$ | $A_0=B_0$ | 0 | 1 | 0 | 0 | 1 | 0 |\n| $A_3=B_3$ | $A_2=B_2$ | $A_1=B_1$ | $A_0=B_0$ | 0 | 0 | 1 | 0 | 0 | 1 |",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n- 抗原位编码：O=`00`，A=`01`，B=`10`，AB=`11`（输血者 $X_1X_0$，受血者 $Y_1Y_0$）；\n- CC14585 接线：$A_3A_2A_1A_0 = 00X_1X_0$，$B_3B_2B_1B_0 = 00Y_1Y_0$，级联输入 $I_{A>B}=0,\\; I_{A<B}=0,\\; I_{A=B}=1$；\n- 输出表达式：$F = \\overline{Y_{A>B} + X_0\\overline{Y_0}}$（外接 1 个非门、1 个二输入与门、1 个二输入或非门）。\n\n**解析**　\n### 1. 血型编码\n按是否含 B 抗原（高位）与 A 抗原（低位）对四种血型编码，设输血者为 $X_1X_0$、受血者为 $Y_1Y_0$：\n\n| 血型 | 编码（$X_1X_0$ 或 $Y_1Y_0$） |\n| :-: | :-: |\n| O 型 | `00` |\n| A 型 | `01` |\n| B 型 | `10` |\n| AB 型 | `11` |\n\n### 2. 将输血规则映射到数值比较器\n将输血者接至 $P$ 端（$A_3A_2A_1A_0 = 00X_1X_0$），受血者接至 $Q$ 端（$B_3B_2B_1B_0 = 00Y_1Y_0$），级联端置 $I_{A>B}=0,\\; I_{A<B}=0,\\; I_{A=B}=1$。比较全部 16 种组合下 $P \\le Q$（即 $Y_{A>B} = 0$）与允许输血条件 $F=1$ 的差异：\n- **O(`00`) 输血**：$00 \\le \\{00, 01, 10, 11\\}$，与允许 `{O, A, B, AB}` 完全一致；\n- **B(`10`) 输血**：$10 \\le \\{10, 11\\}$，与允许 `{B, AB}` 完全一致；\n- **AB(`11`) 输血**：$11 \\le \\{11\\}$，与允许 `{AB}` 完全一致；\n- **A(`01`) 输血**：$01 \\le \\{01, \\mathbf{10}, 11\\}$，仅多出 **`A(01) → B(10)`** 这一种非法组合！\n\n在满足 $Y_{A>B}=0$ 的全部 10 种组合中，唯有 `01 → 10` 满足 $X_0 = 1$ 且 $Y_0 = 0$（即 $X_0\\overline{Y_0} = 1$），其余 9 种合法输血组合均有 $X_0\\overline{Y_0} = 0$。\n\n### 3. 输出函数与电路连接\n$$F = \\overline{Y_{A>B}} \\cdot \\overline{X_0\\overline{Y_0}} = \\overline{Y_{A>B} + X_0\\overline{Y_0}}$$\n**接线方案**：\n1. `CC14585` 数据输入：$A_3=A_2=0,\\; A_1=X_1,\\; A_0=X_0$；$B_3=B_2=0,\\; B_1=Y_1,\\; B_0=Y_0$；\n2. `CC14585` 级联输入：$I_{A>B}=0,\\; I_{A<B}=0,\\; I_{A=B}=1$；\n3. 附加逻辑门：$Y_0$ 经非门得 $\\overline{Y_0}$，与 $X_0$ 送入二输入与门输出 $X_0\\overline{Y_0}$，再与 `CC14585` 的 $Y_{A>B}$ 同送入二输入或非门，输出即为输血指示信号 $F$。"
    },
    {
      "id": "past-2021s-13",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 大题 四",
      "number": "大题 四",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 12,
      "kps": [
        "19"
      ],
      "stem": "（本题 12 分）试用 74151 实现逻辑函数 $F(A, B, C) = AB + AC + BC$。（注：原卷附 74151 惯用逻辑符号与功能表，下表已保留原表功能内容；原卷图题与表题误印为“4 位数值比较器 CC14585”。）\n\n| $\\overline{ST}$ | $A_2$ | $A_1$ | $A_0$ | $Y$ | $\\overline{Y}$ |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| 1 | $\\times$ | $\\times$ | $\\times$ | 0 | 1 |\n| 0 | 0 | 0 | 0 | $D_0$ | $\\overline{D_0}$ |\n| 0 | 0 | 0 | 1 | $D_1$ | $\\overline{D_1}$ |\n| 0 | 0 | 1 | 0 | $D_2$ | $\\overline{D_2}$ |\n| 0 | 0 | 1 | 1 | $D_3$ | $\\overline{D_3}$ |\n| 0 | 1 | 0 | 0 | $D_4$ | $\\overline{D_4}$ |\n| 0 | 1 | 0 | 1 | $D_5$ | $\\overline{D_5}$ |\n| 0 | 1 | 1 | 0 | $D_6$ | $\\overline{D_6}$ |\n| 0 | 1 | 1 | 1 | $D_7$ | $\\overline{D_7}$ |",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n- 选通端 $\\overline{ST} = 0$（接地），地址选择端 $A_2 = A,\\; A_1 = B,\\; A_0 = C$；\n- 数据输入端：$D_0 = D_1 = D_2 = D_4 = 0$（接地），$D_3 = D_5 = D_6 = D_7 = 1$（接高电平）；\n- 输出端：$Y = F$（无需任何外接门电路）。\n\n**解析**　\n1. **展开目标函数为最小项之和**：\n   $$F(A,B,C) = AB(C+\\overline{C}) + A(B+\\overline{B})C + (A+\\overline{A})BC = \\overline{A}BC + A\\overline{B}C + AB\\overline{C} + ABC = \\sum m(3, 5, 6, 7)$$\n2. **写出 74151 标准输出方程**（令 $\\overline{ST} = 0$ 使其有效）：\n   $$Y = \\sum_{i=0}^{7} D_i \\, m_i(A_2, A_1, A_0)$$\n3. **系数逐项对照**：取地址输入 $A_2 = A,\\; A_1 = B,\\; A_0 = C$，使 $Y = F$，直接读出 8 个数据端接法：\n\n   | 地址 $A_2A_1A_0 = ABC$ | 最小项 | $F$ 值 | 对应数据输入端接法 |\n   | :-: | :-: | :-: | :-: |\n   | `000` | $m_0$ | 0 | $D_0 = 0$ |\n   | `001` | $m_1$ | 0 | $D_1 = 0$ |\n   | `010` | $m_2$ | 0 | $D_2 = 0$ |\n   | `011` | $m_3$ | 1 | $D_3 = 1$ |\n   | `100` | $m_4$ | 0 | $D_4 = 0$ |\n   | `101` | $m_5$ | 1 | $D_5 = 1$ |\n   | `110` | $m_6$ | 1 | $D_6 = 1$ |\n   | `111` | $m_7$ | 1 | $D_7 = 1$ |\n\n   最后从原码输出端 $Y$ 引出 $F$，反码端 $\\overline{Y}$ 悬空即可。"
    },
    {
      "id": "past-2021s-14",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 大题 五",
      "number": "大题 五",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 12,
      "kps": [
        "28"
      ],
      "stem": "（本题 12 分）分析图五电路（注：原卷题干称“图 3”，实际图题为“图五”），要求写出各触发器的驱动方程与状态方程，画出电路的状态转换图或时序图，并说明电路是否能自启动。\n\n![图真题-21-三JK同步时序](./img/图真题-21-三JK同步时序.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n- **驱动方程**：$J_0 = K_0 = 1$；$J_1 = Q_0^n,\\; K_1 = \\overline{Q_0^n}$；$J_2 = K_2 = Q_1^n$。  \n- **状态方程**：$Q_0^{n+1} = \\overline{Q_0^n}$；$Q_1^{n+1} = Q_0^n$；$Q_2^{n+1} = Q_1^n \\oplus Q_2^n$。  \n- **输出方程**：$Z = Q_2^n Q_1^n Q_0^n$。  \n- **功能与自启动**：有效循环为 `001 → 010 → 101 → 110 → 001`（同步四进制计数器）；其余 4 个无效态（`000 → 001`、`111 → 010`、`100 → 101`、`011 → 110`）均经 1 拍进入主循环，电路**能自启动**。\n\n**解析**　\n### 1. 驱动方程、状态方程与输出方程\n3 个下降沿触发 JK 触发器共用同一时钟 $CP$，为**同步时序电路**。\n- **驱动方程**：\n  $$J_0 = 1,\\ K_0 = 1; \\qquad J_1 = Q_0^n,\\ K_1 = \\overline{Q_0^n}; \\qquad J_2 = Q_1^n,\\ K_2 = Q_1^n$$\n- **状态方程**（代入 JK 特性方程 $Q^{n+1} = J\\overline{Q^n} + \\overline{K}Q^n$）：\n  $$\\begin{cases} Q_0^{n+1} = \\overline{Q_0^n} \\\\ Q_1^{n+1} = Q_0^n\\overline{Q_1^n} + Q_0^n Q_1^n = Q_0^n \\\\ Q_2^{n+1} = Q_1^n\\overline{Q_2^n} + \\overline{Q_1^n}Q_2^n = Q_1^n \\oplus Q_2^n \\end{cases}$$\n- **输出方程**：$Z = Q_2^n Q_1^n Q_0^n$。\n\n### 2. 完整 8 状态转移表与状态转换图\n\n| 现态 $Q_2^nQ_1^nQ_0^n$ | 次态 $Q_2^{n+1}Q_1^{n+1}Q_0^{n+1}$ | 输出 $Z$ | 状态性质 |\n| :-: | :-: | :-: | :-: |\n| `000` | `001` | 0 | 无效态 $\\to$ 进主循环 |\n| `001` | `010` | 0 | 有效态（主循环） |\n| `010` | `101` | 0 | 有效态（主循环） |\n| `011` | `110` | 0 | 无效态 $\\to$ 进主循环 |\n| `100` | `101` | 0 | 无效态 $\\to$ 进主循环 |\n| `101` | `110` | 0 | 有效态（主循环） |\n| `110` | `001` | 0 | 有效态（主循环） |\n| `111` | `010` | 1 | 无效态 $\\to$ 进主循环 |\n\n```mermaid\nflowchart LR\n    S001[\"001 / 0\"] --> S010[\"010 / 0\"] --> S101[\"101 / 0\"] --> S110[\"110 / 0\"] --> S001\n    S000[\"000 / 0\"] --> S001\n    S111[\"111 / 1\"] --> S010\n    S100[\"100 / 0\"] --> S101\n    S011[\"011 / 0\"] --> S110\n```\n\n### 3. 逻辑功能与自启动判断\n电路稳定工作在 `001 → 010 → 101 → 110 → 001` 的 4 状态循环中（构成同步四进制计数器，稳态下输出 $Z$ 恒为 `0`，仅在无效态 `111` 时 $Z=1$）。全部 4 个无效状态 `000, 011, 100, 111` 经 1 个 $CP$ 下降沿即可进入有效循环，故电路**能自启动**。"
    },
    {
      "id": "past-2021s-15",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 大题 六",
      "number": "大题 六",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "30"
      ],
      "stem": "（本题 10 分）同步二-十进制加法计数器 74160 构成的计数器如图六所示。试画出电路的状态图，指出该电路为几进制计数器。\n\n![图真题-21-74160反馈置数](./img/图真题-21-74160反馈置数.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　**同步七进制（模 7）加法计数器**，有效循环为 `0001 → 0010 → 0011 → 0100 → 0101 → 0110 → 0111 → 0001`（能自启动）。\n\n**解析**　\n1. **读图确认各控制端**：\n   - 计数使能端 $S_1 = S_2 = 1$，异步清零端 $\\overline{R_D} = 1$（无效）；\n   - 并行预置输入端 $D_3 D_2 D_1 D_0 = 0001$（$D_0=1$，$D_1=D_2=D_3=0$）；\n   - 反馈门为三输入**与非门**（框右带小圆圈），接至低有效**同步置数端** $\\overline{LD}$：\n     $$\\overline{LD} = \\overline{Q_2 Q_1 Q_0}$$\n2. **推导状态循环**：\n   - 从置数初态 `0001` 起，每来一个 $CP$ 上升沿做加法计数；\n   - 计至 `0111`（十进制 7）时，$Q_2 = Q_1 = Q_0 = 1 \\implies \\overline{LD} = 0$；\n   - 因 74160 为**同步置数**，`0111` 保持至下一个 $CP$ 上升沿到来时才将 $D_3D_2D_1D_0 = 0001$ 置入输出，完成循环。\n   - 无效态核查：`0000 → 0001` 进入有效循环；十进制有效码中的 `1000 → 1001 → 0000 → 0001` 亦自动进入有效循环（非 BCD 态 `1010~1111` 同样可自启动，例如 `1111` 满足 $\\overline{LD}=0$ 下一拍直接置入 `0001`）。\n\n```mermaid\nflowchart LR\n    S0[\"0000\"] --> S1[\"0001\"]\n    S8[\"1000\"] --> S9[\"1001\"] --> S0\n    S1 --> S2[\"0010\"] --> S3[\"0011\"] --> S4[\"0100\"] --> S5[\"0101\"] --> S6[\"0110\"] --> S7[\"0111\"] --> S1\n```\n\n有效状态共 7 个（`0001 ~ 0111`），故该电路为**同步七进制加法计数器**。"
    },
    {
      "id": "past-2021s-16",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 大题 七",
      "number": "大题 七",
      "type": "综合大题",
      "chapter": "ch5",
      "points": 12,
      "kps": [
        "26",
        "25"
      ],
      "stem": "（本题 12 分）用 3 片 RAM2114（$1\\text{k}\\times 4$）组成图七所示电路。\n\n(1) 分析图示电路存储器的容量是多少？  \n(2) 写出每一片 RAM 2114 的地址范围（用十六进制表示）？  \n(3) 图示电路是对 RAM2114 进行字扩展？还是位扩展？或者是字位同时进行扩展？  \n(4) 若要实现 $2\\text{k}\\times 8$ 的存储器，需要多少片 2114 芯片？\n\n![图真题-21-RAM2114字扩展](./img/图真题-21-RAM2114字扩展.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n(1) **$3\\text{k} \\times 4$ 位**（共 3072 字 $\\times$ 4 位）。  \n(2) `2114-1`：**`2800H ~ 2BFFH`**；`2114-2`：**`3000H ~ 33FFH`**；`2114-3`：**`3800H ~ 3BFFH`**。  \n(3) **字扩展**。  \n(4) 需要 **4 片** RAM2114。\n\n**解析**　\n### (1) 总容量\n每片 RAM2114 容量为 $1\\text{k}\\times 4$ 位，3 片数据线并联、片选互斥分时工作，总容量为：\n$$3 \\times (1\\text{k} \\times 4) = 3\\text{k} \\times 4\\text{ 位}$$\n\n### (2) 各片十六进制地址范围\n1. **译码器 74LS138 使能条件**：高有效使能端 $S_1 = A_{13} = 1$，低有效使能端 $\\overline{S_2} = A_{14} = 0$、$\\overline{S_3} = A_{15} = 0$，即高位固定为 $A_{15}A_{14}A_{13} = 001$。\n2. **译码地址与片内地址**：74LS138 地址输入 $A_2A_1A_0 = A_{12}A_{11}A_{10}$；每片片内地址 $A_9 \\sim A_0$（10 位）从全 `0` 变至全 `1`。按 4 位分组换算十六进制：\n\n   | 芯片 | 片选端 | $A_{15}A_{14}A_{13}A_{12}$ | $A_{11}A_{10}A_9A_8$ | $A_7A_6A_5A_4$ | $A_3A_2A_1A_0$ | 十六进制地址范围 |\n   | :-: | :-: | :-: | :-: | :-: | :-: | :-: |\n   | `2114-1` | $\\overline{Y_2}$ (`010`) | `0010` | `1000` ~ `1011` | `0000` ~ `1111` | `0000` ~ `1111` | **`2800H ~ 2BFFH`** |\n   | `2114-2` | $\\overline{Y_4}$ (`100`) | `0011` | `0000` ~ `0011` | `0000` ~ `1111` | `0000` ~ `1111` | **`3000H ~ 33FFH`** |\n   | `2114-3` | $\\overline{Y_6}$ (`110`) | `0011` | `1000` ~ `1011` | `0000` ~ `1111` | `0000` ~ `1111` | **`3800H ~ 3BFFH`** |\n\n### (3) 扩展方式判别\n3 片 2114 的 4 位数据线 $D_3\\text{-}D_0$ 对应并联（字长维持 4 位不变），低 10 位地址线 $A_9\\text{-}A_0$ 与 $R/\\overline{W}$ 并联，高位地址经 74LS138 译码分别选通各片 $\\overline{CE}$（总字数由 $1\\text{k}$ 扩充至 $3\\text{k}$），属于**字扩展**。\n\n### (4) 组成 $2\\text{k}\\times 8$ 所需片数\n$$N = \\frac{2\\text{k} \\times 8}{1\\text{k} \\times 4} = 2 \\times 2 = 4\\text{ 片}$$\n（字方向扩展 2 组、每组位方向并联 2 片）。"
    },
    {
      "id": "past-2021s-17",
      "paper": "2021s",
      "sourceGroup": "past",
      "source": "2020-2021 第二学期卷 · 大题 八",
      "number": "大题 八",
      "type": "综合大题",
      "chapter": "ch7",
      "points": 12,
      "kps": [
        "37",
        "36",
        "30"
      ],
      "stem": "（本题 12 分）由 555 定时器、3 线-8 线译码器 74138 和 4 位二进制加法计数器 74161 组成的时序信号产生电路如图八所示。\n\n(1) 试问 555 定时器组成的是什么功能电路？计算 $V_{o1}$ 输出信号的周期；  \n(2) 试问 74161 组成的是什么功能电路？画出其完整的状态图；  \n(3) 画出图中 $V_{o1}$、$Q_3$、$Q_2$、$Q_1$、$Q_0$ 及 $L$ 的波形。\n\n![图真题-21-555加161加138综合](./img/图真题-21-555加161加138综合.png)\n\n表八 555 定时器的功能表\n\n| $\\text{TH}$(电位) | $\\overline{\\text{TRIG}}$(电位) | $R_d$(逻辑电平) | $\\text{OUT}$(逻辑电平) | $\\text{DIS}$(NMOS 管) |\n| :---: | :---: | :---: | :---: | :---: |\n| $\\times$ | $\\times$ | 低电平 | 低电平 | 导通 |\n| $>2V_{DD}/3$ | $>V_{DD}/3$ | 高电平 | 低电平 | 导通 |\n| $<2V_{DD}/3$ | $>V_{DD}/3$ | 高电平 | 保持 | 保持 |\n| $\\times$ | $<V_{DD}/3$ | 高电平 | 高电平 | 截止 |\n\n（74138 的译码控制输入 $S = S_1\\overline{S_2}\\overline{S_3} = 1$ 时正常译码，$S = 0$ 时 $Y_0 \\sim Y_7$ 全为 1。）",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n(1) **多谐振荡器**；输出周期 $T = (R_1 + 2R_2)C\\ln 2 \\approx \\mathbf{0.21\\text{ms}}$（精确值 $0.2079\\text{ms}$，高电平宽度 $T_H \\approx 0.14\\text{ms}$，低电平宽度 $T_L \\approx 0.07\\text{ms}$）。  \n(2) 74161 预置数为 **$D_3D_2D_1D_0 = 1011$**，利用进位输出反相接同步置数端 $\\overline{LD} = \\overline{C}$，构成**同步五进制（模 5）加法计数器**（有效循环 `1011 → 1100 → 1101 → 1110 → 1111 → 1011`，能自启动）。  \n(3) 稳定工作一个循环周期（5 个 $V_{o1}$ 周期，总周期 $5T \\approx 1.05\\text{ms}$）内，$L$ 输出周期性脉冲序列 **`1, 0, 1, 1, 0`**。\n\n**解析**　\n### (1) 555 定时器功能与周期计算\n555 定时器脚 4（$R_d$）与脚 8 接 $+5\\text{V}$，脚 2 与脚 6 短接经电容 $C = 0.1\\mu\\text{F}$ 接地，$R_1 = 1\\text{k}\\Omega$ 接电源与脚 7 之间，$R_2 = 1\\text{k}\\Omega$ 接脚 7 与脚 2/6 之间，脚 5 经 $0.01\\mu\\text{F}$ 滤波电容接地，构成标准**多谐振荡器**。\n- 充电高电平时间：$T_H = (R_1 + R_2)C\\ln 2 \\approx 0.7 \\times (1 + 1)\\times 10^3 \\times 0.1 \\times 10^{-6} = 0.14\\text{ms}$（精确 $0.1386\\text{ms}$）；\n- 放电低电平时间：$T_L = R_2 C\\ln 2 \\approx 0.7 \\times 1 \\times 10^3 \\times 0.1 \\times 10^{-6} = 0.07\\text{ms}$（精确 $0.0693\\text{ms}$）；\n- 振荡周期：$T = T_H + T_L = (R_1 + 2R_2)C\\ln 2 \\approx 0.7 \\times 3 \\times 10^3 \\times 0.1 \\times 10^{-6} = 0.21\\text{ms}$（精确 $0.2079\\text{ms}$，频率 $f \\approx 4.76\\text{kHz}$，占空比 $q = \\frac{2}{3} \\approx 66.7\\%$）。\n\n### (2) 74161 功能与完整状态图\n仔细核对图八中 74161 底部预置引脚连线：$D_3, D_1, D_0$ 共同接至左侧高电平 `\"1\"`，$D_2$ 独立下拉接地（与 `\"1\"` 横线交叉而不相交），因此并行预置数严格为 **$D_3D_2D_1D_0 = 1011$**（十进制 11）。\n- 控制端：$S_1 = S_2 = 1$，$\\overline{R_D} = 1$（清零无效）；进位端 $C$（仅在 `1111` 时为 `1`）经非门接同步置数端 $\\overline{LD}$，即 $\\overline{LD} = \\overline{C} = \\overline{Q_3Q_2Q_1Q_0}$。\n- 有效循环：计至 `1111` 时 $\\overline{LD} = 0$，下一个 $V_{o1}$ 上升沿同步置入 `1011`，形成 5 态闭环 `1011 → 1100 → 1101 → 1110 → 1111 → 1011`，构成**同步五进制（模 5）加法计数器**。\n- 无效状态：`0000 → 0001 → 0010 → 0011 → 0100 → 0101 → 0110 → 0111 → 1000 → 1001 → 1010 → 1011`，逐拍加 1 进入主循环，**能自启动**。\n\n```mermaid\nflowchart LR\n    subgraph 无效态[\"无效态（逐拍加1进入主循环）\"]\n        I0[\"0000\"] --> I1[\"0001\"] --> I2[\"...\"] --> I10[\"1010\"]\n    end\n    subgraph 主循环[\"有效循环（同步五进制）\"]\n        S11[\"1011\"] --> S12[\"1100\"] --> S13[\"1101\"] --> S14[\"1110\"] --> S15[\"1111\"] --> S11\n    end\n    I10 --> S11\n```\n\n### (3) 译码输出 $L$ 与各点波形\n74138 使能端 $\\overline{S_2} = \\overline{S_3} = 0$，$S_1 = Q_3$；地址端 $A_2A_1A_0 = Q_2Q_1Q_0$。在有效循环 `1011 ~ 1111` 内 **$Q_3$ 恒为 `1`**，故 74138 始终处于译码使能态。三输入与非门接 $\\overline{Y_3}, \\overline{Y_5}, \\overline{Y_6}$：\n$$L = \\overline{\\overline{Y_3} \\cdot \\overline{Y_5} \\cdot \\overline{Y_6}} = Y_3 + Y_5 + Y_6$$\n逐拍对应状态与输出如下表：\n\n| 节拍 | $Q_3Q_2Q_1Q_0$ | 74138 使能 $S_1$ | $A_2A_1A_0$ | 有效译码端（为 `0`） | 输出 $L$ |\n| :-: | :-: | :-: | :-: | :-: | :-: |\n| 第 1 拍 | `1011` | 1 | `011` (3) | $\\overline{Y_3}$ | **1** |\n| 第 2 拍 | `1100` | 1 | `100` (4) | $\\overline{Y_4}$ | **0** |\n| 第 3 拍 | `1101` | 1 | `101` (5) | $\\overline{Y_5}$ | **1** |\n| 第 4 拍 | `1110` | 1 | `110` (6) | $\\overline{Y_6}$ | **1** |\n| 第 5 拍 | `1111` | 1 | `111` (7) | $\\overline{Y_7}$ | **0** |\n\n稳态时序波形图（以 $V_{o1}$ 上升沿触发 74161 翻转，每个周期 $T \\approx 0.21\\text{ms}$，占空比 $2/3$）：\n\n```text\n拍号  : |   1 (1011)  |   2 (1100)  |   3 (1101)  |   4 (1110)  |   5 (1111)  |   1 (1011)  |\nVo1   : ___/‾‾‾‾\\_____/‾‾‾‾\\_____/‾‾‾‾\\_____/‾‾‾‾\\_____/‾‾‾‾\\_____/‾‾‾‾\\_____\nQ3    : ‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾  (恒为 1)\nQ2    : ______________/‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾\\___  (0,1,1,1,1)\nQ1    : ‾‾‾‾‾‾‾‾‾‾‾‾‾‾\\___________________________/‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾  (1,0,0,1,1)\nQ0    : ‾‾‾‾‾‾‾‾‾‾‾‾‾‾\\_____________/‾‾‾‾‾‾‾‾‾‾‾‾‾\\_____________/‾‾‾‾‾‾‾‾‾‾‾‾  (1,0,1,0,1)\nL     : ‾‾‾‾‾‾‾‾‾‾‾‾‾‾\\_____________/‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾\\____________  (1,0,1,1,0)\n```"
    },
    {
      "id": "past-2020s-01",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 单选 01",
      "number": "单选 01",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "01",
        "03"
      ],
      "stem": "十进制数 $3.625$ 的二进制数和 $8421\\text{BCD}$ 码分别为（　）",
      "options": [
        "$11.11$ 和 $11.001$",
        "$11.101$ 和 $0011.011000100101$",
        "$11.01$ 和 $11.011000100101$",
        "$11.101$ 和 $11.101$"
      ],
      "correct": 1,
      "solution": "**整理参考**　B\n\n**解析**　\n1. **转二进制**：整数部分 $3_{10}=11_2$；小数部分连续乘 2 取整：$0.625\\times 2=1.25$（取 1）、$0.25\\times 2=0.5$（取 0）、$0.5\\times 2=1.0$（取 1），故 $(3.625)_{10}=(11.101)_2$。\n2. **转 $8421\\text{BCD}$ 码**：对十进制的每一位单独用 4 位二进制编码，$3\\to 0011$、$6\\to 0110$、$2\\to 0010$、$5\\to 0101$，合并得 $(0011.011000100101)_{8421\\text{BCD}}$。"
    },
    {
      "id": "past-2020s-02",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 单选 02",
      "number": "单选 02",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "05"
      ],
      "stem": "某逻辑门的输入端 $A$、$B$ 和输出端 $F$ 的波形如图 1.2 所示，$F$ 与 $A$、$B$ 的逻辑关系是（　）\n\n![图真题-20-门波形同或](./img/图真题-20-门波形同或.png)",
      "options": [
        "与非",
        "同或",
        "异或",
        "或"
      ],
      "correct": 1,
      "solution": "**整理参考**　B\n\n**解析**　按虚线分界自左向右逐段读取 7 组电平：\n- 输入 $A$：`0, 1, 0, 1, 0, 1, 0`\n- 输入 $B$：`1, 1, 0, 0, 1, 0, 0`\n- 输出 $F$：`0, 1, 1, 0, 0, 0, 1`\n\n当 $A=B$（`0,0` 或 `1,1`）时 $F=1$，当 $A\\neq B$（`0,1` 或 `1,0`）时 $F=0$，符合**同或**逻辑关系 $F = A \\odot B$。"
    },
    {
      "id": "past-2020s-03",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 单选 03",
      "number": "单选 03",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "09"
      ],
      "stem": "化简函数 $F(A,B,C,D)=\\sum m(0,2,3,4,6,11,12)+\\sum d(8,9,10,13,14,15)$，得最简与-或式（　）",
      "options": [
        "$F=\\overline{B}+BC$",
        "$F=A+\\overline{D}+\\overline{B}C$",
        "$F=\\overline{D}+\\overline{B}C$",
        "$F=CD+\\overline{B}+A$"
      ],
      "correct": 2,
      "solution": "**整理参考**　C\n\n**解析**　画出 4 变量卡诺图（$AB$ 为行：$00,01,11,10$；$CD$ 为列：$00,01,11,10$）：\n- `00` 行：$m_0=1, m_1=0, m_3=1, m_2=1$\n- `01` 行：$m_4=1, m_5=0, m_7=0, m_6=1$\n- `11` 行：$m_{12}=1, m_{13}=d, m_{15}=d, m_{14}=d$\n- `10` 行：$m_8=d, m_9=d, m_{11}=1, m_{10}=d$\n\n合并最小项：\n1. 第 1 列（$CD=00$：$0,4,12,8$）与第 4 列（$CD=10$：$2,6,14,10$）合成 8 格大圈，得 $\\overline{D}$（覆盖 $m_0,m_2,m_4,m_6,m_{12}$）；\n2. 剩余未覆盖的 $m_3(0011)$ 与 $m_{11}(1011)$，联合 $m_2(0010)$、$m_{10}(1010)$ 合成 4 格圈，得 $\\overline{B}C$。\n\n因此最简与-或式为 $F = \\overline{D} + \\overline{B}C$（无关项 $d$ 只在能扩大圈时才用，不可为了多余的 $d$ 再圈出 $A$）。"
    },
    {
      "id": "past-2020s-04",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 单选 04",
      "number": "单选 04",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "11"
      ],
      "stem": "和 TTL 电路相比，CMOS 电路最突出的优点在于（　）",
      "options": [
        "可靠性高",
        "抗干扰能力强",
        "速度快",
        "功耗低"
      ],
      "correct": 3,
      "solution": "**整理参考**　D\n\n**解析**　CMOS 门采用 PMOS 与 NMOS 互补推挽结构，在稳态下总有一侧管子截止，几乎无静态直流通路，静态功耗极低（纳瓦级），这是它相比双极型 TTL 电路最突出的优点。"
    },
    {
      "id": "past-2020s-05",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 单选 05",
      "number": "单选 05",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "19"
      ],
      "stem": "八选一数据选择器 74151 组成的电路如图 1.5 所示，则输出函数为（　）\n\n![图真题-23B-74HC151](./img/图真题-23B-74HC151.png)\n\n> 注：配图为同源真题 74HC151 截图，与本卷图 1.5 接法完全一致；本卷芯片标注为 `74151`，地址端记为 $A_2=C,\\ A_1=B,\\ A_0=A$，低有效使能端 $\\overline{S}=0$，数据输入 $D_0=D_2=D_3=D_6=0$、$D_1=D_4=D_5=D_7=1$，输出 $Y=L$。",
      "options": [
        "$L=BA+CA+C\\overline{B}$",
        "$L=\\overline{B}A+C\\overline{A}+C\\overline{B}$",
        "$L=\\overline{B}A+CA+C\\overline{B}$",
        "$L=\\overline{B}A+CA+CB$"
      ],
      "correct": 2,
      "solution": "**整理参考**　C\n\n**解析**　使能端 $\\overline{S}=0$ 正常工作，地址码 $(A_2 A_1 A_0) = (C B A)$，由 $D_1=D_4=D_5=D_7=1$ 直接写出最小项之和：\n$$L = \\sum m(1,4,5,7) = \\overline{C}\\overline{B}A + C\\overline{B}\\overline{A} + C\\overline{B}A + CBA$$\n利用 $m_5$ 复用两两合并：\n- $m_1 + m_5 = \\overline{C}\\overline{B}A + C\\overline{B}A = \\overline{B}A$\n- $m_4 + m_5 = C\\overline{B}\\overline{A} + C\\overline{B}A = C\\overline{B}$\n- $m_5 + m_7 = C\\overline{B}A + CBA = CA$\n\n故 $L = \\overline{B}A + CA + C\\overline{B}$，选 C。"
    },
    {
      "id": "past-2020s-06",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 单选 06",
      "number": "单选 06",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "24"
      ],
      "stem": "为将 D 触发器转换为 T 触发器，图 1.6 所示电路的虚线框内应是（　）\n\n![图真题-23A-D转T触发器](./img/图真题-23A-D转T触发器.png)\n\n> 注：本卷图 1.6 中，虚线框左侧二输入逻辑门的输入端分别为外部信号 $T$ 与触发器**原码输出端 $Q$**，输出接上升沿 D 触发器的 $D$ 端。",
      "options": [
        "或非门",
        "与非门",
        "异或门",
        "同或门"
      ],
      "correct": 2,
      "solution": "**整理参考**　C\n\n**解析**　\n- D 触发器特性方程：$Q^{n+1} = D$；\n- T 触发器特性方程：$Q^{n+1} = T\\overline{Q^n} + \\overline{T}Q^n = T \\oplus Q^n$。\n\n比较两式得 $D = T \\oplus Q^n$。由于虚线框的反馈输入端接的是 **$Q$**（而非 $\\overline{Q}$），故虚线框内应为**异或门**。（注意：仅当反馈线从 $\\overline{Q}$ 引回时，由 $T\\oplus Q = T\\odot\\overline{Q}$ 才选同或门；切勿被个别网传解析误导。）"
    },
    {
      "id": "past-2020s-07",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 单选 07",
      "number": "单选 07",
      "type": "填空题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "23"
      ],
      "stem": "图 1.7 所示电路中，能完成 $Q^{n+1}=\\overline{Q^n}$ 逻辑功能的电路是（　）\n\n![图真题-20-四触发器接法](./img/图真题-20-四触发器接法.png)\n\n> 注：各选项均为上升沿触发器，接法依次为——A：JK 触发器 $J=Q, K=1$；B：D 触发器 $D=\\overline{Q}$；C：JK 触发器 $J=\\overline{Q}, K=0$；D：JK 触发器 $J=0, K=0$。",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　B\n\n**解析**　逐一将各驱动条件代入特性方程：\n- **A**：$Q^{n+1} = J\\overline{Q^n} + \\overline{K}Q^n = Q^n\\overline{Q^n} + 0\\cdot Q^n = 0$（恒置 0）；\n- **B**：$Q^{n+1} = D = \\overline{Q^n}$（每来一个时钟上升沿翻转一次，符合题意）；\n- **C**：$Q^{n+1} = \\overline{Q^n}\\,\\overline{Q^n} + 1\\cdot Q^n = \\overline{Q^n} + Q^n = 1$（恒置 1）；\n- **D**：$Q^{n+1} = 0\\cdot\\overline{Q^n} + 1\\cdot Q^n = Q^n$（保持）。"
    },
    {
      "id": "past-2020s-08",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 单选 08",
      "number": "单选 08",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "32"
      ],
      "stem": "为了把串行输入的数据转换为并行输出的数据，可以使用（　）",
      "options": [
        "寄存器",
        "移位寄存器",
        "计数器",
        "存储器"
      ],
      "correct": 1,
      "solution": "**整理参考**　B\n\n**解析**　移位寄存器在时钟脉冲作用下可以将串行输入的二进制数据逐位移入各级触发器，再从各级触发器的 $Q$ 端同时并行读出，从而完成“串入—并出”转换。"
    },
    {
      "id": "past-2020s-09",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 单选 09",
      "number": "单选 09",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "25"
      ],
      "stem": "容量为 $512\\text{K}\\times 8$ 的存储器共有（　）",
      "options": [
        "512 根地址线，8 根数据线",
        "19 根地址线，8 根数据线",
        "17 根地址线，8 根数据线",
        "8 根地址线，19 根数据线"
      ],
      "correct": 1,
      "solution": "**整理参考**　B\n\n**解析**　存储容量 $2^n \\times m = 512\\text{K} \\times 8$：\n- 字数 $2^n = 512\\text{K} = 2^9 \\times 2^{10} = 2^{19} \\implies$ 地址线根数 $n = 19$；\n- 字长 $m = 8 \\implies$ 数据线根数为 $8$。"
    },
    {
      "id": "past-2020s-10",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 单选 10",
      "number": "单选 10",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "39"
      ],
      "stem": "有一 A/D 转换器，其输入和输出有理想的线性关系。当分别输入 $0\\text{V}$ 和 $5\\text{V}$ 电压时，输出的数字量为 $\\text{00H}$ 和 $\\text{FFH}$，可求得当输入 $2\\text{V}$ 电压时，电路输出的数字量为（　）",
      "options": [
        "$\\text{80H}$",
        "$\\text{67H}$",
        "$\\text{66H}$",
        "$\\text{5FH}$"
      ],
      "correct": 2,
      "solution": "**整理参考**　C\n\n**解析**　$\\text{FFH} = 15\\times 16 + 15 = 255_{10}$。按理想线性比例换算：\n$$D = \\frac{2\\text{V}}{5\\text{V}} \\times 255 = 102_{10}$$\n将 $102$ 转为十六进制：$102 = 6\\times 16 + 6 = \\text{66H}$，选 C。"
    },
    {
      "id": "past-2020s-11",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 大题 二",
      "number": "大题 二",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "16"
      ],
      "stem": "（本题 10 分）分析图 2 所示逻辑电路，写出输出端的逻辑函数表达式，列出真值表，说明电路能实现什么逻辑功能。\n\n![图真题-20-全加器电路](./img/图真题-20-全加器电路.png)",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　$L_1 = AB + AC + BC$，$L_2 = A \\oplus B \\oplus C$；该电路实现**一位二进制全加器**功能（$L_2$ 为本位和，$L_1$ 为向高位的进位）。\n\n**解析**　\n1. **写出输出端逻辑表达式**：\n   - 左下异或门输出 $A\\oplus B$，经右下异或门与 $C$ 运算得：\n     $$L_2 = (A\\oplus B)\\oplus C = A\\oplus B\\oplus C$$\n   - 上方与门输出 $AB$，中间与门输出 $C(A\\oplus B)$；二者经右上角或非门输出 $\\overline{AB + C(A\\oplus B)}$，再经非门反相得：\n     $$L_1 = \\overline{\\overline{AB + C(A\\oplus B)}} = AB + C(A\\oplus B) = AB + C(\\overline{A}B + A\\overline{B}) = AB + AC + BC$$\n2. **列出真值表**：\n\n| $A$ | $B$ | $C$ | $L_1$（进位） | $L_2$（本位和） |\n| :---: | :---: | :---: | :---: | :---: |\n| 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 0 | 1 |\n| 0 | 1 | 0 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 0 |\n| 1 | 0 | 0 | 0 | 1 |\n| 1 | 0 | 1 | 1 | 0 |\n| 1 | 1 | 0 | 1 | 0 |\n| 1 | 1 | 1 | 1 | 1 |\n\n3. **逻辑功能说明**：三个输入端 $A, B, C$ 完全对称，代表被加数、加数与来自低位的进位；输出 $L_2$ 为相加的本位和（$S$），$L_1$ 为向高位的进位输出（$C_o$），故该电路是一个**一位二进制全加器**。"
    },
    {
      "id": "past-2020s-12",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 大题 三",
      "number": "大题 三",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "17",
        "09"
      ],
      "stem": "（本题 10 分）如图 3 所示，为检测水箱的液位，在 $A$、$B$、$C$ 三个地方安置了三个水位检测元件，当水面低于检测元件时，检测元件输出低电平；水面高于检测元件时，检测元件输出高电平。试用与非门设计一个水位状态显示电路，要求：当水面在 $A$、$B$ 之间的正常状态时，仅绿灯 $G$ 亮；水面在 $B$、$C$ 间或 $A$ 以上的异常状态时，仅黄灯 $Y$ 亮；水面在 $C$ 以下的危险状态时，仅红灯 $R$ 亮。\n\n![图HW4-6-水箱液位](./img/图HW4-6-水箱液位.png)",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　最简与非式：$R = \\overline{C}$，$G = \\overline{\\overline{\\overline{A}\\cdot B}}$，$Y = \\overline{\\overline{A}\\cdot\\overline{\\overline{B}\\cdot C}}$（其中无效水位组合 $m_2,m_4,m_5,m_6$ 作为无关项处理）。\n\n**解析**　\n1. **定义变量并列真值表**：设水面高于检测点为 `1`，低于为 `0`；指示灯亮为 `1`，灭为 `0`。因为检测点自上而下依次为 $A,B,C$，所以水面高于 $A$ 时必然同时高于 $B,C$，物理上只可能出现 4 种组合，其余 4 种（`010, 100, 101, 110`）为无关项 $d$：\n\n| 水位位置 | $A$ | $B$ | $C$ | 红灯 $R$ | 黄灯 $Y$ | 绿灯 $G$ |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| $C$ 以下（危险） | 0 | 0 | 0 | 1 | 0 | 0 |\n| $B,C$ 间（异常） | 0 | 0 | 1 | 0 | 1 | 0 |\n| $A,B$ 间（正常） | 0 | 1 | 1 | 0 | 0 | 1 |\n| $A$ 以上（异常） | 1 | 1 | 1 | 0 | 1 | 0 |\n| 物理不可能出现 | 010 / 100 / 101 / 110 | | | $d$ | $d$ | $d$ |\n\n2. **利用无关项卡诺图化简**：\n   - **$R = \\sum m(0) + \\sum d(2,4,5,6)$**：圈 $m_0,m_2,m_4,m_6$，得 $R = \\overline{C}$；\n   - **$G = \\sum m(3) + \\sum d(2,4,5,6)$**：圈 $m_3,m_2$，得 $G = \\overline{A}B$；\n   - **$Y = \\sum m(1,7) + \\sum d(2,4,5,6)$**：圈 $m_4,m_5,m_6,m_7$ 得 $A$，圈 $m_1,m_5$ 得 $\\overline{B}C$，故 $Y = A + \\overline{B}C$。\n3. **变换为全与非门表达式并连线**：\n   - $R = \\overline{C}$（1 个与非门作反相器，两输入并接 $C$ 或一端接 `1`）；\n   - $G = \\overline{\\overline{\\overline{A}\\cdot B}}$（用 1 个与非门反相得 $\\overline{A}$，与 $B$ 送入与非门后再经 1 个与非门反相）；\n   - $Y = \\overline{\\overline{A}\\cdot \\overline{\\overline{B}\\cdot C}}$（用 1 个与非门反相得 $\\overline{B}$，与 $C$ 经与非门得 $\\overline{\\overline{B}\\cdot C}$，再与前面共用的 $\\overline{A}$ 送入输出与非门得 $Y$）。\n\n```\nC ──[NAND反相]───────────────────────────────→ R\nA ──[NAND反相]──┬──[NAND]──[NAND反相]────────→ G\nB ──┬───────────┘\n    └──[NAND反相]──┬──[NAND]──┐\nC ─────────────────┘          ├──[NAND]──────→ Y\nA非 ──────────────────────────┘\n```"
    },
    {
      "id": "past-2020s-13",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 大题 四",
      "number": "大题 四",
      "type": "综合大题",
      "chapter": "ch3",
      "points": 10,
      "kps": [
        "13",
        "14"
      ],
      "stem": "（本题 10 分）分析图 4 所示各 TTL 门电路中，哪个电路是正确的？并写出其输出函数 $Y$ 的逻辑表达式。\n\n![图真题-20-五门TTL](./img/图真题-20-五门TTL.png)",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　**(a)、(d)、(e) 正确**；(b)、(c) 错误。  \n$Y_1 = \\overline{AB}\\cdot\\overline{CD} = \\overline{AB+CD}$；$Y_4 = \\overline{AB}$；$Y_5 = \\overline{C}\\overline{A} + C\\overline{B}$。\n\n**解析**　逐图按 TTL 输出级并联法则核验：\n- **(a) 正确**：两片集电极开路（OC）与非门输出并联，且外接公共上拉电阻 $10\\text{k}\\Omega$ 至 $+5\\text{V}$ 电源，满足线与条件，输出 $Y_1 = \\overline{AB}\\cdot\\overline{CD} = \\overline{AB+CD}$。\n- **(b) 错误**：OC 门输出级只有下拉三极管而无上拉管，负载电阻必须上拉接电源，不能接地（接地后输出恒为低电平 `0`）。\n- **(c) 错误**：普通推挽（图腾柱）输出 TTL 与非门输入不同，输出端禁止直接并联；否则一高一低时电源经上管与另一门下管直接短路，逻辑不定且易烧毁器件。\n- **(d) 正确**：两片普通 TTL 与非门的**输入端完全对应并联**（均接 $A, B$），稳态下两门输出逻辑恒一致，不发生高低电平冲突，输出 $Y_4 = \\overline{AB}$（按重庆大学真题同源标答口径判正确，用于增大驱动能力；注：实际高速工程中仍需注意两门延迟微小差异）。\n- **(e) 正确**：两片低有效使能的三态反相门输出并联，且使能端互补（上门接 $C$，下门接 $\\overline{C}$），任意时刻仅有一门选通、另一门呈高阻态，无总线冲突：\n  - 当 $C=0$ 时，上门导通输出 $\\overline{A}$；\n  - 当 $C=1$（即 $\\overline{C}=0$）时，下门导通输出 $\\overline{B}$；\n  - 故 $Y_5 = \\overline{C}\\overline{A} + C\\overline{B}$。"
    },
    {
      "id": "past-2020s-14",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 大题 五",
      "number": "大题 五",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 15,
      "kps": [
        "29"
      ],
      "stem": "（本题 15 分）分析图 5 所示时序逻辑电路（设触发器的初态均为 0）。\n\n1. 写出各触发器的时钟方程、驱动方程、状态方程；\n2. 画出在 $CP$ 作用下的 $Q_0$、$Q_1$ 及 $Q_2$ 的波形；\n3. 画出完整的状态图，判断电路是否能自启动。\n\n![图真题-23B-JK异步时序](./img/图真题-23B-JK异步时序.png)",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　异步五进制计数器；有效循环 $000 \\to 011 \\to 110 \\to 010 \\to 001 \\to 000$（按 $Q_2 Q_1 Q_0$）；无效态 $100\\to 000,\\ 101\\to 000,\\ 111\\to 010$，**能自启动**。\n\n**解析**　\n1. **时钟方程、驱动方程与状态方程**：\n   - **时钟方程**（三个 JK 触发器均为下降沿触发）：\n     $$CP_0 = CP\\downarrow,\\quad CP_1 = \\overline{Q_0}\\downarrow\\text{（即 }Q_0\\uparrow\\text{）},\\quad CP_2 = CP\\downarrow$$\n   - **驱动方程**：\n     $$J_0 = \\overline{Q_2^n},\\ K_0 = 1;\\qquad J_1 = 1,\\ K_1 = 1;\\qquad J_2 = Q_1^n Q_0^n,\\ K_2 = 1$$\n   - **状态方程**（代入 $Q^{n+1} = J\\overline{Q^n} + \\overline{K}Q^n$）：\n     $$Q_0^{n+1} = \\overline{Q_2^n}\\,\\overline{Q_0^n}\\quad (CP\\downarrow)$$\n     $$Q_1^{n+1} = \\overline{Q_1^n}\\quad (\\overline{Q_0}\\downarrow \\text{ 即 } Q_0:0\\to 1\\text{ 时翻转，否则保持})$$\n     $$Q_2^{n+1} = Q_1^n Q_0^n\\,\\overline{Q_2^n}\\quad (CP\\downarrow)$$\n2. **状态转换表（按 $Q_2 Q_1 Q_0$ 排列，先算 $CP\\downarrow$ 触发的 $Q_0^+, Q_2^+$，再看 $Q_0$ 是否由 $0\\to 1$ 决定 $Q_1^+$）**：\n\n| 现态 $Q_2^n Q_1^n Q_0^n$ | $Q_0^+$ | $Q_0$ 跳变 | $Q_1^+$ | $Q_2^+$ | 次态 $Q_2^+ Q_1^+ Q_0^+$ | 说明 |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| `000` | `1` | $0\\to 1$（触发） | `1` | `0` | `011` | 有效循环 |\n| `011` | `0` | $1\\to 0$（不触发） | `1` | `1` | `110` | 有效循环 |\n| `110` | `0` | $0\\to 0$（不触发） | `1` | `0` | `010` | 有效循环 |\n| `010` | `1` | $0\\to 1$（触发） | `0` | `0` | `001` | 有效循环 |\n| `001` | `0` | $1\\to 0$（不触发） | `0` | `0` | `000` | 有效循环 |\n| `100` | `0` | $0\\to 0$（不触发） | `0` | `0` | `000` | 无效态 $\\to$ 入环 |\n| `101` | `0` | $1\\to 0$（不触发） | `0` | `0` | `000` | 无效态 $\\to$ 入环 |\n| `111` | `0` | $1\\to 0$（不触发） | `1` | `0` | `010` | 无效态 $\\to$ 入环 |\n\n3. **工作波形（初态 `000`，共 6 个 $CP$ 下降沿）**：\n\n```text\nCP  : __|‾|__|‾|__|‾|__|‾|__|‾|__|‾|__\n         1↓   2↓   3↓   4↓   5↓   6↓\nQ0  : 0___/‾‾‾‾\\_________/‾‾‾‾\\____/‾‾  (0 → 1 → 0 → 0 → 1 → 0 → 1)\nQ1  : 0___/‾‾‾‾‾‾‾‾‾‾‾‾‾‾\\_________/‾‾  (0 → 1 → 1 → 1 → 0 → 0 → 1)\nQ2  : 0________/‾‾‾‾\\_________________  (0 → 0 → 1 → 0 → 0 → 0 → 0)\n```\n\n4. **完整状态图与自启动判断**：\n\n```mermaid\nstateDiagram-v2\n    direction LR\n    000 --> 011\n    011 --> 110\n    110 --> 010\n    010 --> 001\n    001 --> 000\n    100 --> 000\n    101 --> 000\n    111 --> 010\n```\n\n有效循环包含 5 个状态，为**异步五进制计数器**；3 个无效状态 `100`、`101`、`111` 均在 1 个时钟脉冲内进入有效循环，因此电路**能自启动**。"
    },
    {
      "id": "past-2020s-15",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 大题 六",
      "number": "大题 六",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "30"
      ],
      "stem": "（本题 10 分）用 74161 构成计数器：\n\n（1）利用 $\\overline{LD}$ 端构成有效状态为 $0001\\sim 0111$ 的 7 进制计数器；  \n（2）用 $\\overline{R}$ 端构成 9 进制计数器。\n\n> 原卷图 6 为单片 `74161` 逻辑符号：顶部输出 $Q_3 Q_2 Q_1 Q_0$，底部预置输入 $D_3 D_2 D_1 D_0$，左侧为使能端 $S_1, S_2$ 与上升沿时钟 $CP$，右侧为进位输出 $C$、低有效同步置数端 $\\overline{LD}$、低有效异步清零端 $\\overline{R}$。",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　\n（1）同步置数法：$D_3 D_2 D_1 D_0 = 0001$，$\\overline{LD} = \\overline{Q_2 Q_1 Q_0}$（接 3 输入与非门），$\\overline{R} = S_1 = S_2 = 1$；  \n（2）异步清零法：$\\overline{R} = \\overline{Q_3 Q_0}$（接 2 输入与非门），$\\overline{LD} = S_1 = S_2 = 1$。\n\n**解析**　\n1. **（1）利用 $\\overline{LD}$ 同步置数法构成 $0001\\sim 0111$ 七进制计数器**：\n   - 有效状态为 $0001 \\to 0010 \\to 0011 \\to 0100 \\to 0101 \\to 0110 \\to 0111$（共 7 个状态）。\n   - 因为 $\\overline{LD}$ 为**同步低有效置数**，应在末态 `0111` 时令 $\\overline{LD}=0$，使下一个 $CP\\uparrow$ 到来时同步回到初态 `0001`。\n   - 接法：并行预置端 $D_3=D_2=D_1=0,\\ D_0=1$；控制端 $\\overline{R}=1,\\ S_1=S_2=1$；用 3 输入与非门取 $Q_2, Q_1, Q_0$ 生成 $\\overline{LD} = \\overline{Q_2 Q_1 Q_0}$。\n   - 自启动校验：若误入 `0000`，下一拍递增至 `0001`；若误入 `1000~1111`，递增至 `1111` 时 $Q_2Q_1Q_0=111 \\implies \\overline{LD}=0$，下一拍置入 `0001`，故可自启动。\n2. **（2）利用 $\\overline{R}$ 异步清零法构成 9 进制计数器**：\n   - 有效状态为 $0000 \\sim 1000$（十进制 $0\\sim 8$，共 9 个状态）。\n   - 因为 $\\overline{R}$ 为**异步低有效清零**（一变低立即清零，不等待下一个时钟），必须对第 10 个过渡暂态 $S_9 = 1001_2$ 译码产生清零脉冲。\n   - 在 $0000 \\sim 1001$ 中，$1001$ 是首次同时出现 $Q_3=1$ 且 $Q_0=1$ 的状态，故用 2 输入与非门接 $Q_3, Q_0$ 得 $\\overline{R} = \\overline{Q_3 Q_0}$；其余控制端 $\\overline{LD}=1,\\ S_1=S_2=1$，$D_3\\sim D_0$ 任意（通常接地）。\n   - 自启动校验：误入 `1001, 1011, 1101, 1111` 立即清零回 `0000`；误入 `1010, 1100, 1110` 经 1 个 $CP\\uparrow$ 变为奇数态后立即清零回 `0000`，能自启动。"
    },
    {
      "id": "past-2020s-16",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 大题 七",
      "number": "大题 七",
      "type": "综合大题",
      "chapter": "ch5",
      "points": 12,
      "kps": [
        "26"
      ],
      "stem": "（本题 12 分）用 3 片 RAM2114（$1\\text{K}\\times 4$）组成图 7 所示电路。\n\n（1）分析图示电路存储器的容量是多少？  \n（2）写出每一片 RAM2114 的地址范围（用十六进制表示）；  \n（3）图示电路是对 RAM2114 进行字扩展？还是位扩展？或者是字位同时进行扩展？  \n（4）若要实现 $2\\text{K}\\times 8$ 的存储器，需要多少片 2114 芯片？图中 74138 译码器在译码时输出低电平有效。\n\n![图真题-21-RAM2114字扩展](./img/图真题-21-RAM2114字扩展.png)\n\n> **注意本卷引脚差异**：配图为 2020-2021 同结构卷（74138 接 $\\overline{Y_2},\\overline{Y_4},\\overline{Y_6}$）；**本卷（2019-2020）图 7 中，74138 低有效译码输出端实际接法为**：$\\overline{Y_1} \\to \\text{2114-1}$ 的 $\\overline{CE}$，$\\overline{Y_3} \\to \\text{2114-2}$ 的 $\\overline{CE}$，$\\overline{Y_5} \\to \\text{2114-3}$ 的 $\\overline{CE}$。其余连线相同：$A_{15}\\to \\overline{S_3}$、$A_{14}\\to \\overline{S_2}$、$A_{13}\\to S_1$；$A_{12}A_{11}A_{10}\\to A_2A_1A_0$；$A_9\\sim A_0$ 与 $D_3\\sim D_0$、$R/\\overline{W}$ 均并联接入三片 2114。",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　\n（1）存储器容量：**$3\\text{K}\\times 4$ 位**（共 $12288$ 位）；  \n（2）地址范围：`2114-1` 为 **`2400H ~ 27FFH`**，`2114-2` 为 **`2C00H ~ 2FFFH`**，`2114-3` 为 **`3400H ~ 37FFH`**；  \n（3）扩展方式：**字扩展**；  \n（4）实现 $2\\text{K}\\times 8$ 需要 **4 片** 2114。\n\n**解析**　\n1. **（1）容量**：3 片 $1\\text{K}\\times 4$ 的数据总线 $D_3\\sim D_0$ 并联（字长保持 4 位），由 74138 分时片选（字数相加），总容量 $= 3 \\times 1\\text{K} \\times 4 = 3\\text{K}\\times 4$ 位。\n2. **（2）十六进制地址范围**：\n   - 74138 使能有效条件：$S_1=A_{13}=1,\\ \\overline{S_2}=A_{14}=0,\\ \\overline{S_3}=A_{15}=0 \\implies A_{15}A_{14}A_{13} = 001$；\n   - 片内地址 $A_9\\sim A_0$ 在全 `0` 到全 `1` 之间变化（每片跨度 $2^{10}=0400\\text{H}$）；\n   - 逐片写出 16 位地址 $A_{15}\\cdots A_0$（每 4 位一组转十六进制）：\n\n| 芯片 | 片选引脚 | $A_{15}A_{14}A_{13}$ | $A_{12}A_{11}A_{10}$ | 16 位地址范围（二进制） | 十六进制地址范围 |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| `2114-1` | $\\overline{Y_1}$ | `001` | `001` | `0010 0100 0000 0000` ~ `0010 0111 1111 1111` | `2400H ~ 27FFH` |\n| `2114-2` | $\\overline{Y_3}$ | `001` | `011` | `0010 1100 0000 0000` ~ `0010 1111 1111 1111` | `2C00H ~ 2FFFH` |\n| `2114-3` | $\\overline{Y_5}$ | `001` | `101` | `0011 0100 0000 0000` ~ `0011 0111 1111 1111` | `3400H ~ 37FFH` |\n\n3. **（3）扩展方式**：数据位数不变（仍为 4 位），存储字数由 $1\\text{K}$ 扩为 $3\\text{K}$，属于**字扩展**。\n4. **（4）所需片数**：$\\dfrac{2\\text{K}\\times 8}{1\\text{K}\\times 4} = 2\\times 2 = 4$ 片（先 2 片位扩展成 $1\\text{K}\\times 8$，再 2 组字扩展成 $2\\text{K}\\times 8$）。"
    },
    {
      "id": "past-2020s-17",
      "paper": "2020s",
      "sourceGroup": "past",
      "source": "2019-2020 第二学期卷 · 大题 八",
      "number": "大题 八",
      "type": "综合大题",
      "chapter": "ch7",
      "points": 13,
      "kps": [
        "37",
        "36",
        "30"
      ],
      "stem": "（本题 13 分）由 555 定时器、3 线-8 线译码器 74138 和 4 位二进制加法计数器 74161 组成的时序信号产生电路如图 8 所示。\n\n1. 试问 555 定时器组成的是什么功能电路？计算 $v_{o1}$ 输出信号的周期；\n2. 试问 74161 组成什么功能电路？画出其完整的状态图；\n3. 画出图中 $v_{o1}$、$Q_3$、$Q_2$、$Q_1$、$Q_0$ 及 $L$ 的波形。\n\n![图真题-21-555加161加138综合](./img/图真题-21-555加161加138综合.png)\n\n> **注意本卷引脚差异**：配图为 2020-2021 同结构卷（顶部为三输入与非门接 $\\overline{Y_3},\\overline{Y_5},\\overline{Y_6}$）；**本卷（2019-2020）图 8 确切接法为**：\n> - 左侧 555：$V_{DD}=+5\\text{V}$，$R_1=1\\text{k}\\Omega$，$R_2=1\\text{k}\\Omega$，$C=0.1\\mu\\text{F}$，4 脚接 $+5\\text{V}$，5 脚经 $0.01\\mu\\text{F}$ 接地，3 脚输出 $v_{o1}$ 接 74161 的 $CP$；\n> - 下方 74161：$S_1=S_2=\\overline{R}=1$，进位端 $C$ 经非门接 $\\overline{LD}$，**并行预置数端 $D_3D_2D_1D_0 = 1011$**；\n> - 上方 74138：$\\overline{S_2}=\\overline{S_3}=0,\\ S_1=Q_3$，$A_2A_1A_0=Q_2Q_1Q_0$；**顶部为 2 输入与非门，两输入端接 $\\overline{Y_4}$ 和 $\\overline{Y_5}$，输出为 $L$**。",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　\n1. 555 组成**多谐振荡器**，输出周期 $T = (R_1+2R_2)C\\ln 2 \\approx \\mathbf{0.21\\text{ms}}$（精确值 $0.208\\text{ms}$）；  \n2. 74161 组成**同步五进制加法计数器**（有效状态 $1011 \\to 1100 \\to 1101 \\to 1110 \\to 1111 \\to 1011$，能自启动）；  \n3. 在有效循环 5 拍中，输出序列 $L$ 依次为 **`0, 1, 1, 0, 0`**（循环周期 $5T \\approx 1.05\\text{ms}$）。\n\n**解析**　\n1. **第一级：555 多谐振荡器**：\n   - 6、2 脚并联接定时电容 $C$，7 脚接 $R_1, R_2$ 之间，构成典型**多谐振荡器**（无稳态自激振荡）。\n   - 高电平脉宽：$t_{wH} = (R_1+R_2)C\\ln 2 \\approx 0.7\\times (1\\text{k}+1\\text{k})\\times 0.1\\mu\\text{F} = 0.14\\text{ms}$；\n   - 低电平脉宽：$t_{wL} = R_2 C\\ln 2 \\approx 0.7\\times 1\\text{k}\\times 0.1\\mu\\text{F} = 0.07\\text{ms}$；\n   - 振荡周期：$T = t_{wH}+t_{wL} = (R_1+2R_2)C\\ln 2 \\approx 0.7\\times 3\\text{k}\\Omega\\times 0.1\\mu\\text{F} = \\mathbf{0.21\\text{ms}}$（取 $\\ln 2\\approx 0.693$ 为 $0.208\\text{ms}$），占空比 $q = \\dfrac{2}{3}$。\n2. **第二级：74161 同步置数五进制计数器**：\n   - 74161 进位输出 $C = Q_3 Q_2 Q_1 Q_0\\cdot S_2$，故仅在状态 `1111` 时 $C=1 \\implies \\overline{LD}=\\overline{C}=0$；下一个 $v_{o1}\\uparrow$ 到来时，同步将预置数 $D_3D_2D_1D_0 = 1011$（十进制 11）置入计数器。\n   - 有效状态数 $M = 16 - 11 = 5$，构成**同步五进制加法计数器**。\n   - 完整状态图（含无效态 `0000 ~ 1010` 逐拍递增入环，**能自启动**）：\n\n```mermaid\nstateDiagram-v2\n    direction LR\n    0000 --> 0001\n    0001 --> 1010 : \"…逐拍递增…\"\n    1010 --> 1011\n    1011 --> 1100\n    1100 --> 1101\n    1101 --> 1110\n    1110 --> 1111\n    1111 --> 1011\n```\n\n3. **第三级：74138 译码输出 $L$ 与各点波形**：\n   - 有效循环内 $Q_3$ 恒为 `1`，结合 $\\overline{S_2}=\\overline{S_3}=0$，74138 使能 $S=Q_3\\cdot 1\\cdot 1=1$ 始终有效。\n   - 输出门：$L = \\overline{\\overline{Y_4}\\cdot\\overline{Y_5}} = Y_4 + Y_5$，即当 $Q_3=1$ 且 $Q_2Q_1Q_0$ 为 `100`（状态 `1100`）或 `101`（状态 `1101`）时 $L=1$，其余状态 $L=0$。\n   - 有效循环逐拍对照表与波形（以 `1011` 为起始拍，每个状态在 $v_{o1}\\uparrow$ 更新）：\n\n| 节拍 | $Q_3 Q_2 Q_1 Q_0$ | $Q_2Q_1Q_0$（译码号） | 有效低输出 | 输出 $L$ |\n| :---: | :---: | :---: | :---: | :---: |\n| 第 1 拍 | `1011` | `011` (3) | $\\overline{Y_3}=0$ | `0` |\n| 第 2 拍 | `1100` | `100` (4) | $\\overline{Y_4}=0$ | **`1`** |\n| 第 3 拍 | `1101` | `101` (5) | $\\overline{Y_5}=0$ | **`1`** |\n| 第 4 拍 | `1110` | `110` (6) | $\\overline{Y_6}=0$ | `0` |\n| 第 5 拍 | `1111` | `111` (7) | $\\overline{Y_7}=0$ | `0` |\n\n```text\nvo1 : _|‾‾|_|‾‾|_|‾‾|_|‾‾|_|‾‾|_|‾‾|_   (周期 T = 0.21 ms，高 2/3 低 1/3)\n       ↑1   ↑2   ↑3   ↑4   ↑5   ↑1\nQ3  : ‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾   (1, 1, 1, 1, 1)\nQ2  : _____/‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾\\____   (0, 1, 1, 1, 1)\nQ1  : ‾‾‾‾‾\\_________/‾‾‾‾‾‾‾‾‾‾‾‾‾‾   (1, 0, 0, 1, 1)\nQ0  : ‾‾‾‾‾\\____/‾‾‾‾\\____/‾‾‾‾‾‾‾‾‾   (1, 0, 1, 0, 1)\nL   : _____/‾‾‾‾‾‾‾‾‾\\______________   (0, 1, 1, 0, 0，周期 5T = 1.05 ms)\n```"
    },
    {
      "id": "past-2018f-01",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 填空 01",
      "number": "填空 01",
      "type": "填空题",
      "chapter": "ch1",
      "points": 1,
      "kps": [
        "01"
      ],
      "stem": "$(20)_{10} = (\\underline{\\qquad})_2 = (\\underline{\\qquad})_8$。",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　`10100`；`24`\n\n**解析**　按权展开 $20 = 16 + 4 = 2^4 + 2^2 = (10100)_2$；将二进制自右向左每 3 位分组 `010 100`，直接读出八进制 $(24)_8$（校验：$2\\times 8 + 4 = 20$）。"
    },
    {
      "id": "past-2018f-02",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 填空 02",
      "number": "填空 02",
      "type": "填空题",
      "chapter": "ch2",
      "points": 1,
      "kps": [
        "06"
      ],
      "stem": "已知某函数 $F = (\\overline{B} + \\overline{A + C\\overline{D}})(AB + \\overline{C\\overline{D}})$，该函数的反函数 $\\overline{F} = \\underline{\\qquad}$。",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　$B\\cdot\\overline{\\overline{A}(\\overline{C}+D)} + (\\overline{A}+\\overline{B})\\cdot\\overline{\\overline{C}+D}$（等价于 $B(A+C\\overline{D}) + (\\overline{A}+\\overline{B})C\\overline{D}$，进一步化简为 $AB + C\\overline{D}$）\n\n**解析**　\n1. **直接用反演定理**（$\\cdot\\leftrightarrow +$、原变量 $\\leftrightarrow$ 反变量、保留运算优先级与**长非号不动**）：\n   $$\\overline{F} = B\\cdot\\overline{\\overline{A}(\\overline{C}+D)} + (\\overline{A}+\\overline{B})\\cdot\\overline{\\overline{C}+D}$$\n2. **用摩根定律校验并化简**：\n   $$\\overline{F} = \\overline{\\overline{B} + \\overline{A+C\\overline{D}}} + \\overline{AB + \\overline{C\\overline{D}}} = B(A + C\\overline{D}) + (\\overline{A}+\\overline{B})C\\overline{D}$$\n   展开合并：$AB + BC\\overline{D} + \\overline{B}C\\overline{D} + \\overline{A}C\\overline{D} = AB + C\\overline{D}$。考试直接填反演定理形式或摩根展开形式均得分。"
    },
    {
      "id": "past-2018f-03",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 填空 03",
      "number": "填空 03",
      "type": "填空题",
      "chapter": "ch3",
      "points": 1,
      "kps": [
        "14"
      ],
      "stem": "三态输出门能输出 0、1 和 $\\underline{\\qquad}$ 三种状态。",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　高阻态（高阻抗状态 / 禁止态）\n\n**解析**　三态门（TSL）除正常的逻辑低电平 `0` 和逻辑高电平 `1` 外，当使能端无效时输出级上下管同时截止，对外呈现极高阻抗，称为**高阻态**（常记为 `Z` 态），可用于挂接公共总线。"
    },
    {
      "id": "past-2018f-04",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 填空 04",
      "number": "填空 04",
      "type": "填空题",
      "chapter": "ch7",
      "points": 1,
      "kps": [
        "34"
      ],
      "stem": "555 定时器的最基本应用有单稳态电路、$\\underline{\\qquad}$ 和无稳态（振荡）电路。",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　施密特触发器（施密特触发电路）\n\n**解析**　555 定时器的三大基本典型电路为：施密特触发器（波形整形/滞回比较）、单稳态触发器（定时/延时）和多谐振荡器（无稳态自激振荡）。"
    },
    {
      "id": "past-2018f-05",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 填空 05",
      "number": "填空 05",
      "type": "填空题",
      "chapter": "ch5",
      "points": 1,
      "kps": [
        "25"
      ],
      "stem": "一个 10 位地址码、8 位输出的 ROM，其存储容量为 $\\underline{\\qquad}$。",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　$1024\\times 8$ 位（即 $1\\text{K}\\times 8$ 位，或 $8192$ 位 / $1\\text{KB}$）\n\n**解析**　存储容量 $= 2^{\\text{地址位数}}\\times\\text{数据输出位数} = 2^{10}\\times 8 = 1024\\times 8$ 位（$1\\text{K}\\times 8$ 位）。"
    },
    {
      "id": "past-2018f-06",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 填空 06",
      "number": "填空 06",
      "type": "填空题",
      "chapter": "ch4",
      "points": 1,
      "kps": [
        "16",
        "23"
      ],
      "stem": "组合逻辑电路由各种 $\\underline{\\qquad}$ 组成；而时序逻辑电路由具有反馈环节的基本单元 $\\underline{\\qquad}$ 组成。",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　逻辑门（门电路）；触发器\n\n**解析**　组合逻辑电路不含记忆元件与反馈回路，由各种基本**逻辑门**组成；时序逻辑电路具有记忆功能，其最基本的存储与反馈单元是**触发器**。"
    },
    {
      "id": "past-2018f-07",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 填空 07",
      "number": "填空 07",
      "type": "填空题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "25"
      ],
      "stem": "将一个包含有 32768 个基本存储单元的存储电路设计 16 位为一个字节的 ROM。该 ROM 有 $\\underline{\\qquad}$ 根数据读出线。",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　`16`\n\n**解析**　每个存储单元（字）的字长为 16 位，每次读出并行输出 16 位数据，故数据读出线共有 **16** 根。（提示：审清题干问的是数据线而不是地址线；若问地址线则是 $32768/16 = 2048 = 2^{11} \\implies 11$ 根。）"
    },
    {
      "id": "past-2018f-08",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 填空 08",
      "number": "填空 08",
      "type": "填空题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "12"
      ],
      "stem": "在 TTL 门电路的一个输入端与地之间接一个 $10\\text{K}\\Omega$ 电阻，则相当于在该输入端输入 $\\underline{\\qquad}$ 电平。",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　高（逻辑 `1`）\n\n**解析**　TTL 门典型开门电阻 $R_{\\text{on}} \\approx 2.5\\sim 3\\text{k}\\Omega$、关门电阻 $R_{\\text{off}} \\approx 0.7\\sim 0.9\\text{k}\\Omega$。由于所接接地电阻 $10\\text{k}\\Omega > R_{\\text{on}}$，输入端流出电流在其上的压降已超过高电平阈值，故等效于接**高电平**（逻辑 `1`）。"
    },
    {
      "id": "past-2018f-09",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 判断 01",
      "number": "判断 01",
      "type": "判断题",
      "chapter": "ch7",
      "points": 1,
      "kps": [
        "35"
      ],
      "stem": "单稳态触发器可用于整形延时。（　）",
      "options": [
        "正确（√）",
        "错误（×）"
      ],
      "correct": 0,
      "solution": "**整理参考**　√（正确）\n\n**解析**　单稳态触发器每受一次有效触发就输出一个宽度固定（仅由 $R,C$ 决定）的矩形脉冲，典型应用正是脉冲整形、定时与延时。"
    },
    {
      "id": "past-2018f-10",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 判断 02",
      "number": "判断 02",
      "type": "判断题",
      "chapter": "ch8",
      "points": 1,
      "kps": [
        "39"
      ],
      "stem": "A-D 转换器的位数越多，分辨率越高。（　）",
      "options": [
        "正确（√）",
        "错误（×）"
      ],
      "correct": 0,
      "solution": "**整理参考**　√（正确）\n\n**解析**　$n$ 位 ADC 的分辨率为 $1/2^n$（或 $1/(2^n-1)$），位数越多，最低有效位（1 LSB）对应的最小电压步长越小，能分辨的模拟量变化越精细，分辨率越高。"
    },
    {
      "id": "past-2018f-11",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 判断 03",
      "number": "判断 03",
      "type": "判断题",
      "chapter": "ch3",
      "points": 1,
      "kps": [
        "13"
      ],
      "stem": "集电极开路门可实现线与。（　）",
      "options": [
        "正确（√）",
        "错误（×）"
      ],
      "correct": 0,
      "solution": "**整理参考**　√（正确）\n\n**解析**　集电极开路门（OC 门）输出端无内部上拉管，多个 OC 门输出直接并联并外接公共上拉电阻至电源即可实现线与逻辑。"
    },
    {
      "id": "past-2018f-12",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 判断 04",
      "number": "判断 04",
      "type": "判断题",
      "chapter": "ch5",
      "points": 1,
      "kps": [
        "23"
      ],
      "stem": "当 JK 触发器的 J、K 端同时为 1 时，则一定引起状态翻转。（　）",
      "options": [
        "正确（√）",
        "错误（×）"
      ],
      "correct": 1,
      "solution": "**整理参考**　×（错误）\n\n**解析**　JK 触发器为时钟同步受控触发器，只有当异步置位/清零端（$\\overline{S_D},\\overline{R_D}$）无效、且**有效时钟脉冲边沿到来**时，$J=K=1$ 才会引起状态翻转；缺少有效时钟沿或处于异步强置状态时不会翻转。"
    },
    {
      "id": "past-2018f-13",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 判断 05",
      "number": "判断 05",
      "type": "判断题",
      "chapter": "ch6",
      "points": 1,
      "kps": [
        "32"
      ],
      "stem": "移位寄存器不能存放数码，只能对数据进行移位操作。（　）",
      "options": [
        "正确（√）",
        "错误（×）"
      ],
      "correct": 1,
      "solution": "**整理参考**　×（错误）\n\n**解析**　移位寄存器既能存放（寄存）多位二进制数码，又能在时钟脉冲作用下将所存数码逐位左移或右移。"
    },
    {
      "id": "past-2018f-14",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 判断 06",
      "number": "判断 06",
      "type": "判断题",
      "chapter": "verilog",
      "points": 1,
      "kps": [
        "42",
        "27"
      ],
      "stem": "ROM 的门阵列或门阵列都是可编程的。（　）\n\n> 注：原卷漏印“与”字，本意为“ROM 的与门阵列和或门阵列都是可编程的”。",
      "options": [
        "正确（√）",
        "错误（×）"
      ],
      "correct": 1,
      "solution": "**整理参考**　×（错误）\n\n**解析**　ROM（含 PROM/EPROM 等）中**与阵列（地址译码器）固定、仅或阵列（存储矩阵）可编程**；与阵列和或阵列均可编程的器件是 **PLA**。"
    },
    {
      "id": "past-2018f-15",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 判断 07",
      "number": "判断 07",
      "type": "判断题",
      "chapter": "ch4",
      "points": 1,
      "kps": [
        "20"
      ],
      "stem": "二进制并行加法器中，采用先行进位的目的是简化电路结构。（　）",
      "options": [
        "正确（√）",
        "错误（×）"
      ],
      "correct": 1,
      "solution": "**整理参考**　×（错误）\n\n**解析**　先行进位（超前进位）通过并行逻辑电路直接由输入计算各位进位，目的是**消除逐位串行进位延迟、提高运算速度**，反而会增加电路复杂度而非简化结构。"
    },
    {
      "id": "past-2018f-16",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 判断 08",
      "number": "判断 08",
      "type": "判断题",
      "chapter": "ch6",
      "points": 1,
      "kps": [
        "33"
      ],
      "stem": "构成一个五进制计数器最少需要 5 个触发器。（　）",
      "options": [
        "正确（√）",
        "错误（×）"
      ],
      "correct": 1,
      "solution": "**整理参考**　×（错误）\n\n**解析**　由 $2^{n-1} < N \\le 2^n$，当 $N=5$ 时 $2^2 < 5 \\le 2^3$，最少只需 **3 个**触发器。"
    },
    {
      "id": "past-2018f-17",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 判断 09",
      "number": "判断 09",
      "type": "判断题",
      "chapter": "ch3",
      "points": 1,
      "kps": [
        "12"
      ],
      "stem": "CMOS 门电路的输入端悬空时相当于接逻辑 1。（　）",
      "options": [
        "正确（√）",
        "错误（×）"
      ],
      "correct": 1,
      "solution": "**整理参考**　×（错误）\n\n**解析**　TTL 门输入端悬空等效逻辑 `1`；而 CMOS 门输入阻抗极高，**严禁悬空**（悬空易感应静电导致电位漂移、功耗剧增甚至击穿栅极氧化层），不相当于接逻辑 `1`。"
    },
    {
      "id": "past-2018f-18",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 判断 10",
      "number": "判断 10",
      "type": "判断题",
      "chapter": "ch4",
      "points": 1,
      "kps": [
        "22"
      ],
      "stem": "引起组合电路中竞争与险象的原因是干扰信号。（　）",
      "options": [
        "正确（√）",
        "错误（×）"
      ],
      "correct": 1,
      "solution": "**整理参考**　×（错误）\n\n**解析**　组合逻辑电路中竞争冒险（险象）产生的根本原因是**实际逻辑门存在传输延迟时间**，使同一输入信号经不同路径到达输出门的时间存在先后差，而非外部干扰信号。"
    },
    {
      "id": "past-2018f-19",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 大题 三",
      "number": "大题 三",
      "type": "综合大题",
      "chapter": "ch2",
      "points": 12,
      "kps": [
        "09"
      ],
      "stem": "（各 4 分，共 12 分）用卡诺图法化简函数，写出它们的最简与或表达式。\n\n1. $Y_1 = \\overline{A}B\\overline{C} + AB\\overline{C} + ABC + \\overline{B}\\overline{C}D$ *(注：原卷印刷中 $\\overline{B}\\overline{C}$ 两短横相连似 $\\overline{BC}$，对应重大量历年高频母题 $\\overline{B}\\overline{C}D$)*\n2. $Y_2(A,B,C,D) = \\sum m(0,2,5,8,9)$，约束条件 $AB + BC = 0$\n3. $Y_3 = \\sum m(3,5,8,9,11,13,14) + \\sum d(0,15)$",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　\n1. $Y_1 = AB + B\\overline{C} + \\overline{C}D$；  \n2. $Y_2 = BD + A\\overline{C} + \\overline{A}\\overline{B}\\overline{D}$；  \n3. $Y_3 = B\\overline{C}D + ABC + \\overline{B}CD + A\\overline{B}\\overline{C}$。\n\n**解析**　均取 4 变量卡诺图（行 $AB = 00,01,11,10$；列 $CD = 00,01,11,10$）：\n1. **$Y_1$ 化简**：\n   - 填图 1 项：$\\overline{A}B\\overline{C}(m_4,m_5)$、$AB\\overline{C}(m_{12},m_{13})$、$ABC(m_{14},m_{15})$、$\\overline{B}\\overline{C}D(m_1,m_9)$。\n   - 画最大圈：\n     - `11` 整行 $(m_{12},m_{13},m_{15},m_{14}) \\implies AB$；\n     - $(m_4,m_5,m_{12},m_{13}) \\implies B\\overline{C}$；\n     - `01` 整列 $(m_1,m_5,m_{13},m_9) \\implies \\overline{C}D$。\n   - 得最简与-或式：$Y_1 = AB + B\\overline{C} + \\overline{C}D$。\n2. **$Y_2$ 化简**：\n   - 由约束 $AB+BC=0$ 得无关项：$AB=1 \\to m_{12},m_{13},m_{14},m_{15}$；$BC=1 \\to m_6,m_7,m_{14},m_{15}$，故 $\\sum d(6,7,12,13,14,15)$。\n   - 填图：$m_0,m_2,m_5,m_8,m_9$ 为 `1`，其余 `6,7,12,13,14,15` 为 `d`。\n   - 画最大圈：\n     - 4 格圈 $(m_5,m_7,m_{13},m_{15}) \\implies BD$；\n     - 4 格圈 $(m_8,m_9,m_{12},m_{13}) \\implies A\\overline{C}$；\n     - 2 格圈 $(m_0,m_2) \\implies \\overline{A}\\overline{B}\\overline{D}$。\n   - 得最简与-或式：$Y_2 = BD + A\\overline{C} + \\overline{A}\\overline{B}\\overline{D}$（注意最后一项是三变量各自取反相乘 $\\overline{A}\\overline{B}\\overline{D}$，不可错写成 $\\overline{ABD}$）。\n3. **$Y_3$ 化简**：\n   - 填图：$m_3,m_5,m_8,m_9,m_{11},m_{13},m_{14}$ 为 `1`；$m_0,m_{15}$ 为 `d`。\n   - 优先圈出本质蕴含项（每个仅有一种最大圈法）：\n     - $m_5$ 唯一圈 $(m_5,m_{13}) \\implies B\\overline{C}D$；\n     - $m_{14}$ 唯一圈 $(m_{14},m_{15}) \\implies ABC$；\n     - $m_3$ 唯一圈 $(m_3,m_{11}) \\implies \\overline{B}CD$。\n   - 剩余未覆盖的 1 项为 $m_8, m_9$，刚好合成 2 格圈 $(m_8,m_9) \\implies A\\overline{B}\\overline{C}$（$m_0$ 无需使用）。\n   - 得唯一最简与-或式：$Y_3 = B\\overline{C}D + ABC + \\overline{B}CD + A\\overline{B}\\overline{C}$。"
    },
    {
      "id": "past-2018f-20",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 大题 四",
      "number": "大题 四",
      "type": "综合大题",
      "chapter": "ch2",
      "points": 14,
      "kps": [
        "05",
        "13",
        "14"
      ],
      "stem": "（14 分）请根据题图和题表，完成以下要求：\n\n1. 按表 1 第 1 栏的要求，在图中完善 $F_1 \\sim F_5$ 的逻辑符号，并按图中的逻辑符号将 $F_6 \\sim F_7$ 的名称填入相应位置；\n2. 若 $ABCD = 1001$，将各输出值填入表 1 第 2 栏中。\n\n![图真题-19上-七门电路](./img/图真题-19上-七门电路.png)\n\n**表 1**\n\n| | $F_1$ | $F_2$ | $F_3$ | $F_4$ | $F_5$ | $F_6$ | $F_7$ |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| 1 | 与非门 | 或非门 | 异或门 | 同或门 | 与或非门 | | |\n| 2 | | | | | | | |",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　\n1. 符号完善：$F_1$ 框内填 `&`；$F_2$ 框内填 `≥1`；$F_3$ 框内填 `=1`；$F_4$ 框内填 `=1`（已有输出非圈）；$F_5$ 右下小框填 `&`、上方合框填 `≥1`。名称：$F_6$ 为**集电极开路（OC）与非门（线与）**；$F_7$ 为**三态输出与非门**。  \n2. $ABCD=1001$ 时各输出值：$F_1=1,\\ F_2=0,\\ F_3=1,\\ F_4=0,\\ F_5=0,\\ F_6=0,\\ F_7=0$。\n\n**解析**　代入 $A=1,\\ B=0,\\ C=0,\\ D=1$ 逐个计算：\n\n| 输出 | 器件名称与符号补充 | 逻辑表达式 | 代入 $ABCD=1001$ 计算结果 |\n| :---: | :---: | :---: | :---: |\n| $F_1$ | 与非门（框内填 `&`） | $\\overline{C\\cdot A}$ | $\\overline{0\\cdot 1} = \\mathbf{1}$ |\n| $F_2$ | 或非门（框内填 `≥1`） | $\\overline{D+B}$ | $\\overline{1+0} = \\mathbf{0}$ |\n| $F_3$ | 异或门（框内填 `=1`） | $C\\oplus A$ | $0\\oplus 1 = \\mathbf{1}$ |\n| $F_4$ | 同或门（框内填 `=1`，带非圈） | $D\\odot B = \\overline{D\\oplus B}$ | $\\overline{1\\oplus 0} = \\mathbf{0}$ |\n| $F_5$ | 与或非门（右下 `&`、上合框 `≥1`） | $\\overline{D\\cdot A + C\\cdot B}$ | $\\overline{1\\cdot 1 + 0\\cdot 0} = \\mathbf{0}$ |\n| $F_6$ | **OC 与非门（线与）** | $\\overline{A\\cdot D}\\cdot\\overline{A\\cdot C}$ | $\\overline{1\\cdot 1}\\cdot\\overline{1\\cdot 0} = 0\\cdot 1 = \\mathbf{0}$ |\n| $F_7$ | **三态输出与非门** | 使能端接 $A=1$（高有效工作），$\\overline{A\\cdot D}$ | $\\overline{1\\cdot 1} = \\mathbf{0}$ |"
    },
    {
      "id": "past-2018f-21",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 大题 五",
      "number": "大题 五",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 8,
      "kps": [
        "16"
      ],
      "stem": "（8 分）由与非门构成的某议案表决电路如图 1，其中 $A$、$B$、$C$、$D$ 表示四个人，同意时用 `1` 表示，$Z$ 为 `1` 时表示议案通过。\n\n（1）分析电路，说明共有几种情况能够使议案通过；  \n（2）分析 $A$、$B$、$C$、$D$ 中谁权力最大。\n\n![图真题-19上-议案表决](./img/图真题-19上-议案表决.png)",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　\n（1）$Z = AD + AC + BCD = \\sum m(7,9,10,11,13,14,15)$，共有 **7 种**情况能够使议案通过；  \n（2）**$A$ 权力最大**（等价加权表决 $3A + B + 2C + 2D \\ge 5$，权力顺序 $A > C = D > B$）。\n\n**解析**　\n1. **推导逻辑表达式**：前级三个与非门输出分别为 $\\overline{AD}$、$\\overline{AC}$、$\\overline{BCD}$，经后级三输入与非门化为与-或式：\n   $$Z = \\overline{\\overline{AD}\\cdot\\overline{AC}\\cdot\\overline{BCD}} = AD + AC + BCD$$\n2. **统计所有使 $Z=1$ 的组合**：\n   - 当 $A=1$ 时，$Z = C + D$：在 $(B,C,D)$ 的 8 种组合中仅 $C=D=0$（`1000`、`1100`）不通过，其余 **6 种**通过：`1001`（AD）、`1010`（AC）、`1011`（ACD）、`1101`（ABD）、`1110`（ABC）、`1111`（ABCD）。\n   - 当 $A=0$ 时，$Z = BCD$：仅 `0111`（BCD）**1 种**通过。\n   - 合计 $6 + 1 = \\mathbf{7}$ 种情况可使议案通过。\n3. **比较四人权力大小**：\n   - **$A$ 权力最大**：$A$ 只需与 $C$ 或 $D$ 中任意 1 人联合（共 2 人）即可通过；若 $A$ 反对，其余 3 人必须全部同意（`0111`）才能勉强通过。\n   - $C$、$D$ 地位完全对称，均需联合 $A$（2 人）或同时联合其余两人（3 人）方可通过；$B$ 即使联合 $A$（`1100`）也无法通过，权力最小。\n   - 用线性加权验证：令 $w_A=3,\\ w_C=w_D=2,\\ w_B=1$，通过阈值 $\\ge 5$，与全部 16 组真值完全一致，证实 **$A$ 权力最大**。"
    },
    {
      "id": "past-2018f-22",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 大题 六",
      "number": "大题 六",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 12,
      "kps": [
        "18"
      ],
      "stem": "（12 分）用集成二进制译码器 74LS138 和与非门构成全加器，要求填写全加器的真值表，输出函数的最小项表达式，并在译码器 74LS138 上连线、标注，完成全加器输出。\n\n**真值表**\n\n| $A_i$ | $B_i$ | $C_{i-1}$ | $S_i$ | $C_i$ |\n| :---: | :---: | :---: | :---: | :---: |\n| 0 | 0 | 0 | | |\n| 0 | 0 | 1 | | |\n| 0 | 1 | 0 | | |\n| 0 | 1 | 1 | | |\n| 1 | 0 | 0 | | |\n| 1 | 0 | 1 | | |\n| 1 | 1 | 0 | | |\n| 1 | 1 | 1 | | |\n\n> 原卷芯片符号说明：74LS138 顶部为低电平有效输出端 $\\overline{Y_0}\\sim\\overline{Y_7}$；底部左侧地址输入 $A_2\\leftarrow A_i,\\ A_1\\leftarrow B_i,\\ A_0\\leftarrow C_{i-1}$；底部右侧使能端为低有效 $\\overline{ST_B}$、$\\overline{ST_C}$ 和高有效 $ST_A$。",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　\n- $S_i = \\sum m(1,2,4,7) = \\overline{\\overline{Y_1}\\cdot\\overline{Y_2}\\cdot\\overline{Y_4}\\cdot\\overline{Y_7}}$；  \n- $C_i = \\sum m(3,5,6,7) = \\overline{\\overline{Y_3}\\cdot\\overline{Y_5}\\cdot\\overline{Y_6}\\cdot\\overline{Y_7}}$；  \n- 使能端接 $ST_A = 1$、$\\overline{ST_B}=\\overline{ST_C}=0$。\n\n**解析**　\n1. **补全全加器真值表**：\n\n| $A_i$ | $B_i$ | $C_{i-1}$ | 最小项编号 | 本位和 $S_i$ | 进位 $C_i$ |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| 0 | 0 | 0 | $m_0$ | 0 | 0 |\n| 0 | 0 | 1 | $m_1$ | 1 | 0 |\n| 0 | 1 | 0 | $m_2$ | 1 | 0 |\n| 0 | 1 | 1 | $m_3$ | 0 | 1 |\n| 1 | 0 | 0 | $m_4$ | 1 | 0 |\n| 1 | 0 | 1 | $m_5$ | 0 | 1 |\n| 1 | 1 | 0 | $m_6$ | 0 | 1 |\n| 1 | 1 | 1 | $m_7$ | 1 | 1 |\n\n2. **写出最小项表达式并改写为与非形式**（74LS138 输出 $\\overline{Y_k} = \\overline{m_k}$）：\n   $$S_i = \\sum m(1,2,4,7) = \\overline{A_i}\\overline{B_i}C_{i-1} + \\overline{A_i}B_i\\overline{C_{i-1}} + A_i\\overline{B_i}\\overline{C_{i-1}} + A_i B_i C_{i-1} = \\overline{\\overline{Y_1}\\cdot\\overline{Y_2}\\cdot\\overline{Y_4}\\cdot\\overline{Y_7}}$$\n   $$C_i = \\sum m(3,5,6,7) = \\overline{A_i}B_i C_{i-1} + A_i\\overline{B_i}C_{i-1} + A_i B_i\\overline{C_{i-1}} + A_i B_i C_{i-1} = \\overline{\\overline{Y_3}\\cdot\\overline{Y_5}\\cdot\\overline{Y_6}\\cdot\\overline{Y_7}}$$\n3. **74LS138 连线标注**：\n   - 使能端：$ST_A$ 接高电平 `1`（$V_{CC}$），$\\overline{ST_B}$ 与 $\\overline{ST_C}$ 接地 `0`（$\\text{GND}$）；\n   - 地址端：$A_2 = A_i,\\ A_1 = B_i,\\ A_0 = C_{i-1}$；\n   - 加两片 4 输入与非门：一片接 $\\overline{Y_1},\\overline{Y_2},\\overline{Y_4},\\overline{Y_7}$ 输出 $S_i$；另一片接 $\\overline{Y_3},\\overline{Y_5},\\overline{Y_6},\\overline{Y_7}$ 输出 $C_i$（参考同类标答连线图如下，图中 $S_1\\leftrightarrow ST_A,\\ \\overline{S_2}\\overline{S_3}\\leftrightarrow \\overline{ST_B}\\overline{ST_C}$）。\n\n![图真题-18A-74138全加器答](./img/图真题-18A-74138全加器答.png)"
    },
    {
      "id": "past-2018f-23",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 大题 七A",
      "number": "大题 七A",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 12,
      "kps": [
        "30"
      ],
      "stem": "（12 分）74LS161 功能表如表 2，请用置零（复位）法实现七进制加法计数器。要求：在 74LS161 上接线并适当标注，列出状态转换图，并判断该计数器能否实现自启动。\n\n> 原卷芯片符号说明：74LS161 顶部输出 $Q_3 Q_2 Q_1 Q_0$，底部预置输入 $D_3 D_2 D_1 D_0$，左侧为低有效异步清零端 $\\overline{C_R}$ 与使能端 $P, T$，右侧同步置数端 $\\overline{L_D}$ 已预接 `1`，时钟端 $CP$ 为上升沿触发。",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　异步清零反馈接 3 输入与非门 $\\overline{C_R} = \\overline{Q_2 Q_1 Q_0}$；控制端 $P=T=\\overline{L_D}=1$，$CP$ 接时钟；有效状态 `0000 ~ 0110`（过渡暂态 `0111` 立即清零），**能实现自启动**。\n\n**解析**　\n1. **确定暂态与清零反馈逻辑**：\n   - 置零法利用低电平有效的异步清零端 $\\overline{C_R}$（一变低即清零至 `0000`），有效计数状态为 `0000 ~ 0110`（共 7 个状态）。\n   - 当第 7 个 $CP\\uparrow$ 到来使计数器进入过渡暂态 $S_7 = 0111_2$ 时，必须立刻产生 $\\overline{C_R}=0$ 将计数器异步清零回 `0000`。\n   - 在 `0000 ~ 0111` 内，`0111` 是首次出现 $Q_2 Q_1 Q_0 = 111$ 的状态，故用一个 3 输入与非门实现：\n     $$\\overline{C_R} = \\overline{Q_2 Q_1 Q_0}$$\n   - 其余引脚接法：$P = 1,\\ T = 1$（接高电平），$\\overline{L_D} = 1$（保持原卷已接），$CP$ 接计数脉冲，$D_3\\sim D_0$ 任意（通常接地）。\n2. **完整状态转换图与自启动判别**（含所有 9 个无效态，虚线表示异步清零瞬间跳转）：\n\n```mermaid\nstateDiagram-v2\n    direction LR\n    0000 --> 0001\n    0001 --> 0010\n    0010 --> 0011\n    0011 --> 0100\n    0100 --> 0101\n    0101 --> 0110\n    0110 --> 0111 : \"CP↑(暂态)\"\n    0111 --> 0000 : \"异步清零\"\n    1000 --> 1001\n    1001 --> 1110 : \"…逐拍递增…\"\n    1110 --> 1111 : \"CP↑(暂态)\"\n    1111 --> 0000 : \"异步清零\"\n```\n\n- 无效态 `0111`、`1111` 满足 $Q_2 Q_1 Q_0 = 111 \\implies \\overline{C_R}=0$，立即异步清零进入 `0000`；\n- 无效态 `1000 ~ 1110` 逐拍递增至 `1111` 后立即异步清零进入 `0000`。\n- 所有无效状态均在有限时钟周期内回归有效循环，因此该计数器**能实现自启动**。"
    },
    {
      "id": "past-2018f-24",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 大题 七B",
      "number": "大题 七B",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 12,
      "kps": [
        "28"
      ],
      "stem": "（12 分，原卷重号“七”）已知时序电路如图 2 所示，假设触发器的初始状态均为“0”。\n\n① 分别列出触发器的驱动方程和输出方程；  \n② 画出在 `CP` 脉冲作用下 $Q_1$、$Q_2$ 和输出 $Z$ 的波形。\n\n![图真题-19上-双JK时序波形](./img/图真题-19上-双JK时序波形.png)",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　\n① 驱动方程：$J_1 = \\overline{X \\cdot \\overline{\\overline{Q_1}\\,\\overline{Q_2}}} = \\overline{X} + \\overline{Q_1}\\,\\overline{Q_2}$，$K_1 = 1$（悬空按高电平 `1`），$J_2 = K_2 = \\overline{Q_1}$；输出方程：$Z = \\overline{Q_1}\\,\\overline{Q_2}\\,\\text{CP}$。  \n② 该电路为可控 4/3 分频器（$X=0$ 时模 4，$X=1$ 时模 3）：$Z$ 仅在第 **1、5、8** 个 `CP` 脉冲期间输出正脉冲。\n\n**解析**　\n1. **① 驱动方程、输出方程与状态方程**（两触发器均为 `CP` 下降沿同步触发）：\n   - 顶部 2 输入与非门输出 $\\overline{\\overline{Q_1}\\,\\overline{Q_2}} = Q_1 + Q_2$；\n   - 左侧 2 输入与非门输出 $J_1 = \\overline{X\\cdot\\overline{\\overline{Q_1}\\,\\overline{Q_2}}} = \\overline{X(Q_1+Q_2)} = \\overline{X} + \\overline{Q_1}\\,\\overline{Q_2}$；\n   - $K_1$ 悬空（TTL 输入端悬空等效逻辑 `1`），故 $K_1 = 1$；\n   - 右侧触发器：$J_2 = K_2 = \\overline{Q_1}$；\n   - 右下角 3 输入与门（无非圈）输出：$Z = \\overline{Q_1}\\,\\overline{Q_2}\\,\\text{CP}$。\n   - 代入 JK 特性方程得同步状态方程（在 `CP` 下降沿更新）：\n     $$Q_1^{n+1} = J_1\\overline{Q_1^n} + \\overline{K_1}Q_1^n = (\\overline{X} + \\overline{Q_1^n}\\,\\overline{Q_2^n})\\overline{Q_1^n} = \\overline{Q_1^n}(\\overline{X}+\\overline{Q_2^n})$$\n     $$Q_2^{n+1} = \\overline{Q_1^n}\\,\\overline{Q_2^n} + Q_1^n Q_2^n = Q_1^n \\odot Q_2^n\\quad\\text{（即 }Q_1^n=0\\text{ 时 }Q_2\\text{ 翻转，}Q_1^n=1\\text{ 时保持）}$$\n2. **② 逐脉冲状态演化与波形分析**：\n   - 当 $X=0$ 时：$Q_1^{n+1}=\\overline{Q_1^n}$，$(Q_1 Q_2)$ 按 `00 → 11 → 01 → 10 → 00` 构成 4 进制循环（4 分频）；\n   - 当 $X=1$ 时：$Q_1^{n+1}=\\overline{Q_1^n}\\,\\overline{Q_2^n}$，$(Q_1 Q_2)$ 按 `00 → 11 → 01 → 00` 构成 3 进制循环（3 分频）；\n   - 因为触发器在 `CP` **下降沿**翻转，所以在第 $k$ 个 `CP` 脉冲高电平期间，$Q_1,Q_2$ 仍保持第 $k$ 个下降沿之前的现态；因此仅当该现态满足 $Q_1 Q_2 = 00$ 时，输出 $Z = \\overline{Q_1}\\,\\overline{Q_2}\\,\\text{CP}$ 才放行该 `CP` 正脉冲！\n   - 由原题波形图可见，$X$ 在前 5 个脉冲期间（含第 5 个下降沿）为 `0`，在第 5 个下降沿之后、第 6 个脉冲上升沿之前跳变为 `1` 并保持至第 9 个脉冲结束：\n\n| 脉冲序号 | 脉冲期 $X$ | 下降沿前现态 $(Q_1, Q_2)$ | 该脉冲期间输出 $Z$ | 下降沿后次态 $(Q_1^+, Q_2^+)$ |\n| :---: | :---: | :---: | :---: | :---: |\n| **CP 1** | 0 | `0, 0` | **输出正脉冲 (1)** | `1, 1` |\n| **CP 2** | 0 | `1, 1` | `0` | `0, 1` |\n| **CP 3** | 0 | `0, 1` | `0` | `1, 0` |\n| **CP 4** | 0 | `1, 0` | `0` | `0, 0` |\n| **CP 5** | 0 | `0, 0` | **输出正脉冲 (1)** | `1, 1` |\n| **CP 6** | 1 | `1, 1` | `0` | `0, 1` |\n| **CP 7** | 1 | `0, 1` | `0` | `0, 0` |\n| **CP 8** | 1 | `0, 0` | **输出正脉冲 (1)** | `1, 1` |\n| **CP 9** | 1 | `1, 1` | `0` | `0, 1` |\n\n```text\nCP : __|‾|__|‾|__|‾|__|‾|__|‾|__|‾|__|‾|__|‾|__|‾|__\n        1↓   2↓   3↓   4↓   5↓   6↓   7↓   8↓   9↓\nX  : _________________________/‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾\nQ1 : 0___/‾‾‾‾\\____/‾‾‾‾\\____/‾‾‾‾\\__________/‾‾‾‾\\_\nQ2 : 0___/‾‾‾‾‾‾‾‾‾\\_________/‾‾‾‾‾‾‾‾‾\\_____/‾‾‾‾‾‾\nZ  : __|‾|_________________|‾|____________|‾|_______\n       (1)                 (5)            (8)\n```"
    },
    {
      "id": "past-2018f-25",
      "paper": "2018f",
      "sourceGroup": "past",
      "source": "2018-2019 第一学期卷 · 大题 八",
      "number": "大题 八",
      "type": "综合大题",
      "chapter": "ch7",
      "points": 10,
      "kps": [
        "34"
      ],
      "stem": "（10 分）试用 CC7555 定时器构成施密特触发器。已知电源电压为 $9\\text{V}$，两个触发电平分别为 $3\\text{V}$、$6\\text{V}$。要求：\n\n1. 在定时器（图 3）上完善电路；\n2. 已知输入波形 $u_i$，画出输出波形 $u_o$。\n\n![图真题-19-CC7555施密特](./img/图真题-19-CC7555施密特.png)",
      "options": [],
      "correct": null,
      "solution": "**整理参考**　\n1. 电路完善：脚 `8`（$V_{CC}$）与脚 `4`（$\\overline{R_d}$）同接 $+9\\text{V}$；脚 `1`（$\\text{GND}$）接地；脚 `6`（$\\text{TH}$）与脚 `2`（$\\overline{\\text{TL}}$）短接作为输入端接 $u_i$；脚 `5`（$\\text{CV}$）经 $0.01\\mu\\text{F}$ 滤波电容接地（或悬空）；脚 `7`（$\\text{DIS}$）悬空；脚 `3` 输出 $u_o$。  \n2. $u_o$ 为反相矩形波（高电平 $9\\text{V}$、低电平 $0\\text{V}$）：$u_i$ 上升越过 $V_{T+}=6\\text{V}$ 时 $u_o$ 由 $9\\text{V}\\to 0\\text{V}$；$u_i$ 下降越过 $V_{T-}=3\\text{V}$ 时 $u_o$ 由 $0\\text{V}\\to 9\\text{V}$。\n\n**解析**　\n1. **阈值核验与连线设计**：\n   - CC7555 内部由三个等值分压电阻构成电压比较器基准，当脚 `5`（$\\text{CV}$）不外接偏置电压（仅接 $0.01\\mu\\text{F}$ 抗干扰电容接地）时，默认阈值为：\n     $$V_{T+} = \\frac{2}{3} V_{CC} = \\frac{2}{3}\\times 9\\text{V} = 6\\text{V},\\qquad V_{T-} = \\frac{1}{3} V_{CC} = \\frac{1}{3}\\times 9\\text{V} = 3\\text{V}$$\n     回差电压 $\\Delta V_T = V_{T+} - V_{T-} = 3\\text{V}$，恰好满足题目要求，无需外加控制电压。\n   - 将脚 `6`（$\\text{TH}$）与脚 `2`（$\\overline{\\text{TL}}$）相连作为输入 $u_i$，脚 `8`、脚 `4` 接 $+9\\text{V}$，脚 `1` 接地，脚 `7` 悬空，脚 `3` 输出 $u_o$，即构成**反相施密特触发器**（CMOS 型 CC7555 输出满幅 $U_{OH}\\approx 9\\text{V},\\ U_{OL}\\approx 0\\text{V}$）。\n2. **逐段绘制输出波形 $u_o$**（设三角波周期为 $T$，每周期 $[0,T/2]$ 由 $0\\text{V}$ 线性升至 $9\\text{V}$，$[T/2,T]$ 线性降至 $0\\text{V}$）：\n   - $t=0$：$u_i=0\\text{V}<3\\text{V} \\implies u_o = 9\\text{V}$；\n   - $t = \\frac{1}{3}T$：$u_i$ 上升至 $V_{T+}=6\\text{V} \\implies u_o$ 立即下跳为 $0\\text{V}$，此后 $u_i$ 升至 $9\\text{V}$ 再降至 $3\\text{V}$ 期间保持 $0\\text{V}$；\n   - $t = \\frac{5}{6}T$：$u_i$ 下降至 $V_{T-}=3\\text{V} \\implies u_o$ 立即上跳为 $9\\text{V}$，并一直保持至第 2 周期 $u_i$ 再次上升到 $6\\text{V}$（$t = \\frac{4}{3}T$）；\n   - $t = \\frac{4}{3}T$：$u_o$ 下跳为 $0\\text{V}$；$t = \\frac{11}{6}T$：$u_o$ 上跳回 $9\\text{V}$ 并保持至 $2T$。\n\n```text\nui : 0 -> 6V(T/3) -> 9V(T/2) -> 3V(5T/6) -> 0V(T) -> 6V(4T/3) -> 9V(3T/2) -> 3V(11T/6) -> 0V(2T)\nuo : ‾‾‾‾‾‾‾\\______________/‾‾‾‾‾‾‾‾‾‾‾‾‾‾\\______________/‾‾‾‾‾‾‾\n     9V     ↓0V           ↑9V            ↓0V           ↑9V\n            (6V↑)         (3V↓)          (6V↑)         (3V↓)\n```"
    },
    {
      "id": "past-2018s-01",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 单选 01",
      "number": "单选 01",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "01",
        "03"
      ],
      "stem": "下列四个数中，与十进制数 $(163)_{10}$ 不相等的是（　）。",
      "options": [
        "$(\\text{A3})_{16}$",
        "$(10100011)_2$",
        "$(000101100011)_{8421\\text{BCD}}$",
        "$(205)_8$"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　逐项换算为十进制核对：\n- A：$(\\text{A3})_{16} = 10 \\times 16 + 3 = 163$；\n- B：$(10100011)_2 = 128 + 32 + 2 + 1 = 163$；\n- C：$(0001\\ 0110\\ 0011)_{8421\\text{BCD}}$ 按每 4 位对应十进制数位为 $1, 6, 3$，即 $(163)_{10}$；\n- D：$(205)_8 = 2 \\times 8^2 + 0 \\times 8 + 5 = 133 \\neq 163$（$(163)_{10}$ 对应的八进制应为 $(243)_8$）。"
    },
    {
      "id": "past-2018s-02",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 单选 02",
      "number": "单选 02",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "04"
      ],
      "stem": "若在编码器中有 60 个编码对象，则要求输出二进制代码最小位数为（　）位。",
      "options": [
        "5",
        "6",
        "10",
        "50"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　对 $N$ 个对象进行二进制编码，所需最少位数 $n$ 满足 $2^{n-1} < N \\le 2^n$。因为 $2^5 = 32 < 60 \\le 64 = 2^6$，所以最少需要 $6$ 位二进制代码。"
    },
    {
      "id": "past-2018s-03",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 单选 03",
      "number": "单选 03",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "16",
        "32"
      ],
      "stem": "在下列逻辑部件中，不属于组合逻辑部件的是（　）。",
      "options": [
        "译码器",
        "编码器",
        "全加器",
        "寄存器"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　译码器、编码器、全加器的输出仅取决于当前输入，不含记忆元件，均属于组合逻辑部件；寄存器由触发器构成，具有存储记忆功能，属于时序逻辑部件。"
    },
    {
      "id": "past-2018s-04",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 单选 04",
      "number": "单选 04",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "06"
      ],
      "stem": "若逻辑表达式 $F = \\overline{A \\cdot B + C}$，则下列表达式中与 $F$ 功能相同的是（　）。",
      "options": [
        "$\\overline{A} \\cdot \\overline{B} + \\overline{C}$",
        "$\\overline{A} \\cdot \\overline{B} \\cdot \\overline{C}$",
        "$\\overline{A \\cdot B} \\cdot \\overline{C}$",
        "$\\overline{A \\cdot B} + \\overline{C}$"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　把 $A \\cdot B$ 视作一个整体，对最外层长非号应用摩根定理 $\\overline{X + Y} = \\overline{X} \\cdot \\overline{Y}$，直接得：\n$$F = \\overline{A \\cdot B + C} = \\overline{A \\cdot B} \\cdot \\overline{C}$$\n若进一步展开则为 $(\\overline{A} + \\overline{B}) \\cdot \\overline{C}$，不能错写成 A 或 B。"
    },
    {
      "id": "past-2018s-05",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 单选 05",
      "number": "单选 05",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "11"
      ],
      "stem": "已知某 TTL 门电路的输出端最大灌电流负载能力为 $4\\text{ mA}$，最大拉电流负载能力为 $2\\text{ mA}$。其输入端低电平的输入最大电流为 $-1\\text{ mA}$（流出输入端），输入端高电平时的输入最大电流为 $0.1\\text{ mA}$（流入输入端），该门电路的扇出系数为（　）。",
      "options": [
        "40",
        "4",
        "20",
        "2"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　分别计算低电平输出（灌电流）与高电平输出（拉电流）两种状态下的扇出数，再取较小值：\n- 低电平扇出数：$N_L = \\dfrac{I_{OL\\max}}{|I_{IL\\max}|} = \\dfrac{4\\text{ mA}}{1\\text{ mA}} = 4$；\n- 高电平扇出数：$N_H = \\dfrac{I_{OH\\max}}{I_{IH\\max}} = \\dfrac{2\\text{ mA}}{0.1\\text{ mA}} = 20$；\n- 扇出系数：$N = \\min(N_L, N_H) = \\min(4, 20) = 4$。"
    },
    {
      "id": "past-2018s-06",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 单选 06",
      "number": "单选 06",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "23",
        "28"
      ],
      "stem": "下列描述不正确的是（　）。",
      "options": [
        "触发器具有两种状态，当 $\\overline{Q} = 1, Q = 0$ 时触发器处于 1 态。",
        "时序电路通常存在状态循环。",
        "异步时序电路的响应速度要比同步时序电路的响应速度快。",
        "边沿触发器具有前沿触发和后沿触发两种方式，抗干扰能力强。"
      ],
      "correct": 0,
      "solution": "**参考答案**　A 或 C（原卷印刷双错项）\n\n**解析**　本题 A、C 两项均不正确：\n- **A 项错**：触发器的逻辑状态以原端 $Q$ 定义，$Q = 1, \\overline{Q} = 0$ 为 1 态，而 $Q = 0, \\overline{Q} = 1$ 为 **0 态**（对照 2015-2016 A 卷单选 08 可见，原题本意应印为“当 $Q=1, \\overline{Q}=0$ 时处于 1 态”，本卷排版把 $Q$ 与 $\\overline{Q}$ 写反了；原卷 PDF 答案称 A 错在“触发器分上升/下降沿不全面”系牵强解释）；\n- **C 项错**：同步时序电路各触发器由同一时钟并行触发，翻转延迟仅为一个触发器延迟；异步时序电路需逐级串行触发，级联延迟累加，因此**同步时序电路的响应速度更快**。"
    },
    {
      "id": "past-2018s-07",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 单选 07",
      "number": "单选 07",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "11"
      ],
      "stem": "和 TTL 电路相比，CMOS 电路最突出的优点在于（　）。",
      "options": [
        "可靠性高",
        "抗干扰能力强",
        "速度快",
        "功耗低"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　CMOS 门采用互补推挽结构，静态时上下管总有一方截止，静态功耗仅为微瓦级，远低于双极型 TTL 门电路，这是其最突出的优点。"
    },
    {
      "id": "past-2018s-08",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 单选 08",
      "number": "单选 08",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "19"
      ],
      "stem": "十六路数据选择器的地址输入（即选择控制）端有（　）个。",
      "options": [
        "16",
        "2",
        "4",
        "8"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　数据选择器的输入路数 $M$ 与地址选择端个数 $n$ 满足 $M = 2^n$。由 $2^n = 16$ 得 $n = 4$。"
    },
    {
      "id": "past-2018s-09",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 单选 09",
      "number": "单选 09",
      "type": "单选题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "34"
      ],
      "stem": "将三角波变换为矩形波，需选用（　）。",
      "options": [
        "多谐振荡器",
        "施密特触发器",
        "双稳态触发器\n*(注：原卷仅印出 A、B、C 三个选项)*"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　施密特触发器具有滞回传输特性（回差电压 $\\Delta V_T = V_{T+} - V_{T-}$），可将缓慢变化的正弦波、三角波等非矩形波形整形为边沿陡峭的矩形波；多谐振荡器用于无外加输入时自激产生矩形波。"
    },
    {
      "id": "past-2018s-10",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 单选 10",
      "number": "单选 10",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "39"
      ],
      "stem": "有一 A/D 转换器，其输入和输出有理想的线性关系。当分别输入 $0\\text{ V}$ 和 $5\\text{ V}$ 电压时，输出的数字量为 $00\\text{H}$ 和 $\\text{FFH}$，可求得当输入 $2\\text{ V}$ 电压时，电路输出的数字量为（　）。",
      "options": [
        "$80\\text{H}$",
        "$67\\text{H}$",
        "$66\\text{H}$",
        "$5\\text{FH}$"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　满量程数字量 $(\\text{FF})_{16} = 255$，由理想线性比例关系：\n$$D = \\frac{2\\text{ V}}{5\\text{ V}} \\times 255 = 102 = 6 \\times 16 + 6 = (66)_{16} = 66\\text{H}$$"
    },
    {
      "id": "past-2018s-11",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 大题 二",
      "number": "大题 二",
      "type": "综合大题",
      "chapter": "ch2",
      "points": 12,
      "kps": [
        "08",
        "09"
      ],
      "stem": "（本题 12 分）化简下列两个函数，写出它们的最简与或表达式。\n\n1. $Y_1 = \\overline{A}B\\overline{C} + AB\\overline{C} + ABC + \\overline{B}\\,\\overline{C}D$\n2. $\\begin{cases} Y_2(A,B,C,D) = \\sum m(0,2,5,8,9), \\\\ AB + BC = 0 \\end{cases}$ *(注：A 卷漏印自变量 $D$，以 B 卷为准)*",
      "options": [],
      "correct": null,
      "solution": "**参考答案**\n1. $Y_1 = B\\overline{C} + AB + \\overline{C}D$\n2. $Y_2 = BD + A\\overline{C} + \\overline{A}\\,\\overline{B}\\,\\overline{D}$\n\n**解析**\n1. **公式法化简 $Y_1$**：\n   $$Y_1 = (\\overline{A} + A)B\\overline{C} + ABC + \\overline{B}\\,\\overline{C}D = B\\overline{C} + ABC + \\overline{B}\\,\\overline{C}D$$\n   由吸收律 $B\\overline{C} + ABC = B(\\overline{C} + AC) = B\\overline{C} + AB$，再合并 $B\\overline{C} + \\overline{B}\\,\\overline{C}D = \\overline{C}(B + \\overline{B}D) = B\\overline{C} + \\overline{C}D$，得：\n   $$Y_1 = B\\overline{C} + AB + \\overline{C}D$$\n   *(注：原卷扫描件末项 $\\overline{B}\\,\\overline{C}$ 两短非号紧邻易误看成长非号 $\\overline{BC}$；若按长非号 $\\overline{BC}D = \\overline{B}D + \\overline{C}D$ 展开，则 $Y_1 = B\\overline{C} + AB + \\overline{B}D + \\overline{C}D = B\\overline{C} + AB + \\overline{B}D$。本题标准答案按两短非号 $\\overline{B}\\,\\overline{C}D$ 给出。)*\n\n2. **卡诺图化简 $Y_2$**：\n   由约束 $AB + BC = 0$ 得 $AB = 0$（对应 $m_{12}, m_{13}, m_{14}, m_{15}$）且 $BC = 0$（对应 $m_6, m_7, m_{14}, m_{15}$），故无关项为 $\\sum d(6,7,12,13,14,15)$。\n\n   | $AB \\backslash CD$ | 00 | 01 | 11 | 10 |\n   | :---: | :---: | :---: | :---: | :---: |\n   | **00** | **1** | 0 | 0 | **1** |\n   | **01** | 0 | **1** | $\\times$ | $\\times$ |\n   | **11** | $\\times$ | $\\times$ | $\\times$ | $\\times$ |\n   | **10** | **1** | **1** | 0 | 0 |\n\n   画圈合并：\n   - 圈 $m_5, m_7, m_{13}, m_{15}$（4 格）得 $BD$；\n   - 圈 $m_8, m_9, m_{12}, m_{13}$（4 格）得 $A\\overline{C}$；\n   - 圈 $m_0, m_2$（2 格）得 $\\overline{A}\\,\\overline{B}\\,\\overline{D}$。\n\n   合并得唯一最简与或式：$Y_2 = BD + A\\overline{C} + \\overline{A}\\,\\overline{B}\\,\\overline{D}$。"
    },
    {
      "id": "past-2018s-12",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 大题 三",
      "number": "大题 三",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 13,
      "kps": [
        "17"
      ],
      "stem": "（本题 13 分）人类有四种基本血型：A、B、AB、O 型。输血者与受血者的血型必须符合下述原则：O 型血可以输给任意血型的人，但 O 型血只能接受 O 型血；AB 型血只能输给 AB 型，但 AB 型能接受所有血型；A 型血能输给 A 型和 AB 型，但只能接受 A 型或 O 型血；B 型血能输给 B 型和 AB 型，但只能接受 B 型或 O 型血。试用与非门设计一个检验输血者与受血者血型是否符合上述规定的逻辑电路。如果输血者与受血者的血型符合规定，电路输出“1”（提示：电路只需要四个输入端。它们组成一组二进制代码，每组代码代表一对输血—受血的血型对）。\n\n![图HW4-22-血型关系](./img/图HW4-22-血型关系.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**\n- **方案一（按原卷编码 $A=00, B=01, AB=10, O=11$，已订正印误）**：\n  $$F = ab + c\\overline{d} + b\\overline{c}d + \\overline{a}\\,\\overline{b}\\,\\overline{d} = \\overline{\\overline{ab} \\cdot \\overline{c\\overline{d}} \\cdot \\overline{b\\overline{c}d} \\cdot \\overline{\\overline{a}\\,\\overline{b}\\,\\overline{d}}}$$\n- **方案二（推荐·最优抗原编码 $O=00, B=01, A=10, AB=11$）**：\n  $$F = \\overline{a\\overline{c}} \\cdot \\overline{b\\overline{d}} = \\overline{\\overline{\\overline{a\\overline{c}} \\cdot \\overline{b\\overline{d}}}}$$\n\n**解析**　设输血者血型代码为 $ab$，受血者血型代码为 $cd$，符合输血原则时 $F = 1$。\n\n**1. 沿用原卷编码的推导与勘误**（$A=00, B=01, AB=10, O=11$）：\n- $ab = 00$（A 型）仅可输给 $00, 10$；\n- $ab = 01$（B 型）仅可输给 $01, 10$；\n- $ab = 10$（AB 型）仅可输给 $10$；\n- $ab = 11$（O 型）可输给任意 $00, 01, 10, 11$。\n\n卡诺图如下：\n\n| $ab \\backslash cd$ | 00 | 01 | 11 | 10 |\n| :---: | :---: | :---: | :---: | :---: |\n| **00** | **1** | 0 | 0 | **1** |\n| **01** | 0 | **1** | 0 | **1** |\n| **11** | **1** | **1** | **1** | **1** |\n| **10** | 0 | 0 | 0 | **1** |\n\n圈出 4 个质蕴含项：第 3 行（4 格）得 $ab$；第 4 列（4 格）得 $c\\overline{d}$；$(00,00)$ 与 $(00,10)$ 得 $\\overline{a}\\,\\overline{b}\\,\\overline{d}$；$(01,01)$ 与 $(11,01)$ 得 **$b\\overline{c}d$**。\n\n- **原卷勘误**：原卷答案（P63）将第三项错印为 $\\overline{b}cd$（且 P64 逻辑图第 3 个与非门也误接了 $\\overline{b}$），实际上格 $(01,01)$ 与 $(11,01)$ 均满足 $b=1, c=0, d=1$，正确项必为 **$b\\overline{c}d$**！\n\n**2. 最优抗原编码（强烈推荐，门数减半）**：\n令高位表示“含 A 抗原”、低位表示“含 B 抗原”：$O=00,\\ B=01,\\ A=10,\\ AB=11$。\n输血兼容当且仅当“输血者含有的抗原，受血者也必须含有”，即 $(a=1 \\Rightarrow c=1)$ 且 $(b=1 \\Rightarrow d=1)$，故：\n$$F = (\\overline{a} + c)(\\overline{b} + d) = \\overline{a\\overline{c} + b\\overline{d}} = \\overline{a\\overline{c}} \\cdot \\overline{b\\overline{d}}$$\n用与非门实现仅需：两只非门求 $\\overline{c}, \\overline{d}$，两只 2 输入与非门求 $G_1=\\overline{a\\overline{c}}$、$G_2=\\overline{b\\overline{d}}$，再经一只 2 输入与非门和反相器得 $F = \\overline{\\overline{G_1 \\cdot G_2}}$，结构远比方案一简洁。"
    },
    {
      "id": "past-2018s-13",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 大题 四",
      "number": "大题 四",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 12,
      "kps": [
        "18"
      ],
      "stem": "（本题 12 分）试用一片 3 线-8 线译码器 74138（地址端 $A \\to A_2, B \\to A_1, C \\to A_0$，使能端 $S_1, \\overline{S_2}, \\overline{S_3}$，低有效输出 $\\overline{Y_0} \\sim \\overline{Y_7}$）和与非门同时实现下列函数：\n\n1. $Y = A \\oplus B \\oplus C$\n2. $Z = AB + BC + AC$",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　使能端接 $S_1 = 1,\\ \\overline{S_2} = \\overline{S_3} = 0$；地址端接 $A_2 A_1 A_0 = ABC$；输出：\n$$Y = \\overline{\\overline{Y_1}\\,\\overline{Y_2}\\,\\overline{Y_4}\\,\\overline{Y_7}}, \\qquad Z = \\overline{\\overline{Y_3}\\,\\overline{Y_5}\\,\\overline{Y_6}\\,\\overline{Y_7}}$$\n\n**解析**　74138 在 $S_1 = 1,\\ \\overline{S_2} = \\overline{S_3} = 0$ 正常工作时，各输出为最小项的反：$\\overline{Y_i} = \\overline{m_i}$。将 $Y$（全加器本位和 $S$）与 $Z$（全加器进位 $C_o$）展开为最小项之和，并做两次取反转为与非形式：\n1. $Y = A \\oplus B \\oplus C = \\overline{A}\\,\\overline{B}C + \\overline{A}B\\overline{C} + A\\overline{B}\\,\\overline{C} + ABC = \\sum m(1,2,4,7) = \\overline{\\overline{m_1}\\,\\overline{m_2}\\,\\overline{m_4}\\,\\overline{m_7}} = \\overline{\\overline{Y_1}\\,\\overline{Y_2}\\,\\overline{Y_4}\\,\\overline{Y_7}}$；\n2. $Z = AB + BC + AC = \\overline{A}BC + A\\overline{B}C + AB\\overline{C} + ABC = \\sum m(3,5,6,7) = \\overline{\\overline{m_3}\\,\\overline{m_5}\\,\\overline{m_6}\\,\\overline{m_7}} = \\overline{\\overline{Y_3}\\,\\overline{Y_5}\\,\\overline{Y_6}\\,\\overline{Y_7}}$。\n\n用两只 4 输入与非门分别接对应译码输出端即可，连线图如下：\n\n![图真题-18A-74138全加器答](./img/图真题-18A-74138全加器答.png)"
    },
    {
      "id": "past-2018s-14",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 大题 五",
      "number": "大题 五",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 13,
      "kps": [
        "29"
      ],
      "stem": "（本题 13 分）分析图五所示电路（由三个上升沿触发的 D 触发器构成，外部时钟 $CP$ 接 `FF1` 的 `C1`，各级 $\\overline{Q}$ 反馈回自身 `1D` 并驱动下一级 `C1`），说明电路的逻辑功能。\n\n![图真题-14A-三D异步加法](./img/图真题-14A-三D异步加法.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　三位异步二进制加法计数器（模 8 加法计数器，其中 $Q_1$ 为最低位，$Q_3$ 为最高位）。\n\n**解析**　按异步时序电路分析步骤推导：\n1. **时钟方程**（均为上升沿触发）：\n   $$CP_1 = CP\\uparrow, \\qquad CP_2 = \\overline{Q_1}\\uparrow\\text{（即 }Q_1\\downarrow\\text{）}, \\qquad CP_3 = \\overline{Q_2}\\uparrow\\text{（即 }Q_2\\downarrow\\text{）}$$\n2. **驱动方程与状态方程**（代入 D 触发器特性方程 $Q^{n+1} = D$）：\n   $$D_1 = \\overline{Q_1} \\implies Q_1^{n+1} = \\overline{Q_1^n}\\ (CP\\uparrow)$$\n   $$D_2 = \\overline{Q_2} \\implies Q_2^{n+1} = \\overline{Q_2^n}\\ (Q_1\\downarrow)$$\n   $$D_3 = \\overline{Q_3} \\implies Q_3^{n+1} = \\overline{Q_3^n}\\ (Q_2\\downarrow)$$\n3. **波形与状态转换规律**（设初态 $Q_3 Q_2 Q_1 = 000$）：\n   - $Q_1$ 在每个 $CP$ 上升沿翻转，实现 2 分频；\n   - $Q_2$ 在每个 $Q_1$ 下降沿（$1 \\to 0$，产生进位）翻转，实现 4 分频；\n   - $Q_3$ 在每个 $Q_2$ 下降沿翻转，实现 8 分频。\n\n```mermaid\nstateDiagram-v2\n    direction LR\n    000 --> 001\n    001 --> 010\n    010 --> 011\n    011 --> 100\n    100 --> 101\n    101 --> 110\n    110 --> 111\n    111 --> 000\n```\n\n4. **逻辑功能**：全部 8 个状态构成单一封闭循环，每输入 8 个时钟脉冲循环一次且按自然二进制递增，故为**三位异步二进制加法计数器**（无需担心自启动问题）。"
    },
    {
      "id": "past-2018s-15",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 大题 六",
      "number": "大题 六",
      "type": "综合大题",
      "chapter": "ch7",
      "points": 10,
      "kps": [
        "36"
      ],
      "stem": "（本题 10 分）图六所示是一个由 CH555 定时器构成的防盗报警电路，a、b 两端被一细铜丝接通，此铜丝置于认为盗窃者必经之处。当盗窃者闯入室内将铜丝碰断后，扬声器即发出报警声（扬声器电压为 $1.2\\text{ V}$，通过电流为 $40\\text{ mA}$），问：\n（1）555 定时器接成了何种电路；\n（2）说明本报警电路的工作原理；\n（3）计算 555 定时器的振荡周期 $T$；\n（4）画出 $v_c$ 和 $v_o$ 的波形。\n\n![图真题-18A-CH555多谐](./img/图真题-18A-CH555多谐.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**\n（1）多谐振荡器；\n（2）细铜丝未断时脚 4 接地强制复位、输出恒为低电平不发声；铜丝碰断后脚 4 上拉为高电平解除复位，多谐振荡器起振输出矩形波驱动扬声器报警；\n（3）$T \\approx 1.44\\text{ ms}$（约 $1.4\\text{ ms}$）；\n（4）波形见下方解析图。\n\n**解析**\n（1）**电路类型**：脚 6（$\\text{TH}$）与脚 2（$\\overline{\\text{TRIG}}$）短接，经 $R_1, R_2, C$ 构成充放电反馈回路，接成了**多谐振荡器**（无稳态触发器）。\n\n（2）**工作原理**：\n- **布防警戒态（铜丝完好）**：节点 $a, b$ 经细铜丝短接接地，555 脚 4（$\\overline{R_d}$）为低电平 `0`，触发强制复位（优先级最高），脚 3（OUT）恒输出低电平，内部放电管导通将电容 $C$ 电压钳位在低电平，无交流信号通过 $100\\ \\mu\\text{F}$ 耦合电容，扬声器不响。\n- **触发报警态（铜丝碰断）**：脚 4 经 $50\\text{ k}\\Omega$ 上拉电阻接 $6\\text{ V}$ 高电平，复位解除，电路进入多谐振荡状态，电容 $C$ 在 $\\frac{1}{3}V_{DD}=2\\text{ V}$ 与 $\\frac{2}{3}V_{DD}=4\\text{ V}$ 之间周期充放电，脚 3 输出周期性矩形波，经 $100\\ \\mu\\text{F}$ 隔直电容驱动扬声器发出报警声。\n\n（3）**振荡周期计算**（$R_1 = 5.1\\text{ k}\\Omega,\\ R_2 = 100\\text{ k}\\Omega,\\ C = 0.01\\ \\mu\\text{F}$）：\n$$T_1 \\approx 0.7(R_1 + R_2)C = 0.7 \\times 105.1 \\times 10^3 \\times 0.01 \\times 10^{-6} \\approx 0.736\\text{ ms}$$\n$$T_2 \\approx 0.7 R_2 C = 0.7 \\times 100 \\times 10^3 \\times 0.01 \\times 10^{-6} = 0.700\\text{ ms}$$\n$$T = T_1 + T_2 = 0.7(R_1 + 2R_2)C = 0.7 \\times 205.1 \\times 10^3 \\times 0.01 \\times 10^{-6} \\approx 1.436\\text{ ms} \\approx 1.4\\text{ ms}$$\n（若按精确系数 $\\ln 2 \\approx 0.693$ 算得 $T \\approx 1.42\\text{ ms}$，振荡频率约 $700\\text{ Hz}$。）\n\n（4）**$v_C$ 与 $v_O$ 波形图**：必标阈值虚线 $\\frac{2}{3}V_{DD}=4\\text{ V}$ 和 $\\frac{1}{3}V_{DD}=2\\text{ V}$；$v_C$ 初始由 $0$ 充至 $4\\text{ V}$，随后在 $2\\text{ V}\\sim 4\\text{ V}$ 间指数锯齿波动；$v_O$ 在充电段输出高电平 $6\\text{ V}$（脉宽 $T_1$），放电段输出低电平 $0\\text{ V}$（脉宽 $T_2$），且 $T_1 > T_2$。\n\n![图真题-18A-555多谐波形答](./img/图真题-18A-555多谐波形答.png)"
    },
    {
      "id": "past-2018s-16",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 大题 七",
      "number": "大题 七",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "30",
        "32"
      ],
      "stem": "（本题 B 卷 10 分 / A 卷印 15 分）试用四位二进制同步加法计数器 74161 和八选一数据选择器 74151 设计一个 `100011` 序列信号发生器，并画出连线图及 74161 的状态图。",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　74161 构成同步置数模 6 计数器（$D_3D_2D_1D_0 = 0000$，$\\overline{LD} = \\overline{Q_2 Q_0}$，$\\overline{R} = 1$，$S_1 = S_2 = 1$）；74151 接 $A_2A_1A_0 = Q_2Q_1Q_0$、$\\overline{S} = 0$，数据端赋值为 $D_0=1, D_1=0, D_2=0, D_3=0, D_4=1, D_5=1$（$D_6, D_7$ 悬空或接地），输出 $Y$ 即为 `100011` 序列；电路能够自启动。\n\n**解析**\n1. **设计 74161 模 6 计数器（同步置数法，无清零毛刺）**：\n   - 序列长度 $M = 6$，取有效状态 `0000`～`0101`；\n   - 使能端 $S_1 = S_2 = 1$，异步清零端 $\\overline{R} = 1$，预置数据输入 $D_3D_2D_1D_0 = 0000$；\n   - 译码最后一个有效态 `0101`（$Q_2 = 1, Q_0 = 1$），用一只 2 输入与非门接同步置数端：\n     $$\\overline{LD} = \\overline{Q_2 Q_0}$$\n   - 当计数到 `0101` 时 $\\overline{LD}=0$，下一个 $CP\\uparrow$ 到来时同步置入 `0000`，实现模 6 循环。\n\n2. **配置 74151 产生 `100011` 序列**：\n   - 低有效使能端 $\\overline{S} = 0$（接地）；地址端 $A_2 \\leftarrow Q_2,\\ A_1 \\leftarrow Q_1,\\ A_0 \\leftarrow Q_0$；\n   - 按状态依次赋值：\n\n   | 74161 状态 $Q_3Q_2Q_1Q_0$ | 选通通道 | 74151 数据端赋值 | 输出 $Y$ |\n   | :---: | :---: | :---: | :---: |\n   | `0000` | $D_0$ | $D_0 = 1$ | 1 |\n   | `0001` | $D_1$ | $D_1 = 0$ | 0 |\n   | `0010` | $D_2$ | $D_2 = 0$ | 0 |\n   | `0011` | $D_3$ | $D_3 = 0$ | 0 |\n   | `0100` | $D_4$ | $D_4 = 1$ | 1 |\n   | `0101` | $D_5$ | $D_5 = 1$ | 1 |\n\n3. **74161 完整 16 态状态图及原卷勘误**：\n   由于反馈方程为 $\\overline{LD} = \\overline{Q_2 Q_0}$，凡满足 $Q_2 = 1$ 且 $Q_0 = 1$ 的 4 个状态（**`0101`、`0111`、`1101`、`1111`**）在下一时钟上升沿均会同步置数返回 **`0000`**，其余状态按二进制自然加 1：\n\n```mermaid\nstateDiagram-v2\n    direction LR\n    0000 --> 0001\n    0001 --> 0010\n    0010 --> 0011\n    0011 --> 0100\n    0100 --> 0101\n    0101 --> 0000\n    0110 --> 0111\n    0111 --> 0000\n    1000 --> 1001\n    1001 --> 1010\n    1010 --> 1011\n    1011 --> 1100\n    1100 --> 1101\n    1101 --> 0000\n    1110 --> 1111\n    1111 --> 0000\n```\n\n- **原卷勘误**：原卷答案（P65）状态图漏画了 **`1101 → 0000`** 的返回箭线！实际上 `1101` 满足 $Q_2 = 1, Q_0 = 1$，使 $\\overline{LD} = 0$，下一个 $CP\\uparrow$ 必然跳转回 `0000`。补全后可见全部 10 个无效态均能进入有效循环，电路**能够自启动**。"
    },
    {
      "id": "past-2018s-17",
      "paper": "2018s",
      "sourceGroup": "past",
      "source": "2017-2018 第二学期 A/B 卷 · 大题 八",
      "number": "大题 八",
      "type": "综合大题",
      "chapter": "ch5",
      "points": 10,
      "kps": [
        "26"
      ],
      "stem": "（本题 10 分）用 $4 \\times 2$ 位 RAM 构成 $8 \\times 4$ 位 RAM，画出电路图（标注控制端、地址线和数据线）。",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　共需 4 片 $4 \\times 2$ 位 RAM，采用“先位扩展、再字扩展”的字位联合扩展接法，连线图见下方解析。\n\n**解析**\n1. **计算所需片数**：\n   - 字数扩展倍数：$8 / 4 = 2$ 组（需新增 1 根高位地址线 $A_2$ 做片选译码）；\n   - 位数扩展倍数：$4 / 2 = 2$ 片/组；\n   - 总片数：$2 \\times 2 = 4$ 片（编号 1、2 为第 1 组，对应地址 `000`～`011`；编号 3、4 为第 2 组，对应地址 `100`～`111`）。\n2. **四类信号连线规则**：\n   - **低位地址线 $A_1, A_0$**：全部 4 片芯片的 $A_1, A_0$ 对应并联；\n   - **读写控制线 $R/\\overline{W}$**：全部 4 片芯片的 $R/\\overline{W}$ 并联；\n   - **片选线 $\\overline{CS}$**：高位地址 $A_2$ 直接接第 1 组（芯片 1、2）的 $\\overline{CS}$；$A_2$ 经一只反相器后接第 2 组（芯片 3、4）的 $\\overline{CS}$；\n   - **数据线 $D_3 \\sim D_0$**：每组内部芯片数据线独立引出以扩展字长，两组之间同名位并联以实现字扩展——芯片 1 与 3 并联引出高 2 位数据线（$D_3, D_2$），芯片 2 与 4 并联引出低 2 位数据线（$D_1, D_0$）。\n\n![图真题-18A-RAM字位扩展答](./img/图真题-18A-RAM字位扩展答.png)"
    },
    {
      "id": "past-2016s-01",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 单选 01",
      "number": "单选 01",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "01",
        "03"
      ],
      "stem": "十进制数 $3.625$ 的二进制数和 8421BCD 码分别为（　）。",
      "options": [
        "$11.11$ 和 $11.001$",
        "$11.101$ 和 $0011.011000100101$",
        "$11.01$ 和 $11.011000100101$",
        "$11.101$ 和 $11.101$"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**\n- **转二进制**：整数部分 $3 = 2^1 + 2^0 = (11)_2$；小数部分 $0.625 = 0.5 + 0.125 = 2^{-1} + 2^{-3} = (0.101)_2$，合为 $(11.101)_2$。\n- **转 8421BCD 码**：将十进制各位数字分别用 4 位二进制编码：$3 \\to 0011$，$6 \\to 0110$，$2 \\to 0010$，$5 \\to 0101$，合为 $(0011.011000100101)_{8421\\text{BCD}}$。"
    },
    {
      "id": "past-2016s-02",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 单选 02",
      "number": "单选 02",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "07"
      ],
      "stem": "三变量函数 $F(A,B,C) = A + BC$ 的最小项表示中不含下列哪项（　）。",
      "options": [
        "$m_2$",
        "$m_5$",
        "$m_3$",
        "$m_7$"
      ],
      "correct": 0,
      "solution": "**参考答案**　A\n\n**解析**　将各项补全变量展开为最小项：\n- $A = A(B+\\overline{B})(C+\\overline{C}) = m_4 + m_5 + m_6 + m_7$；\n- $BC = (A+\\overline{A})BC = m_3 + m_7$；\n- 故 $F = \\sum m(3,4,5,6,7)$，不包含 $m_0, m_1, m_2$。"
    },
    {
      "id": "past-2016s-03",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 单选 03",
      "number": "单选 03",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "05"
      ],
      "stem": "2016 个 1 异或的结果是（　）。",
      "options": [
        "0",
        "1",
        "不确定"
      ],
      "correct": 0,
      "solution": "**参考答案**　A\n\n**解析**　多变量异或运算满足奇偶性规则：偶数个 `1` 异或结果为 `0`，奇数个 `1` 异或结果为 `1`。2016 为偶数，故结果为 `0`。"
    },
    {
      "id": "past-2016s-04",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 单选 04",
      "number": "单选 04",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "05"
      ],
      "stem": "某逻辑门的输入端 $A$、$B$ 和输出端 $F$ 的波形如图 1.4 所示，$F$ 与 $A$、$B$ 的逻辑关系是（　）。\n\n![图真题-20-门波形同或](./img/图真题-20-门波形同或.png)",
      "options": [
        "与非",
        "同或",
        "异或",
        "或"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　按波形分段列表对照：每当 $A = B$（`00` 或 `11`）时输出 $F = 1$；每当 $A \\neq B$（`01` 或 `10`）时输出 $F = 0$。满足“相同时为 1、相异时为 0”，即同或逻辑 $F = A \\odot B = AB + \\overline{A}\\,\\overline{B}$。"
    },
    {
      "id": "past-2016s-05",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 单选 05",
      "number": "单选 05",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "11"
      ],
      "stem": "和 TTL 电路相比，CMOS 电路最突出的优点在于（　）。",
      "options": [
        "可靠性高",
        "抗干扰能力强",
        "速度快",
        "功耗低"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　CMOS 门静态时上下互补管总有一管截止，静态功耗微瓦级，远低于 TTL 电路，功耗低是其最突出的优势。"
    },
    {
      "id": "past-2016s-06",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 单选 06",
      "number": "单选 06",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "16",
        "32"
      ],
      "stem": "在下列逻辑部件中，不属于组合逻辑部件的是（　）。",
      "options": [
        "译码器",
        "编码器",
        "全加器",
        "寄存器"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　译码器、编码器、全加器均为无记忆功能的组合逻辑电路；寄存器由触发器组成，属于时序逻辑部件。"
    },
    {
      "id": "past-2016s-07",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 单选 07",
      "number": "单选 07",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "24"
      ],
      "stem": "为实现将 JK 触发器转换为 D 触发器，应使（　）。",
      "options": [
        "$J = D,\\ K = \\overline{D}$",
        "$J = \\overline{D},\\ K = D$",
        "$J = K = D$",
        "$J = K = \\overline{D}$"
      ],
      "correct": 0,
      "solution": "**参考答案**　A\n\n**解析**　将 D 触发器特性方程 $Q^{n+1} = D$ 展开为与 JK 触发器 $Q^{n+1} = J\\overline{Q^n} + \\overline{K}Q^n$ 同形：\n$$Q^{n+1} = D(\\overline{Q^n} + Q^n) = D\\overline{Q^n} + DQ^n$$\n逐项比较系数得 $J = D,\\ \\overline{K} = D \\implies K = \\overline{D}$。"
    },
    {
      "id": "past-2016s-08",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 单选 08",
      "number": "单选 08",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "28",
        "23"
      ],
      "stem": "下列描述不正确的是（　）。",
      "options": [
        "触发器具有两种状态，当 $Q = 1, \\overline{Q} = 0$ 时触发器处于 1 态。",
        "时序电路通常存在状态循环。",
        "异步时序电路的响应速度要比同步时序电路的响应速度快。",
        "边沿触发器具有前沿触发和后沿触发两种方式，抗干扰能力强。"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　同步时序电路各触发器共用同一时钟信号并行翻转，传输延迟仅为单级延迟；异步时序电路触发器逐级串行驱动，延迟逐级累加，故**同步时序电路响应速度更快**。A、B、D 均正确。"
    },
    {
      "id": "past-2016s-09",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 单选 09",
      "number": "单选 09",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "25"
      ],
      "stem": "容量为 $512\\text{K} \\times 8$ 的存储器共有（　）。",
      "options": [
        "512 根地址线，8 根数据线",
        "19 根地址线，8 根数据线",
        "17 根地址线，8 根数据线",
        "8 根地址线，19 根数据线"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　存储字数 $N = 512\\text{K} = 2^9 \\times 2^{10} = 2^{19}$，故地址线有 $19$ 根；每字 8 位，故数据线有 $8$ 根。"
    },
    {
      "id": "past-2016s-10",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 单选 10",
      "number": "单选 10",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "39"
      ],
      "stem": "有一 A/D 转换器，其输入和输出有理想的线性关系。当分别输入 $0\\text{ V}$ 和 $5\\text{ V}$ 电压时，输出的数字量为 $00\\text{H}$ 和 $\\text{FFH}$，可求得当输入 $2\\text{ V}$ 电压时，电路输出的数字量为（　）。",
      "options": [
        "$80\\text{H}$",
        "$67\\text{H}$",
        "$66\\text{H}$",
        "$5\\text{FH}$"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　$(\\text{FF})_{16} = 255$，由线性比例关系得 $D = 255 \\times \\dfrac{2}{5} = 102 = 6 \\times 16 + 6 = 66\\text{H}$。"
    },
    {
      "id": "past-2016s-11",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 大题 二",
      "number": "大题 二",
      "type": "综合大题",
      "chapter": "ch3",
      "points": 12,
      "kps": [
        "12",
        "13",
        "14"
      ],
      "stem": "（本题 12 分，每小题 2 分）试判断图二中电路能否实现指定的逻辑功能，请在“（ ）”中用“√”和“×”符号分别表示“能”和“不能”。设 TTL 门的开门电阻（原卷印“开关电阻”）为 $2.0\\text{ k}\\Omega$，关门电阻为 $0.7\\text{ k}\\Omega$。\n\n![图真题-16A-六门判错](./img/图真题-16A-六门判错.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　**(a) ×　(b) ×　(c) ×　(d) √　(e) ×　(f) ×**（原卷答案错印 4 项，务必以本勘误为准！）\n\n**解析**　逐图按 TTL 与 CMOS 电气特性严格判别：\n- **(a) ×（原卷误标 √）**：图中为两只普通**推拉输出（图腾柱输出）** TTL 与非门，其输出端严禁直接并联实现“线与”；当一门输出高电平、另一门输出低电平时形成低阻直流通路，不仅逻辑不确定且会烧毁器件。\n- **(b) ×**：右端 TTL 与门（`&`）下输入端经 $0.5\\text{ k}\\Omega$ 电阻接地，因 $0.5\\text{ k}\\Omega < R_{\\text{OFF}}(0.7\\text{ k}\\Omega)$，该输入端等效为逻辑 **`0`**，故输出恒为 $Y = (\\overline{A+B}) \\cdot 0 = 0 \\neq \\overline{A+B}$。\n- **(c) ×**：三态缓冲器的 $\\overline{EN}$ 带低有效圆圈且接地，处于使能导通状态，输出为 $B$（$5\\text{ k}\\Omega$ 上拉至 $5\\text{ V}$ 在输出低电平时仅产生 $1\\text{ mA}$ 灌电流，不改变逻辑电平）；右端异或门（`=1`）输出为 $Y = A \\oplus B \\neq \\overline{A \\oplus B}$。\n- **(d) √（原卷误标 ×）**：两只与非门符号内带 $\\underline{\\diamond}$，为**集电极开路（OC）TTL 与非门**，允许输出直接并联“线与”，且外接 $5\\text{ k}\\Omega$ 上拉电阻至 $5\\text{ V}$，正好实现 $Y = \\overline{AB} \\cdot \\overline{CD}$。（原卷答案把 (a) 与 (d) 印反了。）\n- **(e) ×（原卷误标 √）**：本题明确为 **CMOS** 与或非门！CMOS 门输入阻抗极高、输入电流近零，不存在 TTL 的“开门电阻拉高”效应，下与门输入端经 $5\\text{ k}\\Omega$ 电阻接地后电位为 $0\\text{ V}$（逻辑 **`0`**），故 $Y = \\overline{A \\cdot 1 + B \\cdot 0} = \\overline{A} \\neq \\overline{A+B}$。（原卷把 CMOS 错当成 TTL 算了！）\n- **(f) ×（原卷误标 √）**：本题同样为 **CMOS** 门！左侧三态缓冲器 $EN$（无圆圈，高有效）接地，输出呈高阻态；异或门下输入端经 $5\\text{ k}\\Omega$ 电阻接地，对 CMOS 门等效为逻辑 **`0`**，故输出 $Y = A \\oplus 0 = A \\neq \\overline{A}$。（原卷再次错套 TTL 规则！）"
    },
    {
      "id": "past-2016s-12",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 大题 三",
      "number": "大题 三",
      "type": "综合大题",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "09"
      ],
      "stem": "（本题 10 分，每小题 5 分）绘制卡诺图，将下列具有约束条件的函数化简成为最简与或式，$\\sum d$ 为约束项之和：\n1. $F_1(A,B,C,D) = \\sum m(1,2,4,12,14) + \\sum d(5,6,7,8,9,10)$\n2. $\\begin{cases} F_2(A,B,C) = \\sum m(2,3,4), \\\\ AB + AC = 0 \\end{cases}$",
      "options": [],
      "correct": null,
      "solution": "**参考答案**\n1. $F_1 = C\\overline{D} + B\\overline{D} + \\overline{B}\\,\\overline{C}D$（或等价最简式 $F_1 = C\\overline{D} + B\\overline{D} + \\overline{A}\\,\\overline{C}D$）\n2. **$F_2 = A + B$**（原卷答案错画成 4 变量图，已勘误！）\n\n**解析**\n1. **$F_1$ 四变量卡诺图化简**：\n\n   | $AB \\backslash CD$ | 00 | 01 | 11 | 10 |\n   | :---: | :---: | :---: | :---: | :---: |\n   | **00** | 0 | **1** | 0 | **1** |\n   | **01** | **1** | $\\times$ | $\\times$ | $\\times$ |\n   | **11** | **1** | 0 | 0 | **1** |\n   | **10** | $\\times$ | $\\times$ | 0 | $\\times$ |\n\n   - 圈第 4 列 $CD=10$（4 格）得 $C\\overline{D}$；\n   - 圈 $AB=01,11$ 两行与 $CD=00,10$ 两列交集（4 格）得 $B\\overline{D}$；\n   - 剩余 $m_1(0001)$ 可与 $m_9(\\times)$ 圈得 $\\overline{B}\\,\\overline{C}D$，或与 $m_5(\\times)$ 圈得 $\\overline{A}\\,\\overline{C}D$。\n   - 故 $F_1 = C\\overline{D} + B\\overline{D} + \\overline{B}\\,\\overline{C}D$（或 $C\\overline{D} + B\\overline{D} + \\overline{A}\\,\\overline{C}D$）。\n\n2. **$F_2$ 三变量卡诺图化简（重大勘误）**：\n   原题明确为**三变量函数 $F_2(A,B,C)$**。由约束 $AB + AC = 0$ 得 $AB = 0$ 且 $AC = 0$，即 $A=1$ 时 $B,C$ 不能取 1，故约束无关项为 $m_5(101), m_6(110), m_7(111)$，即 $\\sum d(5,6,7)$。\n\n   | $A \\backslash BC$ | 00 | 01 | 11 | 10 |\n   | :---: | :---: | :---: | :---: | :---: |\n   | **0** | 0 | 0 | **1** | **1** |\n   | **1** | **1** | $\\times$ | $\\times$ | $\\times$ |\n\n   - 圈第 2 行 $A=1$（4 格）得 $A$；\n   - 圈右侧两列 $B=1$（4 格，$m_2, m_3, m_6, m_7$）得 $B$；\n   - 合并得唯一最简与或式：**$F_2 = A + B$**。\n   - **原卷勘误**：原卷答案（P73）把 3 变量题误套成 4 变量卡诺图，得出了含多余变量 $D$ 的错误结果 $\\overline{B}C + B\\overline{C}\\,\\overline{D}$！"
    },
    {
      "id": "past-2016s-13",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 大题 四",
      "number": "大题 四",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 15,
      "kps": [
        "17"
      ],
      "stem": "（本题 15 分）如图四所示，为检测水箱的液位，在 $A$、$B$、$C$ 三个地方安置了三个水位检测元件。当水面低于检测元件时，检测元件输出低电平；水面高于检测元件时，检测元件输出高电平。试用多个与非门实现逻辑功能，并绘制一个水位状态显示的逻辑电路，要求：当水面在 $A$、$B$ 之间的正常状态时，仅绿灯 $G$ 亮；水面在 $B$、$C$ 间或 $A$ 以上的异常状态时，仅黄灯 $Y$ 亮；水面在 $C$ 以下的危险状态时，仅红灯 $R$ 亮。\n\n![图HW4-6-水箱液位](./img/图HW4-6-水箱液位.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　利用 4 个物理不可能状态作为无关项化简后的最简与非式：\n$$R = \\overline{C}, \\qquad G = \\overline{A}B = \\overline{\\overline{\\overline{A}B}}, \\qquad Y = A + \\overline{B}C = \\overline{\\overline{A} \\cdot \\overline{\\overline{B}C}}$$\n\n**解析**\n1. **列真值表并识别无关项**：因水位由下至上连续变化，高位浸水时低位必浸水，故 8 种组合中仅 4 种有效，其余 $010, 100, 101, 110$ 为无关项 $\\sum d(2,4,5,6)$：\n\n   | 水位状态 | $A$ | $B$ | $C$ | 绿灯 $G$ | 黄灯 $Y$ | 红灯 $R$ |\n   | :--- | :-: | :-: | :-: | :-: | :-: | :-: |\n   | $C$ 以下（危险） | 0 | 0 | 0 | 0 | 0 | **1** |\n   | $B$、$C$ 间（异常） | 0 | 0 | 1 | 0 | **1** | 0 |\n   | $A$、$B$ 间（正常） | 0 | 1 | 1 | **1** | 0 | 0 |\n   | $A$ 以上（异常） | 1 | 1 | 1 | 0 | **1** | 0 |\n   | 其余 4 态（不可能） | — | — | — | $\\times$ | $\\times$ | $\\times$ |\n\n2. **借无关项化简并转为与非形式**：\n   - **红灯 $R$**：$R = m_0 + \\sum d(2,4,5,6) = \\overline{C}$（1 只与非门接成反相器即可）；\n   - **绿灯 $G$**：$G = m_3 + \\sum d(2,4,5,6) = \\overline{A}B = \\overline{\\overline{\\overline{A}B}}$（2 输入与非门后接反相器）；\n   - **黄灯 $Y$**：$Y = m_1 + m_7 + \\sum d(2,4,5,6) = A + \\overline{B}C = \\overline{\\overline{A} \\cdot \\overline{\\overline{B}C}}$（$\\overline{B}$ 与 $C$ 进 2 输入与非门，输出再与 $\\overline{A}$ 进 2 输入与非门）。\n3. **原卷勘误**：原卷答案（P73）未利用无关项直接取 $G=\\overline{A}BC,\\ Y=ABC+\\overline{A}\\overline{B}C,\\ R=\\overline{A}\\overline{B}\\overline{C}$，并且画图时将 3 输入与非门输出直接标为 $G$ 和 $R$（**漏画末级反相器**，实际输出成了 $\\overline{G}$ 和 $\\overline{R}$）。作答时务必利用无关项化简，并检查每一路是否完成双重取反。"
    },
    {
      "id": "past-2016s-14",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 大题 五",
      "number": "大题 五",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 15,
      "kps": [
        "29"
      ],
      "stem": "（本题 15 分）分析图五所示时序逻辑电路（设触发器的初态均为 0）：\n1. 写出各触发器的时钟方程、驱动方程、状态方程；\n2. 画出在 $CP$ 作用下的 $Q_0$、$Q_1$ 及 $Q_2$ 的波形；\n3. 画出完整的状态图，判断电路是否能自启动。\n\n![图真题-16A-三JK同步](./img/图真题-16A-三JK同步.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　电路为**能自启动的混合异步五进制计数器**（主循环 `000 → 011 → 110 → 010 → 001 → 000`；无效态 `100, 101 → 000`，`111 → 010`）。**原卷答案判为“不能自启动的四进制”系严重算错，务必订正！**\n\n**解析**\n1. **时钟方程、驱动方程、状态方程**（三只均为下降沿触发 JK 触发器）：\n   - **时钟方程**：$CP_0 = CP\\downarrow$，$CP_1 = \\overline{Q_0}\\downarrow$（即 **$Q_0$ 上升沿 $Q_0\\uparrow$ 触发**），$CP_2 = CP\\downarrow$。\n   - **驱动方程**：\n     $$J_0 = \\overline{Q_2^n},\\ K_0 = 1; \\qquad J_1 = K_1 = 1; \\qquad J_2 = Q_1^n Q_0^n,\\ K_2 = 1$$\n   - **状态方程**（代入 $Q^{n+1} = J\\overline{Q^n} + \\overline{K}Q^n$）：\n     $$Q_0^{n+1} = \\overline{Q_2^n}\\,\\overline{Q_0^n}\\ (CP\\downarrow)$$\n     $$Q_1^{n+1} = \\begin{cases} \\overline{Q_1^n}, & Q_0\\text{ 发生 }0\\to 1\\text{ 跳变（}\\overline{Q_0}\\downarrow\\text{）} \\\\ Q_1^n, & \\text{其余情况保持} \\end{cases}$$\n     $$Q_2^{n+1} = Q_1^n Q_0^n \\overline{Q_2^n}\\ (CP\\downarrow)$$\n\n2. **完整 8 态次态表与波形规律**（按 $Q_2 Q_1 Q_0$）：\n\n   | 现态 $Q_2^nQ_1^nQ_0^n$ | $Q_0^{n+1}$ | $Q_0$ 跳变（触发 $FF_1$？） | $Q_1^{n+1}$ | $Q_2^{n+1}$ | 次态 $Q_2^{n+1}Q_1^{n+1}Q_0^{n+1}$ |\n   | :---: | :---: | :---: | :---: | :---: | :---: |\n   | **000** | 1 | $0 \\to 1$（翻转） | 1 | 0 | **011** |\n   | **001** | 0 | $1 \\to 0$（保持） | 0 | 0 | **000** |\n   | **010** | 1 | $0 \\to 1$（翻转） | 0 | 0 | **001** |\n   | **011** | 0 | $1 \\to 0$（保持） | 1 | **1** | **110** |\n   | 100 | 0 | $0 \\to 0$（保持） | 0 | 0 | **000** |\n   | 101 | 0 | $1 \\to 0$（保持） | 0 | 0 | **000** |\n   | **110** | 0 | $0 \\to 0$（保持） | 1 | **0** | **010** |\n   | 111 | 0 | $1 \\to 0$（保持） | 1 | 0 | **010** |\n\n   **波形（初态 `000`，逐个 $CP\\downarrow$ 跳变序列）**：\n   - 第 1 个 $CP\\downarrow$：`000 → 011`（$Q_0$ 跳高后立即触发 $Q_1$ 翻高）；\n   - 第 2 个 $CP\\downarrow$：`011 → 110`（$Q_0$ 落低、$Q_1$ 保持高、$Q_2$ 跳高）；\n   - 第 3 个 $CP\\downarrow$：`110 → 010`（$Q_0$ 保持低、$Q_1$ 保持高、$Q_2$ 落低）；\n   - 第 4 个 $CP\\downarrow$：`010 → 001`（$Q_0$ 跳高触发 $Q_1$ 落低、$Q_2$ 保持低）；\n   - 第 5 个 $CP\\downarrow$：`001 → 000`（回到初态，每 5 个 $CP$ 周期重复一次）。\n\n3. **完整状态图与自启动判定**：\n\n```mermaid\nstateDiagram-v2\n    direction LR\n    000 --> 011\n    011 --> 110\n    110 --> 010\n    010 --> 001\n    001 --> 000\n    100 --> 000\n    101 --> 000\n    111 --> 010\n```\n\n- 全部 3 个无效态（`100`、`101`、`111`）均经 1 个 $CP$ 脉冲进入主循环，故电路**能够自启动**。\n- **原卷重大勘误**：原卷答案（P74）在 `011` 态漏算 $Q_2^{n+1} = 1\\cdot 1\\cdot \\overline{0} = 1$（错写成 `0`），又在 `110` 态错算 $Q_2^{n+1} = 1\\cdot 0\\cdot \\overline{1} = 1$（错成 `110 → 110` 自锁），从而误判为“无法自启动的四进制”！实际正确结论是**能自启动的混合异步五进制计数器**。"
    },
    {
      "id": "past-2016s-15",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 大题 六",
      "number": "大题 六",
      "type": "综合大题",
      "chapter": "ch7",
      "points": 10,
      "kps": [
        "36"
      ],
      "stem": "（本题 10 分）分析图六所示的电子门铃电路，当按下按钮 $S$ 时可使门铃鸣响。\n（1）说明门铃鸣响时 555 定时器的工作方式，画出门铃鸣响时 $v_C$、$v_O$ 的波形；\n（2）改变电路中什么参数能改变铃响持续时间？\n（3）改变电路中什么参数能改变铃响的音调高低？\n\n![图真题-16A-555门铃](./img/图真题-16A-555门铃.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**\n（1）门铃鸣响时 555 定时器工作在**多谐振荡器**方式，波形见下方；\n（2）改变 **$R_w$ 或 $C_4$**（脚 4 的 RC 放电延时参数）；\n（3）改变 **$R_1$、$R_2$ 或 $C_1$**（多谐振荡器振荡频率参数）。\n\n**解析**\n（1）**工作方式与波形**：\n- 未按开关 $S$ 时，脚 4（$\\overline{R_d}$）经 $R_w$ 接地为低电平，555 强制复位，脚 3（OUT）恒输出低电平，门铃静音；\n- 按下开关 $S$ 时，电源 $V_{DD}$ 迅速对电容 $C_4$ 充电，脚 4 变为高电平，复位解除，555 脚 6、2 短接与 $R_1, R_2, C_1$ 构成的**多谐振荡器**起振，电容 $C_1$ 在 $\\frac{1}{3}V_{DD}$ 与 $\\frac{2}{3}V_{DD}$ 间周期充放电，脚 3 输出周期矩形波（周期 $T \\approx 0.7(R_1+2R_2)C_1 \\approx 1.44\\text{ ms}$，$f \\approx 700\\text{ Hz}$），经耦合电容 $C_3$ 驱动扬声器鸣响；\n- 波形参考标准 555 多谐振荡器波形（标明 $\\frac{2}{3}V_{DD}$、$\\frac{1}{3}V_{DD}$ 及充电段高电平 $T_1$、放电段低电平 $T_2$，$T_1 > T_2$）：\n\n![图真题-18A-555多谐波形答](./img/图真题-18A-555多谐波形答.png)\n\n（2）**调节铃响持续时间**：松开按钮 $S$ 后，$C_4$ 通过 $R_w$ 缓慢放电，直至脚 4 电压跌至低电平复位阈值时门铃停止鸣响。放电时间常数 $\\tau = R_w C_4$，因此增大或减小 **$R_w$ 或 $C_4$** 即可延长或缩短铃响持续时间。\n\n（3）**调节铃响音调高低**：音调高低取决于多谐振荡器的输出频率 $f = \\dfrac{1}{T} \\approx \\dfrac{1}{0.7(R_1 + 2R_2)C_1}$，因此改变 **$R_1$、$R_2$ 或 $C_1$** 的参数值即可改变音调（减小参数值则频率升高、音调变尖；增大则音调变低）。"
    },
    {
      "id": "past-2016s-16",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 大题 七",
      "number": "大题 七",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 15,
      "kps": [
        "30",
        "32"
      ],
      "stem": "（本题 15 分）试用 74160 和数据选择器 74151 设计一个 `1011001` 序列信号发生器。要求：列出 74160 的状态转换图，画出 74160 和 74151 之间的接线图，并对各数据输入端和控制信号端赋值。",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　74160 采用同步置数法构成模 7 计数器（$S_1 = S_2 = 1$，$\\overline{R} = 1$，$D_3D_2D_1D_0 = 0000$，**补画 2 输入与非门接 $\\overline{LD} = \\overline{Q_2 Q_1}$**）；74151 接 $A_2A_1A_0 = Q_2Q_1Q_0$、$\\overline{S} = 0$，数据端赋值为 $D_0=1, D_1=0, D_2=1, D_3=1, D_4=0, D_5=0, D_6=1$（$D_7$ 悬空或接地），输出 $Y$ 即为 `1011001` 序列。\n\n**解析**\n1. **设计 74160 模 7 计数器（必须补画同步置数反馈与非门！）**：\n   - 序列长度 $M = 7$，选取十进制计数器 74160 的前 7 个状态 `0000`～`0110` 作为有效循环；\n   - 控制端接法：$S_1 = S_2 = 1$（允许计数），异步清零端 $\\overline{R} = 1$，预置数据输入 $D_3D_2D_1D_0 = 0000$；\n   - 检测最后一个有效态 **`0110`**（十进制 6，满足 $Q_2 = 1, Q_1 = 1$），用一只 **2 输入与非门**输出反馈至同步置数端：\n     $$\\overline{LD} = \\overline{Q_2 Q_1}$$\n   - 当计至 `0110` 时 $\\overline{LD} = 0$，下一个 $CP\\uparrow$ 同步置入 `0000`，实现无毛刺模 7 循环。\n   - **原卷重大勘误**：原卷答案（P75）接线图把 74160 的 $\\overline{LD}$ 与 $\\overline{R}$ 全部直接接了 `1`，**漏画了反馈与非门**！那样 74160 会按固有模 10 计数（`0000`～`1001`），完全无法生成 7 位序列 `1011001`！必须补画 $\\overline{LD} = \\overline{Q_2 Q_1}$ 的 2 输入与非门（若改用异步清零法则接 $\\overline{R} = \\overline{Q_2 Q_1 Q_0}$、$\\overline{LD}=1$，但推荐无毛刺的同步置数法）。\n\n2. **74151 连线与赋值**：\n   - 使能端 $\\overline{S} = 0$（接地）；地址选择端 $A_2 \\leftarrow Q_2,\\ A_1 \\leftarrow Q_1,\\ A_0 \\leftarrow Q_0$（74160 的 $Q_3$ 与进位端 $C$ 悬空）；\n   - 对应 `1011001` 依次赋值：\n\n   | 74160 状态 $Q_3Q_2Q_1Q_0$ | 选通通道 | 74151 数据端赋值 | 输出 $Y$ |\n   | :---: | :---: | :---: | :---: |\n   | `0000` | $D_0$ | $D_0 = 1$ | 1 |\n   | `0001` | $D_1$ | $D_1 = 0$ | 0 |\n   | `0010` | $D_2$ | $D_2 = 1$ | 1 |\n   | `0011` | $D_3$ | $D_3 = 1$ | 1 |\n   | `0100` | $D_4$ | $D_4 = 0$ | 0 |\n   | `0101` | $D_5$ | $D_5 = 0$ | 0 |\n   | `0110` | $D_6$ | $D_6 = 1$ | 1 |\n\n3. **74160 状态转换图（含固有态 `0111`、`1000`、`1001` 的自启动核验）**：\n   在 $\\overline{LD} = \\overline{Q_2 Q_1}$ 作用下，态 `0110` 与 `0111` 均在下一 $CP\\uparrow$ 置回 `0000`；态 `1000 → 1001 → 0000` 按 74160 固有规律自然回零，电路能够自启动：\n\n```mermaid\nstateDiagram-v2\n    direction LR\n    0000 --> 0001\n    0001 --> 0010\n    0010 --> 0011\n    0011 --> 0100\n    0100 --> 0101\n    0101 --> 0110\n    0110 --> 0000\n    0111 --> 0000\n    1000 --> 1001\n    1001 --> 0000\n```"
    },
    {
      "id": "past-2016s-17",
      "paper": "2016s",
      "sourceGroup": "past",
      "source": "2015-2016 第二学期 A 卷 · 大题 八",
      "number": "大题 八",
      "type": "综合大题",
      "chapter": "ch5",
      "points": 8,
      "kps": [
        "27"
      ],
      "stem": "（本题 8 分）二极管 ROM 电路如图八所示。已知 $A_1 A_0$ 取值为 `00`、`01`、`10`、`11` 时，地址译码器输出 $W_0 \\sim W_3$ 分别出现高电平。根据电路结构，说明内存单元 0～3 中的内容是什么？图中“·”表示如虚线框所示的二极管连接。\n\n![图真题-16A-二极管ROM](./img/图真题-16A-二极管ROM.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　内存单元 0～3 中的内容（按 $D_3 D_2 D_1 D_0$）依次为 **`0011`**、**`0110`**、**`1101`**、**`0111`**。\n\n**解析**　该电路为 $4 \\times 4$ 位二极管只读存储器（ROM）：4 条位线 $D_3 \\sim D_0$ 均经下拉电阻 $R$ 接地。当某条字线 $W_i$ 被选中为高电平时，交点处有正向二极管（“·”，正极接字线、负极接位线）的位线导通并输出高电平 `1`；无二极管连接的位线经电阻下拉输出低电平 `0`。（图中左上角虚线框为黑点“·”的放大示意，不计作额外存储位。）\n\n| 内存单元 | 地址 $A_1 A_0$ | 选中字线 | 有连接位线 | 存储内容 $D_3 D_2 D_1 D_0$ | 十六进制 |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| 单元 0 | `00` | $W_0$ | $D_1, D_0$ | `0011` | `3H` |\n| 单元 1 | `01` | $W_1$ | $D_2, D_1$ | `0110` | `6H` |\n| 单元 2 | `10` | $W_2$ | $D_3, D_2, D_0$ | `1101` | `DH` |\n| 单元 3 | `11` | $W_3$ | $D_2, D_1, D_0$ | `0111` | `7H` |\n\n*(注：原卷“考点延伸”误印为“RAM 的结构”，本题实为二极管 ROM 存储阵列。)*"
    },
    {
      "id": "past-2015s-01",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 单选 01",
      "number": "单选 01",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "01",
        "03"
      ],
      "stem": "十进制数 $3.625$ 的二进制数和 8421BCD 码分别为（　）。",
      "options": [
        "$11.11$ 和 $11.001$",
        "$1.01$ 和 $11.011000100101$",
        "$111.101$ 和 $0011.011000100101$",
        "$11.101$ 和 $0011.011000100101$"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　整数部分 $(3)_{10} = (11)_2$；小数部分用乘 2 取整法：$0.625\\times 2 = 1.25$（取 1）、$0.25\\times 2 = 0.5$（取 0）、$0.5\\times 2 = 1.0$（取 1），故 $(3.625)_{10} = (11.101)_2$。8421BCD 码按十进制各位独立写成 4 位二进制：$3\\to 0011$、$6\\to 0110$、$2\\to 0010$、$5\\to 0101$，合并得 $(0011.011000100101)_{8421\\text{BCD}}$。"
    },
    {
      "id": "past-2015s-02",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 单选 02",
      "number": "单选 02",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "23"
      ],
      "stem": "图 1.2 所示电路中，能完成 $Q^{n+1} = \\overline{Q^n}$ 逻辑功能的电路是（　）。\n\n![图真题-20-四触发器接法](./img/图真题-20-四触发器接法.png)",
      "options": [
        "图 A（JK 触发器，$J = Q,\\; K = 1$）",
        "图 B（D 触发器，$D = \\overline{Q}$）",
        "图 C（JK 触发器，$J = Q,\\; K = 0$）",
        "图 D（JK 触发器，$J = 0,\\; K = 0$）"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　分别代入触发器特性方程验证：\n- **A**：JK 触发器 $Q^{n+1} = J\\overline{Q^n} + \\overline{K}Q^n = Q^n\\overline{Q^n} + 0\\cdot Q^n = 0$（恒置 0）。\n- **B**：D 触发器 $Q^{n+1} = D = \\overline{Q^n}$（每次有效沿翻转，构成 $T'$ 触发器，符合题意）。\n- **C**：$Q^{n+1} = Q^n\\overline{Q^n} + 1\\cdot Q^n = Q^n$（保持）。\n- **D**：$Q^{n+1} = 0\\cdot\\overline{Q^n} + 1\\cdot Q^n = Q^n$（保持）。"
    },
    {
      "id": "past-2015s-03",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 单选 03",
      "number": "单选 03",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "09"
      ],
      "stem": "化简函数 $F(A,B,C,D) = \\sum_m(0,2,3,4,6,11,12) + \\sum_d(8,9,10,13,14,15)$，得最简与或式（　）。",
      "options": [
        "$F = \\overline{B} + BC$",
        "$F = A + \\overline{D} + \\overline{B}C$",
        "$F = CD + \\overline{B} + A$",
        "$F = \\overline{D} + \\overline{B}C$"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　列出四变量卡诺图：\n\n| $AB \\backslash CD$ | 00 | 01 | 11 | 10 |\n| :---: | :---: | :---: | :---: | :---: |\n| **00** | 1 | 0 | 1 | 1 |\n| **01** | 1 | 0 | 0 | 1 |\n| **11** | 1 | × | × | × |\n| **10** | × | × | 1 | × |\n\n1. 合并 $CD = 00$ 与 $CD = 10$ 两整列（共 8 格，利用 $d_8, d_{10}, d_{14}$），得到 $\\overline{D}$，覆盖 $m_0, m_2, m_4, m_6, m_{12}$。\n2. 剩余未覆盖的 1 为 $m_3(0011)$ 和 $m_{11}(1011)$，与 $m_2(0010)$、$d_{10}(1010)$ 构成 4 格圈，得到 $\\overline{B}C$。\n3. 合并得最简与或式 $F = \\overline{D} + \\overline{B}C$。"
    },
    {
      "id": "past-2015s-04",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 单选 04",
      "number": "单选 04",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "11"
      ],
      "stem": "和 TTL 电路相比，CMOS 电路最突出的优点在于（　）。",
      "options": [
        "功耗低",
        "带负载能力强",
        "速度快",
        "精度高"
      ],
      "correct": 0,
      "solution": "**参考答案**　A\n\n**解析**　CMOS 门采用互补对称的 PMOS 与 NMOS 管，稳态下总有一管截止，静态电流仅微安级，静态功耗极低（纳瓦至微瓦级），这是其相比 TTL 电路最突出的优点。"
    },
    {
      "id": "past-2015s-05",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 单选 05",
      "number": "单选 05",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "19"
      ],
      "stem": "八选一数据选择器 74151 组成的电路如图 1.5 所示，则输出函数为（　）。\n\n![图真题-23B-74HC151](./img/图真题-23B-74HC151.png)",
      "options": [
        "$L = BA + CA + C\\overline{B}$",
        "$L = \\overline{B}A + C\\overline{A} + C\\overline{B}$",
        "$L = \\overline{B}A + CA + C\\overline{B}$",
        "$L = \\overline{B}A + CA + CB$"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　由图 1.5 知低有效选通端 $\\overline{S}=0$（芯片正常工作），地址输入 $A_2A_1A_0 = CBA$，数据端 $D_1 = D_4 = D_5 = D_7 = 1$、其余为 $0$。写出输出最小项之和：\n$$L = \\sum_m(1,4,5,7) = \\overline{C}\\overline{B}A + C\\overline{B}\\overline{A} + C\\overline{B}A + CBA$$\n两两吸收化简（复用 $m_5 = C\\overline{B}A$）：\n$$L = (\\overline{C}\\overline{B}A + C\\overline{B}A) + (C\\overline{B}\\overline{A} + C\\overline{B}A) + (C\\overline{B}A + CBA) = \\overline{B}A + C\\overline{B} + CA$$\n故正确选项为 C。"
    },
    {
      "id": "past-2015s-06",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 单选 06",
      "number": "单选 06",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "24"
      ],
      "stem": "为将 D 触发器转换为 T 触发器，图 1.6 所示电路的虚线框内应是（　）。\n\n![图真题-23A-D转T触发器](./img/图真题-23A-D转T触发器.png)",
      "options": [
        "或非门",
        "同或门",
        "异或门",
        "与非门"
      ],
      "correct": 2,
      "solution": "**参考答案**　**C**（原版参考答案误印为 B，此处已订正）\n\n**解析**　目标 T 触发器的特性方程为 $Q^{n+1} = T\\overline{Q^n} + \\overline{T}Q^n = T \\oplus Q^n$，D 触发器特性方程为 $Q^{n+1} = D$，因此必须满足：\n$$D = T \\oplus Q^n$$\n仔细观察原卷图 1.6（P76）：反馈线引自触发器的**原端输出 $Q$**（而非 $\\overline{Q}$），虚线框的两个输入端分别是 $T$ 与 $Q$，因此虚线框内应为**异或门（C）**。\n\n**原版错解说明**：原版答案（P82）写出 $Q^{n+1} = T \\oplus Q = T \\odot \\overline{Q}$ 后直接错选了 B（同或门），是把 `2013-2014第二学期A卷` 单选 06（反馈线接 $\\overline{Q}$）的旧答案机械照抄所致。做这类题务必看清反馈线取自 $Q$ 还是 $\\overline{Q}$：接 $Q$ 选**异或门**，接 $\\overline{Q}$ 选**同或门**。"
    },
    {
      "id": "past-2015s-07",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 单选 07",
      "number": "单选 07",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "05"
      ],
      "stem": "某逻辑门的输入端 $A$、$B$ 和输出端 $F$ 的波形如图 1.7 所示，$F$ 与 $A$、$B$ 的逻辑关系是（　）。\n\n![图真题-20-门波形同或](./img/图真题-20-门波形同或.png)",
      "options": [
        "与非",
        "或",
        "异或",
        "同或"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　逐时段读取图 1.7 的 $(A, B) \\to F$ 对应值：\n- 时段 1：$(0,1)\\to 0$；时段 2：$(1,1)\\to 1$；时段 3：$(0,0)\\to 1$；时段 4：$(1,0)\\to 0$；\n- 时段 5：$(0,1)\\to 0$；时段 6：$(1,0)\\to 0$；时段 7：$(0,0)\\to 1$。\n\n可见输入相同出 1、相异出 0，满足 $F = A \\odot B = \\overline{A \\oplus B}$，为**同或**关系。"
    },
    {
      "id": "past-2015s-08",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 单选 08",
      "number": "单选 08",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "32"
      ],
      "stem": "为了把串行输入的数据转换为并行输出的数据，可以使用（　）。",
      "options": [
        "寄存器",
        "计数器",
        "移位寄存器",
        "存储器"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　移位寄存器在时钟脉冲驱动下逐位串行移入数据，移满 $n$ 位后即可从各级触发器输出端并行读出，从而实现串-并（以及并-串）数据格式转换。"
    },
    {
      "id": "past-2015s-09",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 单选 09",
      "number": "单选 09",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "39"
      ],
      "stem": "有一 A/D 转换器，其输入和输出有理想的线性关系。当分别输入 $0\\text{V}$ 和 $5\\text{V}$ 电压时，输出的数字量为 $\\text{00H}$ 和 $\\text{FFH}$，可求得当输入 $2\\text{V}$ 电压时，电路输出的数字量为（　）。",
      "options": [
        "$\\text{80H}$",
        "$\\text{67H}$",
        "$\\text{66H}$",
        "$\\text{5FH}$"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　满量程数字量 $(\\text{FF})_{16} = 255$，由理想线性比例关系得输入 $2\\text{V}$ 时的十进制输出码：\n$$D = \\frac{2\\text{V}}{5\\text{V}} \\times 255 = 102$$\n转为十六进制：$102 = 6 \\times 16 + 6 = (\\text{66})_{16}$，选 C。"
    },
    {
      "id": "past-2015s-10",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 单选 10",
      "number": "单选 10",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "25"
      ],
      "stem": "容量为 $512\\text{K}\\times 8$ 的存储器共有（　）。",
      "options": [
        "512 根地址线，8 根数据线",
        "19 根地址线，8 根数据线",
        "17 根地址线，8 根数据线",
        "8 根地址线，19 根数据线"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　存储字数 $N = 512\\text{K} = 2^9 \\times 2^{10} = 2^{19}$，故需要 $\\log_2 N = 19$ 根地址线；每字位宽为 8 位，故有 8 根数据线。"
    },
    {
      "id": "past-2015s-11",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 大题 二",
      "number": "大题 二",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "16"
      ],
      "stem": "（本题 10 分）分析图 2 所示逻辑电路，写出输出端的逻辑函数表达式，列出真值表，说明电路能实现什么逻辑功能。\n\n![图真题-20-全加器电路](./img/图真题-20-全加器电路.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　$L_1 = AB + AC + BC$，$L_2 = A \\oplus B \\oplus C$；该电路实现 **1 位二进制全加器**功能（$L_2$ 为本位和 $S$，$L_1$ 为向高位的进位输出 $C_o$）。（**注**：原版参考答案将 `=1` 误读为同或门，此处已彻底订正）\n\n**解析**　\n1. **识别逻辑门符号与逐级写表达式**：国标符号中，`=1`（无输出圆圈）表示**异或门**（仅当恰好 1 个输入为 1 时输出 1）；或非门后串联非门等效于**或门**。\n   - 第 1 个异或门输出：$A \\oplus B$；\n   - 第 2 个异或门输出：\n     $$L_2 = (A \\oplus B) \\oplus C = A \\oplus B \\oplus C = \\overline{A}\\overline{B}C + \\overline{A}B\\overline{C} + A\\overline{B}\\overline{C} + ABC$$\n   - 上方与门输出 $AB$，中间与门输出 $C(A \\oplus B)$，经或非门和非门后：\n     $$L_1 = \\overline{\\overline{AB + C(A \\oplus B)}} = AB + C(A\\overline{B} + \\overline{A}B) = AB + AC + BC$$\n\n2. **列真值表**：\n\n| $A$ | $B$ | $C$ | $L_1$（进位） | $L_2$（本位和） |\n| :---: | :---: | :---: | :---: | :---: |\n| 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 0 | 1 |\n| 0 | 1 | 0 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 0 |\n| 1 | 0 | 0 | 0 | 1 |\n| 1 | 0 | 1 | 1 | 0 |\n| 1 | 1 | 0 | 1 | 0 |\n| 1 | 1 | 1 | 1 | 1 |\n\n3. **逻辑功能**：实现 **1 位二进制全加器**功能——$A, B$ 为两位加数，$C$ 为来自低位的进位输入，$L_2$ 为本位和，$L_1$ 为向高位的进位输出（满足 $A + B + C = 2L_1 + L_2$）。\n4. **原版错解说明**：原版答案（P83）将国标异或门 `=1` 误认作同或门 $\\odot$，推出错误的 $L_1 = AB + \\overline{A}\\overline{B}C$ 与 $L_2 = (A\\odot B)\\odot C$，从而漏判全加器功能。"
    },
    {
      "id": "past-2015s-12",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 大题 三",
      "number": "大题 三",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "30"
      ],
      "stem": "（本题 10 分）用 74161 构成计数器：\n1. 利用 $\\overline{LD}$ 端构成有效状态为 `0001~0111` 的 7 进制计数器；\n2. 用 $\\overline{R}$ 端构成 9 进制计数器。",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n- （1）同步置数法：$D_3D_2D_1D_0 = 0001$，$S_1 = S_2 = \\overline{R} = 1$，$\\overline{LD} = \\overline{Q_2 Q_1 Q_0}$（3 输入与非门接 $Q_2, Q_1, Q_0$）。\n- （2）异步清零法：$S_1 = S_2 = \\overline{LD} = 1$，$\\overline{R} = \\overline{Q_3 Q_0}$（2 输入与非门接 **$Q_3, Q_0$**，**非原版错画的 $Q_3, Q_1$**）。\n\n**解析**　\n1. **同步置数法实现 `0001~0111` 的 7 进制计数器**：\n   - 74161 的 $\\overline{LD}$ 为低有效同步置数端，反馈译码应取**最后一个有效状态（终态）** $S_{\\max} = 0111_2$，预置数据端接初态 $D_3D_2D_1D_0 = 0001$。\n   - 在计数到 `0111` 之前，$Q_2Q_1Q_0$ 不可能同时为 1，故简化译码取 $\\overline{LD} = \\overline{Q_2 Q_1 Q_0}$。当计至 `0111` 时 $\\overline{LD} = 0$，下一个 $CP$ 上升沿到来时同步将 `0001` 置入计数器，循环 7 个状态：`0001 → 0010 → 0011 → 0100 → 0101 → 0110 → 0111 → 0001`。\n   - 其余控制端接法：$S_1 = S_2 = 1$，$\\overline{R} = 1$。\n2. **异步清零法实现 9 进制计数器（订正原版错解）**：\n   - 74161 的 $\\overline{R}$ 为低有效异步清零端，一出现目标编码即刻清零，因此反馈译码应取**第 9 个有效状态 `1000` 之后的瞬态** $S_9 = (9)_{10} = (1001)_2$。\n   - 在 `0000~1000` 期间，$Q_3$ 与 $Q_0$ 不会同时为 1，故简化译码取 **$\\overline{R} = \\overline{Q_3 Q_0}$**（用 2 输入与非门接 $Q_3$ 和 $Q_0$，输出接 $\\overline{R}$）；其余控制端接 $S_1 = S_2 = 1$，$\\overline{LD} = 1$（$D_3\\sim D_0$ 任意）。\n   - **原版错解说明**：原版参考答案图三（2）（P84，即下方扫描答图的下半部分）将 2 输入与非门错接到了 $Q_3$ 与 $Q_1$（对应瞬态 $1010_2 = 10$），实际构成的是 **10 进制计数器**，不满足题目要求的 9 进制；做题时必须改接 **$Q_3$ 与 $Q_0$**（并将 $\\overline{LD}$ 明确接高电平 `1`）。\n\n![图真题-15A-74161置数与清零答](./img/图真题-15A-74161置数与清零答.png)\n\n*（注：上图仅作（1）小题连线参考，图中（2）小题的 $Q_1$ 引线为原版印刷错误，务必改为接 $Q_0$，且 $\\overline{LD}$ 明确接 `1`。）*"
    },
    {
      "id": "past-2015s-13",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 大题 四",
      "number": "大题 四",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 15,
      "kps": [
        "17"
      ],
      "stem": "（本题 15 分）如图 4 所示，为检测水箱的液位，在 $A$、$B$、$C$ 三个地方安置了三个水位检测元件，当水面低于检测元件时，检测元件输出低电平；水面高于检测元件时，检测元件输出高电平。试用与非门设计一个水位状态显示电路，要求：当水面在 $A$、$B$ 之间的正常状态时，仅绿灯 $G$ 亮；水面在 $B$、$C$ 间或 $A$ 以上的异常状态时，仅黄灯 $Y$ 亮；水面在 $C$ 以下的危险状态时，仅红灯 $R$ 亮。\n\n![图HW4-6-水箱液位](./img/图HW4-6-水箱液位.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　利用物理约束项化简后得最简与非式：\n$$R = \\overline{C}, \\qquad G = \\overline{\\overline{\\overline{A}B}}, \\qquad Y = \\overline{\\overline{A}\\cdot\\overline{\\overline{B}C}}$$\n\n**解析**　\n1. **定义变量与列真值表**：$A, B, C$ 从上到下排列，水面高于元件取 1、低于取 0；灯亮取 1、灭取 0。由于水面连续，$A=1$ 时必有 $B=C=1$，$B=1$ 时必有 $C=1$，故 $ABC \\in \\{010, 100, 101, 110\\}$ 为物理上不可能出现的**无关项（约束项）** $\\sum_d(2,4,5,6)$。\n\n| 水面位置 | $A$ | $B$ | $C$ | 绿灯 $G$ | 黄灯 $Y$ | 红灯 $R$ |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| $C$ 以下（危险） | 0 | 0 | 0 | 0 | 0 | 1 |\n| $B, C$ 间（异常） | 0 | 0 | 1 | 0 | 1 | 0 |\n| $A, B$ 间（正常） | 0 | 1 | 1 | 1 | 0 | 0 |\n| $A$ 以上（异常） | 1 | 1 | 1 | 0 | 1 | 0 |\n| 其余 4 种组合 | × | × | × | × | × | × |\n\n2. **卡诺图化简（充分利用无关项）并转为纯与非门形式**：\n   - **红灯 $R$**：$R = \\sum_m(0) + \\sum_d(2,4,5,6)$。令 $C=0$ 的 4 格 $(000,010,100,110)$ 合并成 4 格圈，得：\n     $$R = \\overline{C}$$\n     （用 1 个两输入与非门两输入端并接实现非门）。\n   - **绿灯 $G$**：$G = \\sum_m(3) + \\sum_d(2,4,5,6)$。将 $m_3(011)$ 与 $d_2(010)$ 合并成 2 格圈，得：\n     $$G = \\overline{A}B = \\overline{\\overline{\\overline{A}B}}$$\n   - **黄灯 $Y$**：$Y = \\sum_m(1,7) + \\sum_d(2,4,5,6)$。$m_7(111)$ 与 $d_4,d_5,d_6$ 合并得 $A$，$m_1(001)$ 与 $d_5(101)$ 合并得 $\\overline{B}C$，得：\n     $$Y = A + \\overline{B}C = \\overline{\\overline{A}\\cdot\\overline{\\overline{B}C}}$$\n3. **与非门连线方案**（共需 6 个与非门，全部为 2 输入与非门，也可将单输入反相并接）：\n   - $G_1$：输入并接 $A \\to \\overline{A}$；$G_2$：输入并接 $B \\to \\overline{B}$；$G_3$：输入并接 $C \\to R = \\overline{C}$；\n   - $G_4$：输入 $\\overline{A}, B \\to \\overline{\\overline{A}B}$，再经 $G_5$（输入并接）反相输出 $G = \\overline{A}B$；\n   - $G_6$：输入 $\\overline{B}, C \\to \\overline{\\overline{B}C}$；$G_7$：输入 $\\overline{A}$ 与 $G_6$ 输出 $\\to Y = \\overline{\\overline{A}\\cdot\\overline{\\overline{B}C}}$。\n4. **补充对比原版答案**：原版答案（P84）未利用无关项，直接写最小项 $G=\\overline{A}BC$、$Y=ABC+\\overline{A}\\overline{B}C$、$R=\\overline{A}\\overline{B}\\overline{C}$，不仅门输入端多，而且答图对 $G, R$ 直接画了与门（未严格遵守“用与非门设计”的要求）。考试时优先按上述带无关项的纯与非门最简方案作答。"
    },
    {
      "id": "past-2015s-14",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 大题 五",
      "number": "大题 五",
      "type": "综合大题",
      "chapter": "ch5",
      "points": 12,
      "kps": [
        "26"
      ],
      "stem": "（本题 12 分）用 3 片 RAM 2114（$1\\text{k}\\times 4$）组成图 5 所示电路。\n1. 分析图示电路存储器的容量是多少？\n2. 写出每一片 RAM 2114 的地址范围（用十六进制表示）；\n3. 图示电路是对 RAM 2114 进行字扩展？还是位扩展？或者是字位同时进行扩展？\n4. 若要实现 $2\\text{k}\\times 8$ 的存储器，需要多少片 2114 芯片？图中 74138 译码器在译码时输出低电平有效。\n\n![图真题-21-RAM2114字扩展](./img/图真题-21-RAM2114字扩展.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n1. 存储器总容量为 **$3\\text{k}\\times 4$ 位**。\n2. 三片地址范围（**原版答案误写为 `0000H~FFFFH`，此处已订正**）：\n   - `2114-1`：**`2400H ~ 27FFH`**；\n   - `2114-2`：**`2C00H ~ 2FFFH`**；\n   - `2114-3`：**`3400H ~ 37FFH`**。\n3. **字扩展**。\n4. 需要 **4 片** RAM 2114 芯片。\n\n**解析**　\n1. **容量分析**：3 片 $1\\text{k}\\times 4$ RAM 的 4 位数据总线 $D_3\\sim D_0$ 并联，片选信号分别接 74138 的 $\\overline{Y_1}, \\overline{Y_3}, \\overline{Y_5}$（任一时刻最多选中 1 片），故字长不变仍为 4 位、字数扩为 $3\\times 1\\text{k} = 3\\text{k}$，总容量为 $3\\text{k}\\times 4$ 位。\n2. **地址范围逐片计算（订正原版错解）**：\n   - 74138 译码使能条件：$\\overline{S_3}=A_{15}=0$、$\\overline{S_2}=A_{14}=0$、$S_1=A_{13}=1$，固定最高三位 $A_{15}A_{14}A_{13} = 001$。\n   - 译码选择端：$A_2A_1A_0 = A_{12}A_{11}A_{10}$（注：原卷图 5 中最下方的 $A_{10}$ 漏印了 `0` 印成 $A_1$，按 16 位高位地址顺序应为 $A_{10}$）。\n   - 片内寻址线 $A_9\\sim A_0$ 从全 `0` 变到全 `1`。按 4 位一组折算十六进制：\n\n| 芯片 | 所接译码端 | $A_{15}A_{14}A_{13}A_{12}$ | $A_{11}A_{10}A_9A_8$ | $A_7\\sim A_0$ | 十六进制地址范围 |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| `2114-1` | $\\overline{Y_1}$（`001`） | `0010`（`2`） | `0100`~`0111`（`4`~`7`） | `00H`~`FFH` | **`2400H ~ 27FFH`** |\n| `2114-2` | $\\overline{Y_3}$（`011`） | `0010`（`2`） | `1100`~`1111`（`C`~`F`） | `00H`~`FFH` | **`2C00H ~ 2FFFH`** |\n| `2114-3` | $\\overline{Y_5}$（`101`） | `0011`（`3`） | `0100`~`0111`（`4`~`7`） | `00H`~`FFH` | **`3400H ~ 37FFH`** |\n\n   - **原版错解说明**：原版答案（P84）直接写“范围：$(0000)_H\\sim(FFFF)_H$”，完全错误（把 16 位总寻址空间当成了芯片地址范围）。对照同源母题 `2013-2014第二学期A卷` 大题七，标准结果正是上述三段不连续的 $1\\text{k}$ 区间。\n3. **扩展方式**：数据位宽仍为 4 位、存储字数由 $1\\text{k}$ 扩为 $3\\text{k}$，属于**字扩展**。\n4. **芯片数计算**：$\\dfrac{2\\text{k}\\times 8}{1\\text{k}\\times 4} = 2\\times 2 = 4$ 片（2 组字扩展 × 每组 2 片位扩展）。"
    },
    {
      "id": "past-2015s-15",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 大题 六",
      "number": "大题 六",
      "type": "综合大题",
      "chapter": "ch7",
      "points": 13,
      "kps": [
        "37",
        "36"
      ],
      "stem": "（本题 13 分）由 555 定时器、3 线-8 线译码器 74138 和 4 位二进制加法计数器 74161 组成的时序信号产生电路如图 6 所示。\n1. 试问 555 定时器组成的是什么功能电路？计算 $v_{o1}$ 输出信号的周期；\n2. 试问 74161 组成什么功能电路？画出其完整的状态图；\n3. 画出图中 $v_{o1}$、$Q_3$、$Q_2$、$Q_1$、$Q_0$ 及 $L$ 的波形。\n\n![图真题-21-555加161加138综合](./img/图真题-21-555加161加138综合.png)\n\n表 8　555 定时器的功能表\n\n| $\\text{TH}$（电位） | $\\overline{\\text{TRIG}}$（电位） | $R_d$（逻辑电平） | $\\text{OUT}$（逻辑电平） | $\\text{DIS}$（NMOS 管） |\n| :---: | :---: | :---: | :---: | :---: |\n| × | × | 低电平 | 低电平 | 导通 |\n| $>2V_{DD}/3$ | $>V_{DD}/3$ | 高电平 | 低电平 | 导通 |\n| $<2V_{DD}/3$ | $>V_{DD}/3$ | 高电平 | 保持 | 保持 |\n| × | $<V_{DD}/3$ | 高电平 | 高电平 | 截止 |",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n1. 555 组成**多谐振荡器**，$T \\approx 0.21\\text{ms}$（精确值 $0.208\\text{ms}$）。\n2. 74161 组成**模 5（五进制）加法计数器**，有效循环状态为 `1011 → 1100 → 1101 → 1110 → 1111 → 1011`，且能自启动。\n3. 在有效循环的 5 个状态（`1011, 1100, 1101, 1110, 1111`）内，$L$ 周期性输出 **`1, 0, 1, 1, 0`**（**原版答案误画为 `0, 1, 1, 0, 0`，此处已订正**）。\n\n**解析**　\n1. **555 定时电路分析**：\n   - 6 脚与 2 脚短接经电容 $C=0.1\\mu\\text{F}$ 接地，7 脚接于 $R_1=1\\text{k}\\Omega$ 与 $R_2=1\\text{k}\\Omega$ 之间，4 脚接 $+5\\text{V}$，为典型**多谐振荡器**（自激输出周期矩形波）。\n   - 输出周期（按教材常用近似 $\\ln 2 \\approx 0.7$）：\n     $$T = (R_1 + 2R_2)C\\ln 2 \\approx 0.7 \\times (1 + 2\\times 1)\\times 10^3 \\times 0.1\\times 10^{-6} = 0.21\\text{ms}$$\n     （精确值 $3\\times 10^{-4}\\ln 2 \\approx 0.208\\text{ms}$，高电平占空比 $q = \\frac{R_1+R_2}{R_1+2R_2} = \\frac{2}{3}$。）\n2. **74161 计数器分析与完整状态图**：\n   - $S_1 = S_2 = \\overline{R} = 1$，预置数 $D_3D_2D_1D_0 = 1011$，同步置数端 $\\overline{LD} = \\overline{C} = \\overline{Q_3Q_2Q_1Q_0}$。\n   - 每当计至 `1111` 时进位 $C=1 \\Rightarrow \\overline{LD}=0$，下一个 $v_{o1}$ 上升沿同步置入 `1011`，故构成状态为 `1011~1111` 的**五进制（模 5）计数器**。若开机处于 `0000~1010` 任一无效态，逐拍加 1 后均可汇入 `1011`，能自启动：\n\n```mermaid\nflowchart LR\n    U[\"0000 → 0001 → ... → 1010\"] --> S11[\"1011\"]\n    S11 --> S12[\"1100\"] --> S13[\"1101\"] --> S14[\"1110\"] --> S15[\"1111\"] --> S11\n```\n\n3. **74138 译码与波形输出（订正原版错解）**：\n   - 74138 的 $\\overline{S_2}=\\overline{S_3}=0$，$S_1 = Q_3$。有效循环内 $Q_3 \\equiv 1$，译码器恒有效；地址输入 $A_2A_1A_0 = Q_2Q_1Q_0$。\n   - 题图 6 中 3 输入与非门接 **$\\overline{Y_3}, \\overline{Y_5}, \\overline{Y_6}$**，故：\n     $$L = \\overline{\\overline{Y_3}\\cdot\\overline{Y_5}\\cdot\\overline{Y_6}} = Y_3 + Y_5 + Y_6$$\n     （即仅当 $Q_2Q_1Q_0$ 为 $3(011)$、$5(101)$ 或 $6(110)$ 时 $L=1$）。\n   - 逐拍列出一个完整周期（5 个 $v_{o1}$ 周期）的各信号波形电平：\n\n| 节拍 | $Q_3$ | $Q_2$ | $Q_1$ | $Q_0$ | 译码有效输出（低有效） | $L = \\overline{\\overline{Y_3}\\,\\overline{Y_5}\\,\\overline{Y_6}}$ |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| 1（`1011`） | 1 | 0 | 1 | 1 | $\\overline{Y_3}=0$ | **1** |\n| 2（`1100`） | 1 | 1 | 0 | 0 | $\\overline{Y_4}=0$ | **0** |\n| 3（`1101`） | 1 | 1 | 0 | 1 | $\\overline{Y_5}=0$ | **1** |\n| 4（`1110`） | 1 | 1 | 1 | 0 | $\\overline{Y_6}=0$ | **1** |\n| 5（`1111`） | 1 | 1 | 1 | 1 | $\\overline{Y_7}=0$ | **0** |\n\n   - **原版错解说明**：原版答案（P85）波形图将 $L$ 错画成了 `0, 1, 1, 0, 0`（对应 $\\overline{Y_4}, \\overline{Y_5}$），与题图所接的 $\\overline{Y_3}, \\overline{Y_5}, \\overline{Y_6}$ 不符；画波形时务必按 **`1, 0, 1, 1, 0`** 绘制（与 $v_{o1}$ 上升沿对齐）。"
    },
    {
      "id": "past-2015s-16",
      "paper": "2015s",
      "sourceGroup": "past",
      "source": "2014-2015 第二学期 A 卷 · 大题 七",
      "number": "大题 七",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 20,
      "kps": [
        "29"
      ],
      "stem": "（本题 20 分）分析图 7 所示时序逻辑电路。（设触发器的初态均为 0）\n1. 写出各触发器的时钟方程、驱动方程、状态方程；\n2. 画出在 $CP$ 作用下的 $Q_0$、$Q_1$ 及 $Q_2$ 的波形；\n3. 画出完整的状态图，判断电路是否能自启动。\n\n![图真题-15A-JK混合异步](./img/图真题-15A-JK混合异步.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　该电路为**混合异步五进制计数器**，主循环为 `000 → 011 → 110 → 010 → 001 → 000`，全部无效状态（`100, 101, 111`）均在 1 拍内汇入主循环，**能够自启动**。（**原版参考答案 P86 将 `011` 与 `110` 次态算错并误判“无法自启动”，此处已彻底订正**）\n\n**解析**　\n1. **时钟方程、驱动方程、状态方程**：\n   - **时钟方程**（三片 JK 均为下降沿有效）：\n     $$C_0 = CP\\downarrow, \\qquad C_1 = \\overline{Q_0}\\downarrow\\text{（等价于 }Q_0\\uparrow\\text{）}, \\qquad C_2 = CP\\downarrow$$\n   - **驱动方程**：\n     $$\\begin{cases} J_0 = \\overline{Q_2} \\\\ K_0 = 1 \\end{cases} \\qquad \\begin{cases} J_1 = 1 \\\\ K_1 = 1 \\end{cases} \\qquad \\begin{cases} J_2 = Q_1 Q_0 \\\\ K_2 = 1 \\end{cases}$$\n   - **状态方程**（代入 $Q^{n+1} = J\\overline{Q^n} + \\overline{K}Q^n$）：\n     $$Q_0^{n+1} = \\overline{Q_2^n}\\,\\overline{Q_0^n}\\;(CP\\downarrow), \\qquad Q_2^{n+1} = Q_1^n Q_0^n \\overline{Q_2^n}\\;(CP\\downarrow)$$\n     $$Q_1^{n+1} = \\begin{cases} \\overline{Q_1^n}, & \\text{当 } Q_0^n = 0 \\text{ 且 } Q_0^{n+1} = 1\\text{（即 } Q_0\\uparrow / \\overline{Q_0}\\downarrow\\text{）} \\\\ Q_1^n, & \\text{其余情况（保持）} \\end{cases}$$\n\n2. **完整状态转换表（逐态核验，订正原版错解）**：\n   每个 $CP$ 下降沿到来时，$\\text{FF}_0$ 和 $\\text{FF}_2$ 按现态同步更新；若此时 $Q_0$ 恰好发生 $0\\to 1$ 跳变，则 $\\overline{Q_0}$ 产生下降沿，随即触发 $\\text{FF}_1$ 翻转：\n\n| 现态 $Q_2^n Q_1^n Q_0^n$ | $Q_0^{n+1} = \\overline{Q_2^n}\\overline{Q_0^n}$ | $Q_0$ 跳变（是否触发 $\\text{FF}_1$） | $Q_1^{n+1}$ | $Q_2^{n+1} = Q_1^n Q_0^n \\overline{Q_2^n}$ | 次态 $Q_2^{n+1} Q_1^{n+1} Q_0^{n+1}$ |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| **000** | 1 | $0\\to 1$（**触发翻转**） | 1 | 0 | **011** |\n| **011** | 0 | $1\\to 0$（保持） | 1 | $1\\cdot 1\\cdot 1 = \\mathbf{1}$ | **110** |\n| **110** | 0 | $0\\to 0$（保持） | 1 | $1\\cdot 0\\cdot 0 = \\mathbf{0}$ | **010** |\n| **010** | 1 | $0\\to 1$（**触发翻转**） | 0 | 0 | **001** |\n| **001** | 0 | $1\\to 0$（保持） | 0 | 0 | **000** |\n| 100 | 0 | $0\\to 0$（保持） | 0 | 0 | 000 |\n| 101 | 0 | $1\\to 0$（保持） | 0 | 0 | 000 |\n| 111 | 0 | $1\\to 0$（保持） | 1 | 0 | 010 |\n\n3. **在 $CP$ 作用下的波形序列**（初态 `000`，以 $CP$ 下降沿为界）：\n\n| 信号 | 初态 | 第 1 个 $CP\\downarrow$ 后 | 第 2 个 $CP\\downarrow$ 后 | 第 3 个 $CP\\downarrow$ 后 | 第 4 个 $CP\\downarrow$ 后 | 第 5 个 $CP\\downarrow$ 后 | 第 6 个 $CP\\downarrow$ 后 |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| $Q_0$ | 0 | 1 | 0 | 0 | 1 | 0 | 1 |\n| $Q_1$ | 0 | 1 | 1 | 1 | 0 | 0 | 1 |\n| $Q_2$ | 0 | 0 | 1 | 0 | 0 | 0 | 0 |\n| 状态 $Q_2Q_1Q_0$ | `000` | `011` | `110` | `010` | `001` | `000` | `011` |\n\n4. **完整状态图与自启动判别**：\n\n```mermaid\nflowchart LR\n    S0[\"000\"] --> S3[\"011\"] --> S6[\"110\"] --> S2[\"010\"] --> S1[\"001\"] --> S0\n    S4[\"100\"] --> S0\n    S5[\"101\"] --> S0\n    S7[\"111\"] --> S2\n```\n\n   所有无效状态（`100, 101, 111`）均只需 1 个时钟周期即可进入有效五进制循环，故电路**能够自启动**。\n\n5. **原版错解说明**：原版答案在 P85 的波形图本身画对了 `000→011→110→010→001→000`，却在 P86 的状态表里把 `011` 的次态错写成 `010`（算漏 $Q_2^{n+1}=1\\cdot 1\\cdot 1=1$），又把 `110` 的次态错写成 `110`（算漏 $Q_2^{n+1}=1\\cdot 0\\cdot 0=0$），从而误判出孤立死锁 `110→110` 与“无法自启动”，前后自相矛盾。务必以严格代入状态方程的结果为准！"
    },
    {
      "id": "past-2014s-01",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 单选 01",
      "number": "单选 01",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "01",
        "03"
      ],
      "stem": "下列四个数中，与十进制数 $(163)_{10}$ 不相等的是（　）。",
      "options": [
        "$(A3)_{16}$",
        "$(10100011)_2$",
        "$(000101100011)_{8421\\text{BCD}}$",
        "$(203)_8$"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　逐项换算为十进制验证：\n- **A**：$(A3)_{16} = 10\\times 16 + 3 = 163$；\n- **B**：$(10100011)_2 = 128 + 32 + 2 + 1 = 163$；\n- **C**：$(0001\\;0110\\;0011)_{8421\\text{BCD}} = (163)_{10}$；\n- **D**：$(203)_8 = 2\\times 8^2 + 0\\times 8 + 3 = 131 \\neq 163$（$(163)_{10}$ 应为 $(243)_8$）。"
    },
    {
      "id": "past-2014s-02",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 单选 02",
      "number": "单选 02",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "07"
      ],
      "stem": "三变量函数 $F(A,B,C) = A + BC$ 的最小项表示中不含下列哪项（　）。",
      "options": [
        "$m_2$",
        "$m_5$",
        "$m_3$",
        "$m_7$"
      ],
      "correct": 0,
      "solution": "**参考答案**　A\n\n**解析**　展开为标准最小项之和：$A$ 对应 $A=1$ 的全部 4 个最小项 $m_4, m_5, m_6, m_7$；$BC$ 对应 $B=1, C=1$ 的 $m_3(011)$ 与 $m_7(111)$。合并得：\n$$F(A,B,C) = \\sum_m(3,4,5,6,7)$$\n因此不含 $m_2(010)$，选 A。"
    },
    {
      "id": "past-2014s-03",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 单选 03",
      "number": "单选 03",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "11"
      ],
      "stem": "和 TTL 电路相比，CMOS 电路最突出的优点在于（　）。",
      "options": [
        "可靠性高",
        "抗干扰能力强",
        "速度快",
        "功耗低"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　CMOS 门稳态下 PMOS 与 NMOS 互补导通/截止，几乎无直流通道，静态功耗极低，是其相比 TTL 电路最突出的优点。"
    },
    {
      "id": "past-2014s-04",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 单选 04",
      "number": "单选 04",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "09"
      ],
      "stem": "逻辑函数 $F_1$、$F_2$、$F_3$ 的卡诺图如图一.4，它们之间的逻辑关系是（　）。\n\n**$F_1$ 卡诺图：**\n\n| $C \\backslash AB$ | 00 | 01 | 11 | 10 |\n| :---: | :---: | :---: | :---: | :---: |\n| **0** | 1 | 1 | 1 | |\n| **1** | | | | |\n\n**$F_2$ 卡诺图：**\n\n| $C \\backslash AB$ | 00 | 01 | 11 | 10 |\n| :---: | :---: | :---: | :---: | :---: |\n| **0** | 1 | | 1 | 1 |\n| **1** | | 1 | | |\n\n**$F_3$ 卡诺图：**\n\n| $C \\backslash AB$ | 00 | 01 | 11 | 10 |\n| :---: | :---: | :---: | :---: | :---: |\n| **0** | 1 | 1 | 1 | 1 |\n| **1** | | 1 | | |",
      "options": [
        "$F_3 = F_1 \\cdot F_2$",
        "$F_3 = F_1 + F_2$",
        "$F_2 = F_1 \\cdot F_3$",
        "$F_2 = F_1 + F_3$"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　卡诺图上的逻辑或运算等价于“1 格取并集”，逻辑与运算等价于“1 格取交集”。\n- $F_1$ 的 1 格集合（以 $(C, AB)$ 标记）：$\\{(0,00), (0,01), (0,11)\\}$；\n- $F_2$ 的 1 格集合：$\\{(0,00), (0,11), (0,10), (1,01)\\}$；\n- 二者取并集得 $\\{(0,00), (0,01), (0,11), (0,10), (1,01)\\}$，恰好与 $F_3$ 的 1 格完全一致，故 $F_3 = F_1 + F_2$。"
    },
    {
      "id": "past-2014s-05",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 单选 05",
      "number": "单选 05",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "19"
      ],
      "stem": "八选一数据选择器 74151 组成的电路如图一.5 所示，则输出函数为（　）。\n\n![图真题-23B-74HC151](./img/图真题-23B-74HC151.png)",
      "options": [
        "$L = BA + CA + C\\overline{B}$",
        "$L = \\overline{B}A + C\\overline{A} + C\\overline{B}$",
        "$L = \\overline{B}A + CA + C\\overline{B}$",
        "$L = \\overline{B}A + CA + CB$"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　由图知 $\\overline{S}=0$（芯片使能），地址输入 $A_2A_1A_0 = CBA$，数据端 $D_1 = D_4 = D_5 = D_7 = 1$、$D_0 = D_2 = D_3 = D_6 = 0$。写出输出函数：\n$$L = \\sum_m(1,4,5,7) = \\overline{C}\\overline{B}A + C\\overline{B}\\overline{A} + C\\overline{B}A + CBA$$\n复用 $m_5 = C\\overline{B}A$ 分别与 $m_1, m_4, m_7$ 合并：\n$$L = \\overline{B}A + C\\overline{B} + CA$$\n选 C。"
    },
    {
      "id": "past-2014s-06",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 单选 06",
      "number": "单选 06",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "24"
      ],
      "stem": "为将 D 触发器转换为 T 触发器，图一.6 所示电路的虚线框内应是（　）。\n\n> **原卷图一.6 接线说明**：右侧为上升沿触发 D 触发器（时钟接 $CP$）；左侧为一二输入虚线框门电路，**上输入端接自 D 触发器的反相输出端 $\\overline{Q}$（带圆圈）**，下输入端接输入信号 $T$，虚线框输出接至触发器的 $D$ 端。",
      "options": [
        "或非门",
        "与非门",
        "异或门",
        "同或门"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　T 触发器特性方程为 $Q^{n+1} = T \\oplus Q^n = T\\overline{Q^n} + \\overline{T}Q^n$，D 触发器特性方程为 $Q^{n+1} = D$。本题图一.6 的反馈线取自**反相输出端 $\\overline{Q}$**，令 $X = \\overline{Q^n}$（则 $\\overline{X} = Q^n$），把目标表达式改写为 $T$ 与 $\\overline{Q^n}$ 的函数：\n$$D = T\\overline{Q^n} + \\overline{T}Q^n = T\\cdot(\\overline{Q^n}) + \\overline{T}\\cdot\\overline{(\\overline{Q^n})} = T \\odot \\overline{Q^n}$$\n因此虚线框内必须是**同或门（D）**。\n\n**跨卷对比**：本题反馈接 **$\\overline{Q}$**，选**同或门**；而 `2014-2015第二学期A卷` 单选 06（图 1.6）反馈接 **$Q$**，必须选**异或门**。审题时先盯紧反馈线有没有输出小圆圈！"
    },
    {
      "id": "past-2014s-07",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 单选 07",
      "number": "单选 07",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "23"
      ],
      "stem": "在下列逻辑部件中，不属于组合逻辑部件的是（　）。",
      "options": [
        "译码器",
        "编码器",
        "全加器",
        "寄存器"
      ],
      "correct": 3,
      "solution": "**参考答案**　D\n\n**解析**　译码器、编码器、全加器的任意时刻输出仅取决于当前输入，均属于组合逻辑电路；寄存器由触发器组成，具有状态存储记忆功能，属于**时序逻辑部件**。"
    },
    {
      "id": "past-2014s-08",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 单选 08",
      "number": "单选 08",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "23"
      ],
      "stem": "图 1.8 所示电路中，能完成 $Q^{n+1} = \\overline{Q^n}$ 逻辑功能的电路是（　）。\n\n![图真题-20-四触发器接法](./img/图真题-20-四触发器接法.png)",
      "options": [
        "图 A（JK 触发器，$J = Q,\\; K = 1$）",
        "图 B（D 触发器，$D = \\overline{Q}$）",
        "图 C（JK 触发器，$J = \\overline{Q},\\; K = 0$）",
        "图 D（JK 触发器，$J = 0,\\; K = 0$）"
      ],
      "correct": 1,
      "solution": "**参考答案**　B\n\n**解析**　逐项代入触发器特性方程：\n- **A**：$Q^{n+1} = Q^n\\overline{Q^n} + 0\\cdot Q^n = 0$（恒置 0）；\n- **B**：$Q^{n+1} = D = \\overline{Q^n}$（每次触发翻转，符合题意）；\n- **C**：$Q^{n+1} = \\overline{Q^n}\\cdot\\overline{Q^n} + 1\\cdot Q^n = \\overline{Q^n} + Q^n = 1$（恒置 1；注：若 C 接 $J=Q, K=0$ 则为保持，均不符合）；\n- **D**：$Q^{n+1} = 0\\cdot\\overline{Q^n} + 1\\cdot Q^n = Q^n$（保持）。"
    },
    {
      "id": "past-2014s-09",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 单选 09",
      "number": "单选 09",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "25",
        "26"
      ],
      "stem": "用 $1\\text{K}\\times 4$ 位的 DRAM 设计 $4\\text{K}\\times 8$ 位的存储器系统需要的芯片数和地址线的根数是（　）。",
      "options": [
        "16 片，10 根",
        "8 片，10 根",
        "8 片，12 根",
        "16 片，12 根"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　\n- **所需芯片数**：$\\dfrac{4\\text{K}\\times 8}{1\\text{K}\\times 4} = 4 \\times 2 = 8$ 片（4 组字扩展 × 每组 2 片位扩展）。\n- **系统地址线根数**：总字数 $4\\text{K} = 2^2 \\times 2^{10} = 2^{12}$，故共需 **12 根**地址线（低 10 根 $A_9\\sim A_0$ 并接各芯片作片内寻址，高 2 根 $A_{11}A_{10}$ 经 2-4 译码器产生 4 路片选信号）。"
    },
    {
      "id": "past-2014s-10",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 单选 10",
      "number": "单选 10",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "39"
      ],
      "stem": "有一 A/D 转换器，其输入和输出有理想的线性关系。当分别输入 $0\\text{V}$ 和 $5\\text{V}$ 电压时，输出的数字量为 $\\text{00H}$ 和 $\\text{FFH}$，可求得当输入 $2\\text{V}$ 电压时，电路输出的数字量为（　）。",
      "options": [
        "$\\text{80H}$",
        "$\\text{67H}$",
        "$\\text{66H}$",
        "$\\text{5FH}$"
      ],
      "correct": 2,
      "solution": "**参考答案**　C\n\n**解析**　$(\\text{FF})_{16} = 255$，由线性比例得 $D = \\frac{2}{5}\\times 255 = 102 = 6\\times 16 + 6 = (\\text{66})_{16}$，选 C。"
    },
    {
      "id": "past-2014s-11",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 大题 二",
      "number": "大题 二",
      "type": "综合大题",
      "chapter": "ch2",
      "points": 12,
      "kps": [
        "09"
      ],
      "stem": "（本题 12 分）将下列具有约束条件的函数化简成为最简与或式，$\\sum_d$ 为约束项之和：\n1. $F_1(A,B,C,D) = \\sum_m(1,2,4,12,14) + \\sum_d(5,6,7,8,9,10)$\n2. $\\begin{cases} F_2(A,B,C) = \\sum_m(2,3,4) \\\\ AB + AC = 0 \\end{cases}$",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n1. $F_1 = B\\overline{D} + C\\overline{D} + \\overline{A}\\overline{C}D$（或 $F_1 = B\\overline{D} + C\\overline{D} + \\overline{B}\\overline{C}D$）\n2. $F_2 = A + B$\n\n**解析**　\n1. **$F_1$ 卡诺图化简**：\n\n| $AB \\backslash CD$ | 00 | 01 | 11 | 10 |\n| :---: | :---: | :---: | :---: | :---: |\n| **00** | 0 | 1 | 0 | 1 |\n| **01** | 1 | × | × | × |\n| **11** | 1 | 0 | 0 | 1 |\n| **10** | × | × | 0 | × |\n\n   - 覆盖 $m_{12}, m_{14}, m_4$：圈 $(m_4, d_6, m_{12}, m_{14})$ 得 $B\\overline{D}$；\n   - 覆盖 $m_2$：圈整列 $CD=10$，即 $(m_2, d_6, m_{14}, d_{10})$ 得 $C\\overline{D}$；\n   - 覆盖 $m_1$：可选 $(m_1, d_5)$ 得 $\\overline{A}\\overline{C}D$，或选 $(m_1, d_9)$ 得 $\\overline{B}\\overline{C}D$（均无法扩为 4 格圈，因为 $m_{13}=0, m_3=0$）。\n   - 故 $F_1 = B\\overline{D} + C\\overline{D} + \\overline{A}\\overline{C}D$ 或 $F_1 = B\\overline{D} + C\\overline{D} + \\overline{B}\\overline{C}D$。\n\n2. **$F_2$ 约束项展开与卡诺图化简**：\n   - 约束条件 $AB + AC = 0$ 说明使 $AB + AC = 1$ 的输入组合不会出现，即 $AB = 1$（$m_6, m_7$）与 $AC = 1$（$m_5, m_7$）为无关项，故 $\\sum_d(5, 6, 7)$。\n   - 写出卡诺图：\n\n| $A \\backslash BC$ | 00 | 01 | 11 | 10 |\n| :---: | :---: | :---: | :---: | :---: |\n| **0** | 0 | 0 | 1 | 1 |\n| **1** | 1 | × | × | × |\n\n   - $A=1$ 整行 $(m_4, d_5, d_7, d_6)$ 圈得 $A$；$B=1$ 四格 $(m_2, m_3, d_6, d_7)$ 圈得 $B$。\n   - 故 $F_2 = A + B$。"
    },
    {
      "id": "past-2014s-12",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 大题 三",
      "number": "大题 三",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 12,
      "kps": [
        "16"
      ],
      "stem": "（本题 12 分）试分析图三所示的组合逻辑电路。\n1. 写出输出逻辑表达式；\n2. 化为最简与或式；\n3. 列出真值表；\n4. 说明逻辑功能。\n\n![图真题-14A-全加器分析](./img/图真题-14A-全加器分析.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　$Y_1 = AB + AC + BC$，$Y_2 = A \\oplus B \\oplus C = \\overline{A}\\overline{B}C + \\overline{A}B\\overline{C} + A\\overline{B}\\overline{C} + ABC$；逻辑功能为 **1 位二进制全加器**（$Y_2$ 为本位和，$Y_1$ 为向高位的进位输出）。\n\n**解析**　\n1. **输出逻辑表达式**：\n   - 上方异或门输出 $A \\oplus B$，下方异或门输出：\n     $$Y_2 = (A \\oplus B) \\oplus C = A \\oplus B \\oplus C$$\n   - 顶部与或非门输出 $\\overline{AB + C(A \\oplus B)}$，经右上角非门取反得：\n     $$Y_1 = \\overline{\\overline{AB + C(A \\oplus B)}} = AB + C(A \\oplus B)$$\n2. **化为最简与或式**：\n   - $Y_1 = AB + C(A\\overline{B} + \\overline{A}B) = AB + AC\\overline{B} + \\overline{A}BC = AB + AC + BC$；\n   - $Y_2 = \\overline{A}\\overline{B}C + \\overline{A}B\\overline{C} + A\\overline{B}\\overline{C} + ABC = \\sum_m(1,2,4,7)$（四最小项在卡诺图上互不相邻，已是最简与或式）。\n3. **真值表**：\n\n| $A$ | $B$ | $C$ | $Y_1$（进位） | $Y_2$（本位和） |\n| :---: | :---: | :---: | :---: | :---: |\n| 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 0 | 1 |\n| 0 | 1 | 0 | 0 | 1 |\n| 0 | 1 | 1 | 1 | 0 |\n| 1 | 0 | 0 | 0 | 1 |\n| 1 | 0 | 1 | 1 | 0 |\n| 1 | 1 | 0 | 1 | 0 |\n| 1 | 1 | 1 | 1 | 1 |\n\n4. **逻辑功能**：实现 **1 位二进制全加器**功能（$A, B$ 为两位加数，$C$ 为低位进位输入，$Y_2$ 为本位和，$Y_1$ 为向高位的进位输出）。"
    },
    {
      "id": "past-2014s-13",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 大题 四",
      "number": "大题 四",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 12,
      "kps": [
        "18"
      ],
      "stem": "（本题 12 分）试用图四所示的一片 3 线-8 线译码器 T3138（74138）和与非门同时实现下列函数：\n1. $Y = A \\oplus B \\oplus C$\n2. $Z = AB + BC + AC$",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　令 $A_2A_1A_0 = ABC$，使能端 $S_1 = 1,\\; \\overline{S_2} = \\overline{S_3} = 0$，外加两个 4 输入与非门分别实现：\n$$Y = \\overline{\\overline{Y_1}\\,\\overline{Y_2}\\,\\overline{Y_4}\\,\\overline{Y_7}}, \\qquad Z = \\overline{\\overline{Y_3}\\,\\overline{Y_5}\\,\\overline{Y_6}\\,\\overline{Y_7}}$$\n\n**解析**　\n1. **使能与地址分配**：将输入变量 $A, B, C$ 分别接入 74138 的地址端 $A_2, A_1, A_0$，使能端接 $S_1 = 1$（接高电平）、$\\overline{S_2} = \\overline{S_3} = 0$（接地），此时各低有效译码输出满足 $\\overline{Y_i} = \\overline{m_i}$。\n2. **展开为最小项并由摩根律化为与非式**：\n   - $Y = A \\oplus B \\oplus C = \\overline{A}\\overline{B}C + \\overline{A}B\\overline{C} + A\\overline{B}\\overline{C} + ABC = \\sum_m(1,2,4,7) = \\overline{\\overline{m_1}\\,\\overline{m_2}\\,\\overline{m_4}\\,\\overline{m_7}} = \\overline{\\overline{Y_1}\\,\\overline{Y_2}\\,\\overline{Y_4}\\,\\overline{Y_7}}$；\n   - $Z = AB + BC + AC = \\overline{A}BC + A\\overline{B}C + AB\\overline{C} + ABC = \\sum_m(3,5,6,7) = \\overline{\\overline{m_3}\\,\\overline{m_5}\\,\\overline{m_6}\\,\\overline{m_7}} = \\overline{\\overline{Y_3}\\,\\overline{Y_5}\\,\\overline{Y_6}\\,\\overline{Y_7}}$。\n3. **连线参考图**（注意图中 $S_1$ 接高电平 `1`、$\\overline{S_2}\\overline{S_3}$ 接地，两个 4 输入与非门输出即全加器的本位和 $Y$ 与进位 $Z$）：\n\n![图真题-18A-74138全加器答](./img/图真题-18A-74138全加器答.png)"
    },
    {
      "id": "past-2014s-14",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 大题 五",
      "number": "大题 五",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 12,
      "kps": [
        "29"
      ],
      "stem": "（本题 12 分）分析图五所示电路，说明电路的逻辑功能。\n\n![图真题-14A-三D异步加法](./img/图真题-14A-三D异步加法.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　该电路为**三位异步二进制加法计数器**（模 8 计数器），有效循环为 $Q_3Q_2Q_1$ 从 `000` 递增至 `111` 后回到 `000`，**能够自启动**。\n\n**解析**　\n1. **时钟方程、驱动方程与状态方程**：三片均为上升沿触发 D 触发器，均接成 $D_i = \\overline{Q_i}$（二分频 $T'$ 触发器）：\n   - 时钟方程：$C_1 = CP\\uparrow$，$C_2 = \\overline{Q_1}\\uparrow$（等价于 $Q_1\\downarrow$），$C_3 = \\overline{Q_2}\\uparrow$（等价于 $Q_2\\downarrow$）；\n   - 状态方程：\n     $$Q_1^{n+1} = \\overline{Q_1^n}\\;(CP\\uparrow), \\qquad Q_2^{n+1} = \\overline{Q_2^n}\\;(Q_1\\downarrow), \\qquad Q_3^{n+1} = \\overline{Q_3^n}\\;(Q_2\\downarrow)$$\n2. **逐拍波形演变**（设初态 $Q_3Q_2Q_1 = 000$，低位由 `1→0` 产生下降沿时高位翻转，即“逢二进一”）：\n\n| $CP$ 上升沿序号 | 0（初态） | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| $Q_1$ | 0 | 1 | 0（↓触 $Q_2$） | 1 | 0（↓触 $Q_2$） | 1 | 0（↓触 $Q_2$） | 1 | 0（↓触 $Q_2$） |\n| $Q_2$ | 0 | 0 | 1 | 1 | 0（↓触 $Q_3$） | 0 | 1 | 1 | 0（↓触 $Q_3$） |\n| $Q_3$ | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 0 |\n| 状态 $Q_3Q_2Q_1$ | `000` | `001` | `010` | `011` | `100` | `101` | `110` | `111` | `000` |\n\n3. **完整状态图与功能结论**：\n\n```mermaid\nflowchart LR\n    000 --> 001 --> 010 --> 011 --> 100 --> 101 --> 110 --> 111 --> 000\n```\n\n   全部 8 个状态均在有效循环中，无无效状态，因此电路为**三位异步二进制加法计数器**，且**能够自启动**。"
    },
    {
      "id": "past-2014s-15",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 大题 六",
      "number": "大题 六",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "31"
      ],
      "stem": "（本题 10 分）用两片同步十进制加法计数器 74160 及合适的门电路构成 66 进制计数器，画出连线图。",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　采用**整体同步置数法**（状态 `00~65`）：两片共接时钟 $CP$，个位片 $S_1 = S_2 = 1$、进位输出 $C$ 接十位片 $S_1, S_2$；两片 $\\overline{R} = 1$、预置端 $D_3D_2D_1D_0 = 0000$；用 1 个 4 输入与非门译码终态 `65`，即 $\\overline{LD}_{\\text{个}} = \\overline{LD}_{\\text{十}} = \\overline{Q_{2,\\text{十}}\\,Q_{1,\\text{十}}\\,Q_{2,\\text{个}}\\,Q_{0,\\text{个}}}$。\n\n**解析**　\n1. **级联方式（100 进制基础框架）**：两片 74160 均为同步十进制加法计数器，采用同步进位级联——两片共接 $CP$，个位片计数使能 $S_1 = S_2 = 1$，个位进位输出 $C$ 接十位片 $S_1, S_2$（仅当个位计至 9 时 $C=1$，下一个 $CP$ 上升沿十位加 1、个位归 0）。\n2. **整体反馈同步置零（截断为 66 进制）**：\n   - 有效状态为十进制 `00` ~ `65`（共 66 个状态）。同步置数法取**终态 `65`**：十位为 $6 = (0110)_2$，个位为 $5 = (0101)_2$。\n   - 在 `00~65` 范围内，首次同时满足十位 $Q_2Q_1=11$ 且个位 $Q_2Q_0=11$ 的状态正是 `65`，故译码反馈信号为：\n     $$\\overline{LD}_{\\text{个}} = \\overline{LD}_{\\text{十}} = \\overline{Q_{2,\\text{十}}\\,Q_{1,\\text{十}}\\,Q_{2,\\text{个}}\\,Q_{0,\\text{个}}}$$\n   - 两片预置数据端 $D_3D_2D_1D_0$ 全接 `0`，异步清零端 $\\overline{R}$ 全接 `1`。当计至 `65` 时两片 $\\overline{LD}$ 同时变低，下一个 $CP$ 上升沿同步置零回到 `00`。\n3. **连线参考图**（注意补充画全十位片 $D_3\\sim D_0$ 接 `0` 及两片 $\\overline{R}$ 接 `1`）：\n\n![图真题-14A-双74160模66答](./img/图真题-14A-双74160模66答.png)"
    },
    {
      "id": "past-2014s-16",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 大题 七",
      "number": "大题 七",
      "type": "综合大题",
      "chapter": "ch5",
      "points": 12,
      "kps": [
        "26"
      ],
      "stem": "（本题 12 分）用 3 片 RAM2114（$1\\text{k}\\times 4$）组成图七所示电路。\n1. 分析图示电路存储器的容量是多少？\n2. 写出每一片 RAM2114 的地址范围（用十六进制表示）；\n3. 图示电路是对 RAM2114 进行字扩展？还是位扩展？或者是字位同时进行扩展？\n4. 若要实现 $2\\text{k}\\times 8$ 的存储器，需要多少片 2114 芯片？图中 74138 译码器在译码时输出低电平有效。\n\n![图真题-21-RAM2114字扩展](./img/图真题-21-RAM2114字扩展.png)",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n1. 存储器容量为 **$3\\text{k}\\times 4$ 位**。\n2. 每片地址范围：\n   - `2114-1`：**`2400H ~ 27FFH`**；\n   - `2114-2`：**`2C00H ~ 2FFFH`**；\n   - `2114-3`：**`3400H ~ 37FFH`**（原版答案 P95 末行误将 `2114-3` 印作第二个 `2114-2`）。\n3. **字扩展**。\n4. 需要 **4 片** RAM2114 芯片。\n\n**解析**　\n1. **容量**：3 片 $1\\text{k}\\times 4$ 芯片的 4 位数据总线 $D_3\\sim D_0$ 并联，片选信号分别由 74138 的 $\\overline{Y_1}, \\overline{Y_3}, \\overline{Y_5}$ 独立控制，因此总容量为 $3\\times 1\\text{k}\\times 4 = 3\\text{k}\\times 4$ 位。\n2. **十六进制地址范围**：\n   - 74138 使能条件：$\\overline{S_3}=A_{15}=0$、$\\overline{S_2}=A_{14}=0$、$S_1=A_{13}=1$，即 $A_{15}A_{14}A_{13}=001$。\n   - 译码输入：$A_2A_1A_0 = A_{12}A_{11}A_{10}$；片内地址：$A_9\\sim A_0$ 从全 `0` 到全 `1`。\n   - `2114-1`（$\\overline{Y_1}$ 有效，$A_{12}A_{11}A_{10}=001$）：`0010 0100 0000 0000` ~ `0010 0111 1111 1111` $\\Rightarrow$ **`2400H ~ 27FFH`**；\n   - `2114-2`（$\\overline{Y_3}$ 有效，$A_{12}A_{11}A_{10}=011$）：`0010 1100 0000 0000` ~ `0010 1111 1111 1111` $\\Rightarrow$ **`2C00H ~ 2FFFH`**；\n   - `2114-3`（$\\overline{Y_5}$ 有效，$A_{12}A_{11}A_{10}=101$）：`0011 0100 0000 0000` ~ `0011 0111 1111 1111` $\\Rightarrow$ **`3400H ~ 37FFH`**。\n3. **扩展类型**：字数由 $1\\text{k}$ 扩展为 $3\\text{k}$，字长保持 4 位不变，为**字扩展**。\n4. **芯片数**：$\\dfrac{2\\text{k}\\times 8}{1\\text{k}\\times 4} = 4$ 片。"
    },
    {
      "id": "past-2014s-17",
      "paper": "2014s",
      "sourceGroup": "past",
      "source": "2013-2014 第二学期 A 卷 · 大题 八",
      "number": "大题 八",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "32"
      ],
      "stem": "（本题 10 分）试用 74160 和数据选择器 74151 设计一个 `011001` 序列信号发生器。\n要求：列出 74160 的状态转换图，画出接线图。",
      "options": [],
      "correct": null,
      "solution": "**参考答案**　\n- **74160 构模 6 计数器**（有效状态 `0000~0101`）：$S_1 = S_2 = \\overline{R} = 1$，$D_3D_2D_1D_0 = 0000$，$\\overline{LD} = \\overline{Q_2 Q_0}$。\n- **74151 映射序列 `011001`**：地址端 $A_2A_1A_0 = Q_2Q_1Q_0$，选通端 $\\overline{S} = 0$，数据输入端 $D_0 = D_3 = D_4 = 0$、$D_1 = D_2 = D_5 = 1$（$D_6, D_7$ 为无关项，悬空或接地），$Y$ 输出循环序列 `011001`。\n\n**解析**　\n1. **确定计数模值与 74160 反馈逻辑**：\n   - 待产生序列 `011001` 长度 $M = 6$，需用 74160 构成 **6 进制计数器**。\n   - 采用同步置数法：预置初态 $D_3D_2D_1D_0 = 0000$，有效状态取 `0000 → 0001 → 0010 → 0011 → 0100 → 0101`，终态为 `0101`（5）。\n   - 在 `0000~0101` 内首次满足 $Q_2Q_0 = 11$ 的状态即 `0101`，故同步置数反馈逻辑为：\n     $$\\overline{LD} = \\overline{Q_2 Q_0}$$\n     其余引脚接 $S_1 = S_2 = 1$，$\\overline{R} = 1$。\n2. **74160 完整状态转换图（含无效态自启动核验）**：\n   按实际简化译码 $\\overline{LD} = \\overline{Q_2 Q_0}$ 逐态核对无效态：`0110` 下一步到 `0111`，而 `0111` 也满足 $Q_2Q_0 = 11$ 故 $\\overline{LD}=0$、下一步直接同步置回 `0000`；`1000 → 1001 → 0000`。全部无效状态均汇入主循环，**能够自启动**（注：原版答案 P95 状态图按四变量全译码画成 `0110→0111→1000→1001→0000`，两种译码均能自启动，按简化电路 $\\overline{Q_2Q_0}$ 则 `0111` 提前返回 `0000`）：\n\n```mermaid\nflowchart LR\n    0000 --> 0001 --> 0010 --> 0011 --> 0100 --> 0101 --> 0000\n    0110 --> 0111 --> 0000\n    1000 --> 1001 --> 0000\n```\n\n3. **74151 数据输入分配与完整接线表**：\n\n| 74160 状态 $Q_3Q_2Q_1Q_0$ | 74151 选中端（$A_2A_1A_0=Q_2Q_1Q_0$） | 目标输出序列 $Y$ | 74151 数据端接法 |\n| :---: | :---: | :---: | :---: |\n| `0000` | $D_0$ | 0 | $D_0 = 0$ |\n| `0001` | $D_1$ | 1 | $D_1 = 1$ |\n| `0010` | $D_2$ | 1 | $D_2 = 1$ |\n| `0011` | $D_3$ | 0 | $D_3 = 0$ |\n| `0100` | $D_4$ | 0 | $D_4 = 0$ |\n| `0101` | $D_5$ | 1 | $D_5 = 1$ |\n\n   - **接线要点**：\n     1. 74160：$S_1, S_2, \\overline{R}$ 接 `1`；$D_3, D_2, D_1, D_0$ 接 `0`；$CP$ 接外部时钟；$Q_2, Q_0$ 接 2 输入与非门，其输出接 $\\overline{LD}$；$Q_2, Q_1, Q_0$ 分别连至 74151 的 $A_2, A_1, A_0$（$Q_3, C$ 悬空）。\n     2. 74151：$\\overline{S}$ 接 `0`；$D_1, D_2, D_5$ 并接 `1`；$D_0, D_3, D_4$ 并接 `0`；$D_6, D_7$ 悬空或接地；$Y$ 为序列信号输出端。"
    },
    {
      "id": "mock-a-01",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 单选 1.1",
      "number": "单选 1.1",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "01",
        "03"
      ],
      "stem": "十进制数 $3.625$ 的二进制数和 $8421\\text{BCD}$ 码分别为（ ）。",
      "options": [
        "$11.11$ 和 $11.001$",
        "$11.101$ 和 $0011.011000100101$",
        "$11.01$ 和 $11.011000100101$",
        "$11.101$ 和 $11.101$"
      ],
      "correct": 1,
      "solution": "**答案**：**B**（选对得 2 分，错选或不选得 0 分）\n\n**推导**：\n1. **转二进制**：整数部分 $3 = 2 + 1 = (11)_2$；小数部分 $0.625 = 0.5 + 0.125 = 2^{-1} + 2^{-3} = (0.101)_2$，合得 $(11.101)_2$。\n2. **转 8421BCD 码**：按十进制每位独立编码，$3 \\to 0011$，$6 \\to 0110$，$2 \\to 0010$，$5 \\to 0101$，合得 $(0011.011000100101)_{8421\\text{BCD}}$。"
    },
    {
      "id": "mock-a-02",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 单选 1.2",
      "number": "单选 1.2",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "09"
      ],
      "stem": "下列关于卡诺图的说法中，**错误**的是（ ）。",
      "options": [
        "任何逻辑函数都可以用卡诺图表示",
        "逻辑函数的卡诺图是唯一的",
        "同一个卡诺图化简结果可能不是唯一的",
        "卡诺图中 $1$ 的个数和 $0$ 的个数相同"
      ],
      "correct": 3,
      "solution": "**答案**：**D**（选对得 2 分）\n\n**推导**：卡诺图是真值表的几何展开，任何逻辑函数的卡诺图唯一确定（A、B 正确）；同一卡诺图在存在多种等价最简覆盖时，最简式可不唯一（C 正确）；但 $1$ 的个数与 $0$ 的个数取决于函数本身，不必相等（例如 $F=AB$ 中 $1$ 只有 1 个、$0$ 有 3 个），故 D 错误。"
    },
    {
      "id": "mock-a-03",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 单选 1.3",
      "number": "单选 1.3",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "11"
      ],
      "stem": "和 TTL 门电路相比，CMOS 门电路最突出的优点在于（ ）。",
      "options": [
        "可靠性高",
        "抗干扰能力强",
        "速度快",
        "功耗低"
      ],
      "correct": 3,
      "solution": "**答案**：**D**（选对得 2 分）\n\n**推导**：CMOS 互补对称结构在稳态下总有一管截止、静态电流近乎为零（静态功耗仅 nW 级），相比双极型 TTL 门（mW 级静态功耗），**功耗低**是最突出的优点（历年真题 6 卷高频原题）。"
    },
    {
      "id": "mock-a-04",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 单选 1.4",
      "number": "单选 1.4",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "19"
      ],
      "stem": "八选一数据选择器 `74HC151` 组成的组合电路如下图所示，则输出函数 $L$ 为（ ）。\n\n![图真题-23B-74HC151](./img/图真题-23B-74HC151.png)",
      "options": [
        "$L = BA + CA + C\\overline{B}$",
        "$L = \\overline{B}A + C\\overline{A} + C\\overline{B}$",
        "$L = \\overline{B}A + CA + C\\overline{B}$",
        "$L = \\overline{B}A + CA + CB$"
      ],
      "correct": 2,
      "solution": "**答案**：**C**（选对得 2 分）\n\n**推导**：\n1. 使能端 $\\overline{E} = 0$ 有效，地址端 $S_2 S_1 S_0 = CBA$。\n2. 读数据端：$D_1 = D_4 = D_5 = D_7 = 1$，其余为 $0$，故\n   $$L = m_1 + m_4 + m_5 + m_7 = \\overline{C}\\overline{B}A + C\\overline{B}\\overline{A} + C\\overline{B}A + CBA$$\n3. 两两合并化简：\n   - $m_1 + m_5 = \\overline{B}A$\n   - $m_4 + m_5 = C\\overline{B}$\n   - $m_5 + m_7 = CA$\n   故 $L = \\overline{B}A + CA + C\\overline{B}$，选 **C**。"
    },
    {
      "id": "mock-a-05",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 单选 1.5",
      "number": "单选 1.5",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "24"
      ],
      "stem": "为实现将 JK 触发器转换为 D 触发器，应使（ ）。",
      "options": [
        "$J = D,\\ K = \\overline{D}$",
        "$J = \\overline{D},\\ K = D$",
        "$J = K = D$",
        "$J = K = \\overline{D}$"
      ],
      "correct": 0,
      "solution": "**答案**：**A**（选对得 2 分）\n\n**推导**：对比两者的特性方程：\n- D 触发器：$Q^{n+1} = D = D\\overline{Q^n} + D Q^n$；\n- JK 触发器：$Q^{n+1} = J\\overline{Q^n} + \\overline{K} Q^n$。\n令系数对应相等得 $J = D$、$\\overline{K} = D \\Rightarrow K = \\overline{D}$，选 **A**。"
    },
    {
      "id": "mock-a-06",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 单选 1.6",
      "number": "单选 1.6",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "32"
      ],
      "stem": "为了把串行输入的数据转换为并行输出的数据，可以使用（ ）。",
      "options": [
        "数码寄存器",
        "移位寄存器",
        "计数器",
        "存储器"
      ],
      "correct": 1,
      "solution": "**答案**：**B**（选对得 2 分）\n\n**推导**：移位寄存器在时钟驱动下逐拍串行移入数据，移满后从各触发器输出端并行读出，是串/并转换的标准部件。"
    },
    {
      "id": "mock-a-07",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 单选 1.7",
      "number": "单选 1.7",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "30"
      ],
      "stem": "已知时钟脉冲频率为 $f_{CP}$，欲得到频率为 $0.2 f_{CP}$ 的矩形波形，应采用（ ）。",
      "options": [
        "五进制计数器",
        "五位二进制计数器",
        "单稳态触发器",
        "多谐振荡器"
      ],
      "correct": 0,
      "solution": "**答案**：**A**（选对得 2 分）\n\n**推导**：$0.2 f_{CP} = \\dfrac{f_{CP}}{5}$，需要 **5 分频**，即模 $M = 5$ 的**五进制计数器**（注意区分：五位二进制计数器为 $2^5 = 32$ 分频）。"
    },
    {
      "id": "mock-a-08",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 单选 1.8",
      "number": "单选 1.8",
      "type": "单选题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "35"
      ],
      "stem": "单稳态触发器的输出脉冲宽度 $T_W$ 取决于（ ）。",
      "options": [
        "触发脉冲的宽度",
        "触发脉冲的幅度",
        "电路本身的电容、电阻参数",
        "电源电压的数值"
      ],
      "correct": 2,
      "solution": "**答案**：**C**（选对得 2 分）\n\n**推导**：单稳态触发器暂稳态的维持时间完全由外接定时元件 $R、C$ 决定（如 555 单稳态 $T_W = 1.1RC$），与触发脉冲宽度、幅度及电源电压无关。"
    },
    {
      "id": "mock-a-09",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 单选 1.9",
      "number": "单选 1.9",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "39"
      ],
      "stem": "有一 A/D 转换器，其输入和输出有理想的线性关系。当分别输入 $0\\text{ V}$ 和 $5\\text{ V}$ 电压时，输出的数字量为 $\\text{00H}$ 和 $\\text{FFH}$，可求得当输入 $2\\text{ V}$ 电压时，电路输出的数字量为（ ）。",
      "options": [
        "$\\text{80H}$",
        "$\\text{67H}$",
        "$\\text{66H}$",
        "$\\text{6FH}$"
      ],
      "correct": 2,
      "solution": "**答案**：**C**（选对得 2 分）\n\n**推导**：$\\text{FFH} = (255)_{10}$。由线性比例关系：\n$$D = \\frac{2}{5} \\times 255 = 102 = 6 \\times 16 + 6 = (\\text{66})_{\\text{H}}$$\n选 **C**。"
    },
    {
      "id": "mock-a-10",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 单选 1.10",
      "number": "单选 1.10",
      "type": "单选题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "在 Verilog HDL 语言中，已知 `a = 4'b1011`（原卷印作 `4b'1011`），那么归约运算 `&a` 的结果为（ ）。",
      "options": [
        "`4'b1011`",
        "`4'b1111`",
        "`1'b1`",
        "`1'b0`"
      ],
      "correct": 3,
      "solution": "**答案**：**D**（选对得 2 分）\n\n**推导**：单目 `&` 是**归约与（缩位与）运算符**，将操作数所有位依次相与并输出 1 位结果：`&4'b1011 = 1 & 0 & 1 & 1 = 1'b0`，选 **D**。"
    },
    {
      "id": "mock-a-11",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 二、逻辑函数卡诺图化简",
      "number": "二、逻辑函数卡诺图化简",
      "type": "综合大题",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "09"
      ],
      "stem": "**二、逻辑函数卡诺图化简（本题 10 分，每小题 5 分）**\n\n用卡诺图化简下列两个逻辑函数，写出它们的**最简与或表达式**：\n\n1. $Y_1(A,B,C,D) = \\overline{A}B\\overline{C} + AB\\overline{C} + ABC + \\overline{B}\\overline{C}D$\n2. $\\begin{cases} Y_2(A,B,C,D) = \\sum m(0, 2, 5, 8, 9) \\\\ AB + BC = 0 \\end{cases}$",
      "options": [],
      "correct": null,
      "solution": "**给分标准**：每小题 5 分（正确画出卡诺图 2 分，正确圈组并写出最简与或式 3 分）。\n\n### (1) 化简 $Y_1$\n1. **填入卡诺图**：\n   - $\\overline{A}B\\overline{C} \\to m_4, m_5$；$AB\\overline{C} \\to m_{12}, m_{13}$；$ABC \\to m_{14}, m_{15}$；$\\overline{B}\\overline{C}D \\to m_1, m_9$。\n\n   | $AB \\backslash CD$ | 00 | 01 | 11 | 10 |\n   | :-: | :-: | :-: | :-: | :-: |\n   | **00** | 0 | **1** | 0 | 0 |\n   | **01** | **1** | **1** | 0 | 0 |\n   | **11** | **1** | **1** | **1** | **1** |\n   | **10** | 0 | **1** | 0 | 0 |\n\n2. **合并圈组**：\n   - 圈 $\\{m_4, m_5, m_{12}, m_{13}\\} \\to B\\overline{C}$\n   - 圈 $\\{m_{12}, m_{13}, m_{14}, m_{15}\\} \\to AB$\n   - 圈 $\\{m_1, m_5, m_9, m_{13}\\} \\to \\overline{C}D$\n\n**答案**：$Y_1 = B\\overline{C} + AB + \\overline{C}D$\n\n### (2) 化简含约束项的 $Y_2$\n1. **展开约束条件求无关项**：\n   - $AB = 1 \\Rightarrow m_{12}, m_{13}, m_{14}, m_{15}$；\n   - $BC = 1 \\Rightarrow m_6, m_7, m_{14}, m_{15}$；\n   - 故无关项集合 $\\sum d(6, 7, 12, 13, 14, 15)$。\n\n2. **填入卡诺图**：\n\n   | $AB \\backslash CD$ | 00 | 01 | 11 | 10 |\n   | :-: | :-: | :-: | :-: | :-: |\n   | **00** | **1** | 0 | 0 | **1** |\n   | **01** | 0 | **1** | $\\times$ | $\\times$ |\n   | **11** | $\\times$ | $\\times$ | $\\times$ | $\\times$ |\n   | **10** | **1** | **1** | 0 | 0 |\n\n3. **合并圈组（仅把有利于扩圈的 $\\times$ 当 1）**：\n   - 圈 $\\{m_5, m_7, m_{13}, m_{15}\\} \\to BD$\n   - 圈 $\\{m_8, m_9, m_{12}, m_{13}\\} \\to A\\overline{C}$\n   - 圈 $\\{m_0, m_2\\} \\to \\overline{A}\\overline{B}\\overline{D}$（$m_2$ 仅能与 $m_0$ 或 $m_6$ 组 2 格圈，选 $\\{m_0,m_2\\}$ 可一圈同时盖住 $m_0$ 与 $m_2$）\n\n**答案**：$Y_2 = BD + A\\overline{C} + \\overline{A}\\overline{B}\\overline{D}$"
    },
    {
      "id": "mock-a-12",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 三、TTL 门电路连接判错与输出表达式",
      "number": "三、TTL 门电路连接判错与输出表达式",
      "type": "综合大题",
      "chapter": "ch3",
      "points": 10,
      "kps": [
        "13",
        "14"
      ],
      "stem": "**三、TTL 门电路连接判错与输出表达式（本题 10 分，每小题 2 分）**\n\n分析下图所示各 TTL 门电路，判断哪些电路可以正常工作，并写出可正常工作电路的输出逻辑表达式 $Y$。设 TTL 门的开门电阻 $R_{\\text{on}} = 2.0\\text{ k}\\Omega$，关门电阻 $R_{\\text{off}} = 0.7\\text{ k}\\Omega$。\n\n![图真题-23B-五门电路](./img/图真题-23B-五门电路.png)",
      "options": [],
      "correct": null,
      "solution": "**给分标准**：每小题 2 分（正确判别是否正常工作 1 分，可正常工作电路正确写出表达式 1 分；不能正常工作电路给出正确判别及简明理由即得 2 分）。\n\n| 题号 | 能否正常工作 | 依据与输出表达式 |\n| :-: | :-: | :--- |\n| **(a)** | **能** | 两二输入集电极开路（OC）与非门输出线与，并经 $10\\text{ k}\\Omega$ 上拉电阻接 $+5\\text{ V}$ 电源，连接正确。输出 $Y_1 = \\overline{AB}\\cdot\\overline{CD}$。 |\n| **(b)** | **不能** | 两 OC 与非门输出端经 $10\\text{ k}\\Omega$ 电阻接地、缺少接电源的上拉电阻，输出晶体管截止时无法获得高电平，不能正常工作。 |\n| **(c)** | **不能** | 普通推拉式输出 TTL 与非门禁止输出端直接线与短接；当一门输出高电平、另一门输出低电平时将形成极大短路电流烧毁器件。 |\n| **(d)** | **能** | 两个完全相同的普通 TTL 与非门输入端对应并联（均接 $A, B$），两门输入始终相同、输出电平同步一致，不会冲突（可增大负载能力）。输出 $Y_4 = \\overline{AB}$。 |\n| **(e)** | **能** | 两三态反相门输出并联接总线，上门使能受 $C$ 控、下门使能经反相器受 $\\overline{C}$ 控，任一时刻仅一门选通而另一门呈高阻态，无总线竞争。输出 $Y_5 = C\\overline{B} + \\overline{C}\\overline{A}$。 |"
    },
    {
      "id": "mock-a-13",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 四、组合逻辑综合设计与 MSI 译码器应用",
      "number": "四、组合逻辑综合设计与 MSI 译码器应用",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 14,
      "kps": [
        "17",
        "18"
      ],
      "stem": "**四、组合逻辑综合设计与 MSI 译码器应用（本题 14 分）**\n\n### (1) 水箱液位状态显示电路设计（8 分）\n\n为检测水箱液位，在箱壁自上而下依次安置三个水位检测元件 $A$（最高）、$B$（中间）、$C$（最低）。当水面低于检测元件时输出低电平 `0`，高于检测元件时输出高电平 `1`。\n\n```text\n    ┌──────────┐\n    │          ├─ A（最高液位）\n    │ ~~~~~~~~ │  ← 正常状态（仅绿灯 G 亮）\n    │          ├─ B（中间液位）\n    │          │\n    │          ├─ C（最低液位）\n    └──────────┘\n```\n\n试用**与非门**设计一个水位状态显示电路，要求：\n- 水面在 $A、B$ 之间的正常状态时，仅绿灯 $G$ 亮；\n- 水面在 $B、C$ 之间或 $A$ 以上的异常状态时，仅黄灯 $Y$ 亮；\n- 水面在 $C$ 以下的危险状态时，仅红灯 $R$ 亮。\n\n### (2) 用 74LS138 译码器实现一位全加器（6 分）\n\n试用一片 3 线-8 线译码器 `74LS138`（地址输入 $A_2 A_1 A_0$，使能端 $S_1, \\overline{S_2}, \\overline{S_3}$，低电平有效输出 $\\overline{Y_0} \\sim \\overline{Y_7}$）和必要的与非门，同时实现一位二进制全加器的本位和 $S = A \\oplus B \\oplus C$ 与进位 $C_o = AB + BC + AC$，写出推导式并说明连线方案。",
      "options": [],
      "correct": null,
      "solution": "**给分标准**：\n- 第 (1) 问 8 分：列真值表（含 4 个无关项）3 分 + 卡诺图化简并转与非-与非式 3 分 + 画出与非门电路图 2 分。\n- 第 (2) 问 6 分：将 $S、C_o$ 展开为最小项并用 $\\overline{Y_i}$ 表示 3 分 + 正确使能与门连线 3 分。\n\n### (1) 水箱液位检测电路\n1. **列真值表**：因液面连续，高处传感器为 `1` 时低处必为 `1`，故 $010, 100, 101, 110$ 四种组合不可能出现（记无关项 $\\times$）：\n\n   | $A$ | $B$ | $C$ | 液面位置 | $R$ | $Y$ | $G$ |\n   | :-: | :-: | :-: | :--- | :-: | :-: | :-: |\n   | 0 | 0 | 0 | $C$ 以下（危险） | 1 | 0 | 0 |\n   | 0 | 0 | 1 | $B、C$ 间（异常） | 0 | 1 | 0 |\n   | 0 | 1 | 0 | 不可能 | $\\times$ | $\\times$ | $\\times$ |\n   | 0 | 1 | 1 | $A、B$ 间（正常） | 0 | 0 | 1 |\n   | 1 | 0 | 0 | 不可能 | $\\times$ | $\\times$ | $\\times$ |\n   | 1 | 0 | 1 | 不可能 | $\\times$ | $\\times$ | $\\times$ |\n   | 1 | 1 | 0 | 不可能 | $\\times$ | $\\times$ | $\\times$ |\n   | 1 | 1 | 1 | $A$ 以上（异常） | 0 | 1 | 0 |\n\n2. **卡诺图化简并转与非-与非式**：\n   - $R$：圈 $\\{m_0, m_2, m_4, m_6\\}$ 得 $R = \\overline{C}$；\n   - $G$：圈 $\\{m_2, m_3\\}$ 得 $G = \\overline{A}B = \\overline{\\overline{\\overline{A}B}}$；\n   - $Y$：圈 $\\{m_4, m_5, m_6, m_7\\}$ 与 $\\{m_1, m_5\\}$ 得 $Y = A + \\overline{B}C = \\overline{\\overline{A}\\cdot\\overline{\\overline{B}C}}$。\n\n3. **与非门连线方案**（仅用 2 输入与非门，共 6 个）：\n   - 用 3 个输入短接的与非门分别得到 $\\overline{A}$、$\\overline{B}$、$R = \\overline{C}$；\n   - $\\overline{B}$ 与 $C$ 入与非门得 $\\overline{\\overline{B}C}$，再与 $\\overline{A}$ 入与非门输出 $Y$；\n   - $\\overline{A}$ 与 $B$ 入与非门得 $\\overline{\\overline{A}B}$，再经输入短接与非门反相输出 $G$。\n\n### (2) 74LS138 实现一位全加器\n1. **逻辑表达式转换**：令 $A_2 = A,\\ A_1 = B,\\ A_0 = C$，且 $S_1 = 1,\\ \\overline{S_2} = \\overline{S_3} = 0$，此时 $\\overline{Y_i} = \\overline{m_i}$：\n   $$S = A \\oplus B \\oplus C = \\sum m(1, 2, 4, 7) = \\overline{\\overline{m_1}\\cdot\\overline{m_2}\\cdot\\overline{m_4}\\cdot\\overline{m_7}} = \\overline{\\overline{Y_1}\\cdot\\overline{Y_2}\\cdot\\overline{Y_4}\\cdot\\overline{Y_7}}$$\n   $$C_o = AB + BC + AC = \\sum m(3, 5, 6, 7) = \\overline{\\overline{m_3}\\cdot\\overline{m_5}\\cdot\\overline{m_6}\\cdot\\overline{m_7}} = \\overline{\\overline{Y_3}\\cdot\\overline{Y_5}\\cdot\\overline{Y_6}\\cdot\\overline{Y_7}}$$\n\n2. **参考接线图**（图中 $Y$ 对应和 $S$，$Z$ 对应进位 $C_o$）：\n\n![图真题-18A-74138全加器答](./img/图真题-18A-74138全加器答.png)"
    },
    {
      "id": "mock-a-14",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 五、分立触发器时序逻辑电路分析",
      "number": "五、分立触发器时序逻辑电路分析",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 14,
      "kps": [
        "29"
      ],
      "stem": "**五、分立触发器时序逻辑电路分析（本题 14 分）**\n\n分析下图所示时序逻辑电路（设三个下降沿触发 JK 触发器的初态均为 $Q_2 Q_1 Q_0 = 000$）：\n\n1. 写出各触发器的时钟方程、驱动方程和状态方程；（5 分）\n2. 画出在 $CP$ 作用下的 $Q_0、Q_1、Q_2$ 波形图（至少 6 个时钟脉冲）；（4 分）\n3. 列出完整状态转换表并画出状态图，判断电路能否自启动，说明电路的逻辑功能。（5 分）\n\n![图真题-23B-JK异步时序](./img/图真题-23B-JK异步时序.png)",
      "options": [],
      "correct": null,
      "solution": "**给分标准**：\n- 第 1 问 5 分：时钟方程 1 分 + 驱动方程 2 分 + 状态方程（标明触发沿）2 分；\n- 第 2 问 4 分：6 个脉冲周期内 $Q_0、Q_1、Q_2$ 跳变沿与电平全对得 4 分，错一拍扣 1 分；\n- 第 3 问 5 分：8 态完整状态表/状态图 3 分 + 正确判断能自启动 1 分 + 逻辑功能（异步五进制计数器）1 分。\n\n### 1. 三个方程\n- **时钟方程**（均为下降沿触发）：\n  $$CP_0 = CP,\\quad CP_1 = \\overline{Q_0},\\quad CP_2 = CP$$\n  > 注意：$\\overline{Q_0}\\downarrow \\iff Q_0\\uparrow$，即 $FF_1$ 仅在 $Q_0$ 由 $0 \\to 1$ 跳变时翻转！\n\n- **驱动方程**：\n  $$J_0 = \\overline{Q_2^n},\\ K_0 = 1;\\qquad J_1 = K_1 = 1;\\qquad J_2 = Q_1^n Q_0^n,\\ K_2 = 1$$\n\n- **状态方程**（代入 $Q^{n+1} = J\\overline{Q^n} + \\overline{K}Q^n$）：\n  $$Q_0^{n+1} = \\overline{Q_2^n}\\overline{Q_0^n} \\quad (CP\\downarrow)$$\n  $$Q_1^{n+1} = \\overline{Q_1^n} \\quad (\\overline{Q_0}\\downarrow,\\ \\text{即 } Q_0\\uparrow)$$\n  $$Q_2^{n+1} = Q_1^n Q_0^n \\overline{Q_2^n} \\quad (CP\\downarrow)$$\n\n### 2. 完整状态转换表与波形序列（$Q_2 Q_1 Q_0$）\n\n| 现态 $Q_2^n Q_1^n Q_0^n$ | $Q_0^{n+1}$ | $Q_0$ 跳变 | $Q_1^{n+1}$ | $Q_2^{n+1}$ | 次态 $Q_2^{n+1} Q_1^{n+1} Q_0^{n+1}$ |\n| :-: | :-: | :-: | :-: | :-: | :-: |\n| **000** | 1 | $0\\to 1$（触发 $FF_1$） | 1 | 0 | **011** |\n| **001** | 0 | $1\\to 0$ | 0 | 0 | **000** |\n| **010** | 1 | $0\\to 1$（触发 $FF_1$） | 0 | 0 | **001** |\n| **011** | 0 | $1\\to 0$ | 1 | 1 | **110** |\n| **100** | 0 | $0\\to 0$ | 0 | 0 | **000** |\n| **101** | 0 | $1\\to 0$ | 0 | 0 | **000** |\n| **110** | 0 | $0\\to 0$ | 1 | 0 | **010** |\n| **111** | 0 | $1\\to 0$ | 1 | 0 | **010** |\n\n**6 拍波形电平（初态 `000`，每拍在 $CP\\downarrow$ 处更新）**：\n- `CP`: 初始 `000` → 第 1 拍 `011` → 第 2 拍 `110` → 第 3 拍 `010` → 第 4 拍 `001` → 第 5 拍 `000` → 第 6 拍 `011`。\n- $Q_0$：`0 → 1 → 0 → 0 → 1 → 0 → 1`\n- $Q_1$：`0 → 1 → 1 → 1 → 0 → 0 → 1`\n- $Q_2$：`0 → 0 → 1 → 0 → 0 → 0 → 0`\n\n### 3. 完整状态图与结论\n\n```mermaid\nstateDiagram-v2\n    direction LR\n    000 --> 011\n    011 --> 110\n    110 --> 010\n    010 --> 001\n    001 --> 000\n    100 --> 000\n    101 --> 000\n    111 --> 010\n```\n\n- **逻辑功能**：**异步五进制计数器**（主循环含 5 个有效状态：$000 \\to 011 \\to 110 \\to 010 \\to 001 \\to 000$）。\n- **自启动判定**：三个无效状态 $100、101 \\to 000$，$111 \\to 010$，均经 1 个时钟脉冲进入主循环，故**能够自启动**。（注意避免 `15A/16A` 原版解析误将 `110` 算成自锁态的经典错误！）"
    },
    {
      "id": "mock-a-15",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 六、555 定时器应用电路分析",
      "number": "六、555 定时器应用电路分析",
      "type": "综合大题",
      "chapter": "ch7",
      "points": 10,
      "kps": [
        "35"
      ],
      "stem": "**六、555 定时器应用电路分析（本题 10 分）**\n\n下图所示为简易触摸开关电路，当手摸金属片 $T_1$ 时间时，发光二极管亮；经过一定时间 $T_W$ 后，发光二极管熄灭。\n\n![图真题-23B-555触摸单稳](./img/图真题-23B-555触摸单稳.png)\n\n1. 试问 555 定时器接成何种电路？（2 分）\n2. 计算发光二极管能点亮的时间 $T_W$；（3 分）\n3. 根据图 (b) 给出的输入电压 $v_I$ 波形，画出电容电压 $v_C$ 及输出电压 $v_O$ 的波形图（设 $v_I$ 的负脉冲足够窄，标出关键电平与脉宽）。（5 分）",
      "options": [],
      "correct": null,
      "solution": "**给分标准**：第 1 问 2 分；第 2 问 3 分（公式 2 分 + 数值及单位 1 分）；第 3 问 5 分（$v_C$ 指数充至 $\\frac{2}{3}V_{DD}$ 后快放归零 2.5 分 + $v_O$ 脉宽 $T_W$ 矩形波及对准触发沿 2.5 分）。\n\n### 1. 电路类型\n引脚 6（$\\text{TH}$）与引脚 7（$\\text{DIS}$）短接接定时电容 $C$，引脚 2（$\\overline{\\text{TRIG}}$）作为外部低电平触发端，故 555 定时器接成**单稳态触发器**。\n\n### 2. 脉宽计算\n已知 $R = 200\\text{ k}\\Omega = 2 \\times 10^5\\ \\Omega$，$C = 50\\ \\mu\\text{F} = 50 \\times 10^{-6}\\text{ F}$，则\n$$T_W = 1.1 RC = 1.1 \\times 2 \\times 10^5 \\times 50 \\times 10^{-6} = 11\\text{ s}$$\n\n### 3. 工作波形图\n- 第 1 个负触发脉冲到来（$t = 5\\text{ s}$）：$v_I < \\frac{1}{3}V_{DD}$，电路进入暂稳态，$v_O$ 立即跳至高电平 $V_{DD}$，$v_C$ 从 $0$ 按指数规律充电；\n- 注意两次触发间隔仅 $8\\text{ s} < T_W(11\\text{ s})$，待 $v_C$ 充至 $\\frac{2}{3}V_{DD}$（持续 $T_W = 11\\text{ s}$）后暂稳态结束，$v_C$ 经 7 脚迅速放电归零，$v_O$ 回到 $0$；\n- （按考试标准画法，当两次触发间隔大于 $T_W$ 或窄负脉冲独立触发时，每次触发均产生一个宽为 $T_W$ 的正向脉冲，标准参考波形如下：）\n\n![图真题-23B-555波形答](./img/图真题-23B-555波形答.png)"
    },
    {
      "id": "mock-a-16",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 七、MSI 计数器与数据选择器综合设计",
      "number": "七、MSI 计数器与数据选择器综合设计",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 12,
      "kps": [
        "30",
        "32"
      ],
      "stem": "**七、MSI 计数器与数据选择器综合设计（本题 12 分）**\n\n试用同步十进制计数器 `74160` 和八选一数据选择器 `74151` 设计一个 **`0110011`** 七位序列信号发生器。\n\n要求：\n1. 列出 `74160` 构成的七进制计数器完整状态转换图（含无效态自启动验证）；（4 分）\n2. 写出同步置数端 $\\overline{LD}$ 逻辑式、`74160` 预置数 $D_3D_2D_1D_0$ 及 `74151` 各数据输入端 $D_0 \\sim D_7$ 的赋值；（2 分）\n3. 画出完整的接线图。（6 分）",
      "options": [],
      "correct": null,
      "solution": "**给分标准**：\n- 第 1 问 4 分：有效循环 7 个状态（`0000~0110`）2 分 + 无效状态自启动路径 2 分；\n- 第 2 问 2 分：$\\overline{LD} = \\overline{Q_2 Q_1}$、预置 `0000` 与 $D_0\\sim D_6$ 赋值全对得 2 分；\n- 第 3 问 6 分：`74160` 使能/清零/置数反馈连线 3 分 + `74151` 地址/使能/数据端连线 3 分。\n\n### 1. 74160 模 7 计数器设计（同步置零法）\n- 序列长度 $M = 7$，取 74160 有效状态 $0000 \\sim 0110$（十进制 $0 \\sim 6$）。\n- 采用**同步置数法**：预置 $D_3 D_2 D_1 D_0 = 0000$，检测最后一个有效态 $0110$ 产生 $\\overline{LD} = 0$：\n  $$\\overline{LD} = \\overline{Q_2 Q_1}$$\n  （在 $0000 \\sim 0110$ 内，$Q_2 Q_1 = 11$ 仅在 $0110$ 首次出现，下一 $CP\\uparrow$ 同步归零。）\n- 其余控制端：$S_1 = S_2 = 1$（允许计数），$\\overline{R} = 1$（清零无效）。\n- **完整状态转换图**（$Q_3 Q_2 Q_1 Q_0$，十进制计数器共有 10 个常规态）：\n\n```mermaid\nstateDiagram-v2\n    direction LR\n    0000 --> 0001\n    0001 --> 0010\n    0010 --> 0011\n    0011 --> 0100\n    0100 --> 0101\n    0101 --> 0110\n    0110 --> 0000\n    0111 --> 0000\n    1000 --> 1001\n    1001 --> 0000\n```\n\n  （无效态 $0111$ 满足 $Q_2Q_1=11$ 直接置零，$1000 \\to 1001 \\to 0000$，故可自启动。）\n\n### 2. 74151 地址与数据端赋值\n- 地址端：$A_2 = Q_2,\\ A_1 = Q_1,\\ A_0 = Q_0$；使能端 $\\overline{S} = 0$（接地有效）。\n- 按序列 `0 1 1 0 0 1 1` 逐位赋值：\n  $$D_0 = 0,\\quad D_1 = 1,\\quad D_2 = 1,\\quad D_3 = 0,\\quad D_4 = 0,\\quad D_5 = 1,\\quad D_6 = 1,\\quad D_7 = \\times\\text{（悬空或接地）}$$\n\n### 3. 参考接线图\n\n![图真题-23B-160加151序列答](./img/图真题-23B-160加151序列答.png)"
    },
    {
      "id": "mock-a-17",
      "paper": "mock-a",
      "sourceGroup": "mock",
      "source": "全真模拟卷 A · 八、半导体存储器扩展分析",
      "number": "八、半导体存储器扩展分析",
      "type": "综合大题",
      "chapter": "ch5",
      "points": 10,
      "kps": [
        "26",
        "25"
      ],
      "stem": "**八、半导体存储器扩展分析（本题 10 分）**\n\n用 3 片 `RAM2114`（单片容量 $1\\text{K} \\times 4$ 位）与一片 `74LS138` 译码器组成下图所示存储器电路（74LS138 输出低电平有效）：\n\n![图真题-21-RAM2114字扩展](./img/图真题-21-RAM2114字扩展.png)\n\n1. 分析图示电路的总存储容量是多少？（2 分）\n2. 写出每一片 `RAM2114`（`2114-1`、`2114-2`、`2114-3`）的地址范围（用十六进制表示）；（4 分）\n3. 图示电路是对 `RAM2114` 进行字扩展、位扩展，还是字位同时扩展？（2 分）\n4. 若要实现 $2\\text{K} \\times 8$ 位的存储器，需要多少片 `RAM2114` 芯片？（2 分）",
      "options": [],
      "correct": null,
      "solution": "**给分标准**：(1) 2 分；(2) 4 分（译码使能条件 1 分 + 三片十六进制地址范围各 1 分）；(3) 2 分；(4) 2 分。\n\n### 1. 总存储容量\n3 片芯片轮流片选、共享 4 位数据线，总容量为：\n$$3 \\times (1\\text{K} \\times 4\\text{ 位}) = \\mathbf{3\\text{K} \\times 4\\text{ 位}}$$\n\n### 2. 各片十六进制地址范围\n- **译码器使能条件**：$S_1 = A_{13} = 1$，$\\overline{S_2} = A_{14} = 0$，$\\overline{S_3} = A_{15} = 0 \\implies A_{15}A_{14}A_{13} = 001$。\n- **片选译码位**：$A_2 A_1 A_0 = A_{12} A_{11} A_{10}$；**片内地址位**：$A_9 \\sim A_0$ 从全 `0` 变到全 `1`。\n\n| 芯片 | 接译码输出 | $A_{15}A_{14}A_{13}$ | $A_{12}A_{11}A_{10}$ | 16 位二进制地址范围（4 位分组） | 十六进制地址范围 |\n| :-: | :-: | :-: | :-: | :--- | :-: |\n| `2114-1` | $\\overline{Y_2}$ | `001` | `010` | `0010 1000 0000 0000` ~ `0010 1011 1111 1111` | **`2800H ~ 2BFFH`** |\n| `2114-2` | $\\overline{Y_4}$ | `001` | `100` | `0011 0000 0000 0000` ~ `0011 0011 1111 1111` | **`3000H ~ 33FFH`** |\n| `2114-3` | $\\overline{Y_6}$ | `001` | `110` | `0011 1000 0000 0000` ~ `0011 1011 1111 1111` | **`3800H ~ 3BFFH`** |\n\n### 3. 扩展方式\n4 位数据总线 $D_3 \\sim D_0$ 与低 10 位地址线 $A_9 \\sim A_0$ 均并联，仅用高位地址经译码器分别片选各片 $\\overline{CE}$，字数由 $1\\text{K}$ 扩至 $3\\text{K}$、字长保持 4 位，故为**字扩展**。\n\n### 4. 所需芯片数\n$$\\text{所需片数} = \\frac{2\\text{K} \\times 8}{1\\text{K} \\times 4} = 2 \\times 2 = \\mathbf{4\\text{ 片}}$$\n（2 组字扩展 × 每组 2 片位扩展）。"
    },
    {
      "id": "mock-b-01",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 单选 1.1",
      "number": "单选 1.1",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "01",
        "03"
      ],
      "stem": "下列四个数中，与十进制数 $(163)_{10}$ **不相等**的是（ ）。",
      "options": [
        "$(\\text{A3})_{16}$",
        "$(10100011)_2$",
        "$(000101100011)_{8421\\text{BCD}}$",
        "$(205)_8$"
      ],
      "correct": 3,
      "solution": "**答案**：**D**（选对得 2 分）\n\n**推导**：\n- A：$(\\text{A3})_{16} = 10 \\times 16 + 3 = 163$；\n- B：$(10100011)_2 = 128 + 32 + 2 + 1 = 163$；\n- C：$(0001\\ 0110\\ 0011)_{8421\\text{BCD}} = 163$；\n- D：$(205)_8 = 2 \\times 64 + 0 \\times 8 + 5 = 133 \\neq 163$（正确八进制应为 $(243)_8$），故选 **D**。"
    },
    {
      "id": "mock-b-02",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 单选 1.2",
      "number": "单选 1.2",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "06"
      ],
      "stem": "设 $F = \\overline{AC} + \\overline{B + \\overline{\\overline{C}D}}$，则直接用反演规则写出的反函数 $\\overline{F} =$（ ）。",
      "options": [
        "$\\overline{\\overline{A} + \\overline{C}} \\cdot \\overline{\\overline{B} \\cdot \\overline{C + \\overline{D}}}$",
        "$(\\overline{A} + \\overline{C}) \\cdot \\overline{B}\\overline{C + \\overline{D}}$",
        "$\\overline{\\overline{A} + \\overline{C}} \\cdot \\overline{\\overline{B} \\cdot (C + \\overline{D})}$",
        "$\\overline{A + C} \\cdot \\overline{B \\cdot \\overline{\\overline{C} + D}}$"
      ],
      "correct": 0,
      "solution": "**答案**：**A**（选对得 2 分）\n\n**推导**：反演规则四要素：① `·` 与 `+` 互换；② `0` 与 `1` 互换；③ 原变量与反变量互换；④ **保持原式运算顺序不变，且不属于单个变量的长非号保留不动**。逐项替换即得 A 项。"
    },
    {
      "id": "mock-b-03",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 单选 1.3",
      "number": "单选 1.3",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "12"
      ],
      "stem": "下列电路中可以实现 $F = \\overline{A}$ 功能的是（ ）。已知 TTL 门的开门电阻 $R_{\\text{on}} = 2.93\\text{ k}\\Omega$，关门电阻 $R_{\\text{off}} = 0.93\\text{ k}\\Omega$。\n\n![图真题-21-门悬空下拉](./img/图真题-21-门悬空下拉.png)",
      "options": [
        "图 (A)",
        "图 (B)",
        "图 (C)",
        "图 (D)"
      ],
      "correct": 3,
      "solution": "**答案**：**D**（选对得 2 分）\n\n**推导**：逐项拆解 TTL 与 CMOS 输入端电阻陷阱：\n- **(A)** CMOS 与非门下端悬空：CMOS 输入阻抗极高，**禁止悬空**，电平不确定；\n- **(B)** TTL 或非门下端悬空：TTL 悬空等效逻辑 `1`，故 $F = \\overline{A + 1} = 0$；\n- **(C)** CMOS 与非门下端经 $1\\text{ M}\\Omega$ 接地：CMOS 输入电流近零，经大电阻接地仍为逻辑 `0`，故 $F = \\overline{A \\cdot 0} = 1$；\n- **(D)** TTL 异或门下端经 $1\\text{ M}\\Omega$ 接地：因 $1\\text{ M}\\Omega > R_{\\text{on}}(2.93\\text{ k}\\Omega)$，对 TTL 等效逻辑 `1`，故 $F = A \\oplus 1 = \\overline{A}$，选 **D**！"
    },
    {
      "id": "mock-b-04",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 单选 1.4",
      "number": "单选 1.4",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "11"
      ],
      "stem": "已知某 TTL 门电路输出端最大灌电流负载能力为 $4\\text{ mA}$，最大拉电流负载能力为 $2\\text{ mA}$；输入端低电平最大电流为 $-1\\text{ mA}$（流出输入端），高电平最大电流为 $0.1\\text{ mA}$（流入输入端）。该门电路的扇出系数为（ ）。",
      "options": [
        "40",
        "4",
        "20",
        "2"
      ],
      "correct": 1,
      "solution": "**答案**：**B**（选对得 2 分）\n\n**推导**：扇出系数取低电平灌电流能力与高电平拉电流能力的**较小值**：\n$$N = \\min\\left(\\frac{I_{OL(\\max)}}{|I_{IL(\\max)}|},\\ \\frac{I_{OH(\\max)}}{I_{IH(\\max)}}\\right) = \\min\\left(\\frac{4\\text{ mA}}{1\\text{ mA}},\\ \\frac{2\\text{ mA}}{0.1\\text{ mA}}\\right) = \\min(4,\\ 20) = 4$$\n选 **B**。"
    },
    {
      "id": "mock-b-05",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 单选 1.5",
      "number": "单选 1.5",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "19"
      ],
      "stem": "三十二路数据选择器的地址输入（选择控制）端有（ ）个。",
      "options": [
        "5",
        "6",
        "7",
        "8"
      ],
      "correct": 0,
      "solution": "**答案**：**A**（选对得 2 分）\n\n**推导**：$2^n = 32 \\implies n = 5$，选 **A**。"
    },
    {
      "id": "mock-b-06",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 单选 1.6",
      "number": "单选 1.6",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "23"
      ],
      "stem": "下列四种上升沿边沿触发器的接法中，能实现 $Q^{n+1} = \\overline{Q^n}$ 翻转逻辑功能的是（ ）。",
      "options": [
        "JK 触发器：$J = Q,\\ K = 1$",
        "D 触发器：$D = \\overline{Q}$",
        "JK 触发器：$J = \\overline{Q},\\ K = 0$",
        "JK 触发器：$J = 0,\\ K = 0$"
      ],
      "correct": 1,
      "solution": "**答案**：**B**（选对得 2 分）\n\n**推导**：逐一验证特性方程：\n- A：$Q^{n+1} = Q^n\\overline{Q^n} + 0 \\cdot Q^n = 0$（恒置 0）；\n- B：$Q^{n+1} = D = \\overline{Q^n}$（翻转，二分频）✓；\n- C：$Q^{n+1} = \\overline{Q^n}\\cdot\\overline{Q^n} + 1 \\cdot Q^n = \\overline{Q^n} + Q^n = 1$（恒置 1）；\n- D：$Q^{n+1} = Q^n$（保持）。选 **B**。"
    },
    {
      "id": "mock-b-07",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 单选 1.7",
      "number": "单选 1.7",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "30"
      ],
      "stem": "一个 $1.5\\text{ MHz}$ 的时钟信号加到一个 8 位二进制计数器上，下列选项中能正确表示其计数模值、最大计数值以及最高位输出频率的是（ ）。",
      "options": [
        "`128; 127; 23437.5 Hz`",
        "`512; 511; 2929.69 Hz`",
        "`256; 255; 5859.38 Hz`",
        "`256; 255; 11718.75 Hz`"
      ],
      "correct": 2,
      "solution": "**答案**：**C**（选对得 2 分）\n\n**推导**：8 位二进制计数器模值 $M = 2^8 = 256$，最大计数值 $2^8 - 1 = 255$，输出频率 $f_o = \\dfrac{1.5 \\times 10^6\\text{ Hz}}{256} = 5859.375\\text{ Hz} \\approx 5859.38\\text{ Hz}$，选 **C**。"
    },
    {
      "id": "mock-b-08",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 单选 1.8",
      "number": "单选 1.8",
      "type": "单选题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "34"
      ],
      "stem": "将三角波变换为矩形波，需选用（ ）。",
      "options": [
        "多谐振荡器",
        "施密特触发器",
        "双稳态触发器",
        "单稳态触发器"
      ],
      "correct": 1,
      "solution": "**答案**：**B**（选对得 2 分）\n\n**推导**：施密特触发器具有双阈值回差电压（$V_{T+}、V_{T-}$），可将任意缓慢变化的周期信号（正弦波、三角波、锯齿波）整形变换为边沿陡峭的矩形波。"
    },
    {
      "id": "mock-b-09",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 单选 1.9",
      "number": "单选 1.9",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "38"
      ],
      "stem": "一个 4 位 R-2R 倒 T 型电阻网络 D/A 转换器中，当输入数字量为 `1101` 时，对应的输出模拟电压为 $2.6\\text{ V}$；则当输入数字量为 `1001` 时，输出模拟电压为（ ）。（注：`2020-2021` 原卷将 $2.6\\text{ V}$ 误印为 $0.26\\text{ V}$，此处已订正）",
      "options": [
        "$0.6\\text{ V}$",
        "$1.2\\text{ V}$",
        "$1.8\\text{ V}$",
        "$5.0\\text{ V}$"
      ],
      "correct": 2,
      "solution": "**答案**：**C**（选对得 2 分）\n\n**推导**：倒 T 型 DAC 输出电压与输入无符号二进制数严格成正比：\n- $(1101)_2 = 13$，单位步进 $1\\text{ LSB} = \\dfrac{2.6\\text{ V}}{13} = 0.2\\text{ V}$；\n- $(1001)_2 = 9$，故 $u_o = 9 \\times 0.2\\text{ V} = 1.8\\text{ V}$，选 **C**。"
    },
    {
      "id": "mock-b-10",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 单选 1.10",
      "number": "单选 1.10",
      "type": "单选题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "在 Verilog HDL 语言中，已知 `a = 2'b10; b = 2'b01;`，则位拼接 `{b, a}` 与归约或 `|b` 的值分别为（ ）。",
      "options": [
        "`4'b1001` 和 `1'b1`",
        "`4'b0110` 和 `1'b0`",
        "`4'b0110` 和 `1'b1`",
        "`4'b1001` 和 `1'b0`"
      ],
      "correct": 2,
      "solution": "**答案**：**C**（选对得 2 分）\n\n**推导**：位拼接 `{b, a}` 按从高位到低位顺序将 `b`（`01`）拼在 `a`（`10`）左侧，得 `4'b0110`；归约或 `|b = 0 | 1 = 1'b1`，选 **C**。"
    },
    {
      "id": "mock-b-11",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 二、最简或与式化简与竞争–冒险分析",
      "number": "二、最简或与式化简与竞争–冒险分析",
      "type": "综合大题",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "10",
        "22"
      ],
      "stem": "**二、最简或与式化简与竞争–冒险分析（本题 10 分）**\n\n### (1) 含约束最简或与式化简（6 分）\n\n用卡诺图将具有约束条件的逻辑函数化简为**最简或与表达式**（注意：非与或式！）：\n\n$$\\begin{cases} Y(A, B, C, D) = \\sum m(0, 2, 5, 8, 9) \\\\ AB + BC = 0 \\end{cases}$$\n\n### (2) 二级与非门电路竞争–冒险判别（4 分）\n\n分析下图所示二级与非门组合逻辑电路，当 $A、B、C、D$ 中**单独一个变量**改变状态时，判断是否存在竞争–冒险现象；若存在，分别指出发生在其余变量为何种取值的情况下。\n\n![图HW4-32-二级与非冒险](./img/图HW4-32-二级与非冒险.png)",
      "options": [],
      "correct": null,
      "solution": "**给分标准**：\n- 第 (1) 问 6 分：求无关项并画卡诺图 2 分 + 正确圈 `0` 写出 $\\overline{Y}$ 2 分 + 反演得最简或与式 2 分；\n- 第 (2) 问 4 分：写出表达式 $Y$ 1 分 + 准确找出 $A、B、C、D$ 各自发生静态 1 冒险的条件共 3 分（每遗漏一个变量扣 1 分，扣完为止）。\n\n### (1) 圈 `0` 求最简或与式\n1. **求无关项**：由 $AB + BC = 0$ 得 $\\sum d(6, 7, 12, 13, 14, 15)$。\n2. **填入卡诺图**：\n\n   | $AB \\backslash CD$ | 00 | 01 | 11 | 10 |\n   | :-: | :-: | :-: | :-: | :-: |\n   | **00** | 1 | **0** | **0** | 1 |\n   | **01** | **0** | 1 | $\\times$ | $\\times$ |\n   | **11** | $\\times$ | $\\times$ | $\\times$ | $\\times$ |\n   | **10** | 1 | 1 | **0** | **0** |\n\n3. **圈 `0`（仅把有利扩圈的 $\\times$ 当 0）写 $\\overline{Y}$**：\n   - 圈 $\\{m_4, m_6, m_{12}, m_{14}\\} \\to B\\overline{D}$；\n   - 圈 $\\{m_{10}, m_{11}, m_{14}, m_{15}\\} \\to AC$；\n   - 圈 $\\{m_1, m_3\\} \\to \\overline{A}\\overline{B}D$（$m_1$ 唯一相邻非 1 格为 $m_3$，同时覆盖 $m_1, m_3$）。\n   得 $\\overline{Y} = B\\overline{D} + AC + \\overline{A}\\overline{B}D$。\n4. **反演得最简或与式**：\n   $$Y = \\overline{B\\overline{D} + AC + \\overline{A}\\overline{B}D} = (\\overline{B} + D)(\\overline{A} + \\overline{C})(A + B + \\overline{D})$$\n\n### (2) 竞争–冒险分析\n1. **写出函数表达式**：由图读出二级与非–与非等效与或式：\n   $$Y = \\overline{A}CD + A\\overline{B}D + B\\overline{C} + C\\overline{D}$$\n2. **逐变量代入检验是否出现 $X + \\overline{X}$ 形式**（或在卡诺图上寻找不同乘积项圈之间的相切点）：\n   - **$A$ 单独变化**：令 $B=0, C=1, D=1$，代入得 $Y = \\overline{A} + A$，存在**静态 1 冒险**；\n   - **$B$ 单独变化**：令 $A=1, C=0, D=1$，代入得 $Y = \\overline{B} + B$，存在**静态 1 冒险**；\n   - **$C$ 单独变化**：需 $B=1$ 使 $A\\overline{B}D=0$ 且 $B\\overline{C}=\\overline{C}$，同时使 $(\\overline{A}D + \\overline{D})=1$（即 $A, D$ 不同时为 1）。故当 $ABD \\in \\{010, 011, 110\\}$ 时 $Y = C + \\overline{C}$，存在**静态 1 冒险**；\n   - **$D$ 单独变化**：需 $C=1$ 使 $B\\overline{C}=0$ 且 $C\\overline{D}=\\overline{D}$，同时使 $(\\overline{A} + A\\overline{B})=1$（即 $A, B$ 不同时为 1）。故当 $ABC \\in \\{001, 011, 101\\}$ 时 $Y = D + \\overline{D}$，存在**静态 1 冒险**。"
    },
    {
      "id": "mock-b-12",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 三、TTL 与 CMOS 门电路输出状态判别",
      "number": "三、TTL 与 CMOS 门电路输出状态判别",
      "type": "综合大题",
      "chapter": "ch3",
      "points": 12,
      "kps": [
        "12",
        "13",
        "14"
      ],
      "stem": "**三、TTL 与 CMOS 门电路输出状态判别（本题 12 分，每空 1 分）**\n\n### (1) 74 系列 TTL 门电路（8 分）\n\n指出下图所示 8 个 74 系列 TTL 门电路的输出 $Y_1 \\sim Y_8$ 分别处于什么状态（高电平、低电平或高阻态）。\n\n![图HW3-11-TTL八门](./img/图HW3-11-TTL八门.png)\n\n### (2) 74HC 系列 CMOS 门电路（4 分）\n\n指出下图所示 4 个 74HC 系列 CMOS 门电路的输出 $Y_1 \\sim Y_4$ 分别是高电平还是低电平。\n\n![图HW3-12-CMOS四门](./img/图HW3-12-CMOS四门.png)",
      "options": [],
      "correct": null,
      "solution": "**给分标准**：共 12 个输出端，每正确判别 1 个得 1 分（高电平 / 低电平 / 高阻态）。\n\n### 核心判定口诀\n- **74 系列 TTL**：悬空 = `1`；接电源（含经几 $\\text{k}\\Omega$ 电阻接电源）= `1`；经小电阻（$< R_{\\text{off}} \\approx 0.7\\text{ k}\\Omega$）接地 = `0`；经大电阻（$> R_{\\text{on}} \\approx 2.5\\text{ k}\\Omega$）接地或接 $V_{IL}$ = **`1`**（易错！）。\n- **74HC 系列 CMOS**：输入阻抗极高（$>10^{12}\\ \\Omega$），无论串接 $10\\text{ k}\\Omega$ 还是 $51\\text{ k}\\Omega$，接地均为 **`0`**，接 $V_{IH}/V_{DD}$ 均为 **`1`**。\n\n### (1) 74 系列 TTL（$Y_1 \\sim Y_8$）\n\n| 输出 | 输入等效逻辑 | 运算与结论 |\n| :-: | :--- | :--- |\n| **$Y_1$** | $V_{CC}(1),\\ V_{IH}(1),\\ \\text{悬空}(1)$ | 3 输入与非门：$\\overline{1\\cdot 1\\cdot 1} = 0$ → **低电平** |\n| **$Y_2$** | 经 $10\\text{ k}\\Omega$ 接 $V_{IL}$（$>R_{\\text{on}}$，等效 `1`）、接地(`0`) | 2 输入或门：$1 + 0 = 1$ → **高电平** |\n| **$Y_3$** | $V_{IH}(1)$、经 $51\\ \\Omega$ 接地（$<R_{\\text{off}}$，等效 `0`） | 2 输入与非门：$\\overline{1\\cdot 0} = 1$ → **高电平** |\n| **$Y_4$** | $V_{IL}(0)$、经 $10\\text{ k}\\Omega$ 接地（$>R_{\\text{on}}$，等效 `1`） | 2 输入或非门：$\\overline{0 + 1} = 0$ → **低电平** |\n| **$Y_5$** | 三态反相器：高有效使能接 $V_{CC}(1)$（导通），输入 $V_{IH}(1)$ | $\\overline{1} = 0$ → **低电平** |\n| **$Y_6$** | 三态与非门：**低有效使能**（带圆圈）接 $V_{CC}(1)$（关断） | **高阻态** |\n| **$Y_7$** | 经 $5.1\\text{ k}\\Omega$ 接 $V_{CC}(1)$、$V_{IL}(0)$ | 2 输入同或门：$1 \\odot 0 = 0$ → **低电平** |\n| **$Y_8$** | 与或非门：上与门 $1\\cdot 0 = 0$，下与门双悬空 $1\\cdot 1 = 1$ | $\\overline{0 + 1} = 0$ → **低电平** |\n\n### (2) 74HC 系列 CMOS（$Y_1 \\sim Y_4$）\n\n| 输出 | 输入等效逻辑 | 运算与结论 |\n| :-: | :--- | :--- |\n| **$Y_1$** | $V_{IL}(0)$、经 $10\\text{ k}\\Omega$ 接地(`0`) | 2 输入或非门：$\\overline{0 + 0} = 1$ → **高电平** |\n| **$Y_2$** | $V_{IH}(1)$、经 $51\\text{ k}\\Omega$ 接地(`0`) | 2 输入与非门：$\\overline{1\\cdot 0} = 1$ → **高电平** |\n| **$Y_3$** | 上与门经 $51\\text{ k}\\Omega$ 接 $V_{IH}(1)\\to 1$；下与门接地 $\\to 0$ | 与或非门：$\\overline{1 + 0} = 0$ → **低电平** |\n| **$Y_4$** | 上 OD 与非门输入 `1,1`（输出拉低 `0`）；下 OD 与非门输入 `0,0`（输出截止 `1`） | 线与：$0 \\cdot 1 = 0$ → **低电平** |"
    },
    {
      "id": "mock-b-13",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 四、中规模数值比较器组合设计",
      "number": "四、中规模数值比较器组合设计",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "21"
      ],
      "stem": "**四、中规模数值比较器组合设计（本题 10 分）**\n\n用 CMOS 四位数值比较器 `CC14585`（逻辑符号见下图）和最少的附加逻辑门，设计一个输血匹配指示器。输入为一对“输血者–受血者”的血型，允许输血时输出 $F = 1$，否则 $F = 0$。\n\n输血原则：\n- O 型血可输给任意血型，但只能接受 O 型；\n- AB 型血可接受任意血型，但只能输给 AB 型；\n- A 型血可输给 A、AB 型，只能接受 A、O 型；\n- B 型血可输给 B、AB 型，只能接受 B、O 型。\n\n![图真题-21-CC14585比较器](./img/图真题-21-CC14585比较器.png)",
      "options": [],
      "correct": null,
      "solution": "**给分标准**：合理进行血型二进制编码 2 分 + 建立数值比较与血型匹配的映射关系（精准指出唯一例外情形 `A→B`）4 分 + 正确给出 `CC14585` 全部引脚连接与附加门表达式 4 分。\n\n### 1. 血型编码（抗原位编码技巧）\n用 2 位二进制表示血型（高位为 B 抗原、低位为 A 抗原），设输血者为 $X_1 X_0$，受血者为 $Y_1 Y_0$：\n\n| 血型 | 编码（$X_1 X_0$ 或 $Y_1 Y_0$） |\n| :-: | :-: |\n| O | `00` |\n| A | `01` |\n| B | `10` |\n| AB | `11` |\n\n### 2. 数值比较映射分析\n将输血者接至比较器 $P$ 端（$A_3 A_2 A_1 A_0 = 00 X_1 X_0$），受血者接至 $Q$ 端（$B_3 B_2 B_1 B_0 = 00 Y_1 Y_0$），级联端置 $I_{A>B} = 0,\\ I_{A<B} = 0,\\ I_{A=B} = 1$。\n\n逐一核对全部 16 种“输血者 $P$ → 受血者 $Q$”组合与数值关系 $P \\le Q$（即 $Y_{A>B} = 0$）的吻合度：\n- **O(`00`)**：$00 \\le \\{00, 01, 10, 11\\}$，允许 `{O, A, B, AB}` —— 完全吻合；\n- **B(`10`)**：$10 \\le \\{10, 11\\}$，允许 `{B, AB}` —— 完全吻合；\n- **AB(`11`)**：$11 \\le \\{11\\}$，允许 `{AB}` —— 完全吻合；\n- **A(`01`)**：$01 \\le \\{01, \\mathbf{10}, 11\\}$ —— **16 种组合中仅多出 `A(01) → B(10)` 这一种非法情况！**\n\n进一步观察所有满足 $P \\le Q$ 的 10 种情形：只有 `01 → 10` 满足 $X_0 = 1$ 且 $Y_0 = 0$（即 $X_0 \\overline{Y_0} = 1$），其余 9 种合法情形均有 $X_0 \\overline{Y_0} = 0$！\n\n### 3. 逻辑表达式与连线方案\n$$F = \\overline{Y_{A>B}} \\cdot \\overline{X_0 \\overline{Y_0}} = \\overline{Y_{A>B} + X_0 \\overline{Y_0}}$$\n\n**完整引脚接线**：\n- `CC14585` 输入：$A_3 = A_2 = 0$，$A_1 = X_1$，$A_0 = X_0$；$B_3 = B_2 = 0$，$B_1 = Y_1$，$B_0 = Y_0$；\n- 级联输入：$I_{A>B} = 0$，$I_{A<B} = 0$，$I_{A=B} = 1$；\n- 附加门（仅需 1 非门 + 1 与门 + 1 或非门）：$Y_0$ 经非门得 $\\overline{Y_0}$，与 $X_0$ 送二输入与门得 $X_0 \\overline{Y_0}$，再与 `CC14585` 的 $Y_{A>B}$ 输出同送二输入或非门，输出即 $F$。\n\n（验算：16 种输血–受血组合逐行核对，仅 9 种合法组合输出 `1`，其余 7 种输出 `0`，完全准确。）"
    },
    {
      "id": "mock-b-14",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 五、3-JK 同步时序逻辑电路分析",
      "number": "五、3-JK 同步时序逻辑电路分析",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 12,
      "kps": [
        "28"
      ],
      "stem": "**五、3-JK 同步时序逻辑电路分析（本题 12 分）**\n\n分析下图所示同步时序逻辑电路：\n\n1. 写出各触发器的驱动方程、状态方程与电路输出方程 $Z$；（4 分）\n2. 列出完整 8 状态转移表并画出状态转换图；（5 分）\n3. 说明电路逻辑功能，并判断电路是否能够自启动。（3 分）\n\n![图真题-21-三JK同步时序](./img/图真题-21-三JK同步时序.png)",
      "options": [],
      "correct": null,
      "solution": "**给分标准**：\n- 第 1 问 4 分：驱动方程 1.5 分 + 状态方程 1.5 分 + 输出方程 1 分；\n- 第 2 问 5 分：8 行完整状态转移表 3 分 + 状态转换图 2 分；\n- 第 3 问 3 分：准确判定同步四进制计数器（主循环 `001→010→101→110→001`）1.5 分 + 判定能自启动并说明依据 1.5 分。\n\n### 1. 三个方程\n三个下降沿触发 JK 触发器共用外部时钟 $CP$，为**同步时序电路**。\n- **驱动方程**：\n  $$J_0 = K_0 = 1;\\qquad J_1 = Q_0^n,\\ K_1 = \\overline{Q_0^n};\\qquad J_2 = K_2 = Q_1^n$$\n- **状态方程**（代入 $Q^{n+1} = J\\overline{Q^n} + \\overline{K}Q^n$）：\n  $$Q_0^{n+1} = \\overline{Q_0^n}$$\n  $$Q_1^{n+1} = Q_0^n\\overline{Q_1^n} + Q_0^n Q_1^n = Q_0^n$$\n  $$Q_2^{n+1} = Q_1^n \\oplus Q_2^n$$\n- **输出方程**：\n  $$Z = Q_2^n Q_1^n Q_0^n$$\n\n### 2. 完整 8 状态转移表（$Q_2 Q_1 Q_0$）\n\n| 现态 $Q_2^n Q_1^n Q_0^n$ | 次态 $Q_2^{n+1} Q_1^{n+1} Q_0^{n+1}$ | 输出 $Z$ | 状态归属 |\n| :-: | :-: | :-: | :--- |\n| **000** | **001** | 0 | 无效态（1 拍入主循环） |\n| **001** | **010** | 0 | 有效态（主循环） |\n| **010** | **101** | 0 | 有效态（主循环） |\n| **011** | **110** | 0 | 无效态（1 拍入主循环） |\n| **100** | **101** | 0 | 无效态（1 拍入主循环） |\n| **101** | **110** | 0 | 有效态（主循环） |\n| **110** | **001** | 0 | 有效态（主循环） |\n| **111** | **010** | 1 | 无效态（1 拍入主循环） |\n\n**状态转换图**（$Q_2 Q_1 Q_0$ / $Z$）：\n\n```mermaid\nstateDiagram-v2\n    direction LR\n    001 --> 010\n    010 --> 101\n    101 --> 110\n    110 --> 001\n    000 --> 001\n    100 --> 101\n    011 --> 110\n    111 --> 010\n```\n\n### 3. 逻辑功能与自启动判定\n- **逻辑功能**：**同步四进制计数器**（主循环为 $001 \\to 010 \\to 101 \\to 110 \\to 001$，稳态下输出 $Z$ 恒为 0）。\n- **易错警示**：初态 `000` **不在**主循环内！若只从 `000` 往前推 4 拍不画完整 8 态表，极易误判为五进制。\n- **自启动判定**：四个无效状态 `000, 011, 100, 111` 均在 1 个时钟脉冲后进入主循环，故**能够自启动**。"
    },
    {
      "id": "mock-b-15",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 六、双片 74160 级联任意进制计数器设计",
      "number": "六、双片 74160 级联任意进制计数器设计",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 12,
      "kps": [
        "30",
        "31"
      ],
      "stem": "**六、双片 74160 级联任意进制计数器设计（本题 12 分）**\n\n试用两片同步十进制加法计数器 `74160` 及合适的逻辑门，设计一个 **66 进制**（有效计数范围 `00 ~ 65`）计数器。\n\n要求：\n1. 说明两片 `74160` 的级联方式与复位/置数反馈逻辑式；（5 分）\n2. 画出完整连线图并标注所有控制端、预置端与反馈门输入端。（7 分）",
      "options": [],
      "correct": null,
      "solution": "**给分标准**：\n- 第 1 问 5 分：同步级联（低位进位 $C_L$ 接高位 $S_1,S_2$、共 $CP$）2 分 + 同步置数法检测 `65` 写出 $\\overline{LD} = \\overline{Q_{H2} Q_{H1} Q_{L2} Q_{L0}}$ 3 分；\n- 第 2 问 7 分：两片 74160 引脚配置 4 分 + 4 输入与非门反馈连线 3 分。\n\n### 1. 设计思路（同步级联 + 整体同步置零法）\n1. **级联构成 00~99 计数器**：\n   - 设左片为个位片（输出 $Q_{L3}Q_{L2}Q_{L1}Q_{L0}$）、右片为十位片（输出 $Q_{H3}Q_{H2}Q_{H1}Q_{H0}$）。\n   - 两片共用时钟 $CP$；个位片 $S_1 = S_2 = 1$；个位片进位输出 $C_L$ 接至十位片的 $S_1、S_2$；两片异步清零端 $\\overline{R}$ 均接 `1`。\n2. **截断实现模 66（同步置零法）**：\n   - 两片并行预置输入均接地：$D_{H3}\\sim D_{H0} = 0000$，$D_{L3}\\sim D_{L0} = 0000$。\n   - 有效状态为十进制 `00 ~ 65`（共 66 个状态），检测**最后一个有效态 `65`**（十位 `6 = 0110`，个位 `5 = 0101`）产生同步置数信号：\n     $$\\overline{LD} = \\overline{Q_{H2} Q_{H1} Q_{L2} Q_{L0}}$$\n   - 检验无提前触发：`00 ~ 59` 期间十位不可能同时满足 $Q_{H2}Q_{H1}=11$；进入 `60 ~ 65` 后，个位首次满足 $Q_{L2}Q_{L0}=11$ 恰好是 `65`，下一 $CP\\uparrow$ 两片同步归 `00`。\n\n### 2. 参考接线图\n（注：图中两片 $\\overline{R}$ 端均需接高电平 `1`，右片 $D_3 \\sim D_0$ 均接低电平 `0`。）\n\n![图真题-14A-双74160模66答](./img/图真题-14A-双74160模66答.png)"
    },
    {
      "id": "mock-b-16",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 七、555 + 74161 + 74138 综合时序信号产生电路",
      "number": "七、555 + 74161 + 74138 综合时序信号产生电路",
      "type": "综合大题",
      "chapter": "ch7",
      "points": 14,
      "kps": [
        "36",
        "30",
        "37"
      ],
      "stem": "**七、555 + 74161 + 74138 综合时序信号产生电路（本题 14 分）**\n\n下图所示为由 555 定时器、4 位同步二进制加法计数器 `74161` 和 3 线-8 线译码器 `74138` 组成的时序信号产生电路。（注：图中 `74161` 预置端 $D_3 = D_1 = D_0 = 1$、$D_2 = 0$，顶部 3 输入与非门输出为 $L$。）\n\n![图真题-21-555加161加138综合](./img/图真题-21-555加161加138综合.png)\n\n1. 试问 555 定时器组成的是什么功能电路？计算输出信号 $V_{o1}$ 的周期 $T$ 及占空比 $q$；（4 分）\n2. 试问 `74161` 组成的是什么功能电路？画出其完整状态转换图（含进制与自启动说明）；（5 分）\n3. 写出完整循环内 $Q_3 Q_2 Q_1 Q_0$ 与最终输出 $L$ 的状态表，并画出 $V_{o1}、Q_3、Q_2、Q_1、Q_0$ 及 $L$ 的工作波形（至少 1 个完整周期）。（5 分）",
      "options": [],
      "correct": null,
      "solution": "**给分标准**：\n- 第 1 问 4 分：多谐振荡器 1 分 + 周期 $T = 0.21\\text{ ms}$ 2 分 + 占空比 $q = 66.7\\%$ 1 分；\n- 第 2 问 5 分：模 5 计数器（`1011 ~ 1111`）2 分 + 状态图与自启动分析 3 分；\n- 第 3 问 5 分：列出 $L$ 输出序列 `10110` 2 分 + 6 路波形对齐无误 3 分。\n\n### 1. 555 多谐振荡器参数计算\n- 555 引脚 2、6 短接经电容 $C = 0.1\\ \\mu\\text{F}$ 接地，引脚 7 接在 $R_1 = 1\\text{ k}\\Omega$ 与 $R_2 = 1\\text{ k}\\Omega$ 之间，构成**多谐振荡器**（自激方波发生器）。\n- 振荡周期：\n  $$T = 0.7(R_1 + 2R_2)C = 0.7 \\times (1 + 2 \\times 1) \\times 10^3 \\times 0.1 \\times 10^{-6} = \\mathbf{0.21\\text{ ms}}$$\n- 占空比：\n  $$q = \\frac{T_H}{T} = \\frac{R_1 + R_2}{R_1 + 2R_2} = \\frac{1 + 1}{1 + 2} = \\frac{2}{3} \\approx \\mathbf{66.7\\%}$$\n\n### 2. 74161 计数器分析\n- $S_1 = S_2 = 1$，$\\overline{R} = 1$，预置数 $D_3 D_2 D_1 D_0 = 1011_2$（十进制 11）。\n- 进位输出 $C$ 经反相器接 $\\overline{LD}$：当且仅当计数至 $1111_2$（15）时 $C = 1 \\implies \\overline{LD} = 0$，在下一个 $V_{o1}\\uparrow$ 同步预置为 $1011_2$。\n- 故 `74161` 构成从 `1011` 到 `1111` 的**同步五进制（模 5）加法计数器**；所有无效态 `0000 ~ 1010` 均顺次递增进入 `1011`，**能够自启动**。\n\n```mermaid\nstateDiagram-v2\n    direction LR\n    1011 --> 1100\n    1100 --> 1101\n    1101 --> 1110\n    1110 --> 1111\n    1111 --> 1011\n```\n\n### 3. 74138 译码输出与 6 路波形序列\n- 74138 使能端 $\\overline{S_2} = \\overline{S_3} = 0$，$S_1 = Q_3$；有效循环内 $Q_3 \\equiv 1$，故 74138 始终处于正常译码状态，地址 $A_2 A_1 A_0 = Q_2 Q_1 Q_0$。\n- 顶部 3 输入与非门接 $\\overline{Y_3}、\\overline{Y_5}、\\overline{Y_6}$，故 $L = \\overline{\\overline{Y_3}\\cdot\\overline{Y_5}\\cdot\\overline{Y_6}}$，当 $Q_2 Q_1 Q_0$ 为 `011`(3)、`101`(5)、`110`(6) 时输出 `1`，其余输出 `0`：\n\n| $V_{o1}$ 拍序 | $Q_3$ | $Q_2$ | $Q_1$ | $Q_0$ | 74138 低有效输出 | 输出 $L$ |\n| :-: | :-: | :-: | :-: | :-: | :-: | :-: |\n| 第 0 拍 | 1 | 0 | 1 | 1 | $\\overline{Y_3}=0$ | **1** |\n| 第 1 拍 | 1 | 1 | 0 | 0 | $\\overline{Y_4}=0$ | **0** |\n| 第 2 拍 | 1 | 1 | 0 | 1 | $\\overline{Y_5}=0$ | **1** |\n| 第 3 拍 | 1 | 1 | 1 | 0 | $\\overline{Y_6}=0$ | **1** |\n| 第 4 拍 | 1 | 1 | 1 | 1 | $\\overline{Y_7}=0$（$C=1$） | **0** |\n| 第 5 拍 | 1 | 0 | 1 | 1 | $\\overline{Y_3}=0$ | **1** |\n\n**波形绘制要点**（以 $V_{o1}$ 上升沿对齐跳变）：\n- $Q_3$ 恒为高电平 `1`；\n- $Q_2$ 周期序列：`0 1 1 1 1`；\n- $Q_1$ 周期序列：`1 0 0 1 1`；\n- $Q_0$ 周期序列：`1 0 1 0 1`；\n- $L$ 输出周期为 $5T = 1.05\\text{ ms}$ 的重复脉冲序列 **`1 0 1 1 0`**。"
    },
    {
      "id": "mock-b-17",
      "paper": "mock-b",
      "sourceGroup": "mock",
      "source": "全真模拟卷 B · 八、存储器字位同时扩展设计",
      "number": "八、存储器字位同时扩展设计",
      "type": "综合大题",
      "chapter": "ch5",
      "points": 10,
      "kps": [
        "26"
      ],
      "stem": "**八、存储器字位同时扩展设计（本题 10 分）**\n\n试用若干片 $4 \\times 2$ 位 RAM 芯片（每片含地址端 $A_1, A_0$，数据端 $D_1, D_0$，低有效片选端 $\\overline{CS}$，读写控制端 $R/\\overline{W}$）和必要的逻辑门，构成一个 $8 \\times 4$ 位 RAM 存储器。\n\n要求：\n1. 计算所需芯片数、扩展后地址线与数据线根数，说明扩展方案；（3 分）\n2. 画出完整扩展电路图（标清地址线、数据线、片选线与读写控制线）。（7 分）",
      "options": [],
      "correct": null,
      "solution": "**给分标准**：\n- 第 1 问 3 分：芯片数 4 片（1 分）+ 3 根地址线、4 根数据线（1 分）+ 字位同时扩展方案说明（1 分）；\n- 第 2 问 7 分：片内地址 $A_1 A_0$ 与 $R/\\overline{W}$ 全并联 2 分 + 高位 $A_2$ 与反相器分两组片选 2.5 分 + 数据线分组拼接为高/低 2 位 2.5 分。\n\n### 1. 扩展参数计算\n- **所需芯片数**：$\\dfrac{8 \\times 4}{4 \\times 2} = 2 \\times 2 = \\mathbf{4\\text{ 片}}$（先每 2 片做**位扩展**构成 $4 \\times 4$ 位模块，再将 2 组 $4 \\times 4$ 位模块做**字扩展**构成 $8 \\times 4$ 位）。\n- **总线规模**：字数 $8 = 2^3 \\implies$ 需要 **3 根地址线**（$A_2, A_1, A_0$）；字长 4 位 $\\implies$ 需要 **4 根数据线**（$D_3, D_2, D_1, D_0$）。\n- **连线规则**：\n  - 低位地址 $A_1, A_0$ 和读写控制 $R/\\overline{W}$ 并联接至全部 4 片芯片；\n  - 高位地址 $A_2$ 直接接芯片 1、2 的 $\\overline{CS}$（$A_2=0$ 时选中，地址 `000~011`），$A_2$ 经 1 个反相器接芯片 3、4 的 $\\overline{CS}$（$A_2=1$ 时选中，地址 `100~111`）；\n  - 芯片 1 与芯片 3 的 2 根数据线对应并联作为高 2 位数据线 $D_3, D_2$；芯片 2 与芯片 4 的 2 根数据线对应并联作为低 2 位数据线 $D_1, D_0$。\n\n### 2. 参考扩展电路图\n\n![图真题-18A-RAM字位扩展答](./img/图真题-18A-RAM字位扩展答.png)"
    },
    {
      "id": "hw-ch1-01",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 1.3(3)",
      "number": "作业 1.3(3)",
      "type": "教材作业",
      "chapter": "ch1",
      "points": 10,
      "kps": [
        "01"
      ],
      "stem": "将二进制小数 $(0.101101)_2$ 转换为等值的十进制数。",
      "options": [],
      "correct": null,
      "solution": "**答案**　$(0.703125)_{10}$（与书后官方答案 $0.703125$ 一致）\n\n**思路与步骤**　小数点右侧第 $k$ 位的位权为 $2^{-k}$，按位权展开并将所有系数为 `1` 的权值相加即可：\n\n$$(0.101101)_2 = 1\\times 2^{-1} + 0\\times 2^{-2} + 1\\times 2^{-3} + 1\\times 2^{-4} + 0\\times 2^{-5} + 1\\times 2^{-6}$$\n\n$$= 0.5 + 0.125 + 0.0625 + 0.015625 = (0.703125)_{10}$$"
    },
    {
      "id": "hw-ch1-02",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 1.8(2)",
      "number": "作业 1.8(2)",
      "type": "教材作业",
      "chapter": "ch1",
      "points": 10,
      "kps": [
        "01"
      ],
      "stem": "将十进制数 $(0.251)_{10}$ 转换为等值的二进制数和十六进制数。要求二进制数保留小数点以后 8 位有效数字。",
      "options": [],
      "correct": null,
      "solution": "**答案**　$(0.251)_{10} \\approx (0.01000000)_2 = (0.40)_{16}$（若将原十进制数直接精确展开至 3 位十六进制小数则为 $(0.404)_{16}$）\n\n**思路与步骤**　对纯小数 $0.251$ 连续执行“乘 2 取整、顺序排列”，多算 1～2 位用于核查舍入；再将 8 位二进制小数按每 4 位一组转换为十六进制。\n\n1. **连续乘 2 取整**：\n   - $0.251 \\times 2 = 0.502 \\to b_{-1} = 0$\n   - $0.502 \\times 2 = 1.004 \\to b_{-2} = 1$\n   - $0.004 \\times 2 = 0.008 \\to b_{-3} = 0$\n   - $0.008 \\times 2 = 0.016 \\to b_{-4} = 0$\n   - $0.016 \\times 2 = 0.032 \\to b_{-5} = 0$\n   - $0.032 \\times 2 = 0.064 \\to b_{-6} = 0$\n   - $0.064 \\times 2 = 0.128 \\to b_{-7} = 0$\n   - $0.128 \\times 2 = 0.256 \\to b_{-8} = 0$\n   - 核查舍入位：$0.256 \\times 2 = 0.512 \\to b_{-9} = 0$，$0.512 \\times 2 = 1.024 \\to b_{-10} = 1$。\n2. 因第 9 位 $b_{-9} = 0$，无论截断还是 0 舍 1 入，保留小数点后 8 位均为 $(0.0100\\,0000)_2$。（验算：$0.251 = 0.25 + 0.001 = 2^{-2} + 0.001$，因 $2^{-9} \\approx 0.00195 > 0.001 > 2^{-10} \\approx 0.000977$，故 $b_{-3}\\sim b_{-9}$ 连续 7 个 `0` 完全正确。）\n3. **转为十六进制**（以小数点为界每 4 位二进制对应 1 位十六进制）：\n\n$$(0.0100\\,0000)_2 = (0.40)_{16}$$\n\n   （若直接按乘 16 取整展开至 3 位：$0.251\\times 16 = 4.016 \\to 4$，$0.016\\times 16 = 0.256 \\to 0$，$0.256\\times 16 = 4.096 \\to 4$，即 $(0.404)_{16}$，与前 12 位二进制 $(0.0100\\,0000\\,0100)_2$ 一致。）"
    },
    {
      "id": "hw-ch1-03",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 1.14(5)",
      "number": "作业 1.14(5)",
      "type": "教材作业",
      "chapter": "ch1",
      "points": 10,
      "kps": [
        "02"
      ],
      "stem": "用二进制补码运算计算 $0011 - 1010$。式中的 4 位二进制数是不带符号位的绝对值。如果和为负数，请求出负数的绝对值。（提示：所用补码的有效位数应足够表示代数和的最大绝对值。）",
      "options": [],
      "correct": null,
      "solution": "**答案**　补码和为 $(1,1001)_\\text{补}$，运算结果为 $-(0111)_2$，负数的绝对值为 $(0111)_2$\n\n**思路与步骤**　先估算两数与代数和范围：$(+0011)_2 - (+1010)_2 = (+3)_{10} - (+10)_{10} = (-7)_{10}$，操作数与结果均落在 5 位补码表示范围 $[-16, +15]$ 内，故采用 **5 位补码**（1 位符号位 + 4 位数值位，逗号前为符号位）即可避免溢出。\n\n1. **写出两数的 5 位补码**：\n   - $[+0011]_\\text{补} = 0,0011$\n   - $[-1010]_\\text{原} = 1,1010 \\xrightarrow{\\text{数值位按位取反加 }1} [-1010]_\\text{补} = 1,0110$\n2. **补码相加**（符号位连同数值位一起参与运算）：\n\n$$[0011 - 1010]_\\text{补} = [0011]_\\text{补} + [-1010]_\\text{补} = 0,0011 + 1,0110 = 1,1001$$\n\n3. **判符号并求负数绝对值**：符号位为 `1`，说明和为负数；对数值位 `1001` 再求一次补码（按位取反加 1）得 `0111`，故原码为 $1,0111$，即结果为 $-(0111)_2$，绝对值为 $(0111)_2$（十进制 $-7$，验算正确）。"
    },
    {
      "id": "hw-ch1-04",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 1.14(8)",
      "number": "作业 1.14(8)",
      "type": "教材作业",
      "chapter": "ch1",
      "points": 10,
      "kps": [
        "02"
      ],
      "stem": "用二进制补码运算计算 $-1101 - 1011$。式中的 4 位二进制数是不带符号位的绝对值。如果和为负数，请求出负数的绝对值。（提示：所用补码的有效位数应足够表示代数和的最大绝对值。）",
      "options": [],
      "correct": null,
      "solution": "**答案**　补码和为 $(1,01000)_\\text{补}$，运算结果为 $-(11000)_2$，负数的绝对值为 $(11000)_2$\n\n**思路与步骤**　先估算代数和范围：$(-1101)_2 + (-1011)_2 = (-13)_{10} + (-11)_{10} = (-24)_{10}$。若仅用 5 位补码（范围 $[-16, +15]$）必然发生负溢出，因此**必须扩展为 6 位补码**（1 位符号位 + 5 位数值位，范围 $[-32, +31]$）。\n\n1. **高位补 `0` 统一为 5 位数值位并写出 6 位补码**：\n   - $[-01101]_\\text{原} = 1,01101 \\xrightarrow{\\text{数值位按位取反加 }1} [-01101]_\\text{补} = 1,10011$\n   - $[-01011]_\\text{原} = 1,01011 \\xrightarrow{\\text{数值位按位取反加 }1} [-01011]_\\text{补} = 1,10101$\n2. **补码相加**（舍弃超出 6 位的最高位自然进位）：\n\n$$[-1101 - 1011]_\\text{补} = 1,10011 + 1,10101 = \\cancel{1}\\,1,01000 \\xrightarrow{\\text{舍弃进位}} 1,01000$$\n\n3. **判符号并求负数绝对值**：符号位为 `1`，说明和为负数；对数值位 `01000` 再求一次补码（取反得 `10111`，加 1 得 `11000`），故结果为 $-(11000)_2$，绝对值为 $(11000)_2$（十进制 $-24$，验算正确）。"
    },
    {
      "id": "hw-ch1-05",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 1.15(2)",
      "number": "作业 1.15(2)",
      "type": "教材作业",
      "chapter": "ch1",
      "points": 10,
      "kps": [
        "02"
      ],
      "stem": "用二进制补码运算计算 $8 + 11$。（提示：所用补码的有效位数应足够表示代数和的最大绝对值。）",
      "options": [],
      "correct": null,
      "solution": "**答案**　补码和为 $(0,10011)_\\text{补}$，运算结果为 $(+10011)_2 = (+19)_{10}$\n\n**思路与步骤**　代数和为 $+19$，超出 5 位补码正数上限 $+15$，故选用 **6 位补码**（1 位符号位 + 5 位数值位，范围 $[-32, +31]$）。\n\n1. **十进制转二进制并写出 6 位补码**：\n   - $(+8)_{10} = (+01000)_2 \\implies [+8]_\\text{补} = 0,01000$\n   - $(+11)_{10} = (+01011)_2 \\implies [+11]_\\text{补} = 0,01011$\n2. **补码相加**：\n\n$$[8 + 11]_\\text{补} = 0,01000 + 0,01011 = 0,10011$$\n\n3. **判符号还原结果**：符号位为 `0`，和为正数，数值位即为真值绝对值，故结果为 $(+10011)_2 = (+19)_{10}$。"
    },
    {
      "id": "hw-ch1-06",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 1.15(8)",
      "number": "作业 1.15(8)",
      "type": "教材作业",
      "chapter": "ch1",
      "points": 10,
      "kps": [
        "02"
      ],
      "stem": "用二进制补码运算计算 $-16 - 14$。（提示：所用补码的有效位数应足够表示代数和的最大绝对值。）",
      "options": [],
      "correct": null,
      "solution": "**答案**　补码和为 $(1,00010)_\\text{补}$，运算结果为 $-(11110)_2 = (-30)_{10}$，绝对值为 $(11110)_2 = 30$\n\n**思路与步骤**　代数和为 $-30$，超出 5 位补码下限 $-16$，故采用 **6 位补码**（1 位符号位 + 5 位数值位，范围 $[-32, +31]$）。\n\n1. **十进制转二进制并写出 6 位补码**：\n   - $(-16)_{10} = (-10000)_2 \\implies [-16]_\\text{原} = 1,10000 \\xrightarrow{\\text{数值位取反加 }1} [-16]_\\text{补} = 1,10000$\n   - $(-14)_{10} = (-01110)_2 \\implies [-14]_\\text{原} = 1,01110 \\xrightarrow{\\text{数值位取反加 }1} [-14]_\\text{补} = 1,10010$\n2. **补码相加**（舍弃超出 6 位的最高位进位）：\n\n$$[-16 - 14]_\\text{补} = 1,10000 + 1,10010 = \\cancel{1}\\,1,00010 \\xrightarrow{\\text{舍弃进位}} 1,00010$$\n\n3. **判符号并求负数绝对值**：符号位为 `1`，说明和为负数；对数值位 `00010` 按位取反加 1（求补）得 `11110`，故结果为 $-(11110)_2 = (-30)_{10}$。"
    },
    {
      "id": "hw-ch2-07",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 2.10(4)",
      "number": "作业 2.10(4)",
      "type": "教材作业",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "07"
      ],
      "stem": "将逻辑函数 $Y = AB + \\overline{\\overline{BC}(\\overline{C}+\\overline{D})}$ 化为最小项之和的形式。",
      "options": [],
      "correct": null,
      "solution": "**答案**　$Y(A,B,C,D) = \\sum m(3,6,7,11,12,13,14,15) = \\overline{A}\\overline{B}CD + \\overline{A}BC\\overline{D} + \\overline{A}BCD + A\\overline{B}CD + AB\\overline{C}\\overline{D} + AB\\overline{C}D + ABC\\overline{D} + ABCD$\n\n**思路与步骤**　先对第二项应用德·摩根定理消去长非号，化为普通与-或式，再对每一与项补齐缺失变量展开成 4 变量最小项并合并去重。\n\n1. **消去长非号**：\n\n$$\\overline{\\overline{BC}(\\overline{C}+\\overline{D})} = BC + \\overline{\\overline{C}+\\overline{D}} = BC + CD$$\n\n   因此原式化为 $Y = AB + BC + CD$。\n2. **逐项补齐缺失变量**（按顺序 $A, B, C, D$，“1 原 0 反”读编号）：\n   - $AB = AB(C+\\overline{C})(D+\\overline{D}) = AB\\overline{C}\\overline{D} + AB\\overline{C}D + ABC\\overline{D} + ABCD = m_{12} + m_{13} + m_{14} + m_{15}$\n   - $BC = (A+\\overline{A})BC(D+\\overline{D}) = \\overline{A}BC\\overline{D} + \\overline{A}BCD + ABC\\overline{D} + ABCD = m_6 + m_7 + m_{14} + m_{15}$\n   - $CD = (A+\\overline{A})(B+\\overline{B})CD = \\overline{A}\\overline{B}CD + \\overline{A}BCD + A\\overline{B}CD + ABCD = m_3 + m_7 + m_{11} + m_{15}$\n3. **合并去重**：按升序整理得 $Y(A,B,C,D) = \\sum m(3,6,7,11,12,13,14,15)$。"
    },
    {
      "id": "hw-ch2-08",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 2.10(6)",
      "number": "作业 2.10(6)",
      "type": "教材作业",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "07",
        "05"
      ],
      "stem": "将逻辑函数 $Y = \\overline{(A \\odot B)(C \\odot D)}$ 化为最小项之和的形式。",
      "options": [],
      "correct": null,
      "solution": "**答案**　$Y(A,B,C,D) = \\sum m(1,2,4,5,6,7,8,9,10,11,13,14)$\n\n**思路与步骤**　原函数整体带大非号，直接展开共有 12 个最小项极易漏项；先展开其反函数 $\\overline{Y} = (A \\odot B)(C \\odot D)$ 仅含 4 个最小项，再从全集 $\\{0,1,\\dots,15\\}$ 中取补集即可秒杀。\n\n1. **展开反函数 $\\overline{Y}$**（利用同或定义 $X \\odot Y = XY + \\overline{X}\\overline{Y}$）：\n\n$$\\overline{Y} = (A \\odot B)(C \\odot D) = (AB + \\overline{A}\\overline{B})(CD + \\overline{C}\\overline{D})$$\n\n$$= \\overline{A}\\overline{B}\\overline{C}\\overline{D} + \\overline{A}\\overline{B}CD + AB\\overline{C}\\overline{D} + ABCD = \\sum m(0, 3, 12, 15)$$\n\n2. **对最小项编号取补集**：4 变量最小项全集为 $\\{0,1,2,\\dots,15\\}$，故 $Y$ 的最小项编号为：\n\n$$\\{0,1,\\dots,15\\} \\setminus \\{0, 3, 12, 15\\} = \\{1,2,4,5,6,7,8,9,10,11,13,14\\}$$\n\n   即 $Y(A,B,C,D) = \\sum m(1,2,4,5,6,7,8,9,10,11,13,14)$。"
    },
    {
      "id": "hw-ch2-09",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 2.11(5)",
      "number": "作业 2.11(5)",
      "type": "教材作业",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "07"
      ],
      "stem": "将 $Y(A,B,C) = \\sum m(1,2,4,6,7)$ 化为最大项之积的形式。",
      "options": [],
      "correct": null,
      "solution": "**答案**　$Y(A,B,C) = \\prod M(0,3,5) = (A+B+C)(A+\\overline{B}+\\overline{C})(\\overline{A}+B+\\overline{C})$\n\n**思路与步骤**　同一函数的最小项编号集合与最大项编号集合在 $\\{0,1,\\dots,2^n-1\\}$ 中互为补集，且最大项遵循“**0 写原变量、1 写反变量**”编码规则。\n\n1. **取编号补集**：3 变量共有 $2^3 = 8$ 个编号 $\\{0,1,2,3,4,5,6,7\\}$，缺失编号为 $\\{0, 3, 5\\}$，故：\n\n$$Y(A,B,C) = \\prod M(0, 3, 5)$$\n\n2. **逐项按“0 原 1 反”展开为或项**：\n   - $M_0$（`000`）$= A + B + C$\n   - $M_3$（`011`）$= A + \\overline{B} + \\overline{C}$\n   - $M_5$（`101`）$= \\overline{A} + B + \\overline{C}$\n3. 相乘得 $Y(A,B,C) = (A+B+C)(A+\\overline{B}+\\overline{C})(\\overline{A}+B+\\overline{C})$。"
    },
    {
      "id": "hw-ch2-10",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 2.13(5)",
      "number": "作业 2.13(5)",
      "type": "教材作业",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "08"
      ],
      "stem": "用逻辑代数的基本公式和常用公式将 $Y = A\\overline{B}\\big[\\overline{A}CD + \\overline{AD+\\overline{B}\\overline{C}}\\big](\\overline{A}+B)$ 化为最简与或形式。",
      "options": [],
      "correct": null,
      "solution": "**答案**　$Y = 0$（与书后官方答案 $Y = 0$ 一致）\n\n**思路与步骤**　切忌直接硬拆中括号内的多层反演！先观察最外层相乘的两个因子 $A\\overline{B}$ 与 $(\\overline{A}+B)$，它们恰好互为反函数（$\\overline{A}+B = \\overline{A\\overline{B}}$），相与直接归零。\n\n1. 利用乘法交换律与结合律将两外层因子合并：\n\n$$Y = \\big[A\\overline{B}(\\overline{A}+B)\\big] \\cdot \\big[\\overline{A}CD + \\overline{AD+\\overline{B}\\overline{C}}\\big]$$\n\n2. 展开外层乘积：\n\n$$A\\overline{B}(\\overline{A}+B) = A\\overline{A}\\overline{B} + AB\\overline{B} = 0 + 0 = 0$$\n\n3. `0` 与任意逻辑式相与恒为 `0`，故 $Y = 0$。"
    },
    {
      "id": "hw-ch2-11",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 2.13(8)",
      "number": "作业 2.13(8)",
      "type": "教材作业",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "08"
      ],
      "stem": "用逻辑代数的基本公式和常用公式将 $Y = A + \\overline{B+\\overline{C}}(A+\\overline{B}+C)(A+B+C)$ 化为最简与或形式。",
      "options": [],
      "correct": null,
      "solution": "**答案**　$Y = A + \\overline{B}C$\n\n**思路与步骤**　先对 $\\overline{B+\\overline{C}}$ 应用德·摩根定理去长非号，同时对后两个括号使用对偶合并律 $(X+\\overline{B})(X+B)=X$ 消去 $B$，最后展开并用吸收律化简。\n\n1. 德·摩根定理去长非号：$\\overline{B+\\overline{C}} = \\overline{B}C$。\n2. 对后两项合并消去 $B$（令 $X = A+C$）：\n\n$$(A+\\overline{B}+C)(A+B+C) = (A+C) + \\overline{B}B = A + C$$\n\n3. 代回原式展开并利用吸收律 $A + A\\overline{B}C = A$：\n\n$$Y = A + \\overline{B}C(A+C) = A + A\\overline{B}C + \\overline{B}C = A + \\overline{B}C$$"
    },
    {
      "id": "hw-ch2-12",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 2.13(10)",
      "number": "作业 2.13(10)",
      "type": "教材作业",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "08"
      ],
      "stem": "用逻辑代数的基本公式和常用公式将 $Y = AC + A\\overline{C}D + A\\overline{B}\\overline{E}F + B(D\\oplus E) + B\\overline{C}D\\overline{E} + B\\overline{C}\\overline{D}E + AB\\overline{E}F$ 化为最简与或形式。",
      "options": [],
      "correct": null,
      "solution": "**答案**　$Y = AC + AD + A\\overline{E}F + BD\\overline{E} + B\\overline{D}E$\n\n**思路与步骤**　本题含 6 个变量，按公共前缀分成三组依次运用消因子、合并项与展开吸收律处理，最后注意题目要求“最简**与或**形式”，必须保留异或展开后的与项。\n\n1. **第一组（消因子 $A + \\overline{A}B = A + B$）**：\n\n$$AC + A\\overline{C}D = A(C + \\overline{C}D) = A(C + D) = AC + AD$$\n\n2. **第二组（合并项消去 $B$）**：\n\n$$A\\overline{B}\\overline{E}F + AB\\overline{E}F = A(\\overline{B} + B)\\overline{E}F = A\\overline{E}F$$\n\n3. **第三组（展开异或并吸收含 $\\overline{C}$ 的冗余项）**：\n\n$$B(D \\oplus E) + B\\overline{C}D\\overline{E} + B\\overline{C}\\overline{D}E = BD\\overline{E} + B\\overline{D}E + B\\overline{C}D\\overline{E} + B\\overline{C}\\overline{D}E$$\n\n$$= BD\\overline{E}(1 + \\overline{C}) + B\\overline{D}E(1 + \\overline{C}) = BD\\overline{E} + B\\overline{D}E$$\n\n4. **汇总结果**（经检查 5 个与项均无法再通过合并或共识消去）：\n\n$$Y = AC + AD + A\\overline{E}F + BD\\overline{E} + B\\overline{D}E$$"
    },
    {
      "id": "hw-ch2-13",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 2.19",
      "number": "作业 2.19",
      "type": "教材作业",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "08"
      ],
      "stem": "对于互相排斥的一组变量 $A,B,C,D,E$（即任何情况下，$A,B,C,D,E$ 不可能有两个或两个以上同时为 $1$），试证明：\n\n$$A\\overline{B}\\overline{C}\\overline{D}\\overline{E} = A,\\quad \\overline{A}B\\overline{C}\\overline{D}\\overline{E} = B,\\quad \\overline{A}\\overline{B}C\\overline{D}\\overline{E} = C,\\quad \\overline{A}\\overline{B}\\overline{C}D\\overline{E} = D,\\quad \\overline{A}\\overline{B}\\overline{C}\\overline{D}E = E$$",
      "options": [],
      "correct": null,
      "solution": "**答案**　五式均恒成立（由变量对称性，只需证明第一式 $A\\overline{B}\\overline{C}\\overline{D}\\overline{E} = A$，其余四式同理得证）\n\n**思路与步骤**　将“不可能有两个或两个以上同时为 1”翻译成代数约束条件：任意两个不同变量相与恒为 0，即 $AB = AC = AD = AE = 0$。\n\n- **证法一（代数法，推荐）**：\n  1. 由两两互斥条件得：\n\n$$A(B + C + D + E) = AB + AC + AD + AE = 0$$\n\n  2. 利用互补律 $X + \\overline{X} = 1$ 与德·摩根定理展开 $A$：\n\n$$A = A \\cdot 1 = A\\Big[(B + C + D + E) + \\overline{B + C + D + E}\\Big]$$\n\n$$= A(B + C + D + E) + A\\overline{B}\\overline{C}\\overline{D}\\overline{E} = 0 + A\\overline{B}\\overline{C}\\overline{D}\\overline{E} = A\\overline{B}\\overline{C}\\overline{D}\\overline{E}$$\n\n- **证法二（穷举检验法）**：\n  - 当 $A = 0$ 时，左式 $= 0 \\cdot \\overline{B}\\overline{C}\\overline{D}\\overline{E} = 0 = A$；\n  - 当 $A = 1$ 时，由互斥条件必有 $B = C = D = E = 0$，故 $\\overline{B} = \\overline{C} = \\overline{D} = \\overline{E} = 1$，左式 $= 1 \\cdot 1 \\cdot 1 \\cdot 1 \\cdot 1 = 1 = A$；\n  - 两种取值下左右恒等，故 $A\\overline{B}\\overline{C}\\overline{D}\\overline{E} = A$。\n- 由变量 $A,B,C,D,E$ 的完全对称性，其余四式同理得证。"
    },
    {
      "id": "hw-ch2-14",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 2.20(3)",
      "number": "作业 2.20(3)",
      "type": "教材作业",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "09"
      ],
      "stem": "将具有约束项的逻辑函数 $Y_3 = C\\overline{D}(A\\oplus B) + \\overline{A}B\\overline{C} + \\overline{A}\\overline{C}D$ 化为最简与或形式，给定约束条件为 $AB + CD = 0$。",
      "options": [],
      "correct": null,
      "solution": "**答案**　$Y_3 = B + \\overline{A}D + AC$（与书后官方答案 $Y_3 = B + A'D + AC$ 一致）\n\n**思路与步骤**　先把约束等式 $AB + CD = 0$ 展开成无关项（$\\times$）填入 4 变量卡诺图，再把 $Y_3$ 各项展开填 `1`，最后借用 `×` 画出最少且最大的 $2^k$ 包围圈。\n\n1. **展开约束项（无关项 $\\times$）**：\n   - $AB = 1 \\implies d_{12}, d_{13}, d_{14}, d_{15}$（行 `11` 整行）；\n   - $CD = 1 \\implies d_3, d_7, d_{11}, d_{15}$（列 `11` 整列）；\n   - 合并得 $\\sum d(3, 7, 11, 12, 13, 14, 15)$。\n2. **展开原函数 $Y_3$ 为最小项**：\n   - $C\\overline{D}(A\\oplus B) = \\overline{A}BC\\overline{D} + A\\overline{B}C\\overline{D} = m_6 + m_{10}$；\n   - $\\overline{A}B\\overline{C} = \\overline{A}B\\overline{C}\\overline{D} + \\overline{A}B\\overline{C}D = m_4 + m_5$；\n   - $\\overline{A}\\overline{C}D = \\overline{A}\\overline{B}\\overline{C}D + \\overline{A}B\\overline{C}D = m_1 + m_5$；\n   - 合并得 $\\sum m(1, 4, 5, 6, 10)$。\n3. **画出 4 变量卡诺图**：\n\n| $AB \\backslash CD$ | `00` | `01` | `11` | `10` |\n| :---: | :---: | :---: | :---: | :---: |\n| **`00`** | $0$ | **$1$** $(m_1)$ | $\\times$ $(d_3)$ | $0$ |\n| **`01`** | **$1$** $(m_4)$ | **$1$** $(m_5)$ | $\\times$ $(d_7)$ | **$1$** $(m_6)$ |\n| **`11`** | $\\times$ $(d_{12})$ | $\\times$ $(d_{13})$ | $\\times$ $(d_{15})$ | $\\times$ $(d_{14})$ |\n| **`10`** | $0$ | $0$ | $\\times$ $(d_{11})$ | **$1$** $(m_{10})$ |\n\n4. **画圈读最简与或式**：\n   - 8 格大圈 $(m_4, m_5, d_7, m_6, d_{12}, d_{13}, d_{15}, d_{14}) \\implies B$；\n   - 4 格圈 $(m_1, d_3, m_5, d_7)$（覆盖 $m_1$）$\\implies \\overline{A}D$；\n   - 4 格圈 $(d_{15}, d_{14}, d_{11}, m_{10})$（覆盖 $m_{10}$）$\\implies AC$。\n   汇总得 $Y_3 = B + \\overline{A}D + AC$。"
    },
    {
      "id": "hw-ch2-15",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 2.21(3)",
      "number": "作业 2.21(3)",
      "type": "教材作业",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "09"
      ],
      "stem": "将具有无关项的逻辑函数 $Y_3(A,B,C,D) = \\sum m(3,5,6,7,10) + \\sum d(0,1,2,4,8)$ 化为最简的与或逻辑式。",
      "options": [],
      "correct": null,
      "solution": "**答案**　$Y_3 = \\overline{A} + \\overline{B}\\overline{D}$（与书后官方答案 $Y_3 = A' + B'D'$ 一致）\n\n**思路与步骤**　在 4 变量卡诺图中填入 5 个 `1` 格与 5 个 `×` 格；上两行 8 格全部被 `1` 和 `×` 占满直接合成 8 格大圈，剩下的唯一 `1` 格 $m_{10}$ 与三个角上的无关项凑成四角 4 格圈。\n\n1. **画出 4 变量卡诺图**：\n\n| $AB \\backslash CD$ | `00` | `01` | `11` | `10` |\n| :---: | :---: | :---: | :---: | :---: |\n| **`00`** | $\\times$ $(d_0)$ | $\\times$ $(d_1)$ | **$1$** $(m_3)$ | $\\times$ $(d_2)$ |\n| **`01`** | $\\times$ $(d_4)$ | **$1$** $(m_5)$ | **$1$** $(m_7)$ | **$1$** $(m_6)$ |\n| **`11`** | $0$ | $0$ | $0$ | $0$ |\n| **`10`** | $\\times$ $(d_8)$ | $0$ | $0$ | **$1$** $(m_{10})$ |\n\n2. **画圈读最简与或式**：\n   - 8 格大圈 $(d_0, d_1, m_3, d_2, d_4, m_5, m_7, m_6)$（覆盖 $m_3, m_5, m_6, m_7$）$\\implies \\overline{A}$；\n   - 四角 4 格圈 $(d_0, d_2, d_8, m_{10})$（覆盖 $m_{10}$，行上 $B=0$、列上 $D=0$ 均不变）$\\implies \\overline{B}\\overline{D}$。\n   汇总得 $Y_3 = \\overline{A} + \\overline{B}\\overline{D}$。"
    },
    {
      "id": "hw-ch3-16",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 3.4",
      "number": "作业 3.4",
      "type": "教材作业",
      "chapter": "ch3",
      "points": 10,
      "kps": [
        "11"
      ],
      "stem": "画出图 P3.4 所示电路在下列两种情况下的输出电压波形：（1）忽略所有门电路的传输延迟时间；（2）考虑每个门都有传输延迟时间 $t_{\\text{pd}}$。输入端 $A$、$B$ 的电压波形如图所示。\n\n![图HW3-4-门波形](./img/图HW3-4-门波形.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　（1）忽略延迟时，$Y$ 恒为高电平（逻辑 `1`）；（2）计入每门延迟 $t_{\\text{pd}}$ 时，$Y$ 在高电平背景上于 $[t_2 + t_{\\text{pd}},\\, t_2 + 3t_{\\text{pd}}]$ 和 $[t_4 + t_{\\text{pd}},\\, t_4 + 3t_{\\text{pd}}]$ 两处各出现一个宽度为 $2t_{\\text{pd}}$ 的负脉冲（低电平毛刺）。\n\n**思路与步骤**　设输入波形的关键跳变时刻自左向右为 $t_1, t_2, t_3, t_4, t_5$（$A$ 在 $[t_1, t_2]$、$[t_3, t_4]$ 为 `1`；$B$ 在 $[t_2, t_3]$、$[t_4, t_5]$ 为 `1`；且输入脉宽远大于 $2t_{\\text{pd}}$）。\n\n1. **（1）忽略所有门电路的传输延迟**：\n   两级串联反相器不改变逻辑与相位，上输入端 $A'(t) = A(t)$，故 $Y(t) = \\overline{A(t) \\cdot B(t)}$。由输入波形可知任意时刻 $A$ 与 $B$ 均不同时为 `1`（$A \\cdot B \\equiv 0$），因此输出 $Y$ 恒为高电平（逻辑 `1`）。\n2. **（2）每个门均有传输延迟 $t_{\\text{pd}}$**：\n   - 信号 $A$ 经过两级反相器后整体右移 $2t_{\\text{pd}}$，到达与非门上输入端的波形为 $A'(t) = A(t - 2t_{\\text{pd}})$，其高电平区间变为 $[t_1 + 2t_{\\text{pd}},\\, t_2 + 2t_{\\text{pd}}]$ 与 $[t_3 + 2t_{\\text{pd}},\\, t_4 + 2t_{\\text{pd}}]$。\n   - 逐段比对 $A'(t)$ 与 $B(t)$：在 $t_2$ 与 $t_4$ 时刻，$B$ 已跳变为 `1` 而 $A'$ 要延迟 $2t_{\\text{pd}}$ 才降回 `0`，因此在 $[t_2,\\, t_2 + 2t_{\\text{pd}}]$ 和 $[t_4,\\, t_4 + 2t_{\\text{pd}}]$ 两段时间内出现 $A' = B = 1$ 的重叠区；而在 $t_3$ 时刻 $B$ 已降为 `0` 且 $A'$ 仍为 `0`，无重叠。\n   - 再计入末级 2 输入与非门自身的传输延迟 $t_{\\text{pd}}$，上述两个重叠区均右移 $t_{\\text{pd}}$ 在 $Y$ 端输出低电平，形成两个宽 $2t_{\\text{pd}}$ 的负尖脉冲，区间为 $[t_2 + t_{\\text{pd}},\\, t_2 + 3t_{\\text{pd}}]$ 与 $[t_4 + t_{\\text{pd}},\\, t_4 + 3t_{\\text{pd}}]$，其余时刻保持高电平 `1`。\n\n```text\n时刻:  0   t1      t2    t2+tpd t2+3tpd  t3      t4    t4+tpd t4+3tpd  t5\nA   :  ____/‾‾‾‾‾‾‾\\_____________________/‾‾‾‾‾‾‾\\_____________________\nB   :  ____________/‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾\\_______/‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾\\___\nY(1):  ‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾ (恒为1)\nY(2):  ‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾\\_____/‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾‾\\_____/‾‾‾‾‾‾‾‾‾‾‾‾‾\n                          <2tpd>                        <2tpd>\n```"
    },
    {
      "id": "hw-ch3-17",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 3.7(c)",
      "number": "作业 3.7(c)",
      "type": "教材作业",
      "chapter": "ch3",
      "points": 10,
      "kps": [
        "15"
      ],
      "stem": "试分析图 P3.7(c) 所示 CMOS 电路的逻辑功能，写出输出 $Y$ 的逻辑函数式。\n\n![图HW3-7c-CMOS门](./img/图HW3-7c-CMOS门.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　$Y = (AB + CD)'(\\mathrm{INH})' = \\overline{AB + CD} \\cdot \\overline{\\mathrm{INH}}$，为带高电平有效禁止端 $\\mathrm{INH}$ 的 2 组 2 输入与或非门（与书后官方答案一致）\n\n**思路与步骤**　对互补 CMOS 静态门电路，按信号自左向右拆分为 6 级基本门（看 NMOS 下拉网络：串联为与非、并联为或非、单管为非门，再用 PMOS 上拉网络核对对偶性），逐级写出中间节点逻辑式：\n\n1. **第 1 级（左上，输入 $A, B$）**：2 只 PMOS 并联、2 只 NMOS 串联 $\\implies$ 2 输入与非门，输出 $N_1 = \\overline{AB}$。\n2. **第 2 级（左下，输入 $C, D$）**：2 只 PMOS 并联、2 只 NMOS 串联 $\\implies$ 2 输入与非门，输出 $N_2 = \\overline{CD}$。\n3. **第 3 级（中左，输入 $N_1, N_2$）**：2 只 PMOS 并联、2 只 NMOS 串联 $\\implies$ 2 输入与非门，输出：\n\n$$N_3 = \\overline{N_1 N_2} = \\overline{\\overline{AB}\\cdot\\overline{CD}} = AB + CD$$\n\n4. **第 4 级（中右，输入 $N_3, \\mathrm{INH}$）**：2 只 PMOS 串联、2 只 NMOS 并联 $\\implies$ 2 输入或非门，输出：\n\n$$N_4 = \\overline{N_3 + \\mathrm{INH}} = \\overline{AB + CD + \\mathrm{INH}} = \\overline{AB + CD} \\cdot \\overline{\\mathrm{INH}}$$\n\n5. **第 5、6 级（右侧两列）**：两级串联 CMOS 反相器构成同相输出缓冲级（用于提高驱动能力并隔离前级，不改变逻辑关系）：\n\n$$N_5 = \\overline{N_4},\\qquad Y = \\overline{N_5} = N_4 = \\overline{AB + CD} \\cdot \\overline{\\mathrm{INH}}$$\n\n6. **功能说明**：当 $\\mathrm{INH} = 1$ 时输出封锁恒为 $Y = 0$；当 $\\mathrm{INH} = 0$ 时电路执行 2 组 2 输入与或非运算 $Y = \\overline{AB + CD}$。"
    },
    {
      "id": "hw-ch3-18",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 3.10",
      "number": "作业 3.10",
      "type": "教材作业",
      "chapter": "ch3",
      "points": 10,
      "kps": [
        "13"
      ],
      "stem": "图 P3.10 中的 $\\text{G}_1 \\sim \\text{G}_4$ 是 OD 输出结构的与非门 74HC03，它们接成线与结构。试写出线与输出 $Y$ 与输入 $A_1, A_2, B_1, B_2, C_1, C_2, D_1, D_2$ 之间的逻辑关系式，并计算外接电阻 $R_L$ 取值的允许范围。  \n已知 $V_{DD} = 5\\text{ V}$，74HC03 输出高电平时漏电流的最大值为 $I_{OH(\\max)} = 5\\ \\mu\\text{A}$，低电平输出电流最大值为 $I_{OL(\\max)} = 5.2\\text{ mA}$，此时的输出低电平为 $V_{OL(\\max)} = 0.33\\text{ V}$。负载门每个输入端的高、低电平输入电流最大值为 $\\pm 1\\ \\mu\\text{A}$。要求满足 $V_{OH} \\ge 4.4\\text{ V}$、$V_{OL} \\le 0.33\\text{ V}$。\n\n![图HW3-10-OD线与](./img/图HW3-10-OD线与.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　$Y = \\overline{A_1 A_2 + B_1 B_2 + C_1 C_2 + D_1 D_2}$；$R_L$ 允许取值范围为 $900\\ \\Omega \\le R_L \\le 20\\text{ k}\\Omega$（即 $0.9\\text{ k}\\Omega \\le R_L \\le 20\\text{ k}\\Omega$）\n\n**思路与步骤**　4 个 2 输入 OD 与非门输出并联实现“线与”；计算上拉电阻范围牢记“高电平全门漏流定上限 $R_{L(\\max)}$，低电平单门灌流定下限 $R_{L(\\min)}$”。\n\n1. **写出线与逻辑关系式**：\n\n$$Y = \\overline{A_1 A_2}\\cdot\\overline{B_1 B_2}\\cdot\\overline{C_1 C_2}\\cdot\\overline{D_1 D_2} = \\overline{A_1 A_2 + B_1 B_2 + C_1 C_2 + D_1 D_2}$$\n\n2. **统计驱动门数 $m$ 与负载输入端总数 $n'$**：\n   - 并联 OD 门个数：$m = 4$（$\\text{G}_1 \\sim \\text{G}_4$）。\n   - 负载输入端总数：2 个 4 输入与非门 74HC20（每门 4 个输入端全部并联接入）+ 2 个反相器 74HC04（每门 1 个输入端）$\\implies n' = 4 \\times 2 + 1 \\times 2 = 10$。\n3. **求 $R_{L(\\max)}$（保证输出高电平 $V_{OH} \\ge 4.4\\text{ V}$）**：\n   最坏情况为全部 $m = 4$ 个 OD 门均截止，流过 $R_L$ 的总电流等于 4 个 OD 门的漏电流加上 10 个负载输入端的高电平输入电流：\n\n$$R_{L(\\max)} = \\frac{V_{DD} - V_{OH(\\min)}}{m I_{OH(\\max)} + n' I_{IH(\\max)}} = \\frac{5 - 4.4}{(4 \\times 5 + 10 \\times 1) \\times 10^{-6}} = \\frac{0.6}{30 \\times 10^{-6}} = 20\\text{ k}\\Omega$$\n\n4. **求 $R_{L(\\min)}$（保证输出低电平 $V_{OL} \\le 0.33\\text{ V}$）**：\n   最坏情况为**仅有 1 个** OD 门导通下拉，该门承受的灌电流为流经 $R_L$ 的电流与 10 个负载输入端拉出电流之和，且不得超过 $I_{OL(\\max)}$：\n\n$$R_{L(\\min)} = \\frac{V_{DD} - V_{OL(\\max)}}{I_{OL(\\max)} - n'|I_{IL(\\max)}|} = \\frac{5 - 0.33}{(5.2 - 10 \\times 0.001) \\times 10^{-3}} = \\frac{4.67}{5.19 \\times 10^{-3}} \\approx 899.8\\ \\Omega \\approx 900\\ \\Omega$$\n\n   综合得 $900\\ \\Omega \\le R_L \\le 20\\text{ k}\\Omega$。"
    },
    {
      "id": "hw-ch3-19",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 3.11",
      "number": "作业 3.11",
      "type": "教材作业",
      "chapter": "ch3",
      "points": 10,
      "kps": [
        "12",
        "14"
      ],
      "stem": "指出图 P3.11 中各门电路的输出是什么状态（高电平、低电平或高阻态）。已知这些门电路都是 74 系列 TTL 电路。\n\n![图HW3-11-TTL八门](./img/图HW3-11-TTL八门.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　$Y_1$ 低电平、$Y_2$ 高电平、$Y_3$ 高电平、$Y_4$ 低电平、$Y_5$ 低电平、$Y_6$ 高阻态、$Y_7$ 低电平、$Y_8$ 低电平（其中 $Y_1, Y_4, Y_5$ 与书后官方答案一致）\n\n**思路与步骤**　74 系列 TTL 门的输入端判据为：① 悬空等效逻辑 `1`；② 经几 $\\text{k}\\Omega$ 电阻接 $V_{CC}$ 为逻辑 `1`；③ 接地（或接 $V_{IL}$）电阻 $51\\ \\Omega \\ll R_{\\text{off}}$ 为逻辑 `0`，而 $10\\text{ k}\\Omega, 51\\text{ k}\\Omega \\gg R_{\\text{on}}$ 等效逻辑 `1`；④ 三态门先看使能端是否带低有效圆圈。\n\n1. **$Y_1$（3 输入与非门）**：输入分别为 $V_{CC}(1)$、$V_{IH}(1)$、悬空$(1)$ $\\implies Y_1 = \\overline{1 \\cdot 1 \\cdot 1} = 0$（**低电平**）。\n2. **$Y_2$（2 输入或门，无输出圆圈）**：上端经 $10\\text{ k}\\Omega$（$\\gg R_{\\text{on}}$）接 $V_{IL}$，电位被输入级电流抬升而等效为 `1`；下端直接接地为 `0` $\\implies Y_2 = 1 + 0 = 1$（**高电平**）。\n3. **$Y_3$（2 输入与非门）**：上端 $V_{IH}(1)$；下端经 $51\\ \\Omega$（$\\ll R_{\\text{off}}$）接地为 `0` $\\implies Y_3 = \\overline{1 \\cdot 0} = 1$（**高电平**）。\n4. **$Y_4$（2 输入或非门）**：上端 $V_{IL}(0)$；下端经 $10\\text{ k}\\Omega$（$\\gg R_{\\text{on}}$）接地等效为 `1` $\\implies Y_4 = \\overline{0 + 1} = 0$（**低电平**）。\n5. **$Y_5$（三态反相器）**：使能端无圆圈（高电平有效）接 $V_{CC}(1)$，门正常使能；数据输入端 $V_{IH}(1)$ $\\implies Y_5 = \\overline{1} = 0$（**低电平**）。\n6. **$Y_6$（三态 2 输入与非门）**：使能端带圆圈（低电平有效）接 $V_{CC}(1)$，门被封锁 $\\implies Y_6$ 为**高阻态（Hi-Z）**。\n7. **$Y_7$（2 输入同或门）**：上端经 $5.1\\text{ k}\\Omega$ 接 $V_{CC}$（$I_{IH}$ 极小，电阻压降可忽略）为 `1`；下端 $V_{IL}(0)$ $\\implies Y_7 = 1 \\odot 0 = 0$（**低电平**）。\n8. **$Y_8$（2 组 2 输入与或非门）**：上与门输入 $V_{CC}(1), V_{IL}(0)$ 得 `0`；下与门两输入悬空 $(1, 1)$ 得 `1` $\\implies Y_8 = \\overline{0 + 1} = 0$（**低电平**）。"
    },
    {
      "id": "hw-ch3-20",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 3.12",
      "number": "作业 3.12",
      "type": "教材作业",
      "chapter": "ch3",
      "points": 10,
      "kps": [
        "12",
        "13"
      ],
      "stem": "说明图 P3.12 中各门电路的输出是高电平还是低电平。已知它们都是 74HC 系列的 CMOS 电路。\n\n![图HW3-12-CMOS四门](./img/图HW3-12-CMOS四门.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　$Y_1$ 高电平、$Y_2$ 高电平、$Y_3$ 低电平、$Y_4$ 低电平（其中 $Y_1, Y_3$ 与书后官方答案一致）\n\n**思路与步骤**　CMOS 门输入阻抗极高（静态输入电流 $|I_I| \\le 1\\ \\mu\\text{A} \\approx 0$），在 $10\\text{ k}\\Omega$ 或 $51\\text{ k}\\Omega$ 电阻上的压降几乎为零，因此**经电阻接地仍为低电平 `0`，经电阻接 $V_{IH}$ 仍为高电平 `1`**，绝不可错套 TTL 的开门电阻判据。\n\n1. **$Y_1$（2 输入或非门）**：上端 $V_{IL}(0)$；下端经 $10\\text{ k}\\Omega$ 接地仍为 `0` $\\implies Y_1 = \\overline{0 + 0} = 1$（**高电平**）。\n2. **$Y_2$（2 输入与非门）**：上端 $V_{IH}(1)$；下端经 $51\\text{ k}\\Omega$ 接地仍为 `0` $\\implies Y_2 = \\overline{1 \\cdot 0} = 1$（**高电平**）。\n3. **$Y_3$（2 组 2 输入与或非门）**：上与门两输入并联经 $51\\text{ k}\\Omega$ 接 $V_{IH}$ 均为 `1`（输出 `1`）；下与门两输入并联接地均为 `0`（输出 `0`）$\\implies Y_3 = \\overline{1 \\cdot 1 + 0 \\cdot 0} = 0$（**低电平**）。\n4. **$Y_4$（双 OD 与非门线与，带 $R_L$ 接 $V_{DD}$）**：上 OD 门两输入接 $V_{DD}(1)$，输出 $\\overline{1 \\cdot 1} = 0$（下拉管导通拉低公共线）；下 OD 门两输入接 $V_{IL}(0)$，输出 $\\overline{0 \\cdot 0} = 1$（截止开路）；线与得 $Y_4 = 0 \\cdot 1 = 0$（**低电平**）。"
    },
    {
      "id": "hw-ch3-21",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 3.13",
      "number": "作业 3.13",
      "type": "教材作业",
      "chapter": "ch3",
      "points": 10,
      "kps": [
        "12"
      ],
      "stem": "试说明在下列情况下，用万用表测量图 P3.13 中的 $v_{I2}$ 端得到的电压各为多少：（1）$v_{I1}$ 悬空；（2）$v_{I1}$ 接低电平（$0.2\\text{ V}$）；（3）$v_{I1}$ 接高电平（$3.2\\text{ V}$）；（4）$v_{I1}$ 经 $51\\ \\Omega$ 电阻接地；（5）$v_{I1}$ 经 $10\\text{ k}\\Omega$ 电阻接地。  \n图中的与非门为 74 系列的 TTL 电路，万用表使用 $5\\text{ V}$ 量程，内阻为 $20\\text{ k}\\Omega/\\text{V}$。\n\n![图HW3-13-TTL输入测量](./img/图HW3-13-TTL输入测量.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　（1）$v_{I2} \\approx 1.4\\text{ V}$；（2）$v_{I2} \\approx 0.2\\text{ V}$；（3）$v_{I2} \\approx 1.4\\text{ V}$；（4）$v_{I2} \\approx 0\\text{ V}$；（5）$v_{I2} \\approx 1.4\\text{ V}$（与书后官方答案逐问完全一致）\n\n**思路与步骤**　先算出万用表内阻 $R_V = 5\\text{ V} \\times 20\\text{ k}\\Omega/\\text{V} = 100\\text{ k}\\Omega \\gg R_{\\text{on}}$，说明 $v_{I2}$ 端接表后始终等效高电平输入，其发射结 2 微导通且压降按 $0.7\\text{ V}$ 计，满足 $v_{I2} = v_{B1} - 0.7\\text{ V}$；因此只需由 $v_{I1}$ 的状态确定输入级多发射极晶体管 $T_1$ 的基极电位 $v_{B1}$ 即可。\n\n1. **（1）$v_{I1}$ 悬空**：两输入端均等效逻辑 `1`，倒相级 $T_2$ 与输出下拉管 $T_5$ 饱和导通，$v_{B1} = V_{BC1} + V_{BE2} + V_{BE5} \\approx 2.1\\text{ V} \\implies v_{I2} \\approx 2.1 - 0.7 = 1.4\\text{ V}$。\n2. **（2）$v_{I1} = 0.2\\text{ V}$**：发射结 1 强正偏导通，将基极钳位于 $v_{B1} \\approx 0.2 + 0.7 = 0.9\\text{ V}$（$T_2, T_5$ 截止）$\\implies v_{I2} \\approx 0.9 - 0.7 = 0.2\\text{ V}$。\n3. **（3）$v_{I1} = 3.2\\text{ V}$**：发射结 1 反偏（逻辑 `1`），$T_2, T_5$ 饱和导通，$v_{B1} \\approx 2.1\\text{ V} \\implies v_{I2} \\approx 2.1 - 0.7 = 1.4\\text{ V}$。\n4. **（4）$v_{I1}$ 经 $51\\ \\Omega$ 电阻接地**：$51\\ \\Omega \\ll R_{\\text{off}}$，$v_{I1} \\approx |I_{IL}| \\cdot 51\\ \\Omega \\approx 0.05\\text{ V} \\approx 0\\text{ V}$，钳位 $v_{B1} \\approx 0.7\\text{ V} \\implies v_{I2} \\approx 0.7 - 0.7 = 0\\text{ V}$。\n5. **（5）$v_{I1}$ 经 $10\\text{ k}\\Omega$ 电阻接地**：$10\\text{ k}\\Omega \\gg R_{\\text{on}}$，等效逻辑 `1`，$T_2, T_5$ 饱和导通，$v_{B1} \\approx 2.1\\text{ V} \\implies v_{I2} \\approx 2.1 - 0.7 = 1.4\\text{ V}$。"
    },
    {
      "id": "hw-ch3-22",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 3.27",
      "number": "作业 3.27",
      "type": "教材作业",
      "chapter": "ch3",
      "points": 10,
      "kps": [
        "14",
        "13"
      ],
      "stem": "试说明下列各种门电路中哪些可以将输出端并联使用（输入端的状态不一定相同）：  \n（1）具有推拉式输出级的 TTL 电路；  \n（2）TTL 电路的 OC 门；  \n（3）TTL 电路的三态输出门；  \n（4）互补输出结构的 CMOS 门；  \n（5）CMOS 电路的 OD 门；  \n（6）CMOS 电路的三态输出门。",
      "options": [],
      "correct": null,
      "solution": "**答案**　（1）、（4）不能并联使用；（2）、（3）、（5）、（6）可以并联使用（与书后官方答案一致）\n\n**思路与步骤**　门电路输出端能否直接并联（当输入状态不一定相同时），取决于一门输出高电平、另一门输出低电平时是否会在电源与地之间形成低阻短路通路：\n\n1. **（1）推拉式输出级 TTL 与（4）互补输出结构 CMOS**：同时具备有源上拉管与有源下拉管。若两门输出状态不同，电源经一门导通的上拉管与另一门导通的下拉管直接对地低阻短路，产生极大电流烧毁器件且输出逻辑电平不确定 $\\implies$ **不能并联**。\n2. **（2）TTL OC 门与（5）CMOS OD 门**：输出级仅有下拉管而无上拉管，并联后外接公共上拉电阻 $R_L$ 接正电源即可避免短路并实现“线与” $\\implies$ **可以并联**。\n3. **（3）TTL 三态输出门与（6）CMOS 三态输出门**：通过控制端分时使能，保证任意时刻至多只有 1 个门处于工作态、其余门处于高阻态（等效断开），不会产生输出冲突，适用于总线传输 $\\implies$ **可以并联**。"
    },
    {
      "id": "hw-ch4-23",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 4.2",
      "number": "作业 4.2",
      "type": "教材作业",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "16",
        "13"
      ],
      "stem": "图 P4.2 是一个多功能函数发生电路。试写出当 $S_0 S_1 S_2 S_3$ 为 `0000` $\\sim$ `1111` 16 种不同状态时输出 $Y$ 的逻辑函数式。\n\n![图HW4-2-OC线与组合](./img/图HW4-2-OC线与组合.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　总通式为 $Y = S_0' AB + S_1' A'B + S_2' AB' + S_3' A'B'$；当 $S_0 S_1 S_2 S_3$ 取 `0000` $\\sim$ `1111` 时，输出覆盖二变量 $(A, B)$ 的全部 16 种逻辑函数，逐项结果见下表。\n\n**思路与步骤**\n1. **由 OC 与非门线与写总表达式**：\n   $$Y = \\overline{S_0 AB} \\cdot \\overline{S_1 A'B} \\cdot \\overline{S_2 AB'} \\cdot \\overline{S_3 A'B'} = \\overline{S_0 AB + S_1 A'B + S_2 AB' + S_3 A'B'}$$\n2. **利用最小项完备互补性化简通式**：  \n   $AB, A'B, AB', A'B'$ 是 $(A, B)$ 的全部 4 个最小项（两两互斥且之和为 $1$），对带系数的最小项之和取反，直接将各系数取反即可：\n   $$Y = S_0' AB + S_1' A'B + S_2' AB' + S_3' A'B'$$\n   规律：哪一位控制端 $S_k = 0$，对应的最小项就保留在 $Y$ 中。\n3. **列出全部 16 种控制状态对应的最简函数式**：\n\n| $S_0 S_1 S_2 S_3$ | 展开最小项 | 最简 $Y$ | $S_0 S_1 S_2 S_3$ | 展开最小项 | 最简 $Y$ |\n| :---: | :--- | :---: | :---: | :--- | :---: |\n| `0000` | $AB+A'B+AB'+A'B'$ | $1$ | `1000` | $A'B+AB'+A'B'$ | $(AB)' = A'+B'$ |\n| `0001` | $AB+A'B+AB'$ | $A+B$ | `1001` | $A'B+AB'$ | $A \\oplus B$ |\n| `0010` | $AB+A'B+A'B'$ | $A'+B$ | `1010` | $A'B+A'B'$ | $A'$ |\n| `0011` | $AB+A'B$ | $B$ | `1011` | $A'B$ | $A'B$ |\n| `0100` | $AB+AB'+A'B'$ | $A+B'$ | `1100` | $AB'+A'B'$ | $B'$ |\n| `0101` | $AB+AB'$ | $A$ | `1101` | $AB'$ | $AB'$ |\n| `0110` | $AB+A'B'$ | $A \\odot B$ | `1110` | $A'B'$ | $(A+B)' = A'B'$ |\n| `0111` | $AB$ | $AB$ | `1111` | 无 | $0$ |"
    },
    {
      "id": "hw-ch4-24",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 4.4",
      "number": "作业 4.4",
      "type": "教材作业",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "16",
        "15"
      ],
      "stem": "图 P4.4 是对十进制数 $9$ 求补的集成电路 CC14561 的逻辑图，写出当 $COMP = 1, Z = 0$ 和 $COMP = 0, Z = 0$ 时 $Y_1, Y_2, Y_3, Y_4$ 的逻辑式，并列出真值表。\n\n![图HW4-4-CC14561求补](./img/图HW4-4-CC14561求补.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　当 $COMP = 0, Z = 0$（直通模式）时：$Y_1 = A_1,\\; Y_2 = A_2,\\; Y_3 = A_3,\\; Y_4 = A_4$；当 $COMP = 1, Z = 0$（对 $9$ 求补模式）时：$Y_1 = A_1',\\; Y_2 = A_2,\\; Y_3 = A_3 \\oplus A_2,\\; Y_4 = (A_4 + A_3 + A_2)' = A_4' A_3' A_2'$（8421 BCD 码真值表见下方步骤）。\n\n**思路与步骤**\n1. **判别输出级使能与传输门导通极性**：  \n   每路输出级为“与非门 + 反相器 = 与门”，故 $Y_i = X_i \\cdot Z'$。当 $Z = 0$ 时 $Z' = 1 \\implies Y_i = X_i$（若 $Z = 1$ 则输出全清零）。传输门 $\\text{TG}_1, \\text{TG}_3, \\text{TG}_5$ 在 $COMP = 1$ 时导通，$\\text{TG}_2, \\text{TG}_4, \\text{TG}_6$ 在 $COMP = 0$ 时导通。\n2. **逐通道写内部信号 $X_i$**：\n   - **$Y_1$ 通道**：$\\text{TG}_1$ 传输 $A_1'$，$\\text{TG}_2$ 传输 $A_1$ $\\implies X_1 = COMP \\cdot A_1' + COMP' \\cdot A_1$。\n   - **$Y_2$ 通道**：$A_2$ 经两级反相器直连 $\\implies X_2 = A_2$。\n   - **$Y_3$ 通道**：$\\text{TG}_7$ 在 $A_3 = 1$ 时传 $A_2'$，$\\text{TG}_8$ 在 $A_3 = 0$ 时传 $A_2$，合并得 $A_3 A_2' + A_3' A_2 = A_3 \\oplus A_2$；再经 $\\text{TG}_3 / \\text{TG}_4$ 二选一得 $X_3 = COMP \\cdot (A_3 \\oplus A_2) + COMP' \\cdot A_3$。\n   - **$Y_4$ 通道**：3 输入或非门输出 $(A_4 + A_3 + A_2)' = A_4' A_3' A_2'$ 接 $\\text{TG}_5$，$A_4$ 接 $\\text{TG}_6$ $\\implies X_4 = COMP \\cdot (A_4' A_3' A_2') + COMP' \\cdot A_4$。\n3. **代入两种控制模式**：\n   - $COMP = 0, Z = 0$：$Y_1 = A_1,\\; Y_2 = A_2,\\; Y_3 = A_3,\\; Y_4 = A_4$；\n   - $COMP = 1, Z = 0$：$Y_1 = A_1',\\; Y_2 = A_2,\\; Y_3 = A_3 \\oplus A_2,\\; Y_4 = (A_4 + A_3 + A_2)' = A_4' A_3' A_2'$。\n4. **列出 8421 BCD 码真值表（$A_4$ 为高位，$A_1$ 为低位；`1010` $\\sim$ `1111` 为无关项）**：\n\n| 十进制数 $N$ | 输入 $A_4 A_3 A_2 A_1$ | $COMP=0, Z=0$ 时 $Y_4 Y_3 Y_2 Y_1$ | $COMP=1, Z=0$ 时 $Y_4 Y_3 Y_2 Y_1$ | 求补结果 $9-N$ |\n| :---: | :---: | :---: | :---: | :---: |\n| 0 | `0000` | `0000` | `1001` | 9 |\n| 1 | `0001` | `0001` | `1000` | 8 |\n| 2 | `0010` | `0010` | `0111` | 7 |\n| 3 | `0011` | `0011` | `0110` | 6 |\n| 4 | `0100` | `0100` | `0101` | 5 |\n| 5 | `0101` | `0101` | `0100` | 4 |\n| 6 | `0110` | `0110` | `0011` | 3 |\n| 7 | `0111` | `0111` | `0010` | 2 |\n| 8 | `1000` | `1000` | `0001` | 1 |\n| 9 | `1001` | `1001` | `0000` | 0 |"
    },
    {
      "id": "hw-ch4-25",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 4.6",
      "number": "作业 4.6",
      "type": "教材作业",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "17"
      ],
      "stem": "水箱内由下至上设 3 个水位检测元件 $A, B, C$，如图 P4.6 所示。水面低于元件时输出高电平 `1`，高于元件时输出低电平 `0`。要求：水位 $> C$ 时两水泵全停；$B <$ 水位 $< C$ 时小水泵 $M_S$ 单开；$A <$ 水位 $< B$ 时大水泵 $M_L$ 单开；水位 $< A$ 时两水泵同时工作。试用门电路设计最简控制电路。\n\n![图HW4-6-水箱液位](./img/图HW4-6-水箱液位.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　$M_L = B$，$M_S = A + B'C = \\overline{\\overline{A} \\cdot \\overline{\\overline{B} \\cdot C}}$（$M_L$ 无需门电路，全与非门实现仅需 1 片 74LS00 四 2 输入与非门）。\n\n**思路与步骤**\n1. **列真值表并标全 4 个物理不可能无关项 $d$**（设水泵工作为 `1`、停止为 `0`）：\n\n| 水位区间 | $A$（下） | $B$（中） | $C$（上） | $M_L$（大泵） | $M_S$（小泵） | 说明 |\n| :--- | :---: | :---: | :---: | :---: | :---: | :--- |\n| 高于 $C$ | 0 | 0 | 0 | 0 | 0 | 两泵全停 |\n| 低于 $C$ 高于 $B$ | 0 | 0 | 1 | 0 | 1 | 小泵单开 |\n| 低于 $B$ 高于 $A$ | 0 | 1 | 1 | 1 | 0 | 大泵单开 |\n| 低于 $A$ | 1 | 1 | 1 | 1 | 1 | 两泵同开 |\n| 物理不可能态 | 0 | 1 | 0 | $d$ | $d$ | 不可能低于 $B$ 却高于 $C$ |\n| 物理不可能态 | 1 | 0 | 0 | $d$ | $d$ | 不可能低于 $A$ 却高于 $B, C$ |\n| 物理不可能态 | 1 | 0 | 1 | $d$ | $d$ | 不可能低于 $A$ 却高于 $B$ |\n| 物理不可能态 | 1 | 1 | 0 | $d$ | $d$ | 不可能低于 $A, B$ 却高于 $C$ |\n\n2. **卡诺图化简（充分利用 $m_2, m_4, m_5, m_6$ 四个无关项）**：\n   - $M_L = \\sum m(3, 7) + \\sum d(2, 4, 5, 6)$：圈 $\\{m_2, m_3, m_6, m_7\\}$（整个 $B=1$ 区域），得：\n     $$M_L = B$$\n   - $M_S = \\sum m(1, 7) + \\sum d(2, 4, 5, 6)$：圈 $\\{m_4, m_5, m_6, m_7\\}$ 得 $A$，圈 $\\{m_1, m_5\\}$ 得 $B'C$，得：\n     $$M_S = A + B'C$$\n3. **变换为门电路实现**：\n   - 基本门实现：$M_L$ 直接连 $B$；$M_S$ 用 1 个非门、1 个 2 输入与门和 1 个 2 输入或门实现 $A + B'C$。\n   - 全与非门实现：对 $M_S$ 做两次取反得 $M_S = \\overline{\\overline{A} \\cdot \\overline{\\overline{B} \\cdot C}}$，用 4 个 2 输入与非门（1 片 74LS00，其中 2 个接成反相器求 $\\overline{A}, \\overline{B}$）即可完成。"
    },
    {
      "id": "hw-ch4-26",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 4.13",
      "number": "作业 4.13",
      "type": "教材作业",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "18"
      ],
      "stem": "画出用 4 线–16 线译码器 74LS154（引脚见图 P4.11）和门电路产生如下多输出逻辑函数的逻辑图：\n$$\n\\begin{cases}\nY_1 = A'B'C'D + A'B'CD' + AB'C'D' + A'BC'D' \\\\\nY_2 = A'BCD + AB'CD + ABC'D + ABCD' \\\\\nY_3 = A'B\n\\end{cases}\n$$\n\n![图HW4-11-74LS154](./img/图HW4-11-74LS154.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　使能端 $S_A' = S_B' = 0$（接地），地址端 $A_3 A_2 A_1 A_0 = ABCD$；$Y_1 = \\overline{Y_1' Y_2' Y_4' Y_8'}$，$Y_2 = \\overline{Y_7' Y_{11}' Y_{13}' Y_{14}'}$，$Y_3 = \\overline{Y_4' Y_5' Y_6' Y_7'}$（共需 1 片 74LS154 与 3 个 4 输入与非门）。\n\n**思路与步骤**\n1. **固定译码器使能与地址映射**：  \n   74LS154 输出端 $Y_0' \\sim Y_{15}'$ 均为低电平有效最小项（$Y_i' = \\overline{m_i}$）。令使能端 $S_A' = 0, S_B' = 0$（低电平有效均接地），地址端按高位到低位接 $A_3 A_2 A_1 A_0 = A B C D$。\n2. **将 3 个输出函数展开为 4 变量标准最小项并转为与非式**：\n   - $Y_1 = m_1 + m_2 + m_8 + m_4 = \\sum m(1, 2, 4, 8) = \\overline{Y_1' \\cdot Y_2' \\cdot Y_4' \\cdot Y_8'}$；\n   - $Y_2 = m_7 + m_{11} + m_{13} + m_{14} = \\sum m(7, 11, 13, 14) = \\overline{Y_7' \\cdot Y_{11}' \\cdot Y_{13}' \\cdot Y_{14}'}$；\n   - $Y_3 = A'B(C'+C)(D'+D) = \\sum m(4, 5, 6, 7) = \\overline{Y_4' \\cdot Y_5' \\cdot Y_6' \\cdot Y_7'}$。\n3. **连线结构**：外接 3 个 4 输入与非门（2 片 74LS20 即可提供），分别连接对应译码输出端：\n\n```mermaid\nflowchart LR\n    IN[\"输入 A,B,C,D 接 A3,A2,A1,A0；SA'=SB'=0 接地\"] --> DEC[\"74LS154 4-16译码器\"]\n    DEC -- \"Y1',Y2',Y4',Y8'\" --> G1[\"4输入与非门 -> Y1\"]\n    DEC -- \"Y7',Y11',Y13',Y14'\" --> G2[\"4输入与非门 -> Y2\"]\n    DEC -- \"Y4',Y5',Y6',Y7'\" --> G3[\"4输入与非门 -> Y3\"]\n```"
    },
    {
      "id": "hw-ch4-27",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 4.17",
      "number": "作业 4.17",
      "type": "教材作业",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "19"
      ],
      "stem": "图 P4.17 是用两个 4 选 1 数据选择器组成的逻辑电路，已知每片的逻辑式为 $Y = [D_0 A_1' A_0' + D_1 A_1' A_0 + D_2 A_1 A_0' + D_3 A_1 A_0] S$（图中使能端外带小圆圈，外部低电平时片内有效信号 $S = 1$）。试写出输出 $Z$ 与输入 $M, N, P, Q$ 之间的逻辑函数式。\n\n![图HW4-17-双MUX组合](./img/图HW4-17-双MUX组合.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　$Z = (N \\oplus P) Q = N P' Q + N' P Q$（与输入变量 $M$ 无关）。\n\n**思路与步骤**\n1. **求左片 MUX1 输出 $Y_1$**：  \n   地址端 $A_1 = N,\\; A_0 = M$；外部 $P$ 直接接带反相圆圈的使能端，故片内使能项 $S_1 = P'$；数据端 $D_3 = D_2 = Q,\\; D_1 = D_0 = 0$。代入逻辑式：\n   $$Y_1 = (0 \\cdot N'M' + 0 \\cdot N'M + Q \\cdot NM' + Q \\cdot NM) P' = Q N (M' + M) P' = N P' Q$$\n2. **求右片 MUX2 输出 $Y_2$**：  \n   地址端 $A_1 = N,\\; A_0 = M$；$P$ 经反相器得 $P'$ 再接带反相圆圈的使能端，故片内使能项 $S_2 = (P')' = P$；数据端 $D_3 = D_2 = 0,\\; D_1 = D_0 = Q$。代入逻辑式：\n   $$Y_2 = (Q \\cdot N'M' + Q \\cdot N'M + 0 \\cdot NM' + 0 \\cdot NM) P = Q N' (M' + M) P = N' P Q$$\n3. **经底部 2 输入或门合并输出 $Z$**：\n   $$Z = Y_1 + Y_2 = N P' Q + N' P Q = (N \\oplus P) Q$$\n   可见两片 MUX 组成了一个受 $P$ 控制的 8 选 1 阵列，因每对相邻通道数据相同，最低地址位 $M$ 被消去。"
    },
    {
      "id": "hw-ch4-28",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 4.22",
      "number": "作业 4.22",
      "type": "教材作业",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "17",
        "19"
      ],
      "stem": "人的血型有 A、B、AB、O 四种，输血授受关系如图 P4.22 所示（O 型可输给全部 4 种血型，A 型可输给 A/AB 型，B 型可输给 B/AB 型，AB 型仅可输给 AB 型）。试用数据选择器设计一个判断能否输血的组合逻辑电路（附加扩展：同时给出全与非门实现方案）。\n\n![图HW4-22-血型关系](./img/图HW4-22-血型关系.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　采用抗原编码 `O = 00`、`A = 01`、`B = 10`、`AB = 11`（输血者 $AB$、受血者 $CD$）：\n- **单片 74LS151 零门方案**：$S' = 0$，$A_2 A_1 A_0 = ABC$，$D_0 = D_1 = D_5 = 1$，$D_4 = D_6 = 0$，$D_2 = D_3 = D_7 = D$；\n- **备选 74LS153 方案**：$S' = 0$，$A_1 A_0 = AB$，$D_0 = 1,\\; D_1 = D,\\; D_2 = C,\\; D_3 = CD$（仅需 1 个 2 输入与门）；\n- **全与非门方案**：$Y = \\overline{\\overline{\\overline{A\\overline{C}} \\cdot \\overline{B\\overline{D}}}}$。\n\n**思路与步骤**\n1. **抗原编码（化简关键）**：  \n   设输血者血型为 $(A, B)$、受血者血型为 $(C, D)$，允许输血时 $Y = 1$、禁止时 $Y = 0$。令高位表示“含 B 抗原”、低位表示“含 A 抗原”：\n   - `O` = `00`，`A` = `01`，`B` = `10`，`AB` = `11`。\n2. **写出逻辑表达式并核对 9 种合法组合**：  \n   允许输血的充要条件是“输血者有的抗原，受血者也必须有”，即 $(A \\le C)$ 且 $(B \\le D)$：\n   $$Y = (A' + C)(B' + D) = A'B' + A'D + B'C + CD = \\overline{A\\overline{C}} \\cdot \\overline{B\\overline{D}}$$\n   核对合法数：O(`00`) $\\to$ 4 种、A(`01`) $\\to$ 2 种、B(`10`) $\\to$ 2 种、AB(`11`) $\\to$ 1 种，共 $9$ 种完全吻合。\n3. **单片 8 选 1 MUX（74LS151）降维设计**：  \n   令使能端 $S' = 0$（接地），地址端 $A_2 A_1 A_0 = A B C$，以 $D$ 为降维数据变量代入 $Y = (A'+C)(B'+D)$：\n\n| 地址 $A_2 A_1 A_0$（$ABC$） | 对应组合（输血者 $\\to$ 受血者高半位） | $D=0$ 时 $Y$ | $D=1$ 时 $Y$ | 数据端接法 |\n| :---: | :---: | :---: | :---: | :---: |\n| `000` | O $\\to$ O/A | 1 | 1 | $D_0 = 1$ |\n| `001` | O $\\to$ B/AB | 1 | 1 | $D_1 = 1$ |\n| `010` | A $\\to$ O/A | 0 | 1 | $D_2 = D$ |\n| `011` | A $\\to$ B/AB | 0 | 1 | $D_3 = D$ |\n| `100` | B $\\to$ O/A | 0 | 0 | $D_4 = 0$ |\n| `101` | B $\\to$ B/AB | 1 | 1 | $D_5 = 1$ |\n| `110` | AB $\\to$ O/A | 0 | 0 | $D_6 = 0$ |\n| `111` | AB $\\to$ B/AB | 0 | 1 | $D_7 = D$ |\n\n   无需任何附加门电路即可由单片 74LS151 实现！\n4. **全与非门方案（对应真题扩展）**：  \n   对 $Y = \\overline{A\\overline{C}} \\cdot \\overline{B\\overline{D}}$ 两次取反得 $Y = \\overline{\\overline{\\overline{A\\overline{C}} \\cdot \\overline{B\\overline{D}}}}$，仅用 2 个非门 + 3 个 2 输入与非门 + 1 个非门即可实现。"
    },
    {
      "id": "hw-ch4-29",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 4.25",
      "number": "作业 4.25",
      "type": "教材作业",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "20"
      ],
      "stem": "试用 4 位并行加法器 74LS283 设计一个加/减运算电路：当控制信号 $M = 0$ 时，将两个 4 位二进制数 $a_3 a_2 a_1 a_0$ 与 $b_3 b_2 b_1 b_0$ 相加；当 $M = 1$ 时，执行相减 $a_3 a_2 a_1 a_0 - b_3 b_2 b_1 b_0$。已知两数运算结果的绝对值不大于 $15$，允许附加必要的门电路。",
      "options": [],
      "correct": null,
      "solution": "**答案**　使用 1 片 74LS283 与 5 个 2 输入异或门：$A_i = a_i$，$B_i = M \\oplus b_i$（$i = 0,1,2,3$），$C_I = M$，结果符号位 $S_F = M \\oplus C_O$；输出 $S_F S_3 S_2 S_1 S_0$ 为 5 位补码形式的运算结果（电路连线见下图）。\n\n**思路与步骤**\n1. **补码减法核心原理**：  \n   4 位无符号二进制数相减可转化为模 $16$ 加法：$A - B \\equiv A + B' + 1 \\pmod{16}$。利用异或门的可控求反特性（$0 \\oplus b_i = b_i,\\; 1 \\oplus b_i = b_i'$），用 4 个异或门统一控制加/减模式。\n2. **加法器各引脚连接与分模式验证**：\n   - 被加数/被减数直连：$A_3 A_2 A_1 A_0 = a_3 a_2 a_1 a_0$；\n   - 加数/减数可控求反：$B_i = M \\oplus b_i$（$i = 0, 1, 2, 3$），最低位进位 $C_I = M$。\n   - **$M = 0$（加法）**：$B_i = b_i,\\; C_I = 0$，加法器计算 $A + B$；因题设 $|A + B| \\le 15$，不溢出故 $C_O = 0$，输出 $S_3 S_2 S_1 S_0 = A + B$。\n   - **$M = 1$（减法）**：$B_i = b_i',\\; C_I = 1$，加法器计算 $A + B' + 1 = 16 + (A - B)$：\n     - 若 $A \\ge B$：和 $\\ge 16 \\implies C_O = 1$，$S_3 S_2 S_1 S_0 = A - B$（非负数原/补码）；\n     - 若 $A < B$：和 $< 16 \\implies C_O = 0$，$S_3 S_2 S_1 S_0 = 16 + (A - B)$（负数的 4 位补码数值位）。\n3. **产生符号位 $S_F$**：  \n   令第 5 个 2 输入异或门输出 $S_F = M \\oplus C_O$：\n   - $M = 0, C_O = 0 \\implies S_F = 0$（正）；\n   - $M = 1, C_O = 1 \\implies S_F = 0$（正，$A \\ge B$）；\n   - $M = 1, C_O = 0 \\implies S_F = 1$（负，$A < B$，与 $S_3 S_2 S_1 S_0$ 合成 5 位补码）。\n\n![图HW4-25-74LS283加减器](./img/图HW4-25-74LS283加减器.png)"
    },
    {
      "id": "hw-ch4-30",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 4.32",
      "number": "作业 4.32",
      "type": "教材作业",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "22"
      ],
      "stem": "试分析图 P4.32 电路中当 $A, B, C, D$ 单独一个改变状态时是否存在竞争-冒险现象？如果存在，都发生在其他变量为何种取值的情况下？\n\n![图HW4-32-二级与非冒险](./img/图HW4-32-二级与非冒险.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　存在竞争-冒险，且全部为**静态 1 冒险（“0”型负毛刺）**，共发生在以下 8 种取值条件下：\n- $A$ 单独变化时：$BCD = 011$（1 组）；\n- $B$ 单独变化时：$ACD = 101$（1 组）；\n- $C$ 单独变化时：$ABD \\in \\{010, 110, 011\\}$（即 $B=1$ 且 $A, D$ 不全为 $1$，3 组）；\n- $D$ 单独变化时：$ABC \\in \\{001, 011, 101\\}$（即 $C=1$ 且 $A, B$ 不全为 $1$，3 组）。\n\n**思路与步骤**\n1. **写出电路未化简的真实表达式（严禁提前化简！）**：\n   $$Y = \\overline{\\overline{A'CD} \\cdot \\overline{AB'D} \\cdot \\overline{BC'} \\cdot \\overline{CD'}} = A'CD + AB'D + BC' + CD'$$\n   电路中每个变量的原码直连、反码经过 1 个反相器，存在真实传输延迟差，因此只要在其余 3 个变量取定值时函数化为 $X + \\overline{X}$，就必然产生**静态 1 冒险（“0”型负毛刺）**。\n2. **逐变量代数排查**：\n   - **$A$ 单独变化**：需 $P_1 = A'CD \\to A'$、$P_2 = AB'D \\to A$ 且 $P_3 = P_4 = 0$。  \n     由 $CD = 1,\\; B'D = 1 \\implies B = 0, C = 1, D = 1$，代回检核 $Y = \\overline{A} + A + 0 + 0 = A + \\overline{A}$。  \n     $\\implies$ **1 组**：$BCD = 011$。\n   - **$B$ 单独变化**：需 $P_2 = AB'D \\to B'$、$P_3 = BC' \\to B$ 且 $P_1 = P_4 = 0$。  \n     由 $AD = 1,\\; C' = 1 \\implies A = 1, C = 0, D = 1$，代回检核 $Y = 0 + \\overline{B} + B + 0 = B + \\overline{B}$。  \n     $\\implies$ **1 组**：$ACD = 101$。\n   - **$C$ 单独变化**：含 $C$ 项 $P_1 = A'CD,\\; P_4 = CD'$，含 $C'$ 项 $P_3 = BC'$，不含 $C$ 项 $P_2 = AB'D$。  \n     需 $B = 1$（使 $P_3 = \\overline{C}$ 并自动令 $P_2 = 0$）且 $A'D + D' = 1$（即 $A, D$ 不全为 $1$）：\n     - $A=0, B=1, D=0 \\implies Y = C + \\overline{C}$；\n     - $A=1, B=1, D=0 \\implies Y = C + \\overline{C}$；\n     - $A=0, B=1, D=1 \\implies Y = C + \\overline{C}$。  \n     $\\implies$ **3 组**：$ABD \\in \\{010, 110, 011\\}$。\n   - **$D$ 单独变化**：含 $D$ 项 $P_1 = A'CD,\\; P_2 = AB'D$，含 $D'$ 项 $P_4 = CD'$，不含 $D$ 项 $P_3 = BC'$。  \n     需 $C = 1$（使 $P_4 = \\overline{D}$ 并自动令 $P_3 = 0$）且 $A'C + AB' = A' + B' = 1$（即 $A, B$ 不全为 $1$）：\n     - $A=0, B=0, C=1 \\implies Y = D + \\overline{D}$；\n     - $A=0, B=1, C=1 \\implies Y = D + \\overline{D}$；\n     - $A=1, B=0, C=1 \\implies Y = D + \\overline{D}$。  \n     $\\implies$ **3 组**：$ABC \\in \\{001, 011, 101\\}$。\n3. **卡诺图双重核验**：  \n   4 个乘积项对应 4 个圈 $m(3,7)$、$m(9,11)$、$m(4,5,12,13)$、$m(2,6,10,14)$。扫描卡诺图中全部“相切但不相交”的相邻 1 格对：$(m_3,m_{11})$[A]、$(m_9,m_{13})$[B]、$(m_4,m_6),(m_{12},m_{14}),(m_5,m_7)$[C]、$(m_2,m_3),(m_6,m_7),(m_{10},m_{11})$[D]，恰好 8 对，与代数排查 100% 一致。"
    },
    {
      "id": "hw-ch6-31",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 6.2",
      "number": "作业 6.2",
      "type": "教材作业",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "28"
      ],
      "stem": "分析图 P6.2 时序电路的逻辑功能，写出驱动方程、状态方程和输出方程，画出状态转换图，并说明电路能否自启动。\n\n![图HW6-2-三D触发器同步](./img/图HW6-2-三D触发器同步.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　该电路是**能自启动的同步五进制计数器（五分频电路）**，有效主循环为 `000 → 100 → 110 → 111 → 011 → 000`，每 5 个时钟在 `011` 态输出 1 个低电平进位脉冲 $Y = 0$。\n\n**思路与步骤**\n1. **时钟与驱动方程**：三片下降沿 D 触发器共用公共时钟 $CLK\\downarrow$（同步时序电路）：\n   $$D_1 = \\overline{Q_3^n},\\qquad D_2 = Q_1^n,\\qquad D_3 = Q_1^n Q_2^n$$\n2. **状态方程与输出方程**（代入 D 触发器特性方程 $Q^{n+1} = D$）：\n   $$Q_1^{n+1} = \\overline{Q_3^n},\\qquad Q_2^{n+1} = Q_1^n,\\qquad Q_3^{n+1} = Q_1^n Q_2^n,\\qquad Y = \\overline{\\overline{Q_1^n} Q_3^n}$$\n3. **完整 8 态状态转换表（按 $Q_1 Q_2 Q_3$）**：\n\n| 现态 $Q_1^n Q_2^n Q_3^n$ | 次态 $Q_1^{n+1} Q_2^{n+1} Q_3^{n+1}$ | 输出 $Y = \\overline{\\overline{Q_1^n} Q_3^n}$ | 归属 |\n| :-: | :-: | :-: | :---: |\n| **000** | **100** | 1 | 主循环 |\n| 001 | 000 | 0 | 无效态 $\\to$ 主循环 |\n| 010 | 100 | 1 | 无效态 $\\to$ 主循环 |\n| **011** | **000** | **0** | 主循环（负脉冲输出） |\n| **100** | **110** | 1 | 主循环 |\n| 101 | 010 | 1 | 无效态 $\\to 010 \\to 100$ |\n| **110** | **111** | 1 | 主循环 |\n| **111** | **011** | 1 | 主循环 |\n\n4. **状态转换图与自启动判定**（3 个无效态 `001`、`010`、`101` 经 1~2 拍全部进入主循环，故**能自启动**）：\n\n```mermaid\nstateDiagram-v2\n    direction LR\n    state \"000 / Y=1\" as S000\n    state \"100 / Y=1\" as S100\n    state \"110 / Y=1\" as S110\n    state \"111 / Y=1\" as S111\n    state \"011 / Y=0\" as S011\n    state \"001 / Y=0\" as S001\n    state \"101 / Y=1\" as S101\n    state \"010 / Y=1\" as S010\n    S000 --> S100\n    S100 --> S110\n    S110 --> S111\n    S111 --> S011\n    S011 --> S000\n    S001 --> S000\n    S101 --> S010\n    S010 --> S100\n```"
    },
    {
      "id": "hw-ch6-32",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 6.6",
      "number": "作业 6.6",
      "type": "教材作业",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "28"
      ],
      "stem": "分析图 P6.6 时序电路，画出电路的状态转换图，检查电路能否自启动，并说明电路实现的功能（$A$ 为输入逻辑变量）。\n\n![图HW6-6-可控JK同步](./img/图HW6-6-可控JK同步.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　该电路为**同步可逆（加/减）2 位二进制（四进制）计数器**：$A = 0$ 时作加法计数（`00 → 01 → 10 → 11 → 00`，在 `00` 态输出 $Y = 1$）；$A = 1$ 时作减法计数（`00 → 11 → 10 → 01 → 00`，在 `11` 态输出 $Y = 1$）；全部 4 个状态均在主循环中，无无效态，**能够自启动**。\n\n**思路与步骤**\n1. **时钟与驱动方程**：两片下降沿 JK 触发器同步触发（Mealy 型电路）：\n   $$J_1 = K_1 = 1,\\qquad J_2 = K_2 = A \\oplus Q_1^n$$\n2. **状态方程与输出方程**（代入 $Q^{n+1} = J\\overline{Q^n} + \\overline{K}Q^n$）：\n   $$Q_1^{n+1} = \\overline{Q_1^n}$$\n   $$Q_2^{n+1} = (A \\oplus Q_1^n)\\overline{Q_2^n} + \\overline{(A \\oplus Q_1^n)} Q_2^n = A \\oplus Q_1^n \\oplus Q_2^n$$\n   $$Y = \\overline{\\overline{A Q_1^n Q_2^n} \\cdot \\overline{\\overline{A}\\overline{Q_1^n}\\overline{Q_2^n}}} = A Q_1^n Q_2^n + \\overline{A}\\overline{Q_1^n}\\overline{Q_2^n}$$\n3. **完整状态转换表（按高位在前 $Q_2 Q_1$）**：\n\n| 现态 $Q_2^n Q_1^n$ | $A=0$ 时次态 $Q_2^{n+1} Q_1^{n+1}$ | $A=0$ 时输出 $Y$ | $A=1$ 时次态 $Q_2^{n+1} Q_1^{n+1}$ | $A=1$ 时输出 $Y$ |\n| :-: | :-: | :-: | :-: | :-: |\n| **00** | 01 | **1** | 11 | 0 |\n| **01** | 10 | 0 | 00 | 0 |\n| **10** | 11 | 0 | 01 | 0 |\n| **11** | 00 | 0 | 10 | **1** |\n\n4. **状态转换图（箭线上标注 `A / Y`）**：\n\n```mermaid\nstateDiagram-v2\n    00 --> 01 : 0 / 1\n    01 --> 10 : 0 / 0\n    10 --> 11 : 0 / 0\n    11 --> 00 : 0 / 0\n    00 --> 11 : 1 / 0\n    11 --> 10 : 1 / 1\n    10 --> 01 : 1 / 0\n    01 --> 00 : 1 / 0\n```"
    },
    {
      "id": "hw-ch6-33",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 6.12",
      "number": "作业 6.12",
      "type": "教材作业",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "30"
      ],
      "stem": "分析图 P6.12 计数器电路，画出状态转换图，并说明这是多少进制计数器。\n\n![图HW6-12-74LS161清零](./img/图HW6-12-74LS161清零.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　这是一个**十进制（8421 BCD 码）加法计数器**（有效状态 `0000` $\\sim$ `1001`，`1010` 为瞬间清零过渡态，能够自启动；输出 $Y = Q_3$ 在 `1001 → 0000` 跳变时产生下降沿进位）。\n\n**思路与步骤**\n1. **写出控制端与反馈清零方程**：  \n   74LS161 接法为 $EP = ET = \\overline{LD} = 1$（允许正常模 16 递增计数），仅异步清零端接反馈：\n   $$\\overline{R_D} = \\overline{Q_3 Q_1},\\qquad Y = Q_3$$\n2. **追踪主循环与瞬间清零态**：  \n   从 `0000` 逐拍递增至 `1001`（9）期间均有 $Q_3 Q_1 \\ne 11 \\implies \\overline{R_D} = 1$，正常计数；第 10 个 `CLK` 上升沿到来瞬间进入 **`1010`（10）**，立即使 $Q_3 Q_1 = 11 \\implies \\overline{R_D} = 0$，**瞬间异步清零返回 `0000`**（过渡态 `1010` 极短暂，不计入有效状态）。\n3. **检验全部无效态（`1011` $\\sim$ `1111`）**：\n   - `1011`、`1110`、`1111` 均满足 $Q_3 Q_1 = 11$，立即异步清零回到 `0000`；\n   - `1100 → 1101 → (1110 瞬间清零) → 0000`，全部回归有效循环，故**能自启动**。\n4. **状态转换图**：\n\n```mermaid\nflowchart LR\n    S0[\"0000\"] --> S1[\"0001\"] --> S2[\"0010\"] --> S3[\"0011\"] --> S4[\"0100\"] --> S5[\"0101\"] --> S6[\"0110\"] --> S7[\"0111\"] --> S8[\"1000\"] --> S9[\"1001\"]\n    S9 -. \"1010 瞬间清零\" .-> S0\n    S12[\"1100\"] --> S13[\"1101\"] -. \"1110 瞬间清零\" .-> S0\n    S11[\"1011 / 1111\"] -. \"立即清零\" .-> S0\n```"
    },
    {
      "id": "hw-ch6-34",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 6.19",
      "number": "作业 6.19",
      "type": "教材作业",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "31"
      ],
      "stem": "图 P6.19 由两片同步十进制计数器 74160 组成，试分析这是多少进制计数器，两片之间是几进制。\n\n![图HW6-19-双74160级联](./img/图HW6-19-双74160级联.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　该电路是**三十进制计数器**（有效状态 `70` $\\sim$ `99`，能自启动），**两片之间为十进制**。\n\n**思路与步骤**\n1. **分析低位片 74160(1) 与片间进制**：  \n   $EP_1 = ET_1 = \\overline{LD_1} = \\overline{R_{D1}} = 1$，低位片作自然十进制计数（`0` $\\sim$ `9`）。当且仅当低位片计至 `9`（`1001`）时，$C_1 = Q_3^{(1)} Q_0^{(1)} = 1$，使高位片计数使能 $EP_2 = ET_2 = 1$；下一个 `CLK` 上升沿低位片归 `0`、高位片加 $1$。故**两片之间为十进制**（逢 10 进 1）。\n2. **分析高位片 74160(2) 的同步置数时刻（核心考点）**：  \n   高位片预置数据端接 $D_3 D_2 D_1 D_0 = 0111$（十进制 **7**），反馈 $\\overline{LD_2} = \\overline{C_2}$，总进位输出 $Y = \\overline{C_2}$。  \n   由 74160 进位方程：\n   $$C_2 = Q_3^{(2)} Q_0^{(2)} \\cdot ET_2 = Q_3^{(2)} Q_0^{(2)} \\cdot C_1$$\n   可知高位片处于 `90` $\\sim$ `98` 期间 $C_1 = 0 \\implies C_2 = 0$，**只有当总状态达到 `99`（高位 `9` 且低位 `9`）时**，才有 $C_2 = 1 \\implies \\overline{LD_2} = 0$。  \n   下一个 `CLK` 上升沿到来时：低位片自然由 `9` 归 `0`，高位片同步置入 `7`，总状态实现 **`99 → 70`** 跳变。\n3. **计算总模值与自启动检验**：  \n   有效循环为 `70 → 71 → ... → 99 → 70`，总模值 $M = 99 - 70 + 1 = 30$（等价于高位 `7, 8, 9` 共 3 态 $\\times$ 低位 10 态 $= 30$）。若初始状态落在 `00` $\\sim$ `69`，会顺计至 `99` 后进入主循环，能自启动。"
    },
    {
      "id": "hw-ch6-35",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 6.24",
      "number": "作业 6.24",
      "type": "教材作业",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "30",
        "21"
      ],
      "stem": "图 P6.24 是用优先编码器 74LS147 和同步十进制计数器 74160 组成的可控分频器。已知 $f_{\\text{CLK}} = 10\\text{ kHz}$，试求当控制信号 $A, B, C, D, E, F, G, H, I$ 分别为低电平时，$Y$ 端输出脉冲的频率各为多少？\n\n![图HW6-24-可控分频器](./img/图HW6-24-可控分频器.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　当 $A \\sim I$ 分别单独为低电平时，$Y$ 端输出脉冲频率依次为 **$1.11\\text{ kHz}$、$1.25\\text{ kHz}$、$1.43\\text{ kHz}$、$1.67\\text{ kHz}$、$2\\text{ kHz}$、$2.5\\text{ kHz}$、$3.33\\text{ kHz}$、$5\\text{ kHz}$、$0$**（注意 $I$ 为低电平时输出恒为直流高电平，频率为 $0$）。\n\n**思路与步骤**\n1. **求 74160 的预置初态 $k$**：  \n   74LS147 为 10 线–4 线优先编码器（低有效输入 $I_1' \\sim I_9'$ 分别接 $A' \\sim I'$，输出 8421 BCD 反码）；其输出经 4 个反相器恢复为原码 8421 BCD 码送入 74160 的预置端 $D_3 D_2 D_1 D_0$。当 $A \\sim I$ 分别单独为低电平时，预置初态 $k$ 依次为 $1, 2, 3, 4, 5, 6, 7, 8, 9$。\n2. **求分频比与边界态分析**：  \n   74160 采用 $\\overline{LD} = \\overline{C}$ 同步置数法，计到 `1001`（9）时 $C = 1 \\implies \\overline{LD} = 0$，下一个 `CLK` 上升沿同步置入 $k$，状态循环为 $k \\to k+1 \\to \\dots \\to 9 \\to k$：\n   - 当 $k \\in \\{1, 2, \\dots, 8\\}$ 时：有效状态数 $M = 9 - k + 1 = 10 - k$，输出频率 $f_y = \\dfrac{f_{\\text{CLK}}}{10 - k}$。\n   - **当 $I$ 为低电平（$k = 9$）时**：74160 恒处于 `1001`（9），每拍原地重装 `1001`，进位输出 $Y = C \\equiv 1$ 为恒定高电平（无脉冲跳变），故 **$f_y = 0$**！\n3. **逐项核对结果表**：\n\n| 接低电平输入端 | $A$ | $B$ | $C$ | $D$ | $E$ | $F$ | $G$ | $H$ | $I$ |\n| :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |\n| 预置初态 $k$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |\n| 分频比 $f_y / f_{\\text{CLK}}$ | $1/9$ | $1/8$ | $1/7$ | $1/6$ | $1/5$ | $1/4$ | $1/3$ | $1/2$ | **0** |\n| 输出频率 $f_y\\ (\\text{kHz})$ | **1.11** | **1.25** | **1.43** | **1.67** | **2** | **2.5** | **3.33** | **5** | **0** |"
    },
    {
      "id": "hw-ch6-36",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 6.27",
      "number": "作业 6.27",
      "type": "教材作业",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "32"
      ],
      "stem": "图 P6.27 是一个移位寄存器型计数器，试画出电路的状态转换图，说明这是几进制计数器，以及能否自启动。\n\n![图HW6-27-移位寄存器计数器](./img/图HW6-27-移位寄存器计数器.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　这是一个**十五进制计数器**（最长线性反馈移位寄存器，$M = 2^4 - 1 = 15$）；因无效态 `0000` 陷入孤立自循环，**不能自启动**。\n\n**思路与步骤**\n1. **写出驱动方程与状态方程**（4 个上升沿 D 触发器同步右移，首级异或反馈）：\n   $$Q_0^{n+1} = D_0 = Q_2^n \\oplus Q_3^n,\\qquad Q_1^{n+1} = Q_0^n,\\qquad Q_2^{n+1} = Q_1^n,\\qquad Q_3^{n+1} = Q_2^n$$\n2. **逐拍推算全部 16 个状态（按 $Q_0 Q_1 Q_2 Q_3$，每拍右移 1 位、最左补 $Q_2^n \\oplus Q_3^n$）**：\n   - **主循环（15 个有效状态）**：\n     $$1111 \\to 0111 \\to 0011 \\to 0001 \\to 1000 \\to 0100 \\to 0010 \\to 1001 \\to 1100 \\to 0110 \\to 1011 \\to 0101 \\to 1010 \\to 1101 \\to 1110 \\to 1111$$\n   - **无效态检验**：当 $Q_0 Q_1 Q_2 Q_3 = 0000$ 时，$Q_0^{n+1} = 0 \\oplus 0 = 0$，次态仍为 `0000`，形成孤立死循环，无法自启动。\n3. **状态转换图**：\n\n```mermaid\nflowchart LR\n    A1[\"1111\"] --> A2[\"0111\"] --> A3[\"0011\"] --> A4[\"0001\"] --> A5[\"1000\"] --> A6[\"0100\"] --> A7[\"0010\"] --> A8[\"1001\"]\n    A8 --> A9[\"1100\"] --> A10[\"0110\"] --> A11[\"1011\"] --> A12[\"0101\"] --> A13[\"1010\"] --> A14[\"1101\"] --> A15[\"1110\"] --> A1\n    Z[\"0000（孤立死循环）\"] --> Z\n```"
    },
    {
      "id": "hw-ch6-37",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 6.29",
      "number": "作业 6.29",
      "type": "教材作业",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "32",
        "19"
      ],
      "stem": "设计一个序列信号发生器电路，使其在时钟脉冲 $CLK$ 的作用下周期性地输出 `0010110111` 序列信号。",
      "options": [],
      "correct": null,
      "solution": "**答案**　采用 1 片自然十进制同步计数器 `74160` + 1 片 8 选 1 数据选择器 `74LS251`（或 `74LS151`）加 1 个反相器：$EP = ET = \\overline{LD} = \\overline{R_D} = 1$，$A_2 A_1 A_0 = Q_2 Q_1 Q_0$，$\\overline{S} = 0$，$D_0 = D_1 = Q_3$，$D_2 = D_4 = D_5 = D_7 = \\overline{Q_3}$（因态 10~15 不出现，接 `1` 亦正确且省去反相器），$D_3 = D_6 = 0$，由 $Y$ 端输出 `0010110111`（连线见下图）。\n\n**思路与步骤**\n1. **确定计数器模值与降维思路**：  \n   目标序列 `0010110111` 长度 $M = 10$，恰好用 1 片自然模 10 同步计数器 `74160`（无需外接清零/置数门）产生 `0000` $\\sim$ `1001` 共 10 个状态；配合 8 选 1 数据选择器 `74LS251`（或 `74LS151`），将低 3 位 $Q_2 Q_1 Q_0$ 接地址端 $A_2 A_1 A_0$，把最高位 $Q_3$ 降维写入数据端 $D_0 \\sim D_7$。\n2. **列真值表并求 8 个数据输入端**：\n\n| $CLK$ 顺序 | $Q_3$ | $Q_2$ | $Q_1$ | $Q_0$ | 输出 $Z$ | 对应 MUX 通道 | 通道取值推导（对比 $Q_3=0$ 与 $Q_3=1$） |\n| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |\n| 0 | 0 | 0 | 0 | 0 | **0** | $D_0$ | 态 0 为 0，态 8 为 1 $\\implies D_0 = Q_3$ |\n| 1 | 0 | 0 | 0 | 1 | **0** | $D_1$ | 态 1 为 0，态 9 为 1 $\\implies D_1 = Q_3$ |\n| 2 | 0 | 0 | 1 | 0 | **1** | $D_2$ | 态 2 为 1，态 10 不出现（$\\times$）$\\implies D_2 = \\overline{Q_3}$（或接 `1`） |\n| 3 | 0 | 0 | 1 | 1 | **0** | $D_3$ | 态 3 为 0，态 11 不出现（$\\times$）$\\implies D_3 = 0$ |\n| 4 | 0 | 1 | 0 | 0 | **1** | $D_4$ | 态 4 为 1，态 12 不出现（$\\times$）$\\implies D_4 = \\overline{Q_3}$（或接 `1`） |\n| 5 | 0 | 1 | 0 | 1 | **1** | $D_5$ | 态 5 为 1，态 13 不出现（$\\times$）$\\implies D_5 = \\overline{Q_3}$（或接 `1`） |\n| 6 | 0 | 1 | 1 | 0 | **0** | $D_6$ | 态 6 为 0，态 14 不出现（$\\times$）$\\implies D_6 = 0$ |\n| 7 | 0 | 1 | 1 | 1 | **1** | $D_7$ | 态 7 为 1，态 15 不出现（$\\times$）$\\implies D_7 = \\overline{Q_3}$（或接 `1`） |\n| 8 | 1 | 0 | 0 | 0 | **1** | $D_0$ | 已合并至 $D_0 = Q_3$ |\n| 9 | 1 | 0 | 0 | 1 | **1** | $D_1$ | 已合并至 $D_1 = Q_3$ |\n\n3. **画出逻辑连线图（核对官方图 A6.29）**：\n\n![图HW6-29-序列发生器](./img/图HW6-29-序列发生器.png)"
    },
    {
      "id": "hw-ch6-38",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 6.32",
      "number": "作业 6.32",
      "type": "教材作业",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "33"
      ],
      "stem": "用 JK 触发器和门电路设计一个 4 位同步格雷码计数器，状态转换顺序按 4 位典型格雷码 16 态循环（`0000 → 0001 → 0011 → 0010 → 0110 → 0111 → 0101 → 0100 → 1100 → 1101 → 1111 → 1110 → 1010 → 1011 → 1001 → 1000 → 0000`），并要求在终态 `1000` 时输出进位信号 $C = 1$（其余状态 $C = 0$）。",
      "options": [],
      "correct": null,
      "solution": "**答案**　驱动方程与输出方程如下（全部 16 态均在有效主循环中，天然自启动；电路图见下方）：\n$$\n\\begin{cases}\nJ_0 = \\overline{Q_3 \\oplus Q_2 \\oplus Q_1}, & K_0 = Q_3 \\oplus Q_2 \\oplus Q_1 \\\\\nJ_1 = Q_0 \\overline{(Q_3 \\oplus Q_2)}, & K_1 = Q_0 (Q_3 \\oplus Q_2) \\\\\nJ_2 = \\overline{Q_3} Q_1 \\overline{Q_0}, & K_2 = Q_3 Q_1 \\overline{Q_0} \\\\\nJ_3 = Q_2 \\overline{Q_1} \\overline{Q_0}, & K_3 = \\overline{Q_2} \\overline{Q_1} \\overline{Q_0} \\\\\nC = Q_3 \\overline{Q_2} \\overline{Q_1} \\overline{Q_0}\n\\end{cases}\n$$\n\n**思路与步骤**\n1. **列完整 16 态状态转换与 JK 激励表**（依据 JK 激励规则：$0\\to 0: 0\\times$，$0\\to 1: 1\\times$，$1\\to 0: \\times 1$，$1\\to 1: \\times 0$）：\n\n| 序号 | 现态 $Q_3 Q_2 Q_1 Q_0$ | 次态 $Q_3^* Q_2^* Q_1^* Q_0^*$ | $C$ | $J_3 K_3$ | $J_2 K_2$ | $J_1 K_1$ | $J_0 K_0$ |\n| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |\n| 0 | 0000 | 0001 | 0 | $0\\times$ | $0\\times$ | $0\\times$ | $1\\times$ |\n| 1 | 0001 | 0011 | 0 | $0\\times$ | $0\\times$ | $1\\times$ | $\\times 0$ |\n| 2 | 0011 | 0010 | 0 | $0\\times$ | $0\\times$ | $\\times 0$ | $\\times 1$ |\n| 3 | 0010 | 0110 | 0 | $0\\times$ | $1\\times$ | $\\times 0$ | $0\\times$ |\n| 4 | 0110 | 0111 | 0 | $0\\times$ | $\\times 0$ | $\\times 0$ | $1\\times$ |\n| 5 | 0111 | 0101 | 0 | $0\\times$ | $\\times 0$ | $\\times 1$ | $\\times 0$ |\n| 6 | 0101 | 0100 | 0 | $0\\times$ | $\\times 0$ | $0\\times$ | $\\times 1$ |\n| 7 | 0100 | 1100 | 0 | $1\\times$ | $\\times 0$ | $0\\times$ | $0\\times$ |\n| 8 | 1100 | 1101 | 0 | $\\times 0$ | $\\times 0$ | $0\\times$ | $1\\times$ |\n| 9 | 1101 | 1111 | 0 | $\\times 0$ | $\\times 0$ | $1\\times$ | $\\times 0$ |\n| 10 | 1111 | 1110 | 0 | $\\times 0$ | $\\times 0$ | $\\times 0$ | $\\times 1$ |\n| 11 | 1110 | 1010 | 0 | $\\times 0$ | $\\times 1$ | $\\times 0$ | $0\\times$ |\n| 12 | 1010 | 1011 | 0 | $\\times 0$ | $0\\times$ | $\\times 0$ | $1\\times$ |\n| 13 | 1011 | 1001 | 0 | $\\times 0$ | $0\\times$ | $\\times 1$ | $\\times 0$ |\n| 14 | 1001 | 1000 | 0 | $\\times 0$ | $0\\times$ | $0\\times$ | $\\times 1$ |\n| 15 | 1000 | 0000 | **1** | $\\times 1$ | $0\\times$ | $0\\times$ | $0\\times$ |\n\n2. **利用卡诺图与格雷码奇偶规律化简驱动方程**：\n   - **最低位 $Q_0$**：$Q_3 \\oplus Q_2 \\oplus Q_1 = 0$（偶校验）时 $0 \\to 1$ 或保持 $1$；$Q_3 \\oplus Q_2 \\oplus Q_1 = 1$（奇校验）时 $1 \\to 0$ 或保持 $0$ $\\implies J_0 = \\overline{Q_3 \\oplus Q_2 \\oplus Q_1},\\; K_0 = Q_3 \\oplus Q_2 \\oplus Q_1$。\n   - **次低位 $Q_1$**：仅在 $Q_0 = 1$ 时翻转；$Q_3 \\oplus Q_2 = 0$ 时置 $1$（`0001`、`1101`），$Q_3 \\oplus Q_2 = 1$ 时清 $0$（`0111`、`1011`）$\\implies J_1 = Q_0 \\overline{(Q_3 \\oplus Q_2)},\\; K_1 = Q_0 (Q_3 \\oplus Q_2)$。\n   - **第 2 位 $Q_2$**：仅在 `0010` 由 $0 \\to 1$，仅在 `1110` 由 $1 \\to 0$（借无关项 $\\times$ 消去 $Q_2$）$\\implies J_2 = \\overline{Q_3} Q_1 \\overline{Q_0},\\; K_2 = Q_3 Q_1 \\overline{Q_0}$。\n   - **最高位 $Q_3$**：仅在 `0100` 由 $0 \\to 1$，仅在 `1000` 由 $1 \\to 0$（消去 $Q_3$）$\\implies J_3 = Q_2 \\overline{Q_1} \\overline{Q_0},\\; K_3 = \\overline{Q_2} \\overline{Q_1} \\overline{Q_0}$。\n   - **进位输出 $C$**：仅在终态 `1000` 输出 $1$ $\\implies C = Q_3 \\overline{Q_2} \\overline{Q_1} \\overline{Q_0}$。\n3. **逻辑电路图（核对官方图 A6.32，复用两级异或门 $Q_3 \\oplus Q_2$ 与 $Q_3 \\oplus Q_2 \\oplus Q_1$）**：\n\n![图HW6-32-格雷码计数器](./img/图HW6-32-格雷码计数器.png)"
    },
    {
      "id": "hw-ch7-39",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 7.2",
      "number": "作业 7.2",
      "type": "教材作业",
      "chapter": "ch7",
      "points": 10,
      "kps": [
        "34"
      ],
      "stem": "在图 7.2.5(a) 所示的用 CMOS 反相器组成的施密特触发电路中，若 $R_1 = 50\\text{ k}\\Omega$，$R_2 = 100\\text{ k}\\Omega$，$V_{DD} = 5\\text{ V}$，$V_{TH} = \\dfrac{1}{2}V_{DD}$，试求电路的输入转换电平 $V_{T+}$、$V_{T-}$ 以及回差电压 $\\Delta V_T$。\n\n![图HW7-2-CMOS施密特](./img/图HW7-2-CMOS施密特.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　$V_{T+} = 3.75\\text{ V}$，$V_{T-} = 1.25\\text{ V}$，$\\Delta V_T = 2.5\\text{ V}$。\n\n**思路与步骤**　先核对正反馈起振/滞回条件 $R_1 < R_2$（$50\\text{ k}\\Omega < 100\\text{ k}\\Omega$ 成立），再根据反相器 $G_1$ 输入节点 $v_A$ 处的电阻分压等于转换阈值 $V_{TH}$ 求解：\n\n1. **求反相器阈值电压**：\n   $$V_{TH} = \\frac{1}{2}V_{DD} = \\frac{1}{2} \\times 5 = 2.5\\text{ V}$$\n2. **求正向阈值电压 $V_{T+}$**（正向翻转前同相输出 $v_O = 0\\text{ V}$，由 $v_A = \\dfrac{R_2}{R_1+R_2}v_I = V_{TH}$ 得）：\n   $$V_{T+} = \\left(1 + \\frac{R_1}{R_2}\\right)V_{TH} = \\left(1 + \\frac{50}{100}\\right) \\times 2.5 = 3.75\\text{ V}$$\n3. **求负向阈值电压 $V_{T-}$**（负向翻转前 $v_O = V_{DD} = 5\\text{ V}$，由叠加原理 $v_A = \\dfrac{R_2}{R_1+R_2}v_I + \\dfrac{R_1}{R_1+R_2}V_{DD} = V_{TH}$ 化简得）：\n   $$V_{T-} = \\left(1 - \\frac{R_1}{R_2}\\right)V_{TH} = \\left(1 - \\frac{50}{100}\\right) \\times 2.5 = 1.25\\text{ V}$$\n4. **求回差电压 $\\Delta V_T$**：\n   $$\\Delta V_T = V_{T+} - V_{T-} = 3.75 - 1.25 = 2.5\\text{ V}$$"
    },
    {
      "id": "hw-ch7-40",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 7.3",
      "number": "作业 7.3",
      "type": "教材作业",
      "chapter": "ch7",
      "points": 10,
      "kps": [
        "34"
      ],
      "stem": "在图 P7.3(a) 所示的施密特触发电路中，已知 $R_1 = 10\\text{ k}\\Omega$，$R_2 = 30\\text{ k}\\Omega$。$G_1$ 和 $G_2$ 为 CMOS 反相器，$V_{DD} = 15\\text{ V}$。  \n(1) 试计算电路的正向阈值电压 $V_{T+}$、负向阈值电压 $V_{T-}$ 和回差电压 $\\Delta V_T$。  \n(2) 若将图 P7.3(b) 给出的电压信号加到图 P7.3(a) 电路的输入端，试画出输出电压 $v_O$ 的波形。\n\n![图HW7-3-施密特锯齿波](./img/图HW7-3-施密特锯齿波.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　(1) $V_{T+} = 10\\text{ V}$，$V_{T-} = 5\\text{ V}$，$\\Delta V_T = 5\\text{ V}$；(2) 第 1 峰未达 $10\\text{ V}$ 被滤除，输出 $v_O$ 仅在第 2、3、4 峰产生 3 个幅值为 $15\\text{ V}$ 的同相正矩形脉冲（上升沿对齐各峰跳升沿，下降沿对齐各峰斜降穿过 $5\\text{ V}$ 的时刻）。\n\n**思路与步骤**　两级 CMOS 反相器构成**同相输出**施密特触发器（输入高于 $V_{T+}$ 翻高、低于 $V_{T-}$ 翻低），默认 $V_{TH} = \\dfrac{1}{2}V_{DD} = 7.5\\text{ V}$：\n\n1. **计算阈值与回差**：\n   $$V_{T+} = \\left(1 + \\frac{R_1}{R_2}\\right)V_{TH} = \\left(1 + \\frac{10}{30}\\right) \\times 7.5 = 10\\text{ V}$$\n   $$V_{T-} = \\left(1 - \\frac{R_1}{R_2}\\right)V_{TH} = \\left(1 - \\frac{10}{30}\\right) \\times 7.5 = 5\\text{ V}$$\n   $$\\Delta V_T = V_{T+} - V_{T-} = 10 - 5 = 5\\text{ V}$$\n2. **逐峰追踪输出波形 $v_O(t)$**（初始 $v_I \\approx 1\\text{ V} < 5\\text{ V}$，初态 $v_O = 0\\text{ V}$）：\n   - **第 1 峰**：峰值约 $8\\text{ V} < V_{T+} = 10\\text{ V}$，未能触发翻转，$v_O$ 始终保持 $0\\text{ V}$（实现幅度鉴别滤噪）；\n   - **第 2 峰**：垂直跳升至约 $16\\text{ V} > 10\\text{ V}$，$v_O$ 立即跳变为 $15\\text{ V}$；斜降穿过 $10\\text{ V}$ 时保持高电平，直至穿过 $V_{T-} = 5\\text{ V}$ 瞬间落回 $0\\text{ V}$；\n   - **第 3 峰**：跳升至约 $11.5\\text{ V} > 10\\text{ V}$，$v_O$ 跳变为 $15\\text{ V}$；斜降过 $5\\text{ V}$ 时落回 $0\\text{ V}$；\n   - **第 4 峰**：跳升至约 $13.5\\text{ V} > 10\\text{ V}$，$v_O$ 跳变为 $15\\text{ V}$；斜降过 $5\\text{ V}$ 时落回 $0\\text{ V}$。\n\n```text\nv_I(V)\n  15 ┤       /\\\n  10 ┤......|..\\......./\\....../\\....  <-- VT+ = 10V (上升触发线)\n   5 ┤../\\..|...\\.....|..\\....|..\\...  <-- VT- = 5V  (下降复归线)\n   0 ┼──┴───┴────┴────┴───┴───┴───┴──> t\n            ↑    ↓    ↑   ↓   ↑   ↓\nv_O(V)\n  15 ┤      ┌────┐    ┌───┐   ┌───┐\n   0 ┼──────┘    └────┘   └───┘   └──> t\n       (第1峰滤除) (峰2)  (峰3)  (峰4)\n```"
    },
    {
      "id": "hw-ch7-41",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 7.8",
      "number": "作业 7.8",
      "type": "教材作业",
      "chapter": "ch7",
      "points": 10,
      "kps": [
        "35"
      ],
      "stem": "在图 7.3.5 所示的积分型单稳态电路中，若 $G_1$ 和 $G_2$ 为 74LS 系列门电路，它们的 $V_{OH} = 3.4\\text{ V}$，$V_{OL} \\approx 0$，$V_{TH} = 1.1\\text{ V}$，$R = 1\\text{ k}\\Omega$，$C = 0.01\\ \\mu\\text{F}$，试求在触发信号作用下输出负脉冲的宽度。设触发脉冲的宽度大于输出脉冲的宽度。\n\n![图HW7-8-积分单稳态](./img/图HW7-8-积分单稳态.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　输出负脉冲宽度 $t_W \\approx 11.3\\ \\mu\\text{s}$。\n\n**思路与步骤**　稳态 $v_I = 0$ 时，$G_1$ 输出 $V_{OH} = 3.4\\text{ V}$ 将电容 $C$ 充满，$G_2$ 输出高电平。正触发脉冲到来后，$G_2$ 两输入同高使 $v_O$ 跳变为低电平，同时 $G_1$ 输出跳变为 $V_{OL} \\approx 0\\text{ V}$，电容 $C$ 经 $R$ 向 $V_{OL}$ 指数放电；当节点电压 $v_A$ 降至 $V_{TH} = 1.1\\text{ V}$ 时，$G_2$ 输出翻回高电平，暂稳态结束。\n\n1. **确定一阶 $RC$ 放电三要素**（忽略 $G_1$ 低电平输出内阻 $R_O$）：\n   - 初值 $v_A(0_+) = V_{OH} = 3.4\\text{ V}$，终值 $v_A(\\infty) = V_{OL} \\approx 0\\text{ V}$，翻转点 $v_A(t_W) = V_{TH} = 1.1\\text{ V}$；\n   - 时间常数 $\\tau = RC = 1 \\times 10^3 \\times 0.01 \\times 10^{-6} = 10\\ \\mu\\text{s}$。\n2. **代入暂态时间通式**：\n   $$t_W = RC\\ln\\frac{V_{OH} - V_{OL}}{V_{TH} - V_{OL}} = 10\\ \\mu\\text{s} \\times \\ln\\frac{3.4}{1.1} \\approx 10 \\times 1.1285 \\approx 11.3\\ \\mu\\text{s}$$"
    },
    {
      "id": "hw-ch7-42",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 7.19",
      "number": "作业 7.19",
      "type": "教材作业",
      "chapter": "ch7",
      "points": 10,
      "kps": [
        "34"
      ],
      "stem": "在图 7.5.2 所示用 555 定时器接成的施密特触发电路中，试求：  \n(1) 当 $V_{CC} = 12\\text{ V}$，而且没有外接控制电压时，$V_{T+}$、$V_{T-}$ 及 $\\Delta V_T$ 值。  \n(2) 当 $V_{CC} = 9\\text{ V}$、外接控制电压 $V_{CO} = 5\\text{ V}$ 时，$V_{T+}$、$V_{T-}$、$\\Delta V_T$ 各为多少。\n\n![图HW7-19-555施密特](./img/图HW7-19-555施密特.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　(1) $V_{T+} = 8\\text{ V}$，$V_{T-} = 4\\text{ V}$，$\\Delta V_T = 4\\text{ V}$；(2) $V_{T+} = 5\\text{ V}$，$V_{T-} = 2.5\\text{ V}$，$\\Delta V_T = 2.5\\text{ V}$。\n\n**思路与步骤**　555 内部由 3 只等值 $5\\text{ k}\\Omega$ 分压电阻构成双比较器基准：脚 5 悬空或经滤波电容接地时，默认基准为 $\\dfrac{2}{3}V_{CC}$ 与 $\\dfrac{1}{3}V_{CC}$；脚 5 外接电压源 $V_{CO}$ 时，脚 5 下方为两只串联的 $5\\text{ k}\\Omega$ 电阻到地，故上下基准直接被钳定为 $V_{CO}$ 和 $\\dfrac{1}{2}V_{CO}$，与 $V_{CC}$ 无关。\n\n1. **情况 (1)**：$V_{CC} = 12\\text{ V}$，无外接控制电压：\n   $$V_{T+} = \\frac{2}{3}V_{CC} = \\frac{2}{3} \\times 12 = 8\\text{ V}, \\qquad V_{T-} = \\frac{1}{3}V_{CC} = \\frac{1}{3} \\times 12 = 4\\text{ V}$$\n   $$\\Delta V_T = V_{T+} - V_{T-} = 8 - 4 = 4\\text{ V}$$\n2. **情况 (2)**：$V_{CC} = 9\\text{ V}$，脚 5 外接 $V_{CO} = 5\\text{ V}$：\n   $$V_{T+} = V_{CO} = 5\\text{ V}, \\qquad V_{T-} = \\frac{1}{2}V_{CO} = 2.5\\text{ V}$$\n   $$\\Delta V_T = V_{T+} - V_{T-} = 5 - 2.5 = 2.5\\text{ V}$$"
    },
    {
      "id": "hw-ch7-43",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 7.21",
      "number": "作业 7.21",
      "type": "教材作业",
      "chapter": "ch7",
      "points": 10,
      "kps": [
        "35"
      ],
      "stem": "试用 555 定时器设计一个单稳态电路，要求输出脉冲宽度在 $1\\sim 10\\text{ s}$ 的范围内可手动调节。给定 555 定时器的电源为 $15\\text{ V}$。触发信号来自 TTL 电路，高低电平分别为 $3.4\\text{ V}$ 和 $0.1\\text{ V}$。",
      "options": [],
      "correct": null,
      "solution": "**答案**　定时参数取 $C = 10\\ \\mu\\text{F}$、限流固定电阻 $R_1 = 91\\text{ k}\\Omega$ 串联电位器 $R_W = 1\\text{ M}\\Omega$（$t_W \\approx 1.0\\sim 12.0\\text{ s}$，完整覆盖 $1\\sim 10\\text{ s}$）；脚 2 前级必须加装**电平抬升 + $RC$ 微分耦合**（或 $6.5\\text{ V}$ 分压偏置 + $RC$ 耦合）接口，以解决 TTL 高电平 $3.4\\text{ V} < \\dfrac{1}{3}V_{CC} = 5\\text{ V}$ 导致的常触发故障。\n\n**思路与步骤**　本题包含“定时网络参数设计”与“TTL-to-15V 触发接口匹配”两大考点：\n\n1. **定时 $RC$ 参数设计**（脚 4、8 接 $+15\\text{ V}$，脚 1 接地，脚 5 经 $0.01\\ \\mu\\text{F}$ 电容接地，脚 6、7 短接接 $RC$ 节点，$t_W = RC\\ln 3 \\approx 1.1(R_1 + R_W)C$）：\n   - 选取漏电小、体积适中的定时电容 **$C = 10\\ \\mu\\text{F}$**；\n   - 最小脉宽 $t_{W\\min} = 1\\text{ s}$：$R_1 = \\dfrac{1}{1.1 \\times 10 \\times 10^{-6}} \\approx 90.9\\text{ k}\\Omega$，取标称值 **$R_1 = 91\\text{ k}\\Omega$**（兼作限流保护，防止电位器旋至零阻值时烧毁放电管）；\n   - 最大脉宽 $t_{W\\max} = 10\\text{ s}$：$R_1 + R_W = \\dfrac{10}{1.1 \\times 10 \\times 10^{-6}} \\approx 909\\text{ k}\\Omega \\implies R_W \\ge 818\\text{ k}\\Omega$，取标称电位器 **$R_W = 1\\text{ M}\\Omega$**（调节范围约 $1.0\\sim 12.0\\text{ s}$）。\n2. **TTL 触发信号电平匹配接口**（核心防坑）：\n   - 当 $V_{CC} = 15\\text{ V}$ 且脚 5 接滤波电容时，脚 2 触发阈值为 $\\dfrac{1}{3}V_{CC} = 5\\text{ V}$。若把 TTL 信号直接送入脚 2，其静态高电平 $3.4\\text{ V} < 5\\text{ V}$ 会使脚 2 永久处于有效低触发区，电路无法回到稳态。\n   - **方案 A（推荐：NPN 三极管/高压 OC 门 7406 电平抬升 + $RC$ 微分耦合）**：TTL 信号经基极电阻 $R_B = 4.7\\text{ k}\\Omega$ 驱动 NPN 开关管，集电极经 $R_C = 4.7\\text{ k}\\Omega$ 上拉至 $+15\\text{ V}$，将电平变换为 $15\\text{ V}/0\\text{ V}$；再经 $C_1 = 0.01\\ \\mu\\text{F}$ 串联电容与 $R_2 = 10\\text{ k}\\Omega$ 上拉电阻构成微分电路送入脚 2。静态时脚 2 为 $15\\text{ V} > 5\\text{ V}$，触发沿产生窄负尖脉冲跌至 $\\approx 0\\text{ V} < 5\\text{ V}$ 可靠触发，同时防止宽触发信号拖长输出脉宽。\n   - **方案 B（分压偏置 + $RC$ 耦合）**：用分压电阻将脚 2 静态偏置在略高于 $5\\text{ V}$ 处（如 $R_a = 13\\text{ k}\\Omega$ 接 $+15\\text{ V}$、$R_b = 10\\text{ k}\\Omega$ 接地，得 $V_{Q2} \\approx 6.52\\text{ V} > 5\\text{ V}$），TTL 经电容 $C_1$ 耦合至脚 2；TTL 下降沿跳幅为 $-3.3\\text{ V}$，使脚 2 瞬时跌至 $6.52 - 3.3 = 3.22\\text{ V} < 5\\text{ V}$ 实现可靠触发（切忌直接上拉 $+15\\text{ V}$ 后电容耦合，否则 $15 - 3.3 = 11.7\\text{ V} > 5\\text{ V}$ 无法触发）。\n\n```mermaid\nflowchart LR\n    TTL[\"TTL触发输入 (0.1V/3.4V)\"] --> TR[\"NPN三极管或7406 电平抬升 (0V/15V)\"]\n    TR --> DIFF[\"RC微分耦合 (C1=0.01uF, R2=10k上拉+15V)\"]\n    DIFF --> PIN2[\"555 脚2 (TRIG')\"]\n    VCC[\"+15V\"] --> R1[\"R1=91k + RW=1M电位器\"]\n    R1 --> PIN67[\"555 脚6与7短接\"]\n    PIN67 --> C[\"C=10uF 接地\"]\n    PIN2 -.-> OUT[\"555 脚3 输出 tW=1~10s\"]\n```"
    },
    {
      "id": "hw-ch7-44",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 7.25",
      "number": "作业 7.25",
      "type": "教材作业",
      "chapter": "ch7",
      "points": 10,
      "kps": [
        "36",
        "35"
      ],
      "stem": "图 P7.25 是用两个 555 定时器接成的延迟报警器。当开关 S 断开后，经过一定的延迟时间后扬声器开始发出声音。如果在延迟时间内 S 重新闭合，扬声器不会发出声音。在图中给定的参数下，试求延迟时间的具体数值和扬声器发出声音的频率。图中的 $G_1$ 是 CMOS 反相器，输出的高、低电平分别为 $V_{OH} \\approx 12\\text{ V}$，$V_{OL} \\approx 0\\text{ V}$。\n\n![图HW7-25-双555延时报警](./img/图HW7-25-双555延时报警.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　延迟时间 $t_D = 11\\text{ s}$，扬声器发出声音的频率 $f \\approx 9.66\\text{ kHz}$（按 $\\ln 2 \\approx 0.69$ 计算；若取 $0.7$ 则约 $9.52\\text{ kHz}$，取精确 $\\ln 2$ 则约 $9.62\\text{ kHz}$）。\n\n**思路与步骤**　将电路拆成左右两级 555 分别分析：左侧为 **$RC$ 上电延时 + 施密特翻转级**，经反相器 $G_1$ 控制右侧 555 的**脚 4（$\\overline{R_D}$）最高优先级复位端**；右侧为标准 **555 多谐振荡器**。\n\n1. **两级联动工作原理**：\n   - S 闭合时，左侧电容 $C$ 被短路放电至 $v_C = 0 < 4\\text{ V}$，左侧 555 脚 3 输出高电平 $\\implies G_1$ 输出 $V_{OL} \\approx 0\\text{ V} \\implies$ 右侧脚 4 为低电平强制复位，振荡器停振、扬声器静音；\n   - S 断开瞬间（$t = 0$），$V_{CC} = 12\\text{ V}$ 经 $R = 1\\text{ M}\\Omega$ 对 $C = 10\\ \\mu\\text{F}$ 充电；当 $v_C$ 充至 $\\dfrac{2}{3}V_{CC} = 8\\text{ V}$ 时，左侧脚 3 翻为低电平 $\\implies G_1$ 输出 $V_{OH} \\approx 12\\text{ V} \\implies$ 右侧复位解除、多谐振荡器起振驱动扬声器发声；\n   - 若延迟期内 S 重新闭合，电容 $C$ 立即放电归零，左侧保持高电平输出，扬声器不发声。\n2. **计算延迟时间 $t_D$**（电容从 $0$ 充至 $\\dfrac{2}{3}V_{CC}$，$R = 1\\text{ M}\\Omega$，$C = 10\\ \\mu\\text{F}$）：\n   $$t_D = RC\\ln\\frac{V_{CC} - 0}{V_{CC} - \\frac{2}{3}V_{CC}} = RC\\ln 3 \\approx 1.1 \\times 10^6 \\times 10 \\times 10^{-6} = 11\\text{ s}$$\n3. **计算扬声器发声频率 $f$**（右侧多谐：$R_1 = 5\\text{ k}\\Omega$，$R_2 = 5\\text{ k}\\Omega$，$C_2 = 0.01\\ \\mu\\text{F}$）：\n   - 按教材官方取 $\\ln 2 \\approx 0.69$：\n     $$T = 0.69(R_1 + 2R_2)C_2 = 0.69 \\times (5 + 2 \\times 5) \\times 10^3 \\times 0.01 \\times 10^{-6} = 0.1035\\text{ ms}$$\n     $$f = \\frac{1}{T} = \\frac{1}{0.1035 \\times 10^{-3}} \\approx 9.66\\text{ kHz}$$"
    },
    {
      "id": "hw-ch8-45",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 8.2",
      "number": "作业 8.2",
      "type": "教材作业",
      "chapter": "ch8",
      "points": 10,
      "kps": [
        "38"
      ],
      "stem": "在图 8.2.3 给出的倒 T 形电阻网络 D/A 转换器中，已知 $V_{REF} = -8\\text{ V}$，试计算当 $d_3, d_2, d_1, d_0$ 每一位输入代码分别为 $1$（其余位为 $0$）时在输出端所产生的模拟电压值。\n\n![图HW8-2-倒T电阻DAC](./img/图HW8-2-倒T电阻DAC.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　$d_3 = 1$ 时 $v_O = 4\\text{ V}$；$d_2 = 1$ 时 $v_O = 2\\text{ V}$；$d_1 = 1$ 时 $v_O = 1\\text{ V}$；$d_0 = 1$ 时 $v_O = 0.5\\text{ V}$。\n\n**思路与步骤**　图 8.2.3 为 4 位倒 T 形 $R\\text{-}2R$ 电阻网络 DAC，运放反馈电阻 $R_f = R$，直接套用倒 T 形输出电压公式（注意分母是 $2^n = 2^4$ 而非 $2^{n-1}$，且反相求和带负号）：\n\n1. **写出输出电压通式**：\n   $$v_O = -\\frac{R_f}{R} \\cdot \\frac{V_{REF}}{2^4}\\left(d_3 2^3 + d_2 2^2 + d_1 2^1 + d_0 2^0\\right) = -\\frac{-8}{16}\\left(8d_3 + 4d_2 + 2d_1 + d_0\\right) = 0.5\\left(8d_3 + 4d_2 + 2d_1 + d_0\\right)\\text{ V}$$\n2. **分别令各位单独为 $1$**：\n   - $d_3 = 1$（输入 `1000`）：$v_O = 0.5 \\times 8 = 4\\text{ V}$；\n   - $d_2 = 1$（输入 `0100`）：$v_O = 0.5 \\times 4 = 2\\text{ V}$；\n   - $d_1 = 1$（输入 `0010`）：$v_O = 0.5 \\times 2 = 1\\text{ V}$；\n   - $d_0 = 1$（输入 `0001`）：$v_O = 0.5 \\times 1 = 0.5\\text{ V}$（即最小分辨步长 $1\\text{ LSB}$）。"
    },
    {
      "id": "hw-ch8-46",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 8.5",
      "number": "作业 8.5",
      "type": "教材作业",
      "chapter": "ch8",
      "points": 10,
      "kps": [
        "38"
      ],
      "stem": "图 P8.5 所示电路是用 AD7520 和同步十六进制计数器 74LS161 组成的波形发生器电路。已知 AD7520 的 $V_{REF} = -10\\text{ V}$，试画出输出电压 $v_O$ 的波形，并标出波形图上各点电压的幅度。AD7520 的电路结构见图 8.2.5，74LS161 的功能表与表 6.3.4 相同。\n\n![图HW8-5-AD7520阶梯波电路](./img/图HW8-5-AD7520阶梯波电路.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　输出 $v_O$ 为周期 $16T_{CP}$ 的 16 级单调递增阶梯波，每级步长 $\\Delta v_O = 0.625\\text{ V}$，电平依次为 $0,\\ 0.625,\\ 1.25,\\ \\dots,\\ 9.375\\text{ V}$（范围 $0\\sim 9.375\\text{ V}$），在第 16 个时钟上升沿跳回 $0\\text{ V}$ 周而复始。\n\n**思路与步骤**　先确定 74LS161 的计数规律，再看它接入 10 位 DAC（AD7520）的高 4 位 $d_9\\sim d_6$（低 6 位接地），代入倒 T 形 DAC 公式求步长与满幅：\n\n1. **分析 74LS161 计数状态**：控制端 $\\text{EP} = \\text{ET} = \\overline{\\text{LD}} = \\overline{R_D} = 1$，计数器工作在同步模 16 循环加法计数状态，在时钟上升沿推动下 $N = (Q_3Q_2Q_1Q_0)_2$ 依次取 $0, 1, 2, \\dots, 15$ 循环。\n2. **写出 AD7520 输出电压表达式**：AD7520 为 10 位倒 T 形集成 DAC，片内反馈电阻 $R_f = R$；由于 $d_9\\sim d_6 = Q_3\\sim Q_0$ 且 $d_5\\sim d_0 = 0$，输入数字量为 $2^6 N$，因此：\n   $$v_O = -\\frac{V_{REF}}{2^{10}} \\cdot 2^6 N = -\\frac{-10}{1024} \\times 64 N = \\frac{10}{16} N = 0.625 N\\text{ V}$$\n3. **标定阶梯波各点幅值**：\n   - 步长 $\\Delta v_O = 0.625\\text{ V}$；\n   - 最小值（$N = 0$）：$v_{O\\min} = 0\\text{ V}$；\n   - 最大值（$N = 15$）：$v_{O\\max} = 15 \\times 0.625 = 9.375\\text{ V}$（比 $|V_{REF}| = 10\\text{ V}$ 少 1 级步长）；\n   - 标准输出波形如下（对应教材图 A8.5）：\n\n![图HW8-5答-阶梯波输出](./img/图HW8-5答-阶梯波输出.png)"
    },
    {
      "id": "hw-ch8-47",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 8.11",
      "number": "作业 8.11",
      "type": "教材作业",
      "chapter": "ch8",
      "points": 10,
      "kps": [
        "38"
      ],
      "stem": "图 P8.11 所示电路是用 D/A 转换器 AD7520 和运算放大器构成的增益可编程放大器，它的电压放大倍数 $A_v = \\dfrac{v_O}{v_I}$ 由输入的数字量 $D(d_9\\sim d_0)$ 来设定。试写出 $A_v$ 的计算公式，并说明 $A_v$ 的取值范围。\n\n![图HW8-11-AD7520增益编程](./img/图HW8-11-AD7520增益编程.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　$A_v = -\\dfrac{D_n}{2^{10}}$（其中 $D_n = \\sum_{i=0}^{9} d_i 2^i$），取值范围为 $0 \\sim -\\dfrac{2^{10}-1}{2^{10}}$（即 $-\\dfrac{1023}{1024} \\le A_v \\le 0$，约 $-0.9990 \\sim 0$）。\n\n**思路与步骤**　AD7520 是乘法型 10 位倒 T 形 DAC（内置 $R_f = R$），图中将模拟输入信号 $v_I$ 直接加在参考电压端 $V_{REF}$ 上，输出电压正比于 $v_I$ 与数字量 $D_n$ 的乘积：\n\n1. **写出输出电压 $v_O$**：将倒 T 形 DAC 公式中的 $V_{REF}$ 替换为 $v_I$：\n   $$v_O = -\\frac{v_I}{2^{10}}\\sum_{i=0}^{9} d_i 2^i = -\\frac{D_n}{2^{10}}\\,v_I$$\n2. **求电压放大倍数 $A_v$**：\n   $$A_v = \\frac{v_O}{v_I} = -\\frac{D_n}{2^{10}}$$\n3. **确定 $A_v$ 的取值范围**：10 位无符号二进制数 $D_n$ 的最小值为 $0$（全 `0`）、最大值为 $2^{10} - 1 = 1023$（全 `1`），代入得：\n   $$-\\frac{2^{10}-1}{2^{10}} \\le A_v \\le 0 \\quad \\left(\\text{即 } -\\frac{1023}{1024} \\le A_v \\le 0\\right)$$"
    },
    {
      "id": "hw-ch8-48",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 8.15",
      "number": "作业 8.15",
      "type": "教材作业",
      "chapter": "ch8",
      "points": 10,
      "kps": [
        "39"
      ],
      "stem": "若将图 8.6.1 并联比较型 A/D 转换器输出数字量增加至 8 位，并采用图 8.4.3(b) 所示的量化电平划分方法，试问最大的量化误差是多少？在保证 $V_{REF}$ 变化时引起的误差 $\\leqslant \\dfrac{1}{2}\\text{LSB}$ 的条件下，$V_{REF}$ 的相对稳定度 $\\left(\\dfrac{\\Delta V_{REF}}{V_{REF}}\\right)$ 应为多少？\n\n![图HW8-15-并联比较ADC](./img/图HW8-15-并联比较ADC.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　最大量化误差为 $\\pm\\dfrac{1}{511}V_{REF}$（即 $\\pm\\dfrac{1}{2}\\text{LSB}$）；参考电压 $V_{REF}$ 的相对稳定度需满足 $\\left|\\dfrac{\\Delta V_{REF}}{V_{REF}}\\right| \\le \\dfrac{1}{511} \\approx 0.2\\%$。\n\n**思路与步骤**　图 8.4.3(b) 为**四舍五入量化法**（底端分压电阻取 $R/2$，使各码字对应区间向两侧对称偏移半个量化单位），其量化单位为 $\\Delta = \\dfrac{V_{REF}}{2^n - \\frac{1}{2}} = \\dfrac{2V_{REF}}{2^{n+1} - 1}$，最大量化误差仅为 $\\pm\\dfrac{1}{2}\\Delta$：\n\n1. **计算 8 位量化单位 $\\Delta$ 与最大量化误差**：\n   $$\\Delta = \\frac{V_{REF}}{2^8 - \\frac{1}{2}} = \\frac{2V_{REF}}{2^9 - 1} = \\frac{2}{511}V_{REF}$$\n   $$\\varepsilon_{q\\max} = \\pm\\frac{1}{2}\\Delta = \\pm\\frac{1}{511}V_{REF} \\quad \\left(\\text{即 } \\pm\\frac{1}{2}\\text{LSB}\\right)$$\n2. **计算参考电压相对稳定度**：\n   - 参考电压漂移 $\\Delta V_{REF}$ 在满刻度输入附近引起的绝对转换误差最大，近似为 $|\\Delta V_{REF}|$；\n   - 按题意要求 $|\\Delta V_{REF}| \\le \\dfrac{1}{2}\\text{LSB} = \\dfrac{1}{511}V_{REF}$，两端同除 $V_{REF}$ 得：\n     $$\\left|\\frac{\\Delta V_{REF}}{V_{REF}}\\right| \\le \\frac{1}{511} \\approx 0.1957\\% \\approx 0.2\\%$$"
    },
    {
      "id": "hw-ch8-49",
      "paper": "homework",
      "sourceGroup": "homework",
      "source": "阎石第6版教材 · 作业 8.18",
      "number": "作业 8.18",
      "type": "教材作业",
      "chapter": "ch8",
      "points": 10,
      "kps": [
        "40"
      ],
      "stem": "在图 8.6.10 所示的双积分型 A/D 转换器中，若将计数器改为 $4\\frac{1}{2}$ 位十进制计数器（计数器共有 5 位，低 4 位为十进制，最高位为二进制，计数器的计数容量为 $19\\,999$），并要求 A/D 转换器的转换速率不低于每秒 25 次，试计算计数器的时钟信号频率应当取为多少？\n\n![图HW8-18-双积分ADC](./img/图HW8-18-双积分ADC.png)",
      "options": [],
      "correct": null,
      "solution": "**答案**　计数器的时钟信号频率应满足 $f_{CP} \\ge 1\\text{ MHz}$（最低频率为 $1\\text{ MHz}$）。\n\n**思路与步骤**　双积分型 ADC 的单次转换分为定时间正向积分 $T_1$ 与定斜率反向积分 $T_2$ 两个阶段，计算最低时钟频率时务必盯紧两处防错点：**溢出脉冲数 $N = \\text{最大计数值} + 1$**，以及**单次完整转换周期至少取 $2T_1$**。\n\n1. **确定正向定时间积分脉宽 $T_1$**：计数容量为 $19\\,999$ 的 $4\\frac{1}{2}$ 位计数器从 `00000` 计满并溢出归零翻转控制触发器，共需 $N = 19\\,999 + 1 = 20\\,000$ 个时钟脉冲：\n   $$T_1 = N \\cdot T_{CP} = 20\\,000\\,T_{CP}$$\n2. **确定单次最大转换时间 $T_{\\text{conv}}$**：满量程输入时反向积分时间 $T_{2\\max} = T_1$，故单次完整转换时间上限至少取：\n   $$T_{\\text{conv}} = T_1 + T_{2\\max} = 2T_1 = 40\\,000\\,T_{CP}$$\n3. **由转换速率反求最低时钟频率 $f_{CP\\min}$**：要求转换速率不低于 $25\\text{ 次/s}$，即 $T_{\\text{conv}} \\le \\dfrac{1}{25}\\text{ s} = 40\\text{ ms}$：\n   $$40\\,000\\,T_{CP} \\le \\frac{1}{25}\\text{ s} \\implies T_{CP} \\le 1 \\times 10^{-6}\\text{ s} = 1\\ \\mu\\text{s}$$\n   $$f_{CP} = \\frac{1}{T_{CP}} \\ge \\frac{1}{1 \\times 10^{-6}} = 1\\text{ MHz}$$\n   （实际工程中若计入清零与锁存显示等辅助时间，时钟频率需取略大于 $1\\text{ MHz}$。）"
    },
    {
      "id": "var-t1-01",
      "paper": "variants",
      "sourceGroup": "variants",
      "source": "数制编码与逻辑化简 · 变式 1",
      "number": "变式 1",
      "type": "专项变式",
      "chapter": "ch1",
      "points": 10,
      "kps": [
        "01",
        "02"
      ],
      "stem": "将 $(0.251)_{10}$ 转为二进制（保留小数点后 8 位），再计算 4 位补码加减 $-1101 - 1011$ 的结果与绝对值。",
      "options": [],
      "correct": null,
      "solution": "$(0.251)_{10} \\approx (0.01000000)_2$；$-1101-1011 = -24$ 需取 **6 位补码**防溢出，和为 $(1,01000)_\\text{补}$，结果 $-(11000)_2$，绝对值 $(11000)_2$。\n\n01　不同数制之间如何互转（含小数精度控制）？ · 02　如何用二进制补码做加减运算（防溢出与负数求绝对值）？"
    },
    {
      "id": "var-t1-02",
      "paper": "variants",
      "sourceGroup": "variants",
      "source": "数制编码与逻辑化简 · 变式 2",
      "number": "变式 2",
      "type": "专项变式",
      "chapter": "ch2",
      "points": 10,
      "kps": [
        "10"
      ],
      "stem": "已知 $F(A,B,C,D)=\\sum m(1,2,4,12,14)+\\sum d(5,6,7,8,9,10)$，写出其最简或与式（POS）。",
      "options": [],
      "correct": null,
      "solution": "卡诺图圈 `0`（借用无关项）得 $\\overline{F}=\\overline{B}\\overline{C}\\overline{D}+BD+CD$（或用 $AD$ 替 $BD$），反演得 7 文字最简或与式：$F=(B+C+D)(\\overline{B}+\\overline{D})(\\overline{C}+\\overline{D})$ 或 $(B+C+D)(\\overline{A}+\\overline{D})(\\overline{C}+\\overline{D})$。\n\n10　如何用卡诺图圈0法求最简或与式（含无关项）？"
    },
    {
      "id": "var-t2-03",
      "paper": "variants",
      "sourceGroup": "variants",
      "source": "门电路判错与电平分析 · 变式 1",
      "number": "变式 1",
      "type": "专项变式",
      "chapter": "ch3",
      "points": 10,
      "kps": [
        "12"
      ],
      "stem": "TTL 与非门一个输入端经 $10\\text{ k}\\Omega$ 电阻接地、CMOS 与非门一个输入端经 $10\\text{ k}\\Omega$ 电阻接地，分别等效为什么逻辑电平？",
      "options": [],
      "correct": null,
      "solution": "TTL 门输入电流大，$10\\text{ k}\\Omega > R_{\\text{on}}(2\\text{ k}\\Omega)$ 等效**高电平 `1`**；CMOS 门输入电流几乎为 0，经任意电阻接地均等效**低电平 `0`**。\n\n12　TTL和CMOS门的多余输入端、悬空与接地电阻怎么判电平？"
    },
    {
      "id": "var-t2-04",
      "paper": "variants",
      "sourceGroup": "variants",
      "source": "门电路判错与电平分析 · 变式 2",
      "number": "变式 2",
      "type": "专项变式",
      "chapter": "ch3",
      "points": 10,
      "kps": [
        "13",
        "14"
      ],
      "stem": "两个普通推拉输出 TTL 与非门的输出端能否直接并联实现线与？若换成 OC 门需要什么外接条件？",
      "options": [],
      "correct": null,
      "solution": "普通推拉门**严禁**直接并联（高低输出短接烧毁）；OC/OD 门可以并联线与，但必须在公共输出端外接**上拉电阻至 $V_{CC}$**。\n\n13　OC与OD门线与如何写逻辑式并计算上拉电阻？ · 14　三态门总线与门电路输出并联怎么判对错？"
    },
    {
      "id": "var-t3-05",
      "paper": "variants",
      "sourceGroup": "variants",
      "source": "组合逻辑设计与 MSI 芯片 · 变式 1",
      "number": "变式 1",
      "type": "专项变式",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "18"
      ],
      "stem": "用 1 片 74LS138 和最少门电路实现一位全加器的和 $S$ 与进位 $C_o$，使能端怎么接？",
      "options": [],
      "correct": null,
      "solution": "使能端必接 $S_1=1,\\ \\overline{S_2}=\\overline{S_3}=0$（漏画扣分）；$S=\\overline{\\overline{Y_1}\\overline{Y_2}\\overline{Y_4}\\overline{Y_7}}$，$C_o=\\overline{\\overline{Y_3}\\overline{Y_5}\\overline{Y_6}\\overline{Y_7}}$，各接 1 个 4 输入与非门。\n\n18　如何用74LS138与74LS154译码器实现多输出函数与全加器？"
    },
    {
      "id": "var-t3-06",
      "paper": "variants",
      "sourceGroup": "variants",
      "source": "组合逻辑设计与 MSI 芯片 · 变式 2",
      "number": "变式 2",
      "type": "专项变式",
      "chapter": "ch4",
      "points": 10,
      "kps": [
        "22"
      ],
      "stem": "已知 $Y = A'CD + AB'D + BC' + CD'$（二级与非门实现），当 $A$ 单独变化时在何种条件下出现什么类型的竞争冒险？",
      "options": [],
      "correct": null,
      "solution": "令 $B=0, C=1, D=1$ 时 $Y = A' + A$，出现**静态 1 冒险（阎石“0”型负毛刺）**，增加冗余项 $B'CD$ 可消除该处冒险。\n\n22　如何判别并消除组合逻辑电路中的竞争冒险？"
    },
    {
      "id": "var-t4-07",
      "paper": "variants",
      "sourceGroup": "variants",
      "source": "触发器转换与半导体存储器 · 变式 1",
      "number": "变式 1",
      "type": "专项变式",
      "chapter": "ch5",
      "points": 10,
      "kps": [
        "24"
      ],
      "stem": "用 D 触发器外加一个 2 输入门构成 T 触发器：反馈线从 $Q$ 引出选什么门？从 $\\overline{Q}$ 引出又选什么门？",
      "options": [],
      "correct": null,
      "solution": "由 $D = T\\oplus Q = T\\odot \\overline{Q}$：反馈接 **$Q$** 选**异或门**；反馈接 **$\\overline{Q}$** 选**同或门**（切勿被原真题错解误导！）。\n\n24　触发器之间如何相互转换（D转T接Q还是接Q非）？"
    },
    {
      "id": "var-t4-08",
      "paper": "variants",
      "sourceGroup": "variants",
      "source": "触发器转换与半导体存储器 · 变式 2",
      "number": "变式 2",
      "type": "专项变式",
      "chapter": "ch5",
      "points": 10,
      "kps": [
        "26"
      ],
      "stem": "用 3 片 RAM2114（$1\\text{K}\\times 4$）配合 74LS138（$A_{13}A_{12}A_{11}$ 接 $CBA$，使能端 $S_1=A_{14},\\ \\overline{S_2}=A_{15},\\ \\overline{S_3}=0$）字扩展，若片选接 $\\overline{Y_2},\\overline{Y_4},\\overline{Y_6}$，写出总容量与三片十六进制地址范围。",
      "options": [],
      "correct": null,
      "solution": "总容量 $3\\text{K}\\times 4$；高位 $A_{15}A_{14}=01$，片选 $2/4/6$ 对应 $A_{13}A_{12}A_{11}=010/100/110$，每片低 10 位 `000H~3FFH`，三片地址分别为 `2800H~2BFFH`、`3000H~33FFH`、`3800H~3BFFH`。\n\n26　RAM字位扩展与74LS138片选十六进制地址范围怎么算和画？"
    },
    {
      "id": "var-t5-09",
      "paper": "variants",
      "sourceGroup": "variants",
      "source": "时序电路分析与波形状态图 · 变式 1",
      "number": "变式 1",
      "type": "专项变式",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "29"
      ],
      "stem": "异步时序电路分析时，若低位触发器次态从 `1` 变 `0`，驱动的下一级是**上升沿**触发的 JK 触发器，下一级怎么变？",
      "options": [],
      "correct": null,
      "solution": "低位输出发生**下降沿**而非上升沿，下一级未收到有效时钟沿，**必须保持现态不变**（绝不能直接代入 $J,K$ 方程翻转！）。\n\n29　异步与混合时序电路如何判时钟沿、画波形与判自启动？"
    },
    {
      "id": "var-t5-10",
      "paper": "variants",
      "sourceGroup": "variants",
      "source": "时序电路分析与波形状态图 · 变式 2",
      "number": "变式 2",
      "type": "专项变式",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "28",
        "29"
      ],
      "stem": "如何判断一个 3 触发器计数器是否能自启动？只检查有效循环里的 5 个状态够吗？",
      "options": [],
      "correct": null,
      "solution": "不够！必须列满全部 $2^3 = 8$ 个状态，逐一求出剩余 3 个无效态的次态；仅当**全部无效态经有限拍都能进入有效循环**时才可自启动（出现孤立死循环或副循环即不能自启动）。\n\n28　同步时序逻辑电路如何按五步法分析并判自启动？ · 29　异步与混合时序电路如何判时钟沿、画波形与判自启动？"
    },
    {
      "id": "var-t6-11",
      "paper": "variants",
      "sourceGroup": "variants",
      "source": "集成计数器与序列发生器 · 变式 1",
      "number": "变式 1",
      "type": "专项变式",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "30"
      ],
      "stem": "用 1 片 74LS161 构成从 `0000` 开始的 9 进制计数器，**异步清零法**和**同步置数法**的反馈与非门分别检测哪个状态？",
      "options": [],
      "correct": null,
      "solution": "有效态为 `0000~1000`（0~8）：异步清零法检测**第一个无效态 `1001`（9）**，接 $\\overline{R}=\\overline{Q_3Q_0}$；同步置数法检测**最后一个有效态 `1000`（8）**，接 $\\overline{LD}=\\overline{Q_3}$（且 $D_3\\sim D_0=0000$）。\n\n30　如何用74LS160与74LS161异步清零和同步置数改任意进制？"
    },
    {
      "id": "var-t6-12",
      "paper": "variants",
      "sourceGroup": "variants",
      "source": "集成计数器与序列发生器 · 变式 2",
      "number": "变式 2",
      "type": "专项变式",
      "chapter": "ch6",
      "points": 10,
      "kps": [
        "32"
      ],
      "stem": "用 74LS160 + 74LS151 设计周期序列 `0110011` 发生器，74160 需接成几进制？74151 数据端 $D_0\\sim D_6$ 怎么接？",
      "options": [],
      "correct": null,
      "solution": "序列长 7 位 $\\implies$ 74160 用同步置数法接成从 `0000` 开始的**七进制**（检测 `0110` 接 $\\overline{LD}$ 置 `0000`）；$Q_2Q_1Q_0\\to A_2A_1A_0$，$\\overline{S}=0$，$D_0D_1D_2D_3D_4D_5D_6 = 0,1,1,0,0,1,1$，$Y$ 即为输出。\n\n32　移位寄存器与74160加74151序列信号发生器怎么设计？"
    },
    {
      "id": "var-t7-13",
      "paper": "variants",
      "sourceGroup": "variants",
      "source": "555 定时器与 DAC/ADC · 变式 1",
      "number": "变式 1",
      "type": "专项变式",
      "chapter": "ch7",
      "points": 10,
      "kps": [
        "34",
        "35",
        "36"
      ],
      "stem": "555 定时器接成单稳态与多谐振荡器时，定时公式系数分别是什么？若脚 5 外接 $V_{CO}=5\\text{ V}$（$V_{CC}=12\\text{ V}$），施密特阈值变为多少？",
      "options": [],
      "correct": null,
      "solution": "单稳态 $t_W = RC\\ln 3 \\approx 1.1RC$；多谐振荡器 $T = (R_1+2R_2)C\\ln 2 \\approx 0.7(R_1+2R_2)C$；脚 5 接 $5\\text{ V}$ 后基准改为 $V_{T+}=V_{CO}=5\\text{ V}$、$V_{T-}=\\frac{1}{2}V_{CO}=2.5\\text{ V}$。\n\n34　如何用门电路与555构成施密特触发器并算阈值和回差？ · 35　如何用门电路与555构成单稳态触发器并算脉宽画波形？ · 36　如何用555构成多谐振荡器（周期、占空比与脚4启停控制）？"
    },
    {
      "id": "var-t7-14",
      "paper": "variants",
      "sourceGroup": "variants",
      "source": "555 定时器与 DAC/ADC · 变式 2",
      "number": "变式 2",
      "type": "专项变式",
      "chapter": "ch8",
      "points": 10,
      "kps": [
        "38",
        "39"
      ],
      "stem": "8 位线性 ADC 满量程 $0\\sim 5\\text{ V}$ 对应 `00H~FFH`，输入 $2\\text{ V}$ 时输出多少？10 位倒 T 形 DAC（AD7533，$V_{\\text{REF}}=10.24\\text{ V}$）输入 `0111000010` 输出电压是多少？",
      "options": [],
      "correct": null,
      "solution": "线性 ADC：$255\\times\\frac{2}{5}=102=\\text{66H}$；AD7533：$(0111000010)_2=450$，$v_O=-\\frac{10.24}{1024}\\times 450=-4.5\\text{ V}$。\n\n38　权电阻与倒T形DAC（AD7520、AD7533）输出电压怎么算？ · 39　线性ADC换算（2V对应66H）与分辨率量化误差怎么算？"
    }
  ]
};
