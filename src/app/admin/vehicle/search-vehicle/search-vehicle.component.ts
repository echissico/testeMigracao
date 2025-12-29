import { Component, OnInit } from '@angular/core';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MoztisVehicleDTO } from '../model-and-services/moztis-vehicle.model';
import { MoztisVehicleService } from '../model-and-services/moztis-vehicle.service';

@Component({
  selector: 'app-search-vehicle',
  templateUrl: './search-vehicle.component.html',
  styleUrls: ['./search-vehicle.component.css'],
})
export class SearchVehicleComponent implements OnInit {
  form: FormGroup;
  readonly searchTypes = ['Matrícula', 'Chassi', 'Motor'];
  activeTab: string = 'importerTab';
  loading: boolean = false;
  moztisVehicle = {} as MoztisVehicleDTO;

  constructor(
    private moztisVehicleService: MoztisVehicleService,
    private alert: UtilsService
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.form = new FormGroup({
      searchType: new FormControl(null, [Validators.required]),
      idNumber: new FormControl(null, [
        Validators.required,
        Validators.maxLength(20),
      ]),
    });
  }

  onSearchingVehicle(): void {
    this.moztisVehicle = {} as MoztisVehicleDTO;
    this.moztisVehicleService
      .searchVehicle(
        this.form.get('idNumber')?.value,
        this.form.get('idNumber')?.value,
        this.form.get('idNumber')?.value
      )
      .subscribe(
        (response) => {
          this.moztisVehicle = response;
          console.log(this.moztisVehicle);
        },
        (error) => {
          console.error(error);
        }
      );
  }

  clean() {
    this.moztisVehicle = {} as MoztisVehicleDTO;
    this.form.reset();
  }
}
