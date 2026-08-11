import { AbntProject } from '@/types/abnt';
import { formatAbntReference } from '@/lib/abnt/formatter';
import { showSuccess } from '@/utils/toast';

export function exportDocumentToWord(project: AbntProject): void {
  const formattedYear = project.academic.year || new Date().getFullYear().toString();
  const sortedReferences = [...project.references].sort((a, b) =>
    (a.author || '').localeCompare(b.author || '')
  );

  const studentsHtml = project.students
    .map((s) => `<p style="text-align: center; font-weight: bold; text-transform: uppercase; margin: 4pt 0;">${s.name || 'NOME DO ALUNO'}</p>`)
    .join('');

  const sectionsHtml = project.sections
    .map((sec) => {
      return `
        <div style="page-break-before: ${sec.level === 1 ? 'always' : 'auto'}; margin-top: 18pt;">
          <p style="font-family: 'Times New Roman', serif; font-size: 12pt; text-transform: uppercase; font-weight: bold; margin-bottom: 12pt; margin-top: 12pt;">
            ${sec.numbering ? `${sec.numbering} ` : ''}${sec.title}
          </p>
          <div style="font-family: 'Times New Roman', serif; font-size: 12pt; text-align: justify; line-height: 1.5; text-indent: 1.25cm;">
            ${sec.content || '<p>Conteúdo da seção...</p>'}
          </div>
        </div>
      `;
    })
    .join('');

  const referencesHtml = sortedReferences.length > 0
    ? `
      <div style="page-break-before: always; margin-top: 24pt;">
        <p style="text-align: center; font-family: 'Times New Roman', serif; font-size: 12pt; text-transform: uppercase; font-weight: bold; margin-bottom: 24pt;">REFERÊNCIAS</p>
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
        @page WordSection1 {
          size: 210mm 297mm;
          margin: 3.0cm 2.0cm 2.0cm 3.0cm;
          mso-header-margin: 35.4pt;
          mso-footer-margin: 35.4pt;
          mso-paper-source: 0;
        }
        div.WordSection1 { page: WordSection1; }
        body {
          font-family: 'Times New Roman', serif;
          font-size: 12pt;
          color: #000000;
          line-height: 1.5;
        }
        p { margin: 0 0 6pt 0; padding: 0; text-align: justify; }
        .abnt-long-quote {
          margin-left: 4.0cm;
          font-size: 10pt;
          line-height: 1.0;
          font-style: italic;
          margin-top: 12pt;
          margin-bottom: 12pt;
        }
      </style>
    </head>
    <body>
      <div class="WordSection1">
        <!-- CAPA -->
        <div style="text-align: center; font-family: 'Times New Roman', serif; font-size: 12pt; line-height: 1.3;">
          <p style="text-align: center; font-weight: bold; text-transform: uppercase;">${project.institution.name || 'INSTITUIÇÃO'}</p>
          <p style="text-align: center; font-weight: bold; text-transform: uppercase;">${project.institution.course || 'CURSO'}</p>
          
          <div style="margin-top: 100pt; margin-bottom: 120pt;">
            ${studentsHtml}
          </div>

          <p style="text-align: center; font-weight: bold; text-transform: uppercase; font-size: 14pt; margin-bottom: 140pt;">
            ${project.academic.title || 'TÍTULO DO TRABALHO'}<br/>
            <span style="font-weight: normal; font-size: 12pt;">${project.academic.subtitle || ''}</span>
          </p>

          <p style="text-align: center; font-weight: bold; text-transform: uppercase; margin-top: 80pt;">
            ${project.institution.city || 'CIDADE'} - ${project.institution.state || 'UF'}<br/>
            ${formattedYear}
          </p>
        </div>

        <!-- FOLHA DE ROSTO -->
        <div style="page-break-before: always; font-family: 'Times New Roman', serif; font-size: 12pt; line-height: 1.3;">
          <div style="margin-top: 20pt; margin-bottom: 80pt;">
            ${studentsHtml}
          </div>

          <p style="text-align: center; font-weight: bold; text-transform: uppercase; font-size: 12pt; margin-bottom: 80pt;">
            ${project.academic.title || 'TÍTULO DO TRABALHO'}
          </p>

          <div style="margin-left: 8.0cm; text-align: justify; font-size: 10pt; line-height: 1.2; margin-bottom: 100pt;">
            ${project.settings.natureText || ''}
            <br/><br/><b>Orientador(a):</b> ${project.academic.advisor || 'Prof. Orientador'}
          </div>

          <p style="text-align: center; font-weight: bold; text-transform: uppercase; margin-top: 80pt;">
            ${project.institution.city || 'CIDADE'} - ${project.institution.state || 'UF'}<br/>
            ${formattedYear}
          </p>
        </div>

        <!-- SEÇÕES DO CORPO -->
        ${sectionsHtml}

        <!-- REFERÊNCIAS -->
        ${referencesHtml}
      </div>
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