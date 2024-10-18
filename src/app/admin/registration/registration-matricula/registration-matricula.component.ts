import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { RateService } from '../../rates/rates.service';
import { NuitService } from '../../commom/nuit.service';
import { NuitDetails } from '../../commom/commom.model';
import { Location } from '@angular/common';

@Component({
  selector: 'app-registration-matricula',
  templateUrl: './registration-matricula.component.html',
  styleUrls: ['./registration-matricula.component.css']
})
export class RegistrationMatriculaComponent implements OnInit {

  @Output() registrationMatricula = new EventEmitter<any>();
  form: FormGroup;
  showPayment: boolean = false
  hideForm: boolean = true
  categ: any[];
  nuitDetails = {} as NuitDetails;

  constructor(
    private rate: RateService,
    private nuitService: NuitService,
    private location: Location

  ) { }

  ngOnInit(): void {

    this.rate.getCategoryMatr().subscribe(
      (response)=>{
        this.categ = response
        //console.log(this.categ);

      }
    )

    this.form = new FormGroup({
      nuit: new FormControl(null, Validators.required),
      name: new FormControl(null, Validators.required),
      address: new FormControl(null, Validators.required),
      entityType: new FormControl(null, Validators.required),
      chassi: new FormControl(null, Validators.required),
      licensePlate: new FormControl(null, Validators.required),
    });



  }

  onPayment(){
    this.registrationMatricula.emit(this.form.value)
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
        }
      )
    }else{

    }
  }


  goBack(){
    this.location.back()
    let registration = {
      "nuit":"number",
      "name":"",
      "address":"string",
      "entityType":"singular ou colectivo",
      "chassi":"string",
      "modelIndicator":"Codigo da categoria | string",
      "licensePlate":"string",
      "vehicleModel":"string",
      "brand":"string",
      "owner":"user_id",
    }
  }


}
