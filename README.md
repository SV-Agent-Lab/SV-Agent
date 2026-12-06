# SV-Agent

个人虚拟歌手创作助手（Synthesizer V + FL Studio）。只为一件事：**让作者更好、更快地出歌**。

> **12-06 起分成两个仓库，都在组织 [SV-Agent-Lab](https://github.com/SV-Agent-Lab) 下面：**
> - **这里（SV-Agent）是 agent**：个人创作工作台的需求、DSH 插件、文档
> - **工具和 skill 在 [SV-Agent-Lab/SV-Agent-Plugins](https://github.com/SV-Agent-Lab/SV-Agent-Plugins)**：Claude Code 插件。翻唱扒谱、改完以后（削顶检查 / 拆轨 / 和声）、曲绘 PV、语谱图对节拍四个 skill，在 Claude Code 里两条命令装：
>   ```
>   /plugin marketplace add SV-Agent-Lab/SV-Agent-Plugins
>   /plugin install sv-agent@sv-agent-lab
>   ```
>   工具代码（`worker/`、`spikes/` 里翻唱用的四个、`mv/`）连同提交历史一起拆过去了，以后只在那边改；DSH 插件也改成调那边的（12-06），这里的旧副本已经删掉（历史里还在）。

## 现在到哪了（2026-10-01）

- **翻唱链路走通（M1）**：一首歌（Suno 分轨，或只有整首音频）→ SynthV 工程：主旋律带歌词、对好拍子，伴奏和原曲主唱放在工程里当参考。
  在 5 首歌上走通，作者的评价：「这个翻唱就做完了，基本达到了只需要创作者稍微改动就能发布的程度，甚至某些情况（比如《逃跑的天使》）可以直接发布」。
  详见 [docs/m1/station-end.md](docs/m1/station-end.md)
- **方向（v3）**：从翻唱 / 创作助手往**个人创作工作台**长 —— 作品管理、个人偏好、创作口味、喜爱作品、逆向学习记忆、Skill 接入、GUI 操作、教学……
  以 [DeepSeek Harness（DSH）](https://github.com/deepseek-ai/deepseek-harness) 当 Agent 底座，先原样用、再一步步改，我们只写创作领域的插件；第一个 Skill 就是上面的翻唱链路。
  模型本地为主（llama.cpp + Qwen3.6-35B-A3B；10-03 从 Qwen3.8-27B 换过来，出字快 9 倍多、上下文 32k，见 [docs/v3/moe-trial.md](docs/v3/moe-trial.md)），上下文不够时用 DeepSeek 的接口
- **阶段 0 完**：DSH 在本机原样跑通（本地模型、专用工作区、沙箱、审批），也弄清楚了它怎么搭起来的 —— 见 [docs/v3/s0-dsh.md](docs/v3/s0-dsh.md)
- **阶段 1 做完**：Project 插件 —— 一首歌一个工作区，在哪首歌下面开会话，Agent 就知道是哪首、做到哪了；做过的 5 首已建成项目 —— 见 [docs/v3/s1-project.md](docs/v3/s1-project.md)
- **阶段 2 做完**：Artifact 插件 —— 一版一个 `rNN` 文件夹；交付以后 Agent 不能覆盖；作者在 SV 里改了存盘，约 2 秒内自动备份到工作区外的快照库 —— 见 [docs/v3/s2-artifact.md](docs/v3/s2-artifact.md)
- **阶段 3、4 做完**：翻唱链路封装成 Cover Skill —— 在 DSH 的对话里说「翻唱这首」+ 链接，后台一条命令跑完、交付 `.svp`（跑的时候让出本地大模型、跑完载回再汇报）。
  加了英文、日语（按歌词自动认语言，星尘用 SV 跨语种唱）。10-01 在 DSH 里一句话一首翻了作者给的 6 首（4 中 1 英 1 日），结果见下面 —— 详见 [docs/v3/s3-cover.md](docs/v3/s3-cover.md)
- **阶段 6 做完**：创作记忆 —— 作者评价某一版，Agent 原样记下原话；看出一条以后要照做的规矩先提议、作者点头才生效；翻唱时自动用（比如「这首不挑八度」），说明里写明用了哪条。
  以前说过的 22 条规矩、18 条评价已经导进去 —— 见 [docs/v3/s6-memory.md](docs/v3/s6-memory.md)（阶段 5 原来的例子「钢琴试听」作者定不用：直接开 SV 听）
- **视频（阶段 10 提前，作者 10-01 定先做视频、原创后面再做）第一版做完**：歌词视频 —— 在那首歌的会话里说「做歌词视频」、给图和混好的成品音频，
  后台 3–5 分钟出 1080p 成片（歌词逐字变色，时间从 SV 工程来；自动核对成品音频比工程晚几秒、字幕跟着平移）和一份剪映草稿（剪映里接着改）—— 见 [docs/v3/s10-video.md](docs/v3/s10-video.md)。
  特效字幕默认「可爱」，还有「凌厉」；画面可以是图，也可以是循环的视频底片；字只放在画面空的那一边、不压人物；可以指定不出字幕的词
- **第一首完整走通（10-03）**：《怪物》从翻唱、作者在 SV 里改、加八度和声（`worker/add_octave_harmony.py`）、出视频，到发 B 站 —— 见 [docs/v3/guaiwu-end-to-end.md](docs/v3/guaiwu-end-to-end.md)
- **第一首代码画的 MV（10-03）**：照 [pdoom-video](https://github.com/mexicat/pdoom-video) 的引擎（`mv/`），按句意一句一页画《逃跑的天使》「小天使的人间手账」（1080p60、带运动模糊），作者已投 B 站 —— 见 [docs/v3/mv-escape-angel.md](docs/v3/mv-escape-angel.md)、插件仓库的 [mv/README.md](https://github.com/SV-Agent-Lab/SV-Agent-Plugins/blob/main/mv/README.md)
- **10-03 → 12-06 照这套流程投了十几首翻唱**（星尘、海伊；单人、对唱、带念白 / 回声的都有），每首你在 SV 里改一遍就发。
  后半程每首都在手动重复的四步收成了命令（12-06）：导出削顶检查 + 自动降增益、曲绘 PV 一条命令、对唱拆轨 / 回声念白弱轨、挑八度拿原唱再验 —— 见 [docs/v3/s11-tools.md](docs/v3/s11-tools.md)

> 这是 v2（2026-09 清空重写）。v1 的代码在标签 `v1-archive`；第一个发布在标签 `v0.1.0`（那时只有《傍晚》一首）。需求见 [PRD.md](PRD.md)。

## 翻唱：一首歌怎么走

```
歌：Suno 分轨，或只有整首音频（B 站 / 本地文件）
   │  分离：audio-separator —— Mel-Roformer 分人声 / 伴奏 → karaoke 模型拆主唱 / 叠唱；主唱缺的段用整条人声补
   ▼
主唱
   │  扒谱：Vocal2Midi —— GAME 切音 + Qwen3-ASR 听写歌词；basic-pitch 多声部当挑八度的第二个裁判
   ▼
扒出的音符 + 听写的歌词
   │  修歌词：用作者给的歌词，按拼音全局对齐，只改字、不动音；和听写对不上的整行不放
   │  挑八度：两个八度一起唱的整句取上面那个（默认开；可以说「这首不挑八度」关掉，见下）
   │  作者定的规矩：句首字跑到上一句末尾 → 还回去；长音截两段、后一段写韵母；念唱 → 整句一个音，作者自己调
   │  （英文、日语：歌词交给 Vocal2Midi 自己对齐；修字和上面的规矩是按中文拼音定的，不用）
   ▼
   │  找拍子：整首量速度 → 分段 → 每段找「1」→ 小节线 → 速度表（自由前奏 / 尾声不上网格）→ 吸格线
   ▼
新的 .svp（不碰作者自己的工程）→ 作者听、改剩下的少数地方
```

一首约 11–18 分钟机器时间（分离换显卡以后约 75 秒；最慢的是找拍子，单线程 9–17 分钟），不用人看着；
9 步串成了一条命令 [worker/cover_run.py](https://github.com/SV-Agent-Lab/SV-Agent-Plugins/blob/main/worker/cover_run.py)（在插件仓库），平时在 DSH 里一句话调起（[dsh/plugins/sv-cover/](dsh/plugins/sv-cover)）。

### 10-01 在 DSH 里翻的六首

| 曲 | 语言 | 来源 | 结果 | 作者的评价 |
|---|---|---|---|---|
| 《那些我恐惧至极的事》 | 中文 | B 站 | 128 BPM；603 字放上 586 | 很不错 |
| 《祈愿》 | 中文 | B 站 | 120 BPM；394 字放上 387 | 很不错 |
| 《怪物》 | 日语 | B 站 | 170 BPM；690 个音节按顺序放上 659 | 很不错（「没想到日语的辨识能力不错」） |
| 《调查中》 | 中文 | B 站（兰音的翻唱） | 164 BPM；挑八度改的、能判断的 21 个全错（另 34 个判断不了），关掉以后差八度 21 → 0 | 关掉挑八度那版：「效果好很多，可以了先这样」 |
| 《倒瞰清白》 | 中文 | B 站 | 80 BPM；大部分是戏腔 | 戏腔部分有很大问题 —— 以后再做（不是主流歌曲） |
| 《INTERGALACTIA》 | 英文 | B 站（IA 唱英文） | 128 BPM；音高大多对，分词乱（三分之一的音是拖音 / 接续音节） | 不行（日语声库唱英文，识别很奇怪） |

**挑八度的教训**：这一步是《傍晚》上学来的（Suno 常上下两个八度一起唱）。拿主唱分轨自己的音高一个个对，六首里它改了 126 个音的八度，录音只站它这边 1 次、站原来的 80 次 ——
这几首往下跳的是真跳。作者定：先不改默认，加开关（`cover_run` 的 `octave_pick`，说「这首不挑八度」就关）。

### 之前（M1）的五首

| 曲 | 来源 | 拍子 | 结果 | 作者的评价 |
|---|---|---|---|---|
| 《傍晚》（作者自己的歌） | Suno 分轨 | 131.98 BPM，尾声自由 | 歌词 185 字全对上；打分见下表 | 「这首歌通过了」 |
| 《潮声回响》 | B 站整首 | 分段变速 82.02 → 86.00 → 81.97 | 拆出主唱后，同一句里跳过去又跳回来的 4 处 → 0 | 「扒谱听感还可以 … 比SV的扒谱好太多了」 |
| 《刽子手》 | B 站 | 130 BPM | 作者改第 2 版：317 个音里 249 个没动；之后照作者改的定了三条规矩 | 「可以了」 |
| 《逃跑的天使》 | B 站 | 125 BPM | 583 字放上 579 | 「效果非常好 … 基本能100%正确识别了」 |
| 《天星问》 | 拜年纪 | 77 BPM | 古文听写只有 75%，464 字全放上 | 「可以」 |

**除了《傍晚》，都是别人的作品：音频、歌词、工程都只在本地用来测试，不进仓库。**

### 《傍晚》上的打分

**演示：[demo/傍晚](demo/傍晚)** —— 作者版和 AI 版工程都在（CC BY-NC 4.0）。对作者终稿打分（起音差 ≤ 50 ms 且音高差 ≤ 50 音分算扒对）：

| 做法 | 音符 F1 | 歌词 |
|---|---|---|
| basic-pitch 直接扒（含「有人声版 − 伴奏版」的做法） | 0.25–0.34 | 没有，或按顺序填、从头错位 |
| Vocal2Midi（GAME），只听写 | 0.573 | 94% |
| **+ 按作者歌词修歌词 + 挑八度（r05）** | 0.542 / **0.681**¹ | **185 / 185** |
| 参照：作者自己 04-12 第一版对 04-17 终稿 | 0.875 | —— |

¹ 1:56–2:14 作者把主唱放在下八度、上八度做成和声；按作者的和声算 0.681（八度错只剩 1 个），按主唱算 0.542。

只有这一首有作者终稿当标准答案；别的歌靠作者听和改，再加上拿录音本身当第二个裁判。

### 做法上的几个要点

每一步都有自检（故意注入缺陷，必须测得出）和第二个裁判（不只拿作者版当答案，也拿录音本身去对质）。

- **切音是最难的**：通用扒谱模型会把一个字切碎、音偏短；专门扒人声的 [GAME](https://github.com/openvpi/GAME) 基本解决（起音 F1 0.50 → 0.78）
- **歌词**：翻唱时作者会给歌词 → 按拼音全局对齐（近似音、多音少字都处理）。**音准优先**：只改字；主唱没唱的句子宁可不放，也不硬塞
- **八度**：Suno 常上下两个八度叠唱，GAME 每个音只能挑一个、会忽上忽下 → 录音里确认两个八度的句子整句取上面那个。
  只适合这种歌：10-01 的六首里它多半改错，所以加了开关（默认开）
- **规矩从作者改的版本学，不凭空造音**：每条规矩都有作者改过的地方当依据，上线前拿别的歌（尤其《傍晚》终稿）当第二个裁判，不能改坏
- **拍子从音频量，不信显示的数**：Suno 显示的速度、SynthV 存的速度都只当候选，两个裁判对上才算
- **不做的**：和声识别（以后和声由我们自己写）、乐器 MIDI（伴奏用分出来的）

## 怎么复现

探针代码在 [spikes/](spikes)，是一次性验证代码，**里面写死了本机路径**（`E:/sv-agent-data/…`），要改成你自己的。
一首歌一条命令：插件仓库的 [worker/cover_run.py](https://github.com/SV-Agent-Lab/SV-Agent-Plugins/blob/main/worker/cover_run.py)（本机的程序和模型路径在 `~/.sv-agent/config.json`，模板是 [config.example.json](https://github.com/SV-Agent-Lab/SV-Agent-Plugins/blob/main/config.example.json)；先跑 `python worker/run.py doctor` 体检；用法见 [worker/README.md](https://github.com/SV-Agent-Lab/SV-Agent-Plugins/blob/main/worker/README.md)）。
日语歌词的读音借用 fugashi + unidic-lite（Vocal2Midi 要的 pyopenjtalk 在 Windows 上没有现成的包）。

| 要准备的 | 从哪来 |
|---|---|
| Vocal2Midi（提交 `839155c`） | [Xiantaidu/Vocal2Midi](https://github.com/Xiantaidu/Vocal2Midi)（Apache-2.0） |
| GAME-1.0.3-medium-onnx | [openvpi/GAME](https://github.com/openvpi/GAME/releases) 发布页（MIT） |
| 1218_hfa_model_new_dict | [wolfgitpr/HubertFA](https://github.com/wolfgitpr/HubertFA/releases) 发布页 |
| Qwen3-ASR-1.7B-DML | Hugging Face `xian-taidu/Qwen3-ASR-1.7B-DML` |
| llama.cpp 的 Windows DLL | [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp/releases) **b9174**：Vocal2Midi 写死了结构体，只有 2026-01-08 到 05-11 之间的版本对得上 |
| audio-separator + 两个分离模型 | [karaokenerds/python-audio-separator](https://github.com/karaokenerds/python-audio-separator)（MIT，用的 0.47.0）；模型第一次用时自动下载（`vocals_mel_band_roformer.ckpt`、`mel_band_roformer_karaoke_aufr33_viperx_sdr_10.1956.ckpt`） |
| basic-pitch | [spotify/basic-pitch](https://github.com/spotify/basic-pitch)（Apache-2.0；Python 3.11 的环境，numpy 要钉 1.26.4；12-06 起直接调它，不再借 SynthVCopilot 的 pi-audio） |
| yt-dlp、ffmpeg | 只有整首音频的歌：下载（不登录、只下音频）和转 wav |
| Synthesizer V Studio 2 Pro + 声库 | 打开和渲染工程 |

《傍晚》存成了基线：标签 `m1-melody-r05-baseline`，回归检查（插件仓库的 [spikes/m1-02-harmony/regress_r05.py](https://github.com/SV-Agent-Lab/SV-Agent-Plugins/blob/main/spikes/m1-02-harmony/regress_r05.py)）要求逐个音一模一样。

v3 的平台（DSH）在本机怎么搭：补丁、启动脚本和换机器重搭的步骤在 [dsh/](dsh)，为什么这么搭见 [docs/v3/s0-dsh.md](docs/v3/s0-dsh.md)。

## 仓库里有什么

| 位置 | 是什么 |
|---|---|
| [PRD.md](PRD.md) | 产品需求（给作者本人看） |
| [docs/m0/](docs/m0) | 可行性验证记录（SynthV / FL 工程读写、钢琴试听、发布入口等） |
| [docs/m1/](docs/m1) | 翻唱链路的站末材料：五首歌、失败案例、成本 |
| [docs/v3/](docs/v3) | v3 各阶段的笔记（阶段 0：原样跑通 DSH；阶段 1：Project 插件；阶段 2：Artifact 插件；阶段 3–4：Cover Skill 和六首；阶段 6：创作记忆；阶段 10 提前：歌词视频） |
| [dsh/](dsh) | DSH 本机配置的副本；我们自己写的 DSH 插件（[dsh/plugins/](dsh/plugins)：sv-project、sv-artifact、sv-cover、sv-memory、sv-video）和技能说明（[dsh/skills/](dsh/skills)） |
| [SV-Agent-Plugins](https://github.com/SV-Agent-Lab/SV-Agent-Plugins)（另一个仓库） | 工具和 skill：翻唱扒谱（[worker/](https://github.com/SV-Agent-Lab/SV-Agent-Plugins/tree/main/worker) + [spikes/](https://github.com/SV-Agent-Lab/SV-Agent-Plugins/tree/main/spikes) 里扒谱、挑八度、修歌词、找拍子四个）、改完以后、曲绘 PV（[mv/](https://github.com/SV-Agent-Lab/SV-Agent-Plugins/tree/main/mv)）、语谱图；12-06 连同历史从这里拆过去 |
| [spikes/m2-01-local-llm/](spikes/m2-01-local-llm) | 本地大模型（Qwen3.8-27B）测速 |
| [demo/傍晚/](demo/傍晚) | 演示：作者版 + AI 版 |

## 许可

- 代码：Apache-2.0（[LICENSE](LICENSE)）
- [demo/傍晚/](demo/傍晚)：CC BY-NC 4.0（署名，不可商用）
- 第三方工具和模型（含 DSH）各有各的许可，本仓库不再分发

## AI 参与说明

《傍晚》的原曲（旋律、编曲、原唱）由 Suno 根据作者的歌词生成；AI 扒谱用到 GAME、Qwen3-ASR、basic-pitch 等模型，分离用到 audio-separator 的模型；
作者版由作者手工完成。本仓库的代码和文档在 AI 编程助手的协助下编写。
