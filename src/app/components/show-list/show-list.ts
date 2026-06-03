import { Component, inject, output } from '@angular/core';
import { ShowService } from '../../services/show';
import { Show } from '../../models/show.model';

@Component({
  selector: 'app-show-list',
  standalone: true,
  templateUrl: './show-list.html',
  styleUrl: './show-list.css',
})
export class ShowList {

  private readonly showService = inject(ShowService);

  // Read-only signal derived straight from the service — auto-updates on any mutation.
  readonly shows = this.showService.shows;

  // Output events — AppComponent listens to these and switches the active view.
  readonly showSelected  = output<Show>();    // user clicked a show title → go to detail
  readonly editRequested = output<Show>();    // user clicked Edit → go to form in edit mode
  readonly addRequested  = output<void>();    // user clicked Add Show → go to form in create mode

  deleteShow(id: number): void {
    if (confirm('Are you sure you want to delete this show?')) {
      this.showService.delete(id);
      // No navigation needed — the signal update re-renders the table automatically.
    }
  }
}