---
title: Weight Noise & Loss Geometry
summary: Studying whole-network loss responses, layer sensitivity, and noise-weighted Hessian curvature in CNN weight-perturbation research.
category: Machine learning research
period: 2026–present
status: Analysis in progress · pilot reported in source documentation
role: Graduate researcher, Oregon State University
technologies: [Python, PyTorch, TorchVision, CUDA, Slurm, CIFAR]
repository: https://github.com/akaashbella/alpha-sweep-training
priority: 1
figure: research
verified: '2026-12-10'
sources:
  - label: Stage 1 · empirical loss geometry
    url: https://github.com/akaashbella/alpha-sweep-training/blob/a37ecee2ef41629e7a9adb14fcebd3b81433053b/analysis/loss_geometry_stage1/README.md
  - label: Stage 2 · layer sensitivity
    url: https://github.com/akaashbella/alpha-sweep-training/blob/a37ecee2ef41629e7a9adb14fcebd3b81433053b/analysis/layer_sensitivity_stage2/README.md
  - label: Full experiment · coverage and workload
    url: https://github.com/akaashbella/alpha-sweep-training/blob/a37ecee2ef41629e7a9adb14fcebd3b81433053b/analysis/layer_sensitivity_stage2/FULL_EXPERIMENT.md
  - label: Stage 3 · noise-weighted Hessian geometry
    url: https://github.com/akaashbella/alpha-sweep-training/blob/a37ecee2ef41629e7a9adb14fcebd3b81433053b/analysis/hessian_geometry_stage3/README.md
  - label: CIFAR-10 optimization audit
    url: https://github.com/akaashbella/alpha-sweep-training/blob/a37ecee2ef41629e7a9adb14fcebd3b81433053b/docs/cifar10-optimization-audit.md
  - label: Versioned CIFAR-100 MobileNet recipe
    url: https://github.com/akaashbella/alpha-sweep-training/blob/a37ecee2ef41629e7a9adb14fcebd3b81433053b/docs/cifar100-readiness.md
---
## Abstract

How does controlled weight noise affect learning, and can local curvature explain the resulting loss response? This research now connects an original training and independent robustness experiment with whole-network loss geometry, layer sensitivity, and noise-weighted Hessian analysis. The public November 30 source describes a reported Stage 2 validation pilot and a larger full-grid protocol. It does not include the underlying scientific publications needed to independently verify numerical findings here.

## Context

Training with perturbed weights and evaluating a fixed checkpoint are different experiments. The original design spans CIFAR-10 and CIFAR-100, four convolutional architectures, ten training alphas, and three training seeds: 240 training tasks. Clean validation selects checkpoints and training alpha; an independent protocol specifies 28 full-test realizations per best checkpoint, or 6,720 logical slots across the grid.

The newer analysis asks where loss sensitivity arises and when a local approximation can explain it. Low loss sensitivity alone does not establish better classification, generalization, or architectural importance.

## My role

As a graduate researcher at Oregon State University, I am investigating Gaussian weight perturbation and developing reproducible experiment and analysis infrastructure in `alpha-sweep-training`. The public source records methods, provenance requirements, and operational handoffs. The latest research article reflects that source rather than treating the earlier implementation-only README as a complete account of subsequent work.

## Approach

For each eligible clean weight tensor, the training operation is:

```text
W′ = W + α · σ(W) · ε
ε ~ N(0, I)
σ(W): population standard deviation, correction = 0
```

Convolutional and linear weights are eligible; biases, normalization parameters, and buffers remain clean. Noise and scale are detached. Gradients at temporary noisy weights update the clean/master parameters without accumulating noise in stored weights or optimizer state. Training refreshes noise per mini-batch; independent evaluation holds each temporary noisy network fixed throughout a full pass. Alpha zero bypasses perturbation and noise sampling.

The analysis has three complementary stages:

1. **Whole-network loss geometry.** Analyze frozen reporting summaries and fit loss change against evaluation alpha squared for each checkpoint. The primary local window uses 0.01, 0.02, and 0.05; a secondary window adds 0.10. Twice the fitted coefficient is an empirical curvature proxy, not a directly measured Hessian.
2. **Layer and stage sensitivity.** Perturb selected tensors or disjoint architectural stages at verified best-validation checkpoints. Record loss change, accuracy change, and prediction flips on the same ordered examples. Paired tensor draws support isolated-stage versus full-network comparisons.
3. **Noise-weighted Hessian geometry.** Estimate local curvature using Hessian-vector products and independent Rademacher probes scaled by clean tensor standard deviations. Compare the predicted loss change with finite-noise measurements at matched checkpoints, retaining split and precision differences.

## Implementation

The experiment retains clean parameter ownership through functional parameter views. Durable checkpoints, source inventories, immutable result slots, explicit coverage, and bounded resumption support HPC work without silently treating missing or failed work as successful.

Stage 2 verifies native training journals, exact best-checkpoint generations and byte digests, ordered data identities, and effective optimizer settings. Corrected MobileNet checkpoints require RMSprop epsilon 0.0316 for both datasets; corrected CIFAR-10 uses a separately pinned historical reader. The CIFAR-100 versioned recipe changes 30 identified MobileNet tasks while preserving the other 210 scientific configurations. Original and revised identities remain separate.

The full Stage 2 stage-partition protocol uses all 240 checkpoints and eight realizations per positive evaluation alpha and target, plus a shared clean baseline: **160,080 passes per split**. This protocol has a different replication count from the original robustness evaluation. Validation and test use independent plans and result namespaces.

Stage 3 computes noise-weighted Hessian-vector products without constructing a dense Hessian or updating model weights. Its initial plan uses the preserved 24-checkpoint pilot and 16 probes per checkpoint: **384 full-split HVPs**. This is a prescribed workload, not a claim that curvature estimates are complete.

## Observations and outcomes

The full-experiment handoff reports a completed exploratory Stage 2 validation pilot of **24 checkpoints and 8,904 passes**. The same document says its workspace lacks the actual pilot publication, corrected Stage 1 publication, operational patch, and live HPC directories. This portfolio attributes the reported pilot to that source; it has not independently verified the underlying artifacts or reproduced scientific results.

An earlier audit records reported MobileNet instability even without training noise. It separates optimization health from numerical completion and does not demonstrate a causal coding defect. Later documentation introduces the corrected recipe and requires explicit historical provenance for analysis. No accuracy gains, sensitivity rankings, or curvature findings are inferred from source changes.

## Limitations

Cross-architecture differences include different fixed optimization recipes: SGD for ResNet50, RMSprop for MobileNetV3-Large and EfficientNet-B0, and AdamW for ConvNeXt-Tiny. Architecture-only or optimizer-independent effects are not isolated.

Training seeds, perturbation realizations, and Hessian probes are separate uncertainty sources. A single-seed pilot cannot estimate training-seed variability. A good quadratic fit does not prove a Hessian interpretation, and small nominal alpha does not guarantee locality. A validation-Hessian comparison with a test-loss fit crosses splits and is exploratory. Completed report writes do not prove complete scientific coverage.

## References

Source reviewed December 10, 2026 at commit `a37ecee2ef41629e7a9adb14fcebd3b81433053b` (November 30, 2026). The pinned references below record the reviewed methods and evidence boundaries. The [research article](/research/) provides the full narrative and an accessible conceptual weight-noise illustration.
