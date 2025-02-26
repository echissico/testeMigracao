import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment-section',
  templateUrl: './payment-section.component.html',
  styleUrls: ['./payment-section.component.css'],
})
export class PaymentSectionComponent {
  constructor(private router: Router) {}

  goToSectionPage() {
    sessionStorage.setItem('accessType', '');
    this.router.navigate(['/sespe/app-payment']);
  }
}
