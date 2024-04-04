import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
// import { ToastrService } from 'ngx-toastr';
import { Observable, ReplaySubject } from 'rxjs';
import { AuthService } from 'src/app/auth/auth.service';
import {
  CodeDescriptionModel,
  TerritoryModel,
} from 'src/app/shared/models/shared.model';
import { LookupService } from 'src/app/shared/services/lookup.service';
import { TerritoryService } from 'src/app/shared/services/territory.service';
import { ValidationService } from 'src/app/shared/services/validation.service';
import { NuitService } from 'src/app/statistical-information/services/nuit.service';
import { UserModel } from 'src/app/user/user.model';
import { EnterpriseDocumentModel, EnterpriseModel } from '../enterprise.model';
import { EnterpriseService } from '../enterprise.service';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-pre-register-enterprises',
  templateUrl: './pre-register-enterprises.component.html',
})
export class PreRegisterEnterprisesComponent implements OnInit {
  enterprises: EnterpriseModel[];
  manager: UserModel;
  provinces: Observable<TerritoryModel[]>;
  countries: Observable<TerritoryModel[]>;
  provinceName = '';
  repForm: FormGroup;
  enterpriseForm: FormGroup;
  documentTypes: CodeDescriptionModel[] = [];
  randomDocType = '';
  enterpriseDoc: EnterpriseDocumentModel;
  base64Output: string;
  file: File;

  public nuits = {} as any;
  public nuitsenterprise = {} as any;

  day: Date = new Date();

  enterprisenuit:  String;
  enterpriselicenseNumber:  String;
  enterpriseNameEstablishment:  String;
  enterpriseCommercialName:  String;
  repnuit: any;
  repemail: any;
  rephone: any;
  representativeNone: any;

  showNuit: any;
  showNuitsenterprise: any;

  countryName = '';

  showReport: boolean;

  showManager: boolean = false;
  showNational: boolean = false;
  showForeigner: boolean = false;

  getManager: any;

  // identifier: number = 0;

  constructor(
    private validationService: ValidationService,
    private territoryService: TerritoryService,
    private enterpriseService: EnterpriseService,
    private lookupService: LookupService,
    private toastsService: ToastrService,
    private nuitService: NuitService,
    private router: Router,
    private authService: AuthService
  ) {
    this.enterprises = [];
    this.enterpriseDoc = {} as EnterpriseDocumentModel;
  }

  ngOnInit(): void {


  }

  getRandomElement = (arr: any[]) =>
    arr[Math.floor(Math.random() * arr.length)];

  public downloadReportPDF() {
    let data = document.getElementById('reports');
    html2canvas(data as any).then(canvas => {
        var imgWidth = 208;
        var pageHeight = 245;
        var imgHeight = canvas.height * imgWidth / canvas.width;
        var heightLeft = imgHeight;
        const contentDataURL = canvas.toDataURL('image/png');
        let pdfData = new jsPDF('p', 'mm', 'a4',true);
        pdfData.internal.scaleFactor = 30;
        var position = 0;

        while (heightLeft >= 0) {
          position = heightLeft - imgHeight;

          pdfData.addImage(contentDataURL, 'PDF', 0, position, imgWidth, imgHeight)
          pdfData.addPage();
          heightLeft -= pageHeight;
        }
        pdfData.save(`MRNT_PRE_REGISTO.pdf`);
      });





    }

  onSubmit() {
    // if(this.showNational == true){
    //   this.getManager = 961;
    //   this.identifier = this.repForm.get('repNuit').value;
    // }else{
    //   this.getManager = this.repForm.get('repCountryId').value;
    //   this.identifier = 920220000 + Math.floor((Math.random() * 1000) + 1);
    // }

    this.enterpriseService
      .preRegisterEnterprises({
        enterprises: this.enterprises,
        representative: {
          nuit: this.repForm.get('repNuit').value,
          name: this.repForm.get('repName').value,
          email: this.repForm.get('repEmail').value,
          phone: this.repForm.get('repPhone').value,
          countryId: this.getManager,
        },
      })
      .subscribe({
        next: (data) => {

         // this.repForm.reset();
          this.enterprises = [];
          // this.generateReport();
          this.showReport = true;
          // this.downloadReportPDF();
          this.toastsService.success('Pré-registo efectuado com sucesso');
          //this.router.navigate(['/']);
        },


        error: (error) => { },
      }
      );

      this.repnuit = this.repForm.get('repNuit').value;
      this.repemail = this.repForm.get('repEmail').value;
      this.rephone = this.repForm.get('repPhone').value;
      this.representativeNone = this.repForm.get('repName').value

      this.enterpriseForm.reset();
      this.repForm.reset();
      this.enterprises.splice;


      //  this.showNuit = "";
      // this.showNuitsenterprise = "";



  }


  // public generateReport(){
  //   this.enterpriseService.generateReport(this.repForm.get('repNuit').value).subscribe(
  //     file => {
  //       const report: Blob = new Blob([file], { type: 'application/pdf' });
  //       const url = window.URL.createObjectURL(report);
  //       window.open(url);
  //     },
  //     error => console.log(error)
  //   );
  // }



  onNuitChange(event) {

    const regex = new RegExp('^[0-9]{9}$');
    const nuit = event.target.value.trim();
    if (regex.test(nuit)) {
      this.nuitService.getNuit(nuit).subscribe(
        (res) => {
          this.nuits = res;

          if(this.nuits.normalizedName == null){
            // this.showNuit = this.nuits.names;
            this.showNuit = this.nuits.names + " " + this.nuits.surname;
            this.repForm.get('repName').setValue(this.showNuit);
          }

          if(this.nuits.names == null){
            this.showNuit = this.nuits.normalizedName;
            this.repForm.get('repName').setValue(this.showNuit);
          }


          console.log(res)
        },
        (error) => console.log(error)
      );
    }
  }

  onNuitEnterpriseChange(event) {

    const regex = new RegExp('^[0-9]{9}$');
    const nuit = event.target.value.trim();
    if (regex.test(nuit)) {
      this.nuitService.getNuit(nuit).subscribe(
        (res) => {
          this.nuitsenterprise = res;

          if(this.nuitsenterprise.normalizedName == null){
            this.showNuitsenterprise = this.nuitsenterprise.names;
            this.showNuitsenterprise = this.nuitsenterprise.names + " " + this.nuitsenterprise.surname;
            this.enterpriseForm.get('commercialName').setValue(this.showNuitsenterprise);
          }

          if(this.nuitsenterprise.names == null){
            this.showNuitsenterprise = this.nuitsenterprise.normalizedName;
            this.enterpriseForm.get('commercialName').setValue(this.showNuitsenterprise);
          }

          console.log(res)
        },
        (error) => console.log(error)
      );
    }
  }
}
