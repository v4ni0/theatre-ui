import { Component, input, output, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { inject } from '@angular/core';
import { ShowService } from '../../services/show';
import { Show, Genre, AgeRating } from '../../models/show.model';

@Component({
  selector: 'app-show-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './show-form.html',
  styleUrl: './show-form.css',
})
export class ShowForm implements OnInit {

  private readonly showService = inject(ShowService);

  // Signal inputs from AppComponent
  readonly editShow = input<Show | undefined>(undefined);   // undefined → create mode

  // Output events
  readonly saved      = output<Show>();   // emits the created/updated show → go to detail
  readonly cancelled  = output<void>();   // user clicked Cancel → go to list

  readonly genres     = Object.values(Genre);
  readonly ageRatings = Object.values(AgeRating);

  formData = {
    title: '',
    description: '',
    genre: Genre.DRAMA,
    durationMinutes: 90,
    ageRating: AgeRating.ALL,
  };

  get isEditMode(): boolean {
    return this.editShow() !== undefined;
  }

  ngOnInit(): void {
    const show = this.editShow();
    if (show) {
      // Pre-populate form when editing
      this.formData = {
        title: show.title,
        description: show.description,
        genre: show.genre,
        durationMinutes: show.durationMinutes,
        ageRating: show.ageRating,
      };
    }
  }

  onSubmit(isValid: boolean | null): void {
    if (!isValid) return;

    const show = this.editShow();
    if (show) {
      const updated = this.showService.update(show.id, this.formData);
      if (updated) this.saved.emit(updated);
    } else {
      const created = this.showService.create(this.formData);
      this.saved.emit(created);
    }
  }
}