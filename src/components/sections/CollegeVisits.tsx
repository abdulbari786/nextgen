import Image from "next/image";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { whatsappLink } from "@/content/site";
import { collegeVisits, visitsCopy as copy } from "@/content/visits";
import { asset } from "@/lib/asset";
import styles from "./CollegeVisits.module.css";

/** One article per campus workshop, newest first, from src/content/visits.ts. */
export function CollegeVisits() {
  return (
    <section className={styles.section} id="visits" aria-labelledby="visits-title">
      <div className="wrap">
        <Reveal>
          <SectionHead id="visits-title" eyebrow={copy.eyebrow} title={copy.heading} lede={copy.lede} />
        </Reveal>

        {collegeVisits.map((visit) => (
          <Reveal as="div" className={styles.visit} key={visit.college} stagger>
            <div className={styles.copy}>
              <p className={styles.dates}>{visit.dates}</p>
              <h3>{visit.college}</h3>
              <p className={styles.summary}>{visit.summary}</p>
              <dl className={styles.facts}>
                <div><dt>{copy.workshopLabel}</dt><dd>{visit.workshop}</dd></div>
                <div><dt>{copy.projectLabel}</dt><dd>{visit.project}</dd></div>
                <div><dt>{copy.toolLabel}</dt><dd>{visit.tool}</dd></div>
              </dl>
              <a className={styles.textLink} href={visit.source} target="_blank" rel="noopener noreferrer">{copy.watch}<Icon icon={ArrowRight01Icon} size={18} /></a>
            </div>
            <ul className={styles.photos}>
              {visit.photos.map((photo) => (
                <li key={photo.src}>
                  <Image src={asset(photo.src)} alt={photo.alt} width={1440} height={1080} sizes="(max-width: 767px) 50vw, (max-width: 1240px) 28vw, 340px" />
                </li>
              ))}
            </ul>
          </Reveal>
        ))}

        <Reveal className={styles.invite}>
          <p>{copy.more}</p>
          <a className="btn btn--primary" href={whatsappLink(copy.inviteMessage)}>{copy.invite}<Icon icon={ArrowRight01Icon} size={18} /></a>
        </Reveal>
      </div>
    </section>
  );
}
