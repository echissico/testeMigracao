import { Component, OnInit } from '@angular/core';
import { SpinnerService } from '../../services/spinner.service';

@Component({
  selector: 'pcp-spinner',
  templateUrl: './spinner.component.html'
})
export class SpinnerComponent implements OnInit {

  loading$ = this.spinner.loading$;

  constructor(public spinner: SpinnerService) { }

  ngOnInit(): void {
  }

}
