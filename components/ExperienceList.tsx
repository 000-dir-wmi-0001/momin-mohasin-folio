import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { portfolioData } from "@/lib/portfolio-data";
import { formatDuration } from "@/lib/date-utils";

/**
 * Server Component: the tenure badges depend on today's date, so they are
 * computed here on the server (see lib/date-utils.ts) and ship as plain HTML,
 * which also keeps the whole work history readable by crawlers.
 */
export default function ExperienceList() {
  return (
    <ol className="flex flex-col gap-5">
      {portfolioData.experience.map((exp) => (
        <li key={`${exp.company}::${exp.role}`}>
          <Card className="rounded-2xl border-border/60 hover:border-primary/30">
            <CardHeader className="flex gap-4">
              {exp.logo ? (
                <Image
                  src={exp.logo}
                  alt={`${exp.company} logo`}
                  width={52}
                  height={52}
                  className="size-[52px] shrink-0 rounded-lg object-cover ring-1 ring-border"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex size-[52px] shrink-0 items-center justify-center rounded-lg bg-muted font-semibold text-muted-foreground ring-1 ring-border"
                >
                  {exp.company.charAt(0)}
                </div>
              )}

              <div className="flex flex-col">
                <CardTitle className="text-lg font-semibold">
                  <h2>{exp.role}</h2>
                </CardTitle>

                <CardDescription className="flex flex-wrap items-center gap-1.5 text-sm">
                  <span>
                    {exp.company} · {exp.period}
                  </span>
                  <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                    {formatDuration(exp.startDate, exp.endDate)}
                    {!exp.endDate && " so far"}
                  </span>
                </CardDescription>

                {exp.location && (
                  <CardDescription className="mt-0.5 text-xs text-muted-foreground/70">
                    {exp.location}
                  </CardDescription>
                )}
              </div>
            </CardHeader>

            {(exp.description || exp.highlights || exp.techs.length > 0) && (
              <CardContent>
                {exp.description && (
                  <CardDescription className="mb-3 text-wrap leading-relaxed">
                    {exp.description}
                  </CardDescription>
                )}
                {exp.highlights && (
                  <ul className="mb-4 space-y-1.5 text-sm text-muted-foreground">
                    {exp.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2">
                        <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {exp.techs.length > 0 && (
                  <CardFooter className="mt-2 flex flex-wrap gap-1.5 px-0">
                    {exp.techs.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-muted/60 px-2.5 py-1 text-xs font-medium"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </CardFooter>
                )}
              </CardContent>
            )}
          </Card>
        </li>
      ))}
    </ol>
  );
}
