import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/security/auth.service';
import { AuthenticationResponse } from 'src/app/security/security.model';
import { AlertService } from 'src/app/shared/components/alert/alert.service';
import { UtilsService } from 'src/app/shared/services/utils.service';
import { UserFilter, UserModel, UserPage } from './user.model';
import { UserService } from './user.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
})
export class UsersComponent implements OnInit {
  page: UserPage;
  users: UserModel[] = [];
  filter: UserFilter;
  maxSize = 15;
  currentPage = 1;
  principal: AuthenticationResponse;

  constructor(
    private authService: AuthService,
    private alertService: AlertService,
    private userService: UserService,
    private utils: UtilsService
  ) {
    this.filter = {} as UserFilter;
    this.page = {} as UserPage;
  }

  onSearch() {
    this.currentPage = 1;
    this.filter.page = null;
    this.utils.checkFilter(this.filter);
    this.searchUsers();
  }

  onPageChange(event: any): void {
    this.filter.page = event.page - 1;
    this.searchUsers();
  }

  searchUsers(): void {
    if (this.principal.provinceCode != '1100000000') {
      this.filter.provinceId = this.principal.provinceId;
    }
    this.filter.enabled = true;
    this.filter.validated = true;
    this.userService
      .findUsers(this.utils.cleanFilter(this.filter))
      .subscribe((response) => {
        this.utils.checkResponse(response.content, 'utilizador');
        this.page = response;
        this.users = response.content;
      });
  }

  ngOnInit(): void {
    //this.filter.size=5;
    this.principal = this.authService.getPrincipal();
    this.searchUsers();
  }
}
