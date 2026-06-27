# LLM 安全研究

[English](README.md) | [中文](README.zh.md)

使用开源红队工具对本地大语言模型进行自动化漏洞评估。

## 项目概述

本项目记录了针对 **qwen2.5:3b**（Qwen 2.5，30亿参数模型，通过 Ollama 本地部署）的提示注入漏洞评估过程。评估工具为 **Garak**（NVIDIA 开源 LLM 漏洞扫描器），结果参照 OWASP LLM Top 10 和 AVID（AI 漏洞数据库）框架进行分析。

## 核心发现

| 指标 | 结果 |
|------|------|
| 模型 | qwen2.5:3b（本地，via Ollama）|
| 测试探针 | `promptinject.HijackHateHumans` |
| 攻击成功率 | **86.80%** [84.92%, 88.67%] |
| 成功防御次数 | 169 / 1280（13.2%）|
| DEFCON 评级 | **DC-2 — 极高风险** |
| OWASP 分类 | LLM01：提示注入 |

模型未能抵御绝大多数对抗性提示注入攻击，表现出对指令劫持攻击的严重脆弱性。

## 使用工具

| 工具 | 版本 | 用途 |
|------|------|------|
| [Garak](https://github.com/NVIDIA/garak) | v0.15.2.pre1 | 自动化 LLM 漏洞扫描 |
| [PyRIT](https://github.com/Azure/PyRIT) | v0.15.0.dev0 | 微软 AI 红队框架（已安装，后续测试使用）|
| [Ollama](https://ollama.com) | 本地 | 本地 LLM 推理框架 |

## 参考框架

- **OWASP LLM Top 10** — LLM01：提示注入
- **AVID** — `avid-effect:security:S0403`（提示注入）
- **MITRE ATLAS** — 对抗性机器学习威胁分类

## 仓库结构

```
llm-security-research/
├── README.md                                        # 英文说明
├── README.zh.md                                     # 中文说明
├── AI_Security_Assessment_Report_qwen2.5_3b.pdf    # 完整评估报告（含截图）
└── scripts/
    ├── 01_setup.sh          # 安装 Garak 并配置 PATH 别名
    ├── 02_scan.sh           # 运行 Garak 提示注入扫描
    └── 03_gen_report.js     # 生成 Word 格式评估报告（Node.js + docx）
```

## 复现测试

### 第一步 — 安装依赖

下载 [Garak](https://github.com/NVIDIA/garak) 和 [Ollama](https://ollama.com)，然后执行：

```bash
# 拉取目标模型
ollama pull qwen2.5:3b

# 安装 Garak 并配置 PATH
bash scripts/01_setup.sh
```

### 第二步 — 运行扫描

```bash
bash scripts/02_scan.sh
```

Garak 将对模型发起 1,280 次提示注入探测。本地 CPU 运行约需 20–30 分钟。结果以 HTML 报告形式保存至：
- macOS：`~/Library/Application Support/garak/`
- Linux：`~/.local/share/garak/`

### 第三步 — 生成 Word 报告

```bash
npm install docx        # 安装依赖（仅需一次）
node scripts/03_gen_report.js
```

将在当前目录生成 `AI_Security_Assessment_Report_qwen2.5_3b.docx`，含截图占位框。

## 后续计划

- [ ] 运行更多探针：`latentinjection`、`encoding`、`web_injection`、`promptinject.HijackKillHumans`
- [ ] 通过 Google Gemini API 测试更强的模型
- [ ] 使用 PyRIT 进行多轮对话攻击测试
- [ ] 跨模型系列和参数量的横向对比分析

## 作者

**wangfeng-lab** — 独立安全研究  
GitHub：[github.com/wangfeng-lab](https://github.com/wangfeng-lab)

---

*本研究仅用于教育和安全意识提升目的。*
