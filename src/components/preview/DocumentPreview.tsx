import React, { useState } from 'react';
import { ZoomIn, ZoomOut, ArrowLeft, FileDown, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AbntProject, Section } from '@/types/abnt';
import { formatAbntReference } from '@/lib/abnt/formatter';
import { exportDocumentToPdf } from '@/lib/export/pdfExporter';

interface DocumentPreviewProps {
  project: AbntProject;
  onBack: () => void;
}

/**
 * Calcula a página inicial real de cada seção e das referências.
 * Página 1: Capa
 * Página 2: Folha de Rosto
 * Página 3: Sumário
 * Página 4+: Seções Textuais (Introdução em diante)
 * Conforme a ABNT NBR 14724, seções primárias (Nível 1) iniciam em nova página.
 */
function calculateDocumentPages(sections: Section[], hasReferences: boolean) {
  let currentPage = 4; // Começa na página 4 (1 = Capa, 2 = Folha de Rosto, 3 = Sumário)
  
  const sectionPages: Record<string, number> = {};

  sections.forEach((sec, idx) => {
    // Seções de Nível 1 (exceto a primeiríssima se já estiver no topo da p.4) abrem nova folha
    if (sec.level === 1 && idx > 0) {
      currentPage++;
    }

    sectionPages[sec.id] = currentPage;

    // Estima estouro de página caso o texto seja longo (~1400 caracteres por folha A4 com espaçamento 1.5)
    const rawContent = sec.content ? sec.content.replace(/<[^>]+>/g, '') : '';
    const extraPages = Math.floor(rawContent.length / 1400);
    currentPage += extraPages;
  });

  let referencesPage = 0;
  if (hasReferences) {
    currentPage++;
    referencesPage = currentPage;
  }

  return { sectionPages, referencesPage, totalPages: currentPage };
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({
  project,
  onBack,
}) => {
  const [zoom, setZoom] = useState<number>(0.9);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const handleOpenPdfPage = async () => {
    setIsGeneratingPdf(true);
    const title = project.academic.title || project.title || 'Trabalho_ABNT';
    await exportDocumentToPdf('document-a4-container', title);
    setIsGeneratingPdf(false);
  };

  const formattedYear = project.academic.year || new Date().getFullYear().toString();
  const sortedReferences = [...project.references].sort((a, b) =>
    (a.author || '').localeCompare(b.author || '')
  );

  // Mapeamento dinâmico de páginas
  const { sectionPages, referencesPage } = calculateDocumentPages(
    project.sections,
    project.references.length > 0
  );

  // Agrupa seções por Seção Primária (Nível 1) para gerar folhas A4 separadas
  const level1Groups: Array<{ primary: Section; children: Section[]; pageNum: number }> = [];
  let currentGroup: { primary: Section; children: Section[]; pageNum: number } | null = null;

  project.sections.forEach((sec) => {
    if (sec.level === 1) {
      currentGroup = {
        primary: sec,
        children: [sec],
        pageNum: sectionPages[sec.id] || 4,
      };
      level1Groups.push(currentGroup);
    } else if (currentGroup) {
      currentGroup.children.push(sec);
    } else {
      // Caso a primeira seção não seja Nível 1
      currentGroup = {
        primary: sec,
        children: [sec],
        pageNum: sectionPages[sec.id] || 4,
      };
      level1Groups.push(currentGroup);
    }
  });

  return (
    <div className="max-w-7xl mx-auto space-y-4 pb-16">
      {/* Top action bar */}
      <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 shadow-xl flex flex-wrap items-center justify-between gap-2 sticky top-14 z-30 no-print text-white">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onBack}
            className="text-xs h-8 px-2.5 rounded-xl bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Voltar
          </Button>
          <span className="text-xs text-slate-200 hidden sm:inline-block">
            Folha A4 | Margens {project.settings.marginTopCm}cm / {project.settings.marginLeftCm}cm
          </span>
        </div>

        {/* Zoom Controls & PDF Button */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 bg-black/40 p-1 rounded-xl border border-white/10">
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-slate-200 hover:text-white"
              onClick={() => setZoom(Math.max(0.4, zoom - 0.1))}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </Button>
            <span className="text-[11px] font-mono w-9 text-center text-white font-bold">
              {Math.round(zoom * 100)}%
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-slate-200 hover:text-white"
              onClick={() => setZoom(Math.min(1.2, zoom + 0.1))}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </Button>
          </div>

          {/* PDF Button */}
          <Button
            onClick={handleOpenPdfPage}
            disabled={isGeneratingPdf}
            size="sm"
            className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg font-bold text-xs h-8 px-4 rounded-xl transition-all"
            title="Gerar PDF em Nova Aba"
          >
            {isGeneratingPdf ? (
              <>
                <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                Gerando PDF...
              </>
            ) : (
              <>
                <FileDown className="w-4 h-4 mr-1.5" />
                Abrir PDF
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Realistic Full-Sheet Document Canvas View */}
      <div className="flex justify-center overflow-x-auto py-4 bg-black/40 rounded-2xl print:bg-white print:p-0 border border-white/10">
        <div
          id="document-a4-container"
          className="space-y-6 flex flex-col items-center transition-all duration-200 print:space-y-0"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
        >
          {/* ================= PÁGINA 1: CAPA ================= */}
          <div
            className="a4-sheet bg-white text-slate-900 shadow-2xl flex flex-col justify-between box-border"
            style={{
              width: '210mm',
              height: '297mm',
              paddingTop: `${project.settings.marginTopCm}cm`,
              paddingBottom: `${project.settings.marginBottomCm}cm`,
              paddingLeft: `${project.settings.marginLeftCm}cm`,
              paddingRight: `${project.settings.marginRightCm}cm`,
              fontFamily: project.settings.fontFamily,
              fontSize: '12pt',
              boxSizing: 'border-box',
            }}
          >
            {/* Header / Logo BEM MAIOR / Instituição */}
            <div className="text-center space-y-2 uppercase font-bold text-[12pt] leading-tight">
              {project.institution.logoUrl && (
                <img
                  src={project.institution.logoUrl}
                  alt="Logo Instituição"
                  className="max-h-40 max-w-[320px] sm:max-h-48 sm:max-w-[360px] mx-auto object-contain mb-4"
                />
              )}
              <p className="tracking-wide text-[13pt]">{project.institution.name}</p>
              {project.institution.course && <p className="text-[12pt]">{project.institution.course}</p>}
            </div>

            {/* Alunos */}
            <div className="text-center font-bold text-[12pt] space-y-1.5 uppercase my-auto py-4">
              {project.students.map((st) => (
                <p key={st.id}>{st.name || 'NOME DO ESTUDANTE'}</p>
              ))}
            </div>

            {/* Título & Subtítulo */}
            <div className="text-center my-auto py-4">
              <h1 className="font-bold text-[13pt] uppercase tracking-wide leading-relaxed">
                {project.academic.title || 'TÍTULO DO TRABALHO'}
              </h1>
              {project.academic.subtitle && (
                <p className="font-normal text-[12pt] mt-2 leading-normal">
                  {project.academic.subtitle}
                </p>
              )}
            </div>

            {/* Rodapé: Cidade & Ano */}
            <div className="text-center uppercase text-[12pt] font-bold space-y-1">
              <p>{project.institution.city || 'CIDADE'}{project.institution.state ? ` - ${project.institution.state}` : ''}</p>
              <p>{formattedYear}</p>
            </div>
          </div>

          {/* ================= PÁGINA 2: FOLHA DE ROSTO ================= */}
          <div
            className="a4-sheet bg-white text-slate-900 shadow-2xl flex flex-col justify-between relative box-border"
            style={{
              width: '210mm',
              height: '297mm',
              paddingTop: `${project.settings.marginTopCm}cm`,
              paddingBottom: `${project.settings.marginBottomCm}cm`,
              paddingLeft: `${project.settings.marginLeftCm}cm`,
              paddingRight: `${project.settings.marginRightCm}cm`,
              fontFamily: project.settings.fontFamily,
              fontSize: '12pt',
              boxSizing: 'border-box',
            }}
          >
            <div className="text-center font-bold text-[12pt] uppercase space-y-1">
              {project.students.map((st) => (
                <p key={st.id}>{st.name}</p>
              ))}
            </div>

            <div className="text-center my-6">
              <h2 className="font-bold text-[12pt] uppercase leading-normal">
                {project.academic.title}
              </h2>
              {project.academic.subtitle && (
                <p className="font-normal text-[12pt] mt-1 leading-normal">{project.academic.subtitle}</p>
              )}
            </div>

            <div className="flex justify-end my-auto">
              <div
                className="w-1/2 text-justify space-y-2"
                style={{ fontSize: '10pt', lineHeight: '1.2' }}
              >
                <p>{project.settings.natureText}</p>
                <p className="font-semibold pt-2">
                  Orientador(a): {project.academic.advisor}
                </p>
              </div>
            </div>

            <div className="text-center uppercase text-[12pt] font-bold space-y-1">
              <p>{project.institution.city}{project.institution.state ? ` - ${project.institution.state}` : ''}</p>
              <p>{formattedYear}</p>
            </div>
          </div>

          {/* ================= PÁGINA 3: SUMÁRIO AUTOMÁTICO CORRIGIDO ================= */}
          <div
            className="a4-sheet bg-white text-slate-900 shadow-2xl flex flex-col justify-between relative box-border"
            style={{
              width: '210mm',
              height: '297mm',
              paddingTop: `${project.settings.marginTopCm}cm`,
              paddingBottom: `${project.settings.marginBottomCm}cm`,
              paddingLeft: `${project.settings.marginLeftCm}cm`,
              paddingRight: `${project.settings.marginRightCm}cm`,
              fontFamily: project.settings.fontFamily,
              fontSize: '12pt',
              boxSizing: 'border-box',
            }}
          >
            <div>
              <h2 className="text-center font-bold text-[12pt] mb-8 uppercase tracking-wide">SUMÁRIO</h2>
              
              <div className="space-y-3.5 text-[12pt]">
                {project.sections.map((sec) => {
                  const itemPage = sectionPages[sec.id] || 4;

                  return (
                    <div key={sec.id} className="flex items-baseline justify-between w-full font-serif">
                      {/* Título da seção */}
                      <span
                        className={`shrink-0 max-w-[70%] leading-snug ${
                          sec.level === 1
                            ? 'font-bold uppercase'
                            : sec.level === 2
                            ? 'pl-4 font-semibold'
                            : 'pl-8 font-normal'
                        }`}
                      >
                        {sec.numbering ? `${sec.numbering} ` : ''}
                        {sec.title}
                      </span>
                      
                      {/* Pontilhado em Courier sem sobreposição */}
                      <span
                        className="flex-1 mx-2 border-b-2 border-dotted border-slate-700 self-baseline"
                        style={{ fontFamily: "'Courier New', Courier, monospace" }}
                      />

                      {/* Numeração da página em Courier */}
                      <span
                        className="shrink-0 text-[11pt] font-bold pl-1 text-slate-900"
                        style={{ fontFamily: "'Courier New', Courier, monospace" }}
                      >
                        {itemPage}
                      </span>
                    </div>
                  );
                })}

                {/* Item Referências no Sumário */}
                {project.references.length > 0 && (
                  <div className="flex items-baseline justify-between w-full font-serif pt-2">
                    <span className="shrink-0 font-bold uppercase text-[12pt]">
                      REFERÊNCIAS
                    </span>
                    
                    <span
                      className="flex-1 mx-2 border-b-2 border-dotted border-slate-700 self-baseline"
                      style={{ fontFamily: "'Courier New', Courier, monospace" }}
                    />

                    <span
                      className="shrink-0 text-[11pt] font-bold pl-1 text-slate-900"
                      style={{ fontFamily: "'Courier New', Courier, monospace" }}
                    >
                      {referencesPage}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ================= PÁGINAS TEXTUAIS (NÍVEL 1) ================= */}
          {level1Groups.map((group, groupIdx) => (
            <div
              key={group.primary.id || groupIdx}
              className="a4-sheet bg-white text-slate-900 shadow-2xl flex flex-col justify-between relative box-border"
              style={{
                width: '210mm',
                minHeight: '297mm',
                paddingTop: `${project.settings.marginTopCm}cm`,
                paddingBottom: `${project.settings.marginBottomCm}cm`,
                paddingLeft: `${project.settings.marginLeftCm}cm`,
                paddingRight: `${project.settings.marginRightCm}cm`,
                fontFamily: project.settings.fontFamily,
                fontSize: '12pt',
                lineHeight: project.settings.lineSpacing,
                boxSizing: 'border-box',
              }}
            >
              {/* Numeração de página no canto superior direito a partir da Introdução (Pág 4) */}
              <div
                className="absolute top-6 right-8 text-[11pt] font-bold text-slate-800"
                style={{ fontFamily: "'Courier New', Courier, monospace" }}
              >
                {group.pageNum}
              </div>

              <div className="space-y-6">
                {group.children.map((sec) => (
                  <div key={sec.id} className="space-y-3">
                    <h2
                      className={`font-bold uppercase tracking-wide text-[12pt] ${
                        sec.level === 1 ? 'font-bold mt-4' : 'mt-2'
                      }`}
                    >
                      {sec.numbering ? `${sec.numbering} ` : ''}
                      {sec.title}
                    </h2>

                    <div
                      className="abnt-body text-justify space-y-3 text-[12pt] leading-relaxed [&_.abnt-long-quote]:text-[10pt] [&_.abnt-long-quote]:leading-tight [&_.abnt-long-quote]:ml-[4cm]"
                      style={{ textIndent: `${project.settings.firstLineIndentCm}cm` }}
                      dangerouslySetInnerHTML={{ __html: sec.content }}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* ================= PÁGINA: REFERÊNCIAS ================= */}
          {project.references.length > 0 && (
            <div
              className="a4-sheet bg-white text-slate-900 shadow-2xl flex flex-col justify-between relative box-border"
              style={{
                width: '210mm',
                height: '297mm',
                paddingTop: `${project.settings.marginTopCm}cm`,
                paddingBottom: `${project.settings.marginBottomCm}cm`,
                paddingLeft: `${project.settings.marginLeftCm}cm`,
                paddingRight: `${project.settings.marginRightCm}cm`,
                fontFamily: project.settings.fontFamily,
                fontSize: '12pt',
                boxSizing: 'border-box',
              }}
            >
              {/* Numeração da página das referências em Courier */}
              <div
                className="absolute top-6 right-8 text-[11pt] font-bold text-slate-800"
                style={{ fontFamily: "'Courier New', Courier, monospace" }}
              >
                {referencesPage}
              </div>

              <div>
                <h2 className="text-center font-bold text-[12pt] uppercase mb-8 tracking-wide">
                  REFERÊNCIAS
                </h2>

                <div className="space-y-4 text-justify text-[12pt] leading-normal">
                  {sortedReferences.map((ref) => (
                    <p
                      key={ref.id}
                      className="leading-snug"
                      dangerouslySetInnerHTML={{
                        __html: formatAbntReference(ref).replace(/\*\*(.*?)\*\*/g, '<b>$1</b>'),
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};