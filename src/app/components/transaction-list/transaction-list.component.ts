import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Transaction } from '../../models/transaction.model';

@Component({
  selector: 'app-transaction-list',
  templateUrl: './transaction-list.component.html',
  styleUrls: ['./transaction-list.component.css']
})
export class TransactionListComponent {
  @Input() transactions: Transaction[] = [];
  @Output() delete = new EventEmitter<string>();

  formatCurrency(value: number): string {
    return '¥' + value.toLocaleString('ja-JP');
  }

  formatDate(dateStr: string): string {
    const d = new Date(dateStr);
    return `${d.getMonth() + 1}/${d.getDate()}`;
  }

  onDelete(id: string): void {
    if (confirm('この取引を削除しますか？')) {
      this.delete.emit(id);
    }
  }
}
