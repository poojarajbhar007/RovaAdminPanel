import { Routes } from '@angular/router';
import { authGuard } from './services/auth.guard';
import {LoginComponent} from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MyErrorHandlerComponent } from './my-error-handler/my-error-handler.component';

export const routes: Routes = [
    {path:'login', component:LoginComponent},
    
    {path:'', redirectTo:'/login', pathMatch:'full'},

    {path:'dashboard',
        component:DashboardComponent,
        canActivate:[authGuard]
    },
    
    {path:'MyErrorHandlerComponent',
        component: MyErrorHandlerComponent
    },

    {path:'**', component: MyErrorHandlerComponent}
];
