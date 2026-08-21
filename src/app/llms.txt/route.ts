import { NextResponse } from "next/server";
import { education, experience, profile, projects, skillCategories, social } from "@/data/resume";
import { SITE_URL } from "@/lib/site";

/**
 * llms.txt (llmstxt.org convention) — a plain-text summary aimed at LLMs
 * and AI assistants, as opposed to robots.txt (crawler permissions) or
 * sitemap.xml (URLs for traditional search indexing). Generated at request
 * time straight from resume.ts so it can never drift out of sync with what
 * the actual page says.
 */
function buildLlmsTxt(): string {
  const lines: string[] = [];

  lines.push(`# ${profile.name}`);
  lines.push("");
  lines.push(`> ${profile.summary}`);
  lines.push("");
  lines.push(profile.pitch);
  lines.push("");

  lines.push("## Education");
  lines.push("");
  lines.push(
    `- ${education.degree}, ${education.institution}, ${education.start}–${education.end}`
  );
  lines.push("");

  lines.push("## Experience");
  lines.push("");
  for (const job of experience) {
    lines.push(`- **${job.role}, ${job.company}** (${job.location}, ${job.start}–${job.end})`);
    for (const bullet of job.bullets) {
      lines.push(`  - ${bullet}`);
    }
    if (job.link) lines.push(`  - Live site: ${job.link}`);
  }
  lines.push("");

  lines.push("## Projects");
  lines.push("");
  for (const project of projects) {
    lines.push(`- **${project.title}**: ${project.description}`);
    lines.push(`  - Tech: ${project.tech.join(", ")}`);
    if (project.links.demo) lines.push(`  - Demo: ${project.links.demo}`);
    if (project.links.repo) lines.push(`  - Repo: ${project.links.repo}`);
  }
  lines.push("");

  lines.push("## Skills");
  lines.push("");
  for (const category of skillCategories) {
    lines.push(`- ${category.name}: ${category.skills.join(", ")}`);
  }
  lines.push("");

  lines.push("## Contact");
  lines.push("");
  lines.push(`- Email: ${social.email}`);
  lines.push(`- LinkedIn: ${social.linkedin}`);
  lines.push(`- Resume (PDF): ${SITE_URL}${social.resumePdf}`);
  lines.push("");

  lines.push("## Full site");
  lines.push("");
  lines.push(`- ${SITE_URL}`);

  return lines.join("\n");
}

export function GET() {
  return new NextResponse(buildLlmsTxt(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
