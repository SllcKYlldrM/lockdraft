import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { sitePath } from "../../agent.config.ts";
import { generateArticleCover } from "../adapters/cover-image.ts";

const postsDir = path.join(sitePath, "src", "content", "posts");

async function main(): Promise<void> {
  const files = (await fs.readdir(postsDir))
    .filter((file) => /\.mdx?$/.test(file) && !file.startsWith("_"))
    .sort();

  let generated = 0;
  let skipped = 0;
  for (const file of files) {
    const filePath = path.join(postsDir, file);
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = matter(raw);
    const slug = file.replace(/\.mdx?$/, "");
    const imagePath = typeof parsed.data.image === "string" ? parsed.data.image : "";
    const imageFile = imagePath.startsWith("/") ? path.join(sitePath, "public", imagePath.slice(1)) : "";
    const imageExists = imageFile ? await fs.access(imageFile).then(() => true).catch(() => false) : false;

    if (imageExists) {
      skipped++;
      continue;
    }

    const image = await generateArticleCover({
      slug,
      title: String(parsed.data.title ?? slug),
      description: String(parsed.data.description ?? ""),
      category: String(parsed.data.category ?? ""),
      tags: Array.isArray(parsed.data.tags) ? parsed.data.tags.map(String) : [],
      body: parsed.content,
    });
    parsed.data.image = image;
    await fs.writeFile(filePath, matter.stringify(parsed.content, parsed.data), "utf8");
    generated++;
    console.log(`[Cover] Updated frontmatter: ${file}`);
  }

  console.log(`[Cover] Backfill finished. Generated: ${generated}; skipped: ${skipped}.`);
}

main().catch((error) => {
  console.error("[Cover] Backfill failed:", error);
  process.exitCode = 1;
});
