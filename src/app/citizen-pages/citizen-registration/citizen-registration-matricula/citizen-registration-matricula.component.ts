import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { CitizenRateService } from '../../citizen-rates/citizen-rates.service';
import { NuitService } from 'src/app/admin/commom/nuit.service';
import { NuitDetails } from 'src/app/admin/commom/commom.model';
import { Location } from '@angular/common';
import {CitizenServiceRateModel } from '../../citizen-rates/citizen-rate.model';

@Component({
  selector: 'app-citizen-registration-matricula',
  templateUrl: './citizen-registration-matricula.component.html',
  styleUrls: ['./citizen-registration-matricula.component.css']
})
export class CitizenRegistrationMatriculaComponent implements OnInit {

  @Output() registrationMatricula = new EventEmitter<any>();
  @Input() selectedServiceRate: CitizenServiceRateModel

  form: FormGroup;
  showPayment: boolean = false
  hideForm: boolean = true
  nuitDetails = {} as NuitDetails;

  constructor(
    private nuitService: NuitService,
    private location: Location

  ) { }

  ngOnInit(): void {
    console.log(this.selectedServiceRate);

    this.form = new FormGroup({
      nuit: new FormControl(null, Validators.required),
      name: new FormControl(null, Validators.required),
      address: new FormControl(null, Validators.required),
      entityType: new FormControl(null, Validators.required),
      chassi: new FormControl(null, Validators.required),
      categoryCode: new FormControl(null, Validators.required),
    });

  }

  submitToParent(){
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
  }


}
