import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {
    BorderStyle,
    Document,
    HeadingLevel,
    Packer,
    PageOrientation,
    Paragraph,
    ShadingType,
    Table,
    TableCell,
    TableLayoutType,
    TableRow,
    TextRun,
    WidthType,
} from 'docx';
import ExcelJS from 'exceljs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

function splitMdRow(rowLine) {
    return rowLine
        .slice(1, -1)
        .split('|')
        .map((cell) =>
            cell
                .replace(/\*\*/g, '')
                .replace(/`/g, '')
                .replace(/<br\s*\/?>/gi, '\n')
                .trim()
        );
}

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
            tables.push({headers, rows});
        } else {
            i++;
        }
    }
    return tables;
}

function styleWorksheet(sheet, table) {
    const headerRow = sheet.addRow(table.headers);
    headerRow.height = 24;
    headerRow.font = {name: 'Calibri', size: 11, bold: true, color: {argb: 'FFFFFFFF'}};
    headerRow.eachCell((cell) => {
        cell.fill = {type: 'pattern', pattern: 'solid', fgColor: {argb: 'FF1F4E78'}};
        cell.alignment = {vertical: 'middle', horizontal: 'left', wrapText: true};
        cell.border = {
            top: {style: 'thin', color: {argb: 'FF1F4E78'}},
            bottom: {style: 'thin', color: {argb: 'FF1F4E78'}},
            left: {style: 'thin', color: {argb: 'FFD1D5DB'}},
            right: {style: 'thin', color: {argb: 'FFD1D5DB'}},
        };
    });

    table.rows.forEach((row, idx) => {
        const added = sheet.addRow(row);
        const fillColor = idx % 2 === 1 ? 'FFF8FAFC' : 'FFFFFFFF';
        added.font = {name: 'Calibri', size: 10.5};
        added.eachCell((cell) => {
            cell.fill = {type: 'pattern', pattern: 'solid', fgColor: {argb: fillColor}};
            cell.alignment = {vertical: 'top', horizontal: 'left', wrapText: true};
            cell.border = {
                top: {style: 'thin', color: {argb: 'FFE2E8F0'}},
                bottom: {style: 'thin', color: {argb: 'FFE2E8F0'}},
                left: {style: 'thin', color: {argb: 'FFE2E8F0'}},
                right: {style: 'thin', color: {argb: 'FFE2E8F0'}},
            };
        });
    });

    sheet.views = [{state: 'frozen', ySplit: 1}];
    sheet.pageSetup = {
        orientation: 'landscape',
        fitToPage: true,
        fitToWidth: 1,
        fitToHeight: 0,
    };

    sheet.columns.forEach((col, colIdx) => {
        let maxLen = (table.headers[colIdx] || '').length;
        for (const row of table.rows) {
            const val = String(row[colIdx] || '');
            maxLen = Math.max(maxLen, val.length);
        }
        col.width = Math.min(Math.max(maxLen + 4, 14), 46);
    });
}

async function generateExcel(mdPath, xlsxOutPath, sheetName) {
    const content = fs.readFileSync(mdPath, 'utf8');
    const tables = parseMarkdownTables(content);
    const workbook = new ExcelJS.Workbook();

    if (tables.length > 0) {
        const mainTable = tables[tables.length - 1];
        const mainSheet = workbook.addWorksheet(sheetName);
        styleWorksheet(mainSheet, mainTable);

        if (tables.length > 1) {
            const summarySheet = workbook.addWorksheet('Summary');
            styleWorksheet(summarySheet, tables[0]);
        }
    } else {
        workbook.addWorksheet(sheetName);
    }

    fs.mkdirSync(path.dirname(xlsxOutPath), {recursive: true});
    await workbook.xlsx.writeFile(xlsxOutPath);
    console.log(`Generated XLSX -> ${path.relative(repoRoot, xlsxOutPath)}`);
}

function parseInlineRuns(text, baseOptions = {}) {
    const normalized = text.replace(/\s+/g, ' ').trim();
    if (!normalized) {
        return [new TextRun({text: '', ...baseOptions})];
    }

    const runs = [];
    const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(normalized)) !== null) {
        if (match.index > lastIndex) {
            runs.push(
                new TextRun({
                    text: normalized.slice(lastIndex, match.index),
                    ...baseOptions,
                })
            );
        }

        const token = match[0];
        if (token.startsWith('**') && token.endsWith('**')) {
            runs.push(
                new TextRun({
                    text: token.slice(2, -2),
                    bold: true,
                    ...baseOptions,
                })
            );
        } else if (token.startsWith('`') && token.endsWith('`')) {
            runs.push(
                new TextRun({
                    text: token.slice(1, -1),
                    font: 'Consolas',
                    size: (baseOptions.size ?? 22) - 2,
                    color: '0F172A',
                    ...baseOptions,
                })
            );
        } else if (token.startsWith('*') && token.endsWith('*')) {
            runs.push(
                new TextRun({
                    text: token.slice(1, -1),
                    italics: true,
                    ...baseOptions,
                })
            );
        }

        lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < normalized.length) {
        runs.push(
            new TextRun({
                text: normalized.slice(lastIndex),
                ...baseOptions,
            })
        );
    }

    return runs.length > 0 ? runs : [new TextRun({text: normalized, ...baseOptions})];
}

function buildStyledTable(rows) {
    const cellBorder = {
        style: BorderStyle.SINGLE,
        size: 4,
        color: 'CBD5E1',
    };

    return new Table({
        width: {size: 100, type: WidthType.PERCENTAGE},
        layout: TableLayoutType.AUTOFIT,
        rows: rows.map((r, rowIdx) => {
            const isHeader = rowIdx === 0;
            const fill = isHeader ? '1F4E78' : rowIdx % 2 === 0 ? 'F8FAFC' : 'FFFFFF';

            return new TableRow({
                tableHeader: isHeader,
                cantSplit: true,
                children: r.map((cellText) => {
                    const cellLines = cellText.split('\n').map((l) => l.trim()).filter(Boolean);
                    const paragraphs =
                        cellLines.length > 0
                            ? cellLines.map(
                                (line) =>
                                    new Paragraph({
                                        spacing: {before: 0, after: 40, line: 250},
                                        children: [
                                            new TextRun({
                                                text: line,
                                                bold: isHeader,
                                                size: 20,
                                                color: isHeader ? 'FFFFFF' : '1F2937',
                                            }),
                                        ],
                                    })
                            )
                            : [
                                new Paragraph({
                                    spacing: {before: 0, after: 0, line: 250},
                                    children: [new TextRun({text: '', size: 20})],
                                }),
                            ];

                    return new TableCell({
                        shading: {type: ShadingType.CLEAR, color: 'auto', fill},
                        margins: {top: 90, bottom: 90, left: 130, right: 130},
                        borders: {
                            top: cellBorder,
                            bottom: cellBorder,
                            left: cellBorder,
                            right: cellBorder,
                        },
                        children: paragraphs,
                    });
                }),
            });
        }),
    });
}

async function generateDocx(mdPath, docxOutPath, {landscape = false} = {}) {
    const content = fs.readFileSync(mdPath, 'utf8');
    const lines = content.split(/\r?\n/);
    const children = [];

    // Accumulates wrapped Markdown prose lines into a single flowing paragraph
    let proseBuffer = [];

    const flushProse = () => {
        if (proseBuffer.length === 0) return;

        const hasExplicitLineBreaks = proseBuffer.some((entry) => entry.hardBreakAfter);
        if (hasExplicitLineBreaks) {
            const runs = [];
            proseBuffer.forEach((entry, idx) => {
                runs.push(...parseInlineRuns(entry.text));
                if (idx < proseBuffer.length - 1) {
                    runs.push(new TextRun({break: 1}));
                }
            });
            children.push(
                new Paragraph({
                    spacing: {before: 40, after: 160, line: 276},
                    children: runs,
                })
            );
        } else {
            const joined = proseBuffer.map((entry) => entry.text).join(' ');
            children.push(
                new Paragraph({
                    spacing: {before: 20, after: 140, line: 276},
                    children: parseInlineRuns(joined),
                })
            );
        }

        proseBuffer = [];
    };

    for (let i = 0; i < lines.length; i++) {
        const rawLine = lines[i];
        const trimmed = rawLine.trim();

        if (!trimmed) {
            flushProse();
            continue;
        }

        if (trimmed === '---') {
            flushProse();
            continue;
        }

        // Fenced code blocks
        if (trimmed.startsWith('```')) {
            flushProse();
            i++;
            const codeLines = [];
            while (i < lines.length && !lines[i].trim().startsWith('```')) {
                codeLines.push(lines[i]);
                i++;
            }
            if (codeLines.length > 0) {
                const codeRuns = [];
                codeLines.forEach((codeLine, idx) => {
                    codeRuns.push(
                        new TextRun({
                            text: codeLine,
                            font: 'Consolas',
                            size: 19,
                            color: '0F172A',
                        })
                    );
                    if (idx < codeLines.length - 1) {
                        codeRuns.push(new TextRun({break: 1}));
                    }
                });
                children.push(
                    new Paragraph({
                        shading: {type: ShadingType.CLEAR, color: 'auto', fill: 'F1F5F9'},
                        indent: {left: 200, right: 200},
                        spacing: {before: 80, after: 160, line: 260},
                        children: codeRuns,
                    })
                );
            }
            continue;
        }

        // Headings
        if (trimmed.startsWith('# ')) {
            flushProse();
            children.push(
                new Paragraph({
                    text: trimmed.slice(2).replace(/\*\*/g, '').replace(/`/g, '').trim(),
                    heading: HeadingLevel.HEADING_1,
                })
            );
            continue;
        }

        if (trimmed.startsWith('## ')) {
            flushProse();
            children.push(
                new Paragraph({
                    text: trimmed.slice(3).replace(/\*\*/g, '').replace(/`/g, '').trim(),
                    heading: HeadingLevel.HEADING_2,
                })
            );
            continue;
        }

        if (trimmed.startsWith('### ')) {
            flushProse();
            children.push(
                new Paragraph({
                    text: trimmed.slice(4).replace(/\*\*/g, '').replace(/`/g, '').trim(),
                    heading: HeadingLevel.HEADING_3,
                })
            );
            continue;
        }

        // Markdown tables
        if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())) {
            flushProse();
            const headers = splitMdRow(trimmed);
            i += 2;
            const rows = [headers];
            while (i < lines.length && lines[i].trim().startsWith('|')) {
                rows.push(splitMdRow(lines[i].trim()));
                i++;
            }
            i--;
            children.push(buildStyledTable(rows));
            children.push(new Paragraph({spacing: {before: 0, after: 120}, children: []}));
            continue;
        }

        // Blockquotes
        if (trimmed.startsWith('>')) {
            flushProse();
            const quoteParts = [trimmed.replace(/^>\s?/, '').trim()];
            while (i + 1 < lines.length && lines[i + 1].trim().startsWith('>')) {
                i++;
                const nextQuote = lines[i].trim().replace(/^>\s?/, '').trim();
                if (nextQuote) quoteParts.push(nextQuote);
            }
            children.push(
                new Paragraph({
                    indent: {left: 360},
                    spacing: {before: 60, after: 140, line: 276},
                    children: parseInlineRuns(quoteParts.join(' '), {italics: true, color: '475569'}),
                })
            );
            continue;
        }

        // Bullet lists
        if (/^[-*]\s+/.test(trimmed)) {
            flushProse();
            const itemParts = [trimmed.replace(/^[-*]\s+/, '').trim()];
            while (
                i + 1 < lines.length &&
                /^\s{2,}[^\s-*|>#]/.test(lines[i + 1]) &&
                !/^\s*\d+\.\s+/.test(lines[i + 1])
                ) {
                i++;
                itemParts.push(lines[i].trim());
            }
            children.push(
                new Paragraph({
                    bullet: {level: 0},
                    spacing: {before: 20, after: 90, line: 276},
                    children: parseInlineRuns(itemParts.join(' ')),
                })
            );
            continue;
        }

        // Numbered lists
        const numberedMatch = trimmed.match(/^(\d+\.)\s+(.*)$/);
        if (numberedMatch) {
            flushProse();
            const numberLabel = numberedMatch[1];
            const itemParts = [numberedMatch[2].trim()];
            while (
                i + 1 < lines.length &&
                /^\s{2,}[^\s-*|>#]/.test(lines[i + 1]) &&
                !/^\s*\d+\.\s+/.test(lines[i + 1])
                ) {
                i++;
                itemParts.push(lines[i].trim());
            }
            children.push(
                new Paragraph({
                    indent: {left: 360, hanging: 260},
                    spacing: {before: 20, after: 90, line: 276},
                    children: [
                        new TextRun({text: `${numberLabel} `, bold: true}),
                        ...parseInlineRuns(itemParts.join(' ')),
                    ],
                })
            );
            continue;
        }

        // Normal prose line (keep trailing two-space Markdown line breaks intact)
        const hardBreakAfter = /  $/.test(rawLine);
        proseBuffer.push({text: trimmed, hardBreakAfter});
        if (hardBreakAfter && i + 1 < lines.length && !lines[i + 1].trim()) {
            flushProse();
        }
    }

    flushProse();

    const doc = new Document({
        styles: {
            default: {
                document: {
                    run: {
                        font: 'Calibri',
                        size: 22,
                        color: '1F2937',
                    },
                    paragraph: {
                        spacing: {after: 140, line: 276},
                    },
                },
                heading1: {
                    run: {
                        font: 'Calibri',
                        size: 32,
                        bold: true,
                        color: '1F4E78',
                    },
                    paragraph: {
                        spacing: {before: 80, after: 200},
                    },
                },
                heading2: {
                    run: {
                        font: 'Calibri',
                        size: 26,
                        bold: true,
                        color: '1F4E78',
                    },
                    paragraph: {
                        spacing: {before: 240, after: 120},
                        keepNext: true,
                    },
                },
                heading3: {
                    run: {
                        font: 'Calibri',
                        size: 23,
                        bold: true,
                        color: '2E5C8A',
                    },
                    paragraph: {
                        spacing: {before: 180, after: 80},
                        keepNext: true,
                    },
                },
            },
        },
        sections: [
            {
                properties: {
                    page: {
                        size: landscape
                            ? {width: 16838, height: 11906, orientation: PageOrientation.LANDSCAPE}
                            : {width: 11906, height: 16838},
                        margin: {
                            top: 1080,
                            right: 1080,
                            bottom: 1080,
                            left: 1080,
                        },
                    },
                },
                children,
            },
        ],
    });

    const buffer = await Packer.toBuffer(doc);
    fs.mkdirSync(path.dirname(docxOutPath), {recursive: true});
    fs.writeFileSync(docxOutPath, buffer);
    console.log(`Generated DOCX -> ${path.relative(repoRoot, docxOutPath)}`);
}

async function main() {
    // Phase 1: Master Test Plan (DOCX — edit & export PDF via LibreOffice Writer)
    await generateDocx(
        path.join(repoRoot, 'documentation/test-plan/Test-Plan.md'),
        path.join(repoRoot, 'documentation/test-plan/Test-Plan.docx')
    );

    // Phase 2 & 3: Spreadsheets (XLSX — edit & export PDF via LibreOffice Calc)
    await generateExcel(
        path.join(repoRoot, 'documentation/test-scenarios/Test-Scenarios.md'),
        path.join(repoRoot, 'documentation/test-scenarios/Test-Scenarios.xlsx'),
        'Test Scenarios'
    );
    await generateExcel(
        path.join(repoRoot, 'documentation/test-cases/Test-Cases.md'),
        path.join(repoRoot, 'documentation/test-cases/Test-Cases.xlsx'),
        'Test Cases'
    );
    await generateExcel(
        path.join(repoRoot, 'documentation/rtm/RTM.md'),
        path.join(repoRoot, 'documentation/rtm/RTM.xlsx'),
        'RTM'
    );
    await generateExcel(
        path.join(repoRoot, 'documentation/bug-reports/Bug-Reports.md'),
        path.join(repoRoot, 'documentation/bug-reports/Bug-Reports.xlsx'),
        'Bug Reports'
    );
    await generateExcel(
        path.join(repoRoot, 'documentation/execution-reports/Manual-Test-Execution-Report.md'),
        path.join(repoRoot, 'documentation/execution-reports/Manual-Test-Execution-Report.xlsx'),
        'Execution Report'
    );

    // Phase 4: Postman Reports (DOCX — edit & export PDF via LibreOffice Writer)
    await generateDocx(
        path.join(repoRoot, 'postman/API-Test-Scenarios.md'),
        path.join(repoRoot, 'postman/API-Test-Scenarios.docx'),
        {landscape: true}
    );
    await generateDocx(
        path.join(repoRoot, 'postman/API-Test-Report.md'),
        path.join(repoRoot, 'postman/API-Test-Report.docx')
    );

    // Phase 5: JMeter Performance Report (DOCX — edit & export PDF via LibreOffice Writer)
    await generateDocx(
        path.join(repoRoot, 'jmeter/Performance-Test-Report.md'),
        path.join(repoRoot, 'jmeter/Performance-Test-Report.docx')
    );
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
