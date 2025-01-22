import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CitizenScenario8Service } from './citizen-model-and-service-scenario8/citizen-scenario8.service';
import { CitizenServiceRateModel } from '../../citizen-rates/citizen-rate.model';

@Component({
  selector: 'app-citizen-scenario8',
  templateUrl: './citizen-scenario8.component.html',
  styleUrls: ['./citizen-scenario8.component.css']
})
export class CitizenScenario8Component implements OnInit {

  @Output() scenario8 = new EventEmitter<any>();
  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: CitizenServiceRateModel

  form: FormGroup;
  driverForm: boolean = false;
  carForm: boolean = false;

  constructor(
    private scenario8Service: CitizenScenario8Service
  ) { }

  ngOnInit(): void {
    this.form = new FormGroup({
      typeForm: new FormControl(null, Validators.required),
    });

  }




  onChangeTypeForm(){
    switch (this.form.get('typeForm').value) {
      case "driverForm":
          this.driverForm = true;
          this.carForm = false;
        break;
      case "carForm":
        this.driverForm = false;
        this.carForm = true;
        break;
      default:
        break;
    }
  }

  submitToParent(){
    this.scenario8Service.setScenario8(this.form.value)
    this.scenario8.emit(this.form.value)
  }

  onClean(){
    this.driverForm = false;
    this.carForm = false;
    this.form.reset()
  }

  goBack(){
    this.showRate.emit(true)
  }

}
