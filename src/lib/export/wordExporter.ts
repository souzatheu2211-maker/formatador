import { AbntProject } from '@/types/abnt';
import { formatAbntReference } from '@/lib/abnt/formatter';
import { showSuccess } from '@/utils/toast';

export function exportDocumentToWord(project: AbntProject): void {
  const formattedYear = project.academic.year || new Date().getFullYear().toString();
  const sortedReferences = [...project.references].sort((a, b) =>
    (a.author || '').localeCompare(b.author || '')
  );

  const studentsHtml = project.students
    .map((s) => `<p style="text-align: center; font-weight: bold; text-transform: uppercase; margin: 2px 0;">${s.name}</p>`)
    .join('');

  const sectionsHtml = project.sections
    .map((sec) => {
      return `
        <div style="page-break-before: ${sec.level === 1 ? 'always' : 'auto'}; margin-top: 24pt;">
          <h${sec.level + 1} style="font-family: 'Times New Roman', serif; font-size: 12pt; text-transform: uppercase; font-weight: bold; margin-bottom: 12pt;">
            ${sec.numbering ? `${sec.numbering} ` : ''}${sec.title}
          </h${sec.level + 1}>
          <div style="font-family: 'Times New Roman', serif; font-size: 12pt; text-align: justify; line-height: 1.5; text-indent: 1.25cm;">
            ${sec.content}
          </div>
        </div>
      `;
    })
    .join('');

  const referencesHtml = sortedReferences.length > 0
    ? `
      <div style="page-break-before: always; margin-top: 24pt;">
        <h2 style="text-align: center; font-family: 'Times New Roman', serif; font-size: 12pt; text-transform: uppercase; font-weight: bold; margin-bottom: 24pt;">REFERÊNCIAS</h2>
        ${sortedReferences
          .map(
            (ref) =>
              `<p style="font-family: 'Times New Roman', serif; font-size: 12pt; text-align: justify; line-height: 1.0; margin-bottom: 12pt;">${formatAbntReference(ref).replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')}</p>`
          )
          .join('')}
      </div>
    `
    : '';

  const htmlString = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset='utf-8'>
      <title>${project.academic.title || 'Trabalho Acadêmico'}</title>
      <style>
        @page {
          size: A4 portrait;
          margin: 3cm 2cm 2cm 3cm;
        }
        body {
          font-family: 'Times New Roman', serif;
          font-size: 12pt;
          color: #000000;
          line-height: 1.5;
        }
        p { margin: 0; padding: 0; }
      </style>
    </head>
    <body>
      <!-- CAPA -->
      <div style="height: 100%; display: flex; flex-direction: column; justify-content: space-between; text-align: center; font-family: 'Times New Roman', serif;">
        <p style="font-weight: bold; text-transform: uppercase; font-size: 12pt; margin-bottom: 40pt;">${project.institution.name}<br/>${project.institution.course}</p>
        <div style="margin-bottom: 100pt;">${studentsHtml}</div>
        <p style="font-weight: bold; text-transform: uppercase; font-size: 14pt; margin-bottom: 120pt;">${project.academic.title}<br/><span style="font-weight: normal; font-size: 12pt;">${project.academic.subtitle || ''}</span></p>
        <p style="font-weight: bold; text-transform: uppercase; font-size: 12pt; margin-top: auto;">${project.institution.city} - ${project.institution.state}<br/>${formattedYear}</p>
      </div>

      <!-- FOLHA DE ROSTO -->
      <div style="page-break-before: always; text-align: center; font-family: 'Times New Roman', serif;">
        <div style="margin-bottom: 80pt;">${studentsHtml}</div>
        <p style="font-weight: bold; text-transform: uppercase; font-size: 12pt; margin-bottom: 80pt;">${project.academic.title}</p>
        <div style="margin-left: 8cm; text-align: justify; font-size: 10pt; line-height: 1.2; margin-bottom: 100pt;">
          ${project.settings.natureText}
          <br/><br/><b>Orientador(a):</b> ${project.academic.advisor}
        </div>
        <p style="font-weight: bold; text-transform: uppercase; font-size: 12pt; margin-top: auto;">${project.institution.city} - ${project.institution.state}<br/>${formattedYear}</p>
      </div>

      <!-- SEÇÕES DO CORPO -->
      ${sectionsHtml}

      <!-- REFERÊNCIAS -->
      ${referencesHtml}
    </body>
    </html>
  `;

  const blob = new Blob(['\ufeff' + htmlString], {
    type: 'application/msword;charset=utf-8',
  });

  const filename = `${(project.academic.title || 'Trabalho_ABNT').replace(/[^a-zA-Z0-9]/g, '_')}.doc`;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showSuccess('Arquivo Word (.doc/.docx) baixado com sucesso!');
}