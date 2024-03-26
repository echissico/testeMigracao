import { Routes } from '@angular/router';

import { StatisticalInformationRoutingModule } from './statistical-information-routing.module';
import { RegisterRevenueComponent } from './register-revenue/register-revenue.component';
import { RegisterGeneralInformationComponent } from './register-general-information/register-general-information.component';
import { ListRevenueComponent } from './list-revenue/list-revenue.component';
import { ListGeneralInformationComponent } from './list-general-information/list-general-information.component';
import { EditReveneuComponent } from './edit-reveneu/edit-reveneu.component';
import { EditRoomoccupancyComponent } from './edit-roomoccupancy/edit-roomoccupancy.component';
import { EditGuestComponent } from './edit-guest/edit-guest.component';
import { EditOvernightComponent } from './edit-overnight/edit-overnight.component';
import { ListEnterpriseStatisticalInformationComponent } from './list-enterprise-statistical-information/list-enterprise-statistical-information.component';
import { AddStatisticalInformationComponent } from './add-statistical-information/add-statistical-information.component';

export const StatisticalInformationRoutes: Routes = [{
    path: '',
        children: [{
            path: 'register',
            component: StatisticalInformationRoutingModule
        }]
    },{
        path: '',
        children: [{
            path: 'register-Revenue',
            component: RegisterRevenueComponent
        }]
    },{
        path: '',
        children: [{
            path: 'list-enterprise-statistical-information',
            component: ListEnterpriseStatisticalInformationComponent
        }]
    },{
        path: '',
        children: [{
            path: 'register-general-information',
            component: RegisterGeneralInformationComponent
        }]
    },{
        path: '',
        children: [{
            path: 'list-Revenue',
            component: ListRevenueComponent
        }]
    },{
        path: '',
        children: [{
            path: 'list-genaral-information',
            component: ListGeneralInformationComponent
        }]
    },{
            path: '',
            children: [{
                path: 'edit-Revenue',
                component: EditReveneuComponent
        }]
    },{
        path: '',
        children: [{
            path: 'edit-roomoccupancy',
            component: EditRoomoccupancyComponent
        }]
    },{
        path: '',
        children: [{
            path: 'edit-guest',
            component: EditGuestComponent
        }]
    },{
        path: '',
        children: [{
            path: 'edit-overnight',
            component: EditOvernightComponent
        }]
    },{
        path: '',
        children: [{
            path: 'add-statistical-information/:uuid',
            component: AddStatisticalInformationComponent
        }]
    }];