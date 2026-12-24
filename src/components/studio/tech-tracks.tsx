import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { studioContactHref } from '@/lib/studio-growth';
import { techPathId, techTracks } from '@/lib/studio-tracks';
import styles from '@/app/(site)/academy/academy.module.css';

const enquiryLabel = {
  cybersecurity: 'cybersecurity',
  cloud: 'cloud engineering',
  software: 'software development',
  ai: 'AI development',
} as const;

/** Server rendered, so every track and topic is readable without script. */
export function TechTracks() {
  return (
    <>
      <div className={styles.trackGrid}>
        {techTracks.map((track, index) => (
          <article key={track.id} id={techPathId(track.id)} data-tilt className={styles.track}>
            <header className={styles.trackHead}>
              <span className={styles.kicker}>Track 0{index + 1}</span>
              <h3>{track.name}</h3>
              <p>{track.summary}</p>
            </header>
            <ul className={styles.trackTopics} aria-label={`${track.name} topics`}>
              {track.topics.map(topic => <li key={topic}>{topic}</li>)}
            </ul>
            <div className={styles.trackFoot}>
              <p className={styles.output}><span>Practice project</span>{track.project}</p>
              <Link href={studioContactHref(techPathId(track.id))} className={styles.textCta}>
                Ask about {enquiryLabel[track.id]} training <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
      <p className={styles.formats}><Link href="/learn" className={styles.textCta}>Start a free online course in AI, data or content creation <ArrowUpRight size={17} aria-hidden="true" /></Link></p>
      <p className={styles.smallNote}>Topics show what each track covers. Ask for current formats, schedules, fees and availability before committing. Training does not award a professional certification or guarantee a job.</p>
    </>
  );
}
