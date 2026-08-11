import React, { useState } from 'react';
import { ZoomIn, ZoomOut, ArrowLeft, FileDown, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AbntProject } from '@/types/abnt';
import { formatAbntReference } from '@/lib/abnt/formatter';
import { exportDocumentToPdf } from '@/lib/export/pdfExporter';

interface DocumentPreviewProps {
  project: AbntProject;
  onBack: () => void;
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

  const bodySections = project.sections.filter((s) => s.type !== 'conclusao');
  const conclusionSections = project.sections.filter((s) => s.type === 'conclusao');

  return (
    <div className="max-w-7xl mx-auto space-y-4 pb-16">
      {/* Top action bar */}
      <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 shadow-xl flex flex-wrap items-center justify-between gap-2 sticky top-14 z-30 no-print text-white">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={onBack} className="text-xs h-8 px-2.5 rounded-xl bg-white/10 border-white/20 text-white hover:bg-white/20">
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
          {/* ================= PÁGINA: CAPA ================= */}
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
            {/* Header / Logo / Institution */}
            <div className="text-center space-y-1 uppercase font-bold text-[12pt] leading-tight">
              {project.institution.logoUrl && (
                <img
                  src={project.institution.logoUrl}
                  alt="Logo Instituição"
                  className="max-h-24 max-w-[180px] mx-auto object-contain mb-3"
                />
              )}
              <p>{project.institution.name}</p>
              {project.institution.course && <p>{project.institution.course}</p>}
            </div>

            {/* Students */}
            <div className="text-center font-bold text-[12pt] space-y-1 uppercase my-auto py-4">
              {project.students.map((st) => (
                <p key={st.id}>{st.name || 'Nome do Aluno'}</p>
              ))}
            </div>

            {/* Title & Subtitle */}
            <div className="text-center my-auto py-4">
              <h1 className="font-bold text-[12pt] uppercase tracking-wide leading-normal">
                {project.academic.title || 'TÍTULO DO TRABALHO'}
              </h1>
              {project.academic.subtitle && (
                <p className="font-normal text-[12pt] mt-2 leading-normal">
                  {project.academic.subtitle}
                </p>
              )}
            </div>

            {/* Footer: City & Year */}
            <div className="text-center uppercase text-[12pt] font-bold space-y-1">
              <p>{project.institution.city || 'Cidade'}{project.institution.state ? ` - ${project.institution.state}` : ''}</p>
              <p>{formattedYear}</p>
            </div>
          </div>

          {/* ================= FOLHA DE ROSTO ================= */}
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

          {/* ================= SUMÁRIO AUTOMÁTICO ================= */}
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
              
              <div className="space-y-3 text-[12pt]">
                {project.sections.map((sec, i) => (
                  <div key={sec.id} className="flex items-baseline justify-between">
                    <span className={`shrink-0 ${sec.level === 1 ? 'font-bold uppercase' : sec.level === 2 ? 'ml-4 font-semibold' : 'ml-8 font-normal'}`}>
                      {sec.numbering ? `${sec.numbering} ` : ''}
                      {sec.title}
                    </span>
                    
                    <div className="flex-1 mx-2 border-b border-dotted border-slate-400 self-baseline" />

                    <span className="font-mono text-[11pt] shrink-0 font-medium">
                      {i + 3}
                    </span>
                  </div>
                ))}

                {project.references.length > 0 && (
                  <div className="flex items-baseline justify-between font-bold uppercase pt-2">
                    <span className="shrink-0">REFERÊNCIAS</span>
                    <div className="flex-1 mx-2 border-b border-dotted border-slate-400 self-baseline" />
                    <span className="font-mono text-[11pt] shrink-0 font-medium">
                      {project.sections.length + 3}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ================= CONTEÚDO EM FLUXO ================= */}
          <div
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
            <div className="absolute top-6 right-8 text-[10pt] font-mono text-slate-700">
              3
            </div>

            <div className="space-y-6">
              {bodySections.map((sec) => (
                <div key={sec.id} className="space-y-3">
                  <h2 className={`font-bold uppercase tracking-wide text-[12pt] ${sec.level === 1 ? 'font-bold mt-4' : 'mt-2'}`}>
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

          {/* ================= CONSIDERAÇÕES FINAIS ================= */}
          {conclusionSections.map((sec, idx) => (
            <div
              key={sec.id}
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
                lineHeight: project.settings.lineSpacing,
                boxSizing: 'border-box',
              }}
            >
              <div className="absolute top-6 right-8 text-[10pt] font-mono text-slate-700">
                {bodySections.length + 3 + idx}
              </div>

              <div className="space-y-4">
                <h2 className="font-bold uppercase tracking-wide text-[12pt] mb-4">
                  {sec.numbering ? `${sec.numbering} ` : ''}
                  {sec.title}
                </h2>

                <div
                  className="abnt-body text-justify space-y-3 text-[12pt] leading-relaxed [&_.abnt-long-quote]:text-[10pt] [&_.abnt-long-quote]:leading-tight [&_.abnt-long-quote]:ml-[4cm]"
                  style={{ textIndent: `${project.settings.firstLineIndentCm}cm` }}
                  dangerouslySetInnerHTML={{ __html: sec.content }}
                />
              </div>
            </div>
          ))}

          {/* ================= REFERÊNCIAS ================= */}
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
              <div className="absolute top-6 right-8 text-[10pt] font-mono text-slate-700">
                {project.sections.length + 3}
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