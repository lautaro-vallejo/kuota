import { Injectable } from '@angular/core';
import { Expense } from '../models/expense.model';
import { v4 as uuid } from 'uuid';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private storageKey = 'expenses_data';
  private expenses: Expense[] = [];

  constructor() {
    this.load();
  }

  private load() {
    const data = localStorage.getItem(this.storageKey);
    this.expenses = data ? JSON.parse(data) : [];
  }
  private save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.expenses));
  }

  getAll() {
    return [...this.expenses];
  }

  add(expense: Omit<Expense, 'id'>) {
    const newExpense: Expense = { id: uuid(), ...expense };
    this.expenses.push(newExpense);
    this.save();
  }

  update(id: string, updated: Partial<Expense>) {
    const idx = this.expenses.findIndex((e) => e.id === id);
    if (idx === -1) return;
    this.expenses[idx] = { ...this.expenses[idx], ...updated };
    this.save();
  }

  delete(id: string) {
    this.expenses = this.expenses.filter((e) => e.id !== id);
    this.save();
  }
}
