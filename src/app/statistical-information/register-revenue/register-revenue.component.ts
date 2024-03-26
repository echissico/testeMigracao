import { HttpErrorResponse } from '@angular/common/http';
import { Component, Injectable, OnInit } from '@angular/core';
import { FormControl, FormGroup, NgForm, Validators } from '@angular/forms';
// import { ToastrService } from 'ngx-toastr';
import { EnterpriseBankModel, RegisterReveneuForeignModel, RegisterReveneuNationalModel, ReveneuModel } from '../models/revenue.model';
import { RevenueService } from '../services/revenue.service';
import { CountriesModel } from '../models/countries.model';
import { AuthService } from 'src/app/auth/auth.service';
import { Principal } from 'src/app/user/user.model';
import { EnterpriseService } from 'src/app/enterprise/enterprise.service';
import { EnterpriseModel } from 'src/app/enterprise/enterprise.model';
import { LookupService } from 'src/app/shared/services/lookup.service';
import { CodeDescriptionModel } from 'src/app/shared/models/shared.model';
import { Observable } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root', // just before your class
})
@Component({
  selector: 'app-register-revenue',
  templateUrl: './register-revenue.component.html', 
})
export class RegisterRevenueComponent implements OnInit {
  revenueNational: RegisterReveneuNationalModel[] = [];
  revenueForeign: RegisterReveneuForeignModel[] = [];
  revenueForm: FormGroup;
  public revenues: ReveneuModel[] = [];
  // public enterprises: EnterpriseModel[] = [];

  enterprises: EnterpriseModel[];

  public countries: CountriesModel[];
  showNationalBanktotal: boolean = false;
  showNationalForeignertotal: boolean = false;
  showtotal: boolean = false;
  types: CodeDescriptionModel[] = [];

  principal: Principal;

  identerprises: number;

  banks: any;

  teste: number;

  public enterpriseBank: EnterpriseBankModel;

  dateSent;
  dateReceived;
  todaysdate;
  

  constructor(
    private lookupService: LookupService,
    private revenueService: RevenueService,
    private enterpriseService: EnterpriseService,
    private toastrService: ToastrService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // this.getAllRevenues();
    // this.getAllEnterprise();
    // this.getAllCountries();
    this.types = this.lookupService.getRevenueType();

    this.principal = this.authService.getPrincipal();

    this.todaysdate=new Date().getFullYear()+'-'+('0' + (new Date().getMonth() + 1)).slice(-2);
    console.log(this.todaysdate)

    if (this.principal.roleCode === 203) {
      this.enterpriseService
        .findEnterprisesByRepresentative(this.principal.username)
        .subscribe((response) => {
          this.enterprises = response;
        });
    } else {
      if (this.principal.accessLevel == 'PROVINCIAL') {
        this.enterpriseService
          .findEnterprisesByProvince(this.principal.provinceId)
          .subscribe((response) => {
            this.enterprises = response;
          });
      } else {
        this.enterpriseService.findAllEnterprises({}).subscribe((response) => {
          this.enterprises = response;
        });
      }
    }
    
    
    this.revenueForm = new FormGroup({
      enterpriseId: new FormControl(null, Validators.required),
      month: new FormControl(null, Validators.required),
      revenue_type: new FormControl(null),
      country_id: new FormControl(null, Validators.required),
      foreign_bank: new FormControl(null, Validators.required),
      value: new FormControl(null, Validators.required),
      foreignervalue: new FormControl(null, Validators.required),
      banks: new FormControl(null, Validators.required),
      cateringRevenue: new FormControl(null, Validators.required),
    });
  }

  showTotalRevenue(){
    this.showtotal = true;
  }

  changeDate(){
    this.dateSent=new Date(this.dateSent).getFullYear()+'-'+('0' + new Date(this.dateSent).getMonth()).slice(-2)+'-'+('0' + new Date().getDate()).slice(-2);
     
    console.log(this.dateSent)
    this.dateReceived=this.dateSent
    
    
  }
  // showAddRevenue() {
  //   if (
  //     this.revenueForm.get('revenue_type').value &&
  //     this.revenueForm.get('foreign_bank').value &&
  //     this.revenueForm.get('foreignervalue').value
  //   ) {
  //     this.revenuePayment.push({
  //       enterpriseId: this.revenueForm.get('enterpriseId').value,
  //       month: this.revenueForm.get('month').value,
  //       revenue_type: this.revenueForm.get('revenue_type').value,
  //       country_id: this.revenueForm.get('country_id').value,
  //       foreign_bank: this.revenueForm.get('foreign_bank').value,
  //       foreignervalue: this.revenueForm.get('foreignervalue').value,
  //       banks: this.revenueForm.get('banks').value,

  //       countryId: String;
  //       bankId: number;
  //       month: String;
  //       value: number;

  //     });

  //     this.showNationalForeignertotal = true;

  //     this.revenueForm.get('revenue_type').setValue(null);
  //     this.revenueForm.get('foreign_bank').setValue(null);
  //     this.revenueForm.get('country_id').setValue(null);
  //     this.revenueForm.get('value').setValue(null);
  //   }
  // }

  showAddRevenueForeigner() {
    if (
      this.revenueForm.get('revenue_type').value &&
      this.revenueForm.get('foreign_bank').value &&
      this.revenueForm.get('foreignervalue').value
    ) {
      this.revenueForeign.push({
        enterpriseId: this.revenueForm.get('enterpriseId').value,
        month: this.revenueForm.get('month').value,
        revenue_type: this.revenueForm.get('revenue_type').value,
        country_id: this.revenueForm.get('country_id').value,
        foreign_bank: this.revenueForm.get('foreign_bank').value,
        foreignervalue: this.revenueForm.get('foreignervalue').value,
        banks: this.revenueForm.get('banks').value,

      });

      this.showNationalForeignertotal = true;

      this.revenueForm.get('revenue_type').setValue(null);
      this.revenueForm.get('foreign_bank').setValue(null);
      this.revenueForm.get('country_id').setValue(null);
      this.revenueForm.get('value').setValue(null);
    }
  }

  getSumRevenueForeigner() {
    let sum: number = 0;
    this.revenueForeign.forEach((a=> sum += a.foreignervalue));
    return sum;
  }

  showAddRevenueNational() {
    if (
      this.revenueForm.get('revenue_type').value &&
      this.revenueForm.get('banks').value &&
      this.revenueForm.get('value').value
    ) {
      this.revenueNational.push({
        enterpriseId: this.revenueForm.get('enterpriseId').value,
        month: this.revenueForm.get('month').value,
        revenue_type: this.revenueForm.get('revenue_type').value,
        country_id: this.revenueForm.get('country_id').value,
        foreign_bank: this.revenueForm.get('foreign_bank').value,
        value: this.revenueForm.get('value').value,
        banks: this.revenueForm.get('banks').value,
      });

      this.showNationalBanktotal = true

      this.revenueForm.get('revenue_type').setValue(null);
      this.revenueForm.get('banks').setValue(null);
      this.revenueForm.get('value').setValue(null);
    }
  }

  getSumRevenueNational() {
    let sum: number = 0;
    this.revenueNational.forEach((a=> sum += a.value));
    return sum;
  }

  getSumTotalRevenue() {
    let sumNational: number = 0;
    let sumForeign: number = 0;
    let total: number = 0;
    this.revenueNational.forEach((a=> sumNational += a.value));
    this.revenueForeign.forEach((a=> sumForeign += a.foreignervalue));
    total = sumNational + sumForeign;
    return total;
  }

  // public getAllRevenues(): void {
  //   this.revenueService.getAllRevenue().subscribe(
  //     (response: ReveneuModel[]) => {
  //       this.revenues = response;
  //       console.log(this.revenues);
  //     },
  //     (error: HttpErrorResponse) => {
  //       alert(error.message);
  //     }
  //   );
  // }

  public getAllCountries(): void {
    this.revenueService.getCountries().subscribe(
      (response: CountriesModel[]) => {
        this.countries = response;
        console.log(this.countries);
      },
      (error: HttpErrorResponse) => {
        alert(error.message);
      }
    );
  }

  // public onAddRevenue(addForm: NgForm): void{
  //   document.getElementById('add-form-reveneu').click();
  //   this.revenueService.addRevenue(addForm.value).subscribe(
  //     (response: ReveneuModel) => {
  //       console.log(response);
  //       // console.log("Adicionado Com sucesso");
  //       this.toastrService.success('Receitas registadas com sucesso');
  //       this.getAllRevenues();
  //       addForm.reset();
  //     },
  //     (error: HttpErrorResponse) => {
  //       alert(error.message);
  //       addForm.reset();
  //     }
  //   );
  // }

  changeNuit(e) {
    console.log(e.target.value);
    //   //this.enterprises.find(nuit);
    this.enterpriseService.findEnterprise(e.target.value) .subscribe((response) => {
      this.identerprises = response.id;
      this.banks = response.banks;
    });
    console.log(this.banks.bankName);
  }

  onSubmit() {
    console.log(this.revenueForm);
    this.revenueService
      .addRevenue({
        revenueStats: {
          enterpriseId: this.revenueForm.get('enterpriseId').value,
          month: this.revenueForm.get('month').value,
          revenueType: this.revenueForm.get('revenue_type').value,
        },
        revenuePayment: {
          countryId: this.revenueForm.get('country_id').value,
          // foreign_bank: this.revenueForm.get('foreign_bank').value,
          bankId: this.revenueForm.get('banks').value,
          month: this.revenueForm.get('month').value,
          value: this.revenueForm.get('value').value,
        },
      })
      .subscribe(
        (data) => {
          this.revenueForm.reset();
          this.toastrService.success('Pagamentos registado com sucesso');
          //this.router.navigate(['/']);
        },
        (error) =>
          this.toastrService.error('Pagamentos não registado -- ERROR')
      );
  }
}
