import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProfileService } from 'src/app/shared/services/profile.service';
import { UserService } from '../user.service';
import { UserModel } from '../user.model';
import { ToastrService } from 'ngx-toastr';
import { Location } from '@angular/common';
import { AuthService } from 'src/app/auth/auth.service';

@Component({
  selector: 'app-detail-user',
  templateUrl: './detail-user.component.html',
  styleUrls: ['./detail-user.component.css']
})
export class DetailUserComponent implements OnInit{

  user = {} as UserModel;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastsService: ToastrService,
    private userService: UserService,
    private authService: AuthService,
    private profileService: ProfileService,
    private location: Location,
  ) {}


  ngOnInit(): void {

    this.user.username = this.route.snapshot.params['username'];

    if (this.user?.username) {
      this.userService
        .getUserByUsername(this.user.username).subscribe(
          (response)=>{
            this.user = response
          },
          (error)=>{
            this.toastsService.error(error)
          }
        )
    }
  }

  goBack() {
    this.location.back();
  }



}
