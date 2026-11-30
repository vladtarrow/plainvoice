[English](README.md) | **简体中文** | [Español](README.es.md) | [Deutsch](README.de.md) | [Français](README.fr.md) | [Italiano](README.it.md) | [Português](README.pt-BR.md)

# plainvoice

让 AI 写的文字读起来像人写的，支持七种语言：每种语言一个 Agent 技能，熟知这门语言特有的 AI 痕迹；另有一个离线检查器，把这些痕迹按行标出来。

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![CI](https://github.com/vladtarrow/plainvoice/actions/workflows/ci.yml/badge.svg)](https://github.com/vladtarrow/plainvoice/actions/workflows/ci.yml)

![检查器的输出：一段机器写的产品文案，以及它的改写稿](docs/demo.svg)

图中是检查器对 [docs/demo/before.md](docs/demo/before.md) 和 [docs/demo/after.md](docs/demo/after.md) 的真实输出。运行 `bun run demo` 会用这两个文件重新生成这张图。

## 快速开始

把这些技能装进你的 Agent（Claude Code、Codex、Cursor、OpenCode 等支持 Agent Skills 的 Agent 都可以）：

```bash
npx skills add vladtarrow/plainvoice
```

然后用你自己的语言提要求，比如“humanize docs/launch-post.md”、«quítale el tono de IA a este correo»、“帮我把这段话的 AI 味去掉”。Agent 会自己选用对应的技能。

不用 Agent 也能检查文件（离线运行，不需要 API 密钥，要求 Node.js 20 及以上）：

```bash
npx -y github:vladtarrow/plainvoice check README.md docs/
```

在 Windows PowerShell 和 macOS、Linux 的 shell 里，命令都一样。

### 其他安装方式

只装一种语言，比如法语：

```bash
npx skills add vladtarrow/plainvoice --skill plainvoice-fr
```

作为 Claude Code 插件安装，包含全部七个技能：

```text
/plugin marketplace add vladtarrow/plainvoice
/plugin install plainvoice@plainvoice
```

## 功能

- 七个技能，各用自己的语言写成：英语、中文、西班牙语、德语、法语、意大利语和葡萄牙语。没有一个是从英文清单翻译过来的。西班牙语里的英语仿译、法语在 `; : ! ?` 前加的空格、德语引号 „Anführungszeichen“、中文的全角标点和翻译腔，都有单独的条目。
- 地区变体：en-US 和 en-GB，es-ES 和 es-419，pt-BR 和 pt-PT，de-DE、de-AT 和 de-CH，fr-FR、fr-BE、fr-CH 和 fr-CA，it-IT 和 it-CH，zh-CN、zh-TW 和 zh-HK。技能会处理拼写、用词、引号和称呼上的差别，让一篇文字从头到尾只用一种变体；检查器会标出混用的地方。
- 意思不走样。所有技能都遵守同一套规则：每个数字、名字、日期、引文和链接都原样保留；不添加事实或轶事；不改变语气的确定程度；保留作者对读者的称呼和写作上的小习惯；不拿一种痕迹去换另一种。
- 每种语言都有九组新写的前后对照示例：博客开头、落地页文案、工作邮件、LinkedIn 风格的帖子、README 段落、客服回复、报告摘要、评论文章，还有一组用两种地区变体各写一遍。
- 离线检查器：每个问题都标出行号和列号，给出 0–100 的分数，能输出纯文本、JSON 或 GitHub 注解，还能用 `--fail-under` 在分数不够时让 CI 任务失败。它不需要模型，不联网，也没有运行时依赖。每个技能里都带着一份检查器，所以 Agent 可以在改写前后各给草稿打一次分。
- 支持 Markdown：检查器会跳过代码、front matter、URL、链接地址和 HTML，以及 `<!-- plainvoice-disable -->` 和 `<!-- plainvoice-enable -->` 之间的所有内容。

## 工作原理

### 技能

每个技能有三个文件。`SKILL.md` 里是工作流程（弄清文字写给谁看、用哪种变体；标出痕迹；分几轮改写；核对事实；再检查一遍）、保持原意和口吻的规则，以及一份简短的检查清单。`tells.md` 是完整的痕迹清单，分八个部分：套话、句式、节奏、标点、语体、引号、地区变体和排版。`examples.md` 里是改写前后的对照示例。Agent 只在需要时才读这两个长文件，所以技能在用到之前只占很少的上下文。

如果你给 Agent 一段自己写的文字作样本，技能会让它照着样本的语感来写：句子长短、用词、标点。

### 检查器

1. 读入文件，把不属于正文的内容（代码、front matter、URL、HTML）替换成空白，行号保持不变。
2. 运行这门语言的匹配规则（套话、仿译、标点习惯）和混用规则。混用规则用来发现同一篇文字里并存的两套写法：美式和英式拼写、`tú` 和 `usted`、`« »` 和 `" "`、简体字和繁体字。
3. 做全文检查：同一段里句子长度几乎一样、句子开头重复、连接词成串、破折号或感叹号太多、到处加粗、用 emoji 当列表符号，还有标题用了英文式的 Title Case（只针对本来不这么写的语言）。
4. 打分：`100 × e^(−d/8)`，其中 `d` 是每 100 个词里加权后的问题数。每条规则最多计三次，长文本上限更高。100 分表示什么问题都没发现；低于 40 分，读起来就是机器写的。

语言按文件逐个识别，依据是常用词和拼写。也可以用 `--lang` 和 `--variant` 手动指定。

```text
plainvoice check <file|dir|glob|-> [--lang en|zh|es|de|fr|it|pt|auto] [--variant es-419]
                 [--format text|json|github] [--fail-under 80] [--min-weight 2]
plainvoice rules --lang de
```

要检查 pull request，就在 GitHub Actions 工作流里加一步：

```yaml
- run: npx -y github:vladtarrow/plainvoice check docs/ --format github --fail-under 70
```

也可以直接用 Action，它会在拉取请求里标出同样的问题：

```yaml
- uses: vladtarrow/plainvoice@v0.1.1
  with:
    paths: docs/ README.md
    min-score: 70
```

## 对比

| | plainvoice | [blader/humanizer](https://github.com/blader/humanizer) | [op7418/Humanizer-zh](https://github.com/op7418/Humanizer-zh) | [hardikpandya/stop-slop](https://github.com/hardikpandya/stop-slop) | [petergyang/no-ai-slop](https://github.com/petergyang/no-ai-slop) | [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) |
|---|---|---|---|---|---|---|
| 类型 | 7 个技能和一个检查器 | 技能 | 技能 | 技能 | 技能 | lint 工具和技能 |
| 语言 | en、zh、es、de、fr、it、pt，每种都直接用本语言写成 | 英语 | 中文 | 英语 | 英语 | en、id、es、ms、fr、de、pt、zh 的词表 |
| 地区变体 | 支持 | 未说明 | 未说明 | 未说明 | 未说明 | 未说明 |
| 离线检查器 | 有，带行号和分数；每个技能里也有一份 | 无 | 无 | 无 | 无 | 有，带行号和分数 |
| 许可证 | MIT | MIT | MIT | MIT | MIT | MIT |
| 2026-11-30 的 Star 数 | 新项目 | 75,062 | 24,037 | 19,314 | 13,889 | 117 |

如果你只用一种语言写作，专门做这门语言的技能可能更适合你：[marmbiz/humanizer-de](https://github.com/marmbiz/humanizer-de)（德语，附带可选的 Python 检查脚本）、[carlosafjr-dev/humanizer-br](https://github.com/carlosafjr-dev/humanizer-br)（巴西葡萄牙语）、[ilyautov/humanizer-ru](https://github.com/ilyautov/humanizer-ru)（俄语）、[gonta223/humanizer-ja](https://github.com/gonta223/humanizer-ja)（日语）和 [IsaacEryn/humanizer-ko](https://github.com/IsaacEryn/humanizer-ko)（韩语）。

## 常见问题

**能靠它绕过 AI 检测器吗？** 不能。它不是为这个做的，我们也不拿检测器来测试：这些技能是为人类读者改稿的，去掉的是读者会注意到、看多了会烦的那些习惯。如果学校或公司要求你说明是否用过 AI，就如实说明。

**检查器是 AI 检测器吗？** 不是。它统计的是写作习惯，而人写东西也会用“综上所述”。出现一次说明不了什么，扎堆出现才更能说明问题，所以分数看的是密度。

**隐私方面呢？** 检查器在你自己的电脑上运行，只读你指定的文件，不发任何网络请求。Agent 使用技能时，文字会发给它本来就在用的模型服务商，和平时发提示词一样。详见 [SECURITY.md](SECURITY.md)。

**有哪些局限？** 检查器靠的是模式匹配和计数，不是理解。它会误报一些没问题的文字（对话、诗歌、引语、统计论文里的“robust”），也会漏掉需要读懂意思才能发现的痕迹，比如编造的统计数字，或者一段什么都没说的话。不到 60 个词的文本按 60 个词计分。中文长度按每 1.6 个字折合一个词计算。

**怎么屏蔽某条规则？** 用 `<!-- plainvoice-disable -->` 和 `<!-- plainvoice-enable -->` 把一段文字包起来，在某一行上方加上 `<!-- plainvoice-disable-next-line -->`，或者用 `--min-weight 2` 隐藏权重低的提示。

**为什么是七个技能，而不是一个？** Agent 只加载当前语言的技能，而且每个技能都可以由讲这门语言的人来写，写给讲这门语言的人用。

**能在 Windows 上用吗？** 能。CI 在 Windows、Linux 和 macOS 上都会跑。PowerShell 会把 `*` 和 `**` 原样交给程序，所以检查器自己负责展开。

## 参与贡献

最有用的是母语者的纠错：我们漏掉的痕迹、误报、读着别扭的示例。详见 [CONTRIBUTING.md](CONTRIBUTING.md)；新增语言请看 [docs/adding-a-language.md](docs/adding-a-language.md)。

## 许可证

采用 [MIT](LICENSE) 许可证，© 2026 Vladyslav Tarasenko。

## 致谢

- Siqi Chen 的 [blader/humanizer](https://github.com/blader/humanizer)（MIT）给了我们这个想法：用 Agent 技能改掉 AI 写作的痕迹。plainvoice 没有照搬它的任何文字，这里的每份清单都是用各自的语言从头写的。
- humanizer 以维基百科的 [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) 页面为基础，这个页面由 WikiProject AI Cleanup 维护。
- [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint) 是一个类似的离线 lint 工具，值得一看。
