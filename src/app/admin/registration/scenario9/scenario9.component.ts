import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Scenario9Service } from './model-and-service-scenario9/scenario9.service';
import { ServiceRateModel } from '../../rates/rate.model';

@Component({
  selector: 'app-scenario9',
  templateUrl: './scenario9.component.html',
  styleUrls: ['./scenario9.component.css']
})
export class Scenario9Component implements OnInit {

  @Output() scenario9 = new EventEmitter<any>();
  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: ServiceRateModel

  form: FormGroup;
  driverForm: boolean = false;
  carForm: boolean = false;

  constructor(
    private scenario9Service: Scenario9Service
  ) { }

  ngOnInit(): void {
    this.form = new FormGroup({
      name: new FormControl(null, Validators.required),
      licenseNumber: new FormControl(null, Validators.required),
    });

  }


  submitToParent(){
    this.scenario9Service.setScenario8(this.form.value)
    this.scenario9.emit(this.form.value)
  }

  onClean(){
    this.form.reset()
  }

  goBack(){
    this.showRate.emit(true)
  }


}
