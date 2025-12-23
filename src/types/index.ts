export interface Document {
  id: number;
  name: string;
  type: string;
  category: string;
  size: string;
  date: string;
  color: string;
  fileUrl?: string;
}

export interface Transaction {
  id: string | number;
  type: "income" | "expense";
  amount: number;
  category: string;
  description: string;
  date: string;
}
