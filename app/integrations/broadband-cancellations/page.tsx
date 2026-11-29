import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Section";
import { IntegrationEnquiry, SoftwareList } from "../IntegrationContent";
import IntegrationFilm from "../IntegrationFilm";
import { broadbandExample } from "../examples";
import styles from "../integrations.module.css";

const { film, href, software, industry } = broadbandExample;
const description = "See how an internet service provider connected its existing customer portal to Splynx so customers could review and accept an early termination fee when they cancelled.";

export const metadata: Metadata = {
  title: `${film.title} — Reed Solutions`,
  description,
  alternates: { canonical: href },
  openGraph: {
    title: film.title,
    description,
    type: "article",
    url: href,
    images: [{ url: film.poster, width: 1920, height: 1080, alt: film.title }],
  },
};

export default function BroadbandCancellationsPage() {
  return (
    <article className={styles.page}>
      <header className={styles.hero}>
        <Container>
          <Link className={styles.back} href="/integrations/">All integrations</Link>
          <div className={styles.caseOpening}>
            <div className={styles.caseIntro}>
              <p className={styles.label}>{industry}</p>
              <h1 className={styles.caseTitle}>{film.title}</h1>
              <SoftwareList tools={software} />
              <p>Kelley wants to leave her broadband provider. She signs in to the customer portal to request the cancellation. A separate billing system called Splynx holds her monthly rate and contract end date. What will it cost her to leave?</p>
              <p className="mt-3">Reed Solutions connected the portal and billing system for an internet service provider. The film recreates that job with two fictional subscribers in a Splynx trial.</p>
            </div>
            <IntegrationFilm {...film} />
          </div>
        </Container>
      </header>
      <section className={styles.section}>
        <Container className={styles.split}>
          <h2 className={styles.sectionTitle}>Why did one click lead to four emails?</h2>
          <div className="space-y-3">
            <p>The Cancel button alerted service delivery. To get the fee, the manager emailed the account manager, who checked Splynx and sent the amount back. Service delivery then emailed Kelley and waited for her reply before issuing the final bill and cancelling her service.</p>
            <p>The account manager calculated each early termination fee by hand, multiplying the customer’s monthly rate by the number of months left on the contract. The gap was in the design of the cancellation. The portal couldn’t read the contract, so people had to carry the answer between systems. If anyone missed Kelley’s reply, her broadband could stay active.</p>
          </div>
        </Container>
      </section>
      <section className={styles.feature}>
        <Container className={styles.split}>
          <div><p className={styles.label}>The same customer portal</p><h2 className={styles.sectionTitle}>Show the fee when the customer asks to leave.</h2><p className={styles.aside}>Reed Solutions connected the existing Cancel button to the Splynx API. The portal checks the customer’s contract and calculates any early termination fee.</p></div>
          <dl className={styles.rows}>
            <div className={styles.atRisk}><dt>Three months left · £120</dt><dd>Kelley sees the monthly rate, the months remaining and the amount that will go on her final bill. She can keep her broadband or accept £120 and cancel. Service delivery has her answer for final billing.</dd></div>
            <div><dt>Contract already ended · £0</dt><dd>Alex’s minimum term ended on 31 December. When he cancels from 1 January, the portal lets him proceed without asking him to accept a fee.</dd></div>
          </dl>
        </Container>
      </section>
      <section className={styles.section}>
        <Container className={styles.split}>
          <h2 className={styles.sectionTitle}>Where else is someone doing the same work twice?</h2>
          <div className="space-y-3">
            <p>A cancellation usually went through, so the extra work was easy to overlook. Following one request from the first click to the final invoice made it clear which checks the software could do and where Kelley needed a choice.</p>
            <p>Reed Solutions walks through everyday jobs with the people who do them. A salesperson retyping an accepted quote, a service manager chasing a job update and someone in accounts copying an approval are all places to look. Connecting the software those teams already use can save time and reduce mistakes.</p>
          </div>
        </Container>
      </section>
      <IntegrationEnquiry />
    </article>
  );
}
