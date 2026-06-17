export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  date: string;
  type: TransactionType;
  category: string;
  amount: number;
  memo: string;
}

export interface MonthlySummary {
  income: number;
  expense: number;
  balance: number;
}

export const EXPENSE_CATEGORIES = [
  "食費",
  "交通",
  "日用品",
  "光熱費",
  "通信費",
  "娯楽",
  "医療",
  "その他",
];

export const INCOME_CATEGORIES = ["給与", "副業", "ボーナス", "その他"];
