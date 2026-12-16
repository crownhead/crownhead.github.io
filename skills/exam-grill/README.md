# 期末追问 · exam-grill

把「看懂了」交给一道新题检验。一次只问一题，卡住时逐步给提示，隔几道题再换个条件回来考。

## 直接试试

- `$exam-grill 高数，今天只练积分起手。每次只让我写第一步，练 5 题。`
- `$exam-grill 按我上传的线代真题考我。先练矩阵的秩，答对了也要核对理由。`
- `$exam-grill 思政开卷，按这份教材给情境题。让我先判断概念，再追问依据。`
- `$exam-grill 严格模拟 3 题，交卷再批改。`

随时说「给一点提示」「直接讲答案」「跳过」「结束」。下次把结尾的续练记录贴回来，就可以接着测。

## 一道题如何分叉

**助教**　A 是三阶方阵，秩为 2。Ax = 0 的基础解系有几个向量？

**学生**　2 个。

**助教**　2 是主元的个数。三个未知量里，有几个可以自由取值？

**学生**　1 个，所以基础解系只有一个向量。

**助教**　对，这次记为提示后完成。

隔两题再换成 3 行 5 列的矩阵，检查学生是否真的知道该用行数还是列数。

## 安装到本地 Codex

把本目录里的 [SKILL.md](./SKILL.md) 和 [agents/openai.yaml](./agents/openai.yaml) 按原结构保存到用户目录下的 `.agents/skills/exam-grill/`。也可以在 Windows PowerShell 里运行以下命令。若目标目录已存在，命令会停止以保护你的修改。

```powershell
$ErrorActionPreference = 'Stop'
$dest = Join-Path $HOME '.agents/skills/exam-grill'
if (Test-Path -LiteralPath $dest) { throw '目标目录已存在，请先检查旧版本。' }
$base = 'https://raw.githubusercontent.com/crownhead/crownhead.github.io/main/skills/exam-grill'
New-Item -ItemType Directory -Path (Join-Path $dest 'agents') -Force | Out-Null
foreach ($file in 'agents/openai.yaml','SKILL.md') {
    Invoke-WebRequest -Uri "$base/$file" -OutFile (Join-Path $dest $file)
}
```

打开新会话，输入 `$exam-grill` 和科目。若你的客户端只支持普通对话，可以把 SKILL.md 的正文作为对话指令使用。仅在 GitHub 发布不会自动安装到 ChatGPT。

## 改成你自己的版本

[SKILL.md](./SKILL.md) 顶部的 description 决定什么时候启用，正文决定怎么教。想改默认题量，改「开场」。想改提示力度，改「按作答分支推进」。[openai.yaml](./agents/openai.yaml) 管显示名称和默认开场白。

这是一个纯指令 Skill，无需额外 API、后台服务或多 Agent 平台。模型可能误判，争议题请对照教材和标准答案。请勿把个人答题记录提交到公开仓库。
