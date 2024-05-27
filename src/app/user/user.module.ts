import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddUserComponent } from './add-user/add-user.component';
import { EditUserComponent } from './edit-user/edit-user.component';
import { ListUsersComponent } from './list-users/list-users.component';
import { ReactiveFormsModule } from '@angular/forms';
import { UserRoutingModule } from './user-routing.module';
import { InactivateUserComponent } from './inactivate-user/inactivate-user.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { ActivateUserComponent } from './activate-user/activate-user.component';
import { SharedModule } from "../shared/shared.module";
import { DetailUserComponent } from './detail-user/detail-user.component';

@NgModule({
    declarations: [
        AddUserComponent,
        EditUserComponent,
        ListUsersComponent,
        DetailUserComponent,
        InactivateUserComponent,
        ChangePasswordComponent,
        ActivateUserComponent,
        DetailUserComponent,
    ],
    imports: [CommonModule, ReactiveFormsModule, UserRoutingModule]
})
export class UserModule {}
