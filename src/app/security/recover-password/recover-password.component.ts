import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-recover-password',
  templateUrl: './recover-password.component.html',
  styleUrls: ['./recover-password.component.css']
})
export class RecoverPasswordComponent implements OnInit {
  recoverForm: FormGroup;

  constructor(
    private authService: AuthService,
    private utils: UtilsService,
  ) { }

  ngOnInit(): void {
    this.recoverForm = new FormGroup({
      username: new FormControl('', Validators.minLength(9)),
    });
  }

  validateFields(): boolean {
    return (
      this.recoverForm.get('username').valid
    );
  }
  recover(){

    let nuit = this.recoverForm.get('username').value;

    this.authService.recover(nuit).subscribe(
      (message) => {
        this.utils.giveFeedack(message);
      },
      (error)=>this.utils.showError(error)
    )

  }

}
