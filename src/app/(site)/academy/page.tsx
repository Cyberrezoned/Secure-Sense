import { NicheNews } from '@/components/news/niche-news';
import { CyberLogo } from '@/components/cybersecurity/cyber-logo';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { academy } from '@/lib/company';
import { pageMetadata } from '@/lib/page-metadata';
import { EarningExplorer, ChannelLaunchPlan, OfferWorksheet } from '@/components/studio/earning-tools';
import { studioContactHref } from '@/lib/studio-growth';
import { CreativeCanvas } from '@/components/studio/creative-canvas';
import { LearningPath } from '@/components/studio/learning-path';
import { ContentPlanner } from '@/components/studio/content-planner';
import { ContentRemix } from '@/components/studio/content-remix';
import { TechTracks } from '@/components/studio/tech-tracks';
import { JsonLd, breadcrumbs } from '@/components/json-ld';
import { Stage } from '@/components/three/stage';
import { ShareLinks } from '@/components/share-links';
import { techPathId, techTracks } from '@/lib/studio-tracks';
import { SITE_URL } from '@/lib/site';
import styles from './academy.module.css';

export const metadata = pageMetadata('Tech and Creator Training in Nigeria', academy.metaDescription, '/academy');

export default function AcademyPage() {
  return (
    <div className={styles.studio} data-motion-area="studio">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          breadcrumbs({ name: 'SuleZeen Academy', path: '/academy' }),
          ...techTracks.map(track => ({
            '@type': 'Course' as const,
            name: `${track.name} training`,
            description: track.summary,
            url: `${SITE_URL}/academy#${techPathId(track.id)}`,
            teaches: [...track.topics],
            provider: { '@id': `${SITE_URL}/#organization` },
          })),
        ],
      }} />
      <section className="shell pb-14 pt-8 sm:pb-20 sm:pt-12">
        <nav className={styles.studioNav} aria-label="Academy sections"><a href="#tech">Tech training</a><Link href="/learn">Free courses</Link><a href="#learn">Creator training</a><a href="#earn">Ways to earn</a><a href="#channel-plan">Build your channel</a><a href="#offer">Price your offer</a><a href="#pathfinder">Find your path</a><a href="#planner">Content planner</a><a href="#news">Creator news</a><a href="#work-with-us">Learn with us</a></nav>
        <div className={styles.hero}>
          <div><h1 className={styles.title}>Learn tech.<br />Create content.<br /><em>Earn from it.</em></h1><p className={styles.intro}>Train in cybersecurity, cloud engineering, software development or AI development. Or learn to make content, run a channel and turn what you know into paid work.</p><div className={styles.heroActions}><a href="#tech" className={styles.primaryLink}>See tech training <ArrowDown size={17} aria-hidden="true" /></a><Link href="/learn" className={styles.textCta}>Start a free course <ArrowUpRight size={17} aria-hidden="true" /></Link></div><p className={styles.smallNote}>Practical education and support. Earnings depend on your work, audience, costs, and demand.</p></div>
          <CreativeCanvas />
        </div>
        <div data-stagger className={styles.subjectStrip}><span>Learn tech</span><span>Build a channel</span><span>Shape an offer</span><span>Earn online</span><span>Stay aware</span></div>
      </section>
      <section id="tech" className={`${styles.learning} scroll-mt-24`}><div className="shell editorial-section"><div data-reveal className={styles.sectionHeading}><div><p className={styles.kicker}>01 / Tech education</p><Stage scene="desk" className={styles.deskScene} /></div><div><h2>Learn to build technology.<br />Learn to protect it.</h2><p>Four tracks for people starting out and people moving into tech. Each ends in a project you can show, using systems you own or have permission to test.</p></div></div><TechTracks /></div></section>
      <NicheNews topic="studio" />

      <section className={styles.creatorManifesto}><div className="shell"><p className={styles.kicker}>A creative life, with practical direction</p><p>For the young person with a phone and an idea. The creator finding a voice. The freelancer building a skill. <strong>Learn to create work that helps people, and learn how that work can earn.</strong></p><Link href={studioContactHref('youth-program')}>Explore youth and community training <ArrowUpRight size={17} aria-hidden="true" /></Link></div></section>
      <section id="earn" className="shell editorial-section scroll-mt-24"><div data-reveal className={styles.sectionHeading}><div><p className={styles.kicker}>02 / Ways to make money online</p><Stage scene="icon-coins" className={styles.badgeScene} /></div><div><h2>Your creativity can<br />become an offer.</h2><p>Explore who pays, what you can offer, what to learn first, and how to test demand. Choose a route to see a practical starting plan and the support you can discuss with the Academy.</p></div></div><EarningExplorer /></section>
      <section id="channel-plan" className={`${styles.learning} scroll-mt-24`}><div className="shell editorial-section"><div className={styles.sectionHeading}><p className={styles.kicker}>03 / Build a channel that can earn</p><div><h2>From a first idea<br />to a channel with a plan.</h2><p>Work through six stages: choose an audience, produce original work, publish consistently, build an offer, test demand, and review the evidence. Personalise and download the full 12-week roadmap.</p></div></div><ChannelLaunchPlan /></div></section>
      <section id="offer" className="shell editorial-section scroll-mt-24"><div className={styles.sectionHeading}><p className={styles.kicker}>04 / Understand the numbers</p><div><h2>An income idea<br />needs a working offer.</h2><p>Before you pitch, sell, or accept a project, understand what you would charge, what delivery costs, and whether the work fits the time you have.</p></div></div><OfferWorksheet /></section>
      <section id="learn" className={`${styles.learning} scroll-mt-24`}><div className="shell editorial-section">
        <div data-reveal className={styles.sectionHeading}><p className={styles.kicker}>05 / Content creation</p><div><h2>Find your voice.<br />Build the skills behind it.</h2><p>{academy.audience}</p></div></div>
        <div className={styles.learningList}>{academy.series.map((item, i) => <article key={item.title} className={styles.learningRow}><span className={styles.number}>0{i + 1}</span><div><h3>{item.title}</h3><p className={styles.prompt}>{item.example}</p></div><div><p>{item.description}</p><p className={styles.output}><span>Practice project</span>{item.output}</p></div></article>)}</div>
        <p className={styles.note}>Learning areas and example projects. Contact the Academy for current programme formats and availability. Monetisation outcomes depend on your work, audience, and applicable platform requirements.</p>
      </div></section>
      <section id="pathfinder" className="shell editorial-section scroll-mt-24"><div className={styles.sectionHeading}><p className={styles.kicker}>06 / Your next move</p><div><h2>A starting point<br />that fits you.</h2><p>Pick a goal and tell us where you are starting. Leave with a small, practical project you can work on next.</p></div></div><LearningPath /></section>
      <section id="remix" className="shell editorial-section scroll-mt-24"><div data-reveal className={styles.sectionHeading}><p className={styles.kicker}>07 / The remix desk</p><div><h2>One idea.<br />A different story on every platform.</h2><p>Good adaptation starts with the audience and the format. Explore this sample creative brief to see how the same message changes.</p></div></div><ContentRemix /></section>
      <section id="planner" className={`${styles.learning} scroll-mt-24`}><div className="shell editorial-section"><div className={styles.sectionHeading}><p className={styles.kicker}>08 / Your production desk</p><div><h2>Less blank page.<br />More working plan.</h2><p>Make a brief, map three publishing moments, and take a reusable AI prompt with you. Edit the fields to make the plan your own.</p></div></div><ContentPlanner /></div></section>
      <section className={styles.awareness}><div className="shell editorial-section"><p className={styles.kicker}>09 / Awareness is a creative skill</p><div className={styles.awarenessGrid}><h2>Be seen.<br />Stay informed.<br /><em>Stay in control.</em></h2><div><p className={styles.awarenessIntro}>We also create content that helps people understand cybersecurity, recognise information cues, and make better decisions about AI.</p><ul data-stagger="fade"><li><strong>Cybersecurity education</strong><span>Explain account security, phishing, privacy, and everyday online risks in language people can use.</span></li><li><strong>AI awareness</strong><span>Explore generated media, unreliable outputs, responsible use, and the checks a creator needs before publishing.</span></li><li><strong>Programmes and campaigns</strong><span>Bring these topics into explainers, demonstrations, community learning, and awareness content.</span></li></ul><Link href="/community" className={styles.lightLink}>Read security explainers from <CyberLogo variant="inline" /> <ArrowUpRight size={17} aria-hidden="true" /></Link></div></div></div></section>
      <section id="work-with-us" className="shell editorial-section scroll-mt-24"><div data-reveal="fade" className={styles.sectionHeading}><div><p className={styles.kicker}>10 / Learn with the Academy</p><Stage scene="icon-cap" className={styles.badgeScene} /></div><div><h2>Come with an idea.<br />Leave with a direction.</h2><p>Tell us where you are starting and the earning path you want to explore. Discuss tech training, channel planning, practical creator training, AI-assisted production, social media services, offer development, or a youth and community program. Bring your downloaded plan or a sample of your work. Ask about current formats, fees, and availability before committing.</p><div className={styles.formats}>{academy.formats.map(format => <span key={format}>{format}</span>)}</div><Link href={studioContactHref('channel-launch')} className={styles.primaryLink}>Help me learn to earn online <ArrowUpRight size={17} aria-hidden="true" /></Link></div></div><div className="mt-12"><ShareLinks path="/academy" title="SuleZeen Academy: tech and creator training" /></div></section>
    </div>
  );
}
