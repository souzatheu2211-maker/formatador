import { Section, SectionType } from '@/types/abnt';

/**
 * Parses raw unformatted text into structured ABNT sections automatically.
 */
export function parseRawTextToSections(rawText: string): Section[] {
  const lines = rawText.split('\n');
  const sections: Section[] = [];
  let currentSection: Partial<Section> | null = null;
  let currentContentLines: string[] = [];
  let orderCount = 1;

  const pushCurrent = () => {
    if (currentSection && currentSection.title) {
      sections.push({
        id: 'sec-' + Date.now() + '-' + orderCount,
        title: currentSection.title.trim(),
        level: currentSection.level || 1,
        type: currentSection.type || 'secao',
        order: orderCount++,
        content: currentContentLines.length > 0 
          ? currentContentLines.map(line => `<p>${line.trim()}</p>`).join('')
          : '<p>Conteúdo desta seção...</p>',
      });
    }
    currentContentLines = [];
  };

  const isHeadingLine = (line: string): { isHeading: boolean; title: string; level: 1 | 2 | 3; type: SectionType } => {
    const trimmed = line.trim();
    if (!trimmed) return { isHeading: false, title: '', level: 1, type: 'secao' };

    // Matches numbered headings like "1. INTRODUÇÃO", "1.1 Objetivo", "2.1.1 Específico"
    const numberMatch = trimmed.match(/^(\d+)(\.(\d+))?(\.(\d+))?\s*[-–—:]?\s*(.+)$/i);
    if (numberMatch) {
      const level1 = numberMatch[1];
      const level2 = numberMatch[3];
      const level3 = numberMatch[5];
      const headingText = numberMatch[6].trim();

      let level: 1 | 2 | 3 = 1;
      let type: SectionType = 'secao';

      if (level3) level = 3;
      else if (level2) level = 2;

      const lowerText = headingText.toLowerCase();
      if (lowerText.includes('introdução') || lowerText.includes('introducao')) type = 'introducao';
      else if (lowerText.includes('conclusão') || lowerText.includes('conclusao') || lowerText.includes('considerações finais')) type = 'conclusao';

      return { isHeading: true, title: headingText, level, type };
    }

    // Matches keywords without numbers
    const upperText = trimmed.toUpperCase();
    if (upperText === 'INTRODUÇÃO' || upperText === 'INTRODUCAO') {
      return { isHeading: true, title: 'INTRODUÇÃO', level: 1, type: 'introducao' };
    }
    if (upperText === 'CONCLUSÃO' || upperText === 'CONCLUSAO' || upperText === 'CONSIDERAÇÕES FINAIS') {
      return { isHeading: true, title: 'CONSIDERAÇÕES FINAIS', level: 1, type: 'conclusao' };
    }
    if (upperText === 'METODOLOGIA' || upperText === 'DESENVOLVIMENTO' || upperText === 'OBJETIVOS' || upperText === 'REVISÃO DE LITERATURA') {
      return { isHeading: true, title: upperText, level: 1, type: 'secao' };
    }

    return { isHeading: false, title: '', level: 1, type: 'secao' };
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const headingInfo = isHeadingLine(line);
    if (headingInfo.isHeading) {
      pushCurrent();
      currentSection = {
        title: headingInfo.title,
        level: headingInfo.level,
        type: headingInfo.type,
      };
    } else {
      if (!currentSection) {
        // Default first section if no title was provided at start
        currentSection = {
          title: 'INTRODUÇÃO',
          level: 1,
          type: 'introducao',
        };
      }
      currentContentLines.push(line);
    }
  }

  pushCurrent();

  // Fallback if no sections were parsed
  if (sections.length === 0) {
    return [
      {
        id: 'sec-' + Date.now(),
        title: 'INTRODUÇÃO',
        level: 1,
        type: 'introducao',
        order: 1,
        content: `<p>${rawText.trim() || 'Conteúdo do trabalho...'}</p>`,
      },
    ];
  }

  return sections;
}