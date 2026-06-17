import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { Transaction, MonthlySummary } from "../models/transaction.model";

const STORAGE_KEY = "kakeibo-transactions";

@Injectable({ providedIn: "root" })
export class TransactionService {
  private transactionsSubject = new BehaviorSubject<Transaction[]>(
    this.loadFromStorage()
  );
  transactions$ = this.transactionsSubject.asObservable();

  getTransactions(): Transaction[] {
    return this.transactionsSubject.value;
  }

  addTransaction(transaction: Omit<Transaction, "id">): void {
    const newTransaction: Transaction = {
      ...transaction,
      id: this.generateId(),
    };
    const updated = [newTransaction, ...this.getTransactions()];
    this.save(updated);
  }

  deleteTransaction(id: string): void {
    const updated = this.getTransactions().filter((t) => t.id !== id);
    this.save(updated);
  }

  getTransactionsByMonth(year: number, month: number): Transaction[] {
    return this.getTransactions().filter((t) => {
      const d = new Date(t.date);
      return d.getFullYear() === year && d.getMonth() + 1 === month;
    });
  }

  getMonthlySummary(year: number, month: number): MonthlySummary {
    const items = this.getTransactionsByMonth(year, month);
    const income = items
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);
    const expense = items
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);
    return { income, expense, balance: income - expense };
  }

  private save(transactions: Transaction[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    this.transactionsSubject.next(transactions);
  }

  private loadFromStorage(): Transaction[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
  }
}
