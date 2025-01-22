import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Scenario9Service } from './citizen-model-and-service-scenario9/citizen-scenario9.service';
import { CitizenServiceRateModel } from '../../citizen-rates/citizen-rate.model';

@Component({
  selector: 'app-citizen-scenario9',
  templateUrl: './citizen-scenario9.component.html',
  styleUrls: ['./citizen-scenario9.component.css']
})
export class CitizenScenario9Component implements OnInit {

  @Output() scenario9 = new EventEmitter<any>();
  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: CitizenServiceRateModel

  form: FormGroup;
  driverForm: boolean = false;
  carForm: boolean = false;

  constructor(
    private scenario9Service: Scenario9Service
  ) { }

  ngOnInit(): void {
    this.onInitForm()
  }


  onInitForm(){
    if(this.scenario9Service.getScenario9()!=null){
      this.form = new FormGroup({
        licenseNumber: new FormControl(this.scenario9Service.getScenario9()?.licenseNumber, Validators.required),
        name: new FormControl(this.scenario9Service.getScenario9()?.name, Validators.required),
      });
    }else{
      this.form = new FormGroup({
        name: new FormControl(null, Validators.required),
        licenseNumber: new FormControl(null, Validators.required),
      });
    }
  }


  submitToParent(){
    this.scenario9Service.setScenario9(this.form.value)
    this.scenario9.emit(this.form.value)
  }

  onClean(){
    this.form.reset()
  }

  goBack(){
    this.showRate.emit(true)
  }


}
