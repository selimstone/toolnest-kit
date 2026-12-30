import {
  chunk,
  formatBytes,
  isEmail,
  retry,
  slugify,
} from "toolnest-kit";

const projectSlug = slugify("My First ToolNest Project");
const groups = chunk(["one", "two", "three", "four", "five"], 2);
const archiveSize = formatBytes(2_097_152);
const emailLooksValid = isEmail("developer@example.com");

const status = await retry(async () => {
  const response = await fetch("https://example.com/health");
  if (!response.ok) throw new Error("Health request failed");
  return response.status;
}, { attempts: 3, delayMs: 300 });

console.log({ projectSlug, groups, archiveSize, emailLooksValid, status });
