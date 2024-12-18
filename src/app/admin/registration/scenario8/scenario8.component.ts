import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ServiceRateModel } from '../../rates/rate.model';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-scenario8',
  templateUrl: './scenario8.component.html',
  styleUrls: ['./scenario8.component.css']
})
export class Scenario8Component implements OnInit {

  @Output() showRate = new EventEmitter<boolean>();
  @Input() selectedServiceRate: ServiceRateModel

  form: FormGroup;
  driverForm: boolean = false;
  carForm: boolean = false;

  constructor() { }

  ngOnInit(): void {

    console.log(this.selectedServiceRate);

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

  onClean(){
    this.driverForm = false;
    this.carForm = false;
    this.form.reset()
  }

  goBack(){
    this.showRate.emit(true)
  }

}
