import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Section";
import { contactEmail } from "@/lib/content";
import IntegrationFilm from "../integrations/IntegrationFilm";
import { AgentDiagram, ConnectionDiagram } from "./WorkflowDiagrams";
import styles from "./approach.module.css";

const media = "/media/how-we-automate-your-business/how-we-work";
const film = {
  wide: `${media}.mp4?v=5`,
  poster: `${media}-poster.png?v=4`,
  portrait: { src: `${media}-portrait.mp4?v=5`, poster: `${media}-poster-portrait.png?v=4` },
  captions: `${media}.vtt?v=4`,
};
const sectionName = "How we automate your business";
const filmTitle = "How we work for you";
const title = `${sectionName} — Reed Solutions`;
const description =
  "Reed Solutions works with your stakeholders and team to simplify workflows and connect your tools. You choose whether to give AI agents a role.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/how-we-automate-your-business/" },
  openGraph: {
    title,
    description,
    url: "/how-we-automate-your-business/",
    images: [{ url: film.poster, width: 1920, height: 1080, alt: "How we work for you. From meeting your team to connecting your tools." }],
  },
};

export default function BusinessAutomationPage() {
  return (
    <article className="bg-canvas py-9 text-ink md:py-20">
      <Container className="grid gap-y-6 md:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] md:grid-rows-[1fr_auto_auto_1fr] md:gap-x-12 md:gap-y-0">
        <header className="md:col-start-2 md:row-start-2">
          <h1 className="max-w-[16ch] text-balance text-[clamp(2.5rem,4.5vw,4.6rem)] font-medium leading-[0.99] tracking-tighter2">
            {sectionName}
          </h1>
          <p className="mt-5 max-w-[36ch] text-[clamp(1.05rem,1.4vw,1.3rem)] leading-snug">
            Our engineers map the work with your team and identify which steps custom software can
            simplify or bypass. Connecting two tools can be the whole project. Adding an AI agent is your choice.
          </p>
        </header>

        <div className="min-w-0 md:col-start-1 md:row-start-1 md:row-end-5 md:self-center [&_video+button]:inset-[0.5rem_0.5rem_auto_auto] [&_video+button]:transform-none">
          <IntegrationFilm
            title={filmTitle}
            label={filmTitle}
            duration="1 min 47 sec"
            src={film.wide}
            poster={film.poster}
            portrait={film.portrait}
            captions={film.captions}
            burnedInCaptions
          />
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 md:col-start-2 md:row-start-3 md:mt-7">
          <a className="inline-flex min-h-11 items-center bg-ink px-5 text-canvas hover:bg-[#314a3d]" href={`mailto:${contactEmail}`}>
            Talk through a workflow
          </a>
          <Link href="/integrations/" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">
            See integration examples
          </Link>
        </div>
      </Container>
      <Container className="mt-10 md:mt-16">
        <section id="our-approach" aria-labelledby="approach-heading" className="scroll-mt-20">
          <div className={styles.row}>
            <div className={styles.copy}>
              <h2 id="approach-heading">How we work with your team</h2>
              <p>
                We ask your stakeholders what jobs your business does and where the work gets stuck.
                Then one of our engineers joins your team, speaking with employees at every level
                and following a job from start to finish.
              </p>
              <p>
                We draw the workflow in plain English. The people who do the job walk us through
                the exceptions, and we check the flowchart together until it reflects the whole process.
              </p>
            </div>
            <figure className={styles.map}>
              <figcaption>What goes on the map</figcaption>
              <ul>
                <li>
                  <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 5h13v10H3z M7 9h14v11H7z M7 12h14" /></svg>
                  Which tools do people use?
                </li>
                <li>
                  <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 7h17m-5-5 5 5-5 5 M21 17H4m5-5-5 5 5 5" /></svg>
                  Where does work change hands?
                </li>
                <li>
                  <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 3 9 9-9 9-9-9z M9 12l2 2 4-5" /></svg>
                  Which decisions need a person?
                </li>
              </ul>
            </figure>
          </div>
          <section id="workflow-examples" className={`${styles.row} ${styles.reversed}`} aria-labelledby="simplify-heading">
            <div className={styles.copy}>
              <h3 id="simplify-heading">Start with the fixes that pay back fastest</h3>
              <p>
                With the workflow mapped, we identify steps we can simplify, skip or automate
                by building custom software around the tools you already use.
              </p>
              <p>
                Together, we weigh the time each change could save against the effort to build it.
                We deliver the fixes with the best return first, testing them on real jobs with the
                employees who will use them.
              </p>
            </div>
            <ConnectionDiagram />
          </section>
          <section className={styles.row} aria-labelledby="agent-heading">
            <div className={styles.copy}>
              <h3 id="agent-heading">An AI agent, if you need one</h3>
              <p>
                Connecting two tools can be the whole project. If you want to go further, we can give
                an AI agent access to the controls we’ve built into your platform.
              </p>
              <p>
                The agent follows the business rules you’ve agreed with us. It handles routine work
                and brings decisions that need judgement back to your team.
              </p>
            </div>
            <AgentDiagram />
          </section>
        </section>
      </Container>
    </article>
  );
}
