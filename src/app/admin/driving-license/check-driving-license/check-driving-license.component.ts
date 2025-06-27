import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DrivingLicenseDocTypeList } from '../model-and-services/driving-license.model';

@Component({
  selector: 'app-check-driving-license',
  templateUrl: './check-driving-license.component.html',
  styleUrls: ['./check-driving-license.component.css']
})
export class CheckDrivingLicenseComponent implements OnInit {

  readonly documentTypes = DrivingLicenseDocTypeList;

  form: FormGroup;

  activeTab: string = 'personalTab';

  constructor() { }

  ngOnInit(): void {
     this.initForm()
  }

  private initForm(): void {
    this.form = new FormGroup({
      docType: new FormControl(null, [Validators.required]),
      idNumber: new FormControl(null, [Validators.maxLength(20)]),
      birthDate: new FormControl(null)
    });
  }

  onSearchingDrivingLicense(){

  }

}
