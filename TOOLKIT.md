# TOOLKIT — 工具集与使用经验

> 记录 Insight Agent 配套工具的选型理由、安装状态和使用心得。
> 随项目推进持续更新。
> 注：本文件与文章编辑部 Agent 共享工具基础设施，已安装工具对两个项目均适用。

---

## 一、视频内容导入

### yt-dlp + source-import skill
**状态：** ✅ 已安装并验证

| 项目 | 说明 |
|------|------|
| 用途 | 从 YouTube / B站提取字幕，转为写作素材 |
| 安装方式 | `pip install yt-dlp` |
| Legacy Claude command 路径 | `~/.claude/commands/source-import.md` |
| 清洗脚本 | `~/.claude/commands/source-import/scripts/clean_srt.py`（legacy） |
| 输出位置 | `洞察/{项目}/source/materials-{标题}.md` |
| 触发方式 | 把视频链接发给 Team Lead，说"导入这个视频" |

**使用经验：**
- B 站需要 Cookie 文件：建议放在工具无关的本地配置路径；旧 Claude 版本使用 `~/.claude/cookies/bilibili-cookies.txt`
  - 用 Chrome 扩展 [Get cookies.txt LOCALLY](https://chromewebstore.google.com/detail/get-cookiestxt-locally/cclelndahbckbenkjhflpdbgdldlbecc) 导出
  - Cookie 过期后重新导出即可
- B 站字幕类型优先用 `ai-zh`（AI 自动生成），质量够用
- ffmpeg 是必要依赖（`winget install --id Gyan.FFmpeg`）
- 清洗脚本已处理：去时间戳、去口语填充词（那个/呃/就是说等）、合并碎句

---

## 二、搜索能力

### 现有（已有）
| 工具 | 说明 |
|------|------|
| open-websearch MCP | 支持 DuckDuckGo / Bing / Brave，基础够用但弱 |
| fetchWebContent | 抓任意网页全文 |
| fetchGithubReadme | 读 GitHub 仓库 README |
| fetchJuejinArticle | 掘金文章全文 |
| fetchCsdnArticle | CSDN 文章全文 |

### 待安装（按优先级）

#### ① Multi Search Engine（首优先）
**状态：** ⏳ 待安装（agent-reach 的 Exa 已覆盖大部分需求，优先级降低）

| 项目 | 说明 |
|------|------|
| 用途 | 17个搜索引擎聚合（8中文 + 9全球），自动轮换 |
| 核心优势 | **无需 API Key**，中文平台覆盖最全 |
| 来源 | B站视频《这些Skills让OpenClaw把搜索做到极致》 |
| 适合场景 | 知乎、公众号、B站等中文内容搜索 |

#### ② agent-reach（第二优先）
**状态：** ✅ 已安装并验证（v1.3.0，11/16 渠道激活）

| 项目 | 说明 |
|------|------|
| 用途 | 16 个平台内容抓取：Twitter/X、小红书、公众号、B站、YouTube、Reddit、微博、V2EX、RSS、抖音、LinkedIn、小宇宙播客、Exa 语义搜索、任意网页 |
| 核心优势 | 完全免费，无需 API Key，中文平台覆盖最全 |
| 安装方式 | `pipx install https://github.com/Panniantong/agent-reach/archive/main.zip` |
| Legacy Claude command 路径 | `~/.claude/commands/agent-reach.md` |
| 触发方式 | 自动识别（说"搜推特"、"帮我查"、"公众号"等即触发） |
| 来源 | https://github.com/Panniantong/Agent-Reach |

**已激活渠道（11/16）：**
- ✅ YouTube、B站（via yt-dlp）
- ✅ 微信公众号（搜索 + 阅读）— 详见下方配置说明
- ✅ HackerNews（Algolia API）— 无需配置
- ✅ Exa 全网语义搜索（via mcporter）
- ✅ Reddit（JSON API）
- ✅ V2EX（公开 API）
- ✅ RSS/Atom 订阅源
- ✅ 任意网页（via Jina Reader）
- ⚠️ Twitter/X（via xreach CLI）— Windows 配置待完成

**未激活渠道：**
- ⏳ 小红书 — 需要 Docker + xiaohongshu-mcp（可选）
- ⏳ 微博 — mcp-server-weibo 版本问题（可选）
- ⏳ 抖音 — 需要 douyin-mcp-server（可选）
- ⏳ GitHub — 需要 gh CLI（可选）
- ⏳ 小宇宙播客 — 需要 Groq API Key（免费，可选）

**依赖：**
- mcporter：已安装（`npm install -g mcporter`）
- xreach CLI：已安装（`npm install -g xreach-cli`）

---

### agent-reach 关键渠道配置指南

#### 微信公众号（✅ 已完成）

**配置状态：** 一次性配置，永久有效（除非系统重装）

**安装步骤：**
```bash
# 1. 安装搜索组件（异步 Python API）
pip install miku_ai

# 2. 安装阅读组件（反爬虫浏览器）
pip install camoufox
```

**使用方式：**
```python
# 搜索公众号文章（返回标题 + URL）
python -c "
import asyncio
from miku_ai import get_wexin_article
async def s():
    for a in await get_wexin_article('autoresearch', 5):
        print(f'{a[\"title\"]} | {a[\"url\"]}')
asyncio.run(s())
"

# 读取文章全文（输出 Markdown 到 ~/.agent-reach/tools/wechat-article-for-ai/output/）
cd ~/.agent-reach/tools/wechat-article-for-ai && python main.py "https://mp.weixin.qq.com/s/ARTICLE_ID"
```

**关键依赖：**
- miku_ai：搜索引擎（安装 aiohttp、beautifulsoup4、fake-useragent）
- camoufox：反爬虫浏览器（首次运行自动下载 530MB 二进制文件到 `~/.camoufox/`）

**为什么需要 camoufox：**
微信公众号有强反爬机制，直接 curl 或 Jina Reader 会被 CAPTCHA 拦截。Camoufox 模拟真实浏览器行为，绕过检测。

**注意事项：**
- 输出文件路径可能包含中文字符，读取时需处理编码
- 首次运行 camoufox 会下载浏览器，等待时间较长（约 2-3 分钟）
- 一次配置后，无需重复安装（除非虚拟环境或系统重装）

---

#### HackerNews（✅ 已完成）

**配置状态：** 无需配置，开箱即用

**使用方式：**
```bash
# 搜索讨论
curl -s "https://hn.algolia.com/api/v1/search?query=autoresearch+karpathy&tags=story"

# 获取帖子详情（ID 从搜索结果获取）
curl -s "https://hn.algolia.com/api/v1/items/ITEM_ID"
```

**API 特性：**
- 完全公开，无需 API Key 或认证
- Algolia 托管，响应速度快
- 返回 JSON 格式，包含评论和点赞数
- 文档：https://hn.algolia.com/api

**适合场景：**
- 技术社区反应调研
- 开源项目讨论跟踪
- 开发者观点收集

---

#### Twitter/X（⚠️ 配置待完成）

**配置状态：** xreach CLI 已安装，但 Windows 认证遇到问题

**安装步骤：**
```bash
npm install -g xreach-cli
```

**认证问题（Windows）：**
```bash
# 尝试自动提取 Chrome Cookie（失败）
xreach auth extract --cookie-source chrome

# 错误信息：
# Cookie file not found: <CHROME_PROFILE>/Cookies
# （路径检测错误：Library 是 macOS 路径，Windows 应为 AppData）
```

**待解决方案：**
1. 手动导出 Twitter Cookie（使用 Cookie-Editor 等浏览器扩展）
2. 或配置 agent-reach proxy（如需代理）
3. 或等待 xreach 更新 Windows 路径检测

**一旦配置完成，使用方式：**
```bash
xreach search "autoresearch" -n 10 --json
xreach tweet URL_OR_ID --json
xreach tweets @karpathy -n 20 --json
```

---

#### ③ Exa（语义搜索）
**状态：** ⏳ 待安装（需 API Key）

| 项目 | 说明 |
|------|------|
| 用途 | 语义搜索，理解查询意图而非关键词匹配 |
| 核心优势 | 能找到"讨论这个议题但标题完全不同"的文章，返回全文 |
| 费用 | 免费 1000 次/月，注册：[exa.ai](https://exa.ai) |
| 适合场景 | 哲学/心理学理论、英文思想类内容、深度研究 |

#### ④ GitHub MCP（技术专项）
**状态：** ⏳ 待安装（需 GitHub Token）

| 项目 | 说明 |
|------|------|
| 用途 | 搜索 GitHub 代码、Issues、讨论、README |
| 核心优势 | 官方出品，免费，技术类选题的一手信息来源 |
| 适合场景 | 涉及技术工具、开源项目、开发者生态的选题 |

#### ⑤ Browser Wing（浏览器录制）
**状态：** ⏳ 待安装

| 项目 | 说明 |
|------|------|
| 用途 | 录制浏览器操作 → 保存为 Skill → 下次直接复用 |
| 核心优势 | 无需写代码，直接操作浏览器录制，解决登录/交互页面 |
| vs Playwright | Playwright（已有）需写代码；Browser Wing 录制操作更易用 |
| 适合场景 | 需要登录的页面（小红书、知乎等）、复杂交互流程 |

### 暂缓 / 不推荐

| 工具 | 原因 |
|------|------|
| Tavily | 和 Exa 功能重叠，中文覆盖不如 Multi Search Engine |
| SerpAPI | 收费贵（$50+/月），Brave 搜索基本可替代 |
| inference.sh | 付费云服务，能力与 agent-reach + Browser Wing 组合重叠 |
| 小红书直接 API | 反爬极强，暂无可靠方案 |

---

## 三、浏览器自动化

### agent-browser skill
**状态：** ✅ 已安装

| 项目 | 说明 |
|------|------|
| 用途 | AI agent 专用浏览器自动化 CLI，简化网页交互、数据提取、表单填写等任务 |
| Skill 路径 | 系统技能（通过 Skill 工具自动触发） |
| 触发方式 | 说"打开网站"、"填表单"、"点击按钮"、"截图"、"抓取数据"等 |
| 核心优势 | 比 Playwright 更易用，自动处理常见交互场景 |
| 适合场景 | 快速网页操作、数据提取、Web 应用测试 |

### Playwright MCP
**状态：** ✅ 已安装

| 项目 | 说明 |
|------|------|
| 用途 | 程序化控制浏览器：打开页面、点击、截图、填表单 |
| 调用方式 | `mcp__Playwright__*` 工具族 |
| 适合场景 | 需要自动化抓取、页面交互的研究任务 |
| 局限 | 需要 agent 编写控制逻辑，有一定门槛 |

**agent-browser vs Playwright：**
- agent-browser：高级封装，自然语言触发，适合快速任务
- Playwright：底层控制，需要编写代码，适合复杂自定义场景

---

## 四、Skill 管理

### skill-creator
**状态：** ✅ 已安装

| 项目 | 说明 |
|------|------|
| 用途 | 创建、优化、评测 Skill |
| Legacy Claude command 路径 | `~/.claude/commands/skill-creator.md` |
| 触发 | `/skill-creator` |
| 来源 | [anthropics/skills](https://github.com/anthropics/skills/tree/main/skills/skill-creator) |

---

## 五、文件路径速查

```
Legacy Claude 工具目录（仅供迁移参考）：

~/.claude/
├── commands/
│   ├── source-import.md              # 视频导入 Skill
│   ├── skill-creator.md              # Skill 创建工具
│   └── source-import/scripts/
│       └── clean_srt.py              # SRT 清洗脚本
├── agents/
│   └── skill-creator/                # skill-creator 子 Agent
└── cookies/
    └── bilibili-cookies.txt          # B 站登录 Cookie

Insight Agent 项目根/
├── .agents/skills/
│   ├── research-methodology/         # researcher：研究技能包
│   │   ├── SKILL.md
│   │   ├── research-methodology.md
│   │   ├── philosophical-research-methodology.md
│   │   └── templates/
│   ├── content-designer/             # 内容设计技能包
│   │   ├── SKILL.md
│   │   ├── writing-universal.md
│   │   ├── writing-philosophical.md
│   │   ├── visual-html.md
│   │   ├── visual-pptx.md
│   │   ├── examples/
│   │   └── templates/
│   ├── editorial-review/             # chief-editor：审核技能包
│   │   ├── SKILL.md
│   │   ├── editorial-review.md
│   │   └── review-checklist.md
├── 洞察/
│   ├── {项目名}/                     # 每个选题一个子目录
│   │   ├── source/                   # 原始素材（视频字幕等）
│   │   └── output/                   # 所有阶段产出文件
│   │       ├── Research.md
│   │       ├── Slides.md
│   │       └── presentation.html
│   └── ...
├── CONVENTIONS.md                    # 架构治理文档
├── TOOLKIT.md                        # 本文件
├── soul.md                           # 团队文化
└── user-profile.md                   # Merry 画像
```

---

## 六、工具链配置经验总结（2026-03-22）

### 配置成本与收益

| 渠道 | 配置成本 | 收益 | 优先级 |
|------|---------|------|--------|
| 微信公众号 | 10 分钟（pip 安装 2 个包） | ⭐⭐⭐⭐⭐ 中文技术社区核心信息源 | P0 |
| HackerNews | 0（公开 API） | ⭐⭐⭐⭐ 英文技术社区一手讨论 | P0 |
| Twitter/X | 待完成（Windows 认证待解决） | ⭐⭐⭐⭐⭐ 全球开发者第一手反应 | P0 |
| 小红书 | 高（需 Docker + Cookie） | ⭐⭐⭐ 消费级技术内容 | P2 |
| 小宇宙播客 | 中（需 Groq Key + ffmpeg） | ⭐⭐⭐ 深度访谈内容 | P2 |

### 配置原则

1. **一次性配置优先**：微信公众号、HackerNews 等无需重复配置
2. **稳定性优先**：公开 API > Cookie 认证 > 账号登录
3. **覆盖面优先**：中文（微信、知乎）+ 英文（Twitter、HN）双覆盖
4. **ROI 导向**：先配高频使用渠道，低频的按需配置

### 已验证的工作流

**研究某技术话题（如 autoresearch）：**
1. GitHub（一手信息）→ 理解技术实现
2. 微信公众号（中文社区）→ 应用案例、中文解读
3. HackerNews（英文社区）→ 开发者讨论、衍生项目
4. Twitter/X（待配置）→ 作者动态、实时反馈

**中美社区对比分析：**
- 中文社区（微信）：偏应用导向、案例分享、教程文档
- 英文社区（HN/Twitter）：偏技术深挖、衍生创新、批判讨论

---

*最后更新：2026-03-22（新增多平台工具链配置指南与经验总结）*
