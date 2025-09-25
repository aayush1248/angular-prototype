import { Component } from '@angular/core';

@Component({
  selector: 'app-dynamic-list',
  templateUrl: './dynamic-list.component.html',
  standalone: false
})
export class DynamicListComponent {
  items: string[] = ['Alpha', 'Bravo'];
  text = '';

  addItem(): void {
    const trimmed = this.text.trim();
    if (!trimmed) return;
    this.items = [trimmed, ...this.items];
    this.text = '';
  }

  removeItem(idx: number): void {
    this.items = this.items.filter((_, i) => i !== idx);
  }
}
