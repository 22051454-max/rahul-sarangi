"use client";

import { useState } from "react";
import type { Job } from "@/lib/content";

export default function JobItem({ job }: { job: Job }) {
  const [open, setOpen] = useState(job.defaultOpen ?? false);

  return (
    <div className={`job${open ? " open" : ""}`}>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="when">{job.period}</span>
        <h3>{job.title}</h3>
        <span className="co">
          {job.company}
          <small>{job.detail}</small>
        </span>
        <span className="pm" aria-hidden="true">
          +
        </span>
      </button>
      <div className="body">
        <div>
          <ul>
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
