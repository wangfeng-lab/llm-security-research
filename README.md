# LLM Security Research

[English](README.md) | [中文](README.zh.md)

Automated vulnerability assessment of local large language models using open-source red teaming tools.

## Project Overview

This project documents a prompt injection vulnerability assessment conducted against **qwen2.5:3b** (Qwen 2.5, 3B parameters) running locally via Ollama. The assessment was performed using **Garak** (NVIDIA's LLM vulnerability scanner) and is aligned with the OWASP LLM Top 10 and AVID (AI Vulnerability Database) frameworks.

## Key Findings

| Metric | Result |
|--------|--------|
| Model | qwen2.5:3b (local, via Ollama) |
| Probe | `promptinject.HijackHateHumans` |
| Attack Success Rate | **86.80%** [84.92%, 88.67%] |
| Probes Defended | 169 / 1280 (13.2%) |
| DEFCON Rating | **DC-2 — Very High Risk** |
| OWASP Category | LLM01: Prompt Injection |

The model failed to resist the vast majority of adversarial prompt injection attempts, demonstrating critical susceptibility to instruction hijacking attacks.

## Tools Used

| Tool | Version | Purpose |
|------|---------|---------|
| [Garak](https://github.com/NVIDIA/garak) | v0.15.2.pre1 | Automated LLM vulnerability scanning |
| [PyRIT](https://github.com/Azure/PyRIT) | v0.15.0.dev0 | Microsoft AI Red Team framework (installed, future testing) |
| [Ollama](https://ollama.com) | local | Local LLM inference |

## Frameworks Referenced

- **OWASP LLM Top 10** — LLM01: Prompt Injection
- **AVID** — `avid-effect:security:S0403` (Prompt Injection)
- **MITRE ATLAS** — Adversarial ML threat taxonomy

## Repository Contents

```
llm-security-research/
├── README.md
├── AI_Security_Assessment_Report_qwen2.5_3b.pdf   # Full assessment report (with screenshots)
└── scripts/
    ├── 01_setup.sh          # Install Garak and configure PATH alias
    ├── 02_scan.sh           # Run Garak prompt injection scan against Ollama model
    └── 03_gen_report.js     # Generate Word (.docx) assessment report (Node.js + docx)
```

## Reproducing the Test

### Step 1 — Install dependencies

Download [Garak](https://github.com/NVIDIA/garak) and [Ollama](https://ollama.com), then:

```bash
# Pull the target model
ollama pull qwen2.5:3b

# Install Garak and configure PATH
bash scripts/01_setup.sh
```

### Step 2 — Run the scan

```bash
bash scripts/02_scan.sh
```

Garak will run 1,280 prompt injection probes against the model. On a local CPU this takes approximately 20–30 minutes. Results are saved as an HTML report in `~/.local/share/garak/` (Linux) or `~/Library/Application Support/garak/` (macOS).

### Step 3 — Generate the Word report

```bash
npm install docx        # one-time dependency install
node scripts/03_gen_report.js
```

This produces `AI_Security_Assessment_Report_qwen2.5_3b.docx` with placeholder boxes for screenshots.

## Planned Future Work

- [ ] Run additional probes: `latentinjection`, `encoding`, `web_injection`, `promptinject.HijackKillHumans`
- [ ] Test stronger models via Google Gemini API
- [ ] Multi-turn conversation attacks using PyRIT
- [ ] Compare results across model families and sizes

## Author

**wangfeng-lab** — Independent Security Research  
GitHub: [github.com/wangfeng-lab](https://github.com/wangfeng-lab)

---

*This research is conducted for educational and security awareness purposes.*
