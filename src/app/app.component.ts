import { Component, OnInit, OnDestroy } from "@angular/core";
import { Subscription } from "rxjs";
import { Transaction } from "./models/transaction.model";
import { TransactionService } from "./services/transaction.service";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.css"],
})
export class AppComponent implements OnInit, OnDestroy {
  year = new Date().getFullYear();
  month = new Date().getMonth() + 1;
  transactions: Transaction[] = [];
  summary = { income: 0, expense: 0, balance: 0 };

  private sub!: Subscription;

  constructor(private transactionService: TransactionService) {}

  ngOnInit(): void {
    this.sub = this.transactionService.transactions$.subscribe(() => {
      this.refresh();
    });
    this.refresh();
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  onMonthChange(): void {
    this.refresh();
  }

  onTransactionSubmitted(data: {
    date: string;
    type: "income" | "expense";
    category: string;
    amount: number;
    memo: string;
  }): void {
    this.transactionService.addTransaction(data);
  }

  onDelete(id: string): void {
    this.transactionService.deleteTransaction(id);
  }

  private refresh(): void {
    this.transactions = this.transactionService.getTransactionsByMonth(
      this.year,
      this.month
    );
    this.summary = this.transactionService.getMonthlySummary(
      this.year,
      this.month
    );
  }
}
