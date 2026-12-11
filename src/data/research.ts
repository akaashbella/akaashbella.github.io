// Editorial snapshot: source review dates do not establish experiment completion.
export const research = {
  revision: 'a37ecee2ef41629e7a9adb14fcebd3b81433053b',
  reviewed: 'December 10, 2026',
  reviewedISO: '2026-12-10',
  sourceDate: 'November 30, 2026',
  repository: 'https://github.com/akaashbella/alpha-sweep-training',
};

export const researchSource = (path: string) =>
  `${research.repository}/blob/${research.revision}/${path}`;

export const researchStages = [
  {
    number: '01',
    title: 'Whole-network loss geometry',
    question: 'How does loss change as weight noise grows?',
    method: 'Analyze frozen reporting summaries. Fit loss change against evaluation α² separately for each checkpoint, using 0.01, 0.02, and 0.05; a second window adds 0.10.',
    distinction: 'The fitted 2c is an empirical curvature proxy. This stage does not differentiate the network or measure a Hessian.',
    evidence: 'Analysis package in source; completed scientific outputs are not included in the reviewed public files.',
    path: 'analysis/loss_geometry_stage1/README.md',
  },
  {
    number: '02',
    title: 'Layer and stage sensitivity',
    question: 'Where does the finite-noise response arise?',
    method: 'Perturb individual weight tensors or disjoint architectural stages at verified best-validation checkpoints. Measure loss change, accuracy change, and prediction flips on the same ordered examples.',
    distinction: 'Paired tensor draws compare isolated stages with the whole network. Their residual describes finite-noise nonadditivity; it does not identify specific interacting layer pairs.',
    evidence: 'A 24-checkpoint validation pilot is reported. The full stage protocol plans 160,080 passes per split; that is a workload, not a completion claim.',
    path: 'analysis/layer_sensitivity_stage2/FULL_EXPERIMENT.md',
  },
  {
    number: '03',
    title: 'Noise-weighted Hessian geometry',
    question: 'Does local curvature predict the observed response?',
    method: 'Use Hessian-vector products and independent Rademacher probes, scaled by each clean tensor’s population standard deviation, to estimate the noise-weighted Hessian trace.',
    distinction: 'Compare the local prediction α²κ/2 with measured loss changes at matching checkpoints. Probe uncertainty and perturbation variability remain separate.',
    evidence: 'The initial plan requires the preserved 24-checkpoint pilot and 16 probes per checkpoint: 384 full-split HVPs. No completed curvature estimates are presented here.',
    path: 'analysis/hessian_geometry_stage3/README.md',
  },
];
