import { Component, EventEmitter, Output } from "@angular/core";
import {
  TransactionType,
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
} from "../../models/transaction.model";

@Component({
  selector: "app-transaction-form",
  templateUrl: "./transaction-form.component.html",
  styleUrls: ["./transaction-form.component.css"],
})
export class TransactionFormComponent {
  @Output() submitted = new EventEmitter<{
    date: string;
    type: TransactionType;
    category: string;
    amount: number;
    memo: string;
  }>();

  type: TransactionType = "expense";
  date = this.todayString();
  category = EXPENSE_CATEGORIES[0];
  amount: number | null = null;
  memo = "";

  expenseCategories = EXPENSE_CATEGORIES;
  incomeCategories = INCOME_CATEGORIES;

  get categories(): string[] {
    return this.type === "expense"
      ? this.expenseCategories
      : this.incomeCategories;
  }

  onTypeChange(): void {
    this.category = this.categories[0];
  }

  onSubmit(): void {
    if (!this.amount || this.amount <= 0) {
      return;
    }

    this.submitted.emit({
      date: this.date,
      type: this.type,
      category: this.category,
      amount: this.amount,
      memo: this.memo.trim(),
    });

    this.amount = null;
    this.memo = "";
  }

  private todayString(): string {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
  }
}
