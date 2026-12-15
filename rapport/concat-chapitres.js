/**
 * ============================================
 * BLOG DES LAUREATS - REPORT COMPILER
 * ============================================
 *
 * Features:
 * 1. Automatically detect all .md files
 * 2. Sort by file number
 * 3. Automatically include new chapters
 * 4. Include empty files
 * 5. Automatically generate titles
 * 6. Generate a table of contents
 * 7. Always place Conclusion at the end
 * 8. Correct image paths
 * 9. Check for missing images
 * 10. Generate rapport-blog.md
 *
 * Usage: node concat-chapitres.js
 */

const fs = require("fs");
const path = require("path");

// ============================================
// 1. CONFIGURATION
// ============================================

const ROOT = __dirname;
const CHAPTERS_DIR = path.join(ROOT, "chapitres");
const ASSETS_DIR = path.join(ROOT, "assets");
const OUTPUT_FILE = path.join(ROOT, "rapport-blog.md");

console.log("\n========================================");
console.log("       BLOG DES LAUREATS");
console.log("       REPORT COMPILATION");
console.log("========================================\n");

// ============================================
// 2. CHECK DIRECTORIES
// ============================================

if (!fs.existsSync(CHAPTERS_DIR)) {
  console.error("ERROR: chapters directory not found.");
  process.exit(1);
}

if (!fs.existsSync(ASSETS_DIR)) {
  console.warn("WARNING: assets directory not found.");
}

// ============================================
// 3. AUTOMATIC FILE DETECTION
// ============================================

const allFiles = fs
  .readdirSync(CHAPTERS_DIR, {
    withFileTypes: true,
  })
  .filter(
    (entry) =>
      entry.isFile() &&
      entry.name.toLowerCase().endsWith(".md") &&
      entry.name.toLowerCase() !== "readme.md",
  )
  .map((entry) => entry.name);

// ============================================
// 4. SORTING FUNCTIONS
// ============================================

// Get the number at the start of the filename
function getNumber(filename) {
  const match = filename.match(/^(\d+)/);
  return match ? Number(match[1]) : Infinity;
}

// Check whether the file is a conclusion
function isConclusion(filename) {
  const name = path.basename(filename, ".md");

  return /(^|[-_\s])conclusion($|[-_\s])/i.test(name);
}

function normalizeTitle(title) {
  return title
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/gi, " ")
    .trim()
    .toLowerCase();
}

function isRemovedSectionTitle(title) {
  return (
    title === "functional branch" ||
    title === "technical branch" ||
    title === "branche fonctionnelle" ||
    title === "branche technique" ||
    /^prototype(?:\s|$)/.test(title)
  );
}

function isRemovedChapter(filename) {
  return isRemovedSectionTitle(normalizeTitle(generateTitle(filename)));
}

function removeExcludedSections(content) {
  let removedSectionLevel = 0;

  const withoutExcludedSections = content
    .split(/\r?\n/)
    .filter((line) => {
      const heading = line.match(/^(#{1,6})\s+(.*)$/);

      if (removedSectionLevel) {
        if (!heading || heading[1].length > removedSectionLevel) {
          return false;
        }

        removedSectionLevel = 0;
      }

      if (heading) {
        const title = normalizeTitle(
          heading[2].replace(/^(?:chapter|chapitre)\s+\d+\s*:\s*/i, ""),
        );

        if (/\b2TUP\b/i.test(heading[2]) || isRemovedSectionTitle(title)) {
          removedSectionLevel = heading[1].length;
          return false;
        }
      }

      return true;
    })
    .join("\n");

  return withoutExcludedSections
    .split(/\n\s*\n/)
    .filter((paragraph) => !/\b2TUP\b/i.test(paragraph))
    .join("\n\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// Sort the chapters
function sortChapters(files) {
  const conclusions = files.filter(isConclusion);
  const otherFiles = files.filter((file) => !isConclusion(file));

  otherFiles.sort((a, b) => {
    const numberA = getNumber(a);
    const numberB = getNumber(b);

    // Sort by number first
    if (numberA !== numberB) {
      return numberA - numberB;
    }

    // If neither file has a number
    return a.localeCompare(b, undefined, {
      numeric: true,
      sensitivity: "base",
    });
  });

  // Always place the conclusion at the end
  conclusions.sort((a, b) =>
    a.localeCompare(b, undefined, {
      numeric: true,
      sensitivity: "base",
    }),
  );

  return [...otherFiles, ...conclusions];
}

const files = sortChapters(allFiles);

// ============================================
// 5. GENERATE A TITLE AUTOMATICALLY
// ============================================

function generateTitle(filename) {
  let title = path.basename(filename, ".md");

  // Remove the leading number
  title = title.replace(/^\d+[-_.\s]*/, "");

  // Replace hyphens and underscores with spaces
  title = title.replace(/[-_]+/g, " ");

  // Remove extra spaces
  title = title.replace(/\s+/g, " ").trim();

  // Capitalize the first letter
  if (title.length > 0) {
    title = title.charAt(0).toLocaleUpperCase("fr") + title.slice(1);
  }

  return title;
}

function getChapterTitle(content, filename) {
  const headings = [...content.matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)]
    .map((match) => match[1].trim())
    .filter((title) => !/^(?:Chapter|Chapitre)\s+\d+\s*:\s*Conclusion$/i.test(title));

  return headings[0] || generateTitle(filename);
}

function getChapterAnchor(filename, index) {
  const slug = path
    .basename(filename, ".md")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `chapter-${index + 1}-${slug}`;
}

// ============================================
// 6. CORRECT THE CONCLUSION TITLE
// ============================================

function correctConclusion(content, filename) {
  if (!isConclusion(filename)) {
    return content;
  }

  // Replace older conclusion headings
  content = content.replace(
    /^#{1,6}\s*(?:(?:Chapter|Chapitre)\s*\d+\s*:\s*)?Conclusion\s*#*\s*$/gim,
    "# Conclusion",
  );

  // Add a main heading if none exists
  if (!/^#\s+Conclusion\s*$/im.test(content)) {
    content = "# Conclusion\n\n" + content;
  }

  return content;
}

// ============================================
// 7. CORRECT AND CHECK IMAGES
// ============================================

const imagesManquantes = [];
let imagesVerifiees = 0;

function processImages(content, filename) {
  return content.replace(
    /!\[([^\]]*)\]\(([^)\n]+)\)/g,
    (match, alt, originalPath) => {
      let imagePath = originalPath.trim();

      // Ignore external images
      if (/^(https?:|data:)/i.test(imagePath)) {
        return match;
      }

      // Extract the path without an optional title
      imagePath = imagePath.replace(/^(<)(.*)(>)$/, "$2");

      // Correct the relative path
      imagePath = imagePath.replace(/^\.\.\/assets\//, "assets/");

      // Remove unencoded spaces
      const decodedPath = decodeURIComponent(imagePath.split(/[?#]/)[0]);

      const absolutePath = path.resolve(ROOT, decodedPath);

      // Check whether the image exists
      if (fs.existsSync(absolutePath)) {
        console.log(`  ✓ Image: ${imagePath}`);
        imagesVerifiees++;
      } else {
        console.warn(`  ⚠ Image not found: ${imagePath}`);

        imagesManquantes.push({
          chapter: filename,
          image: imagePath,
        });

        const label = alt.trim() || "Image";
        return `> **[IMAGE TO INSERT: ${label}]**`;
      }

      // Encode spaces for Markdown
      const safePath = imagePath.replace(/ /g, "%20");

      return `![${alt}](${safePath})`;
    },
  );
}

// ============================================
// 8. REPORT HEADER
// ============================================

let content = `# Project Report: Blog des Lauréats

> Automatically generated consolidated document.

> Generation date: ${new Date().toISOString().split("T")[0]}

`;

// ============================================
// 9. COMPILE THE CHAPTERS
// ============================================

let compteur = 0;
let chapitresVides = 0;
let fichiersSupplementaires = 0;

const chapters = files
  .map((file) => {
    let chapterContent = fs
      .readFileSync(path.join(CHAPTERS_DIR, file), "utf8")
      .trim();
    const empty = !chapterContent;

    if (isRemovedChapter(file)) {
      return null;
    }

    if (empty) {
      const title = generateTitle(file);
      chapterContent = `# ${title}`;
      chapitresVides++;
    } else {
      chapterContent = removeExcludedSections(chapterContent);

      if (!chapterContent) {
        return null;
      }
    }

    chapterContent = correctConclusion(chapterContent, file);

    return {
      file,
      title: getChapterTitle(chapterContent, file),
      content: chapterContent,
      empty,
    };
  })
  .filter(Boolean);

const includedFiles = chapters.map((chapter) => chapter.file);
const includedFilesSansNumero = includedFiles.filter(
  (file) => getNumber(file) === Infinity,
);

console.log(`Files detected: ${chapters.length}`);
console.log("\n--- COMPILATION START ---\n");

content += "## Table of Contents\n\n";
content += chapters
  .map(
    (item, chapterIndex) =>
      `- [${item.title.replace(/([\\[\]])/g, "\\$1")}](#${getChapterAnchor(item.file, chapterIndex)})`,
  )
  .join("\n");
content += "\n\n";

chapters.forEach((chapter, index) => {
  const { file } = chapter;
  console.log(`[${index + 1}/${chapters.length}] ${file}`);

  if (chapter.empty) {
    console.log(`  + Empty chapter: title "${chapter.title}" generated`);
  }

  // Correct and check images
  chapter.content = processImages(chapter.content, file);

  content += `<a id="${getChapterAnchor(file, index)}"></a>\n\n`;
  content += chapter.content + "\n\n";

  // Count files without a number
  if (getNumber(file) === Infinity) {
    fichiersSupplementaires++;
  }

  compteur++;

});

// ============================================
// 10. GENERATE THE FINAL FILE
// ============================================

fs.writeFileSync(OUTPUT_FILE, content, "utf8");

// ============================================
// 11. COMPILATION REPORT
// ============================================

console.log("\n========================================");
console.log("         COMPILATION SUMMARY");
console.log("========================================");

console.log(`Total files detected        : ${chapters.length}`);
console.log(`Chapters compiled           : ${compteur}`);
console.log(`Empty chapters              : ${chapitresVides}`);
console.log(`Files without a number      : ${fichiersSupplementaires}`);
console.log(`Images checked              : ${imagesVerifiees}`);
console.log(`Missing images              : ${imagesManquantes.length}`);

if (includedFilesSansNumero.length > 0) {
  console.log("\n--- FILES WITHOUT A NUMBER ---");

  includedFilesSansNumero.forEach((file) => {
    console.log(`- ${file}`);
  });
}

if (imagesManquantes.length > 0) {
  console.log("\n--- MISSING IMAGES ---");

  imagesManquantes.forEach((item) => {
    console.log(`- ${item.image}`);
    console.log(`  Chapter: ${item.chapter}`);
  });
}

// ============================================
// 12. FINAL RESULT
// ============================================

console.log("\n========================================");
console.log("✓ REPORT GENERATED SUCCESSFULLY");
console.log(`File: ${path.basename(OUTPUT_FILE)}`);
console.log("✓ Conclusion placed at the end.");
console.log("========================================\n");
