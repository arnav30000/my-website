export interface InquiryFields {
  name: string;
  email: string;
  kind: string;
  description: string;
  timeline: string;
  website: string;
}

export function buildInquiry(fields: InquiryFields, recipient: string) {
  const name = fields.name.trim();
  const email = fields.email.trim();
  const description = fields.description.trim();
  const errors: Partial<Record<keyof InquiryFields, string>> = {};

  if (!name || name.length > 70 || /[\r\n]/.test(name)) errors.name = "Enter your name on one line, up to 70 characters.";
  if (email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 150)) errors.email = "Enter an email address with a domain, such as name@example.com.";
  if (description.length < 10 || description.length > 850) errors.description = "Describe your idea in 10 to 850 characters.";
  if (fields.website || fields.kind.length > 50 || fields.timeline.length > 100) errors.description = "Check the fields and try again.";

  const subject = `Project inquiry from ${name}`;
  const details = [
    fields.kind && `Project type: ${fields.kind}`,
    fields.timeline.trim() && `Timing: ${fields.timeline.trim()}`,
    email && `Reply to: ${email}`,
  ].filter(Boolean).join("\n");
  const draft = ["Hi Arnav,", description, details, name].filter(Boolean).join("\n\n");
  const href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draft)}`;
  return { errors, draft, href };
}
