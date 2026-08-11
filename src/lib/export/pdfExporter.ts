import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { showSuccess, showError, showLoading, dismissToast } from '@/utils/toast';

export async function exportDocumentToPdf(containerId: string, filename: string): Promise<void> {
  const toastId = showLoading('Gerando PDF em alta resolução...');

  try {
    const container = document.getElementById(containerId);
    if (!container) {
      dismissToast(toastId);
      showError('Elemento do documento não foi encontrado.');
      return;
    }

    // Salva transform original para restaurar depois do render
    const originalTransform = container.style.transform;
    container.style.transform = 'none';

    // Aguarda o navegador aplicar o layout sem o zoom
    await new Promise((resolve) => setTimeout(resolve, 100));

    const sheets = container.querySelectorAll('.a4-sheet');
    if (!sheets || sheets.length === 0) {
      container.style.transform = originalTransform;
      dismissToast(toastId);
      showError('Nenhuma página A4 encontrada para gerar PDF.');
      return;
    }

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pdfWidth = 210;
    const pdfHeight = 297;

    for (let i = 0; i < sheets.length; i++) {
      const sheet = sheets[i] as HTMLElement;

      const canvas = await html2canvas(sheet, {
        scale: 2, // Resolução nítida
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95);

      if (i > 0) {
        pdf.addPage('a4', 'p');
      }

      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
    }

    // Restaura o zoom original na tela
    container.style.transform = originalTransform;

    // Gera o blob do PDF e abre em nova aba
    const pdfBlob = pdf.output('blob');
    const blobUrl = URL.createObjectURL(pdfBlob);

    const pdfWindow = window.open(blobUrl, '_blank');
    
    // Se o bloqueador de pop-ups impedir a nova aba, realiza o download direto
    if (!pdfWindow) {
      const cleanName = (filename || 'Trabalho_ABNT')
        .replace(/[^a-zA-Z0-9_-]/g, '_')
        .substring(0, 50);

      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = `${cleanName}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      showSuccess('PDF baixado com sucesso!');
    } else {
      showSuccess('PDF gerado e aberto na nova aba com sucesso!');
    }

    dismissToast(toastId);
  } catch (error) {
    console.error('Erro ao gerar o PDF:', error);
    dismissToast(toastId);
    showError('Ocorreu uma falha ao criar o PDF. Tente novamente.');
  }
}