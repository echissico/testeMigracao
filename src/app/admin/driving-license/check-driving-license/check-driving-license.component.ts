import {Component, ElementRef, Input, OnInit, ViewChild} from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DrivingLicenseDocTypeList, MoztisDriverDTO } from '../model-and-services/moztis-driving-license.model';
import { MoztisDriverLicenseService } from '../model-and-services/moztis-driver-license.service';
import { UtilsService } from 'src/app/shared/services/utils.service';

@Component({
  selector: 'app-check-driving-license',
  templateUrl: './check-driving-license.component.html',
  styleUrls: ['./check-driving-license.component.css']
})
export class CheckDrivingLicenseComponent implements OnInit {

  readonly documentTypes = DrivingLicenseDocTypeList;
  @ViewChild('resultCard') resultCard!: ElementRef;

  form: FormGroup;
  loading = false;
  moztisDriver = {} as MoztisDriverDTO;

  constructor(
    private moztisDriverLicenseService: MoztisDriverLicenseService,
    private alert: UtilsService,
  ) { }

  ngOnInit(): void {
     this.initForm();
  }

  private initForm(): void {
    this.form = new FormGroup({
      docType: new FormControl(null, [Validators.required]),
      idNumber: new FormControl(null, [Validators.required, Validators.maxLength(20)]),
    });
  }

  onSearchingDrivingLicense(){
    this.moztisDriver = {} as MoztisDriverDTO;
    this.moztisDriverLicenseService.findByDriverLicenseNumber(this.form.get('idNumber')?.value, this.form.get('docType')?.value).subscribe(
      (response) => {
        this.moztisDriver = response;
        console.log(this.moztisDriver);
        this.loading = false;

        setTimeout(() => {
          this.resultCard?.nativeElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        });
      },
      (error) => {
        console.error(error);
        // this.alert.showError(error?.error?.rawMessage)
      }
    );

  }

  clean(){
    this.moztisDriver = {} as MoztisDriverDTO;
    this.form.reset();
  }

  isInvalid(controlName: string): boolean {
    const c = this.form.get(controlName);
    return !!(c && c.invalid && c.touched);
  }
}
