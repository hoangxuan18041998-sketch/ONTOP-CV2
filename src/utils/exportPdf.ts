import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';

function waitForImages(container: HTMLElement): Promise<void> {
  const images = Array.from(container.querySelectorAll('img'));
  return Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete && img.naturalWidth > 0) {
            if (typeof img.decode === 'function') {
              img.decode().then(() => resolve()).catch(() => resolve());
            } else {
              resolve();
            }
            return;
          }
          const done = () => resolve();
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        }),
    ),
  ).then(() => undefined);
}

export async function exportCvToPdf(
  sourceElement: HTMLElement,
  candidateName: string,
): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  // Render an offscreen 794px-wide A4 clone so zoom level and mobile tab visibility never affect output
  const offscreenHost = document.createElement('div');
  offscreenHost.setAttribute('aria-hidden', 'true');
  offscreenHost.style.position = 'fixed';
  offscreenHost.style.left = '-10000px';
  offscreenHost.style.top = '0';
  offscreenHost.style.width = '794px';
  offscreenHost.style.zIndex = '-1';
  offscreenHost.style.pointerEvents = 'none';

  const cloned = sourceElement.cloneNode(true) as HTMLElement;
  cloned.style.transform = 'none';
  cloned.style.width = '794px';
  cloned.style.maxWidth = '794px';
  cloned.style.minHeight = '1123px';
  cloned.style.margin = '0';
  cloned.style.borderRadius = '0';
  cloned.style.boxShadow = 'none';

  cloned
    .querySelectorAll<HTMLElement>('[data-cv-placeholder="true"]')
    .forEach((el) => {
      el.style.visibility = 'hidden';
    });

  offscreenHost.appendChild(cloned);
  document.body.appendChild(offscreenHost);

  try {
    await waitForImages(cloned);
    // Allow layout & font paint to settle cleanly
    await new Promise((r) => setTimeout(r, 80));

    const canvas = await html2canvas(cloned, {
      scale: 2,
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#031230',
      width: 794,
      windowWidth: 1280,
      scrollX: 0,
      scrollY: 0,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.96);
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pageWidth = 210;
    const pageHeight = 297;
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    if (imgHeight <= pageHeight + 8) {
      const fitScale = Math.min(1, pageHeight / imgHeight);
      const drawW = imgWidth * fitScale;
      const drawH = imgHeight * fitScale;
      const offsetX = (pageWidth - drawW) / 2;

      pdf.setFillColor(3, 18, 48);
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');
      pdf.addImage(imgData, 'JPEG', offsetX, 0, drawW, drawH, undefined, 'FAST');
    } else {
      let heightLeft = imgHeight;
      let position = 0;

      pdf.setFillColor(3, 18, 48);
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pageHeight;

      while (heightLeft > 2) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.setFillColor(3, 18, 48);
        pdf.rect(0, 0, pageWidth, pageHeight, 'F');
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
        heightLeft -= pageHeight;
      }
    }

    const safeFile = (candidateName || 'Ho-So-Ung-Tuyen-ONTOP')
      .replace(/[^a-zA-Z0-9\u00C0-\u1EF9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');

    pdf.save(`${safeFile || 'Ho-So-Ung-Tuyen'}-CV-ONTOP.pdf`);
  } finally {
    document.body.removeChild(offscreenHost);
  }
}
