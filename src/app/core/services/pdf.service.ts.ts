import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Injectable({
  providedIn: 'root'
})
export class PdfService {

  async generatePdf(
    element: HTMLElement,
    fileName: string
  ): Promise<jsPDF> {

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#ffffff'
    });

    const imageData =
      canvas.toDataURL('image/jpeg', 0.95);

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth =
      pdf.internal.pageSize.getWidth();

    const pageHeight =
      pdf.internal.pageSize.getHeight();

    const margin = 10;

    const availableWidth =
      pageWidth - (margin * 2);

    const imageHeight =
      (canvas.height * availableWidth) /
      canvas.width;

    /*
     * If the bill fits on one A4 page,
     * add it directly.
     */
    if (imageHeight <= pageHeight - (margin * 2)) {

      pdf.addImage(
        imageData,
        'JPEG',
        margin,
        margin,
        availableWidth,
        imageHeight
      );

    } else {

      /*
       * Handle content taller than one A4 page.
       */
      let remainingHeight =
        imageHeight;

      let position = margin;

      pdf.addImage(
        imageData,
        'JPEG',
        margin,
        position,
        availableWidth,
        imageHeight
      );

      remainingHeight -=
        pageHeight - (margin * 2);

      while (remainingHeight > 0) {

        position =
          margin -
          (
            imageHeight -
            remainingHeight
          );

        pdf.addPage();

        pdf.addImage(
          imageData,
          'JPEG',
          margin,
          position,
          availableWidth,
          imageHeight
        );

        remainingHeight -=
          pageHeight - (margin * 2);
      }
    }

    return pdf;
  }


  async downloadPdf(
    element: HTMLElement,
    fileName: string
  ): Promise<void> {

    const pdf =
      await this.generatePdf(
        element,
        fileName
      );

    pdf.save(fileName);
  }


  async printPdf(
    element: HTMLElement
  ): Promise<void> {

    const pdf =
      await this.generatePdf(
        element,
        'bill.pdf'
      );

    const blob =
      pdf.output('blob');

    const blobUrl =
      URL.createObjectURL(blob);

    const printWindow =
      window.open(
        blobUrl,
        '_blank'
      );

    if (!printWindow) {

      alert(
        'Please allow pop-ups to print the bill.'
      );

      return;
    }

    printWindow.onload = () => {

      printWindow.focus();

      printWindow.print();

    };
  }


  async sharePdf(
    element: HTMLElement,
    fileName: string
  ): Promise<void> {

    const pdf =
      await this.generatePdf(
        element,
        fileName
      );

    const blob =
      pdf.output('blob');

    const file =
      new File(
        [blob],
        fileName,
        {
          type: 'application/pdf'
        }
      );

    /*
     * Modern mobile browsers support
     * navigator.share + files.
     */
    if (
      navigator.share &&
      navigator.canShare &&
      navigator.canShare({
        files: [file]
      })
    ) {

      await navigator.share({
        title: 'Bill',
        text: 'Please find the bill attached.',
        files: [file]
      });

      return;
    }

    /*
     * Desktop browsers may not support
     * sharing files.
     */
    alert(
      'Direct PDF sharing is not supported by this browser. The PDF will be downloaded instead.'
    );

    pdf.save(fileName);
  }
}