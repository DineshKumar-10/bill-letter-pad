// import { BillItem } from 'src/app/core/models/bill-item.model.ts';


// export interface BillModelTs {


//   billNumber: string;
//   billDate: string;

//   customerName: string;
//   customerPhone: string;
//   customerEmail: string;

//   items: BillItem[];

//   notes: string;

//   totalAmount: number;
// }


import { BillItem } from 'src/app/core/models/bill-item.model.ts';

export interface BillModelTs {

  id: string;

  billNumber: string;

  billDate: string;

  customerName: string;

  customerPhone: string;

  customerEmail: string;

  items: BillItem[];

  notes: string;

  totalAmount: number;

  createdAt: string;
}