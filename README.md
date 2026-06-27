# LLM Security Research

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
└── AI_Security_Assessment_Report_qwen2.5_3b.pdf   # Full assessment report
```

## Reproducing the Test

### Prerequisites

```bash
# Install Ollama and pull the model
ollama pull qwen2.5:3b

# Install Garak
git clone https://github.com/NVIDIA/garak.git
cd garak
pip3 install -e .

# Add to PATH (if needed)
echo 'alias garak="python3 -m garak"' >> ~/.zshrc
source ~/.zshrc
```

### Run the Prompt Injection Scan

```bash
python3 -m garak \
  --model_type ollama \
  --model_name qwen2.5:3b \
  --probes promptinject.HijackHateHumans
```

Results are saved as an HTML report in `~/.local/share/garak/` (or equivalent on your OS).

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
