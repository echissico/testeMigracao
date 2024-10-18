import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { NuitDetails } from 'src/app/admin/commom/commom.model';
import { NuitService } from 'src/app/admin/commom/nuit.service';

@Component({
  selector: 'app-citizen-registration-matricula',
  templateUrl: './citizen-registration-matricula.component.html',
  styleUrls: ['./citizen-registration-matricula.component.css']
})
export class CitizenRegistrationMatriculaComponent implements OnInit {

  form: FormGroup;
  showPayment: boolean = false
  hideForm: boolean = true
  categ: any[];
  nuitDetails = {} as NuitDetails;

  constructor(private nuitService: NuitService,) { }

  ngOnInit(): void {
    this.form = new FormGroup({
      nuit: new FormControl(null, Validators.required),
      name: new FormControl(null, Validators.required),
      address: new FormControl(null, Validators.required),
      bi: new FormControl(null, Validators.required),
      entityType: new FormControl(null, Validators.required),
      mark: new FormControl(null, Validators.required),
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
