import { Component, inject, signal, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

interface Note {
  text: string;
  important: boolean;
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  template: `
    <main style="max-width: 450px; margin: 2rem auto; font-family: sans-serif;">
      <h2>Quick Notes ({{ notes().length }})</h2>

      <input [(ngModel)]="newText" placeholder="Write a note..." />
      <label style="margin: 0 8px;">
        <input type="checkbox" [(ngModel)]="isImportant" /> Important
      </label>
      <button (click)="saveNote()">Save</button>

      <hr />

      @for (note of notes(); track $index) {
        <div style="padding: 8px; border-bottom: 1px solid #ddd;">
          {{ note.text }}
          @if (note.important) {
            <strong style="color: red;"> [!]</strong>
          }
        </div>
      } @empty {
        <p>No notes yet.</p>
      }
    </main>
  `
})
export class App implements OnInit {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/notes';

  notes = signal<Note[]>([]);
  newText = '';
  isImportant = false;

  ngOnInit() {
    this.http.get<Note[]>(this.apiUrl).subscribe(data => {
      this.notes.set(data);
    });
  }

  saveNote() {
    if (!this.newText.trim()) return;
    const payload: Note = { text: this.newText, important: this.isImportant };

    this.http.post<Note>(this.apiUrl, payload).subscribe(saved => {
      this.notes.update(list => [...list, saved]);
      this.newText = '';
      this.isImportant = false;
    });
  }
}