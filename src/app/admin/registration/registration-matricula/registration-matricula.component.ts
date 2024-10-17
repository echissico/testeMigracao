import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { RateService } from '../../rates/rates.service';
import { NuitService } from '../../commom/nuit.service';
import { NuitDetails } from '../../commom/commom.model';

@Component({
  selector: 'app-registration-matricula',
  templateUrl: './registration-matricula.component.html',
  styleUrls: ['./registration-matricula.component.css']
})
export class RegistrationMatriculaComponent implements OnInit {

  form: FormGroup;
  showPayment: boolean = false
  hideForm: boolean = true
  categ: any[];
  nuitDetails = {} as NuitDetails;

  constructor(
    private rate: RateService,
    private nuitService: NuitService,

  ) { }

  ngOnInit(): void {

    this.rate.getCategoryMatr().subscribe(
      (response)=>{
        this.categ = response
        console.log(this.categ);

      }
    )

    this.form = new FormGroup({
      nuit: new FormControl(null, Validators.required),
      name: new FormControl(null, Validators.required),
      address: new FormControl(null, Validators.required),
      bi: new FormControl(null, Validators.required),
      entityType: new FormControl(null, Validators.required),
      categ: new FormControl(null, Validators.required),
      modelIndicator: new FormControl(null, Validators.required),
      model: new FormControl(null, Validators.required),
      chassis: new FormControl(null, Validators.required),
      vehicleClass: new FormControl(null, Validators.required),
      email: new FormControl(null, [Validators.required, Validators.email]),
    });



  }

  onPayment(){
    this.showPayment = true
    this.hideForm = false
  }

  getNuitDetails(){
    let nuit: string = this.form.get('nuit').value
    if(nuit.length==9){
      this.nuitService.getNuitDetails(nuit).subscribe(
        (response)=>{
          this.nuitDetails = response;
          this.form.controls.name.setValue(this.nuitDetails?.taxpayer?.firstName);
          Number(nuit.substring(0,1))>=4? this.form.controls.entityType.setValue('COLECTIVO'):
          this.form.controls.entityType.setValue('SINGULAR');
          let addressLocal = this.nuitDetails?.address?.neighbourhood+","+this.nuitDetails?.address?.neighbourhood+","+this.nuitDetails?.address?.neighbourhood;
          this.form.controls.address.setValue(addressLocal)

        }
      )
    }
  }

}
