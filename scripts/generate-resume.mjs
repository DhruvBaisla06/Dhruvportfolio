import fs from "node:fs";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

async function generateResumePdf() {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([612, 792]); // US Letter
  const { width, height } = page.getSize();

  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const margin = 46;
  const maxWidth = width - margin * 2;
  let y = height - 48;

  const dark = rgb(0.08, 0.1, 0.16);
  const muted = rgb(0.32, 0.37, 0.45);
  const accent = rgb(0.15, 0.39, 0.92);
  const lineCol = rgb(0.84, 0.87, 0.92);

  function drawWrapped(text, font, size, color, lineGap = 4) {
    const words = text.split(" ");
    let line = "";
    for (const word of words) {
      const testLine = line ? `${line} ${word}` : word;
      const testWidth = font.widthOfTextAtSize(testLine, size);
      if (testWidth > maxWidth && line) {
        page.drawText(line, { x: margin, y, size, font, color });
        y -= size + lineGap;
        line = word;
      } else {
        line = testLine;
      }
    }
    if (line) {
      page.drawText(line, { x: margin, y, size, font, color });
      y -= size + lineGap;
    }
  }

  function drawSectionHeader(title) {
    y -= 6;
    page.drawText(title.toUpperCase(), {
      x: margin,
      y,
      size: 10.5,
      font: fontBold,
      color: accent,
    });
    y -= 5;
    page.drawLine({
      start: { x: margin, y },
      end: { x: width - margin, y },
      thickness: 0.75,
      color: lineCol,
    });
    y -= 13;
  }

  // Header
  page.drawText("DHRUV", { x: margin, y, size: 22, font: fontBold, color: dark });
  y -= 16;
  page.drawText("Full Stack Developer & AI Engineer", {
    x: margin,
    y,
    size: 11.5,
    font: fontBold,
    color: accent,
  });
  y -= 14;
  page.drawText(
    "Email: dhruvbaisla05@gmail.com  |  GitHub: github.com/DhruvBaisla06  |  LinkedIn: linkedin.com/in/dhruv-baisla-991201343",
    { x: margin, y, size: 8.8, font: fontRegular, color: muted }
  );
  y -= 10;

  // Summary
  drawSectionHeader("Professional Summary");
  drawWrapped(
    "Computer Science Engineering student (B.Tech CSE - AI Specialization) and Full Stack Developer & AI Engineer experienced in building scalable web applications, edge APIs, cross-platform mobile apps, and AI-powered digital products.",
    fontRegular,
    9.5,
    dark
  );

  // Education
  drawSectionHeader("Education");
  page.drawText("B.Tech in Computer Science & Engineering - AI Specialization", {
    x: margin,
    y,
    size: 10,
    font: fontBold,
    color: dark,
  });
  y -= 13;
  page.drawText("Lingaya's Vidyapeeth", {
    x: margin,
    y,
    size: 9.2,
    font: fontRegular,
    color: muted,
  });
  y -= 12;

  // Technical Skills
  drawSectionHeader("Technical Skills");
  const skillLines = [
    "Languages: JavaScript, TypeScript, Python, Dart",
    "Frontend & Mobile: React.js, Next.js, HTML5, CSS3, Tailwind CSS, Flutter",
    "Backend & Edge: Node.js, REST APIs, Cloudflare Workers, Hono",
    "Databases & Cloud: Supabase, PostgreSQL, Cloudflare D1, Cloudflare R2",
    "AI & ML: Generative AI, Prompt Engineering, AI API Integration, Multi-Agent AI Systems, ML Fundamentals",
    "Developer Tools: Git, GitHub, VS Code, Vercel, Postman",
  ];
  for (const s of skillLines) {
    drawWrapped(s, fontRegular, 9.2, dark, 3);
  }

  // Experience
  drawSectionHeader("Work & Internship Experience");
  const exps = [
    {
      title: "Co-Founder - Product & AI | Kritivex Technology",
      desc: "Lead product strategy, AI integration, and full-stack software architecture across multi-agent and web initiatives.",
    },
    {
      title: "Software Developer | Weblytech",
      desc: "Engineered full-stack web applications and CRM workflow modules using React.js, Node.js, PostgreSQL, and REST APIs.",
    },
    {
      title: "AI Content Writer Intern | GAO Tek",
      desc: "Researched and authored structured technical documentation and AI-focused articles.",
    },
  ];
  for (const e of exps) {
    page.drawText(e.title, { x: margin, y, size: 9.8, font: fontBold, color: dark });
    y -= 12;
    drawWrapped(`- ${e.desc}`, fontRegular, 9.1, muted, 3);
    y -= 2;
  }

  // Projects
  drawSectionHeader("Featured Projects");
  const projects = [
    "Eduvex (Ongoing): Education ERP platform with student, faculty, HR, finance, exam, attendance & AI Buddy/Grader modules.",
    "Nyaya (Ongoing): Legal technology platform built with Flutter, Cloudflare Workers, Hono, Cloudflare D1, and R2.",
    "LivePulse (Completed): Multi-user personal finance & expense tracker with budget alerts, analytics charts & data export.",
    "InviteTrack (Completed): Centralized invitation, visit & follow-up management system with role-based access & reports.",
    "Vaani AI (Prototype): Conversational AI voice assistant built with Flutter, Dart, and AI integrations.",
  ];
  for (const p of projects) {
    drawWrapped(`- ${p}`, fontRegular, 9.1, dark, 3);
  }

  // Leadership & Certifications
  drawSectionHeader("Leadership & Certifications");
  drawWrapped(
    "- Vice President - Developer Club / CodeForge: Led technical events, workshops, and student developer teams.",
    fontRegular,
    9.1,
    dark,
    3
  );
  drawWrapped(
    "- Certifications & Milestones: GAO Tek Internship Certificate, Hackathon Rapid Prototyping, Full Stack & GenAI Training.",
    fontRegular,
    9.1,
    dark,
    3
  );

  const outDir = path.join(process.cwd(), "public", "resume");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "Dhruv_Resume.pdf");
  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync(outPath, pdfBytes);
  console.log(`Generated ATS-friendly resume at: ${outPath}`);
}

generateResumePdf().catch((err) => {
  console.error(err);
  process.exit(1);
});
