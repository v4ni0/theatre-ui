import { Component, signal, inject } from '@angular/core';
import { ShowList }   from './components/show-list/show-list';
import { ShowDetail } from './components/show-detail/show-detail';
import { ShowForm }   from './components/show-form/show-form';
import { Show } from './models/show.model';

type View = 'list' | 'detail' | 'form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ShowList, ShowDetail, ShowForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

  // ── navigation state ─────────────────────────────────────────────────────
  readonly currentView  = signal<View>('list');

  // ── data passed down to child components ─────────────────────────────────
  readonly selectedShow = signal<Show | undefined>(undefined);
  readonly showToEdit   = signal<Show | undefined>(undefined);

  // ── handlers for child component output events ───────────────────────────

  onShowSelected(show: Show): void {
    this.selectedShow.set(show);
    this.currentView.set('detail');
  }

  onEditRequested(show: Show): void {
    this.showToEdit.set(show);
    this.currentView.set('form');
  }

  onAddRequested(): void {
    this.showToEdit.set(undefined);   // undefined → create mode in the form
    this.currentView.set('form');
  }

  onSaved(show: Show): void {
    this.selectedShow.set(show);
    this.currentView.set('detail');
  }

  onCancelled(): void {
    this.currentView.set('list');
  }

  onBackRequested(): void {
    this.currentView.set('list');
  }
}