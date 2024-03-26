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
    this.showReport = false;
    this.provinces = this.territoryService.getProvinces();
    this.countries = this.territoryService.getCountries();
    this.documentTypes = this.lookupService.getDocumentTypes();
    this.randomDocType = this.getRandomElement(this.documentTypes).code;

    this.nuits.entityName;
    this.nuitsenterprise.entityName;

    // this.identifier = 920220000 + Math.floor((Math.random() * 1000) + 1); 

    this.enterpriseForm = new FormGroup({
      nuit: new FormControl(null, [
        Validators.required,
        this.validationService.invalidNuit
      ]),
      commercialName: new FormControl(null, Validators.required),
      nameEstablishment: new FormControl(null),
      licenseNumber: new FormControl(null, [
        Validators.required,
        Validators.minLength(14),
      ]),
      provinceId: new FormControl(null, Validators.required),
      // documentType: new FormControl({
      //   value: this.randomDocType,
      //   disabled: true,
      // }),
      // file: new FormControl(null, Validators.required),
    });

    this.repForm = new FormGroup({
      repNuit: new FormControl(null, [
        Validators.required,
        this.validationService.invalidNuit,
      ]),
      repName: new FormControl(this.nuits.entityName, Validators.required),
      repEmail: new FormControl(null, [Validators.required, Validators.email]),
      repPhone: new FormControl(null, Validators.required),
      repCountryId: new FormControl(null, Validators.required),
    });

    
  }

  setFile(e) {
    this.file = (e.target as HTMLInputElement).files[0];
    this.convertFile(this.file).subscribe((base64) => {
      this.base64Output = base64;
    });
  }

  convertFile(file: File): Observable<string> {
    const result = new ReplaySubject<string>(1);
    const reader = new FileReader();
    reader.readAsBinaryString(file);
    reader.onload = (event) =>
      result.next(btoa(event.target.result.toString()));
    return result;
  }

  onNational(){
    this.showManager = true;
    this.showNational = true;
    this.showForeigner = false;
  }

  onForeigner(){
    this.showManager = true;
    this.showNational = false;
    this.showForeigner = true;
  }

  onAddEnterprise() {
    const isInTheList = this.enterprises.find((e) => {
      if (e.licenseNumber === this.enterpriseForm.get('licenseNumber').value) {
        return true;
      }
      return false;
    });

    if (isInTheList) {
      this.toastsService.warning(
        'Empreendimento com o número de Alvará inserido já foi adicionado'
      );
    } else {
      // let documents: EnterpriseDocumentModel[] = [];
      // documents.push({
      //   fileName: this.file.name,
      //   type: this.enterpriseForm.get('documentType').value,
      //   content: this.base64Output, })
      
      ;
      this.enterprises.push({
        nuit: this.enterpriseForm.get('nuit').value,
        commercialName: this.enterpriseForm.get('commercialName').value,
        licenseNumber: this.enterpriseForm.get('licenseNumber').value,
        nameEstablishment: this.enterpriseForm.get('nameEstablishment').value,
        provinceId: this.enterpriseForm.get('provinceId').value,
        provinceName: this.provinceName,
      // documentType: this.randomDocType,
     //   documents: documents,
      });

      this.enterprisenuit = this.enterpriseForm.get('nuit').value;
      this.enterpriselicenseNumber = this.enterpriseForm.get('licenseNumber').value
      this.enterpriseNameEstablishment = this.enterpriseForm.get('nameEstablishment').value
      this.enterpriseCommercialName =  this.enterpriseForm.get('commercialName').value;
      this.enterpriseForm.reset();
    //  this.enterpriseForm.get('documentType').setValue(this.getRandomElement(this.documentTypes).code);

       
      this.base64Output = '';

    
    }

    
  }
  setProvinceName(e) {
    this.provinceName = e.target.selectedOptions[0].text;
  }

  setCountryName(e) {
    this.countryName = e.target.selectedOptions[0].text;
  }
  onRemoveEnterprise(index: any) {
    this.enterprises.splice(index, 1);
  }

  onCancel() {
    // this.router.navigate(['/pre-registo'])
    // .then(() => {
    //   this.router.navigate(['path/to'])
    // });
    window.location.reload();
  }

  onValidateRepForm(field: string) {
    return this.validationService.showValidationMessage(this.repForm, field);
  }

  getRepFormErrorMessages(field: string) {
    return this.validationService.getErrorMessage(this.repForm, field);
  }

  onValidateEnterpriseForm(field: string) {
    return this.validationService.showValidationMessage(
      this.enterpriseForm,
      field
    );
  }
  getEnterpriseFormErrorMessages(field: string) {
    return this.validationService.getErrorMessage(this.enterpriseForm, field);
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
