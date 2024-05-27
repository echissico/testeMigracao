import { Principal } from 'src/app/user/user.model';
import { Component, OnInit, TemplateRef } from '@angular/core';
import { UserModel } from '../user.model';
import { UserService } from '../user.service';
import { PagerService } from 'src/app/shared/pager/pager.service';
import { NgIfContext } from '@angular/common';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/auth/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-list-users',
  templateUrl: './list-users.component.html',
})
export class ListUsersComponent implements OnInit {

  users: UserModel[] = [];
  userForm: FormGroup;
  principal: UserModel;

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private toastsService: ToastrService,

  ) {}

  ngOnInit(): void {
    this.principal = this.authService.getPrincipal();
    this.userService.getAllByOrganic(this.principal?.organicUnit?.code).subscribe((response) => {
      this.users = response;
    });
    this.onInitForm()
  }

  onInitForm(){
    this.userForm = new FormGroup({
      name: new FormControl(null),
      username: new FormControl(null),
      organicCode: new FormControl(null),
      organicDescription: new FormControl(null),
    });
  }

  searchUser(){

    let
    name=this.userForm.get('name').value,
    username=this.userForm.get('username').value,
    organicCode=this.userForm.get('organicCode').value,
    organicDescription=this.userForm.get('organicDescription').value;

    if(name==null || name=="" ){name=null}
    if(username==null || username=="" ){username=null}
    if(organicCode==null || organicCode=="" ){organicCode=null}
    if(organicDescription==null || organicDescription=="" ){organicDescription=null}

    this.userService.getAllByNameAndUsernameAndOrganicUnit(name, username, organicCode, organicDescription)
      .subscribe({
        next: (data) => {
          // this.toastsService.success('Conta criada com sucesso');
          console.log(data);
          this.users = data

        },
        error: (error) => {this.toastsService.error(error)},
      });

  }


  onSubmit(){

  }
}
