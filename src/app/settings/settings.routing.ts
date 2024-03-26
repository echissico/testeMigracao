import { Routes } from '@angular/router';
import { AddSettingsComponent } from './add-settings/add-settings.component';
import { CareerComponent } from './career/career.component';
import { EnterpriseCategoryComponent } from './enterprise-category/enterprise-category.component';
import { EnterpriseClassificationComponent } from './enterprise-classification/enterprise-classification.component';
import { ListSettingsComponent } from './list-settings/list-settings.component';
import { RoomTypeComponent } from './room-type/room-type.component';
import { ServiceTypeComponent } from './service-type/service-type.component';



export const SettingsRoutes: Routes = [{
    path: '',
        children: [{
            path: 'add-settings',
            component: AddSettingsComponent
        }]
    },{
        path: '',
        children: [{
            path: 'list-settings',
            component: ListSettingsComponent
        }]
    },{
        path: '',
        children: [{
            path: 'enterprise-category',
            component: EnterpriseCategoryComponent
        }]
    },{
        path: '',
        children: [{
            path: 'enterprise-classification',
            component: EnterpriseClassificationComponent
        }]
    },{
        path: '',
        children: [{
            path: 'room-type',
            component: RoomTypeComponent
        }]
    },{
        path: '',
        children: [{
            path: 'service-type',
            component: ServiceTypeComponent
        }]
    },{
        path: '',
        children: [{
            path: 'carrer',
            component: CareerComponent
        }]
    }];