import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { showError, showLoading, showSuccess, dismissToast } from '@/utils/toast';

export async function exportDocumentToPdf(elementId: string, filename: string): Promise<void> {
  const toastId = showLoading('Gerando PDF formatado em ABNT...');
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      dismissToast(toastId);
      showError('Elemento do documento não encontrado para exportação.');
      return;
    }

    // Capture pages
    const pages = element.querySelectorAll('.a4-sheet');
    if (!pages || pages.length === 0) {
      dismissToast(toastId);
      showError('Nenhuma página A4 pronta para exportar.');
      return;
    }

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    for (let i = 0; i < pages.length; i++) {
      const pageEl = pages[i] as HTMLElement;
      
      const canvas = await html2canvas(pageEl, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const imgWidth = 210; // A4 width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      if (i > 0) {
        pdf.addPage('a4', 'portrait');
      }

      pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);
    }

    pdf.save(`${filename || 'Trabalho_ABNT'}.pdf`);
    dismissToast(toastId);
    showSuccess('PDF gerado e baixado com sucesso!');
  } catch (error) {
    console.error('Error generating PDF:', error);
    dismissToast(toastId);
    showError('Ocorreu um erro ao gerar o PDF. Tente novamente.');
  }
}