import { Routes } from '@angular/router';
import { authGuard } from './services/auth.guard';
import {LoginComponent} from './login/login.component';
import { MyErrorHandlerComponent } from './my-error-handler/my-error-handler.component';
import { DashboardComponent } from './dashboard/dashboard.component';


export const routes: Routes = [
    {path:'login', component:LoginComponent},
    
    //{path:'', redirectTo:'/login', pathMatch:'full'},
    {path:'', redirectTo:'/dashboard', pathMatch:'full'},

    {path:'dashboard',
        loadComponent:()=>import('./dashboard/dashboard.component').then((mod)=>mod.DashboardComponent),
        /*canActivate:[authGuard]*/
    },
    
    {path:'MyErrorHandlerComponent',
        component: MyErrorHandlerComponent
    },

    {path:'**', component: MyErrorHandlerComponent}
];
