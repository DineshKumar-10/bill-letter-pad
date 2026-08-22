import { Injectable } from '@angular/core';
import { BillModelTs } from 'src/app/core/models/bill.model.ts';

@Injectable({
  providedIn: 'root'
})
export class BillStorageService {

  private readonly BILLS_KEY = 'bill_pad_bills';

  getBills(): BillModelTs[] {

    const data = localStorage.getItem(
      this.BILLS_KEY
    );

    if (!data) {
      return [];
    }

    try {

      const bills =
        JSON.parse(data) as BillModelTs[];

      return bills.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );

    } catch (error) {

      console.error(
        'Unable to load bills:',
        error
      );

      return [];
    }
  }


  getBillById(
    id: string
  ): BillModelTs | null {

    const bills =
      this.getBills();

    return (
      bills.find(
        bill => bill.id === id
      ) || null
    );
  }


  saveBill(
    bill: BillModelTs
  ): void {

    const bills =
      this.getBills();

    const existingIndex =
      bills.findIndex(
        item => item.id === bill.id
      );

    if (existingIndex !== -1) {

      bills[existingIndex] = bill;

    } else {

      bills.unshift(bill);

    }

    localStorage.setItem(
      this.BILLS_KEY,
      JSON.stringify(bills)
    );
  }


  deleteBill(
    id: string
  ): void {

    const bills =
      this.getBills();

    const updatedBills =
      bills.filter(
        bill => bill.id !== id
      );

    localStorage.setItem(
      this.BILLS_KEY,
      JSON.stringify(updatedBills)
    );
  }


  getTotalBills(): number {

    return this.getBills().length;
  }


  clearAllBills(): void {

    localStorage.removeItem(
      this.BILLS_KEY
    );
  }
}