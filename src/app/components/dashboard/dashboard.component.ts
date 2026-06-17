import { Component, Input, OnChanges } from '@angular/core';
import { MonthlySummary } from '../../models/transaction.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnChanges {
  @Input() summary: MonthlySummary = { income: 0, expense: 0, balance: 0 };
  @Input() year = new Date().getFullYear();
  @Input() month = new Date().getMonth() + 1;

  balanceClass = 'neutral';

  ngOnChanges(): void {
    this.balanceClass = this.summary.balance >= 0 ? 'positive' : 'negative';
  }

  formatCurrency(value: number): string {
    return '¥' + value.toLocaleString('ja-JP');
  }
}
