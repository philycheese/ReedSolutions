import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Section";
import { IntegrationEnquiry, SoftwareList } from "../IntegrationContent";
import IntegrationFilm from "../IntegrationFilm";
import { propertyExample } from "../examples";
import styles from "../integrations.module.css";

const { film, href, software, title } = propertyExample;
const description = "Two plumbing quotes in Zürich. See how a property manager checks each owner’s spending limit and keeps the decision with the original repair.";

export const metadata: Metadata = {
  title: `${film.title} — Reed Solutions`,
  description,
  alternates: { canonical: href },
  openGraph: {
    title: film.title, description, type: "article", url: href,
    images: [{ url: film.poster, width: 1920, height: 1080, alt: film.title }],
  },
};

export default function RepairApprovalsPage() {
  return (
    <article className={styles.page}>
      <header className={styles.hero}>
        <Container>
          <Link className={styles.back} href="/integrations/">All integrations</Link>
          <div className={styles.caseOpening}>
            <div className={styles.caseIntro}>
              <p className={styles.label}>{title}</p>
              <h1 className={styles.caseTitle}>{film.title}</h1>
              <SoftwareList tools={software} />
              <p>Nora Frei looks after rental buildings in Zürich for a property management company called Quaihaus. When something breaks, Nora arranges the repair and the building’s owner pays the bill.</p>
              <p>Today, two buildings have leaking valves. The plumber has quoted CHF 1,850 for each job and is waiting for an answer. Which owner does Nora need to ask first?</p>
            </div>
            <IntegrationFilm {...film} />
          </div>
        </Container>
      </header>
      <section className={styles.section}>
        <Container className={styles.split}>
          <h2 className={styles.sectionTitle}>How Nora checks a quote today</h2>
          <dl className={styles.rows}>
            <div><dt>Microsoft Outlook holds the correspondence</dt><dd>The plumber emails Nora a price for replacing the valve at Lindenweg 8. His message quotes repair 2418. Nora uses that number to find the job, and this is where the owner’s reply will come back.</dd></div>
            <div><dt>GARAIO REM keeps the repair record</dt><dd>Nora’s team uses this property management software to track work at each building. She opens repair 2418 to check the address, what’s leaking and which plumber was asked to fix it.</dd></div>
            <div><dt>SharePoint holds the owner’s agreement</dt><dd>Each owner signs an agreement setting out what Quaihaus can arrange on their behalf. Nora opens the copy filed for Lindenweg 8 and finds the amount she can spend on a single repair before she needs written permission.</dd></div>
          </dl>
        </Container>
      </section>
      <section className={styles.feature}>
        <Container className={styles.split}>
          <div><p className={styles.label}>The result</p><h2 className={styles.sectionTitle}>Which job can start?</h2><p className={styles.aside}>The Quaihaus portal uses the number in the email to find the repair. It puts the plumber’s price beside the spending limit from that building’s agreement, so Nora can see who gets to say yes.</p></div>
          <dl className={styles.rows}>
            <div className={styles.atRisk}><dt>Lindenweg 8</dt><dd>Anna Keller has authorised repairs up to CHF 1,500. The quote is CHF 350 over, so Nora sends Anna the quote and asks for written approval.</dd></div>
            <div><dt>Seestrasse 26</dt><dd>This owner has already given Nora permission to spend up to CHF 2,500. The same CHF 1,850 is within her limit, so she tells the plumber to go ahead. The six flats at the rear entrance can now be told when their water will be off.</dd></div>
          </dl>
        </Container>
      </section>
      <section className={styles.section}>
        <Container className={styles.split}>
          <h2 className={styles.sectionTitle}>What did the owner agree to?</h2>
          <dl className={styles.rows}>
            <div><dt>Anna gives the go-ahead</dt><dd>Anna replies by email to approve CHF 1,850 for Lindenweg. The portal files her reply with the plumber’s quote on repair 2418. If a colleague takes the plumber’s next call, they can open the job and see exactly what Anna agreed to.</dd></div>
          </dl>
        </Container>
      </section>
      <IntegrationEnquiry />
    </article>
  );
}
