'use strict';
window.DIGITAL_SIM_EXAMS = {
  "papers": [
    {
      "id": "sim-a",
      "name": "期末模拟测试题 A（综合基础与时序设计）",
      "subtitle": "100 分标准题型结构 · 含 555 多谐、Verilog cnt6 与 161+151",
      "kind": "mock",
      "minutes": 120,
      "source": "27 题（10 单选 20 分 + 10 填空 20 分 + 2 简答 10 分 + 3 分析 20 分 + 2 设计 30 分）"
    },
    {
      "id": "sim-b",
      "name": "期末模拟测试题 B（译码全加器 · 序列检测与单稳态）",
      "subtitle": "100 分标准题型结构 · 含 74LS138、Verilog sreg4 与 1101 检测",
      "kind": "mock",
      "minutes": 120,
      "source": "27 题（10 单选 20 分 + 10 填空 20 分 + 2 简答 10 分 + 3 分析 20 分 + 2 设计 30 分）"
    },
    {
      "id": "sim-c",
      "name": "期末模拟测试题 C（门电路特性 · 同步时序与 RAM 扩展）",
      "subtitle": "100 分全考点补漏卷 1 · 含噪声容限、一次翻转、模 35 级联与 RAM 2114",
      "kind": "mock",
      "minutes": 120,
      "source": "27 题（10 单选 20 分 + 10 填空 20 分 + 2 简答 10 分 + 3 分析 20 分 + 2 设计 30 分）"
    },
    {
      "id": "sim-d",
      "name": "期末模拟测试题 D（或与式 · 74151/161+138 与脉冲补漏）",
      "subtitle": "100 分全考点补漏卷 2 · 含可调占空比 555、161+138 混合波形与双积分",
      "kind": "mock",
      "minutes": 120,
      "source": "27 题（10 单选 20 分 + 10 填空 20 分 + 2 简答 10 分 + 3 分析 20 分 + 2 设计 30 分）"
    },
    {
      "id": "sim-e",
      "name": "期末模拟测试题 E（补码 · 74283/异步计数与 DAC 冲刺）",
      "subtitle": "100 分全考点补漏卷 3 · 含 74LS283 加减器、异步计数、可控模 6/10 与锁存器",
      "kind": "mock",
      "minutes": 120,
      "source": "27 题（10 单选 20 分 + 10 填空 20 分 + 2 简答 10 分 + 3 分析 20 分 + 2 设计 30 分）"
    }
  ],
  "questions": [
    {
      "id": "sim-a-01",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 单选 1",
      "number": "单选 1",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "01"
      ],
      "stem": "下列各数中最大的是（　）。",
      "options": [
        "$(101101)_2$",
        "$(52)_8$",
        "$(2\\text{D})_{16}$",
        "$(46)_{10}$"
      ],
      "correct": 3,
      "solution": "**答案**：**D**\n\n**解析**：全部转为十进制比较：$(101101)_2 = 32+8+4+1 = 45$，$(52)_8 = 5\\times 8 + 2 = 42$，$(2\\text{D})_{16} = 2\\times 16 + 13 = 45$，$(46)_{10} = 46$，最大选 **D**。"
    },
    {
      "id": "sim-a-02",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 单选 2",
      "number": "单选 2",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "08"
      ],
      "stem": "逻辑函数 $F = A + \\overline{A}B$ 化简后的结果是（　）。",
      "options": [
        "$A$",
        "$A + B$",
        "$\\overline{A} + B$",
        "$AB$"
      ],
      "correct": 1,
      "solution": "**答案**：**B**\n\n**解析**：由基本吸收律 $A + \\overline{A}B = A + B$，选 **B**。"
    },
    {
      "id": "sim-a-03",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 单选 3",
      "number": "单选 3",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "12"
      ],
      "stem": "TTL 与非门多余输入端在工程上最稳妥的处理方式是（　）。",
      "options": [
        "接地（低电平）",
        "与有用的输出端相连",
        "接高电平（或经限流电阻接正电源），或与有用输入端并联",
        "悬空，不做任何处理"
      ],
      "correct": 2,
      "solution": "**答案**：**C**\n\n**解析**：与非门多余端应接逻辑 `1` 或并接有用输入端；A 会锁死输出为 `1`，B 误接“输出端”会造成反馈或冲突，D 悬空虽等效 `1` 但抗干扰差，选 **C**。"
    },
    {
      "id": "sim-a-04",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 单选 4",
      "number": "单选 4",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "18"
      ],
      "stem": "3 线—8 线译码器 74LS138 正常译码时，使能端应满足（　）。",
      "options": [
        "`STA=1, !STB=!STC=0`",
        "`STA=0, !STB=!STC=1`",
        "`STA=1, !STB=!STC=1`",
        "`STA=0, !STB=!STC=0`"
      ],
      "correct": 0,
      "solution": "**答案**：**A**\n\n**解析**：74LS138 正常译码需 1 个高有效使能端接 `1`，2 个低有效使能端接 `0`，选 **A**。"
    },
    {
      "id": "sim-a-05",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 单选 5",
      "number": "单选 5",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "23"
      ],
      "stem": "JK 触发器的特性方程是（　）。",
      "options": [
        "$Q^* = D$",
        "$Q^* = T \\oplus Q$",
        "$Q^* = \\overline{Q}$",
        "$Q^* = J\\overline{Q} + \\overline{K}Q$"
      ],
      "correct": 3,
      "solution": "**答案**：**D**\n\n**解析**：JK 触发器特性方程为 $Q^* = J\\overline{Q} + \\overline{K}Q$（A 为 D 触发器，B 为 T 触发器，C 为 $T'$ 触发器）。"
    },
    {
      "id": "sim-a-06",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 单选 6",
      "number": "单选 6",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "30"
      ],
      "stem": "74LS161 处于同步计数状态时，$EP = ET = 1$，异步清零端 `!CR` 应接（　）。",
      "options": [
        "低电平 0",
        "高电平 1（无效）",
        "时钟脉冲",
        "进位输出"
      ],
      "correct": 1,
      "solution": "**答案**：**B**\n\n**解析**：`!CR` 为低电平有效异步清零端，正常计数时必须接高电平 `1` 使清零无效（同时 `!LD` 也接 `1`）。"
    },
    {
      "id": "sim-a-07",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 单选 7",
      "number": "单选 7",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "32"
      ],
      "stem": "要把串行输入的数据转换为并行输出，应优先选用（　）。",
      "options": [
        "计数器",
        "译码器",
        "移位寄存器",
        "数据选择器"
      ],
      "correct": 2,
      "solution": "**答案**：**C**\n\n**解析**：移位寄存器可直接实现串入并出（SIPO）与并入串出（PISO）数据格式转换。"
    },
    {
      "id": "sim-a-08",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 单选 8",
      "number": "单选 8",
      "type": "单选题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "35"
      ],
      "stem": "555 定时器构成单稳态触发器时，输出脉冲宽度约为（　）。",
      "options": [
        "$0.7RC$",
        "$1.1RC$",
        "$RC$",
        "$3RC$"
      ],
      "correct": 1,
      "solution": "**答案**：**B**\n\n**解析**：555 单稳态暂稳态脉宽 $t_W = RC\\ln 3 \\approx 1.1RC$。"
    },
    {
      "id": "sim-a-09",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 单选 9",
      "number": "单选 9",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "38"
      ],
      "stem": "8 位 D/A 转换器按 $u_O = V_{REF}\\,D / 2^8$ 单极性输出，$V_{REF} = 5\\text{ V}$，当 $D = 10000000$ 时，$u_O$ 约为（　）。",
      "options": [
        "$1.25\\text{ V}$",
        "$3.75\\text{ V}$",
        "$2.5\\text{ V}$",
        "$5\\text{ V}$"
      ],
      "correct": 2,
      "solution": "**答案**：**C**\n\n**解析**：$(10000000)_2 = 128$，故 $u_O = 5 \\times \\dfrac{128}{256} = 2.5\\text{ V}$。"
    },
    {
      "id": "sim-a-10",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 单选 10",
      "number": "单选 10",
      "type": "单选题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "Verilog 语句 `always @(posedge clk) q <= d;` 描述的电路是（　）。",
      "options": [
        "上升沿触发的 D 触发器",
        "下降沿触发的 JK 触发器",
        "组合逻辑门",
        "异步计数器"
      ],
      "correct": 0,
      "solution": "**答案**：**A**\n\n**解析**：`posedge clk` 表示时钟上升沿触发，非阻塞赋值 `q <= d` 实现边沿 D 触发器功能。"
    },
    {
      "id": "sim-a-11",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 填空 1",
      "number": "填空 1",
      "type": "填空题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "01"
      ],
      "stem": "$(110101.01)_2$ 换算为十进制是 ______，换算为十六进制是 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`53.25`；`35.4`（或 `35.4H`）\n\n**解析**：十进制 $32+16+4+1+0.25 = 53.25$；每 4 位二进制转 1 位十六进制：`0011 0101 . 0100` $\\to$ `35.4H`。"
    },
    {
      "id": "sim-a-12",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 填空 2",
      "number": "填空 2",
      "type": "填空题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "09"
      ],
      "stem": "函数 $F(A,B,C) = \\sum m(0,2,5,7)$ 的最简与或表达式为 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$\\overline{A}\\overline{C} + AC$（即 `A'C' + AC`）\n\n**解析**：合并 $m_0 + m_2 = \\overline{A}\\overline{C}$，$m_5 + m_7 = AC$。注意题干要求**与或表达式**，勿只写同或 $A\\odot C$。"
    },
    {
      "id": "sim-a-13",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 填空 3",
      "number": "填空 3",
      "type": "填空题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "23",
        "24"
      ],
      "stem": "JK 触发器接成 $J = K = 1$ 时，每个时钟作用后 $Q^* =$ ______，构成 ______ 触发器。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$\\overline{Q}$（`Q'`）；$T'$（或计数 / 翻转）\n\n**解析**：代入 $Q^* = J\\overline{Q} + \\overline{K}Q$ 得 $Q^* = \\overline{Q}$，每拍翻转一次，即 $T'$ 触发器。"
    },
    {
      "id": "sim-a-14",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 填空 4",
      "number": "填空 4",
      "type": "填空题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "30"
      ],
      "stem": "用 74LS161 异步清零法实现模 10 计数器时，在过渡状态 ______ 产生清零信号，其低有效清零逻辑为 `!CR` $=$ ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`1010`（十进制 10）；$\\overline{Q_3 Q_1}$（四变量全写 $\\overline{Q_3\\overline{Q_2}Q_1\\overline{Q_0}}$ 也可）\n\n**解析**：异步清零法检测第一个无效态 `1010`；在 `0000～1010` 中首次同时出现 $Q_3=1$ 与 $Q_1=1$ 即为 `1010`，一个两输入与非门即可。"
    },
    {
      "id": "sim-a-15",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 填空 5",
      "number": "填空 5",
      "type": "填空题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "39"
      ],
      "stem": "8 位 ADC 的参考电压为 $5\\text{ V}$，其 $1\\text{ LSB}$ 约为 ______ $\\text{mV}$；若要求分辨率达到 $1\\text{ mV}$，至少应选用 ______ 位 ADC。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`19.53`（若按 $2^8-1$ 约 `19.61`）；`13`\n\n**解析**：$1\\text{ LSB} = \\dfrac{5000\\text{ mV}}{2^8} = \\dfrac{5000}{256} \\approx 19.53\\text{ mV}$；要求 $\\dfrac{5000}{2^n} \\le 1 \\Rightarrow 2^n \\ge 5000$，因 $2^{12}=4096 < 5000 < 8192=2^{13}$，至少选 **13 位** ADC。"
    },
    {
      "id": "sim-a-16",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 填空 6",
      "number": "填空 6",
      "type": "填空题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "36"
      ],
      "stem": "555 构成的多谐振荡器，振荡周期 $T \\approx$ ______，占空比 $q =$ ______（用 $R_A, R_B, C$ 表示）。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$0.7(R_A + 2R_B)C$（精确 $(R_A + 2R_B)C\\ln 2$）；$\\dfrac{R_A + R_B}{R_A + 2R_B}$"
    },
    {
      "id": "sim-a-17",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 填空 7",
      "number": "填空 7",
      "type": "填空题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "34"
      ],
      "stem": "施密特触发器有两个阈值电压，分别称为 ______ 和 ______，二者之差称为回差电压。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`正向阈值电压 V_T+`（上限阈值）；`负向阈值电压 V_T-`（下限阈值）\n\n**解析**：回差电压 $\\Delta V_T = V_{T+} - V_{T-}$，决定电路抗干扰能力。"
    },
    {
      "id": "sim-a-18",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 填空 8",
      "number": "填空 8",
      "type": "填空题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "时序逻辑的 Verilog 过程块中应采用 ______ 赋值；计数器通常写作 `q <= q + 1;`。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`非阻塞`\n\n**解析**：时钟边沿触发的 `always` 块应使用非阻塞赋值 `<=`，保证同拍寄存器并行更新。"
    },
    {
      "id": "sim-a-19",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 填空 9",
      "number": "填空 9",
      "type": "填空题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "18"
      ],
      "stem": "用 74LS138 实现组合函数时，因其输出低有效，常配合 ______ 门；三个地址端为 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`与非`；`$A_2, A_1, A_0$`（部分教材记作 `$C, B, A$`）\n\n**解析**：$\\overline{Y_i} = \\overline{m_i}$，由摩根定律 $F = \\sum m_i = \\overline{\\prod \\overline{Y_i}}$，配合与非门即可。"
    },
    {
      "id": "sim-a-20",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 填空 10",
      "number": "填空 10",
      "type": "填空题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "32"
      ],
      "stem": "4 位双向移位寄存器 74LS194 除左移、右移外，还具有 ______ 和 ______ 功能。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`并行置数（并行送数）`；`保持`（另具备低有效异步清零功能）\n\n**解析**：工作模式由 $S_1 S_0$ 控制：`00` 保持、`01` 右移、`10` 左移、`11` 并行置数。"
    },
    {
      "id": "sim-a-21",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 简答 1",
      "number": "简答 1",
      "type": "简答题",
      "chapter": "ch6",
      "points": 5,
      "kps": [
        "28",
        "29"
      ],
      "stem": "**同步计数器与异步计数器在时钟连接、最高工作频率和输出译码竞争方面有何主要区别？**",
      "options": [],
      "correct": null,
      "solution": "**参考要点（分点给分）**：\n1. **时钟连接**：同步计数器所有触发器共用同一个外部时钟 $CP$ 同时翻转；异步计数器仅最低位接外部 $CP$，高位由低位输出逐级触发（纹波传递）。\n2. **最高工作频率**：同步计数器总延时仅由单级触发器与组合门决定，最高工作频率高；异步计数器各级触发器延时逐级累加，位数越多最高频率越低。\n3. **输出译码竞争**：同步计数器各位同步跳变，译码冒险小且易消除；异步计数器因逐级延时存在非同时跳变的短暂过渡态，输出译码极易产生竞争—冒险毛刺。"
    },
    {
      "id": "sim-a-22",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 简答 2",
      "number": "简答 2",
      "type": "简答题",
      "chapter": "ch6",
      "points": 5,
      "kps": [
        "30"
      ],
      "stem": "**用 74LS161 构成任意进制计数器时，异步清零法与同步置数法在检测状态、是否出现短暂过渡态方面有何不同？**",
      "options": [],
      "correct": null,
      "solution": "**参考要点（分点给分）**：\n1. **检测状态不同**：从 `0` 计起构成模 $M$ 计数器时，**异步清零法**检测第一个无效态 $S_M$（数值 $M$）；**同步置数法**检测最后一个有效态 $S_{M-1}$（数值 $M-1$），待下一个 $CP$ 上升沿同步置回初态。\n2. **短暂过渡态不同**：**异步清零法**进入 $S_M$ 后才立即清零，必然出现极短时间的**短暂过渡态 $S_M$**（易生毛刺，可靠性较差）；**同步置数法**在时钟同步控制下直接由 $S_{M-1}$ 跳回初态，**无短暂过渡态**，抗干扰与可靠性更高。"
    },
    {
      "id": "sim-a-23",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 分析 1",
      "number": "分析 1",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 6,
      "kps": [
        "16"
      ],
      "stem": "分析图 A-1 所示组合逻辑电路，写出输出 $Y$ 的逻辑表达式，列出真值表，并说明电路的逻辑功能。\n\n![图 A-1 三变量组合逻辑电路](./img/sim-a-1-majority.svg)",
      "options": [],
      "correct": null,
      "solution": "**给分参考**：表达式 2 分 + 真值表 2 分 + 逻辑功能 2 分。\n\n1. **逻辑表达式**：三个两输入与门分别输出 $AB$、$BC$、$AC$，经或门汇总得：\n   $$Y = AB + BC + AC$$\n2. **真值表**：\n\n| $A$ | $B$ | $C$ | $Y$ |\n| :-: | :-: | :-: | :-: |\n| 0 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 0 |\n| 0 | 1 | 0 | 0 |\n| 0 | 1 | 1 | 1 |\n| 1 | 0 | 0 | 0 |\n| 1 | 0 | 1 | 1 |\n| 1 | 1 | 0 | 1 |\n| 1 | 1 | 1 | 1 |\n\n3. **逻辑功能**：**三变量多数表决器**（当 $A, B, C$ 中至少有 2 个为 `1` 时输出 $Y = 1$，否则输出 `0`；逻辑上亦等价于 1 位全加器的进位输出电路）。"
    },
    {
      "id": "sim-a-24",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 分析 2",
      "number": "分析 2",
      "type": "综合大题",
      "chapter": "verilog",
      "points": 7,
      "kps": [
        "41"
      ],
      "stem": "阅读下面的 Verilog 模块，回答：（1）清零方式及有效电平；（2）计数器的模；（3）`co` 何时有效、宽度为多少个时钟周期；（4）若改为同步清零，敏感列表和判断应如何修改。\n\n```verilog\nmodule cnt6(clk, clr, q, co);\n  input clk, clr;\n  output reg [2:0] q;\n  output co;\n  assign co = (q == 3'd5);\n  always @(posedge clk or negedge clr)\n    if (!clr)    q <= 3'd0;\n    else if (co) q <= 3'd0;\n    else         q <= q + 3'd1;\nendmodule\n```",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **清零方式与有效电平**：**异步清零**（敏感列表包含 `negedge clr`），**低电平有效**（`if (!clr)`）。\n2. **计数器的模**：**模 6**（有效计数循环为 `0 → 1 → 2 → 3 → 4 → 5 → 0`，共 6 个状态）。\n3. **`co` 有效条件与脉宽**：当 `q == 3'd5`（即二进制 `101`，十进制 5）时 `co = 1` 有效；正常计数下状态 `5` 保持到下一 `clk` 上升沿归零，故有效宽度为 **1 个时钟周期**。\n4. **改为同步清零的修改**：\n   - 敏感列表去掉 `or negedge clr`，改为 `always @(posedge clk)`；\n   - 内部 `if (!clr) q <= 3'd0;` 判断语句**保持不变**（仍在 `always` 块最外层优先判断，仅在 `clk` 上升沿采样）。"
    },
    {
      "id": "sim-a-25",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 分析 3",
      "number": "分析 3",
      "type": "综合大题",
      "chapter": "ch7",
      "points": 7,
      "kps": [
        "36"
      ],
      "stem": "图 A-2 为 555 构成的多谐振荡器，已知 $R_A = 15\\text{ k}\\Omega$，$R_B = 10\\text{ k}\\Omega$，$C = 0.1\\,\\mu\\text{F}$。求：（1）充电时间 $t_{PH}$；（2）放电时间 $t_{PL}$；（3）周期 $T$ 与频率 $f$；（4）占空比 $q$。（闭卷免计算器，写出准确列式即可）\n\n![图 A-2 555 多谐振荡器](./img/sim-a-2-555-astable.svg)",
      "options": [],
      "correct": null,
      "solution": "**参考解答**（下附 $0.7$ 近似与 $\\ln 2\\approx 0.693$ 精确值对照）：\n1. **充电时间 $t_{PH}$**：\n   $$t_{PH} = (R_A + R_B)C\\ln 2 = (15 + 10)\\times 10^3 \\times 0.1\\times 10^{-6}\\ln 2 = 2.5\\ln 2\\text{ ms} \\approx 1.75\\text{ ms}\\;(\\text{精确 }1.73\\text{ ms})$$\n2. **放电时间 $t_{PL}$**：\n   $$t_{PL} = R_B C\\ln 2 = 10\\times 10^3 \\times 0.1\\times 10^{-6}\\ln 2 = 1.0\\ln 2\\text{ ms} \\approx 0.70\\text{ ms}\\;(\\text{精确 }0.693\\text{ ms})$$\n3. **周期 $T$ 与频率 $f$**：\n   $$T = t_{PH} + t_{PL} = (R_A + 2R_B)C\\ln 2 = 3.5\\ln 2\\text{ ms} \\approx 2.45\\text{ ms}\\;(\\text{精确 }2.426\\text{ ms})$$\n   $$f = \\frac{1}{T} \\approx \\frac{1}{2.45\\times 10^{-3}} \\approx 408.2\\text{ Hz}\\;(\\text{精确 }412.2\\text{ Hz})$$\n4. **占空比 $q$**：\n   $$q = \\frac{t_{PH}}{T} = \\frac{R_A + R_B}{R_A + 2R_B} = \\frac{25}{35} = \\frac{5}{7} \\approx 71.4\\%$$"
    },
    {
      "id": "sim-a-26",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 设计 1",
      "number": "设计 1",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 15,
      "kps": [
        "30",
        "32",
        "19"
      ],
      "stem": "试用 74LS161（4 位二进制同步计数器）和 8 选 1 数据选择器 74LS151 设计一个循环序列信号发生器，要求产生序列 $Y = 11010010$（按时钟顺序循环输出）。要求：\n（1）将 161 接成模 8 计数器，说明 `!CR`、`!LD`、`EP`、`ET` 的接法；\n（2）说明 161 输出与 151 地址端的连接；\n（3）列出 $D_0 \\sim D_7$ 的取值；\n（4）说明电路能否自启动。",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **74LS161 接成模 8 计数器（推荐同步置数法，无短暂过渡态）**：\n   - `!CR = 1`（接高电平），`EP = ET = 1`（接高电平），预置端 $D_3D_2D_1D_0 = 0000$（全接地）；\n   - 同步置数端接三输入与非门 $\\overline{LD} = \\overline{Q_2 Q_1 Q_0}$（计至 `0111` 即 7 时下一拍同步归 `0000`，形成模 8 循环）。\n   *（附：采用异步清零法 `!LD=1, EP=ET=1, !CR=!Q3`，或自由模 16 全接 `1` 只取低 3 位 $Q_2Q_1Q_0$ 也可实现模 8 循环。）*\n2. **74LS161 与 74LS151 连接**：\n   - $Q_2 \\to A_2$（高位）、$Q_1 \\to A_1$、$Q_0 \\to A_0$（低位）；\n   - 74LS151 使能端 $\\overline{S}$ 接地（低电平 `0`），输出 $Y$ 即为序列输出。\n3. **$D_0 \\sim D_7$ 取值**（按 `000～111` 对应 `11010010`）：\n   $$D_0=1,\\ D_1=1,\\ D_2=0,\\ D_3=1,\\ D_4=0,\\ D_5=0,\\ D_6=1,\\ D_7=0$$\n4. **自启动验证**：**能自启动**。有效态为 `0000～0111`；若上电误入无效态 `1000～1110`，因 $\\overline{LD}=1$ 继续正常加 1 必到达 `1111`，此时 $Q_2Q_1Q_0=111 \\Rightarrow \\overline{LD}=0$，下一时钟上升沿同步置入 `0000` 回到有效循环。"
    },
    {
      "id": "sim-a-27",
      "paper": "sim-a",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 A · 设计 2",
      "number": "设计 2",
      "type": "综合大题",
      "chapter": "lecture",
      "points": 15,
      "kps": [
        "30",
        "35"
      ],
      "stem": "某校园路口需设计一套“行人过街倒计时提醒装置”：行人按下请求按钮后，数码管从设定秒数（如 `15 s`）开始倒计时，倒计时期间给出通行/禁止指示，结束后恢复常态。请完成：\n（1）需求分析，列出至少 3 项功能与非功能需求；\n（2）提出计时精度、显示位数、响应时间等关键指标并说明依据；\n（3）画出系统结构框图（传感器/按键、时基、计数、译码显示、控制与执行等模块）；\n（4）给出主要器件选型思路与一种实现方案。",
      "options": [],
      "correct": null,
      "solution": "**参考解答（按 4 问采分点作答）**：\n1. **需求分析**：\n   - **功能需求**：① 常态红灯禁止、行人按下请求按钮启动过街流程；② 两位数码管按 1 Hz 从初值（如 15 s）递减显示至 00；③ 倒计时期间绿灯亮，末 3 秒绿灯闪烁伴随蜂鸣提示，归零后自动恢复红灯锁存（倒计时期间重复按键不误重设）。\n   - **非功能需求**：① 按键消抖与上电安全复位至红灯态；② 户外高亮度可视与防尘防水；③ 低成本、模块化、初值秒数可调。\n2. **关键指标及依据**：\n   - **计时精度**：误差 $\\le \\pm 0.5\\%$（15 s 内误差 $< 0.1\\text{ s}$），满足人体通行体感且 1 Hz 基准稳定；\n   - **显示位数**：2 位十进制数码管（`00～99 s`），覆盖校园路口 15～30 s 过街需求；\n   - **响应时间**：$\\le 50\\text{ ms}$（含 10～20 ms 消抖延时），兼顾滤除机械抖动与即时反馈；\n   - **警示余量**：末 3 s 声光闪烁提醒，保障路口安全撤离。\n3. **系统结构框图**：\n```text\n[行人按键] ─► [消抖整形] ──► ┌──────────────────────┐ ─► [红/绿 LED 指示灯]\n                             │   主控逻辑 / 状态机   │ ─► [末3秒蜂鸣器提示]\n[晶振时基] ─► [1Hz分频器] ─► │ (启停/锁存/归零复位)  │\n                             └──────────┬───────────┘\n                                        ▼\n  [初值设定(15s)] ─► [2位十进制减法计数器] ─► [七段译码与数码管显示]\n```\n4. **器件选型与实现方案（中规模 IC 方案）**：\n   - **时基**：32.768 kHz 晶振 + CD4060 分频输出精准 1 Hz（低成本可用 555 多谐）；\n   - **消抖与主控**：RS 触发器 / 555 单稳态消抖 + D 触发器锁存通行状态；\n   - **倒计时计数**：两片 **74LS192** 同步十进制可逆计数器级联做减计数，预置 `15`（`0001` 与 `0101`），归零借位信号复位主控回红灯态；\n   - **显示与提示**：两片 **74LS47 / 74LS48** 驱动数码管，组合门检测“十位=0 且个位$\\le 3$”驱动蜂鸣与绿灯闪烁（亦可用 FPGA + Verilog 单芯片实现）。"
    },
    {
      "id": "sim-b-01",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 单选 1",
      "number": "单选 1",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "03"
      ],
      "stem": "格雷码最主要的编码特点是（　）。",
      "options": [
        "相邻两个代码之间只有一位不同",
        "是各位权值固定的有权码",
        "每一位的权值均为 2 的整数幂",
        "只能表示十进制数"
      ],
      "correct": 0,
      "solution": "**答案**：**A**\n\n**解析**：格雷码又称循环码/单位距离码，相邻码字仅 1 位变化，可消除多位同时翻转引起的过渡竞争。"
    },
    {
      "id": "sim-b-02",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 单选 2",
      "number": "单选 2",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "06"
      ],
      "stem": "已知 $F = A(B + C)$，根据反演规则，$\\overline{F} =$（　）。",
      "options": [
        "$\\overline{A} + \\overline{B} + \\overline{C}$",
        "$A(\\overline{B} + \\overline{C})$",
        "$\\overline{A} + \\overline{B}\\overline{C}$",
        "$\\overline{A}BC$"
      ],
      "correct": 2,
      "solution": "**答案**：**C**\n\n**解析**：与变或、或变与、原变反并保持原运算优先级：$\\overline{A(B+C)} = \\overline{A} + \\overline{B}\\overline{C}$。"
    },
    {
      "id": "sim-b-03",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 单选 3",
      "number": "单选 3",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "12"
      ],
      "stem": "CMOS 门电路多余输入端的正确处理方法是（　）。",
      "options": [
        "悬空即可",
        "一律接地",
        "不允许悬空，应按逻辑接 $V_{DD}$ 或 $V_{SS}$，或与有用输入端并联",
        "与输出端相连"
      ],
      "correct": 2,
      "solution": "**答案**：**C**\n\n**解析**：CMOS 输入阻抗极高，严禁悬空（防静电击穿与电平漂移），应按门逻辑接电源/地或与有用输入端并联。"
    },
    {
      "id": "sim-b-04",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 单选 4",
      "number": "单选 4",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "19"
      ],
      "stem": "74LS153 是一种（　）。",
      "options": [
        "3 线—8 线译码器",
        "双 4 选 1 数据选择器",
        "同步十进制计数器",
        "单稳态触发器"
      ],
      "correct": 1,
      "solution": "**答案**：**B**\n\n**解析**：74LS153 为双 4 选 1 数据选择器（74LS151 为 8 选 1，74LS138 为 3—8 译码器）。"
    },
    {
      "id": "sim-b-05",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 单选 5",
      "number": "单选 5",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "23"
      ],
      "stem": "D 触发器的特性方程是（　）。",
      "options": [
        "$Q^* = J\\overline{Q} + \\overline{K}Q$",
        "$Q^* = T\\oplus Q$",
        "$Q^* = \\overline{Q}$",
        "$Q^* = D$"
      ],
      "correct": 3,
      "solution": "**答案**：**D**"
    },
    {
      "id": "sim-b-06",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 单选 6",
      "number": "单选 6",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "30"
      ],
      "stem": "74LS160 是（　）。",
      "options": [
        "4 位二进制同步计数器",
        "异步十进制计数器",
        "同步十进制（8421 BCD）计数器",
        "移位寄存器"
      ],
      "correct": 2,
      "solution": "**答案**：**C**\n\n**解析**：74LS160 为同步十进制（8421 BCD）计数器，74LS161 为同步 4 位二进制（模 16）计数器。"
    },
    {
      "id": "sim-b-07",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 单选 7",
      "number": "单选 7",
      "type": "单选题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "34"
      ],
      "stem": "要把缓慢变化的三角波整形为边沿陡峭的矩形脉冲，应选用（　）。",
      "options": [
        "单稳态触发器",
        "施密特触发器",
        "多谐振荡器",
        "分频器"
      ],
      "correct": 1,
      "solution": "**答案**：**B**\n\n**解析**：施密特触发器具有双阈值回差和正反馈加速翻转特性，最适合将缓慢/带噪模拟波整形成陡峭矩形波。"
    },
    {
      "id": "sim-b-08",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 单选 8",
      "number": "单选 8",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "38",
        "39"
      ],
      "stem": "关于 D/A 转换器的分辨率，下列说法正确的是（　）。",
      "options": [
        "位数越少，分辨率越高",
        "分辨率与位数无关",
        "位数增加时满度输出成比例增大",
        "位数越多，能分辨的最小输出电压越小，分辨率越高"
      ],
      "correct": 3,
      "solution": "**答案**：**D**"
    },
    {
      "id": "sim-b-09",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 单选 9",
      "number": "单选 9",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "40"
      ],
      "stem": "下列 A/D 转换器中，转换速度最快的是（　）。",
      "options": [
        "并行比较型（闪速）ADC",
        "逐次逼近型 ADC",
        "双积分型 ADC",
        "计数型 ADC"
      ],
      "correct": 0,
      "solution": "**答案**：**A**\n\n**解析**：并行比较型（Flash ADC）用 $2^n - 1$ 个比较器并行同时比较，1 拍即可完成转换，速度最快。"
    },
    {
      "id": "sim-b-10",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 单选 10",
      "number": "单选 10",
      "type": "单选题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "Verilog 语句 `assign y = s ? a : b;` 描述的是（　）。",
      "options": [
        "2 选 1 数据选择器",
        "D 触发器",
        "计数器",
        "译码器"
      ],
      "correct": 0,
      "solution": "**答案**：**A**\n\n**解析**：三目条件运算符实现当 `s=1` 选 `a`、`s=0` 选 `b` 的 2 选 1 数据选择器。"
    },
    {
      "id": "sim-b-11",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 填空 1",
      "number": "填空 1",
      "type": "填空题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "01"
      ],
      "stem": "$(3\\text{F}.4)_{16}$ 换算为十进制是 ______，换算为二进制是 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`63.25`；`111111.01`（或 `00111111.0100`）\n\n**解析**：$3\\times 16 + 15 + 4/16 = 63.25$；每位十六进制拆 4 位二进制：`0011 1111 . 0100`。"
    },
    {
      "id": "sim-b-12",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 填空 2",
      "number": "填空 2",
      "type": "填空题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "09"
      ],
      "stem": "函数 $F(A,B,C) = \\sum m(0,1,3,7)$ 的最简与或表达式为 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$\\overline{A}\\overline{B} + BC$（`A'B' + BC`）\n\n**解析**：$m_0+m_1 = \\overline{A}\\overline{B}$，$m_3+m_7 = BC$；$m_1+m_3=\\overline{A}C$ 为冗余项不保留。"
    },
    {
      "id": "sim-b-13",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 填空 3",
      "number": "填空 3",
      "type": "填空题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "23"
      ],
      "stem": "T 触发器的特性方程为 $Q^* =$ ______；当 $T = 0$ 时触发器 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$T\\oplus Q$（或 $T\\overline{Q}+\\overline{T}Q$）；`保持原态（不变）`"
    },
    {
      "id": "sim-b-14",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 填空 4",
      "number": "填空 4",
      "type": "填空题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "30"
      ],
      "stem": "用 74LS161 同步置数法实现模 10 计数器时，应在末态 ______ 产生置数信号，取初值 $D_3D_2D_1D_0 = 0000$，则 `!LD` $=$ ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`1001`（十进制 9）；$\\overline{Q_3 Q_0}$（完整写法 $\\overline{Q_3\\overline{Q_2}\\overline{Q_1}Q_0}$ 也可）\n\n**解析**：同步置数法检测最后一个有效态 `1001`，在 `0000～1001` 中首次同时出现 $Q_3=1$ 且 $Q_0=1$ 即为 `1001`。"
    },
    {
      "id": "sim-b-15",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 填空 5",
      "number": "填空 5",
      "type": "填空题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "38",
        "39"
      ],
      "stem": "10 位 D/A 转换器的 $V_{REF} = 10\\text{ V}$，其满度输出（数字量全 1）约为 ______ $\\text{V}$，$1\\text{ LSB}$ 约为 ______ $\\text{mV}$。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`9.99`；`9.77`\n\n**解析**：$2^{10}=1024$，$1\\text{ LSB} = \\dfrac{10000}{1024} \\approx 9.77\\text{ mV}$，满度输出 $= \\dfrac{1023}{1024}\\times 10 \\approx 9.99\\text{ V}$。"
    },
    {
      "id": "sim-b-16",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 填空 6",
      "number": "填空 6",
      "type": "填空题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "34",
        "35"
      ],
      "stem": "555 构成单稳态触发器时，输出脉宽 $t_W \\approx$ ______；施密特触发器的回差电压 $\\Delta V_T =$ ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`1.1RC`（精确 `RC ln3`）；$V_{T+} - V_{T-}$"
    },
    {
      "id": "sim-b-17",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 填空 7",
      "number": "填空 7",
      "type": "填空题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "25"
      ],
      "stem": "地址线为 $n$ 根的存储器，其存储单元数为 ______；ROM 断电后所存数据 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$2^n$；`不丢失（仍保留）`"
    },
    {
      "id": "sim-b-18",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 填空 8",
      "number": "填空 8",
      "type": "填空题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "`always @(*)` 过程块通常用于描述 ______ 逻辑；敏感列表中的 `*` 表示 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`组合`；`自动包含块内所有输入（右值）信号`"
    },
    {
      "id": "sim-b-19",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 填空 9",
      "number": "填空 9",
      "type": "填空题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "19"
      ],
      "stem": "用数据选择器实现组合函数时，数据输入端除接变量（及其反变量）外，还可接常量 ______ 或 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`0`；`1`（低电平或高电平）"
    },
    {
      "id": "sim-b-20",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 填空 10",
      "number": "填空 10",
      "type": "填空题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "34",
        "35",
        "36"
      ],
      "stem": "555 定时器内部主要由 ______ 个电压比较器、一个 RS 触发器和放电管组成；外接控制电压端（5 脚）可改变电路的 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`2`；`阈值电压（参考电平 V_T+ 与 V_T-）`"
    },
    {
      "id": "sim-b-21",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 简答 1",
      "number": "简答 1",
      "type": "简答题",
      "chapter": "ch4",
      "points": 5,
      "kps": [
        "16",
        "22"
      ],
      "stem": "**简述组合逻辑电路分析的一般步骤；当电路存在竞争—冒险时，常用的消除方法有哪些？**",
      "options": [],
      "correct": null,
      "solution": "**参考要点（分点给分）**：\n- **分析一般步骤**：\n  1. 由逻辑图从输入到输出逐级写出输出逻辑表达式；\n  2. 用公式法或卡诺图将表达式化简为最简形式；\n  3. 根据表达式列出输入—输出真值表；\n  4. 由真值表或表达式归纳说明电路逻辑功能。\n- **消除竞争—冒险的常用方法**：\n  1. **增加冗余乘积项**（修改逻辑消除卡诺圈相切缺口）；\n  2. **输出端并联滤波电容**（吸收极窄尖峰毛刺）；\n  3. **引入选通脉冲（封锁脉冲）**（在输入稳定后再选通输出避开跳变期）。"
    },
    {
      "id": "sim-b-22",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 简答 2",
      "number": "简答 2",
      "type": "简答题",
      "chapter": "ch8",
      "points": 5,
      "kps": [
        "40"
      ],
      "stem": "**比较并行比较型（闪速）ADC 与逐次逼近型 ADC 在转换速度、硬件规模（成本）和适用场合上的不同。**",
      "options": [],
      "correct": null,
      "solution": "**参考要点（分点给分）**：\n1. **转换速度**：并行比较型 1 拍并行完成转换，**速度最快**；逐次逼近型按位逐次比较（$n$ 位需 $n+1$ 拍），**速度中等**。\n2. **硬件规模与成本**：并行比较型需 $2^n - 1$ 个比较器，硬件随位数指数级暴涨、**成本功耗高**；逐次逼近型仅需 1 个比较器与 1 个内部 DAC，**结构精简、成本低**。\n3. **适用场合**：并行比较型用于**超高速、中低分辨率**场合（如视频采集、高速示波器）；逐次逼近型性能最均衡，广泛用于**通用中高速、中高分辨率**测控与数据采集系统。"
    },
    {
      "id": "sim-b-23",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 分析 1",
      "number": "分析 1",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 6,
      "kps": [
        "18"
      ],
      "stem": "分析图 B-1 所示由 74LS138 与与非门构成的电路，设地址 $A_2A_1A_0 = A B C_i$，写出 $F_1, F_2$ 的最小项表达式，列出真值表，并说明电路功能。\n\n![图 B-1 74LS138 组合逻辑电路](./img/sim-b-1-74138-fa.svg)",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **最小项表达式**：使能端 `STA=1, !STB=!STC=0` 正常译码，$\\overline{Y_k} = \\overline{m_k}$，经与非门后：\n   $$F_1 = \\overline{\\overline{Y_1}\\,\\overline{Y_2}\\,\\overline{Y_4}\\,\\overline{Y_7}} = \\sum m(1,2,4,7) = A\\oplus B\\oplus C_i$$\n   $$F_2 = \\overline{\\overline{Y_3}\\,\\overline{Y_5}\\,\\overline{Y_6}\\,\\overline{Y_7}} = \\sum m(3,5,6,7) = AB + BC_i + AC_i$$\n2. **真值表**：\n\n| $A$ | $B$ | $C_i$ | $F_1$（本位和 $S$） | $F_2$（进位 $C_o$） |\n| :-: | :-: | :-: | :-: | :-: |\n| 0 | 0 | 0 | 0 | 0 |\n| 0 | 0 | 1 | 1 | 0 |\n| 0 | 1 | 0 | 1 | 0 |\n| 0 | 1 | 1 | 0 | 1 |\n| 1 | 0 | 0 | 1 | 0 |\n| 1 | 0 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 0 | 1 |\n| 1 | 1 | 1 | 1 | 1 |\n\n3. **电路功能**：**1 位二进制全加器**，$F_1$ 为本位和输出 $S$，$F_2$ 为向高位的进位输出 $C_o$。"
    },
    {
      "id": "sim-b-24",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 分析 2",
      "number": "分析 2",
      "type": "综合大题",
      "chapter": "verilog",
      "points": 7,
      "kps": [
        "32",
        "41"
      ],
      "stem": "阅读下面的 Verilog 模块：（1）说明电路功能与复位方式；（2）设复位后 `q = 0000`，串行输入 `sin` 在连续 4 个上升沿依次为 `1, 0, 1, 1`，依次写出每个时钟沿后 `q` 的值；（3）说明如何由 `q` 得到串行输出。\n\n```verilog\nmodule sreg4(clk, rst, sin, q);\n  input clk, rst, sin;\n  output reg [3:0] q;\n  always @(posedge clk)\n    if (rst) q <= 4'b0000;\n    else     q <= {q[2:0], sin};\nendmodule\n```",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **电路功能与复位方式**：**4 位左移移位寄存器**（串入并出 SIPO，每拍向高位左移 1 位并从最低位补入 `sin`）；**同步复位、高电平有效**（敏感列表仅 `posedge clk`，且 `if (rst)` 高有效）。\n2. **连续 4 个上升沿后的 `q` 值**：\n   - 第 1 拍（`sin = 1`）：`q = 4'b0001`\n   - 第 2 拍（`sin = 0`）：`q = 4'b0010`\n   - 第 3 拍（`sin = 1`）：`q = 4'b0101`\n   - 第 4 拍（`sin = 1`）：`q = 4'b1011`\n3. **串行输出引出方式**：直接将最高位 **`q[3]`** 引出作为串行输出端（如 `assign sout = q[3];`），串行数据经 4 个时钟延迟后按先进先出顺序移出。"
    },
    {
      "id": "sim-b-25",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 分析 3",
      "number": "分析 3",
      "type": "综合大题",
      "chapter": "ch7",
      "points": 7,
      "kps": [
        "35"
      ],
      "stem": "图 B-2 为 555 构成的单稳态触发器，已知 $R = 10\\text{ k}\\Omega$，$C = 0.1\\,\\mu\\text{F}$。（1）求输出脉冲宽度 $t_W$；（2）说明触发脉冲的有效电平与加入时刻；（3）若输入负脉冲宽度大于输出脉宽，电路可能出现什么问题？应如何处理？\n\n![图 B-2 555 单稳态触发器](./img/sim-b-2-555-monostable.svg)",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **输出脉冲宽度**：\n   $$t_W = RC\\ln 3 \\approx 1.1RC = 1.1 \\times 10\\times 10^3 \\times 0.1\\times 10^{-6} = 1.1\\text{ ms}\\;(\\text{精确 }1.099\\text{ ms})$$\n2. **有效电平与加入时刻**：**低电平有效（负脉冲触发）**，触发电平须低于 $\\frac{1}{3}V_{CC}$（约 $1.67\\text{ V}$）；应在电路处于**稳态**（$u_O = 0$、电容放电完毕）时加入负触发脉冲下降沿触发翻转。\n3. **宽负脉冲的问题与处理**：\n   - **问题**：当电容电压充至 $\\frac{2}{3}V_{CC}$ 时，因 2 脚仍为低电平（$<\\frac{1}{3}V_{CC}$），内部 RS 触发器仍被置位，电路**无法按时复位回稳态**，输出脉宽被拉长直至输入负脉冲结束（脉宽失控）；\n   - **处理**：在 2 脚输入端前加一级 **RC 微分电路**（配合限幅/钳位二极管），将宽负脉冲整形成脉宽远小于 $t_W$ 的**窄负尖脉冲**再去触发。"
    },
    {
      "id": "sim-b-26",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 设计 1",
      "number": "设计 1",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 15,
      "kps": [
        "28",
        "33"
      ],
      "stem": "试用 D 触发器设计一个可重叠检测序列 `1101` 的序列检测器：当串行输入 $X$ 中出现 `1101` 时输出 $Z = 1$。要求：\n（1）建立原始状态图/状态表；\n（2）进行状态编码；\n（3）求状态方程、驱动方程和输出方程；\n（4）说明能否自启动。",
      "options": [],
      "correct": null,
      "solution": "**参考解答（采用最简 4 状态 Mealy 机 + 格雷码编码）**：\n1. **原始状态表**（$S_0$ 初态、$S_1$ 已收 `1`、$S_2$ 已收 `11`、$S_3$ 已收 `110`；输出 $Z$ 严格对应现态与当前输入 $X$）：\n\n| 现态 | $X=0 \\Rightarrow$ 次态, 输出 $Z$ | $X=1 \\Rightarrow$ 次态, 输出 $Z$ |\n| :---: | :---: | :---: |\n| $S_0$ | $S_0,\\; 0$ | $S_1,\\; 0$ |\n| $S_1$ | $S_0,\\; 0$ | $S_2,\\; 0$ |\n| $S_2$ | $S_3,\\; 0$ | $S_2,\\; 0$ |\n| $S_3$ | $S_0,\\; 0$ | $S_1,\\; 1$（可重叠） |\n\n2. **状态编码**（2 个 D 触发器，格雷码最简）：令 $S_0=00,\\ S_1=01,\\ S_2=11,\\ S_3=10$。\n\n| 现态 $Q_1Q_0$ | $X=0 \\Rightarrow Q_1^*Q_0^*,\\,Z$ | $X=1 \\Rightarrow Q_1^*Q_0^*,\\,Z$ |\n| :---: | :---: | :---: |\n| `00` | `00`, `0` | `01`, `0` |\n| `01` | `00`, `0` | `11`, `0` |\n| `11` | `10`, `0` | `11`, `0` |\n| `10` | `00`, `0` | `01`, `1` |\n\n3. **方程求解**（由 $Q^* = D$ 及卡诺图化简）：\n   - **状态方程**：$Q_1^* = Q_1 Q_0 + Q_0 X$，$Q_0^* = X$\n   - **驱动方程**：$D_1 = Q_1 Q_0 + Q_0 X$，$D_0 = X$\n   - **输出方程**：$Z = Q_1\\overline{Q_0}X$\n   *(注：若用自然二进制 `00,01,10,11` 同样正确，得 $D_1=Q_1\\overline{Q_0}+\\overline{Q_1}Q_0X$，$D_0=\\overline{Q_1}\\overline{Q_0}X+Q_1\\overline{Q_0}\\overline{X}+Q_1Q_0X$，$Z=Q_1Q_0X$。)*\n4. **自启动说明**：**能够自启动**。2 个 D 触发器全部 $2^2 = 4$ 个编码状态均已分配为有效状态（无任何无效状态），上电无论落于何态均在有效状态集内正常工作。"
    },
    {
      "id": "sim-b-27",
      "paper": "sim-b",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 B · 设计 2",
      "number": "设计 2",
      "type": "综合大题",
      "chapter": "lecture",
      "points": 15,
      "kps": [
        "31",
        "34",
        "21"
      ],
      "stem": "某实验装置需测量电机转轴转速（单位 $\\text{r/min}$）并在超速时声光报警。请完成：\n（1）需求分析（测量范围、显示、报警与输出等）；\n（2）确定闸门时间、计数误差、分辨率等关键指标；\n（3）画出由转速脉冲输入到显示、报警的系统结构框图；\n（4）给出传感器、整形、计数、显示与比较报警等环节的器件选型思路。",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **需求分析**：测量范围 $0\\sim 9999\\text{ r/min}$；4 位数码管锁存稳定显示实时转速；可预设超速阈值（如 $3000\\text{ r/min}$），超速时立即声光报警并输出停机保护控制电平；抗电机强电磁干扰。\n2. **关键指标与公式依据**：设每转产生 $P$ 个脉冲、闸门时间 $T_g$（秒）内计得 $N$ 个脉冲，则：\n   $$n = \\frac{60N}{P\\cdot T_g}\\;(\\text{r/min})$$\n   选用 **$P = 60$ 孔码盘** 配 **$T_g = 1\\text{ s}$ 闸门**，则 $n = N$（计数值直接等于 $\\text{r/min}$ 无需换算）；**分辨率 $1\\text{ r/min}$**；测频固有 **$\\pm 1$ 计数误差**即 $\\pm 1\\text{ r/min}$（1000 r/min 处误差仅 $\\pm 0.1\\%$）；石英晶振保证时基误差 $< 10^{-4}$。\n3. **系统结构框图**：\n```text\n[电机转轴] ─► [光电/霍尔传感器] ─► [施密特整形]\n                                         │\n[晶振+分频] ─► [1s闸门与清零锁存时序] ─► [主门与门] ─► [4位BCD计数器]\n                       │                                      │\n                       └────────────► [数据锁存器] ◄──────────┘\n                                        │         │\n                        [译码与4位数码管] ◄┘         └─► [4位数值比较器] ◄─ [阈值拨码]\n                                                              │ (A > B)\n                                                        [红LED + 蜂鸣器报警]\n```\n4. **各环节器件选型**：\n   - **传感器**：非接触式槽型光电开关 + 60 孔码盘（或霍尔传感器）；\n   - **整形**：74HC14 / 555 施密特触发器抑制电机噪波并陡化脉冲边沿；\n   - **时基与控制**：32.768 kHz 晶振 + CD4060 分频产生精准 1 s 闸门及锁存/清零节拍；\n   - **计数锁存显示**：4 片 74LS160 + 74LS273 锁存器 + 4 片 74LS47 驱动 4 位数码管；\n   - **比较报警**：4 片 74LS85 级联比较器比对锁存 BCD 值与拨码阈值，超速驱动三极管控制蜂鸣器与红灯（亦可由 FPGA + Verilog 单芯片集成）。"
    },
    {
      "id": "sim-c-01",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 单选 1",
      "number": "单选 1",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "02"
      ],
      "stem": "采用 8 位二进制补码表示有符号整数，十进制数 $-45$ 的补码为（　）。",
      "options": [
        "`10101101`",
        "`11010010`",
        "`11010011`",
        "`00101101`"
      ],
      "correct": 2,
      "solution": "**答案**：**C**\n\n**解析**：$+45 = 00101101$，符号位取 `1`、数值位按位取反加 1（或整体取反加 1）得 `11010011`。"
    },
    {
      "id": "sim-c-02",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 单选 2",
      "number": "单选 2",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "07"
      ],
      "stem": "关于 $n$ 变量逻辑函数的最小项 $m_i$ 与最大项 $M_i$，下列说法错误的是（　）。",
      "options": [
        "任意两个不同最小项的乘积恒为 `0`",
        "全体 $2^n$ 个最小项之和恒为 `1`",
        "同编号最小项与最大项互为反函数，即 $m_i = \\overline{M_i}$",
        "全体 $2^n$ 个最大项之和恒为 `0`"
      ],
      "correct": 3,
      "solution": "**答案**：**D**\n\n**解析**：全体 $2^n$ 个最大项之**积**恒为 `0`，而非之和（之和恒为 `1`）。"
    },
    {
      "id": "sim-c-03",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 单选 3",
      "number": "单选 3",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "11"
      ],
      "stem": "已知某门电路外部参数为 $V_{OH(\\min)} = 3.0\\text{ V}$、$V_{IH(\\min)} = 2.0\\text{ V}$、$V_{IL(\\max)} = 0.8\\text{ V}$、$V_{OL(\\max)} = 0.4\\text{ V}$，则高电平噪声容限 $V_{NH}$ 和低电平噪声容限 $V_{NL}$ 分别为（　）。",
      "options": [
        "$1.0\\text{ V},\\; 0.4\\text{ V}$",
        "$2.2\\text{ V},\\; 1.6\\text{ V}$",
        "$1.0\\text{ V},\\; 1.2\\text{ V}$",
        "$0.4\\text{ V},\\; 1.0\\text{ V}$"
      ],
      "correct": 0,
      "solution": "**答案**：**A**\n\n**解析**：$V_{NH} = V_{OH(\\min)} - V_{IH(\\min)} = 3.0 - 2.0 = 1.0\\text{ V}$；$V_{NL} = V_{IL(\\max)} - V_{OL(\\max)} = 0.8 - 0.4 = 0.4\\text{ V}$。"
    },
    {
      "id": "sim-c-04",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 单选 4",
      "number": "单选 4",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "12"
      ],
      "stem": "将一个 TTL 与非门和一个 CMOS 与非门各自的一个输入端分别通过 $10\\text{ k}\\Omega$ 电阻接地（已知 TTL 开门电阻 $R_{\\text{on}} \\approx 2\\text{ k}\\Omega$），则这两个输入端等效接入的逻辑电平分别是（　）。",
      "options": [
        "均为逻辑 `0`",
        "均为逻辑 `1`",
        "TTL 为 `1`，CMOS 为 `0`",
        "TTL 为 `0`，CMOS 为 `1`"
      ],
      "correct": 2,
      "solution": "**答案**：**C**\n\n**解析**：TTL 接地电阻 $10\\text{ k}\\Omega > R_{\\text{on}} \\Rightarrow$ 逻辑 `1`；CMOS 输入阻抗 $>10^{12}\\,\\Omega$ 几乎无电流压降，经任意电阻接地恒为逻辑 `0`。"
    },
    {
      "id": "sim-c-05",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 单选 5",
      "number": "单选 5",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "11"
      ],
      "stem": "已知某 TTL 门输出最大灌电流 $I_{OL(\\max)} = 16\\text{ mA}$、最大拉电流 $I_{OH(\\max)} = 0.4\\text{ mA}$，同类门输入低电平电流 $I_{IL} = 1.6\\text{ mA}$、输入高电平电流 $I_{IH} = 40\\,\\mu\\text{A}$，则该门的扇出系数 $N$ 为（　）。",
      "options": [
        "8",
        "10",
        "16",
        "40"
      ],
      "correct": 1,
      "solution": "**答案**：**B**\n\n**解析**：$N = \\min\\left(\\dfrac{I_{OL(\\max)}}{I_{IL}},\\;\\dfrac{I_{OH(\\max)}}{I_{IH}}\\right) = \\min\\left(\\dfrac{16}{1.6},\\;\\dfrac{0.4}{0.04}\\right) = 10$。"
    },
    {
      "id": "sim-c-06",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 单选 6",
      "number": "单选 6",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "21"
      ],
      "stem": "8 线—3 线优先编码器 74LS148 的输入 $\\overline{I_0}\\sim\\overline{I_7}$ 和输出 $\\overline{Y_2}\\overline{Y_1}\\overline{Y_0}$ 均为低有效（下标越大优先级越高）。使能 $\\overline{EI} = 0$ 时，若 $\\overline{I_2} = \\overline{I_5} = 0$，其余输入为 `1`，则输出 $\\overline{Y_2}\\overline{Y_1}\\overline{Y_0}$ 为（　）。",
      "options": [
        "`101`",
        "`010`",
        "`110`",
        "`001`"
      ],
      "correct": 1,
      "solution": "**答案**：**B**\n\n**解析**：$\\overline{I_5}$ 优先级高于 $\\overline{I_2}$，十进制 `5` 的二进制码为 `101`，低有效输出按位取反得 `010`。"
    },
    {
      "id": "sim-c-07",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 单选 7",
      "number": "单选 7",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "22"
      ],
      "stem": "逻辑函数 $F = AB + \\overline{A}C$，在下列哪种输入组合下变化变量 $A$ 时，电路可能出现静态 1 型竞争—冒险？（　）",
      "options": [
        "$B = 0,\\; C = 0$",
        "$B = 0,\\; C = 1$",
        "$B = 1,\\; C = 0$",
        "$B = 1,\\; C = 1$"
      ],
      "correct": 3,
      "solution": "**答案**：**D**\n\n**解析**：当 $B = C = 1$ 时，$F = A + \\overline{A}$，变量 $A$ 跳变瞬间易产生静态 1 型负尖峰冒险。"
    },
    {
      "id": "sim-c-08",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 单选 8",
      "number": "单选 8",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "24"
      ],
      "stem": "用边沿 D 触发器构成 T 触发器（特性方程 $Q^* = T\\oplus Q$），其输入端 $D$ 应接为（　）。",
      "options": [
        "$D = T\\cdot Q$",
        "$D = T + Q$",
        "$D = T\\oplus Q$",
        "$D = T\\odot Q$"
      ],
      "correct": 2,
      "solution": "**答案**：**C**\n\n**解析**：令 $Q^* = D = T\\oplus Q$ 即可将 D 触发器转换为 T 触发器（若利用 $\\overline{Q}$ 端，则 $T\\odot\\overline{Q} = T\\oplus Q$）。"
    },
    {
      "id": "sim-c-09",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 单选 9",
      "number": "单选 9",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "32"
      ],
      "stem": "由 4 个触发器构成的扭环形（约翰逊）计数器，其有效循环状态数为（　）。",
      "options": [
        "4",
        "8",
        "12",
        "16"
      ],
      "correct": 1,
      "solution": "**答案**：**B**\n\n**解析**：$n$ 位普通环形计数器循环数为 $n$，$n$ 位扭环形（约翰逊）计数器有效循环数为 $2n = 8$。"
    },
    {
      "id": "sim-c-10",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 单选 10",
      "number": "单选 10",
      "type": "单选题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "25",
        "41"
      ],
      "stem": "Verilog 基本逻辑状态共 4 种（`0, 1, x, z`）。语句 `reg [7:0] ram [127:0];` 定义的存储器容量为（　）。",
      "options": [
        "$8 \\times 127\\text{ bit}$",
        "$128 \\times 8\\text{ bit}$",
        "$8 \\times 8\\text{ bit}$",
        "$256 \\times 8\\text{ bit}$"
      ],
      "correct": 1,
      "solution": "**答案**：**B**\n\n**解析**：字长为 `[7:0]` 即 8 位，存储单元下标 `[127:0]` 共 128 个字，总容量 $128 \\times 8\\text{ bit} = 1024\\text{ bit} = 128\\text{ B}$。"
    },
    {
      "id": "sim-c-11",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 填空 1",
      "number": "填空 1",
      "type": "填空题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "03"
      ],
      "stem": "十进制数 $59$ 对应的 8421 BCD 码为 ______，对应的余 3 码为 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`0101 1001`；`1000 1100`\n\n**解析**：每位十进制独立编 4 位；余 3 码在每位 8421 BCD 码上加 `0011`（$5+3=8\\to 1000$，$9+3=12\\to 1100$）。"
    },
    {
      "id": "sim-c-12",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 填空 2",
      "number": "填空 2",
      "type": "填空题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "09"
      ],
      "stem": "含无关项的 4 变量函数 $F(A,B,C,D) = \\sum m(1,3,7,11,15) + \\sum d(0,2)$ 的最简与或表达式为 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$\\overline{A}\\overline{B} + CD$（`A'B' + CD`）\n\n**解析**：将无关项 `0,2` 置 `1` 与 `1,3` 合成 4 格大圈 $\\overline{A}\\overline{B}$；`3,7,11,15` 合成 4 格大圈 $CD$。"
    },
    {
      "id": "sim-c-13",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 填空 3",
      "number": "填空 3",
      "type": "填空题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "11"
      ],
      "stem": "双极型三极管靠 ______ 控制导通与截止，MOS 管（CMOS）靠 ______ 控制开关，CMOS 门输入阻抗数量级可达 $> 10^{12}\\,\\Omega$。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`基极电流`；`栅极电压`"
    },
    {
      "id": "sim-c-14",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 填空 4",
      "number": "填空 4",
      "type": "填空题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "23"
      ],
      "stem": "______ 存在一次翻转现象；______ 存在多次翻转（空翻）现象。（要求完整准确写出触发器类型）",
      "options": [],
      "correct": null,
      "solution": "**答案**：`脉冲触发（主从）JK 触发器`；`电平触发触发器`\n\n**解析**：涉及翻转现象的填空必须写全触发方式与逻辑类型，切忌只写“触发器”。"
    },
    {
      "id": "sim-c-15",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 填空 5",
      "number": "填空 5",
      "type": "填空题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "23"
      ],
      "stem": "基本/钟控 RS 触发器的特性方程为 $Q^* = S + \\overline{R}Q$，其输入必须满足的约束条件为 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$SR = 0$（即 $S$ 与 $R$ 不能同时为 1）"
    },
    {
      "id": "sim-c-16",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 填空 6",
      "number": "填空 6",
      "type": "填空题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "28"
      ],
      "stem": "按规范绘制时序电路状态转移图时，占时间的输出应标注在 ______ 内（而非转移箭头线上）；状态表中的输出对应的是 ______ 状态（而非次态 $S^*$）。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`状态圈`；`现态（当前）`"
    },
    {
      "id": "sim-c-17",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 填空 7",
      "number": "填空 7",
      "type": "填空题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "38"
      ],
      "stem": "4 位倒 T 型 $R\\text{-}2R$ DAC（片内 $R_f = R$，$V_{REF} = -8\\text{ V}$）输入 `1010` 时输出电压 $v_O =$ ______ $\\text{V}$；权电阻型 $n$ 位 DAC 输出电压公式中的分母为 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`5`（$+5$）；$2^{n-1}R$\n\n**解析**：$v_O = -\\dfrac{-8}{2^4}\\times 10 = +5\\text{ V}$；权电阻分母为 $2^{n-1}R$，倒 T 型分母为 $2^n R$。"
    },
    {
      "id": "sim-c-18",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 填空 8",
      "number": "填空 8",
      "type": "填空题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "39"
      ],
      "stem": "某 8 位理想线性 ADC 在输入 $0\\text{ V}$ 和 $5\\text{ V}$ 时分别输出 `00H` 和 `FFH`，则输入 $2\\text{ V}$ 时输出的十六进制数为 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`66H`\n\n**解析**：$D = \\dfrac{2}{5}\\times 255 = 102 = 6\\times 16 + 6 = \\text{66H}$。"
    },
    {
      "id": "sim-c-19",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 填空 9",
      "number": "填空 9",
      "type": "填空题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "40"
      ],
      "stem": "根据奈奎斯特采样定理，为不失真恢复模拟信号，采样频率 $f_s$ 与输入信号最高频率分量 $f_{i\\max}$ 必须满足 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$f_s \\ge 2 f_{i\\max}$"
    },
    {
      "id": "sim-c-20",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 填空 10",
      "number": "填空 10",
      "type": "填空题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "在 Verilog 行为描述中，导致综合工具自动推断出触发器或锁存器（引入时序电路）的根本原因是存在 ______ 的条件赋值语句。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`不完整`（如 `if` 缺 `else` 或 `case` 缺 `default`）"
    },
    {
      "id": "sim-c-21",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 简答 1",
      "number": "简答 1",
      "type": "简答题",
      "chapter": "ch3",
      "points": 5,
      "kps": [
        "13",
        "14"
      ],
      "stem": "**哪些门电路的输出端可以并联使用？请对比普通推拉式门、OC/OD 门、三态门与 CMOS 传输门的并联条件，并简述 OC/OD 门的三个主要作用。**",
      "options": [],
      "correct": null,
      "solution": "**参考要点（分点给分）**：\n1. **普通推拉式门**：**严禁输出直接并联**，否则一高一低会形成电源到地的低阻短路烧毁器件。\n2. **OC / OD 门**：**允许直接并联实现线与**，前提是**必须外接公共上拉电阻与外电源**；其三大作用为：**实现线与、实现电平转换、提高负载驱动能力**。\n3. **三态门**：**允许并联挂接公共总线**，但须**分时互斥使能**（同一时刻仅一门工作，其余呈高阻态）。\n4. **CMOS 传输门**：天然支持双向与模数信号传输，并联使用时也须**分时互斥导通**防止电平冲突。"
    },
    {
      "id": "sim-c-22",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 简答 2",
      "number": "简答 2",
      "type": "简答题",
      "chapter": "ch5",
      "points": 5,
      "kps": [
        "23"
      ],
      "stem": "**从触发方式（电平触发、脉冲触发、边沿触发）和逻辑功能（JK 触发器、D 触发器）两个维度比较各类触发器的主要特点与工程选用原则。**",
      "options": [],
      "correct": null,
      "solution": "**参考要点（分点给分）**：\n1. **抗干扰能力递进**：电平触发（有效电平期输入变动易致多次空翻，最差）< 脉冲触发（主从 JK 在 $CP=1$ 期间最多一次翻转，中等）< 边沿触发（仅在时钟边沿瞬间采样，抗干扰最强）。\n2. **逻辑功能与约束**：RS 触发器有 $SR=0$ 约束受限；JK 触发器功能完备无约束；D 触发器次态直接跟随输入（$Q^*=D$），结构最简、控制直观。\n3. **工程实用原则**：实际数字系统与 FPGA 中几乎统一采用**边沿 D 触发器**，抗干扰能力强且最利于同步时序收敛。"
    },
    {
      "id": "sim-c-23",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 分析 1",
      "number": "分析 1",
      "type": "综合大题",
      "chapter": "ch3",
      "points": 6,
      "kps": [
        "12",
        "13",
        "14"
      ],
      "stem": "判断下列 4 个门电路连接能否正常工作；若能，写出输出逻辑表达式 $Y$；若不能，说明原因：\n1. 两个普通推拉式 TTL 两输入与非门（输入分别为 $A,B$ 与 $C,D$），将两门输出端直接短接作为 $Y$；\n2. 两个 OC 门两输入与非门（输入分别为 $A,B$ 与 $C,D$），输出端并联后经合适上拉电阻 $R_L$ 接 $+5\\text{ V}$ 电源；\n3. 一个 TTL 两输入与非门，一端接变量 $A$，另一端经 $10\\text{ k}\\Omega$ 电阻接地（已知 $R_{\\text{on}} \\approx 2\\text{ k}\\Omega$）；\n4. 一个 CMOS 两输入与非门，一端接变量 $A$，另一端经 $10\\text{ k}\\Omega$ 电阻接地。",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **不能正常工作**：普通推拉输出直接并联会在两门输出高低相反时形成电源到地大电流短路烧毁器件；\n2. **能正常工作**：OC 门外接上拉电阻实现线与，输出 $Y = \\overline{AB}\\cdot\\overline{CD} = \\overline{AB + CD}$；\n3. **能正常工作**：TTL 输入经 $10\\text{ k}\\Omega > R_{\\text{on}}$ 接地等效逻辑 `1`，故 $Y = \\overline{A\\cdot 1} = \\overline{A}$；\n4. **能正常工作**：CMOS 输入阻抗极高，经任意电阻接地恒等效逻辑 `0`，故 $Y = \\overline{A\\cdot 0} = 1$（恒高电平）。"
    },
    {
      "id": "sim-c-24",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 分析 2",
      "number": "分析 2",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 7,
      "kps": [
        "28"
      ],
      "stem": "某同步时序逻辑电路由两个上升沿触发器构成：$FF_0$ 为 JK 触发器，驱动输入 $J_0 = \\overline{Q_1}$、$K_0 = 1$；$FF_1$ 为 D 触发器，驱动输入 $D_1 = Q_0$；两触发器共接同一时钟 $CP$；电路输出 $Z = Q_1\\overline{Q_0}$。要求：\n（1）写出各触发器的驱动方程和状态方程；\n（2）列出完整状态转换表（明确区分现态、次态与现态对应输出 $Z$）；\n（3）画出规范状态转移图（输出标注在状态圈内），说明该电路的进制数与能否自启动。",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **驱动与状态方程**：\n   - 驱动方程：$J_0 = \\overline{Q_1},\\; K_0 = 1,\\; D_1 = Q_0$\n   - 状态方程：$Q_0^* = J_0\\overline{Q_0} + \\overline{K_0}Q_0 = \\overline{Q_1}\\overline{Q_0}$，$Q_1^* = Q_0$\n   - 输出方程：$Z = Q_1\\overline{Q_0}$\n2. **状态转换表**（输出 $Z$ 严格对应现态 $Q_1Q_0$）：\n\n| 现态 $Q_1Q_0$ | 次态 $Q_1^*Q_0^*$ | 现态输出 $Z$ |\n| :---: | :---: | :---: |\n| `00` | `01` | `0` |\n| `01` | `10` | `0` |\n| `10` | `00` | `1` |\n| `11`（无效态） | `10` | `0` |\n\n3. **状态转移图与结论**（输出标注在状态圈内）：\n   - 主循环：`(00 / Z=0) → (01 / Z=0) → (10 / Z=1) → 回到 (00 / Z=0)`；\n   - 无效态：`(11 / Z=0) → (10 / Z=1)`。\n   - 结论：**同步模 3（三进制）计数器**；无效态 `11` 经 1 拍即转入有效态 `10`，**能够自启动**。"
    },
    {
      "id": "sim-c-25",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 分析 3",
      "number": "分析 3",
      "type": "综合大题",
      "chapter": "verilog",
      "points": 7,
      "kps": [
        "41"
      ],
      "stem": "阅读下面 Verilog 分频器模块，回答问题：\n（1）指出复位方式与有效电平；\n（2）指出 `cnt` 的计数循环范围，并求 `clk_out` 相对 `clk` 的分频比及占空比；\n（3）在 `else` 分支中未对 `clk_out` 赋值，这会不会导致语法错误或锁存器隐患？为什么？\n\n```verilog\nmodule clk_div(clk, rst_n, clk_out);\n  input clk, rst_n;\n  output reg clk_out;\n  reg [1:0] cnt;\n  always @(posedge clk or negedge rst_n) begin\n    if (!rst_n) begin\n      cnt     <= 2'd0;\n      clk_out <= 1'b0;\n    end else if (cnt == 2'd3) begin\n      cnt     <= 2'd0;\n      clk_out <= ~clk_out;\n    end else begin\n      cnt     <= cnt + 2'd1;\n    end\n  end\nendmodule\n```",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **复位方式与有效电平**：**异步复位、低电平有效**（敏感列表含 `negedge rst_n`，`if (!rst_n)` 低有效）。\n2. **分频比与占空比**：`cnt` 在 `0 → 1 → 2 → 3 → 0`（模 4）循环，每 4 个 `clk` 上升沿翻转 `clk_out` 一次，高电平与低电平各维持 4 个周期，总周期为 8 个 `clk` 周期，故为 **8 分频**，占空比 **50%**。\n3. **`else` 缺 `clk_out` 赋值分析**：**不会造成语法错误，也不会引入锁存器隐患**。因该块为时钟边沿触发的时序逻辑块，未赋值分支默认由边沿 D 触发器保持原态，属于同步使能寄存器的标准写法。"
    },
    {
      "id": "sim-c-26",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 设计 1",
      "number": "设计 1",
      "type": "综合大题",
      "chapter": "ch5",
      "points": 15,
      "kps": [
        "26"
      ],
      "stem": "试用 RAM 2114（容量 $1024 \\times 4\\text{ bit}$，低有效片选 $\\overline{CS}$）和 3—8 译码器 74LS138 为拥有 16 根地址线（$A_{15}\\sim A_0$）的 CPU 扩展一个容量为 $4\\text{K} \\times 8\\text{ bit}$ 的静态 RAM 系统，要求地址空间从 `0000H` 起连续编址。要求：\n（1）计算所需 RAM 2114 芯片总数，说明位扩展与字扩展的组织方式；\n（2）指出片内地址线、74LS138 地址端与使能端的具体连接方法；\n（3）列出每一组 RAM 对应的十六进制地址范围。",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **芯片数与扩展方式**：共需 $\\dfrac{4\\text{K}}{1\\text{K}} \\times \\dfrac{8}{4} = 4 \\times 2 = \\mathbf{8}$ 片。每 2 片并行做**位扩展**拼成 1 组 $1\\text{K}\\times 8$（地址、片选、读写并联，数据线分接高 4 位 $D_7\\sim D_4$ 与低 4 位 $D_3\\sim D_0$）；4 组做**字扩展**拼成 $4\\text{K}\\times 8$。\n2. **地址与片选连接**：\n   - **片内地址**：CPU 的 $A_9\\sim A_0$（10 根）并联接所有 8 片 RAM 2114；\n   - **74LS138 地址端**：$A_2A_1A_0$ 分别接 $A_{12}A_{11}A_{10}$；\n   - **74LS138 使能端**（全译码防重叠）：`STA = 1`、`!STC = 0`，将 $A_{15}, A_{14}, A_{13}$ 经 3 输入或门接 `!STB`（仅当高位全 0 时译码器工作）；\n   - **片选输出**：$\\overline{Y_0}\\sim\\overline{Y_3}$ 分别接第 0～3 组 RAM 的 $\\overline{CS}$。\n3. **各组十六进制地址范围**：\n   - 第 0 组（$\\overline{Y_0}$）：`0000H ～ 03FFH`\n   - 第 1 组（$\\overline{Y_1}$）：`0400H ～ 07FFH`\n   - 第 2 组（$\\overline{Y_2}$）：`0800H ～ 0BFFH`\n   - 第 3 组（$\\overline{Y_3}$）：`0C00H ～ 0FFFH`"
    },
    {
      "id": "sim-c-27",
      "paper": "sim-c",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 C · 设计 2",
      "number": "设计 2",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 15,
      "kps": [
        "30",
        "31"
      ],
      "stem": "试用两片同步十进制计数器 74LS160 和必要门电路设计一个模 35（十进制 `00～34`）的 8421 BCD 码计数器，要求采用同步置数法（无短暂过渡态）。完成：\n（1）说明个位片（低位）与十位片（高位）的时钟与进位级联接法；\n（2）写出末态检测逻辑与两片公共 $\\overline{LD}$ 表达式，说明 $\\overline{CR}$、$EP$、$ET$ 及预置端 $D_3\\sim D_0$ 接法；\n（3）说明该电路能否自启动；\n（4）若改为异步清零法实现，应检测哪个过渡态产生清零信号？",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **同步级联**：两片共用同一外部时钟 $CP$；个位片 `EP0 = ET0 = 1`，个位片进位输出 `RCO0` 接十位片的 `EP1` 和 `ET1`（个位到 `9` 时使能十位下一拍加 1）。\n2. **末态检测与控制端**：两片 `!CR0 = !CR1 = 1`，预置数据端全接地（`0000`）。末态为 **`34`**（十位 `0011`、个位 `0100`），在 `00～34` 中首次同时满足 $Q_{11}=Q_{10}=1$ 且 $Q_{02}=1$，故公共同步置数逻辑：\n   $$\\overline{LD_0} = \\overline{LD_1} = \\overline{Q_{11}\\,Q_{10}\\,Q_{02}}$$\n   下一 $CP$ 上升沿两片同步置入 `00`，无过渡态毛刺。\n3. **自启动说明**：**能够自启动**。在全部 100 个 BCD 态中，若误入 `35～74` 将递增到 `74`（十位 `0111`、个位 `0100` 满足 $Q_{11}Q_{10}Q_{02}=1$）提前同步归 `00`；若误入 `75～99` 将递增到 `99` 自然溢出归 `00`，均自动回到 `00～34` 循环。\n4. **异步清零过渡态**：若改用异步清零法，应检测第一个无效过渡态 **`35`**（十位 `0011`、个位 `0101`，即 $\\overline{CR} = \\overline{Q_{11}Q_{10}Q_{02}Q_{00}}$）。"
    },
    {
      "id": "sim-d-01",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 单选 1",
      "number": "单选 1",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "04"
      ],
      "stem": "对 93 个不同的控制状态进行二进制编码，至少需要（　）位二进制数。",
      "options": [
        "6",
        "7",
        "8",
        "9"
      ],
      "correct": 1,
      "solution": "**答案**：**B**\n\n**解析**：$2^6 = 64 < 93 \\le 128 = 2^7$，至少需要 7 位。"
    },
    {
      "id": "sim-d-02",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 单选 2",
      "number": "单选 2",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "05"
      ],
      "stem": "已知逻辑变量满足 $A \\oplus B = C$，则下列关系式中不成立的是（　）。",
      "options": [
        "$A \\oplus C = B$",
        "$B \\oplus C = A$",
        "$A \\oplus B \\oplus C = 0$",
        "$A \\odot B = C$"
      ],
      "correct": 3,
      "solution": "**答案**：**D**\n\n**解析**：异或满足调换律（A、B、C 均成立）；同或 $A\\odot B = \\overline{A\\oplus B} = \\overline{C} \\ne C$。"
    },
    {
      "id": "sim-d-03",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 单选 3",
      "number": "单选 3",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "11"
      ],
      "stem": "与 TTL 门电路相比，CMOS 门电路最突出的优点是（　）。",
      "options": [
        "开关速度极快",
        "静态功耗极低",
        "灌电流驱动能力极大",
        "输入端可直接悬空"
      ],
      "correct": 1,
      "solution": "**答案**：**B**\n\n**解析**：CMOS 反相/逻辑门稳态时上下管总有一侧截止，静态功耗极低。"
    },
    {
      "id": "sim-d-04",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 单选 4",
      "number": "单选 4",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "20"
      ],
      "stem": "与串行进位加法器相比，4 位超前进位加法器（如 74LS283）最核心的改进是（　）。",
      "options": [
        "各位进位由输入并行产生，显著缩短进位传输延迟",
        "内部完全不使用逻辑门",
        "不需要低位进位输入端 $C_0$",
        "仅能用于十进制加法"
      ],
      "correct": 0,
      "solution": "**答案**：**A**"
    },
    {
      "id": "sim-d-05",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 单选 5",
      "number": "单选 5",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "21"
      ],
      "stem": "4 位数值比较器 74LS85（或 CC14585）单片使用或位于多片级联最低位时，其级联输入端 $(I_{A>B},\\; I_{A<B},\\; I_{A=B})$ 应接为（　）。",
      "options": [
        "`0, 0, 0`",
        "`1, 1, 1`",
        "`0, 0, 1`",
        "`1, 0, 0`"
      ],
      "correct": 2,
      "solution": "**答案**：**C**\n\n**解析**：最低位无更低位输入，应视低位相等（`0, 0, 1`），以本位大小决定最终输出。"
    },
    {
      "id": "sim-d-06",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 单选 6",
      "number": "单选 6",
      "type": "单选题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "34",
        "35",
        "36"
      ],
      "stem": "关于脉冲波形产生与整形电路中的“正反馈”，下列说法正确的是（　）。",
      "options": [
        "正反馈仅存在于多谐振荡器中",
        "正反馈可加速状态翻转过程，使输出脉冲边沿变陡峭",
        "正反馈会显著降低输出脉冲的抗干扰能力",
        "施密特触发器内部不含正反馈"
      ],
      "correct": 1,
      "solution": "**答案**：**B**\n\n**解析**：施密特、单稳态与多谐振荡器均依赖正反馈实现雪崩式快速翻转，使波形边沿陡峭。"
    },
    {
      "id": "sim-d-07",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 单选 7",
      "number": "单选 7",
      "type": "单选题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "35"
      ],
      "stem": "“可重触发”单稳态触发器与“不可重触发”单稳态触发器的主要区别在于（　）。",
      "options": [
        "是否有稳定状态",
        "暂稳态期间再次到来有效触发脉冲时，能否重新计时以展宽输出脉宽",
        "电源电压范围不同",
        "能否由时钟脉冲驱动"
      ],
      "correct": 1,
      "solution": "**答案**：**B**"
    },
    {
      "id": "sim-d-08",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 单选 8",
      "number": "单选 8",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "40"
      ],
      "stem": "双积分型 ADC 具有很高转换精度和强抗干扰能力的根本原因是（　）。",
      "options": [
        "内部并联使用了大量高速比较器",
        "仅需 1 个时钟周期即可完成转换",
        "正反两次积分计算消去了 $R, C$ 误差与时钟漂移，并对周期干扰取均值抑制",
        "无需参考电压源"
      ],
      "correct": 2,
      "solution": "**答案**：**C**"
    },
    {
      "id": "sim-d-09",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 单选 9",
      "number": "单选 9",
      "type": "单选题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "25"
      ],
      "stem": "在数字系统存储器选型中，通常作为 CPU 片上高速缓存（Cache）、大容量主内存、掉电不丢失固件存储器的依次是（　）。",
      "options": [
        "Flash、SRAM、DRAM",
        "SRAM、DRAM/SDRAM、Flash/ROM",
        "ROM、SRAM、Flash",
        "DRAM、Flash、SRAM"
      ],
      "correct": 1,
      "solution": "**答案**：**B**"
    },
    {
      "id": "sim-d-10",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 单选 10",
      "number": "单选 10",
      "type": "单选题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "在 Verilog 中，设 `a = 4'b1010`，`b = 2'b11`，则位拼接 `{b, a[2:0]}`、单目归约 `&a` 与 `^a` 的结果依次为（　）。",
      "options": [
        "`5'b11010`、`1'b0`、`1'b0`",
        "`5'b11010`、`1'b1`、`1'b1`",
        "`6'b111010`、`1'b0`、`1'b0`",
        "`5'b11101`、`1'b0`、`1'b1`"
      ],
      "correct": 0,
      "solution": "**答案**：**A**\n\n**解析**：`a[2:0] = 3'b010`，拼接得 `5'b11010`；按位与 `&4'b1010 = 1'b0`；按位异或 `^4'b1010 = 1^0^1^0 = 1'b0`。"
    },
    {
      "id": "sim-d-11",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 填空 1",
      "number": "填空 1",
      "type": "填空题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "06"
      ],
      "stem": "已知逻辑式 $F = A + \\overline{B}C + 0$，根据对偶规则，其对偶式 $F^* =$ ______（化简后）。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$A(\\overline{B} + C)$（`A(B' + C)`）\n\n**解析**：与变或、或变与、`0` 变 `1`、变量保持原/反不变：$F^* = A(\\overline{B}+C)\\cdot 1 = A(\\overline{B}+C)$。"
    },
    {
      "id": "sim-d-12",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 填空 2",
      "number": "填空 2",
      "type": "填空题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "10"
      ],
      "stem": "3 变量函数 $F(A,B,C) = \\prod M(0,2,4,5,6)$ 的最简**或与式**为 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$C(\\overline{A} + B)$（`C(A' + B)`）\n\n**解析**：卡诺图圈 `0`（0 原 1 反）：`0,2,4,6` 圈为 $C$，`4,5` 圈为 $\\overline{A}+B$，相与得 $C(\\overline{A}+B)$。"
    },
    {
      "id": "sim-d-13",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 填空 3",
      "number": "填空 3",
      "type": "填空题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "40"
      ],
      "stem": "3 位并联比较型 ADC 需要 ______ 个电压比较器；一般 $n$ 位并联比较型 ADC 需要 ______ 个电压比较器。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`7`；$2^n - 1$"
    },
    {
      "id": "sim-d-14",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 填空 4",
      "number": "填空 4",
      "type": "填空题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "34"
      ],
      "stem": "用 555 定时器构成施密特触发器时（5 脚悬空或经电容接地），正向阈值电压 $V_{T+} =$ ______，负向阈值电压 $V_{T-} =$ ______（用 $V_{CC}$ 表示）。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$\\dfrac{2}{3}V_{CC}$；$\\dfrac{1}{3}V_{CC}$"
    },
    {
      "id": "sim-d-15",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 填空 5",
      "number": "填空 5",
      "type": "填空题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "35",
        "36"
      ],
      "stem": "RC 电路一阶充放电通用时间公式为 $t =$ ______（用 $R, C, u_C(0_+), u_C(t), u_C(\\infty)$ 表示）。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$RC\\ln\\dfrac{u_C(\\infty) - u_C(0_+)}{u_C(\\infty) - u_C(t)}$"
    },
    {
      "id": "sim-d-16",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 填空 6",
      "number": "填空 6",
      "type": "填空题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "32"
      ],
      "stem": "由 4 个触发器构成的普通环形计数器，其有效循环状态数为 ______ 个，未使用的无效状态数为 ______ 个。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`4`；`12`（$2^4 - 4 = 12$）"
    },
    {
      "id": "sim-d-17",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 填空 7",
      "number": "填空 7",
      "type": "填空题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "30"
      ],
      "stem": "同步 4 位可逆计数器 74LS191 的预置控制端 $\\overline{LD}$ 属于 ______ 置数方式；加减控制端 $U/\\overline{D} = 0$ 时工作在 ______ 计数模式。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`异步`；`加`（注意与 74LS161 的同步置数区分！）"
    },
    {
      "id": "sim-d-18",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 填空 8",
      "number": "填空 8",
      "type": "填空题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "38"
      ],
      "stem": "在权电阻型、倒 T 型 $R\\text{-}2R$ 和权电流型 DAC 中，仅需 $R$ 和 $2R$ 两种阻值且各支路电流恒定、转换速度较快的是 ______ 型 DAC。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`倒 T（R-2R）`"
    },
    {
      "id": "sim-d-19",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 填空 9",
      "number": "填空 9",
      "type": "填空题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "Verilog 中 `integer` 变量默认是 ______ 位有符号整数；`wire`（线网型）变量通常在过程块外用 ______ 语句赋值驱动。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`32`；`assign`（连续赋值）"
    },
    {
      "id": "sim-d-20",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 填空 10",
      "number": "填空 10",
      "type": "填空题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "40"
      ],
      "stem": "某双积分型 ADC 采用 $4\\frac{1}{2}$ 位十进制计数器（最大计数值 `19999`），要求转换速率不低于 $25\\text{ 次/s}$，则计数器最低时钟频率 $f_{CP\\min} =$ ______ $\\text{MHz}$。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`1`\n\n**解析**：溢出脉冲 $N_1 = 19999 + 1 = 20000$，满量程单次转换时间 $T_{\\text{conv}} = 2T_1 = 40000\\,T_{CP} \\le \\dfrac{1}{25}\\text{ s} \\Rightarrow f_{CP} \\ge 1\\text{ MHz}$。"
    },
    {
      "id": "sim-d-21",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 简答 1",
      "number": "简答 1",
      "type": "简答题",
      "chapter": "ch7",
      "points": 5,
      "kps": [
        "34",
        "35",
        "36"
      ],
      "stem": "**简述施密特触发器、单稳态触发器与多谐振荡器三类脉冲电路的核心定义、典型用途及正反馈的作用。**",
      "options": [],
      "correct": null,
      "solution": "**参考要点（分点给分）**：\n1. **施密特触发器**：具双阈值电压与回差特性，用于**波形整形、幅度鉴别与抗干扰**（可低成本替代部分 ADC）。\n2. **单稳态触发器**：具一个稳态和一个暂稳态，受触发输出固定脉宽矩形脉冲，用于**定时延时、脉冲展宽与降低负载开关频次**。\n3. **多谐振荡器**：无稳态、无需外触发即可自激输出周期方波，用于**时钟信号源与声光报警驱动**。\n4. **正反馈作用**：在翻转临界点形成雪崩式再生加速，大幅缩短状态过渡时间，使输出波形**边沿陡峭**。"
    },
    {
      "id": "sim-d-22",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 简答 2",
      "number": "简答 2",
      "type": "简答题",
      "chapter": "verilog",
      "points": 5,
      "kps": [
        "41"
      ],
      "stem": "**简述 Verilog 中阻塞赋值（`=`）与非阻塞赋值（`<=`）的区别及适用场合，并解释组合 `always` 块中不完整的 `if/case` 语句为何会产生锁存器。**",
      "options": [],
      "correct": null,
      "solution": "**参考要点（分点给分）**：\n1. **阻塞赋值（`=`）**：按顺序立即执行并更新变量，主要用于**组合逻辑**描述（`always @(*)`）。\n2. **非阻塞赋值（`<=`）**：同一时钟沿先并行计算所有右侧表达式、块尾统一更新，主要用于**时序逻辑**描述（`always @(posedge clk)`），避免仿真竞争。\n3. **锁存器成因**：组合 `always @(*)` 中若 `if` 缺 `else` 或 `case` 缺 `default`，未覆盖分支隐含“保持原值”要求，综合工具被迫插入电平敏感锁存器（Latch）保存状态。"
    },
    {
      "id": "sim-d-23",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 分析 1",
      "number": "分析 1",
      "type": "综合大题",
      "chapter": "ch3",
      "points": 6,
      "kps": [
        "15",
        "22"
      ],
      "stem": "完成以下 CMOS 门识图与竞争—冒险分析：\n（1）某 3 输入 CMOS 复合门：下拉 NMOS 网络由管 $N_1$（栅极 $A$）与并联对 $(N_2 \\parallel N_3)$（栅极 $B, C$）**串联**接地；上拉 PMOS 网络由管 $P_1$（栅极 $A$）与串联对 $(P_2, P_3)$（栅极 $B, C$）**并联**接 $V_{DD}$。写出输出逻辑表达式 $Y$；\n（2）给定组合函数 $F = \\overline{A}B + AC$，用代数法判别在什么条件下存在哪种类型的竞争—冒险，并写出增加冗余项消除冒险后的表达式。",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **CMOS 门逻辑**：下拉 NMOS 导通接地条件为 $A(B+C) = 1$（此时输出 `0`），故 $Y = \\overline{A(B + C)}$（与或非门）。\n2. **竞争—冒险判别与消除**：\n   - 令 $B = 1,\\; C = 1$，代入得 $F = \\overline{A} + A$，故 $A$ 跳变时存在**静态 1 型竞争—冒险**；\n   - 增加冗余乘积项 $BC$（当 $B=C=1$ 时将输出锁死为 `1`）消除冒险：$F = \\overline{A}B + AC + BC$。"
    },
    {
      "id": "sim-d-24",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 分析 2",
      "number": "分析 2",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 7,
      "kps": [
        "30",
        "18",
        "37"
      ],
      "stem": "一片 74LS161 满足 `!CR = EP = ET = 1`，预置端 $D_3D_2D_1D_0 = 0000$，同步置数端 $\\overline{LD} = \\overline{Q_2 Q_0}$。将其低 3 位输出 $Q_2Q_1Q_0$ 接 74LS138 地址端 $A_2A_1A_0$（使能有效），再经两输入与非门汇总 $\\overline{Y_1}$ 与 $\\overline{Y_4}$ 得系统输出 $Y = \\overline{\\overline{Y_1}\\cdot\\overline{Y_4}}$。要求：\n（1）列出状态转换表、画出完整状态转移图（输出 $Y$ 标在状态圈内），说明进制数与能否自启动；\n（2）设初态 $Q_3Q_2Q_1Q_0 = 0000$，给出前 7 个时钟周期各信号（$Q_2, Q_1, Q_0, Y$）的变化，并写出绘制时序波形图的 4 条硬规范。",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **进制数与自启动**：同步置数检测末态 `0101`（5，首次满足 $Q_2Q_0=1$），下一拍置入 `0000`，主循环为 `0000→0001→0010→0011→0100→0101→0000`，故为 **模 6（六进制）同步计数器**；$Y = m_1 + m_4$，仅在状态 `0001` 与 `0100` 圈内标注 `Y=1`，其余圈内标 `Y=0`。无效态 `0110→0111`、`1000→…→1101`、`1110→1111` 均会命中 $Q_2Q_0=1$ 触发同步置零，**能够自启动**。\n2. **前 7 拍波形状态（$Q_2Q_1Q_0 / Y$）**：\n   拍 0：`000/0` → 拍 1：`001/1` → 拍 2：`010/0` → 拍 3：`011/0` → 拍 4：`100/1` → 拍 5：`101/0` → 拍 6：`000/0` → 拍 7：`001/1`。\n   **时序波形图 4 条硬规范**：画时间轴并标清各信号名；标明高低电平范围（`0/1`）；先画完整时钟 `CP`（5～10 周期）；在每个有效时钟沿画竖直对齐虚线逐信号推画。"
    },
    {
      "id": "sim-d-25",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 分析 3",
      "number": "分析 3",
      "type": "综合大题",
      "chapter": "ch7",
      "points": 7,
      "kps": [
        "36"
      ],
      "stem": "图 D-3 为带导向二极管 $D_1, D_2$ 的占空比可调 555 多谐振荡器（充电仅经 $R_1$，放电仅经 $R_2$，忽略二极管压降），已知 $R_1 = 10\\text{ k}\\Omega$、$R_2 = 30\\text{ k}\\Omega$、$C = 0.1\\,\\mu\\text{F}$、$V_{CC} = 6\\text{ V}$。基于 RC 充放电通用公式列式求：（1）$t_{PH}$；（2）$t_{PL}$；（3）周期 $T$；（4）占空比 $q$，并说明为何能实现 $q < 50\\%$。\n\n![图 D-3 带导向二极管的占空比可调 555 多谐振荡器](./img/sim-d-3-555-duty.svg)",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **充电时间 $t_{PH}$**（$u_C(0_+)=2\\text{ V},\\ u_C(t)=4\\text{ V},\\ u_C(\\infty)=6\\text{ V}$）：\n   $$t_{PH} = R_1 C \\ln\\frac{6 - 2}{6 - 4} = R_1 C \\ln 2 = 10\\times 10^3 \\times 0.1\\times 10^{-6}\\ln 2 = 1\\ln 2\\text{ ms} \\approx 0.70\\text{ ms}\\;(\\text{精确 }0.693\\text{ ms})$$\n2. **放电时间 $t_{PL}$**（$u_C(0_+)=4\\text{ V},\\ u_C(t)=2\\text{ V},\\ u_C(\\infty)=0\\text{ V}$）：\n   $$t_{PL} = R_2 C \\ln\\frac{0 - 4}{0 - 2} = R_2 C \\ln 2 = 30\\times 10^3 \\times 0.1\\times 10^{-6}\\ln 2 = 3\\ln 2\\text{ ms} \\approx 2.10\\text{ ms}\\;(\\text{精确 }2.079\\text{ ms})$$\n3. **周期 $T$**：\n   $$T = t_{PH} + t_{PL} = (R_1 + R_2)C\\ln 2 = 4\\ln 2\\text{ ms} \\approx 2.80\\text{ ms}\\;(\\text{精确 }2.773\\text{ ms})$$\n4. **占空比 $q$ 与机理**：\n   $$q = \\frac{R_1}{R_1 + R_2} = \\frac{10}{10 + 30} = 25\\%$$\n   普通 555 充电经 $R_1+R_2$、放电经 $R_2$ 导致 $q$ 必大于 $50\\%$；加导向二极管后充放电通路完全解耦，取 $R_1 < R_2$ 即可实现 $q < 50\\%$。"
    },
    {
      "id": "sim-d-26",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 设计 1",
      "number": "设计 1",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 15,
      "kps": [
        "19"
      ],
      "stem": "某水厂有 4 台水泵（状态变量 $A, B, C, D$，`1` 表示运行，`0` 表示停机），要求当且仅当**恰好有 2 台或 3 台水泵运行**时正常指示灯 $F = 1$，否则 $F = 0$。试用 8 选 1 数据选择器 74LS151 设计该电路：\n（1）写出 $F(A,B,C,D)$ 的最小项表达式；\n（2）选 $A, B, C$ 接 74LS151 地址端 $A_2, A_1, A_0$，推导数据输入端 $D_0 \\sim D_7$（用 `0`、`1`、$D$、$\\overline{D}$ 表示）；\n（3）说明使能端 $\\overline{S}$ 及外围门接法。",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **最小项表达式**（4 变量中恰有 2 个或 3 个 `1`）：\n   $$F(A,B,C,D) = \\sum m(3, 5, 6, 7, 9, 10, 11, 12, 13, 14)$$\n2. **数据输入端 $D_0 \\sim D_7$ 推导**（令 $A_2A_1A_0 = ABC$）：\n   - $ABC=000$（0 台）：最多 1 台 $\\Rightarrow D_0 = 0$\n   - $ABC=001$（1 台）：需 $D=1$ 凑 2 台 $\\Rightarrow D_1 = D$\n   - $ABC=010$（1 台）：$\\Rightarrow D_2 = D$\n   - $ABC=011$（2 台）：$D=0/1$ 为 2 或 3 台均满足 $\\Rightarrow D_3 = 1$\n   - $ABC=100$（1 台）：$\\Rightarrow D_4 = D$\n   - $ABC=101$（2 台）：$\\Rightarrow D_5 = 1$\n   - $ABC=110$（2 台）：$\\Rightarrow D_6 = 1$\n   - $ABC=111$（3 台）：仅 $D=0$ 满足（全开 4 台不满足）$\\Rightarrow D_7 = \\overline{D}$\n3. **连线方案**：使能端 $\\overline{S}$ 接地（低有效），$D_7$ 经 1 个反相器接 $D$，其余按上式接电源、地或 $D$，输出 $Y$ 即为 $F$。"
    },
    {
      "id": "sim-d-27",
      "paper": "sim-d",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 D · 设计 2",
      "number": "设计 2",
      "type": "综合大题",
      "chapter": "lecture",
      "points": 15,
      "kps": [
        "34",
        "35"
      ],
      "stem": "开放顶层设计：「教室智能节能照明与无人延时熄灯控制系统」——教室光线较暗且有人进入时自动开灯，人离开后延时一段时间（如 60 s）自动熄灯以节能并减少灯具频繁开关。请完成：\n（1）需求分析（至少 3 项功能与非功能需求）；\n（2）提出光照阈值、无人延时、防误触等关键指标并说明依据；\n（3）画出系统结构框图；\n（4）给出器件选型思路与低成本实现方案（重点说明为何用施密特触发器即可替代昂贵 ADC）。",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **需求分析**：功能需求——① 暗光+有人自动开灯（白天强光不开）；② 无人后延时 60 s 熄灯，期间再检测到人则续期不断电；③ 支持手动强制覆写。非功能需求——① 抗黄昏临界光强闪烁与瞬间干扰；② 低成本、低静态功耗；③ 强弱电隔离安全可靠。\n2. **关键指标与依据**：光照开启阈值 `100～150 lux`（配 $\\ge 20\\%$ 回差防黄昏抖动）；延时时间 `60 s ± 10%`（避免短时静止即断电又不浪费电）；开灯响应 $\\le 0.5\\text{ s}$。\n3. **系统结构框图**：\n```text\n[光敏电阻分压] ─► [施密特触发器(双阈值抗抖)] ──┐\n                                                 ├─► [与门组合决策] ─► [可重触发单稳态(60s)] ─► [光耦继电器] ─► [照明灯]\n[人体红外PIR]  ─► [信号整形] ────────────────────┘\n```\n4. **器件选型与低成本优势**：光照判断仅需区分“暗/亮”二值而非精确照度数值，用几毛钱的 **74HC14 / 555 施密特触发器** 即可把缓慢模拟电压直接整形成干净数字量并自带回差抗干扰，省去昂贵 ADC 与微处理器；后级配 **CD4538 可重触发单稳态**（有人活动即重新计时）与光耦继电器即可高性价比稳定运行。"
    },
    {
      "id": "sim-e-01",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 单选 1",
      "number": "单选 1",
      "type": "单选题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "02"
      ],
      "stem": "两个 8 位二进制补码数 `01010110` 与 `01001011` 相加，关于运算结果的说法正确的是（　）。",
      "options": [
        "结果为正数，无溢出",
        "结果为负数，无溢出",
        "发生正溢出，结果错误",
        "发生负溢出，结果错误"
      ],
      "correct": 2,
      "solution": "**答案**：**C**\n\n**解析**：两数分别为 $+86$ 与 $+75$，和为 $+161 > +127$，两正数相加符号位变 `1`，发生正溢出。"
    },
    {
      "id": "sim-e-02",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 单选 2",
      "number": "单选 2",
      "type": "单选题",
      "chapter": "ch2",
      "points": 2,
      "kps": [
        "09"
      ],
      "stem": "在 4 变量卡诺图中，四个顶角方格 $m_0, m_2, m_8, m_{10}$ 利用循环相邻性合并后得到的最简乘积项是（　）。",
      "options": [
        "$\\overline{A}\\overline{C}$",
        "$\\overline{B}\\overline{D}$",
        "$\\overline{A}\\overline{D}$",
        "$BD$"
      ],
      "correct": 1,
      "solution": "**答案**：**B**\n\n**解析**：`0000, 0010, 1000, 1010` 四个顶角共同不变位为 $B=0, D=0$，合并得 $\\overline{B}\\overline{D}$。"
    },
    {
      "id": "sim-e-03",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 单选 3",
      "number": "单选 3",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "14"
      ],
      "stem": "三态输出门（TSL）处于禁止（使能无效）状态时，其输出端对外呈现（　）。",
      "options": [
        "逻辑高电平 `1`",
        "逻辑低电平 `0`",
        "高阻态（悬空/开路）",
        "短路状态"
      ],
      "correct": 2,
      "solution": "**答案**：**C**"
    },
    {
      "id": "sim-e-04",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 单选 4",
      "number": "单选 4",
      "type": "单选题",
      "chapter": "ch3",
      "points": 2,
      "kps": [
        "14",
        "15"
      ],
      "stem": "下列器件中，天然支持双向传输且可同时传输模拟信号和数字信号的是（　）。",
      "options": [
        "TTL 与非门",
        "OC 门",
        "CMOS 传输门",
        "施密特触发器"
      ],
      "correct": 2,
      "solution": "**答案**：**C**"
    },
    {
      "id": "sim-e-05",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 单选 5",
      "number": "单选 5",
      "type": "单选题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "20",
        "03"
      ],
      "stem": "利用 4 位超前进位加法器 74LS283 将 8421 BCD 码（接 $A_3\\sim A_0$）转换为余 3 码时，$B_3B_2B_1B_0$ 和低位进位 $C_0$ 应接为（　）。",
      "options": [
        "`0011`, `0`",
        "`0011`, `1`",
        "`0110`, `0`",
        "`0001`, `1`"
      ],
      "correct": 0,
      "solution": "**答案**：**A**\n\n**解析**：余 3 码等于 8421 BCD 码加 3（`0011`），故 $B = 0011, C_0 = 0$。"
    },
    {
      "id": "sim-e-06",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 单选 6",
      "number": "单选 6",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "38"
      ],
      "stem": "已知某 8 位倒 T 型 $R\\text{-}2R$ DAC（$R_f = R$，$V_{REF} = -10.24\\text{ V}$），当输入数字量为 `01000000` 时，模拟输出电压 $v_O$ 为（　）。",
      "options": [
        "$-2.56\\text{ V}$",
        "$+2.56\\text{ V}$",
        "$+5.12\\text{ V}$",
        "$-5.12\\text{ V}$"
      ],
      "correct": 1,
      "solution": "**答案**：**B**\n\n**解析**：$(01000000)_2 = 64$，$v_O = -\\dfrac{-10.24}{256}\\times 64 = +2.56\\text{ V}$（反相运放配负参考电压得正输出）。"
    },
    {
      "id": "sim-e-07",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 单选 7",
      "number": "单选 7",
      "type": "单选题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "38",
        "39",
        "40"
      ],
      "stem": "关于影响 AD/DA 转换器性能指标的因素，下列说法错误的是（　）。",
      "options": [
        "基准电压 $V_{REF}$ 的漂移会直接影响转换精度",
        "电阻网络阻值误差与开关导通压降会引入非线性误差",
        "位数越多量化误差越小，但电路规模或转换时间通常会增加",
        "提高输入模拟信号频率可提高双积分型 ADC 的精度"
      ],
      "correct": 3,
      "solution": "**答案**：**D**\n\n**解析**：双积分型 ADC 适用于直流/低频高精度测量，输入信号频率过高会破坏积分平均特性导致误差增大。"
    },
    {
      "id": "sim-e-08",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 单选 8",
      "number": "单选 8",
      "type": "单选题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "29"
      ],
      "stem": "用下降沿触发的 $T'$ 触发器级联构成异步二进制加法计数器，高位触发器的时钟端 $CP$ 应接低位触发器的（　）。",
      "options": [
        "$Q$ 端",
        "$\\overline{Q}$ 端",
        "$D$ 端",
        "外部公共 $CP$"
      ],
      "correct": 0,
      "solution": "**答案**：**A**\n\n**解析**：二进制加计数低位由 `1→0`（$Q$ 下降沿）产生进位，故下降沿触发器直接用低位 $Q$ 接高位 $CP$（若是上升沿触发器则接 $\\overline{Q}$）。"
    },
    {
      "id": "sim-e-09",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 单选 9",
      "number": "单选 9",
      "type": "单选题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "下列 Verilog 代码片段中，综合后最容易产生非预期锁存器（Latch）的是（　）。",
      "options": [
        "`assign y = sel ? a : b;`",
        "`always @(*) if (sel) y = a; else y = b;`",
        "`always @(*) if (sel) y = a;`",
        "`always @(posedge clk) if (en) q <= d;`"
      ],
      "correct": 2,
      "solution": "**答案**：**C**\n\n**解析**：组合过程块 `always @(*)` 中 `if` 缺少 `else`，`sel=0` 时隐含保持原值从而推断出锁存器。"
    },
    {
      "id": "sim-e-10",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 单选 10",
      "number": "单选 10",
      "type": "单选题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "35",
        "36"
      ],
      "stem": "下列应用中，通常不由单稳态触发器完成的是（　）。",
      "options": [
        "定时与脉冲延时",
        "窄脉冲展宽整形",
        "开关按键消抖",
        "无需外触发连续产生周期时钟方波"
      ],
      "correct": 3,
      "solution": "**答案**：**D**\n\n**解析**：无需外触发连续自激产生周期方波是多谐振荡器的典型用途。"
    },
    {
      "id": "sim-e-11",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 填空 1",
      "number": "填空 1",
      "type": "填空题",
      "chapter": "ch1",
      "points": 2,
      "kps": [
        "02"
      ],
      "stem": "已知某 8 位有符号数的补码为 `11010110`，其对应的十进制真值为 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`-42`\n\n**解析**：符号位 `1` 表示负数，除符号位外按位取反加 1：`0101001 + 1 = 0101010 = 42`，故真值为 `-42`。"
    },
    {
      "id": "sim-e-12",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 填空 2",
      "number": "填空 2",
      "type": "填空题",
      "chapter": "ch4",
      "points": 2,
      "kps": [
        "05",
        "17"
      ],
      "stem": "三开关独立控制一盏楼梯灯（任意拨动一个开关都改变灯的亮灭），最简逻辑表达式为 $F =$ ______，用基本门最少只需 ______ 个两输入异或门即可实现。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$A\\oplus B\\oplus C$；`2`"
    },
    {
      "id": "sim-e-13",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 填空 3",
      "number": "填空 3",
      "type": "填空题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "38"
      ],
      "stem": "4 位权电阻型 DAC 若最高位权电阻阻值为 $R$，则最低位权电阻阻值为 ______（用 $R$ 表示）。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$8R$（一般 $n$ 位为 $2^{n-1}R$）"
    },
    {
      "id": "sim-e-14",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 填空 4",
      "number": "填空 4",
      "type": "填空题",
      "chapter": "ch8",
      "points": 2,
      "kps": [
        "39"
      ],
      "stem": "某 8 位并行比较型 ADC 采用四舍五入量化法（量化单位 $\\Delta = \\dfrac{2}{511}V_{REF}$），其最大量化误差为 ______（用 $V_{REF}$ 表示）。",
      "options": [],
      "correct": null,
      "solution": "**答案**：$\\pm\\dfrac{1}{511}V_{REF}$（即 $\\pm\\dfrac{1}{2}\\text{LSB}$）"
    },
    {
      "id": "sim-e-15",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 填空 5",
      "number": "填空 5",
      "type": "填空题",
      "chapter": "ch5",
      "points": 2,
      "kps": [
        "25",
        "26"
      ],
      "stem": "用 $1\\text{K} \\times 4\\text{ bit}$ 的 RAM 芯片扩展为 $8\\text{K} \\times 8\\text{ bit}$ 的存储系统，共需 ______ 片芯片，至少需要 ______ 根外部地址线。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`16`；`13`\n\n**解析**：片数 $= \\dfrac{8\\text{K}}{1\\text{K}}\\times\\dfrac{8}{4} = 16$；$8\\text{K} = 2^{13}$，需 13 根地址线。"
    },
    {
      "id": "sim-e-16",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 填空 6",
      "number": "填空 6",
      "type": "填空题",
      "chapter": "ch7",
      "points": 2,
      "kps": [
        "36"
      ],
      "stem": "555 定时器的第 4 脚（$\\overline{RST}$）为 ______ 电平有效直接复位端，正常不使用复位功能时应接 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`低`；$V_{CC}$（高电平）"
    },
    {
      "id": "sim-e-17",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 填空 7",
      "number": "填空 7",
      "type": "填空题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "31"
      ],
      "stem": "将两片 74LS161 同步级联构成模 256 计数器时，低位片的进位输出端 $RCO$（$C$）应接高位片的 ______ 端。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`EP 和 ET`"
    },
    {
      "id": "sim-e-18",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 填空 8",
      "number": "填空 8",
      "type": "填空题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "41"
      ],
      "stem": "Verilog 硬件描述语言的三种经典描述方式分别是 ______、______ 和行为描述。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`数据流描述`；`结构化（门级）描述`"
    },
    {
      "id": "sim-e-19",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 填空 9",
      "number": "填空 9",
      "type": "填空题",
      "chapter": "verilog",
      "points": 2,
      "kps": [
        "25",
        "41"
      ],
      "stem": "若用 Verilog 描述一个容量为 $256 \\times 8\\text{ bit}$ 的 ROM 存储阵列，其声明语句应写为 `reg [7:0] rom [____:0];`。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`255`（下标 `255:0` 共 256 个单元）"
    },
    {
      "id": "sim-e-20",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 填空 10",
      "number": "填空 10",
      "type": "填空题",
      "chapter": "ch6",
      "points": 2,
      "kps": [
        "28",
        "33"
      ],
      "stem": "用边沿触发器自行设计一个同步 5 进制计数器，至少需要 ______ 个触发器，会产生 ______ 个无效状态，设计后必须验证电路能否 ______。",
      "options": [],
      "correct": null,
      "solution": "**答案**：`3`；`3`（$2^3 - 5 = 3$）；`自启动`"
    },
    {
      "id": "sim-e-21",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 简答 1",
      "number": "简答 1",
      "type": "简答题",
      "chapter": "ch8",
      "points": 5,
      "kps": [
        "38",
        "39",
        "40"
      ],
      "stem": "**比较权电阻型、倒 T 型（$R\\text{-}2R$）和权电流型三类 DAC 的特点，并简述影响 AD/DA 转换速度与精度的主要因素。**",
      "options": [],
      "correct": null,
      "solution": "**参考要点（分点给分）**：\n1. **三类 DAC 对比**：\n   - **权电阻型**：结构简单但阻值跨度 $2^{n-1}$ 倍，高位难精确集成；\n   - **倒 T 型（$R\\text{-}2R$）**：仅需 $R, 2R$ 两种电阻便于集成，支路电流恒定、速度快；\n   - **权电流型**：用恒流源消除开关压降误差，精度更高。\n2. **速度与精度影响因素**：\n   - **精度**：取决于位数（量化误差）、参考电压 $V_{REF}$ 稳定度、电阻匹配/非线性误差与环境噪声；\n   - **速度**：取决于转换架构（并行最快、逐次居中、双积分最慢）、时钟频率以及运放/比较器建立时间。"
    },
    {
      "id": "sim-e-22",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 简答 2",
      "number": "简答 2",
      "type": "简答题",
      "chapter": "ch4",
      "points": 5,
      "kps": [
        "20"
      ],
      "stem": "**简述串行进位加法器与超前进位加法器的工作原理差异，并说明在数字系统中如何评估组合逻辑电路的运行速度。**",
      "options": [],
      "correct": null,
      "solution": "**参考要点（分点给分）**：\n1. **串行进位加法器**：低位进位输出逐级串接至高位进位输入，硬件简单但进位延迟随位数线性累加、运算速度慢。\n2. **超前进位加法器**：利用进位生成项 $G_i=A_iB_i$ 与传递项 $P_i=A_i\\oplus B_i$ 并行直接算出各级进位，延时恒定、速度快，代价是门扇入与硬件复杂度增加。\n3. **速度评估依据**：以输入到输出的**最长路径（关键路径）上各级逻辑门传输延迟之和**评估，关键路径延时越短，最高工作频率越高。"
    },
    {
      "id": "sim-e-23",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 分析 1",
      "number": "分析 1",
      "type": "综合大题",
      "chapter": "ch4",
      "points": 6,
      "kps": [
        "20",
        "02"
      ],
      "stem": "将 4 位数 $A_3A_2A_1A_0$ 直接接 4 位超前进位加法器 74LS283 的 $A$ 端；将 $B_3B_2B_1B_0$ 分别经 4 个两输入异或门（另一端共用控制信号 $M$）接 74LS283 的 $B$ 端；同时令低位进位 $C_0 = M$。要求：\n（1）分析 $M = 0$ 与 $M = 1$ 时该电路分别实现的算术运算功能；\n（2）当 $M = 1$、$A_3A_2A_1A_0 = 1010$、$B_3B_2B_1B_0 = 0110$ 时，写出和输出 $S_3S_2S_1S_0$ 与进位 $C_4$ 的值并验证其十进制含义。",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **可控加减法原理**：\n   - $M = 0$ 时，$B_i \\oplus 0 = B_i$ 且 $C_0 = 0$，实现 **4 位二进制加法 $S = A + B$**；\n   - $M = 1$ 时，$B_i \\oplus 1 = \\overline{B_i}$ 且 $C_0 = 1$，实现 **4 位二进制补码减法 $A + \\overline{B} + 1 = A - B$**。\n2. **代入验证**：$M=1$、$A = 1010\\;(10)$、$B = 0110\\;(6)$ 时 $\\overline{B} = 1001\\;(9)$，相加 $1010 + 1001 + 1 = 1\\,0100$，故 **$S_3S_2S_1S_0 = 0100$（十进制 4）**、**$C_4 = 1$**（无符号减法中 $C_4=1$ 表示无借位，差为正数 $10 - 6 = 4$）。"
    },
    {
      "id": "sim-e-24",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 分析 2",
      "number": "分析 2",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 7,
      "kps": [
        "29"
      ],
      "stem": "由两个**下降沿触发**的 D 触发器构成异步计数器：$FF_0$ 的时钟 $CP_0 = CP$、$D_0 = \\overline{Q_0}$；$FF_1$ 的时钟 $CP_1 = Q_0$、$D_1 = \\overline{Q_1}$；两触发器低有效异步清零端共用与非门输出 $\\overline{R_D} = \\overline{Q_1 Q_0}$。要求：\n（1）写出时钟方程、驱动方程和有效沿到来时的次态逻辑；\n（2）画出完整状态转移图（标明过渡态），指出该电路是几进制异步计数器及能否自启动；\n（3）说明初态 `00` 起 5 个 $CP$ 周期内 $Q_0, Q_1$ 的变化规律及过渡态尖峰出现的时刻。",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **方程**：时钟方程 $CP_0 = CP\\downarrow$、$CP_1 = Q_0\\downarrow$；驱动方程 $D_0 = \\overline{Q_0}$、$D_1 = \\overline{Q_1}$；各自有效下降沿到来时翻转 $Q_0^*=\\overline{Q_0}$、$Q_1^*=\\overline{Q_1}$；异步清零 $\\overline{R_D} = \\overline{Q_1 Q_0}$。\n2. **状态转移与结论**：`00 → 01 → 10 → (11 过渡态，瞬间异步清零) → 00`，故为 **异步模 3（三进制）加法计数器**；4 个状态全覆盖且 `11` 立即归 `00`，**能自启动**。\n3. **前 5 拍变化规律**：初态 `00` → 第 1 下降沿 `01` → 第 2 下降沿 `10` → 第 3 下降沿 $Q_0$ 跳 `1` 瞬间出现 `11`（极窄正尖峰毛刺）随即被 $\\overline{R_D}=0$ 立即清回 `00` → 第 4 下降沿 `01` → 第 5 下降沿 `10`。"
    },
    {
      "id": "sim-e-25",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 分析 3",
      "number": "分析 3",
      "type": "综合大题",
      "chapter": "verilog",
      "points": 7,
      "kps": [
        "41"
      ],
      "stem": "阅读以下 3 段 Verilog 代码，回答问题：\n（1）分别指出片段 A、B、C 综合生成的硬件电路类型；\n（2）为什么片段 B 与片段 C 都没有写 `else`，但片段 B 属于组合设计隐患、片段 C 却是标准规范写法？\n（3）给出修改片段 B 以消除隐患的两种规范方法。\n\n```verilog\n// 片段 A\nalways @(*) begin\n  if (sel) y = a;\n  else     y = b;\nend\n\n// 片段 B\nalways @(*) begin\n  if (sel) y = a;\nend\n\n// 片段 C\nalways @(posedge clk) begin\n  if (en) q <= d;\nend\n```",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **综合电路类型**：\n   - 片段 A：**2 选 1 组合数据选择器**；\n   - 片段 B：**电平敏感 D 锁存器（Latch）**；\n   - 片段 C：**带高有效使能端的上升沿 D 触发器**。\n2. **差异原因**：片段 B 处于组合块 `always @(*)` 中，缺少 `else` 使 `sel=0` 时必须记忆原态从而意外综合出电平敏感锁存器，易引入毛刺透传与时序分析困难；片段 C 处于时钟边沿块 `always @(posedge clk)` 中，缺少 `else` 表示 `en=0` 时在时钟沿保持原态，正是同步带使能寄存器的标准写法。\n3. **消除片段 B 锁存器的两种方法**：① 补全 `else y = b;`（或默认 `else y = 1'b0;`）；② 在 `always @(*)` 块首部先赋默认值 `y = 1'b0;` 再写 `if (sel) y = a;`。"
    },
    {
      "id": "sim-e-26",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 设计 1",
      "number": "设计 1",
      "type": "综合大题",
      "chapter": "ch6",
      "points": 15,
      "kps": [
        "30"
      ],
      "stem": "试用一片 74LS161 和少量基本门电路设计一个可控模 6 / 模 10 同步计数器：控制端 $M = 0$ 时工作在**模 6（`0000～0101`）**，$M = 1$ 时工作在**模 10（`0000～1001`）**，均采用**同步置数法**（无短暂过渡态）。完成：\n（1）分别写出 $M = 0$ 与 $M = 1$ 时的末态检测条件；\n（2）综合并化简统一的同步置数端 $\\overline{LD}$ 逻辑表达式；\n（3）说明 `!CR`、`EP`、`ET` 及预置端 $D_3\\sim D_0$ 的接法；\n（4）分别证明 $M = 0$ 与 $M = 1$ 两种模式下电路均能自启动。",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **末态检测条件**：\n   - $M = 0$（模 6，末态 `0101`）：在 `0～5` 中首次满足 $Q_2 Q_0 = 1$；\n   - $M = 1$（模 10，末态 `1001`）：在 `0～9` 中首次满足 $Q_3 Q_0 = 1$。\n2. **统一 $\\overline{LD}$ 逻辑**：\n   $$\\overline{LD} = \\overline{\\overline{M}\\,Q_2 Q_0 + M\\,Q_3 Q_0} = \\overline{Q_0(\\overline{M}\\,Q_2 + M\\,Q_3)}$$\n3. **其余控制端**：`!CR = 1`、`EP = ET = 1`，预置数据端 $D_3D_2D_1D_0 = 0000$（全接地）。\n4. **双模式自启动证明**：\n   - $M = 0$ 时 $\\overline{LD} = \\overline{Q_2Q_0}$：无效态 `6→7`、`8～12→13`、`14→15` 均命中 $Q_2Q_0=1$ 而在下一拍同步置入 `0000`；\n   - $M = 1$ 时 $\\overline{LD} = \\overline{Q_3Q_0}$：无效态 `10→11`、`12→13`、`14→15` 均命中 $Q_3Q_0=1$ 而在下一拍同步置入 `0000`；\n   故两种模式下电路**均完全能够自启动**。"
    },
    {
      "id": "sim-e-27",
      "paper": "sim-e",
      "sourceGroup": "mock",
      "source": "期末模拟测试题 E · 设计 2",
      "number": "设计 2",
      "type": "综合大题",
      "chapter": "lecture",
      "points": 15,
      "kps": [
        "39",
        "40"
      ],
      "stem": "开放顶层设计：「智能鱼缸水质与水温自动监测报警装置」——持续监测鱼缸水温（$0\\sim 50^\\circ\\text{C}$）与水质浊度/pH，实时数字显示，超限时声光报警并联动加热棒/换水泵。请完成：\n（1）需求分析（至少 3 项功能与非功能需求）；\n（2）提出温度分辨率（如 $0.1^\\circ\\text{C}$）、采样率、ADC 位数等关键指标并说明依据；\n（3）画出系统结构框图；\n（4）给出器件选型思路与实现方案（重点说明针对缓变模拟量为何选双积分或逐次逼近型 ADC 而非并联比较型 ADC）。",
      "options": [],
      "correct": null,
      "solution": "**参考解答**：\n1. **需求分析**：功能需求——① 周期采集水温、浊度、pH 并轮显/分显；② 可设上下限阈值（如 $22\\sim 28^\\circ\\text{C}$）；③ 越限时声光报警并联动启停加热棒/换水泵。非功能需求——① 防水绝缘防漏电；② 强抗 50 Hz 市电与水泵电机干扰；③ 长期连续低功耗稳定工作。\n2. **关键指标与依据**：温度量程 $0\\sim 50^\\circ\\text{C}$、分辨率 $0.1^\\circ\\text{C}$ 需 $\\ge 500$ 级（$2^9=512$），考虑余量选 **12 位 ADC**；水温水质属极缓变信号，采样率 **$1\\text{ Hz}$** 远超奈奎斯特下限；控制带回差防加热棒频繁通断。\n3. **系统结构框图**：\n```text\n[温度/浊度/pH传感器] ─► [放大与低通调理] ─► [多路模拟开关CD4051] ─► [双积分/逐次逼近ADC]\n                                                                            │\n[加热棒/换水泵继电器] ◄─ [回差控制与声光报警] ◄─ [数字处理与阈值比较] ◄───────┘\n                                                       │\n                                                       ▼\n                                                [数码管/LCD显示]\n```\n4. **器件选型与 ADC 权衡**：鱼缸物理量变化极慢但现场存在 50 Hz 工频与水泵电磁干扰，**不宜选用高成本高功耗的并联比较型 ADC**；优先选用 **双积分型 ADC**（天然抵消 $R,C$ 漂移并强抑制 50 Hz 干扰、精度极高）或 **12 位逐次逼近型 ADC**（精度/速度/成本均衡），后端配 FPGA/微控制器完成数字滤波、显示驱动与光耦继电器控制。"
    }
  ]
};
