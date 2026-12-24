import { jobs } from "@/lib/content";
import JobItem from "./JobItem";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section className="xp" id="experience">
      <div className="wrap">
        <Reveal className="head">
          <div>
            <div className="tag">Career</div>
            <h2>
              Experience <span>across media.</span>
            </h2>
          </div>
          <p>
            From an assistant director on commercial films to the VP who built Hotstar&apos;s short form and new content
            initiatives. Tap any role to see more.
          </p>
        </Reveal>
        <Reveal>
          {jobs.map((job) => (
            <JobItem key={`${job.period}-${job.company}`} job={job} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
