import { Component, input, output } from '@angular/core';
import { Show } from '../../models/show.model';

@Component({
  selector: 'app-show-detail',
  standalone: true,
  templateUrl: './show-detail.html',
  styleUrl: './show-detail.css',
})
export class ShowDetail {

  // Signal input — AppComponent passes the selected show down.
  readonly show = input<Show | undefined>(undefined);

  // Output events
  readonly backRequested  = output<void>();   // user clicked Back → go to list
  readonly editRequested  = output<Show>();   // user clicked Edit → go to form in edit mode
}