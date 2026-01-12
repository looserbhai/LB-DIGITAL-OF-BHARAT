
export enum UserRole {
  VENDOR = 'VENDOR',
  ADMIN = 'ADMIN'
}

export interface Product {
  id: string;
  name: string;
  image: string;
  priceInclusive: number;
  basePrice: number;
  gstAmount: number;
  gstRate: number; // e.g. 18
  stock: number;
  lowStockThreshold: number;
}

export interface Customer {
  name: string;
  mobile: string;
  gstin?: string;
  address: string;
}

export interface Invoice {
  id: string;
  invoiceNo: string;
  date: string;
  customer: Customer;
  items: { product: Product; quantity: number }[];
  totalAmount: number;
  totalGst: {
    cgst: number;
    sgst: number;
    igst: number;
  };
}

export interface VendorProfile {
  businessName: string;
  ownerName: string;
  mobile: string;
  gstin: string;
  address: string;
}
