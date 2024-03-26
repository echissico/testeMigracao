import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { CodeDescriptionModel } from 'src/app/shared/models/shared.model';
import { LookupService } from 'src/app/shared/services/lookup.service';
import { EnterpriseClassificationModel } from '../settings.model';
import { SettingsService } from '../settings.service';

@Component({
  selector: 'app-enterprise-category',
  templateUrl: './enterprise-category.component.html',
  styleUrls: ['./enterprise-category.component.css']
})
export class EnterpriseCategoryComponent implements OnInit {
  categorys: Observable<CodeDescriptionModel[]>;
  constructor(
    private lookupService: LookupService,
  ) { }

  ngOnInit(): void {
    this.categorys = this.lookupService.getAllEnterpriseCategories();
    
  }

}
