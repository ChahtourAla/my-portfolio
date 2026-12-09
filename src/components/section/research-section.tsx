import { DATA } from "@/data/resume";
import { FlaskConical, GraduationCap, Building2 } from "lucide-react";

export default function ResearchSection() {
  const research = DATA.research;

  return (
    <section id="research" className="flex flex-col gap-8 scroll-mt-20">
      {/* Section Header */}
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="rounded-xl bg-primary px-4 py-1">
          <span className="text-sm font-medium text-background">
            Research Experience
          </span>
        </div>

        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
          {research.title}
        </h2>

        <p className="text-sm text-muted-foreground">{research.period}</p>
      </div>

      {/* Research Collaboration */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border p-4 flex gap-3">
          <GraduationCap className="size-5 shrink-0" />
          <div>
            <h3 className="text-sm font-semibold">Academic Research</h3>
            <p className="text-sm text-muted-foreground">
              {research.institution}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Supervised by{" "}
              <a
                href={research.supervisorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:underline underline-offset-4"
              >
                {research.supervisor}
              </a>
            </p>
          </div>
        </div>

        <div className="rounded-xl border p-4 flex gap-3">
          <Building2 className="size-5 shrink-0" />
          <div>
            <h3 className="text-sm font-semibold">Industry Collaboration</h3>
            <a
              href={research.collaboratorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-foreground hover:underline underline-offset-4"
            >
              {research.collaborator}
            </a>
          </div>
        </div>
      </div>

      {/* Research Overview */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold">About My Research</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {research.overview}
        </p>
      </div>

      {/* Research Challenge */}
      <div className="space-y-3">
        <h3 className="text-xl font-bold">The Research Challenge</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {research.challenge}
        </p>
      </div>

      {/* Methodology */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold">Research Methodology</h3>

        <div className="grid gap-3">
          {research.methodology.map((step, index) => (
            <div key={step.title} className="rounded-xl border p-4 flex gap-4">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-sm font-bold">
                {index + 1}
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-semibold">{step.title}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Experimental Results */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold">Research Results</h3>

        <div className="grid grid-cols-2 gap-3">
          {research.metrics.map((metric) => (
            <div key={metric.label} className="rounded-xl border bg-card p-4">
              <p className="text-2xl font-bold tracking-tight">
                {metric.value}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {research.results}
        </p>
      </div>

      {/* Technologies */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold">Technologies & Methods</h3>

        <div className="flex flex-wrap gap-2">
          {research.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border px-3 py-1 text-xs font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
