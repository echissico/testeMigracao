import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { EnterpriseModel, ReveneuModel } from '../models/revenue.model';
import { EnterpriseService } from '../services/enterprise.service';
import { RevenueService } from '../services/revenue.service';

@Component({
  selector: 'app-edit-reveneu',
  templateUrl: './edit-reveneu.component.html',
  styleUrls: ['./edit-reveneu.component.css']
})
export class EditReveneuComponent implements OnInit {
  public revenues: ReveneuModel[];
  public enterprises: EnterpriseModel[];


  constructor(private revenueService: RevenueService, private enterpriseService: EnterpriseService, private toastrService: ToastrService) { }

  ngOnInit(): void {
    this.getAllRevenues();
    this.getAllEnterprise();
  }

   public getAllRevenues(): void {
  //  this.revenueService.getAllRevenue().subscribe(
  //      (response: ReveneuModel[]) => {
  //        this.revenues = response;
  //        console.log(this.revenues);
  //      },
  //      (error: HttpErrorResponse) => {
  //        alert(error.message);
  //      }
  //    );
   }

  public onAddRevenue(editForm: NgForm): void{
    document.getElementById('add-form-reveneu').click();
    this.revenueService.addRevenue(editForm.value).subscribe(
      (response: ReveneuModel) => {
        console.log(response);
        // console.log("Adicionado Com sucesso");
        this.toastrService.success('Receitas registadas com sucesso');
        this.getAllRevenues();
        editForm.reset();
      },
      (error: HttpErrorResponse) => {
        alert(error.message);
        editForm.reset();
      }
    );
  }

  public getAllEnterprise(): void {
    this.enterpriseService.getAllEnterprise().subscribe(
        (response: EnterpriseModel[]) => {
          this.enterprises = response;
          console.log(this.enterprises);
        },
        (error: HttpErrorResponse) => {
          alert(error.message);
        }
      );
    }

     changeNuit(e){
      
       console.log(e.target.value);
    //   //this.enterprises.find(nuit);
     }


}
