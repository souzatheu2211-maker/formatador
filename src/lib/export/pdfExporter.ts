import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { showError, showLoading, showSuccess, dismissToast } from '@/utils/toast';

export async function exportDocumentToPdf(elementId: string, filename: string): Promise<void> {
  const toastId = showLoading('Gerando PDF formatado em ABNT...');
  try {
    const container = document.getElementById(elementId);
    if (!container) {
      dismissToast(toastId);
      showError('Elemento do documento não encontrado para exportação.');
      return;
    }

    // Save original CSS transform (zoom) and temporarily reset it for exact pixel rendering
    const originalTransform = container.style.transform;
    container.style.transform = 'none';

    // Wait a frame for layout recalculation without scale transform
    await new Promise((resolve) => setTimeout(resolve, 100));

    const pages = container.querySelectorAll<HTMLElement>('.a4-sheet');
    if (!pages || pages.length === 0) {
      container.style.transform = originalTransform;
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
      const pageEl = pages[i];
      
      const canvas = await html2canvas(pageEl, {
        scale: 2, // High DPI resolution
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.98);
      const imgWidth = 210; // A4 width in mm
      const imgHeight = 297; // A4 height in mm

      if (i > 0) {
        pdf.addPage('a4', 'portrait');
      }

      pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);
    }

    // Restore original zoom transform for preview
    container.style.transform = originalTransform;

    pdf.save(`${filename || 'Trabalho_ABNT'}.pdf`);
    dismissToast(toastId);
    showSuccess('PDF gerado e baixado com sucesso!');
  } catch (error) {
    console.error('Error generating PDF:', error);
    dismissToast(toastId);
    showError('Ocorreu um erro ao gerar o PDF. Tente novamente.');
  }
}