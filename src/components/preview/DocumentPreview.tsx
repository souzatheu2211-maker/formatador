import React, { useState } from 'react<dyad-write path="src/components/preview/DocumentPreview.tsx" description="Garantindo alinhamento justificado no corpo do texto e parágrafos para visualização e exportação PDF">
import React, { useState } from 'react';
import { Download, ZoomIn, ZoomOut, ArrowLeft } from 'lucide-react';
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
  const [zoom, setZoom] = useState<number>(0.85);

  const handleDownloadPdf = () => {
    exportDocumentToPdf('document-a4-container', project.academic.title || 'Trabalho_ABNT');
  };

  const formattedYear = project.academic.year || new Date().getFullYear().toString();
  const sortedReferences = [...project.references].sort((a, b) =>
    (a.author || '').localeCompare(b.author || '')
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-16">
      {/* CSS embutido para forçar justificação estrita em parágrafos e corpo do texto no PDF */}
      <style>{`
        .abnt-body,
        .abnt-body p,
        .abnt-body div:not(.abnt-long-quote):not(.text-center):not(.text-left):not(.text-right) {
          text-align: justify !important;
          text-justify: inter-word !important;
        }
        .abnt-body p {
          text-indent: ${project.settings.firstLineIndentCm || 1.25}cm;
          margin-bottom: 0.5rem;
        }
        .abnt-long-quote p {
          text-indent: 0 !important;
        }
      `}</style>

      {/* Top action bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4 sticky top-20 z-30">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-1" />
            Voltar para Edição
          </Button>
          <span className="text-xs text-slate-500 hidden sm:inline-block">
            Folha A4 | Margens {project.settings.marginTopCm}cm/{project.settings.marginLeftCm}cm
          </span>
        </div>

        {/* Zoom Controls & Export PDF */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-lg">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-slate-600"
              onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </Button>
            <span className="text-xs font-mono w-12 text-center text-slate-700">
              {Math.round(zoom * 100)}%
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-slate-600"
              onClick={() => setZoom(Math.min(1.3, zoom + 0.1))}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </Button>
          </div>

          <Button
            onClick={handleDownloadPdf}
            className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm font-semibold text-xs px-4"
          >
            <Download className="w-4 h-4 mr-1.5" />
            Exportar PDF
          </Button>
        </div>
      </div>

      {/* Realistic Document Container */}
      <div className="flex justify-center overflow-x-auto py-6 bg-slate-200 rounded-xl">
        <div
          id="document-a4-container"
          className="space-y-8 flex flex-col items-center transition-all duration-200"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
        >
          {/* ================= PÁGINA 1: CAPA ================= */}
          <div
            className="a4-sheet bg-white text-slate-900 shadow-xl flex flex-col justify-between"
            style={{
              width: '210mm',
              height: '297mm',
              paddingTop: `${project.settings.marginTopCm}cm`,
              paddingBottom: `${project.settings.marginBottomCm}cm`,
              paddingLeft: `${project.settings.marginLeftCm}cm`,
              paddingRight: `${project.settings.marginRightCm}cm`,
              fontFamily: project.settings.fontFamily,
              fontSize: '12pt',
            }}
          >
            {/* Header / Logo / Institution */}
            <div className="text-center space-y-2 uppercase font-bold text-xs">
              {project.institution.logoUrl && (
                <img
                  src={project.institution.logoUrl}
                  alt="Logo Instituição"
                  className="h-16 mx-auto object-contain mb-2"
                />
              )}
              <p>{project.institution.name}</p>
              <p>{project.institution.course}</p>
            </div>

            {/* Students */}
            <div className="text-center font-bold text-sm space-y-1 my-8 uppercase">
              {project.students.map((st) => (
                <p key={st.id}>{st.name || 'Nome do Aluno'}</p>
              ))}
            </div>

            {/* Title & Subtitle */}
            <div className="text-center my-auto py-8">
              <h1 className="font-bold text-base uppercase tracking-wide">
                {project.academic.title || 'TÍTULO DO TRABALHO'}
              </h1>
              {project.academic.subtitle && (
                <p className="font-normal text-sm mt-2">
                  {project.academic.subtitle}
                </p>
              )}
            </div>

            {/* Footer: City & Year */}
            <div className="text-center uppercase text-xs font-bold space-y-1">
              <p>{project.institution.city || 'Cidade'} - {project.institution.state || 'UF'}</p>
              <p>{formattedYear}</p>
            </div>
          </div>

          {/* ================= PÁGINA 2: FOLHA DE ROSTO ================= */}
          <div
            className="a4-sheet bg-white text-slate-900 shadow-xl flex flex-col justify-between relative"
            style={{
              width: '210mm',
              height: '297mm',
              paddingTop: `${project.settings.marginTopCm}cm`,
              paddingBottom: `${project.settings.marginBottomCm}cm`,
              paddingLeft: `${project.settings.marginLeftCm}cm`,
              paddingRight: `${project.settings.marginRightCm}cm`,
              fontFamily: project.settings.fontFamily,
              fontSize: '12pt',
            }}
          >
            {/* Students */}
            <div className="text-center font-bold text-sm uppercase space-y-1">
              {project.students.map((st) => (
                <p key={st.id}>{st.name}</p>
              ))}
            </div>

            {/* Title */}
            <div className="text-center my-8">
              <h2 className="font-bold text-base uppercase">
                {project.academic.title}
              </h2>
              {project.academic.subtitle && (
                <p className="font-normal text-sm mt-1">{project.academic.subtitle}</p>
              )}
            </div>

            {/* Nature text block (Aligned right) */}
            <div className="flex justify-end my-auto">
              <div
                className="w-1/2 text-justify text-xs leading-snug"
                style={{ fontSize: '10pt', lineHeight: '1.2', textAlign: 'justify' }}
              >
                <p>{project.settings.natureText}</p>
                <p className="mt-3 font-semibold">
                  Orientador(a): {project.academic.advisor}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center uppercase text-xs font-bold space-y-1">
              <p>{project.institution.city} - {project.institution.state}</p>
              <p>{formattedYear}</p>
            </div>
          </div>

          {/* ================= PÁGINA 3: SUMÁRIO AUTOMÁTICO ================= */}
          <div
            className="a4-sheet bg-white text-slate-900 shadow-xl flex flex-col justify-between relative"
            style={{
              width: '210mm',
              height: '297mm',
              paddingTop: `${project.settings.marginTopCm}cm`,
              paddingBottom: `${project.settings.marginBottomCm}cm`,
              paddingLeft: `${project.settings.marginLeftCm}cm`,
              paddingRight: `${project.settings.marginRightCm}cm`,
              fontFamily: project.settings.fontFamily,
              fontSize: '12pt',
            }}
          >
            <div>
              <h2 className="text-center font-bold text-base mb-8 uppercase">SUMÁRIO</h2>
              <div className="space-y-3 text-sm">
                {project.sections.map((sec, i) => (
                  <div key={sec.id} className="flex items-baseline justify-between">
                    <span className={sec.level === 1 ? 'font-bold uppercase' : 'ml-4 font-normal'}>
                      {sec.numbering ? `${sec.numbering} ` : ''}
                      {sec.title}
                    </span>
                    <span className="flex-1 border-b border-dotted border-slate-400 mx-2" />
                    <span className="font-mono text-xs">{i + 4}</span>
                  </div>
                ))}

                {project.references.length > 0 && (
                  <div className="flex items-baseline justify-between font-bold uppercase pt-2">
                    <span>REFERÊNCIAS</span>
                    <span className="flex-1 border-b border-dotted border-slate-400 mx-2" />
                    <span className="font-mono text-xs">{project.sections.length + 4}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ================= PÁGINAS DE CONTEÚDO ================= */}
          {project.sections.map((sec, idx) => {
            const pageNum = idx + 4;
            return (
              <div
                key={sec.id}
                className="a4-sheet bg-white text-slate-900 shadow-xl flex flex-col justify-between relative"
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
                }}
              >
                {/* Page Number (top right according to ABNT) */}
                <div className="absolute top-6 right-8 text-xs font-mono text-slate-600">
                  {pageNum}
                </div>

                <div className="space-y-4">
                  {/* Section Title */}
                  <h2 className={`font-bold uppercase tracking-wide text-sm mb-4 ${sec.level === 1 ? 'text-base font-bold' : ''}`}>
                    {sec.numbering ? `${sec.numbering} ` : ''}
                    {sec.title}
                  </h2>

                  {/* Body Content with strict ABNT text-align justify */}
                  <div
                    className="abnt-body space-y-3"
                    style={{
                      textAlign: 'justify',
                      textJustify: 'inter-word',
                    }}
                    dangerouslySetInnerHTML={{ __html: sec.content }}
                  />
                </div>
              </div>
            );
          })}

          {/* ================= PÁGINA DE REFERÊNCIAS ================= */}
          {project.references.length > 0 && (
            <div
              className="a4-sheet bg-white text-slate-900 shadow-xl flex flex-col justify-between relative"
              style={{
                width: '210mm',
                height: '297mm',
                paddingTop: `${project.settings.marginTopCm}cm`,
                paddingBottom: `${project.settings.marginBottomCm}cm`,
                paddingLeft: `${project.settings.marginLeftCm}cm`,
                paddingRight: `${project.settings.marginRightCm}cm`,
                fontFamily: project.settings.fontFamily,
                fontSize: '12pt',
              }}
            >
              <div className="absolute top-6 right-8 text-xs font-mono text-slate-600">
                {project.sections.length + 4}
              </div>

              <div>
                <h2 className="text-center font-bold text-base uppercase mb-8">
                  REFERÊNCIAS
                </h2>

                <div className="space-y-4 text-sm" style={{ textAlign: 'justify', textJustify: 'inter-word' }}>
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