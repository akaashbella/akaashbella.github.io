# Content evidence and editorial decisions

Reviewed October 22, 2026. Source repositories were inspected read-only. Their code, tests, datasets, and operational jobs were not executed or modified.

| Content | Primary evidence | Decision |
| --- | --- | --- |
| Education, experience, coursework, awards | Owner-supplied resume reviewed before publication; unredacted source excluded from current public contents | Follow the supplied professional history; publish only the reviewed redacted PDF. |
| CNN research | `alpha-sweep-training/README.md`, `docs/scientific-specification.md`, `src/alpha_sweep_training/perturbation.py` | Nine source steps do not demonstrate runtime correctness. No scientific findings, verified run completions, or performance curves. |
| ResearchSeek | README, `docs/architecture.md`, `cpp/bindings.cpp`, repository tree | Stage 1 foundation. Indexing, embeddings, retrieval, and benchmarks remain planned, overriding the resume’s completion claims. |
| AgBizLogic | README, `index.html`, original Expo poster | Akaash is group lead. Four-person team deliverables; Wizard-of-Oz prototype and proposal, not deployed production AI. Report published qualitative findings with attribution and no inferred significance. |
| Mauka Energy | README and `index.html`; linked presentation identified | Team commercialization strategy, including NPV/payback work described in resume. Market and revenue projections are assumptions, not realized results. Routing algorithm and IP are not claimed as Akaash’s invention. |
| Spotify IndicLID | README, `main.py`, repository file tree | Public-source pipeline architecture and documented thresholds. No claimed benchmark or runtime verification. IndicLID is external AI4Bharat work. |
| FitTrack | Owner-supplied portfolio specification; public metadata reports a private repository | Publish only the supplied purpose. No private source, data models, authentication, integrations, fitness records, or unverified deployment claims. |
| LinkedIn | Exact link in Mauka Energy’s public `index.html` | Use `https://www.linkedin.com/in/akaash-bella-613865230/`. |
| Other repositories | GitHub metadata and available README/tree material | LearnML, SMTPulse, claw-code, and speedscore-test are forks. Identify learning and external projects clearly; no unsupported contribution claim. |
| Deployment actions | Official Astro guide source, `withastro/docs/main/src/content/docs/en/guides/deploy/github.mdx` | Root user-site `site`, no `base`, official Astro action and Pages deploy action. |

Canonical repository links appear in each case study’s frontmatter. No project API calls run in the browser. Source-review dates describe this editorial review, not guarantees about future repository changes.

## Research update · December 10, 2026

The research article, research case study, homepage feature, and shared experience bullets now reflect public `alpha-sweep-training` commit [`a37ecee2ef41629e7a9adb14fcebd3b81433053b`](https://github.com/akaashbella/alpha-sweep-training/commit/a37ecee2ef41629e7a9adb14fcebd3b81433053b), dated November 30. This supersedes the initial CNN-research row above; other project reviews retain their original dates. All research citations are pinned to the reviewed commit. The research repository was inspected read-only; none of its code, tests, datasets, checkpoints, or HPC jobs were run or changed.

| Evidence at the reviewed commit | Publication decision |
| --- | --- |
| `analysis/loss_geometry_stage1/README.md` | Explain local loss-response fits and empirical 2c proxy; do not describe the proxy as a directly measured Hessian. Its implementation handoff says no completed scientific report was supplied. |
| `analysis/layer_sensitivity_stage2/README.md` and `FULL_EXPERIMENT.md` | Attribute the reported 24-checkpoint / 8,904-validation-pass pilot to the documentation. Distinguish it from the full 240-checkpoint stage protocol's planned 160,080 passes per split and conditional reuse. The handoff lacks actual completed publications and HPC artifacts; no numeric research chart is fabricated. |
| `analysis/hessian_geometry_stage3/README.md` | Explain HVP/Rademacher trace estimation and the initial 384-HVP plan. A planned computation is not a completed curvature result. Keep probe uncertainty distinct from perturbation and training-seed variability. |
| `docs/cifar10-optimization-audit.md`, `docs/cifar100-readiness.md`, Stage 2 provenance contract | Describe attributed baseline instability, fixed per-architecture optimizers, and versioned MobileNet epsilon 0.0316. Do not claim a demonstrated coding defect, guaranteed stability, or execution verified by this portfolio. |

The root README still describes an earlier implementation-only phase. Later stage documentation and current source inventory provide a newer, more specific account. Replacing the old blanket “runtime verification pending” summaries does not certify scientific results. No measured accuracy/curvature values, layer rankings, paper, or new professional-history claims were added. The redacted PDF and deployment workflow are unchanged.

Keep original source documents privately outside the repository. Only `public/resume.pdf`, the reviewed redacted derivative, is approved for publication. HTML project status is reconciled as described above. Future resume revisions should reconcile implementation status and remove private information before replacing the published PDF. Earlier Git versions of the removed source still require the separately approved cleanup described in `PUBLICATION-SAFETY.md`.
