// import { Component, OnInit } from '@angular/core';
// import { BillModelTs } from 'src/app/core/models/bill.model.ts';
// import { BillItem } from 'src/app/core/models/bill-item.model.ts';
// import { CompanySettings } from 'src/app/core/models/company-settings';
// import { StorageService } from 'src/app/core/services/storage.service.ts';

// @Component({
//   selector: 'app-create-bill',
//   templateUrl: './create-bill.component.html',
//   styleUrls: ['./create-bill.component.css']
// })
// export class CreateBillComponent implements OnInit {

//   bill: BillModelTs = {
//     billNumber: '',
//     billDate: '',
//     customerName: '',
//     customerPhone: '',
//     customerEmail: '',
//     items: [],
//     notes: '',
//     totalAmount: 0
//   };

//   companySettings: CompanySettings | null = null;

//   constructor(
//     private storageService: StorageService
//   ) {}

//   ngOnInit(): void {

//     this.companySettings =
//       this.storageService.getCompanySettings();

//     this.initializeBill();
//   }

//   private initializeBill(): void {

//     this.bill.billNumber =
//       this.generateBillNumber();

//     this.bill.billDate =
//       this.getTodayDate();

//     this.addItem();
//   }

//   private generateBillNumber(): string {

//     const randomNumber =
//       Math.floor(1000 + Math.random() * 9000);

//     return `BILL-${randomNumber}`;
//   }

//   private getTodayDate(): string {

//     const today = new Date();

//     const year = today.getFullYear();

//     const month =
//       String(today.getMonth() + 1)
//         .padStart(2, '0');

//     const day =
//       String(today.getDate())
//         .padStart(2, '0');

//     return `${year}-${month}-${day}`;
//   }

//   addItem(): void {

//     const newItem: BillItem = {
//       id: Date.now(),
//       materialName: '',
//       amount: 0
//     };

//     this.bill.items.push(newItem);

//     this.calculateTotal();
//   }

//   removeItem(index: number): void {

//     if (this.bill.items.length === 1) {
//       return;
//     }

//     this.bill.items.splice(index, 1);

//     this.calculateTotal();
//   }

//   calculateTotal(): void {

//     this.bill.totalAmount =
//       this.bill.items.reduce(
//         (total, item) =>
//           total + (Number(item.amount) || 0),
//         0
//       );
//   }

//   formatAmount(amount: number): string {

//     return new Intl.NumberFormat(
//       'en-IN',
//       {
//         minimumFractionDigits: 2,
//         maximumFractionDigits: 2
//       }
//     ).format(amount || 0);
//   }

//   getFormattedDate(date: string): string {

//     if (!date) {
//       return '';
//     }

//     const parts = date.split('-');

//     if (parts.length !== 3) {
//       return date;
//     }

//     return `${parts[2]}/${parts[1]}/${parts[0]}`;
//   }

//   resetBill(): void {

//     const confirmed =
//       window.confirm(
//         'Are you sure you want to clear this bill?'
//       );

//     if (!confirmed) {
//       return;
//     }

//     this.bill = {
//       billNumber: this.generateBillNumber(),
//       billDate: this.getTodayDate(),
//       customerName: '',
//       customerPhone: '',
//       customerEmail: '',
//       items: [],
//       notes: '',
//       totalAmount: 0
//     };

//     this.addItem();
//   }

// }




import {
  Component,
  OnInit
} from '@angular/core';

import { BillModelTs } from 'src/app/core/models/bill.model.ts';
import { BillItem } from 'src/app/core/models/bill-item.model.ts';
import { CompanySettings } from 'src/app/core/models/company-settings';
import { StorageService } from 'src/app/core/services/storage.service.ts';
import { PdfService } from 'src/app/core/services/pdf.service.ts';
import { Router } from '@angular/router';
import { BillStorageService } from 'src/app/core/services/bill-storage.service';

@Component({
  selector: 'app-create-bill',
  templateUrl: './create-bill.component.html',
  styleUrls: ['./create-bill.component.css']
})
export class CreateBillComponent implements OnInit {

  



  bill: BillModelTs = {
  id: '',
  billNumber: '',
  billDate: '',
  customerName: '',
  customerPhone: '',
  customerEmail: '',
  items: [],
  notes: '',
  totalAmount: 0,
  createdAt: ''
};
  companySettings:
    CompanySettings | null = null;

  isGeneratingPdf = false;

  // constructor(
  //   private storageService: StorageService,
  //   private pdfService: PdfService
  // ) {}


  constructor(
  private storageService: StorageService,
  private pdfService: PdfService,
  private billStorageService: BillStorageService,
  private router: Router
) {}

  ngOnInit(): void {

    this.companySettings =
      this.storageService.getCompanySettings();

    this.initializeBill();
  }


  // private initializeBill(): void {

  //   this.bill.billNumber =
  //     this.generateBillNumber();

  //   this.bill.billDate =
  //     this.getTodayDate();

  //   this.addItem();
  // }



  private initializeBill(): void {

  this.bill.id =
    this.generateBillId();

  this.bill.billNumber =
    this.generateBillNumber();

  this.bill.billDate =
    this.getTodayDate();

  this.bill.createdAt =
    new Date().toISOString();

  this.addItem();
}


private generateBillId(): string {

  return (
    Date.now().toString() +
    '-' +
    Math.random()
      .toString(36)
      .substring(2, 9)
  );
}

  private generateBillNumber(): string {

    const randomNumber =
      Math.floor(
        1000 + Math.random() * 9000
      );

    return `BILL-${randomNumber}`;
  }


  private getTodayDate(): string {

    const today =
      new Date();

    const year =
      today.getFullYear();

    const month =
      String(
        today.getMonth() + 1
      ).padStart(2, '0');

    const day =
      String(
        today.getDate()
      ).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }


  addItem(): void {

    const newItem: BillItem = {

      id: Date.now(),

      materialName: '',

      amount: 0

    };

    this.bill.items.push(
      newItem
    );

    this.calculateTotal();
  }


  removeItem(index: number): void {

    if (
      this.bill.items.length === 1
    ) {

      return;

    }

    this.bill.items.splice(
      index,
      1
    );

    this.calculateTotal();
  }


  calculateTotal(): void {

    this.bill.totalAmount =
      this.bill.items.reduce(
        (
          total,
          item
        ) =>
          total +
          (
            Number(item.amount) || 0
          ),
        0
      );
  }


  formatAmount(
    amount: number
  ): string {

    return new Intl.NumberFormat(
      'en-IN',
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }
    ).format(
      amount || 0
    );
  }


  getFormattedDate(
    date: string
  ): string {

    if (!date) {

      return '';

    }

    const parts =
      date.split('-');

    if (
      parts.length !== 3
    ) {

      return date;

    }

    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }


  // resetBill(): void {

  //   const confirmed =
  //     window.confirm(
  //       'Are you sure you want to clear this bill?'
  //     );

  //   if (!confirmed) {

  //     return;

  //   }



//   resetBill(): void {

//   const confirmed =
//     window.confirm(
//       'Are you sure you want to clear this bill?'
//     );

//   if (!confirmed) {
//     return;
//   }

//   this.bill = {
//     id: this.generateBillId(),
//     billNumber: this.generateBillNumber(),
//     billDate: this.getTodayDate(),
//     customerName: '',
//     customerPhone: '',
//     customerEmail: '',
//     items: [],
//     notes: '',
//     totalAmount: 0,
//     createdAt: new Date().toISOString()
//   };

//   this.addItem();
// }

//     this.BillModelTs = {

//       billNumber:
//         this.generateBillNumber(),

//       billDate:
//         this.getTodayDate(),

//       customerName: '',

//       customerPhone: '',

//       customerEmail: '',

//       items: [],

//       notes: '',

//       totalAmount: 0

//     };

//     this.addItem();
//   }

resetBill(): void {

  const confirmed =
    window.confirm(
      'Are you sure you want to clear this bill?'
    );

  if (!confirmed) {
    return;
  }

  this.bill = {
    id: this.generateBillId(),
    billNumber: this.generateBillNumber(),
    billDate: this.getTodayDate(),
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    items: [],
    notes: '',
    totalAmount: 0,
    createdAt: new Date().toISOString()
  };

  this.addItem();
}



//   saveBill(): void {

//   this.calculateTotal();

//   this.bill.createdAt =
//     new Date().toISOString();

//   /*
//    * Create a copy so future editing
//    * does not accidentally modify
//    * the saved object in memory.
//    */
//   const billToSave: Bill = {

//     ...this.bill,

//     items: this.bill.items.map(
//       item => ({
//         ...item
//       })
//     )
//   };

//   this.billStorageService.saveBill(
//     billToSave
//   );

//   alert(
//     'Bill saved successfully.'
//   );
// }





saveBill(): void {

  this.calculateTotal();

  this.bill.createdAt =
    new Date().toISOString();

  const billToSave: BillModelTs = {

    ...this.bill,

    items: this.bill.items.map(
      (item: BillItem) => ({
        ...item
      })
    )
  };

  this.billStorageService.saveBill(
    billToSave
  );

  alert(
    'Bill saved successfully.'
  );

  this.resetBill();
}

  /*
   * Download PDF
   */
  async downloadPdf(): Promise<void> {

    const element =
      document.getElementById(
        'bill-preview'
      );

    if (!element) {

      alert(
        'Bill preview could not be found.'
      );

      return;
    }

    this.isGeneratingPdf = true;

    try {

      const fileName =
        this.getPdfFileName();

      await this.pdfService.downloadPdf(
        element,
        fileName
      );

    } catch (error) {

      console.error(
        'PDF generation error:',
        error
      );

      alert(
        'Unable to generate the PDF. Please try again.'
      );

    } finally {

      this.isGeneratingPdf = false;

    }
  }


  /*
   * Print PDF
   */
  async printPdf(): Promise<void> {

    const element =
      document.getElementById(
        'bill-preview'
      );

    if (!element) {

      alert(
        'Bill preview could not be found.'
      );

      return;
    }

    this.isGeneratingPdf = true;

    try {

      await this.pdfService.printPdf(
        element
      );

    } catch (error) {

      console.error(
        'Print error:',
        error
      );

      alert(
        'Unable to print the bill.'
      );

    } finally {

      this.isGeneratingPdf = false;

    }
  }


  /*
   * Share PDF
   */
  async sharePdf(): Promise<void> {

    const element =
      document.getElementById(
        'bill-preview'
      );

    if (!element) {

      alert(
        'Bill preview could not be found.'
      );

      return;
    }

    this.isGeneratingPdf = true;

    try {

      const fileName =
        this.getPdfFileName();

      await this.pdfService.sharePdf(
        element,
        fileName
      );

    } catch (error) {

      console.error(
        'Share error:',
        error
      );

      /*
       * User cancelling the native share
       * dialog should not show an error.
       */
      if (
        error instanceof Error &&
        error.name === 'AbortError'
      ) {

        return;

      }

      alert(
        'Unable to share the bill.'
      );

    } finally {

      this.isGeneratingPdf = false;

    }
  }


  private getPdfFileName(): string {

    const companyName =
      this.companySettings?.companyName
        ?.trim()
        .replace(
          /[^a-zA-Z0-9]+/g,
          '-'
        )
        .replace(
          /^-+|-+$/g,
          ''
        ) ||
      'Bill';

    const billNumber =
      this.bill.billNumber
        ?.trim()
        .replace(
          /[^a-zA-Z0-9-]+/g,
          '-'
        ) ||
      'Bill';

    return `${companyName}-${billNumber}.pdf`;
  }

}