import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { txns } from '../bank';

@Component({
  selector: 'app-record-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './record-table.component.html',
  styleUrls: ['./record-table.component.css']
})
export class RecordTableComponent implements OnInit {

  transactions: any[] = [];
  filteredTransactions: any[] = [];
  selectedDate: string = '';

  ngOnInit(): void {
    this.getTransactions();
  }

  getTransactions() {
    this.transactions = txns;
    this.filteredTransactions = [...this.transactions];
  }

  applyFilter() {
    if (!this.selectedDate) return;

    this.filteredTransactions = this.transactions.filter(t =>
      t.date === this.selectedDate
    );
  }

  sortByAmount() {
    this.filteredTransactions.sort((a, b) => a.amount - b.amount);
  }

  getType(type: any) {
    return type === 0 ? 'Credit' : 'Debit';
  }
}