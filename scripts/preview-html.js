const fs = require("fs");
const path = require("path");
const mammoth = require("mammoth");

const dir = path.join(__dirname, "..", "output", "resume");

async function conv(name) {
  const src = path.join(dir, `Razieh_Moayedi_Resume_${name}.docx`);
  const rtl = name === "FA";
  const res = await mammoth.convertToHtml(
    { path: src },
    {
      convertImage: mammoth.images.imgElement(async (img) => {
        const buf = await img.read("base64");
        return { src: `data:${img.contentType};base64,${buf}` };
      }),
    }
  );
  const font = rtl
    ? "Vazirmatn, Tahoma, 'B Nazanin', Arial, sans-serif"
    : "Calibri, Aptos, Arial, sans-serif";
  const html = `<!doctype html>
<html lang="${rtl ? "fa" : "en"}" dir="${rtl ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8">
<title>${name} preview</title>
<style>
  @page { size: A4; margin: 12mm; }
  body { background:#d9dee6; margin:0; padding:24px; }
  .page { width:210mm; min-height:297mm; margin:0 auto 24px; background:#fff;
          padding:16mm 18mm; box-sizing:border-box; box-shadow:0 8px 24px rgba(16,44,74,.12); }
  body, p, h1, h2, li, td { font-family: ${font}; color:#2C3338; }
  h1 { color:#102C4A; font-size:13px; letter-spacing:.08em; border-bottom:1.5px solid #102C4A; padding-bottom:5px; margin:18px 0 10px; }
  h2 { color:#102C4A; font-size:12.5px; margin:12px 0 4px; }
  p { font-size:10.5px; line-height:1.5; margin:0 0 7px; }
  img { max-width:108px; height:auto; border-radius:50%; }
  table { width:100%; border-collapse:collapse; }
  td { vertical-align:top; }
</style>
</head>
<body>
<div class="page">${res.value}</div>
</body>
</html>`;
  const out = path.join(dir, `_preview_${name}.html`);
  fs.writeFileSync(out, html);
  console.log("wrote", out);
}

(async () => {
  await conv("EN");
  await conv("FA");
})();
