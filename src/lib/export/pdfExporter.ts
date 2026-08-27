import { jsPDF } from 'jspdf';
import { AbntProject } from '@/types/abnt';
import { formatAbntReference } from '@/lib/abnt/formatter';
import { showSuccess, showError } from '@/utils/toast';

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = url;
  });
}

function cleanHtmlTags(html: string): string {
  if (!html) return '';
  let cleaned = html;

  cleaned = cleaned.replace(/<div[^>]*class=["'][^"']*abnt-long-quote[^"']*["'][^>]*>([\s\S]*?)<\/div>/gi, (_, inner) => {
    const cleanQuote = inner.replace(/<[^>]+>/g, '').trim();
    return `\n\n[CITAÇÃO_LONGA: ${cleanQuote}]\n\n`;
  });

  cleaned = cleaned.replace(/\[CITAÇÃO\s+LONGA:\s*([\s\S]*?)\]/gi, (_, inner) => {
    return `\n\n[CITAÇÃO_LONGA: ${inner.trim()}]\n\n`;
  });

  return cleaned
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>\s*<p>/gi, '\n\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<p>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&/g, '&')
    .replace(/</g, '<')
    .replace(/>/g, '>')
    .trim();
}

/**
 * Renderiza uma linha de texto com justificação exata em PDF.
 * Distribui o espaçamento uniforme entre as palavras preenchendo toda a largura especificada,
 * preservando o alinhamento à esquerda na última linha do parágrafo (padrão tipográfico ABNT).
 */
function renderJustifiedTextLine(
  doc: jsPDF,
  lineText: string,
  x: number,
  y: number,
  targetWidth: number,
  isLastLine: boolean
) {
  const trimmed = lineText.trim();
  if (!trimmed) return;

  if (isLastLine) {
    doc.text(trimmed, x, y);
    return;
  }

  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length <= 1) {
    doc.text(trimmed, x, y);
    return;
  }

  const wordsWidth = words.reduce((acc, word) => acc + doc.getTextWidth(word), 0);
  const remainingSpace = targetWidth - wordsWidth;

  if (remainingSpace <= 0 || remainingSpace > targetWidth * 0.75) {
    doc.text(trimmed, x, y);
    return;
  }

  const spaceBetween = remainingSpace / (words.length - 1);
  let currentX = x;

  words.forEach((word) => {
    doc.text(word, currentX, y);
    currentX += doc.getTextWidth(word) + spaceBetween;
  });
}

export async function exportDocumentToPdf(containerId: string, filename: string, project?: AbntProject): Promise<void> {
  if (!project) {
    showError('Dados do projeto não fornecidos para geração do PDF.');
    return;
  }

  try {
    const doc = new jsPDF({
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
    });

    const fontName = project.settings.fontFamily === 'Arial' ? 'helvetica' : 'times';
    const topMargin = (project.settings.marginTopCm || 3) * 10; // 30mm
    const bottomMargin = (project.settings.marginBottomCm || 2) * 10; // 20mm
    const leftMargin = (project.settings.marginLeftCm || 3) * 10; // 30mm
    const rightMargin = (project.settings.marginRightCm || 2) * 10; // 20mm

    const pageWidth = 210;
    const pageHeight = 297;
    const printableWidth = pageWidth - leftMargin - rightMargin; // 160mm
    const rightBoundary = pageWidth - rightMargin; // 190mm
    const maxY = pageHeight - bottomMargin; // 277mm

    const lineSpacingFactor = project.settings.lineSpacing === '1.0' ? 1.2 : project.settings.lineSpacing === '2.0' ? 2.0 : 1.5;
    const standardLineHeight = 12 * 0.3527 * lineSpacingFactor;
    const firstLineIndentMm = (project.settings.firstLineIndentCm || 1.25) * 10; // 12.5mm

    const sortedStudents = [...project.students].sort((a, b) => {
      if (!a.name.trim()) return 1;
      if (!b.name.trim()) return -1;
      return a.name.trim().localeCompare(b.name.trim(), 'pt-BR', { sensitivity: 'base' });
    });

    // --- PRIMEIRO PASSO: CÁLCULO EXATO DAS PÁGINAS DE CADA TÓPICO DO SUMÁRIO ---
    const sectionPageMap = new Map<string, number>();
    let simulatedPage = 4; // Páginas 1, 2 e 3 reservadas para Capa, Folha de Rosto e Sumário
    let currentY = topMargin;

    const bodySections = project.sections.filter((s) => s.type !== 'conclusao' && s.type !== 'referencias');
    const conclusionSections = project.sections.filter((s) => s.type === 'conclusao');

    // Simula as seções do corpo
    bodySections.forEach((sec) => {
      sectionPageMap.set(sec.id, simulatedPage);

      const titleText = `${sec.numbering ? sec.numbering + ' ' : ''}${sec.title}`.toUpperCase();
      doc.setFont(fontName, 'bold');
      doc.setFontSize(12);
      const titleLines = doc.splitTextToSize(titleText, printableWidth);
      const titleHeight = titleLines.length * standardLineHeight + 4;

      if (currentY + titleHeight > maxY) {
        simulatedPage++;
        currentY = topMargin;
        sectionPageMap.set(sec.id, simulatedPage);
      }
      currentY += titleHeight;

      const plainContent = cleanHtmlTags(sec.content || '');
      const paragraphs = plainContent.split(/\n{2,}/);

      paragraphs.forEach((pText) => {
        if (!pText.trim()) return;

        if (pText.startsWith('[CITAÇÃO_LONGA:')) {
          let quoteStr = pText.replace(/^\[CITAÇÃO_LONGA:\s*/i, '').replace(/\]$/, '').trim();
          doc.setFont(fontName, 'normal');
          doc.setFontSize(10);
          const quoteWidth = printableWidth - 40;
          const quoteLines = doc.splitTextToSize(quoteStr, quoteWidth);
          const quoteLineHeight = 10 * 0.3527 * 1.15;

          quoteLines.forEach(() => {
            if (currentY + quoteLineHeight > maxY) {
              simulatedPage++;
              currentY = topMargin;
            }
            currentY += quoteLineHeight;
          });
          currentY += 4;
        } else {
          doc.setFont(fontName, 'normal');
          doc.setFontSize(12);

          const firstLineWidth = printableWidth - firstLineIndentMm;
          const firstLineCandidates = doc.splitTextToSize(pText.trim(), firstLineWidth);
          const firstLineText = firstLineCandidates[0] || '';
          const remainingText = pText.trim().slice(firstLineText.length).trim();
          const restLines = remainingText ? doc.splitTextToSize(remainingText, printableWidth) : [];
          const allLines = [firstLineText, ...restLines];

          allLines.forEach(() => {
            if (currentY + standardLineHeight > maxY) {
              simulatedPage++;
              currentY = topMargin;
            }
            currentY += standardLineHeight;
          });
          currentY += 3;
        }
      });
    });

    // Simula as seções de conclusão
    conclusionSections.forEach((sec) => {
      simulatedPage++;
      currentY = topMargin;
      sectionPageMap.set(sec.id, simulatedPage);

      const plainContent = cleanHtmlTags(sec.content || '');
      const paragraphs = plainContent.split(/\n{2,}/);

      paragraphs.forEach((pText) => {
        if (!pText.trim()) return;

        if (pText.startsWith('[CITAÇÃO_LONGA:')) {
          let quoteStr = pText.replace(/^\[CITAÇÃO_LONGA:\s*/i, '').replace(/\]$/, '').trim();
          doc.setFont(fontName, 'normal');
          doc.setFontSize(10);
          const quoteWidth = printableWidth - 40;
          const quoteLines = doc.splitTextToSize(quoteStr, quoteWidth);
          const quoteLineHeight = 10 * 0.3527 * 1.15;

          quoteLines.forEach(() => {
            if (currentY + quoteLineHeight > maxY) {
              simulatedPage++;
              currentY = topMargin;
            }
            currentY += quoteLineHeight;
          });
          currentY += 4;
        } else {
          doc.setFont(fontName, 'normal');
          doc.setFontSize(12);

          const firstLineWidth = printableWidth - firstLineIndentMm;
          const firstLineCandidates = doc.splitTextToSize(pText.trim(), firstLineWidth);
          const firstLineText = firstLineCandidates[0] || '';
          const remainingText = pText.trim().slice(firstLineText.length).trim();
          const restLines = remainingText ? doc.splitTextToSize(remainingText, printableWidth) : [];
          const allLines = [firstLineText, ...restLines];

          allLines.forEach(() => {
            if (currentY + standardLineHeight > maxY) {
              simulatedPage++;
              currentY = topMargin;
            }
            currentY += standardLineHeight;
          });
          currentY += 3;
        }
      });
    });

    // Simula referências
    let refPageNum = 0;
    if (project.references.length > 0) {
      simulatedPage++;
      refPageNum = simulatedPage;
    }

    // Calcula numeração das Referências
    const level1Count = project.sections.filter((s) => s.level === 1).length;
    const refNumStr = `${level1Count + 1} `;

    // --- SEGUNDO PASSO: CONSTRUÇÃO REAL DO PDF VETORIAL ---

    // === PÁGINA 1: CAPA ===
    doc.setFont(fontName, 'bold');
    doc.setFontSize(12);

    let logoHeightOffset = 0;
    if (project.institution.logoUrl) {
      try {
        const img = await loadImage(project.institution.logoUrl);
        const maxLogoW = 75;
        const maxLogoH = 40;
        let logoW = img.width * 0.264583;
        let logoH = img.height * 0.264583;

        if (logoW > maxLogoW) {
          logoH = (maxLogoW / logoW) * logoH;
          logoW = maxLogoW;
        }
        if (logoH > maxLogoH) {
          logoH = (maxLogoH / logoH) * logoW;
          logoH = maxLogoH;
        }

        const logoX = (pageWidth - logoW) / 2;
        doc.addImage(img, 'PNG', logoX, topMargin, logoW, logoH);
        logoHeightOffset = logoH + 6;
      } catch (e) {
        console.warn('Não foi possível carregar a logo para o PDF:', e);
      }
    }

    let y = topMargin + logoHeightOffset;

    doc.text(project.institution.name.toUpperCase(), pageWidth / 2, y, { align: 'center' });
    y += 6;
    if (project.institution.course) {
      doc.text(project.institution.course.toUpperCase(), pageWidth / 2, y, { align: 'center' });
    }

    y = 110;
    sortedStudents.forEach((st) => {
      if (st.name) {
        doc.text(st.name.toUpperCase(), pageWidth / 2, y, { align: 'center' });
        y += 6;
      }
    });

    y = 170;
    doc.setFontSize(13);
    const titleText = (project.academic.title || 'TÍTULO DO TRABALHO').toUpperCase();
    const splitTitle = doc.splitTextToSize(titleText, printableWidth);
    doc.text(splitTitle, pageWidth / 2, y, { align: 'center' });
    y += splitTitle.length * 7;

    if (project.academic.subtitle) {
      doc.setFont(fontName, 'normal');
      doc.setFontSize(12);
      const splitSubtitle = doc.splitTextToSize(project.academic.subtitle, printableWidth);
      doc.text(splitSubtitle, pageWidth / 2, y, { align: 'center' });
    }

    doc.setFont(fontName, 'bold');
    doc.setFontSize(12);
    const cityState = `${project.institution.city || 'CIDADE'}${project.institution.state ? ' - ' + project.institution.state : ''}`.toUpperCase();
    doc.text(cityState, pageWidth / 2, pageHeight - bottomMargin - 8, { align: 'center' });
    doc.text(project.academic.year || String(new Date().getFullYear()), pageWidth / 2, pageHeight - bottomMargin, { align: 'center' });

    // === PÁGINA 2: FOLHA DE ROSTO ===
    doc.addPage();
    y = topMargin;

    doc.setFont(fontName, 'bold');
    doc.setFontSize(12);
    sortedStudents.forEach((st) => {
      if (st.name) {
        doc.text(st.name.toUpperCase(), pageWidth / 2, y, { align: 'center' });
        y += 6;
      }
    });

    y = 100;
    doc.setFontSize(12);
    const titleSplit2 = doc.splitTextToSize(titleText, printableWidth);
    doc.text(titleSplit2, pageWidth / 2, y, { align: 'center' });
    y += titleSplit2.length * 6;

    if (project.academic.subtitle) {
      doc.setFont(fontName, 'normal');
      const subSplit2 = doc.splitTextToSize(project.academic.subtitle, printableWidth);
      doc.text(subSplit2, pageWidth / 2, y, { align: 'center' });
    }

    y = 160;
    doc.setFont(fontName, 'normal');
    doc.setFontSize(10);
    const natureX = leftMargin + printableWidth / 2;
    const natureWidth = printableWidth / 2;

    const natureLines = doc.splitTextToSize(project.settings.natureText || '', natureWidth);
    doc.text(natureLines, natureX, y, { align: 'justify', maxWidth: natureWidth });
    y += natureLines.length * 4.5 + 4;

    if (project.academic.advisor) {
      doc.setFont(fontName, 'bold');
      const advisorText = `Orientador(a): ${project.academic.advisor}`;
      const advisorLines = doc.splitTextToSize(advisorText, natureWidth);
      doc.text(advisorLines, natureX, y);
    }

    doc.setFont(fontName, 'bold');
    doc.setFontSize(12);
    doc.text(cityState, pageWidth / 2, pageHeight - bottomMargin - 8, { align: 'center' });
    doc.text(project.academic.year || String(new Date().getFullYear()), pageWidth / 2, pageHeight - bottomMargin, { align: 'center' });

    // === PÁGINA 3: SUMÁRIO ===
    doc.addPage();
    y = topMargin;

    doc.setFont(fontName, 'bold');
    doc.setFontSize(12);
    doc.text('SUMÁRIO', pageWidth / 2, y, { align: 'center' });
    y += 14;

    project.sections.forEach((sec) => {
      const pageNum = sectionPageMap.get(sec.id) || 4;
      const secNumStr = sec.numbering ? `${sec.numbering} ` : '';
      const secTitleStr = sec.level === 1 ? sec.title.toUpperCase() : sec.title;
      const fullLabel = `${secNumStr}${secTitleStr}`;

      const indent = sec.level === 1 ? 0 : sec.level === 2 ? 6 : 12;
      const itemLeftX = leftMargin + indent;

      doc.setFont(fontName, sec.level === 1 ? 'bold' : 'normal');
      doc.setFontSize(12);

      const labelWidth = doc.getTextWidth(fullLabel);
      const pageNumStr = String(pageNum);
      const pageNumWidth = doc.getTextWidth(pageNumStr);

      const pageNumX = rightBoundary;
      const dotsStartX = itemLeftX + labelWidth + 2;
      const dotsEndX = pageNumX - pageNumWidth - 2;

      doc.text(fullLabel, itemLeftX, y);

      if (dotsEndX > dotsStartX) {
        doc.setFont('courier', 'bold');
        doc.setFontSize(10);
        const dotWidth = doc.getTextWidth('.');
        const dotCount = Math.floor((dotsEndX - dotsStartX) / dotWidth);
        if (dotCount > 0) {
          const dotsString = '.'.repeat(dotCount);
          doc.text(dotsString, dotsStartX, y);
        }
      }

      doc.setFont(fontName, 'bold');
      doc.setFontSize(12);
      doc.text(pageNumStr, pageNumX, y, { align: 'right' });

      y += 8;
    });

    if (project.references.length > 0) {
      doc.setFont(fontName, 'bold');
      doc.setFontSize(12);
      const refLabel = `${refNumStr}REFERÊNCIAS`;
      const refLabelWidth = doc.getTextWidth(refLabel);
      const pageNumStr = String(refPageNum);
      const pageNumWidth = doc.getTextWidth(pageNumStr);

      const dotsStartX = leftMargin + refLabelWidth + 2;
      const dotsEndX = rightBoundary - pageNumWidth - 2;

      doc.text(refLabel, leftMargin, y);

      if (dotsEndX > dotsStartX) {
        doc.setFont('courier', 'bold');
        doc.setFontSize(10);
        const dotWidth = doc.getTextWidth('.');
        const dotCount = Math.floor((dotsEndX - dotsStartX) / dotWidth);
        if (dotCount > 0) {
          const dotsString = '.'.repeat(dotCount);
          doc.text(dotsString, dotsStartX, y);
        }
      }

      doc.setFont(fontName, 'bold');
      doc.setFontSize(12);
      doc.text(pageNumStr, rightBoundary, y, { align: 'right' });
    }

    // === PÁGINAS TEXTUAIS (PÁGINA 4 EM DIANTE) ===
    let currentPageNum = 4;

    const printHeaderPageNum = () => {
      const savedFont = doc.getFont();
      const savedFontSize = doc.getFontSize();

      doc.setFont('courier', 'bold');
      doc.setFontSize(10);
      doc.text(String(currentPageNum), rightBoundary, 15, { align: 'right' });

      doc.setFont(savedFont.fontName, savedFont.fontStyle);
      doc.setFontSize(savedFontSize);
    };

    doc.addPage();
    printHeaderPageNum();
    y = topMargin;

    const renderParagraphOrQuote = (pText: string) => {
      if (!pText.trim()) return;

      if (pText.startsWith('[CITAÇÃO_LONGA:')) {
        let quoteStr = pText.replace(/^\[CITAÇÃO_LONGA:\s*/i, '').replace(/\]$/, '').trim();
        if (quoteStr.startsWith('"') && quoteStr.endsWith('"')) {
          quoteStr = quoteStr.slice(1, -1).trim();
        }

        doc.setFont(fontName, 'normal');
        doc.setFontSize(10);

        const quoteX = leftMargin + 40;
        const quoteWidth = printableWidth - 40;
        const quoteLines = doc.splitTextToSize(quoteStr, quoteWidth);
        const quoteLineHeight = 10 * 0.3527 * 1.15;

        quoteLines.forEach((qLine: string, qIdx: number) => {
          if (y + quoteLineHeight > maxY) {
            doc.addPage();
            currentPageNum++;
            printHeaderPageNum();
            doc.setFont(fontName, 'normal');
            doc.setFontSize(10);
            y = topMargin;
          }

          const isLastQuoteLine = qIdx === quoteLines.length - 1;
          renderJustifiedTextLine(doc, qLine, quoteX, y, quoteWidth, isLastQuoteLine);
          y += quoteLineHeight;
        });
        y += 4;
      } else {
        doc.setFont(fontName, 'normal');
        doc.setFontSize(12);

        const firstLineWidth = printableWidth - firstLineIndentMm;
        const firstLineCandidates = doc.splitTextToSize(pText.trim(), firstLineWidth);
        const firstLineText = firstLineCandidates[0] || '';
        const remainingText = pText.trim().slice(firstLineText.length).trim();
        const restLines = remainingText ? doc.splitTextToSize(remainingText, printableWidth) : [];
        const allLines = [firstLineText, ...restLines];

        allLines.forEach((line: string, index: number) => {
          if (y + standardLineHeight > maxY) {
            doc.addPage();
            currentPageNum++;
            printHeaderPageNum();
            doc.setFont(fontName, 'normal');
            doc.setFontSize(12);
            y = topMargin;
          }

          const isFirstLine = index === 0;
          const isLastLine = index === allLines.length - 1;
          const xOffset = isFirstLine ? leftMargin + firstLineIndentMm : leftMargin;
          const lineWidth = isFirstLine ? firstLineWidth : printableWidth;

          renderJustifiedTextLine(doc, line, xOffset, y, lineWidth, isLastLine);

          y += standardLineHeight;
        });
        y += 3;
      }
    };

    bodySections.forEach((sec) => {
      doc.setFont(fontName, 'bold');
      doc.setFontSize(12);

      const secNumStr = sec.numbering ? `${sec.numbering} ` : '';
      const secTitleStr = sec.level === 1 ? sec.title.toUpperCase() : sec.title;
      const fullTitle = `${secNumStr}${secTitleStr}`;

      const titleLines = doc.splitTextToSize(fullTitle, printableWidth);
      const titleHeight = titleLines.length * standardLineHeight + 4;

      if (y + titleHeight > maxY) {
        doc.addPage();
        currentPageNum++;
        printHeaderPageNum();
        doc.setFont(fontName, 'bold');
        doc.setFontSize(12);
        y = topMargin;
      }

      doc.text(titleLines, leftMargin, y);
      y += titleHeight;

      const plainContent = cleanHtmlTags(sec.content || '');
      const paragraphs = plainContent.split(/\n{2,}/);

      paragraphs.forEach((pText) => {
        renderParagraphOrQuote(pText);
      });
    });

    // Conclusão
    conclusionSections.forEach((sec) => {
      doc.addPage();
      currentPageNum++;
      printHeaderPageNum();
      y = topMargin;

      doc.setFont(fontName, 'bold');
      doc.setFontSize(12);

      const secNumStr = sec.numbering ? `${sec.numbering} ` : '';
      const fullTitle = `${secNumStr}${sec.title.toUpperCase()}`;
      doc.text(fullTitle, leftMargin, y);
      y += standardLineHeight + 4;

      const plainContent = cleanHtmlTags(sec.content || '');
      const paragraphs = plainContent.split(/\n{2,}/);

      paragraphs.forEach((pText) => {
        renderParagraphOrQuote(pText);
      });
    });

    // Referências (com o número sequencial no lado esquerdo)
    if (project.references.length > 0) {
      doc.addPage();
      currentPageNum++;
      printHeaderPageNum();
      y = topMargin;

      doc.setFont(fontName, 'bold');
      doc.setFontSize(12);
      doc.text(`${refNumStr}REFERÊNCIAS`, leftMargin, y);
      y += standardLineHeight + 4;

      const sortedReferences = [...project.references].sort((a, b) =>
        (a.author || '').localeCompare(b.author || '')
      );

      sortedReferences.forEach((ref) => {
        const formattedRefStr = formatAbntReference(ref).replace(/\*\*/g, '');
        doc.setFont(fontName, 'normal');
        doc.setFontSize(12);

        const refLines = doc.splitTextToSize(formattedRefStr, printableWidth);
        const refHeight = refLines.length * (12 * 0.3527 * 1.2);

        if (y + refHeight > maxY) {
          doc.addPage();
          currentPageNum++;
          printHeaderPageNum();
          doc.setFont(fontName, 'normal');
          doc.setFontSize(12);
          y = topMargin;
        }

        doc.text(refLines, leftMargin, y, { align: 'left' });
        y += refHeight + 6;
      });
    }

    const safeFilename = (filename || 'Trabalho_ABNT').replace(/[^a-zA-Z0-9_-]/g, '_');
    doc.save(`${safeFilename}.pdf`);

    showSuccess('Arquivo PDF ABNT gerado com sucesso!');
  } catch (error: any) {
    console.error('Erro na geração do PDF:', error);
    showError('Falha ao gerar o arquivo PDF.');
  }
}