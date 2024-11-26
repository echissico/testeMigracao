import { Component, OnInit, Input } from '@angular/core';
import {
  faAward,
  faMedal,
  faCheck,
  faCheckCircle,
} from '@fortawesome/free-solid-svg-icons';
import { AuthService } from 'src/app/security/auth.service';
import { AuthenticationResponse } from 'src/app/security/security.model';

import { SupplierModel } from '../supplier.model';
import { SupplierService } from '../supplier.service';

@Component({
  selector: 'pcp-supplier-details',
  templateUrl: './supplier-details.component.html',
})
export class SupplierDetailsComponent implements OnInit {
  @Input() supplier: SupplierModel;
  @Input() showDownload: boolean = false;
  faMedal = faMedal;
  principal: AuthenticationResponse;

  constructor(
    private supplierService: SupplierService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.principal = this.authService.getPrincipal();
  }

  createLink(base64String, fileName) {
    const source = `data:application/pdf;base64,${base64String}`;
    const link = document.createElement('a');
    link.href = source;
    link.download = `${fileName}`;
    link.click();
  }

  downloadPdf(base64String, fileName) {
    this.createLink(base64String, fileName);
  }
}
