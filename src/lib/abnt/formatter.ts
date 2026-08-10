import { Section, ReferenceItem, AbntProject, ValidationIssue } from '@/types/abnt';

/**
 * Recalculates hierarchical ABNT numbering (e.g. 1, 1.1, 1.1.1, 2, 2.1)
 * Pre-textual sections (Capa, Folha de Rosto) or non-numbered sections (Referências, Anexos) do not get numbers.
 */
export function calculateSectionNumbers(sections: Section[]): Section[] {
  let countL1 = 0;
  let countL2 = 0;
  let countL3 = 0;

  return sections.map((sec) => {
    // Non-numbered special types
    if (
      sec.type === 'capa' ||
      sec.type === 'folha_rosto' ||
      sec.type === 'referencias' ||
      sec.type === 'anexo' ||
      sec.type === 'apendice'
    ) {
      return { ...sec, numbering: undefined };
    }

    if (sec.level === 1) {
      countL1++;
      countL2 = 0;
      countL3 = 0;
      return { ...sec, numbering: `${countL1}` };
    } else if (sec.level === 2) {
      if (countL1 === 0) countL1 = 1;
      countL2++;
      countL3 = 0;
      return { ...sec, numbering: `${countL1}.${countL2}` };
    } else if (sec.level === 3) {
      if (countL1 === 0) countL1 = 1;
      if (countL2 === 0) countL2 = 1;
      countL3++;
      return { ...sec, numbering: `${countL1}.${countL2}.${countL3}` };
    }

    return sec;
  });
}

/**
 * Formats a Reference Item into standard ABNT string
 */
export function formatAbntReference(item: ReferenceItem): string {
  if (item.manualReference && item.manualReference.trim() !== '') {
    return item.manualReference;
  }

  const author = item.author ? item.author.trim() : 'AUTOR DESCONHECIDO';
  const title = item.title ? item.title.trim() : '';
  const subtitle = item.subtitle ? `: ${item.subtitle.trim()}` : '';
  const edition = item.edition ? ` ${item.edition}. ed.` : '';
  const city = item.city ? item.city.trim() : 'Local não informado';
  const publisher = item.publisher ? item.publisher.trim() : 's.n.';
  const year = item.year ? item.year.trim() : 's.d.';

  if (item.type === 'livro') {
    return `${author.toUpperCase()}. **${title}**${subtitle}.${edition} ${city}: ${publisher}, ${year}.`;
  }

  if (item.type === 'artigo') {
    const journal = item.journal ? item.journal.trim() : '';
    const vol = item.volume ? `, v. ${item.volume}` : '';
    const num = item.number ? `, n. ${item.number}` : '';
    const pgs = item.pages ? `, p. ${item.pages}` : '';
    return `${author.toUpperCase()}. ${title}${subtitle}. **${journal}**, ${city}${vol}${num}${pgs}, ${year}.`;
  }

  if (item.type === 'site') {
    const urlStr = item.url ? ` Disponível em: <${item.url}>.` : '';
    const accessStr = item.accessDate ? ` Acesso em: ${item.accessDate}.` : '';
    return `${author.toUpperCase()}. **${title}**${subtitle}. ${year}.${urlStr}${accessStr}`;
  }

  if (item.type === 'tese') {
    return `${author.toUpperCase()}. **${title}**${subtitle}. ${year}. ${city}, ${publisher}, ${year}.`;
  }

  return `${author.toUpperCase()}. **${title}**${subtitle}. ${city}: ${publisher}, ${year}.`;
}

/**
 * Validates document against common ABNT standards
 */
export function validateAbntDocument(project: AbntProject): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  // Margins check
  if (
    project.settings.marginTopCm !== 3 ||
    project.settings.marginLeftCm !== 3 ||
    project.settings.marginBottomCm !== 2 ||
    project.settings.marginRightCm !== 2
  ) {
    issues.push({
      id: 'margin-issue',
      severity: 'warning',
      title: 'Margens fora do padrão ABNT',
      description: 'A norma ABNT NBR 14724 exige: Superior (3cm), Esquerda (3cm), Inferior (2cm), Direita (2cm).',
      autoFixable: true,
    });
  } else {
    issues.push({
      id: 'margin-ok',
      severity: 'success',
      title: 'Margens ABNT Corretas',
      description: 'Margens configuradas em 3cm (superior/esquerda) e 2cm (inferior/direita).',
      autoFixable: false,
    });
  }

  // Font check
  if (project.settings.fontFamily !== 'Times New Roman' && project.settings.fontFamily !== 'Arial') {
    issues.push({
      id: 'font-issue',
      severity: 'warning',
      title: 'Fonte não recomendada',
      description: 'A ABNT recomenda a utilização das fontes Times New Roman ou Arial.',
      autoFixable: true,
    });
  } else {
    issues.push({
      id: 'font-ok',
      severity: 'success',
      title: 'Fonte acadêmica adequada',
      description: `Sua escolha (${project.settings.fontFamily}) segue a recomendação oficial.`,
      autoFixable: false,
    });
  }

  // Line spacing check
  if (project.settings.lineSpacing !== '1.5') {
    issues.push({
      id: 'spacing-issue',
      severity: 'warning',
      title: 'Espaçamento entre linhas',
      description: 'O texto padrão do documento deve utilizar espaçamento 1,5 entre linhas.',
      autoFixable: true,
    });
  } else {
    issues.push({
      id: 'spacing-ok',
      severity: 'success',
      title: 'Espaçamento correto (1,5)',
      description: 'Espaçamento entre linhas ajustado conforme o padrão.',
      autoFixable: false,
    });
  }

  // Title check
  if (!project.academic.title || project.academic.title.trim() === '') {
    issues.push({
      id: 'title-empty',
      severity: 'error',
      title: 'Título ausente',
      description: 'O trabalho precisa ter um título preenchido na Etapa 1.',
      autoFixable: false,
    });
  }

  // Students check
  if (project.students.length === 0 || !project.students[0].name.trim()) {
    issues.push({
      id: 'student-empty',
      severity: 'error',
      title: 'Nome de aluno não informado',
      description: 'Informe ao menos um aluno na Etapa 1.',
      autoFixable: false,
    });
  }

  // Sections check
  if (project.sections.length === 0) {
    issues.push({
      id: 'sections-empty',
      severity: 'error',
      title: 'Sem seções no trabalho',
      description: 'Adicione ao menos uma introdução ou seção no sumário.',
      autoFixable: false,
    });
  } else {
    issues.push({
      id: 'sections-ok',
      severity: 'success',
      title: 'Estrutura e Sumário gerados',
      description: `${project.sections.length} seções organizadas com numeração hierárquica automática.`,
      autoFixable: false,
    });
  }

  // References check
  if (project.references.length === 0) {
    issues.push({
      id: 'references-warning',
      severity: 'warning',
      title: 'Nenhuma referência bibliográfica cadastrada',
      description: 'A maioria dos trabalhos acadêmicos requer a inclusão de referências.',
      autoFixable: false,
    });
  } else {
    issues.push({
      id: 'references-ok',
      severity: 'success',
      title: 'Referências bibliográficas',
      description: `${project.references.length} referências formatadas em ordem alfabética segundo a ABNT NBR 6023.`,
      autoFixable: false,
    });
  }

  return issues;
}