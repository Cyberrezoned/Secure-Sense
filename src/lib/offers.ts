/** Fixed-price service offers. Change the fee here and every page that shows it follows. */
export const PCI_DSS_OFFER = {
  name: 'PCI DSS Compliance Readiness',
  href: '/cybersecurity/pci-dss-readiness',
  fee: 2_400_000,
  timeline: '4–6 weeks',
  milestones: [
    { percent: 40, stage: 'Mobilisation and project kickoff' },
    { percent: 40, stage: 'Assessment and remediation' },
    { percent: 20, stage: 'Final deliverables and closeout' },
  ],
} as const;
