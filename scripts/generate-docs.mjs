import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Document, HeadingLevel, Packer, Paragraph, Table, TableCell, TableRow, WidthType } from 'docx';
import ExcelJS from 'exceljs';
import PDFDocument from 'pdfkit';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

function parseMarkdownTables(mdContent) {
  const lines = mdContent.split(/\r?\n/);
  const tables = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (line.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
      const headers = splitMdRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitMdRow(lines[i].trim()));
        i++;
      }
      tables.push({ headers, rows });
    } else {
      i++;
    }
  }
  return tables;
}

function splitMdRow(rowLine) {
  return rowLine
    .slice(1, -1)
    .split('|')
    .map((cell) => cell.replace(/\*\*/g, '').replace(/`/g, '').trim());
}

async function generateExcel(mdPath, xlsxOutPath, sheetName) {
  const content = fs.readFileSync(mdPath, 'utf8');
  const tables = parseMarkdownTables(content);
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet(sheetName);

  const mainTable = tables[tables.length - 1];
  if (mainTable) {
    const headerRow = sheet.addRow(mainTable.headers);
    headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    headerRow.eachCell((cell) => {
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF1F4E78' } };
      cell.alignment = { vertical: 'middle', wrapText: true };
    });

    for (const row of mainTable.rows) {
      const added = sheet.addRow(row);
      added.eachCell((cell) => {
        cell.alignment = { vertical: 'top', wrapText: true };
      });
    }

    sheet.columns.forEach((col) => {
      col.width = 24;
    });
  }

  fs.mkdirSync(path.dirname(xlsxOutPath), { recursive: true });
  await workbook.xlsx.writeFile(xlsxOutPath);
  console.log(`Generated XLSX -> ${path.relative(repoRoot, xlsxOutPath)}`);
}

async function generateDocx(mdPath, docxOutPath) {
  const content = fs.readFileSync(mdPath, 'utf8');
  const lines = content.split(/\r?\n/);
  const children = [];

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i].trim();
    if (!raw || raw === '---') continue;

    if (raw.startsWith('# ')) {
      children.push(new Paragraph({ text: raw.slice(2), heading: HeadingLevel.HEADING_1 }));
    } else if (raw.startsWith('## ')) {
      children.push(new Paragraph({ text: raw.slice(3), heading: HeadingLevel.HEADING_2 }));
    } else if (raw.startsWith('### ')) {
      children.push(new Paragraph({ text: raw.slice(4), heading: HeadingLevel.HEADING_3 }));
    } else if (raw.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
      const headers = splitMdRow(raw);
      i += 2;
      const rows = [headers];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitMdRow(lines[i].trim()));
        i++;
      }
      i--;
      children.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: rows.map(
            (r) =>
              new TableRow({
                children: r.map(
                  (cellText) =>
                    new TableCell({
                      children: [new Paragraph(cellText)],
                    })
                ),
              })
          ),
        })
      );
    } else {
      children.push(new Paragraph(raw.replace(/\*\*/g, '').replace(/`/g, '')));
    }
  }

  const doc = new Document({ sections: [{ children }] });
  const buffer = await Packer.toBuffer(doc);
  fs.mkdirSync(path.dirname(docxOutPath), { recursive: true });
  fs.writeFileSync(docxOutPath, buffer);
  console.log(`Generated DOCX -> ${path.relative(repoRoot, docxOutPath)}`);
}

async function generatePdf(mdPath, pdfOutPath, landscape = false) {
  const content = fs.readFileSync(mdPath, 'utf8');
  const lines = content.split(/\r?\n/);

  fs.mkdirSync(path.dirname(pdfOutPath), { recursive: true });
  await new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      margin: 40,
      size: 'A4',
      layout: landscape ? 'landscape' : 'portrait',
    });
    const stream = fs.createWriteStream(pdfOutPath);
    doc.pipe(stream);

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) {
        doc.moveDown(0.35);
        continue;
      }
      if (trimmed === '---') {
        doc.moveDown(0.5);
        continue;
      }
      if (trimmed.startsWith('# ')) {
        doc.font('Helvetica-Bold').fontSize(15).text(trimmed.slice(2));
        doc.moveDown(0.4);
      } else if (trimmed.startsWith('## ')) {
        doc.font('Helvetica-Bold').fontSize(12).text(trimmed.slice(3));
        doc.moveDown(0.25);
      } else if (trimmed.startsWith('### ')) {
        doc.font('Helvetica-Bold').fontSize(10.5).text(trimmed.slice(4));
        doc.moveDown(0.2);
      } else if (/^\|[\s:|-]+\|$/.test(trimmed)) {
        continue;
      } else if (trimmed.startsWith('|')) {
        const cleanRow = splitMdRow(trimmed).join('  |  ');
        doc.font('Helvetica').fontSize(8.5).text(cleanRow);
      } else {
        const clean = trimmed.replace(/\*\*/g, '').replace(/`/g, '');
        doc.font('Helvetica').fontSize(9.5).text(clean);
      }
    }

    doc.end();
    stream.on('finish', resolve);
    stream.on('error', reject);
  });

  console.log(`Generated PDF  -> ${path.relative(repoRoot, pdfOutPath)}`);
}

async function main() {
  await generateDocx(
    path.join(repoRoot, 'documentation/test-plan/Test-Plan.md'),
    path.join(repoRoot, 'documentation/test-plan/Test-Plan.docx')
  );
  await generatePdf(
    path.join(repoRoot, 'documentation/test-plan/Test-Plan.md'),
    path.join(repoRoot, 'documentation/test-plan/Test-Plan.pdf')
  );

  await generateExcel(
    path.join(repoRoot, 'documentation/test-scenarios/Test-Scenarios.md'),
    path.join(repoRoot, 'documentation/test-scenarios/Test-Scenarios.xlsx'),
    'Test Scenarios'
  );
  await generatePdf(
    path.join(repoRoot, 'documentation/test-scenarios/Test-Scenarios.md'),
    path.join(repoRoot, 'documentation/test-scenarios/Test-Scenarios.pdf'),
    true
  );

  await generateExcel(
    path.join(repoRoot, 'documentation/test-cases/Test-Cases.md'),
    path.join(repoRoot, 'documentation/test-cases/Test-Cases.xlsx'),
    'Test Cases'
  );
  await generatePdf(
    path.join(repoRoot, 'documentation/test-cases/Test-Cases.md'),
    path.join(repoRoot, 'documentation/test-cases/Test-Cases.pdf'),
    true
  );

  await generateExcel(
    path.join(repoRoot, 'documentation/rtm/RTM.md'),
    path.join(repoRoot, 'documentation/rtm/RTM.xlsx'),
    'RTM'
  );
  await generatePdf(
    path.join(repoRoot, 'documentation/rtm/RTM.md'),
    path.join(repoRoot, 'documentation/rtm/RTM.pdf'),
    true
  );

  await generateExcel(
    path.join(repoRoot, 'documentation/bug-reports/Bug-Reports.md'),
    path.join(repoRoot, 'documentation/bug-reports/Bug-Reports.xlsx'),
    'Bug Reports'
  );
  await generatePdf(
    path.join(repoRoot, 'documentation/bug-reports/Bug-Reports.md'),
    path.join(repoRoot, 'documentation/bug-reports/Bug-Reports.pdf'),
    true
  );

  await generateExcel(
    path.join(repoRoot, 'documentation/execution-reports/Manual-Test-Execution-Report.md'),
    path.join(repoRoot, 'documentation/execution-reports/Manual-Test-Execution-Report.xlsx'),
    'Execution Report'
  );
  await generatePdf(
    path.join(repoRoot, 'documentation/execution-reports/Manual-Test-Execution-Report.md'),
    path.join(repoRoot, 'documentation/execution-reports/Manual-Test-Execution-Report.pdf'),
    true
  );

  await generatePdf(
    path.join(repoRoot, 'postman/API-Test-Scenarios.md'),
    path.join(repoRoot, 'postman/API-Test-Scenarios.pdf'),
    true
  );
  await generatePdf(
    path.join(repoRoot, 'postman/API-Test-Report.md'),
    path.join(repoRoot, 'postman/API-Test-Report.pdf')
  );
  await generatePdf(
    path.join(repoRoot, 'jmeter/Performance-Test-Report.md'),
    path.join(repoRoot, 'jmeter/Performance-Test-Report.pdf')
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});