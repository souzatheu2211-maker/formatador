import { showSuccess, showLoading, dismissToast } from '@/utils/toast';

export async function exportDocumentToPdf(elementId: string, filename: string): Promise<void> {
  const toastId = showLoading('Preparando documento PDF vetorial...');

  try {
    const container = document.getElementById(elementId);
    if (!container) {
      dismissToast(toastId);
      return;
    }

    // Save title for browser PDF print dialog default filename
    const originalDocTitle = document.title;
    document.title = filename ? `${filename.replace(/[^a-zA-Z0-9_-]/g, '_')}_ABNT` : 'Trabalho_ABNT';

    // Wait briefly for layout stability
    await new Promise((resolve) => setTimeout(resolve, 150));

    dismissToast(toastId);
    showSuccess('Selecione "Salvar como PDF" no menu de impressão do navegador para gerar o PDF vetorial nítido.');

    // Trigger browser native print engine (renders 100% vector PDF text, searchable with Ctrl+F)
    window.print();

    // Restore original document title
    document.title = originalDocTitle;
  } catch (error) {
    console.error('Error triggering vector PDF print:', error);
    dismissToast(toastId);
  }
}