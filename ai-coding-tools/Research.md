---
项目：AI Coding 工具竞品分析
阶段：研究
版本：v1
日期：2026-03-15
---

# AI Coding 工具全景竞品研究报告

## 研究概述

本报告对 2025-2026 年 AI Coding 工具市场进行全景式竞品研究，覆盖六大核心产品（Claude Code、Cursor、OpenCode、OpenClaw、OpenAI Codex CLI、Google 系产品），并延伸至 Windsurf、GitHub Copilot、AWS Kiro 等关键玩家。研究维度涵盖产品定位、特色能力、市场数据、商业模式与发展趋势。

**研究方法**：多轮网络搜索，交叉验证官方数据、行业报告、媒体分析和社区讨论。数据截至 2026 年 3 月 15 日。

**市场大背景**：AI 编码工具市场在 2025 年达到 73.7 亿美元，预计 2032 年达 301 亿美元（CAGR 27.1%）。2026 年初，95% 的开发者每周使用 AI 工具，75% 的编码工作由 AI 辅助完成。市场已从「自动补全时代」（2022-2024）经历「Agent 辅助时代」（2024-2025），进入「Agent-First 时代」（2026）。

---

## 产品全景地图

AI Coding 工具按交互形态可分为三大阵营：

```
┌─────────────────────────────────────────────────────────────────┐
│                    AI Coding 工具产品图谱                        │
├───────────────┬──────────────────┬──────────────────────────────┤
│  终端 Agent    │  AI-Native IDE   │  平台/插件/云端 Agent         │
│  (CLI-First)  │  (Editor-First)  │  (Platform-Integrated)       │
├───────────────┼──────────────────┼──────────────────────────────┤
│ Claude Code   │ Cursor           │ GitHub Copilot               │
│ OpenAI Codex  │ Windsurf         │ Google Jules (云端异步)       │
│ OpenCode      │ Google Antigravity│ AWS Kiro Autonomous Agent   │
│               │ AWS Kiro (IDE)   │ Gemini Code Assist (插件)    │
├───────────────┼──────────────────┼──────────────────────────────┤
│  哲学：委派    │  哲学：沉浸       │  哲学：集成                   │
│  "去做这件事"  │  "和我一起写"     │  "融入现有工作流"             │
└───────────────┴──────────────────┴──────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  跨界物种                                                        │
│  OpenClaw — 自主 AI 助手（通过消息平台交互，非专属编码工具）         │
└─────────────────────────────────────────────────────────────────┘
```

---

## 竞品深度分析

### 1. Claude Code（Anthropic）

#### 产品定位
- **类型**：终端原生 AI 编码 Agent
- **目标用户**：高级开发者、全栈工程师、需要深度代码理解和自主执行的专业团队
- **使用场景**：大型代码库重构、多文件编辑、复杂 bug 修复、自动化开发任务
- **差异化主张**：「不是建议，而是执行」——给出指令后，Agent 自主读取文件、编写代码、运行命令、执行测试、提交 git，全链路自主完成

#### 特色能力
- **最强推理模型**：基于 Claude Opus 4.6，SWE-bench 得分 80.8%，1M token 上下文窗口
- **Agent Teams（多智能体协作）**：可 spawn 多个 Agent 并行工作，由 lead agent 协调、分配子任务、合并结果
- **CLAUDE.md 项目记忆**：通过项目级 markdown 文件设定编码规范、架构决策、偏好库，实现跨会话持久化
- **MCP（Model Context Protocol）**：开放标准，可连接 Google Drive、Jira、Slack 等外部数据源
- **Unix 哲学可组合性**：可 pipe 日志、在 CI 中运行、与其他工具链式组合
- **多环境支持**：终端 CLI、VS Code 扩展、桌面应用、浏览器（2025年10月上线 Web 版）
- **SDK 与插件体系**：支持自定义 Agent 开发，Skills 系统扩展能力
- **Token 效率**：独立测试显示，相同任务 Claude Code 使用的 token 量仅为 Cursor 的 1/5.5

#### 市场数据
- **收入**：Claude Code 年化收入超 25 亿美元（2026年初），较年初翻倍，占 Anthropic 企业支出的 50% 以上（来源：Business of Apps, Sacra, 2026年3月）
- **用户**：周活用户自 2026 年 1 月以来翻倍（具体数字未公开）
- **Anthropic 整体**：Series G 公告时（2026年2月）run-rate 收入为 140 亿美元，2026 年 3 月初升至约 190 亿美元（来源：Sacra, 2026年3月）；估值 3800 亿美元（2026年2月 Series G）
- **企业渗透**：Fortune 10 中 8 家、Fortune 100 中 70% 使用 Claude；Deloitte 47 万员工部署、Cognizant 35 万员工配备
- **开发者偏好**：46% 的开发者将 Claude Code 评为「最喜爱」的 AI 编码工具（2026年初调研）
- **标志性客户**：Microsoft 内部工程团队广泛采用 Claude Code（即便 Microsoft 自家销售 GitHub Copilot）

#### 商业模式
| 方案 | 价格 | 说明 |
|------|------|------|
| Pro | $20/月（年付约 $17/月） | 个人开发者 |
| Max | $100+/月 | 重度使用者 |
| Team 标准席位 | $25/用户/月（年付） | 团队 |
| Team 高级席位 | $150/用户/月 | 含 Claude Code 开发环境 |
| API 按量付费 | $30/$150 per M tokens（输入/输出） | 消费型计费 |
| Prompt Caching | 节省 90% | 重复上下文缓存 |
| Batch API | 5 折 | 批量任务 |

#### 发展趋势
- Cowork（2026年1月）：Claude Code for 通用计算，面向非开发者用户
- Anthropic 正准备 2026 年 IPO
- Agent Teams 和 SDK 持续迭代，向平台化方向演进
- 在企业市场对 ChatGPT 形成实质性竞争：79% 的 OpenAI 付费客户同时付费使用 Anthropic

---

### 2. Cursor（Anysphere）

#### 产品定位
- **类型**：AI-Native IDE（VS Code 深度 fork）
- **目标用户**：追求极致编码体验的全栈开发者、重度 IDE 用户
- **使用场景**：日常编码、多文件编辑、代码审查、快速原型
- **差异化主张**：「编辑器和 AI 是同一个东西」——AI 深度嵌入编辑器的每一层，而非外挂插件

#### 特色能力
- **Composer（多文件编辑）**：描述跨多文件的变更，Cursor 自主执行
- **Tab（智能补全）**：后台预测输入，号称「魔法般精准的自动补全」
- **Agent Mode**：处理复杂多文件任务的全自主模式
- **Mission Control**：类似 macOS Expose 的多 Agent 网格视图界面，同时管理多个 Agent 工作流
- **Visual Editor**（2025年底）：拖拽 Web 应用元素，「指哪打哪」式 UI 交互
- **Bugbot**：集成 GitHub，PR 创建时自动发现问题并生成补丁
- **Codebase Indexing**：将项目文件拆分为语义块（函数、类、逻辑块），生成向量嵌入用于语义搜索
- **多模型支持**：在同一界面切换 Claude、GPT-4、Gemini 等模型
- **Privacy Mode**：代码不被存储或用于模型训练
- **Background Agents**：后台自主 Agent，无需等待

#### 市场数据
- **ARR**：超 20 亿美元（2026年3月，Bloomberg），3 个月内翻倍，14 个月内从 1 亿增至 20 亿——史上增长最快的 SaaS 公司（来源：TechCrunch, Bloomberg, 2026年3月）
- **用户**：700 万+ 月活用户、100 万+ 日活、5 万+ 付费团队（来源：Bloomberg/TechCrunch, 2026年3月）
- **估值**：293 亿美元（2025年11月 Series D，融资 23 亿美元）
- **总融资**：33 亿美元（Accel, Coatue, Thrive Capital, a16z, Google, NVIDIA）
- **企业渗透**：Fortune 500 中超半数使用 Cursor，NVIDIA 3 万+ 开发者使用，企业收入占比约 60%
- **市场份额**：付费 AI 编码工具中约 18%（来源：行业分析）
- **开发者偏好**：19%「最喜爱」评分，排名第二

#### 商业模式
| 方案 | 价格 | 说明 |
|------|------|------|
| Hobby | 免费 | 基础功能 |
| Pro | $20/月（年付 $16/月） | 核心开发者 |
| Pro+ | $60/月 | 增强使用量 |
| Ultra | $200/月 | 重度用户 |
| Business | $40/用户/月（年付 $32） | 团队版 |

**定价争议（2025年6月）**：从固定 500 次请求模型转为 credit 积分制，实际月请求量从 500 降至约 225 次（同价 $20）。CEO 公开道歉，部分用户迁移至 Windsurf。有团队报告 $7000 年订阅一天消耗完。重度用户日超额 $10-20。

#### 发展趋势
- 正从「个人开发者工具」向「企业开发平台」转型，企业收入占比 60%+
- Background Agents、Mission Control 等功能持续加码 Agent 能力
- 预计 2027-2028 年 IPO，估值可能达 800-1500 亿美元
- 主要威胁：Claude Code 在个人/小团队市场的侵蚀，GitHub Copilot 在企业端的分发优势

---

### 3. OpenCode（SST / Anomaly）

#### 产品定位
- **类型**：开源终端 AI 编码 Agent
- **目标用户**：偏好终端工作流、重视隐私和 provider 自主权的开发者
- **使用场景**：终端编码、多 provider 切换、隐私敏感环境、自托管场景
- **差异化主张**：「不锁定任何 provider 的开源编码 Agent」——100% 免费开源，支持 75+ LLM provider

#### 特色能力
- **Provider 无关**：支持 OpenAI、Anthropic Claude、Google Gemini、AWS Bedrock、Groq、Azure OpenAI、OpenRouter 等 75+ provider
- **交互式 TUI**：基于 Bubble Tea 构建，流畅的终端 UI 体验，Vim 风格编辑器
- **客户端/服务端架构**：可在本地运行同时通过移动 App 远程驱动
- **内置双 Agent**：Build（默认，全权限开发 Agent）和 Plan（只读分析/代码探索 Agent），Tab 键切换
- **LSP 集成**：语言服务器协议支持，提供代码智能
- **SQLite 持久化**：会话管理和文件变更追踪
- **零隐私风险**：不存储代码或上下文数据
- **多平台安装**：curl、npm、brew、scoop、choco、pacman 全覆盖，桌面应用也可用
- **Go 语言构建**：性能和资源效率优势

#### 市场数据
- **GitHub Stars**：120,000+（截至 2026 年 3 月，来源：opencode.ai 官网），增长极快——2026年1月两周内新增 18,000 stars
- **贡献者**：800+
- **用户**：月活 500 万+（来源：opencode.ai），此前报告 5 个月内达 65 万月活
- **收入**：通过 OpenCode Zen（托管模型服务）产生数百万美元年化收入
- **企业客户**：Cloudflare 等

#### 商业模式
- **核心产品**：100% 免费开源，无需注册或信用卡
- **OpenCode Zen**：推荐的托管模型服务，提供 OpenCode 团队测试和 benchmark 过的编码模型，定价尚未完全公开
- **发现的未公开定价页**：/black 页面显示三级订阅模型，标语「Access all the world's best coding models」
- **本质**：BYOK（Bring Your Own Key）模式，Zen 是增值服务层

#### 发展趋势
- 增长速度极快，从零到 12 万 stars 不到一年
- 由 SST（Y Combinator 2021，知名 serverless 框架团队）出品，有成熟的开发者工具运营经验
- 正在构建商业化闭环（Zen 托管服务 + 未公开的订阅体系）
- 在 Claude Code 和 Cursor 定价上涨的背景下，免费+开源是核心卖点
- 桌面应用和移动远程驱动代表了对「终端工具」范畴的扩展

---

### 4. OpenClaw

#### 产品定位
- **类型**：开源自主 AI 个人助手（非专属编码工具）
- **目标用户**：技术爱好者、想要本地运行的全能 AI 助手的用户
- **使用场景**：通过消息平台（Signal、Telegram、Discord、WhatsApp）控制本地 Agent 执行任务——包括但不限于编码
- **差异化主张**：「真正做事的 AI」——不只是聊天机器人，而是可以操作你的电脑、浏览器、日历、邮件的自主 Agent

**注意**：OpenClaw 不是一个专门的 AI Coding 工具，而是一个通用自主 AI Agent，编码只是其众多能力之一。它在 AI Coding 工具竞品分析中属于「跨界物种」。

#### 特色能力
- **消息平台驱动**：通过你已有的聊天 App 发送文本指令，Agent 在本地执行
- **本地运行**：所有数据和执行都在本地，隐私优先
- **Skills 系统**：技能以目录形式存储，含 SKILL.md 元数据和工具使用指令
- **Heartbeat 自主唤醒**：可配置间隔自动唤醒执行任务，无需人工 prompt——可以监控收件箱并主动报警
- **持久记忆**：随交互积累行为模式，持续学习个性化偏好
- **50+ 集成**：聊天 provider、AI 模型、生产力工具、音乐/音频、智能家居、自动化工具等
- **可执行操作**：运行 shell 命令、控制浏览器、读写文件、管理日历、发送邮件

#### 市场数据
- **GitHub Stars**：72 小时内达 60,000+（2026年1月底病毒式传播）
- **起源**：由奥地利开发者 Peter Steinberger 于 2025 年 11 月以 Clawdbot 名义发布
- **改名史**：Clawdbot → Moltbot（2026年1月27日，因 Anthropic 商标投诉） → OpenClaw（3天后）
- **关键事件**：Steinberger 宣布加入 OpenAI（2026年2月14日），项目将移交开源基金会
- **在中国的影响力**：Bloomberg 报道 OpenClaw 在中国开发者社区极受欢迎

#### 商业模式
- 完全免费开源
- 无商业化计划（创始人已加入 OpenAI）

#### 安全争议
- 需要广泛权限（邮件、日历、消息平台等），存在安全风险
- 易受 prompt injection 攻击——恶意指令嵌入数据可能被 LLM 当作合法指令执行
- 安全研究者和科技媒体持续关注

#### 发展趋势
- 创始人加入 OpenAI 后，项目走向取决于开源基金会的运营
- 代表了「AI Agent 从编码走向通用自主助手」的趋势
- 安全问题可能限制企业采用
- 对编码场景的价值有限——它的核心不是「写代码」而是「做任何事」

---

### 5. OpenAI Codex CLI

#### 产品定位
- **类型**：终端 AI 编码 Agent + 云端异步编码 Agent（双形态）
- **目标用户**：ChatGPT 生态用户、偏好 OpenAI 模型的开发者
- **使用场景**：终端编码（CLI）、云端异步任务（Cloud Codex）、PR 审查
- **差异化主张**：「从终端到云端全链路覆盖」——本地 CLI + 云端沙盒 + GitHub 集成，一个产品三种形态

#### 特色能力
- **Rust 构建**：性能和效率优先
- **全屏终端 UI**：可读取仓库、编辑、运行命令，实时审查 Agent 行为
- **三级审批模式**：Auto（默认，目录内自主操作）、Read-Only（只读咨询）、Full Access（全机器权限含网络）
- **内置 Web 搜索**：OpenAI 维护的搜索缓存
- **MCP 支持**：可添加 STDIO 或流式 HTTP 服务器，也可将 Codex CLI 本身作为 MCP 服务器供其他 Agent 调用
- **多 Agent 协作（实验性）**：多个 Codex Agent 在隔离 Git worktree 中并行工作
- **会话持久化**：`codex resume --last` 恢复上次会话
- **Cloud Codex**：云端沙盒环境，预加载仓库，支持并行多任务，可生成 PR
- **IDE 扩展**：可作为 VS Code、Cursor、Windsurf 扩展使用
- **Code Review**：GitHub PR 中 @Codex 触发 Agent 审查

#### 市场数据
- **GitHub Stars**：65,300（openai/codex 仓库，来源：GitHub, 2026年3月）
- **Forks**：8,700
- **用户**：所有 ChatGPT Plus/Pro/Business/Edu/Enterprise 用户可用，具体编码工具用户数未公开
- **模型**：GPT-5.4（推荐）、GPT-5.3-Codex（编码优化）、GPT-5.3-Codex-Spark（极速版，1000+ tokens/秒）

#### 商业模式
| 方案 | 价格 | 说明 |
|------|------|------|
| ChatGPT Plus | $20/月 | 含 Codex 基础访问 |
| ChatGPT Pro | $200/月 | 最高级别访问 |
| ChatGPT Business | $25-30/用户/月 | 团队版 |
| Enterprise | 定制 | 量价折扣 |
| API 按量 | gpt-5.2-codex: $1.25/$10 per M tokens（入/出） | 独立计费 |

**无独立 Codex 订阅**——捆绑在 ChatGPT 订阅中，这是与 Claude Code 和 Cursor 的关键区别。

#### 发展趋势
- GPT-5.3-Codex（2026年2月）将编码和推理合一，速度提升 25%
- Codex-Spark 研究预览版追求近实时体验（1000+ tokens/秒）
- CLI + Cloud + IDE 三线并进，试图覆盖所有场景
- 与 ChatGPT 生态深度捆绑是护城河也是限制——用户必须在 OpenAI 生态内
- 收购 Windsurf 失败后（2025年7月），通过自建 Codex CLI + Cloud 补齐编码赛道

---

### 6. Google 系产品

Google 在 AI Coding 领域部署了多线产品矩阵：

#### 6.1 Jules — 自主异步编码 Agent

**产品定位**：
- **类型**：云端异步编码 Agent
- **目标用户**：需要委托编码任务、专注高价值工作的工程师
- **使用场景**：Bug 修复、重复性编码任务、PR 生成、后台自动化
- **差异化主张**：「委托你的 backlog」——异步执行，你去干别的事

**特色能力**：
- 在 Google Cloud VM 中克隆代码库，完全理解项目上下文
- 异步执行：提交任务后可离开，完成后展示计划、推理和 diff
- 深度 GitHub 集成：自动创建 PR
- 私有默认：不训练用户私有代码
- Jules Tools CLI（2025年10月）：终端交互，可接入 CI/CD 和 Slack
- 支持 Gemini 3 Pro，推理和编码能力显著提升

**市场数据**：
- 2025年8月全球公开，无候补名单
- 具体用户数未公开

**定价**：
- 捆绑在 Google AI 订阅中
- AI Pro（$19.99/月）：5x 使用限额
- AI Ultra（$149.99/月）：20x 使用限额，支持多 Agent 工作流

#### 6.2 Google Antigravity — Agent-First IDE

**产品定位**：
- **类型**：Agent-First IDE（深度 VS Code fork）
- **目标用户**：拥抱 Agent-First 范式的开发者
- **使用场景**：从零构建应用、多 Bug 并行修复、全自动化开发
- **差异化主张**：「Agent 是主角，编辑器是配角」——不是在编辑器中加 AI，而是在 AI Agent 上加编辑器

**特色能力**：
- **Manager View**：同时调度 5 个 Agent 处理 5 个不同任务
- **Artifacts 系统**：Agent 生成可验证的交付物（任务列表、实现方案、截图、浏览器录制）
- **多模型支持**：Gemini 3.1 Pro、Gemini 3 Flash、Claude Sonnet 4.6/Opus 4.6、GPT-OSS 120B
- **Browser Subagents**：自动化浏览器测试验证 UI
- **AI Studio 集成**（2026年2月）：在浏览器设计 prompt → 交给 Agent 构建应用

**市场数据**：
- 2025年11月18日发布公开预览
- 免费下载，Windows/macOS/Linux

**定价争议（2026年3月）**：
- 引入 AI credits 计费，$25 / 2,500 credits
- AI Pro（$20/月）用户大量投诉预算不够用
- 开发者论坛充斥不满声音

#### 6.3 Gemini Code Assist — IDE 插件

- 传统 IDE 内联代码辅助（VS Code、IntelliJ、PyCharm 等）
- 基于 Gemini 2.0/3.0 Flash
- 提供 Finish Changes、Outlines 等功能
- 免费和付费层级

#### 6.4 其他
- **Gemini CLI**：Google 的终端 AI 工具
- **Firebase Studio**：面向应用开发的 AI 集成环境
- **Google Colab**：新增 agentic 功能

**Google 系整体评价**：
- 产品线最广但也最分散，Jules + Antigravity + Code Assist + CLI 各有侧重但整合不足
- Antigravity 是 2026 年最具创新性的产品之一，但可靠性和 MCP 支持有待加强
- 定价策略在 2026 年 3 月引发争议，用户留存是关键挑战
- Gemini 3 模型实力强劲，但工具层面对 Claude Code 和 Cursor 的追赶尚未完成

---

## 横向对比矩阵

### 核心维度对比

| 维度 | Claude Code | Cursor | OpenCode | OpenClaw | Codex CLI | Google 系 |
|------|------------|--------|----------|----------|-----------|----------|
| **形态** | 终端 CLI | AI-Native IDE | 终端 CLI | 消息 Agent | 终端+云端+IDE | IDE+云端+插件 |
| **开源** | 否（SDK 开源） | 否 | 是（MIT） | 是 | 是（Rust） | 否（Antigravity 免费） |
| **核心模型** | Claude Opus 4.6 | 多模型（Claude/GPT/Gemini） | 多模型（75+ provider） | 多模型 | GPT-5.x 系列 | Gemini 3.x 系列 |
| **SWE-bench** | 80.8% | 取决于模型 | 取决于模型 | N/A | 未公开 | Gemini 3 强劲 |
| **上下文窗口** | 1M tokens | 取决于模型 | 取决于模型 | 取决于模型 | 取决于模型 | Gemini 3: 1M+ |
| **多 Agent** | Agent Teams | Mission Control + BG Agents | Build/Plan 双 Agent | 单 Agent | 实验性多 Agent | Manager View（5路并行） |
| **MCP 支持** | 是 | 是 | 是 | 否 | 是 | 否（Antigravity） |
| **隐私模式** | 是 | 是 | 是（零存储） | 是（本地运行） | 是（本地优先） | 是（Jules 私有默认） |

### 定价对比

| 产品 | 免费层 | 个人入门 | 个人高级 | 团队/企业 |
|------|--------|---------|---------|----------|
| **Claude Code** | 无 | $20/月 (Pro) | $100/月 (Max) | $25-150/用户/月 |
| **Cursor** | Hobby（受限） | $20/月 (Pro) | $200/月 (Ultra) | $40/用户/月 |
| **OpenCode** | 完全免费 | BYOK 免费 | Zen（未公开） | N/A |
| **OpenClaw** | 完全免费 | 免费 | 免费 | N/A |
| **Codex CLI** | 无独立免费 | $20/月（含 ChatGPT Plus） | $200/月（ChatGPT Pro） | $25-30/用户/月 |
| **GitHub Copilot** | 有 | $10/月 | $39/月 (Pro+) | $19/用户/月 |
| **Windsurf** | 有 | $15/月 | - | $30/用户/月 |
| **Google Jules** | 有限免费 | $19.99/月 (AI Pro) | $149.99/月 (AI Ultra) | 定制 |
| **Antigravity** | 免费预览 | Credits 制（$25/2500） | - | - |
| **AWS Kiro** | 预览免费 | 未公开 | 未公开 | AWS 集成定价 |

### 市场规模对比

| 产品 | ARR / 收入 | 用户规模 | GitHub Stars | 估值 |
|------|-----------|---------|-------------|------|
| **Claude Code** | ~$25 亿 | 未公开（周活翻倍中） | N/A（非开源） | Anthropic: $3800 亿 |
| **Cursor** | ~$20 亿 | 700 万+ 月活 / 100 万+ 日活 / 5 万+ 付费团队 | N/A（非开源） | $293 亿 |
| **OpenCode** | 数百万美元 | 500 万+ 月活 | 120,000+ | 未公开（YC 2021） |
| **OpenClaw** | 无 | 60,000+ stars | 60,000+ | N/A（创始人加入 OpenAI） |
| **Codex CLI** | 捆绑 ChatGPT | 含 ChatGPT 用户群 | 65,300 | OpenAI: ~$3000 亿+ |
| **GitHub Copilot** | ~$10 亿（估算） | 2000 万+ 总 / 470 万付费 | N/A | Microsoft 子产品 |
| **Windsurf** | ~$8200 万 | 35 万+ 企业客户 | N/A | Cognition 收购 ~$2.5 亿 |
| **Google 系** | 捆绑 Google AI | 未公开 | N/A | Google 子产品 |
| **AWS Kiro** | 未公开 | 预览阶段 | N/A | AWS 子产品 |

---

## 市场格局分析

### 竞争态势

**2026 年 AI Coding 工具市场的格局可以总结为「三极 + 群雄」：**

**第一极：超级平台（分发优势）**
- GitHub Copilot（Microsoft）：20M+ 用户、42% 市场份额、90% Fortune 100 渗透。靠 GitHub + VS Code + Azure 的生态锁定取胜。
- 核心壁垒：存量用户基数 + 企业合规 + 最低价格（$10/月）

**第二极：AI-Native 新势力（产品优势）**
- Cursor：$20 亿 ARR、$293 亿估值，史上增长最快 SaaS。靠「AI 即编辑器」的产品体验取胜。
- Claude Code：$25 亿+ 收入、46% 最爱评分。靠最强推理模型 + 终端 Agent 范式取胜。
- 核心壁垒：产品力 + 模型质量 + 开发者口碑

**第三极：科技巨头追赶者（资源优势）**
- Google（Jules + Antigravity + Code Assist）：产品线最广但整合最弱
- OpenAI（Codex CLI + Cloud Codex）：ChatGPT 生态捆绑
- AWS（Kiro）：企业级 spec-driven 差异化
- 核心壁垒：资本 + 模型研发 + 企业关系

**群雄**：
- OpenCode：开源赛道头名，500 万月活
- Windsurf/Cognition（Devin）：被收购后整合中
- Tabnine、Amazon Q Developer：企业利基市场

### 差异化战场

1. **Agent 能力**：所有玩家都在冲向 Agent 形态。差异在于 Agent 的自主性、可靠性、和审核机制。Claude Code 的 Agent Teams 和 Google Antigravity 的 Manager View 代表两种路线。
2. **模型护城河 vs. 模型无关**：Claude Code 和 Codex CLI 绑定自家模型，Cursor 和 OpenCode 走模型无关路线。前者靠模型质量取胜，后者靠灵活性和成本取胜。
3. **定价博弈**：重度 AI 编码用户月消耗 $100-500 不罕见。OpenCode 的免费+开源对付费产品形成价格压力。Cursor 2025 年定价改革的教训说明定价是极敏感的用户信任问题。
4. **企业 vs. 开发者**：GitHub Copilot 占据企业分发优势，但 Claude Code 正在撬动企业预算（Microsoft 内部都在用）。Cursor 企业收入占比 60% 说明 AI-Native IDE 也能打企业市场。

### 头部效应

市场正在经历快速集中。GitHub Copilot（42%）+ Cursor（18%）已占 60% 付费市场。但 Claude Code 的增速暗示格局仍在剧烈变动。值得注意的是，很多开发者同时使用 2+ 工具——Claude Code 做重活、Cursor/Copilot 做日常编码——工具组合使用正在成为常态。

---

## 趋势洞察

### 技术趋势

1. **Agent-First 范式确立**：从自动补全 → Agent 辅助 → Agent-First 的三代演进已经完成。2026 年的工具不是「帮你写代码」，而是「替你写代码」。Google Antigravity 的 Manager View、Claude Code 的 Agent Teams、AWS Kiro 的 Autonomous Agent（可自主工作数天）是这一趋势的极致表达。

2. **多 Agent 协作成为标配**：几乎所有主流工具都在 2025-2026 年推出了多 Agent 并行功能。差异在于协调机制——Claude Code 用 lead agent 编排、Cursor 用 Mission Control 视觉化管理、Antigravity 用 Manager View 调度。

3. **上下文窗口军备竞赛降温，转向上下文质量**：1M token 上下文窗口已是标配（Claude、Gemini 均已达到）。竞争焦点从「能放多少代码进来」转向「能多精准地理解和使用上下文」。Cursor 的 Codebase Indexing + 向量嵌入和 Kiro 的 spec-driven development 是不同的质量提升路径。

4. **模型迭代加速，工具层面临「模型通货膨胀」**：GPT-5.x、Claude Opus 4.6、Gemini 3.x 在 2025-2026 年密集发布。模型能力快速提升导致工具层的产品差异化窗口缩短——今天的独特功能，三个月后可能被更强的模型原生支持。

5. **MCP（Model Context Protocol）生态扩展**：Anthropic 发起的 MCP 正在成为工具连接外部数据源的事实标准。Claude Code、Codex CLI、OpenCode、Kiro 都已支持，但 Google Antigravity 缺席值得关注。

### 产品趋势

1. **从「单工具」到「工具组合」**：开发者不再选择一个工具，而是组合使用——Claude Code 做重活 + Cursor/Copilot 做日常编码的组合正在成为主流。这意味着工具之间不完全是零和竞争。

2. **开源 vs. 闭源并行**：OpenCode（120K+ stars）和 Codex CLI（65K stars）证明开源在编码 Agent 领域有强大吸引力。但商业收入仍集中在闭源产品（Cursor $20 亿、Claude Code $25 亿）。开源产品的商业化路径仍在探索中。

3. **IDE fork 之争**：Cursor、Windsurf、Antigravity、Kiro 都是 VS Code 的 fork。VS Code 的开源生态成为 AI IDE 创新的公共基础设施。但这也意味着功能趋同风险。

4. **云端异步 Agent 兴起**：Jules 和 Cloud Codex 代表了「提交任务、异步执行、生成 PR」的新范式。这与传统的「实时交互」模式互补。AWS Kiro 的 Autonomous Agent 更激进——可以自主工作数天。

5. **非编码场景扩展**：Anthropic 的 Cowork、OpenClaw 的通用 Agent 都在将 AI 编码工具的能力拓展到非编码场景。编码 Agent 只是 AI Agent 能力的一个垂直应用。

### 市场趋势

1. **收入增长爆炸式但可持续性存疑**：Cursor 从 $1 亿到 $20 亿 ARR 仅 14 个月，Claude Code 年化 $25 亿+。但 Cursor 的定价争议和用户流失暗示：当用户发现实际成本远超预期时，增长可能遇到阻力。

2. **并购整合加速**：OpenAI 尝试收购 Windsurf（$30 亿，失败）、Cognition 收购 Windsurf（$2.5 亿）、OpenClaw 创始人加入 OpenAI。市场正在从「百花齐放」走向「寡头整合」。

3. **企业预算争夺白热化**：79% 的 OpenAI 付费客户同时付费 Anthropic——企业正在「多供应商」策略下同时采购多家工具。这对所有厂商都是机会，但也意味着没有谁能形成排他性锁定。

4. **IPO 窗口打开**：Anthropic（$3800 亿估值，计划 2026 年 IPO）和 Cursor（$293 亿估值，预计 2027-2028 年 IPO）的上市计划表明市场已进入成熟期的入口。

5. **中国市场独立演进**：OpenClaw 在中国开发者社区的高人气（Bloomberg 报道）暗示中国市场可能走出独立于硅谷的 AI 编码工具生态。

---

## 素材索引

### 官方来源
- Claude Code 产品页：https://claude.com/product/claude-code
- Claude Code 文档：https://code.claude.com/docs/en/overview
- Anthropic 定价：https://claude.com/pricing
- Cursor 官网：https://cursor.com
- OpenCode 官网：https://opencode.ai
- OpenCode GitHub：https://github.com/sst/opencode
- OpenAI Codex 官网：https://openai.com/codex/
- Codex CLI GitHub：https://github.com/openai/codex
- Codex CLI 文档：https://developers.openai.com/codex/cli/
- Codex 定价：https://developers.openai.com/codex/pricing/
- Jules 官网：https://jules.google.com/
- Google Antigravity：https://antigravity.google/
- Google Developers Blog（Gemini 3 in Jules）：https://developers.googleblog.com/jules-gemini-3/
- AWS Kiro 官网：https://kiro.dev/

### 行业报告与数据
- Sacra - Cursor 财务数据：https://sacra.com/c/cursor/
- Sacra - Anthropic 财务数据：https://sacra.com/c/anthropic/
- Business of Apps - Claude 统计：https://www.businessofapps.com/data/claude-statistics/
- DemandSage - Claude 统计（18.9M 用户）：https://www.demandsage.com/claude-ai-statistics/
- DevGraphiq - Cursor 统计 2025：https://devgraphiq.com/cursor-statistics/
- TapTwiceDigital - Cursor 10 项统计：https://taptwicedigital.com/stats/cursor

### 媒体报道
- TechCrunch - Cursor 超 $20 亿 ARR（2026.03.02）：https://techcrunch.com/2026/03/02/cursor-has-reportedly-surpassed-2b-in-annualized-revenue/
- Bloomberg - Cursor 收入 3 个月翻倍至 $20 亿（2026.03.02）：https://www.bloomberg.com/news/articles/2026-03-02/cursor-recurring-revenue-doubles-in-three-months-to-2-billion
- TechCrunch - GitHub Copilot 2000 万用户（2025.07.30）：https://techcrunch.com/2025/07/30/github-copilot-crosses-20-million-all-time-users/
- TechCrunch - Jules 进入开发者工具链（2025.10.02）：https://techcrunch.com/2025/10/02/googles-jules-enters-developers-toolchains-as-ai-coding-agent-competition-heats-up/
- Fortune - OpenAI 收购 Windsurf 失败（2025.07.11）：https://fortune.com/2025/07/11/the-exclusivity-on-openais-3-billion-acquisition-for-coding-startup-windsfurf-has-expired/
- Bloomberg - OpenClaw 在中国的影响力（2026.03.11）：https://www.bloomberg.com/news/articles/2026-03-11/what-is-the-openclaw-ai-agent-and-why-is-it-popular-in-china
- Anthropic 融资 $300 亿 Series G：https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation
- DevClass - Antigravity 定价争议（2026.03.13）：https://www.devclass.com/ai-ml/2026/03/13/users-protest-as-google-antigravity-price-floats-upward/5209219

### 对比分析文章
- SitePoint - AI Coding Tools 2026 对比指南：https://www.sitepoint.com/ai-coding-tools-comparison-2026/
- DEV Community - Claude Code vs Cursor vs Copilot 2026：https://dev.to/alexcloudstar/claude-code-vs-cursor-vs-github-copilot-the-2026-ai-coding-tool-showdown-53n4
- Lushbinary - AI Coding Agents 2026 全面对比：https://lushbinary.com/blog/ai-coding-agents-comparison-cursor-windsurf-claude-copilot-kiro-2026/
- NxCode - Best AI for Coding 2026 排名：https://www.nxcode.io/resources/news/best-ai-for-coding-2026-complete-ranking
- Builder.io - Cursor vs Claude Code 2026：https://www.builder.io/blog/cursor-vs-claude-code

### 社区讨论
- Hacker News - Claude Code 成本讨论：https://news.ycombinator.com/item?id=47317132

---

## 研究备注

### 信息可靠性评估

| 数据点 | 可靠性 | 说明 |
|--------|--------|------|
| Cursor ARR $20 亿 | 高 | Bloomberg、TechCrunch 交叉验证 |
| Claude Code 收入 $25 亿+ | 中高 | Business of Apps 引用，部分为估算 |
| Anthropic 估值 $3800 亿 | 高 | 官方公告 |
| OpenCode 120K+ GitHub stars | 中 | 官网自报，GitHub 可验证 |
| OpenCode 500 万月活 | 中 | 官网自报，无第三方验证 |
| GitHub Copilot 42% 市场份额 | 中 | 行业分析估算，非官方数据 |
| 95% 开发者使用 AI 工具 | 中 | 引用来源未详细说明调研方法 |
| OpenClaw 72 小时 60K stars | 中高 | 多家媒体报道 |
| Kiro 自主工作数天 | 低中 | AWS 官方宣传，实际能力待验证 |

### 信息缺口

1. **Claude Code 独立用户数**：Anthropic 未公开 Claude Code 的具体用户量，仅披露「周活翻倍」
2. **Codex CLI 独立用户数**：捆绑在 ChatGPT 中，无法拆分编码工具的独立活跃用户
3. **Google Jules 用户数据**：未披露具体用户量和收入贡献
4. **OpenCode 商业化详情**：Zen 定价和收入细节未公开，发现的「/black」定价页尚未正式发布
5. **AWS Kiro 用户和收入数据**：仍在预览/早期 GA 阶段，无财务数据
6. **各产品的开发者留存率**：除 Cursor 定价争议导致的流失外，缺乏系统性留存数据
7. **中国市场的本土工具**：通义灵码、文心快码等国产 AI 编码工具未纳入本次研究，可作为后续补充
8. **Google Antigravity 具体用户数**：免费预览阶段，无公开数据

### 数据时效性说明
- 所有市场数据和财务数据截至 2026 年 3 月 15 日
- AI 编码工具市场变化极快，建议每季度更新关键数据点
- 部分产品（如 Kiro Autonomous Agent、Antigravity）仍在快速迭代中，功能描述可能很快过时
