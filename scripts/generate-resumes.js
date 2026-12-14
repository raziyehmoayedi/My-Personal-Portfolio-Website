const fs = require("fs");
const path = require("path");
const JSZip = require("jszip");
const sharp = require("sharp");
const {
  AlignmentType,
  BorderStyle,
  CharacterSet,
  Document,
  Footer,
  HeadingLevel,
  HeightRule,
  ImageRun,
  LevelFormat,
  LineRuleType,
  Packer,
  PageNumber,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableLayoutType,
  TableRow,
  TextRun,
  VerticalAlignTable,
  WidthType,
} = require("docx");

const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "output", "resume");
const FONT_DIR = path.join(OUT_DIR, "fonts");
const PHOTO_SRC = path.join(ROOT, "me1.png");

const NAVY = "102C4A";
const CHARCOAL = "2C3338";
const MUTED = "5C6570";
const RULE = "D5DCE3";
const WASH = "F5F7FA";
const WHITE = "FFFFFF";

const PAGE_WIDTH = 11906;
const MARGIN_X = 780;
const MARGIN_Y = 640;
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;
const PHOTO_PX = 108;
const PHOTO_TWIPS = 1580;

const FA_FONT = "Vazirmatn";
const EN_FONT = "Calibri";
const CS_FALLBACK = "B Nazanin";

function noneBorder() {
  const edge = { style: BorderStyle.NONE, size: 0, color: WHITE };
  return { top: edge, bottom: edge, left: edge, right: edge };
}

function hairline(color = RULE, size = 6) {
  return { style: BorderStyle.SINGLE, size, color, space: 1 };
}

function fonts(rtl, englishRun = false) {
  if (!rtl) {
    return { ascii: EN_FONT, hAnsi: EN_FONT, eastAsia: EN_FONT, cs: EN_FONT };
  }
  if (englishRun) {
    return {
      ascii: EN_FONT,
      hAnsi: EN_FONT,
      eastAsia: EN_FONT,
      cs: FA_FONT,
      hint: "default",
    };
  }
  return {
    ascii: EN_FONT,
    hAnsi: EN_FONT,
    eastAsia: EN_FONT,
    cs: FA_FONT,
    hint: "cs",
  };
}

function tokenizeMixed(text) {
  const parts = [];
  let i = 0;
  while (i < text.length) {
    if (/[A-Za-z]/.test(text[i])) {
      let j = i;
      while (j < text.length && /[A-Za-z0-9+.#/\-&]/.test(text[j])) j += 1;
      while (j < text.length) {
        let k = j;
        while (k < text.length && text[k] === " ") k += 1;
        if (k < text.length && /[A-Za-z0-9]/.test(text[k])) {
          while (k < text.length && /[A-Za-z0-9+.#/\-&]/.test(text[k])) k += 1;
          j = k;
        } else {
          break;
        }
      }
      parts.push({ text: text.slice(i, j), rtl: false });
      i = j;
    } else {
      let j = i;
      while (j < text.length && !/[A-Za-z]/.test(text[j])) j += 1;
      parts.push({ text: text.slice(i, j), rtl: true });
      i = j;
    }
  }
  return parts.filter((p) => p.text.length);
}

function runOpts(rtlDoc, { text, rtlRun, bold, italics, size, color, allCaps }) {
  const englishRun = rtlDoc && rtlRun === false;
  return {
    text,
    bold: !!bold,
    boldComplexScript: !!bold,
    italics: !!italics,
    italicsComplexScript: !!italics,
    allCaps: !!allCaps,
    size,
    sizeComplexScript: size,
    color,
    rightToLeft: rtlDoc ? rtlRun !== false : false,
    font: fonts(rtlDoc, englishRun),
    language: rtlDoc
      ? englishRun
        ? { value: "en-US", bidirectional: "fa-IR" }
        : { value: "fa-IR", eastAsia: "en-US", bidirectional: "fa-IR" }
      : { value: "en-US" },
  };
}

function mixedRuns(rtlDoc, text, extra = {}) {
  if (!rtlDoc) {
    return [new TextRun(runOpts(false, { text, rtlRun: false, ...extra }))];
  }
  return tokenizeMixed(text).map(
    (part) =>
      new TextRun(
        runOpts(true, {
          text: part.text,
          rtlRun: part.rtl,
          ...extra,
        })
      )
  );
}

function para(rtlDoc, text, options = {}) {
  const {
    style,
    heading,
    bold,
    size = 20,
    color = CHARCOAL,
    spacing = { after: 80, line: 260, lineRule: LineRuleType.AUTO },
    alignment,
    keepNext,
    pageBreakBefore,
    border,
    shading,
    indent,
    numbering,
    italics,
  } = options;

  return new Paragraph({
    style,
    heading,
    bidirectional: rtlDoc,
    alignment:
      alignment ||
      (rtlDoc ? AlignmentType.START : AlignmentType.LEFT),
    keepNext,
    pageBreakBefore,
    border,
    shading,
    indent,
    numbering,
    spacing,
    children: mixedRuns(rtlDoc, text, { bold, size, color, italics }),
  });
}

function emptyPara(rtlDoc, after = 40) {
  return new Paragraph({
    bidirectional: rtlDoc,
    spacing: { after, before: 0, line: 20, lineRule: LineRuleType.AUTO },
    children: [],
  });
}

function sectionHeading(rtlDoc, text) {
  const barW = 80;
  const titleW = CONTENT_WIDTH - barW;
  const title = new Paragraph({
    heading: HeadingLevel.HEADING_1,
    bidirectional: rtlDoc,
    keepNext: true,
    spacing: { before: 0, after: 0, line: 240, lineRule: LineRuleType.AUTO },
    children: mixedRuns(rtlDoc, text, {
      bold: true,
      size: 22,
      color: NAVY,
      allCaps: !rtlDoc,
    }),
  });
  return [
    new Paragraph({
      bidirectional: rtlDoc,
      spacing: { before: 180, after: 0, line: 40, lineRule: LineRuleType.AUTO },
      children: [],
    }),
    new Table({
      width: { size: CONTENT_WIDTH, type: WidthType.DXA },
      columnWidths: [barW, titleW],
      layout: TableLayoutType.FIXED,
      visuallyRightToLeft: !!rtlDoc,
      borders: noneBorder(),
      rows: [
        new TableRow({
          cantSplit: true,
          children: [
            new TableCell({
              width: { size: barW, type: WidthType.DXA },
              borders: noneBorder(),
              shading: { type: ShadingType.CLEAR, fill: NAVY },
              margins: { top: 20, bottom: 20, left: 0, right: 0 },
              children: [new Paragraph({ spacing: { after: 0, before: 0 }, children: [] })],
            }),
            new TableCell({
              width: { size: titleW, type: WidthType.DXA },
              borders: { ...noneBorder(), bottom: hairline(NAVY, 10) },
              margins: {
                top: 20,
                bottom: 70,
                left: rtlDoc ? 80 : 140,
                right: rtlDoc ? 140 : 80,
              },
              children: [title],
            }),
          ],
        }),
      ],
    }),
  ];
}

function subHeading(rtlDoc, title, meta) {
  const children = mixedRuns(rtlDoc, title, { bold: true, size: 21, color: NAVY });
  if (meta) {
    children.push(
      ...mixedRuns(rtlDoc, `  ·  ${meta}`, {
        bold: false,
        size: 19,
        color: MUTED,
      })
    );
  }
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    bidirectional: rtlDoc,
    keepNext: true,
    spacing: { before: 100, after: 30, line: 240, lineRule: LineRuleType.AUTO },
    children,
  });
}

function roleTitle(rtlDoc, company, dates) {
  const dateW = 3000;
  const nameW = CONTENT_WIDTH - dateW;
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [nameW, dateW],
    layout: TableLayoutType.FIXED,
    visuallyRightToLeft: !!rtlDoc,
    borders: noneBorder(),
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          cell(
            [
              para(rtlDoc, company, {
                bold: true,
                size: 21,
                color: NAVY,
                keepNext: true,
                spacing: { before: 0, after: 0, line: 240, lineRule: LineRuleType.AUTO },
              }),
            ],
            nameW,
            {
              margins: rtlDoc
                ? { top: 90, bottom: 0, left: 80, right: 0 }
                : { top: 90, bottom: 0, left: 0, right: 80 },
            }
          ),
          cell(
            [
              para(rtlDoc, dates, {
                size: 18,
                color: MUTED,
                keepNext: true,
                alignment: rtlDoc ? AlignmentType.START : AlignmentType.RIGHT,
                spacing: { before: 20, after: 0, line: 240, lineRule: LineRuleType.AUTO },
              }),
            ],
            dateW,
            {
              margins: rtlDoc
                ? { top: 90, bottom: 0, left: 0, right: 80 }
                : { top: 90, bottom: 0, left: 80, right: 0 },
            }
          ),
        ],
      }),
    ],
  });
}

function roleMeta(rtlDoc, title, location) {
  return para(rtlDoc, `${title}  ·  ${location}`, {
    size: 18,
    color: MUTED,
    italics: true,
    keepNext: true,
    spacing: { before: 20, after: 50, line: 230, lineRule: LineRuleType.AUTO },
  });
}

function labeledBullet(rtlDoc, label, text, numberingRef) {
  return new Paragraph({
    bidirectional: rtlDoc,
    numbering: { reference: numberingRef, level: 0 },
    spacing: { after: 40, line: 256, lineRule: LineRuleType.AUTO },
    children: [
      ...mixedRuns(rtlDoc, `${label}: `, { bold: true, size: 20, color: CHARCOAL }),
      ...mixedRuns(rtlDoc, text, { size: 20, color: CHARCOAL }),
    ],
  });
}

function bodyPara(rtlDoc, text, extra = {}) {
  return para(rtlDoc, text, {
    size: 20,
    spacing: { after: 100, line: 276, lineRule: LineRuleType.AUTO },
    alignment: rtlDoc ? AlignmentType.BOTH : AlignmentType.BOTH,
    ...extra,
  });
}

function bullet(rtlDoc, text, numberingRef) {
  return new Paragraph({
    bidirectional: rtlDoc,
    numbering: { reference: numberingRef, level: 0 },
    spacing: { after: 40, line: 256, lineRule: LineRuleType.AUTO },
    children: mixedRuns(rtlDoc, text, { size: 20, color: CHARCOAL }),
  });
}

function skillLine(rtlDoc, label, value) {
  return new Paragraph({
    bidirectional: rtlDoc,
    spacing: { after: 80, line: 252, lineRule: LineRuleType.AUTO },
    children: [
      ...mixedRuns(rtlDoc, `${label}: `, { bold: true, size: 19, color: NAVY }),
      ...mixedRuns(rtlDoc, value, { size: 19, color: CHARCOAL }),
    ],
  });
}

function skillsPanel(rtlDoc, leftChildren, rightChildren) {
  const innerW = CONTENT_WIDTH - 200;
  const inner = twoColTable(rtlDoc, leftChildren, rightChildren, Math.round(innerW * 0.5), innerW);
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [CONTENT_WIDTH],
    layout: TableLayoutType.FIXED,
    borders: noneBorder(),
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: CONTENT_WIDTH, type: WidthType.DXA },
            borders: noneBorder(),
            shading: { type: ShadingType.CLEAR, fill: WASH },
            margins: { top: 80, bottom: 40, left: 100, right: 100 },
            children: [inner],
          }),
        ],
      }),
    ],
  });
}

function contactLine(rtlDoc, text) {
  return new Paragraph({
    bidirectional: rtlDoc,
    spacing: { after: 20, line: 230, lineRule: LineRuleType.AUTO },
    children: mixedRuns(rtlDoc, text, { size: 18, color: MUTED }),
  });
}

function cell(children, width, options = {}) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    borders: noneBorder(),
    margins: options.margins || { top: 40, bottom: 40, left: 60, right: 60 },
    verticalAlign: options.verticalAlign || VerticalAlignTable.TOP,
    shading: options.shading,
    children,
  });
}

function twoColTable(rtlDoc, leftChildren, rightChildren, leftWidth, totalWidth = CONTENT_WIDTH) {
  const rightWidth = totalWidth - leftWidth;
  return new Table({
    width: { size: totalWidth, type: WidthType.DXA },
    columnWidths: [leftWidth, rightWidth],
    layout: TableLayoutType.FIXED,
    visuallyRightToLeft: !!rtlDoc,
    borders: noneBorder(),
    rows: [
      new TableRow({
        cantSplit: true,
        children: [
          cell(leftChildren, leftWidth, {
            margins: rtlDoc
              ? { top: 20, bottom: 20, left: 80, right: 20 }
              : { top: 20, bottom: 20, left: 20, right: 80 },
          }),
          cell(rightChildren, rightWidth, {
            margins: rtlDoc
              ? { top: 20, bottom: 20, left: 20, right: 80 }
              : { top: 20, bottom: 20, left: 80, right: 20 },
          }),
        ],
      }),
    ],
  });
}

function accentBar() {
  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: [CONTENT_WIDTH],
    layout: TableLayoutType.FIXED,
    borders: noneBorder(),
    rows: [
      new TableRow({
        height: { value: 90, rule: HeightRule.ATLEAST },
        children: [
          new TableCell({
            borders: noneBorder(),
            width: { size: CONTENT_WIDTH, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, fill: NAVY },
            children: [new Paragraph({ spacing: { after: 0, before: 0 }, children: [] })],
          }),
        ],
      }),
    ],
  });
}

function photoCell(photoBuffer, rtlDoc) {
  return [
    new Paragraph({
      bidirectional: rtlDoc,
      alignment: AlignmentType.CENTER,
      spacing: { after: 0, before: 40 },
      children: [
        new ImageRun({
          type: "png",
          data: photoBuffer,
          transformation: { width: PHOTO_PX, height: PHOTO_PX },
          altText: {
            title: "Profile photo",
            description: "Razieh Moayedi profile photo",
          },
        }),
      ],
    }),
  ];
}

function numberingConfig(rtlDoc, reference) {
  return {
    reference,
    levels: [
      {
        level: 0,
        format: LevelFormat.BULLET,
        text: "•",
        alignment: rtlDoc ? AlignmentType.RIGHT : AlignmentType.LEFT,
        style: {
          paragraph: {
            indent: { start: 220, hanging: 160 },
            bidirectional: rtlDoc,
          },
          run: {
            font: fonts(rtlDoc, false),
            size: 18,
            sizeComplexScript: 18,
            rightToLeft: rtlDoc,
            color: NAVY,
          },
        },
      },
    ],
  };
}

async function preparePhoto() {
  const size = 520;
  const radius = size / 2 - 6;
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="#fff"/>
    </svg>`
  );
  const ring = Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="#102C4A" stroke-width="14"/>
    </svg>`
  );
  const circle = await sharp(PHOTO_SRC)
    .resize(size, size, { fit: "cover", position: "attention" })
    .composite([{ input: mask, blend: "dest-in" }, { input: ring, blend: "over" }])
    .png()
    .toBuffer();
  fs.writeFileSync(path.join(OUT_DIR, "profile-photo.png"), circle);
  return circle;
}

function loadVazirmatn() {
  return {
    name: FA_FONT,
    data: fs.readFileSync(path.join(FONT_DIR, "Vazirmatn-Regular.ttf")),
    bold: fs.readFileSync(path.join(FONT_DIR, "Vazirmatn-Bold.ttf")),
    characterSet: CharacterSet.ARABIC,
  };
}

function footer(rtlDoc) {
  const children = rtlDoc
    ? [
        ...mixedRuns(true, "راضیه مؤیدی  ·  صفحه ", { size: 16, color: MUTED }),
        new TextRun({
          children: [PageNumber.CURRENT],
          font: fonts(true, true),
          size: 16,
          color: MUTED,
          rightToLeft: false,
        }),
        ...mixedRuns(true, " از ", { size: 16, color: MUTED }),
        new TextRun({
          children: [PageNumber.TOTAL_PAGES],
          font: fonts(true, true),
          size: 16,
          color: MUTED,
          rightToLeft: false,
        }),
      ]
    : [
        new TextRun({
          text: "Raziyeh Moayedi  ·  Page ",
          font: EN_FONT,
          size: 16,
          color: MUTED,
        }),
        new TextRun({ children: [PageNumber.CURRENT], font: EN_FONT, size: 16, color: MUTED }),
        new TextRun({ text: " of ", font: EN_FONT, size: 16, color: MUTED }),
        new TextRun({ children: [PageNumber.TOTAL_PAGES], font: EN_FONT, size: 16, color: MUTED }),
      ];

  return new Footer({
    children: [
      new Paragraph({
        bidirectional: rtlDoc,
        alignment: AlignmentType.CENTER,
        border: { top: hairline(RULE, 6) },
        spacing: { before: 80, after: 0 },
        children,
      }),
    ],
  });
}

function baseStyles(rtlDoc) {
  const bodyFont = rtlDoc
    ? { ascii: EN_FONT, hAnsi: EN_FONT, cs: FA_FONT, eastAsia: EN_FONT, hint: "cs" }
    : EN_FONT;

  return {
    default: {
      document: {
        run: {
          font: bodyFont,
          size: 20,
          sizeComplexScript: 20,
          color: CHARCOAL,
          rightToLeft: rtlDoc,
          language: rtlDoc
            ? { value: "en-US", eastAsia: "en-US", bidirectional: "fa-IR" }
            : { value: "en-US" },
        },
        paragraph: {
          bidirectional: rtlDoc,
          spacing: { after: 80, line: 260, lineRule: LineRuleType.AUTO },
        },
      },
    },
    paragraphStyles: [
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: {
          font: bodyFont,
          size: 23,
          sizeComplexScript: 23,
          bold: true,
          boldComplexScript: true,
          color: NAVY,
          rightToLeft: rtlDoc,
          language: rtlDoc
            ? { value: "fa-IR", bidirectional: "fa-IR" }
            : { value: "en-US" },
        },
        paragraph: {
          bidirectional: rtlDoc,
          spacing: { before: 180, after: 90 },
        },
      },
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: {
          font: bodyFont,
          size: 21,
          sizeComplexScript: 21,
          bold: true,
          boldComplexScript: true,
          color: NAVY,
          rightToLeft: rtlDoc,
        },
        paragraph: {
          bidirectional: rtlDoc,
          spacing: { before: 120, after: 40 },
        },
      },
    ],
  };
}

function headerBlock(rtlDoc, photoBuffer) {
  const identity = rtlDoc
    ? [
        para(true, "راضیه مؤیدی", {
          size: 40,
          bold: true,
          color: NAVY,
          spacing: { after: 30, line: 276, lineRule: LineRuleType.AUTO },
        }),
        para(true, "توسعه‌دهنده Frontend |  React Developer | در حال توسعه مهارت‌های Full-Stack Development", {
          size: 19,
          color: MUTED,
          spacing: { after: 90, line: 246, lineRule: LineRuleType.AUTO },
        }),
        contactLine(true, "Email : [raziyehmoayedi@yahoo.com]   _  شماره تماس: [09337878369]"),
        contactLine(true, "LinkedIn: [ https://www.linkedin.com/in/raziyeh-moayedi] GitHub: [https://github.com/raziyehmoayedi]"),
        contactLine(true, "موقعیت: [ایران, قزوین]"),
      ]
    : [
        para(false, "Raziyeh Moayedi", {
          size: 40,
          bold: true,
          color: NAVY,
          spacing: { after: 30, line: 276, lineRule: LineRuleType.AUTO },
        }),
        para(
          false,
          "Frontend Developer | React Developer | Developing Full-Stack Skills",
          {
            size: 19,
            color: MUTED,
            spacing: { after: 90, line: 246, lineRule: LineRuleType.AUTO },
          }
        ),
        contactLine(false, "Email: raziyehmoayedi@yahoo.com    ·    Phone: +98 933 787 8369"),
        contactLine(false, "LinkedIn: linkedin.com/in/raziyeh-moayedi    ·    GitHub: github.com/raziyehmoayedi"),
        contactLine(false, "Location: Qazvin, Iran"),
      ];

  const photo = photoCell(photoBuffer, rtlDoc);
  const photoWidth = PHOTO_TWIPS;
  const textWidth = CONTENT_WIDTH - photoWidth;

  // Logical first column is the photo for both files.
  // Persian table uses visual RTL so the photo appears on the right.
  return twoColTable(rtlDoc, photo, identity, photoWidth);
}

function englishChildren() {
  const B = "bullets-en";
  return [
    accentBar(),
    emptyPara(false, 60),
    sectionHeading(false, "Professional Summary"),
    bodyPara(
      false,
      "Frontend Developer with 7 years of Work experience, including 3 years of specialized software development and 4 years of experience in networking, banking, and human resources. Specialized in building web applications, enterprise dashboards, and service-oriented systems with React and TypeScript. Proficient in REST API integration, state management, MVC architecture, Micro Frontend implementation, testing, debugging and bug fixing, and responsive design."
    ),
    bodyPara(
      false,
      "Currently expanding into Full-Stack Development, with a focus on backend development, RESTful API design, databases, and Laravel, as well as product development from requirements analysis to delivery. Strong independent decision-making, problem-solving, and ownership."
    ),
    sectionHeading(false, "Work Experience"),
    roleTitle(
      false,
      "Inoko Holding – Paresh Co",
      "May 2025 – Present – [link: https://inoko.ir]"
    ),
    roleMeta(false, "React Developer", "Qazvin, Iran"),
    labeledBullet(
      false,
      "Iran Health Insurance / Mellat Bank Insurance / Sepah Bank Insurance Citizen Portal",
      "Designed and developed the entire frontend from scratch with React, using a Mobile-First approach, MVC coding principles, and an Android APK build.",
      B
    ),
    labeledBullet(
      false,
      "SunAgger",
      "Designed and developed a Postman-like tool for API documentation and invocation, with support for Desktop, Mobile, Tablet, and Smart TV.",
      B
    ),
    labeledBullet(
      false,
      "Novin Electronic Prescription System",
      "Contributed to frontend development, bug fixing, and performance improvements for one of Iran’s largest national healthcare projects.",
      B
    ),
    labeledBullet(
      false,
      "Biman Enterprise Systems",
      "Contributed to frontend development for enterprise applications covering accounting, taxation, payroll, and insurance management.",
      B
    ),
    labeledBullet(
      false,
      "Additional projects",
      "Contributed to the development of 16 other projects across various domains.",
      B
    ),
    roleTitle(false, "Ozone Co (Qazvin Science and Technology Park)", "May 2024 – Mar 2025"),
    roleMeta(false, "Junior Front-End Developer (React)", "Qazvin, Iran"),
    labeledBullet(
      false,
      "farm.rahbaan.ir",
      "Developed the user interface with Mantra UI, React, and TypeScript.",
      B
    ),
    bullet(false, "Implemented maps using Leaflet and ParsiMap.", B),
    bullet(
      false,
      "Built responsive styling with Tailwind CSS, redesigned the UI, and rewrote legacy code with React.",
      B
    ),
    roleTitle(false, "Alborz Ceramic Co.", "Dec 2021 – Dec 2023"),
    roleMeta(false, "Human Resources Specialist", "Qazvin, Iran"),
    bullet(
      false,
      "Worked with HR systems and reporting, coordinated organizational processes, and strengthened communication, documentation, and problem-solving.",
      B
    ),
    roleTitle(
      false,
      "Shaghayegh Software Engineering Co. (Bank Mellat support)",
      "Sep 2019 – Nov 2021"
    ),
    roleMeta(false, "IT Help Desk & Customer Support", "Tehran, Iran"),
    bullet(
      false,
      "Troubleshot computer systems, installed business applications, supported meetings, and resolved network issues (Help Desk).",
      B
    ),
    bullet(
      false,
      "Handled customer calls, documentation, and follow-through in the Mellat contact center (~2 years).",
      B
    ),
    sectionHeading(false, "Technical Skills"),
    skillsPanel(
      false,
      [
        skillLine(false, "Core Frontend", "React 18/19, TypeScript, JavaScript, HTML5, CSS3"),
        skillLine(
          false,
          "State & Data",
          "Redux Toolkit, RTK Query, Zustand, Context API, REST API Integration, WebSocket"
        ),
        skillLine(
          false,
          "Architecture & UI",
          "MVC, Micro Frontend, Responsive / Mobile-First, Tailwind CSS, Material UI (MUI), Mantra UI, SASS, Leaflet, ParsiMap"
        ),
        skillLine(false, "Collaboration", "Git, GitLab"),
      ],
      [
        skillLine(
          false,
          "Currently Learning — Backend",
          "PHP, Laravel, MySQL, Database Design, RESTful API Development, Authentication & Authorization, API Security, Deployment, CI/CD, GitHub Actions, PWA"
        ),
        skillLine(
          false,
          "AI-Assisted Development",
          "Cursor, GitHub Copilot, Claude, Prompt & Context Engineering, AI-Assisted Code Review, AI-First"
        ),
      ],
    ),
    sectionHeading(false, "Education"),
    subHeading(
      false,
      "M.Sc. in Computer Engineering — Computer Networks",
      "Islamic Azad University of Qazvin"
    ),
    subHeading(
      false,
      "B.Sc. in Computer Engineering — Information Technology (IT)",
      "Islamic Azad University of Qazvin"
    ),
    sectionHeading(false, "Skills Development"),
    subHeading(false, "Full-Stack Inception Program", "Seven Learn  ·  2026 – Present"),
    para(
      false,
      "Currently enrolled. Covers backend development with PHP and Laravel, MySQL and relational databases, RESTful APIs, authentication and authorization, backend security, deployment, CI/CD, GitHub Actions, and PWA with an AI-First approach.",
      { size: 19, spacing: { after: 50 } }
    ),
    subHeading(false, "Digital Product Management", "Bozhan Institute  ·  2026 – Present"),
    para(
      false,
      "Currently enrolled. Covers product management fundamentals and strategy, Product Discovery and Development, data analysis and problem solving, UX design, project and stakeholder management, Agile and Scrum, KPI and OKR analysis, technical software development knowledge, SQL, applied AI, and tools including Jira, Figma, and Google Analytics.",
      { size: 19, spacing: { after: 50 } }
    ),
    sectionHeading(false, "Languages"),
    para(false, "Persian: Native    ·    English: Intermediate", {
      size: 19,
      spacing: { after: 40 },
    }),
  ];
}

function persianChildren() {
  const B = "bullets-fa";
  return [
    accentBar(),
    emptyPara(true, 40),
    sectionHeading(true, "درباره من"),
    bodyPara(
      true,
      "توسعه‌دهنده فرانت‌اند با ۷ سال سابقه کاری، شامل ۳ سال تجربه تخصصی در توسعه نرم‌افزار و ۴ سال تجربه در حوزه شبکه، بانکداری و منابع انسانی. متخصص در توسعه اپلیکیشن‌های تحت وب، پنل‌های سازمانی و سامانه‌های خدمات‌محور با React و TypeScript، مسلط به REST API Integration، State Management، معماری کدنویسی MVC، پیاده‌سازی Micro Frontend، تست‌نویسی، عیب‌یابی و رفع باگ،‌ Responsive Design،"
    ),
    bodyPara(
      true,
      "همچنین در حال گسترش تخصص در Full-Stack Development با تمرکز بر Backend، طراحی RESTful API، پایگاه داده و Laravel، و همچنین مسیر توسعه محصول از تحلیل نیازمندی تا تحویل، توانمند در تصمیم‌گیری مستقل،حل مسئله و مسئولیت پذیری بالا"
    ),
    sectionHeading(true, "سوابق شغلی"),
    roleTitle(
      true,
      "هلدینگ اینوکو – شرکت نوین‌اندیشان پرش ماندگار(پرش)",
      "اردیبهشت 1404 – تاکنون  – [Link : https://inoko.ir ]"
    ),
    roleMeta(true, "توسعه‌دهنده React", "ایران، قزوین"),
    labeledBullet(
      true,
      "پرتال شهروندی بیمه سلامت ایران/ بیمه بانک ملت / بیمه بانک سپه",
      "طراحی و توسعه کامل Frontend از صفر با React، رویکرد Mobile-First، رعایت اصول کدنویسی با ساختار MVC و آماده‌سازی خروجی Android APK.",
      B
    ),
    labeledBullet(
      true,
      "SunAgger",
      "طراحی و توسعه ابزاری مشابه Postman برای مستندسازی و فراخوانی API، با پشتیبانی از Desktop، Mobile، Tablet و Smart TV.",
      B
    ),
    labeledBullet(
      true,
      "سامانه نسخه الکترونیک نوین",
      "مشارکت در توسعه Frontend، رفع باگ و بهبود عملکرد یکی از بزرگترین پروژه‌های ملی حوزه سلامت در ایران.",
      B
    ),
    labeledBullet(
      true,
      "سامانه‌های سازمانی بیمان",
      "مشارکت در توسعه Frontend اپلیکیشن‌های سازمانی در حوزه‌های حسابداری، مالیات، حقوق و دستمزد و مدیریت بیمه.",
      B
    ),
    labeledBullet(
      true,
      "سایر پروژه‌ها",
      "مشارکت در توسعه ۱۶ پروژه دیگر در حوزه‌های مختلف.",
      B
    ),
    roleTitle(true, "شرکت Ozone (پارک علم و فناوری قزوین)", "اردیبهشت 1403 – اسفند  1403"),
    roleMeta(true, "جونیور Front-End Developer (React)", "ایران، قزوین"),
    labeledBullet(
      true,
      "farm.rahbaan.ir",
      "توسعه رابط کاربری با Mantra UI و React و TypeScript.",
      B
    ),
    bullet(true, "پیاده‌سازی نقشه با Leaflet و ParsiMap.", B),
    bullet(true, "استایلresponsive  با Tailwind CSS و بازطراحی UI و بازنویسی کد قدیمی با React.", B),
    roleTitle(true, "شرکت سرامیک البرز", "دی 1400 – دی 1402"),
    roleMeta(true, "کارشناس منابع انسانی", "ایران، قزوین"),
    bullet(
      true,
      "کار با سامانه‌ها و گزارش‌های منابع انسانی، هماهنگی فرآیندهای سازمانی، و تقویت ارتباطات، مستندسازی و حل مسئله.",
      B
    ),
    roleTitle(true, "شرکت مهندسی نرم‌افزار شقایق (پشتیبانی بانک ملت)", "شهریور 1398 – آبان 1400"),
    roleMeta(true, "IT Help Desk و پشتیبانی امور مشتریان", "ایران، تهران"),
    bullet(
      true,
      "رفع اشکال سیستم‌های کامپیوتری، نصب نرم‌افزارهای سازمانی، برگزاری جلسات و حل مشکلات شبکه (Help Desk).",
      B
    ),
    bullet(
      true,
      "پاسخگویی به تماس‌های مشتریان، مستندسازی و پیگیری در مرکز تماس ملت (حدود ۲ سال).",
      B
    ),
    sectionHeading(true, "مهارت‌های فنی"),
    skillsPanel(
      true,
      [
        skillLine(true, "تخصص اصلی Frontend", "React 18/19، TypeScript، JavaScript، HTML5، CSS3"),
        skillLine(
          true,
          "State و Data",
          "Redux Toolkit، RTK Query، Zustand، Context API، REST API Integration، WebSocket"
        ),
        skillLine(
          true,
          "معماری و رابط کاربری",
          "MVC، Micro Frontend، Responsive / Mobile-First، Tailwind CSS، Material UI (MUI)، Mantra UI، SASS، Leaflet، ParsiMap"
        ),
        skillLine(true, "تحویل و همکاری", "Git، GitLab"),
      ],
      [
        skillLine(
          true,
          "در حال یادگیری — Backend",
          "PHP، Laravel، MySQL، طراحی پایگاه داده ، توسعه RESTful API، احراز هویت و سطوح دسترسی، امنیت API، Deployment، CI/CD، GitHub Actions، PWA"
        ),
        skillLine(
          true,
          "توسعه با کمک هوش مصنوعی",
          "Cursor، GitHub Copilot، Claude، Prompt & Context Engineering، بازبینی کد با کمک AI، AI-First"
        ),
      ]
    ),
    sectionHeading(true, "تحصیلات"),
    subHeading(true, "کارشناسی ارشد مهندسی کامپیوتر – گرایش : شبکه‌های کامپیوتر", "[دانشگاه آزاد اسلامی قزوین]"),
    subHeading(true, "کارشناسی مهندسی کامپیوتر – گرایش :فناوری اطلاعات (IT)", "[دانشگاه آزاد اسلامی قزوین]"),
    sectionHeading(true, "توسعه مهارت ها"),
    subHeading(true, "دوره جامع اینسپشن فول‌استک", "سون لرن  ·  ۱۴۰۵ – در حال گذراندن"),
    para(
      true,
      "شامل برنامه‌نویسی سمت سرور با PHP و Laravel، MySQL و پایگاه داده رابطه‌ای، RESTful API، احراز هویت و سطوح دسترسی، امنیت Backend، استقرار، CI/CD، GitHub Actions، PWA با رویکرد AI-First.",
      { size: 19, spacing: { after: 50 } }
    ),
    subHeading(true, "دوره مدیریت محصول دیجیتال", "موسسه بوژان ·  ۱۴۰۵ – در حال گذراندن"),
    para(
      true,
      "شامل مبانی و استراتژی مدیریت محصول، Product Discovery و Development، تحلیل داده و حل مسئله، طراحی تجربه کاربری (UX)، مدیریت پروژه و ذی‌نفعان، متدولوژی‌های Agile و Scrum، تحلیل KPI و OKR، دانش فنی توسعه نرم‌افزار، SQL، کاربرد هوش مصنوعی و ابزارهایی مانند Jira، Figma و Google Analytics.",
      { size: 19, spacing: { after: 50 } }
    ),
    sectionHeading(true, "زبان‌ها"),
    para(true, "فارسی: زبان مادری    ·    انگلیسی: [Intermediate]", {
      size: 19,
      spacing: { after: 40 },
    }),
  ];
}

function assembleChildren(rtlDoc, photoBuffer, body) {
  const [bar, spacer, ...rest] = body;
  return [bar, spacer, headerBlock(rtlDoc, photoBuffer), ...rest].flat(Infinity);
}

function createDocument(rtlDoc, photoBuffer) {
  const body = rtlDoc ? persianChildren() : englishChildren();
  return new Document({
    creator: "Razieh Moayedi",
    title: rtlDoc ? "رزومه راضیه مویدی" : "Razieh Moayedi Resume",
    description: rtlDoc
      ? "رزومه حرفه‌ای توسعه‌دهنده Frontend"
      : "Professional Frontend Developer resume",
    styles: baseStyles(rtlDoc),
    numbering: {
      config: [
        numberingConfig(false, "bullets-en"),
        numberingConfig(true, "bullets-fa"),
      ],
    },
    fonts: rtlDoc ? [loadVazirmatn()] : undefined,
    theme: {
      colors: {
        dark1: NAVY,
        dark2: CHARCOAL,
        light1: WHITE,
        light2: WASH,
        accent1: NAVY,
      },
      fonts: {
        headings: rtlDoc
          ? { latin: EN_FONT, complexScript: FA_FONT }
          : { latin: EN_FONT, complexScript: CS_FALLBACK },
        body: rtlDoc
          ? { latin: EN_FONT, complexScript: FA_FONT }
          : { latin: EN_FONT, complexScript: CS_FALLBACK },
      },
    },
    sections: [
      {
        properties: {
          page: {
            size: {
              width: PAGE_WIDTH,
              height: 16838,
            },
            margin: {
              top: MARGIN_Y,
              bottom: 720,
              left: MARGIN_X,
              right: MARGIN_X,
              header: 300,
              footer: 460,
            },
          },
        },
        footers: { default: footer(rtlDoc) },
        children: assembleChildren(rtlDoc, photoBuffer, body),
      },
    ],
  });
}

async function patchPersianDocx(buffer) {
  const zip = await JSZip.loadAsync(buffer);
  const settingsFile = zip.file("word/settings.xml");
  if (settingsFile) {
    let settings = await settingsFile.async("string");
    if (!settings.includes("w:themeFontLang")) {
      settings = settings.replace(
        "</w:settings>",
        '<w:themeFontLang w:val="en-US" w:eastAsia="en-US" w:bidi="fa-IR"/><w:doNotAutoCompressPictures w:val="false"/></w:settings>'
      );
    }
    zip.file("word/settings.xml", settings);
  }

  const stylesFile = zip.file("word/styles.xml");
  if (stylesFile) {
    let styles = await stylesFile.async("string");
    if (styles.includes("<w:pPrDefault") && !styles.includes("<w:bidi")) {
      styles = styles.replace(
        /<w:pPrDefault>\s*<w:pPr>/,
        "<w:pPrDefault><w:pPr><w:bidi w:val=\"1\"/>"
      );
    }
    if (styles.includes("<w:rPrDefault") && !styles.includes("<w:rtl")) {
      styles = styles.replace(
        /<w:rPrDefault>\s*<w:rPr>/,
        "<w:rPrDefault><w:rPr><w:rtl/>"
      );
    }
    zip.file("word/styles.xml", styles);
  }

  const documentFile = zip.file("word/document.xml");
  if (documentFile) {
    let document = await documentFile.async("string");
    if (!/<w:sectPr[^>]*>[\s\S]*?<w:bidi/.test(document)) {
      document = document.replace(/<w:sectPr>/, '<w:sectPr><w:bidi w:val="1"/>');
    }
    document = document.replace(/<w:pPr>(?![\s\S]{0,120}<w:bidi)/g, '<w:pPr><w:bidi w:val="1"/>');
    zip.file("word/document.xml", document);
  }

  return zip.generateAsync({
    type: "nodebuffer",
    compression: "DEFLATE",
  });
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const photo = await preparePhoto();
  const onlyEn = process.argv.includes("--en");

  const enPath = path.join(OUT_DIR, "Razieh_Moayedi_Resume_EN.docx");
  const faPath = path.join(OUT_DIR, "Razieh_Moayedi_Resume_FA.docx");

  const enDoc = createDocument(false, photo);
  const enBuffer = await Packer.toBuffer(enDoc);
  fs.writeFileSync(enPath, enBuffer);
  console.log("Wrote", enPath, enBuffer.length);

  if (!onlyEn) {
    const faDoc = createDocument(true, photo);
    const faBuffer = await Packer.toBuffer(faDoc);
    const patched = await patchPersianDocx(faBuffer);
    fs.writeFileSync(faPath, patched);
    console.log("Wrote", faPath, patched.length);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
