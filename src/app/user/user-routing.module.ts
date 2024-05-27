import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddUserComponent } from './add-user/add-user.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { InactivateUserComponent } from './inactivate-user/inactivate-user.component';
import { ListUsersComponent } from './list-users/list-users.component';
import { ActivateUserComponent } from './activate-user/activate-user.component';
import { DetailUserComponent } from './detail-user/detail-user.component';

const routes: Routes = [
  {
    path: 'add-user',
    component: AddUserComponent
  },
  {
    path: 'list-users',
    component: ListUsersComponent
  },
  {
    path: 'edit-user/:username',
    component: EditUserComponent
  },
  {
    path: 'inactivate-user/:username',
    component: InactivateUserComponent
  },
  {
    path: 'activate-user/:username',
    component: ActivateUserComponent
  },
  {
    path: 'change-password/:username',
    component: ChangePasswordComponent
  },
  {
    path: 'detail-user/:username',
    component: DetailUserComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UserRoutingModule {}
