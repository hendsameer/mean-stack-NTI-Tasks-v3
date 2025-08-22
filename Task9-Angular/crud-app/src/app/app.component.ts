import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  items: { name: string; description: string; category: string }[] = [];
  newItem = { name: '', description: '', category: '' };
  editIndex: number | null = null;

  addItem() {
    if (this.newItem.name && this.newItem.description && this.newItem.category) {
      if (this.editIndex !== null) {
        this.items[this.editIndex] = { ...this.newItem };
        this.editIndex = null;
      } else {
        this.items.push({ ...this.newItem });
      }
      this.newItem = { name: '', description: '', category: '' };
    }
  }

  editItem(index: number) {
    this.newItem = { ...this.items[index] };
    this.editIndex = index;
  }

  deleteItem(index: number) {
    this.items.splice(index, 1);
  }
}
