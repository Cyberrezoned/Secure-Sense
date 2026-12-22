/**
 * The Academy's tech education tracks.
 *
 * Topics describe what a track covers. Dates, fees, duration, certificates and
 * job outcomes are deliberately absent: none has been published, so the pages
 * ask visitors to enquire instead.
 */
export const techTracks = [
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    summary: 'Protect systems, test them with permission, and respond when something goes wrong.',
    topics: ['Security and risk management', 'Governance and compliance', 'Asset and data protection', 'Network security', 'Cloud security', 'Application security', 'Identity and access management', 'Security architecture', 'Penetration testing', 'Security operations', 'Incident response', 'Digital forensics', 'Security awareness'],
    project: 'Test a practice lab you are authorised to use, then write up one finding with evidence and a fix.',
  },
  {
    id: 'cloud',
    name: 'Cloud engineering',
    summary: 'Build, deploy and run services that other people depend on.',
    topics: ['Cloud fundamentals', 'Linux and networking', 'Compute, storage and databases', 'Infrastructure as code', 'Containers and orchestration', 'CI/CD and DevOps', 'Monitoring and reliability', 'Cost and access control'],
    project: 'Deploy a small application with infrastructure written as code, add monitoring, and document how to remove it.',
  },
  {
    id: 'software',
    name: 'Software development',
    summary: 'Write, test and ship applications people can use.',
    topics: ['Programming foundations', 'Git and collaboration', 'Web front ends', 'Back ends and APIs', 'Databases', 'Testing', 'Secure coding', 'Deployment'],
    project: 'Build and deploy a small web application with sign-in, a database and tests.',
  },
  {
    id: 'ai',
    name: 'AI development',
    summary: 'Build applications on AI models and check what they get wrong.',
    topics: ['Python for AI', 'Data preparation', 'Machine learning basics', 'Language model applications', 'Retrieval over your own documents', 'Agents and tool use', 'Evaluation and testing', 'Responsible and secure AI'],
    project: 'Build an assistant that answers from your own documents, then record where its answers fail.',
  },
] as const;

export type TechTrack = (typeof techTracks)[number];

/** Prefix the enquiry form uses to recognise a tech training enquiry. */
export const TECH_INTEREST_PREFIX = 'Tech training: ';

export const techPathId = (id: TechTrack['id']) => `tech-${id}`;

export function techInterest(pathId: string) {
  const track = techTracks.find(item => techPathId(item.id) === pathId);
  return track ? `${TECH_INTEREST_PREFIX}${track.name}` : undefined;
}
