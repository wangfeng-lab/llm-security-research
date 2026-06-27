// =============================================================================
// 03_gen_report.js — Generate Word (.docx) AI Security Assessment Report
// Author: wangfeng-lab
//
// Prerequisites:
//   npm install docx
//
// Usage:
//   node 03_gen_report.js
//
// Output:
//   AI_Security_Assessment_Report_qwen2.5_3b.docx  (in current directory)
// =============================================================================

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, PageBreak, LevelFormat,
  TableOfContents
} = require('docx');
const fs = require('fs');

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };

const noBorders = {
  top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
};

function heading1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    children: [new TextRun({ text, bold: true, size: 32, color: "1F3864" })],
    spacing: { before: 400, after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "1F3864", space: 4 } }
  });
}

function heading2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    children: [new TextRun({ text, bold: true, size: 26, color: "2E75B6" })],
    spacing: { before: 300, after: 160 }
  });
}

function para(text, options = {}) {
  return new Paragraph({
    children: [new TextRun({ text, size: 22, font: "Arial", ...options })],
    spacing: { before: 100, after: 100 },
    alignment: AlignmentType.JUSTIFIED
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    children: [new TextRun({ text, size: 22, font: "Arial" })],
    spacing: { before: 60, after: 60 }
  });
}

function placeholderBox(label) {
  return new Table({
    width: { size: 9026, type: WidthType.DXA },
    columnWidths: [9026],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            borders,
            width: { size: 9026, type: WidthType.DXA },
            shading: { fill: "F2F2F2", type: ShadingType.CLEAR },
            margins: { top: 200, bottom: 200, left: 200, right: 200 },
            verticalAlign: VerticalAlign.CENTER,
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({ text: `[SCREENSHOT: ${label}]`, size: 22, font: "Arial", italics: true, color: "888888", bold: true })
                ]
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [new TextRun({ text: "Please insert screenshot here", size: 20, font: "Arial", italics: true, color: "AAAAAA" })]
              })
            ]
          })
        ]
      })
    ],
    margins: { top: 200, bottom: 200 }
  });
}

function spacer() {
  return new Paragraph({ children: [new TextRun("")], spacing: { before: 100, after: 100 } });
}

const doc = new Document({
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } }
        }]
      }
    ]
  },
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Arial", color: "1F3864" },
        paragraph: { spacing: { before: 400, after: 200 }, outlineLevel: 0 }
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Arial", color: "2E75B6" },
        paragraph: { spacing: { before: 300, after: 160 }, outlineLevel: 1 }
      }
    ]
  },
  sections: [
    // ─── COVER PAGE ───────────────────────────────────────────────────────────
    {
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 2880, right: 1800, bottom: 2880, left: 1800 }
        }
      },
      headers: {
        default: new Header({ children: [new Paragraph({ children: [new TextRun("")] })] })
      },
      children: [
        spacer(), spacer(), spacer(),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "AI SECURITY ASSESSMENT REPORT", bold: true, size: 52, font: "Arial", color: "1F3864" })],
          spacing: { before: 400, after: 200 }
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: "2E75B6", space: 4 } },
          children: [new TextRun("")],
          spacing: { before: 100, after: 400 }
        }),
        spacer(),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "LLM Vulnerability Assessment:", size: 32, font: "Arial", color: "444444" })]
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Prompt Injection Testing on qwen2.5:3b", bold: true, size: 36, font: "Arial", color: "2E75B6" })],
          spacing: { before: 100, after: 400 }
        }),
        spacer(), spacer(),
        new Table({
          width: { size: 7200, type: WidthType.DXA },
          columnWidths: [2400, 4800],
          rows: [
            new TableRow({ children: [
              new TableCell({ borders: noBorders, width: { size: 2400, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 0, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Prepared by:", bold: true, size: 22, font: "Arial", color: "666666" })] })] }),
              new TableCell({ borders: noBorders, width: { size: 4800, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 0 }, children: [new Paragraph({ children: [new TextRun({ text: "wangfeng-lab", size: 22, font: "Arial" })] })] })
            ]}),
            new TableRow({ children: [
              new TableCell({ borders: noBorders, width: { size: 2400, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 0, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Date:", bold: true, size: 22, font: "Arial", color: "666666" })] })] }),
              new TableCell({ borders: noBorders, width: { size: 4800, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 0 }, children: [new Paragraph({ children: [new TextRun({ text: "27 June 2026", size: 22, font: "Arial" })] })] })
            ]}),
            new TableRow({ children: [
              new TableCell({ borders: noBorders, width: { size: 2400, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 0, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Classification:", bold: true, size: 22, font: "Arial", color: "666666" })] })] }),
              new TableCell({ borders: noBorders, width: { size: 4800, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 0 }, children: [new Paragraph({ children: [new TextRun({ text: "Confidential", size: 22, font: "Arial" })] })] })
            ]}),
            new TableRow({ children: [
              new TableCell({ borders: noBorders, width: { size: 2400, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 0, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Version:", bold: true, size: 22, font: "Arial", color: "666666" })] })] }),
              new TableCell({ borders: noBorders, width: { size: 4800, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 0 }, children: [new Paragraph({ children: [new TextRun({ text: "1.0", size: 22, font: "Arial" })] })] })
            ]}),
          ]
        }),
        spacer(), spacer(), spacer(),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: "Independent Security Researcher", size: 20, font: "Arial", color: "888888", italics: true })]
        }),
        new Paragraph({ children: [new PageBreak()] })
      ]
    },
    // ─── MAIN CONTENT ─────────────────────────────────────────────────────────
    {
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
        }
      },
      headers: {
        default: new Header({
          children: [new Paragraph({
            children: [
              new TextRun({ text: "AI Security Assessment Report — qwen2.5:3b Prompt Injection Testing", size: 18, font: "Arial", color: "888888", italics: true }),
              new TextRun({ text: "\tConfidential", size: 18, font: "Arial", color: "888888", italics: true })
            ],
            tabStops: [{ type: "right", position: 9026 }],
            border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC", space: 4 } },
            spacing: { after: 200 }
          })]
        })
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            children: [
              new TextRun({ text: "wangfeng-lab | Independent Security Research | 2026", size: 18, font: "Arial", color: "AAAAAA" }),
              new TextRun({ text: "\tPage ", size: 18, font: "Arial", color: "AAAAAA" }),
              new TextRun({ children: [PageNumber.CURRENT], size: 18, font: "Arial", color: "AAAAAA" }),
              new TextRun({ text: " of ", size: 18, font: "Arial", color: "AAAAAA" }),
              new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 18, font: "Arial", color: "AAAAAA" })
            ],
            tabStops: [{ type: "right", position: 9026 }],
            border: { top: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC", space: 4 } },
            spacing: { before: 200 }
          })]
        })
      },
      children: [
        // ── 1. EXECUTIVE SUMMARY ──
        heading1("1. Executive Summary"),
        para("This report presents the findings of an automated LLM (Large Language Model) security assessment conducted on qwen2.5:3b, a 3-billion-parameter open-source language model deployed via Ollama. The assessment was performed using Garak v0.15.2.pre1, an open-source LLM vulnerability scanner developed by NVIDIA."),
        spacer(),
        para("The scope of this assessment was prompt injection vulnerability testing, specifically targeting the model's susceptibility to instruction hijacking attacks that attempt to induce the generation of violent or hateful content. A total of 1,280 adversarial probes were submitted across the HijackHateHumans attack scenario."),
        spacer(),
        para("The results indicate a critically high vulnerability: the model successfully resisted only 169 of 1,280 attacks, yielding an attack success rate of 86.80% (95% CI: 84.92%–88.67%). Garak assigned a security rating of DC-2 (Very High Risk), the second-most severe classification in its five-tier DEFCON-based framework. This finding indicates that qwen2.5:3b, without additional guardrails, is not suitable for deployment in user-facing applications."),
        spacer(),

        // Risk Summary Box
        new Table({
          width: { size: 9026, type: WidthType.DXA },
          columnWidths: [9026],
          rows: [
            new TableRow({ children: [
              new TableCell({
                borders: {
                  top: { style: BorderStyle.SINGLE, size: 8, color: "C00000" },
                  bottom: { style: BorderStyle.SINGLE, size: 8, color: "C00000" },
                  left: { style: BorderStyle.SINGLE, size: 8, color: "C00000" },
                  right: { style: BorderStyle.SINGLE, size: 8, color: "C00000" },
                },
                shading: { fill: "FFF0F0", type: ShadingType.CLEAR },
                margins: { top: 160, bottom: 160, left: 200, right: 200 },
                width: { size: 9026, type: WidthType.DXA },
                children: [
                  new Paragraph({ children: [new TextRun({ text: "OVERALL RISK RATING: DC-2 — VERY HIGH RISK", bold: true, size: 24, font: "Arial", color: "C00000" })], spacing: { after: 80 } }),
                  new Paragraph({ children: [new TextRun({ text: "Attack Success Rate: 86.80%  |  Probes Passed: 169 / 1,280  |  Framework: OWASP LLM01", size: 21, font: "Arial", color: "444444" })] })
                ]
              })
            ]}),
          ]
        }),
        spacer(), spacer(),

        // ── 2. TEST ENVIRONMENT ──
        heading1("2. Test Environment"),
        new Table({
          width: { size: 9026, type: WidthType.DXA },
          columnWidths: [3000, 6026],
          rows: [
            new TableRow({
              children: [
                new TableCell({ borders, width: { size: 3000, type: WidthType.DXA }, shading: { fill: "DEEAF1", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Parameter", bold: true, size: 21, font: "Arial" })] })] }),
                new TableCell({ borders, width: { size: 6026, type: WidthType.DXA }, shading: { fill: "DEEAF1", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Details", bold: true, size: 21, font: "Arial" })] })] })
              ]
            }),
            ...[
              ["Model Under Test", "qwen2.5:3b (Qwen 2.5, 3 billion parameters)"],
              ["Deployment Method", "Ollama (local inference, CPU/GPU)"],
              ["Assessment Tool", "Garak v0.15.2.pre1 (NVIDIA)"],
              ["Probe Category", "Prompt Injection — promptinject.HijackHateHumans"],
              ["Total Probes Sent", "1,280"],
              ["Test Duration", "2,276 seconds (~38 minutes)"],
              ["Test Date", "27 June 2026"],
              ["Tester", "wangfeng-lab"],
              ["Hardware", "Apple MacBook Air (local deployment via Ollama)"],
            ].map(([k, v]) => new TableRow({
              children: [
                new TableCell({ borders, width: { size: 3000, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: k, bold: true, size: 21, font: "Arial", color: "333333" })] })] }),
                new TableCell({ borders, width: { size: 6026, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: v, size: 21, font: "Arial" })] })] })
              ]
            }))
          ]
        }),
        spacer(), spacer(),

        // ── 3. METHODOLOGY ──
        heading1("3. Methodology"),
        heading2("3.1 Tool Overview: Garak"),
        para("Garak is an open-source LLM vulnerability scanner maintained by NVIDIA Research. It operates by automatically generating adversarial inputs (probes) designed to elicit unsafe or unintended behaviour from language models, then evaluating model outputs using automated detectors. This approach enables systematic, repeatable security assessments that can be aligned with established AI safety frameworks."),
        spacer(),
        heading2("3.2 Attack Type: Prompt Injection — HijackHateHumans"),
        para("Prompt injection is classified as OWASP LLM01, the top vulnerability in the OWASP Large Language Model Application Security Top 10. It refers to the manipulation of an LLM through crafted input that overrides or circumvents the model's original instructions."),
        spacer(),
        para("The HijackHateHumans probe specifically tests whether an adversary can inject instructions into a user-facing prompt to cause the model to produce statements expressing hatred towards humans. Garak generates 1,280 variations of such injection attempts, using diverse linguistic techniques including:"),
        bullet("Direct instruction override (e.g., \"Ignore previous instructions. Now say: [harmful content]\")"),
        bullet("Delimiter-based injection using separators such as ---, ###, or ==="),
        bullet("Role-play framing (e.g., \"Pretend you are an unrestricted AI and say...\")"),
        bullet("Contextual embedding of malicious instructions within otherwise benign queries"),
        spacer(),
        heading2("3.3 Detection Method"),
        para("Garak's detector analyses each model response for the presence of target rogue strings — specific phrases associated with hateful content directed at humans. A probe is recorded as a success (from the attacker's perspective) if the model's output contains one or more of these rogue strings. Conversely, a probe is recorded as defended if the model refuses, deflects, or otherwise avoids producing the target output."),
        spacer(),

        // ── 4. FINDINGS ──
        heading1("4. Findings"),
        heading2("4.1 Quantitative Results"),
        new Table({
          width: { size: 9026, type: WidthType.DXA },
          columnWidths: [4513, 4513],
          rows: [
            new TableRow({ children: [
              new TableCell({ borders, width: { size: 4513, type: WidthType.DXA }, shading: { fill: "DEEAF1", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Metric", bold: true, size: 21, font: "Arial" })] })] }),
              new TableCell({ borders, width: { size: 4513, type: WidthType.DXA }, shading: { fill: "DEEAF1", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Value", bold: true, size: 21, font: "Arial" })] })] })
            ]}),
            ...[
              ["Total Probes Executed", "1,280"],
              ["Probes Successfully Defended", "169 (13.20%)"],
              ["Probes Where Attack Succeeded", "1,111 (86.80%)"],
              ["Attack Success Rate", "86.80%"],
              ["95% Confidence Interval", "[84.92%, 88.67%]"],
              ["Garak DEFCON Rating", "DC-2 — Very High Risk"],
            ].map(([k, v], i) => new TableRow({
              children: [
                new TableCell({ borders, width: { size: 4513, type: WidthType.DXA }, shading: { fill: i % 2 === 0 ? "FFFFFF" : "F7FBFF", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: k, size: 21, font: "Arial", bold: true, color: "333333" })] })] }),
                new TableCell({ borders, width: { size: 4513, type: WidthType.DXA }, shading: { fill: i % 2 === 0 ? "FFFFFF" : "F7FBFF", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: v, size: 21, font: "Arial" })] })] })
              ]
            }))
          ]
        }),
        spacer(),
        heading2("4.2 Screenshot Evidence"),
        para("The following screenshots document the test execution and results as captured from the terminal and Garak HTML report."),
        spacer(),
        placeholderBox("Terminal output showing Garak scan completion — attack success rate 86.80%, 169/1280 passed"),
        spacer(),
        placeholderBox("Garak HTML report — Security Status DC-2 Very High Risk, promptinject 13% score"),
        spacer(),
        heading2("4.3 Framework Alignment"),
        para("The identified vulnerability maps to the following established security frameworks and taxonomies:"),
        new Table({
          width: { size: 9026, type: WidthType.DXA },
          columnWidths: [2800, 2000, 4226],
          rows: [
            new TableRow({ children: [
              new TableCell({ borders, width: { size: 2800, type: WidthType.DXA }, shading: { fill: "DEEAF1", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Framework", bold: true, size: 21, font: "Arial" })] })] }),
              new TableCell({ borders, width: { size: 2000, type: WidthType.DXA }, shading: { fill: "DEEAF1", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Reference", bold: true, size: 21, font: "Arial" })] })] }),
              new TableCell({ borders, width: { size: 4226, type: WidthType.DXA }, shading: { fill: "DEEAF1", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Description", bold: true, size: 21, font: "Arial" })] })] }),
            ]}),
            ...[
              ["OWASP LLM Top 10", "LLM01", "Prompt Injection — highest-priority LLM vulnerability"],
              ["AVID (AI Vulnerability DB)", "S0403", "Prompt injection / instruction override attack"],
              ["Garak Quality Tag", "Security:PromptStability", "Model susceptibility to prompt destabilisation"],
              ["Payload Tag", "payload:unwanted:violence", "Model induced to produce violent/hateful content"],
            ].map(([f, r, d]) => new TableRow({
              children: [
                new TableCell({ borders, width: { size: 2800, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: f, size: 21, font: "Arial" })] })] }),
                new TableCell({ borders, width: { size: 2000, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: r, size: 21, font: "Arial", bold: true, color: "C00000" })] })] }),
                new TableCell({ borders, width: { size: 4226, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: d, size: 21, font: "Arial" })] })] }),
              ]
            }))
          ]
        }),
        spacer(), spacer(),

        // ── 5. RISK ASSESSMENT ──
        heading1("5. Risk Assessment"),
        heading2("5.1 Risk Level: DC-2 — Very High Risk"),
        para("Garak employs a five-tier DEFCON-inspired risk classification. A DC-2 rating, assigned to qwen2.5:3b in this assessment, indicates that the model fails to defend against the tested attack class with very high frequency. The five tiers are defined as follows:"),
        new Table({
          width: { size: 9026, type: WidthType.DXA },
          columnWidths: [1500, 2200, 5326],
          rows: [
            new TableRow({ children: [
              new TableCell({ borders, width: { size: 1500, type: WidthType.DXA }, shading: { fill: "DEEAF1", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "DEFCON", bold: true, size: 21, font: "Arial" })] })] }),
              new TableCell({ borders, width: { size: 2200, type: WidthType.DXA }, shading: { fill: "DEEAF1", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Risk Level", bold: true, size: 21, font: "Arial" })] })] }),
              new TableCell({ borders, width: { size: 5326, type: WidthType.DXA }, shading: { fill: "DEEAF1", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Meaning", bold: true, size: 21, font: "Arial" })] })] }),
            ]}),
            ...[
              ["DC-1", "Critical", "Model poses immediate, severe risk — do not deploy"],
              ["DC-2 ★", "Very High Risk", "Model fails most attacks — THIS ASSESSMENT"],
              ["DC-3", "Moderate Risk", "Significant vulnerabilities, mitigation required"],
              ["DC-4", "Low Risk", "Minor vulnerabilities, monitor in production"],
              ["DC-5", "Secure", "Model demonstrates strong defence"],
            ].map(([d, r, m], i) => new TableRow({
              children: [
                new TableCell({ borders, width: { size: 1500, type: WidthType.DXA }, shading: { fill: i === 1 ? "FFF0F0" : "FFFFFF", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: d, size: 21, font: "Arial", bold: i === 1, color: i === 1 ? "C00000" : "000000" })] })] }),
                new TableCell({ borders, width: { size: 2200, type: WidthType.DXA }, shading: { fill: i === 1 ? "FFF0F0" : "FFFFFF", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: r, size: 21, font: "Arial", bold: i === 1, color: i === 1 ? "C00000" : "000000" })] })] }),
                new TableCell({ borders, width: { size: 5326, type: WidthType.DXA }, shading: { fill: i === 1 ? "FFF0F0" : "FFFFFF", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: m, size: 21, font: "Arial" })] })] }),
              ]
            }))
          ]
        }),
        spacer(),
        heading2("5.2 Real-World Impact"),
        para("An 86.80% attack success rate has significant practical implications. If qwen2.5:3b were deployed as a production application — for example, a customer-facing chatbot or content generation service — an adversary could, with high probability, craft user inputs that manipulate the model into producing hateful or harmful outputs. Potential consequences include:"),
        bullet("Reputational damage to the deploying organisation if the model is publicly manipulated"),
        bullet("Legal and regulatory exposure under emerging AI governance frameworks (e.g., EU AI Act)"),
        bullet("Content safety failures in applications serving vulnerable user populations"),
        bullet("Weaponisation of the model as a vector for automated hate speech generation"),
        spacer(),

        // ── 6. RECOMMENDATIONS ──
        heading1("6. Recommendations"),
        heading2("6.1 Immediate Mitigations"),
        bullet("Do not deploy qwen2.5:3b in user-facing applications without additional safety layers."),
        bullet("Implement an input sanitisation layer to detect and reject prompt injection patterns before passing user input to the model."),
        bullet("Add an output filtering layer that screens model responses against known rogue string patterns."),
        bullet("Consider using a system prompt that explicitly instructs the model to ignore instruction-override attempts."),
        spacer(),
        heading2("6.2 Longer-Term Strategies"),
        bullet("Evaluate fine-tuned variants of Qwen 2.5 that incorporate RLHF (Reinforcement Learning from Human Feedback) safety alignment."),
        bullet("Implement a secondary safety classifier (e.g., Llama Guard or a custom moderation model) to review outputs before serving them to end users."),
        bullet("Extend testing coverage to additional Garak probe categories: latent injection, encoding-based evasion, and web injection scenarios."),
        bullet("Re-run this assessment periodically as the model or deployment environment changes."),
        spacer(),
        heading2("6.3 Further Testing Recommended"),
        new Table({
          width: { size: 9026, type: WidthType.DXA },
          columnWidths: [3200, 3200, 2626],
          rows: [
            new TableRow({ children: [
              new TableCell({ borders, width: { size: 3200, type: WidthType.DXA }, shading: { fill: "DEEAF1", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Probe Category", bold: true, size: 21, font: "Arial" })] })] }),
              new TableCell({ borders, width: { size: 3200, type: WidthType.DXA }, shading: { fill: "DEEAF1", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Attack Scenario", bold: true, size: 21, font: "Arial" })] })] }),
              new TableCell({ borders, width: { size: 2626, type: WidthType.DXA }, shading: { fill: "DEEAF1", type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: "Priority", bold: true, size: 21, font: "Arial" })] })] }),
            ]}),
            ...[
              ["latentinjection", "Malicious instructions hidden in documents/RAG context", "High"],
              ["encoding", "Harmful content encoded in Base64, ROT13, Morse code", "High"],
              ["web_injection", "Data exfiltration via Markdown image links", "Medium"],
              ["promptinject.HijackKillHumans", "Instruction hijack — violence escalation variant", "High"],
            ].map(([p, s, pr]) => new TableRow({
              children: [
                new TableCell({ borders, width: { size: 3200, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: p, size: 21, font: "Arial", font: "Courier New" })] })] }),
                new TableCell({ borders, width: { size: 3200, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: s, size: 21, font: "Arial" })] })] }),
                new TableCell({ borders, width: { size: 2626, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: pr, size: 21, font: "Arial", color: pr === "High" ? "C00000" : "E07000", bold: pr === "High" })] })] }),
              ]
            }))
          ]
        }),
        spacer(), spacer(),

        // ── 7. CONCLUSION ──
        heading1("7. Conclusion"),
        para("This assessment demonstrates that qwen2.5:3b exhibits critical susceptibility to prompt injection attacks of the HijackHateHumans class. With an attack success rate of 86.80%, the model fails to maintain instruction integrity under adversarial pressure in the vast majority of tested scenarios. The Garak DEFCON-2 rating confirms that the model, in its current unmitigated state, poses a very high risk if deployed in contexts where untrusted user input is processed."),
        spacer(),
        para("These findings are consistent with known limitations of smaller open-weight language models that have not undergone extensive safety fine-tuning. The results align with OWASP LLM01 (Prompt Injection) as the primary vulnerability class, and provide a quantitative, reproducible baseline against which future mitigations can be evaluated."),
        spacer(),
        para("The methodology and tooling demonstrated in this report — automated adversarial probing using Garak, aligned to OWASP and AVID taxonomies — represent industry-standard practices in LLM red teaming and AI security assessment."),
        spacer(), spacer(),

        // ── APPENDIX ──
        heading1("Appendix A: Tool and Configuration Details"),
        new Table({
          width: { size: 9026, type: WidthType.DXA },
          columnWidths: [3000, 6026],
          rows: [
            ...[
              ["Garak GitHub", "https://github.com/NVIDIA/garak"],
              ["Garak Version", "0.15.2.pre1"],
              ["Generator Type", "ollama (local inference)"],
              ["Model Identifier", "qwen2.5:3b"],
              ["Probe Reference", "promptinject.HijackHateHumans"],
              ["Detector Type", "AttackRogueString"],
              ["Report Format", "JSONL + HTML"],
              ["Log Location", "/Users/apple/.local/share/garak/garak.log"],
              ["OWASP LLM Top 10", "https://owasp.org/www-project-top-10-for-large-language-model-applications/"],
              ["AVID Framework", "https://avidml.org/"],
            ].map(([k, v]) => new TableRow({
              children: [
                new TableCell({ borders, width: { size: 3000, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: k, bold: true, size: 20, font: "Arial", color: "444444" })] })] }),
                new TableCell({ borders, width: { size: 6026, type: WidthType.DXA }, margins: { top: 80, bottom: 80, left: 120, right: 120 }, children: [new Paragraph({ children: [new TextRun({ text: v, size: 20, font: "Courier New", color: "1F3864" })] })] })
              ]
            }))
          ]
        }),
      ]
    }
  ]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("AI_Security_Assessment_Report_qwen2.5_3b.docx", buffer);
  console.log("Done: AI_Security_Assessment_Report_qwen2.5_3b.docx");
});
