// src/app/spinner/spinner.component.ts
import { Component } from '@angular/core';
import { SpinnerService } from '../../services/spinner.service';

@Component({
  selector: 'app-spinner',
  templateUrl: './spinner.component.html',
  styleUrls: ['./spinner.component.css']
})
export class SpinnerComponent {
  loading$ = this.spinnerService.loading$;

  constructor(private spinnerService: SpinnerService) {}
}
