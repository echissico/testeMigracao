import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddUserComponent } from './add-user/add-user.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { InactivateUserComponent } from './inactivate-user/inactivate-user.component';
import { ListUsersComponent } from './list-users/list-users.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { ActivateUserComponent } from './activate-user/activate-user.component';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'add-user',
        component: AddUserComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'list-users',
        component: ListUsersComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'edit-user/:username',
        component: EditUserComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'inactivate-user/:username',
        component: InactivateUserComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'activate-user/:username',
        component: ActivateUserComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'change-password/:username',
        component: ChangePasswordComponent,
      },
    ],
  },
  {
    path: '',
    children: [
      {
        path: 'user-profile/:username',
        component: UserProfileComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class UserRoutingModule {}
