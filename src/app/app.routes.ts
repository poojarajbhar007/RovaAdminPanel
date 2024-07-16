import { Routes } from '@angular/router';
import { authGuard } from './services/auth.guard';
import {LoginComponent} from './login/login.component';
import { MyErrorHandlerComponent } from './my-error-handler/my-error-handler.component';

export const routes: Routes = [
    {path:'login', component:LoginComponent},
    
    //{path:'', redirectTo:'/login', pathMatch:'full'},
    {path:'', redirectTo:'/dashboard', pathMatch:'full'},

    {path:'dashboard',
        loadComponent:()=>import('./dashboard/dashboard.component').then((mod)=>mod.DashboardComponent),
        //canActivate:[authGuard],
        children:[
            {
                path: '',
                redirectTo: 'report',
                pathMatch: 'full'
              },
            {
                path: 'report',
                loadComponent: () => import('./dashboard/report/report.component').then((mod) => mod.ReportComponent),
            },
            {
                path: 'user',
                loadComponent: () => import('./dashboard/user/user.component').then((mod)=>mod.UserComponent),
                children:[
                    {
                        path: 'orderHistory',
                        loadComponent: () => import('./dashboard/user/order-history/order-history.component').
                        then((mod)=>mod.OrderHistoryComponent)
                    }
                    ,
                    {
                        path: 'complaintes',
                        loadComponent: () => import('./dashboard/user/user-complaints/user-complaints.component').
                        then((mod)=>mod.UserComplaintsComponent)
                    }
                    ,
                    {
                        path: 'userReport',
                        loadComponent: () => import('./dashboard/user/user-reports/user-reports.component').
                        then((mod)=>mod.UserReportsComponent)
                    }
                ]
            },
            {
                path: 'seller',
                loadComponent: () => import('./dashboard/sellers/sellers.component').then((mod)=>mod.SellersComponent),
                children:[
                    {
                        path: 'registrationRequest',
                        loadComponent: () => import('./dashboard/sellers/register-request/register-request.component').
                        then((mod)=>mod.RegisterRequestComponent)
                    }
                    ,
                    {
                        path: 'sellersProduct',
                        loadComponent: () => import('./dashboard/sellers/sellers-products/sellers-products.component').
                        then((mod)=>mod.SellersProductsComponent)
                    }
                    ,
                    {
                        path: 'sellerReport',
                        loadComponent: () => import('./dashboard/sellers/sellers-report/sellers-report.component').
                        then((mod)=>mod.SellersReportComponent)
                    }
                    ,
                    {
                        path: 'suspendSeller',
                        loadComponent: () => import('./dashboard/sellers/suspend-seller/suspend-seller.component').
                        then((mod)=>mod.SuspendSellerComponent)
                    }
                ]
                
            }
            ,
            {
                path: 'product',
                loadComponent: () => import('./dashboard/products/products.component').then((mod)=>mod.ProductsComponent),
                children:[
                    {
                        path: 'review',
                        loadComponent: () => import('./dashboard/products/products-review/products-review.component').
                        then((mod)=>mod.ProductsReviewComponent)
                    }
                    ,
                    {
                        path: 'sales',
                        loadComponent: () => import('./dashboard/products/products-sales/products-sales.component').
                        then((mod)=>mod.ProductsSalesComponent)
                    }
                    ,
                    {
                        path: 'status',
                        loadComponent: () => import('./dashboard/products/products-status/products-status.component').
                        then((mod)=>mod.ProductsStatusComponent)
                    }
                ]
            }
            ,
            {
                path: 'order',
                loadComponent: () => import('./dashboard/orders/orders.component').then((mod)=>mod.OrdersComponent),
                children:[
                    {
                        path: 'allOrders',
                        loadComponent: () => import('./dashboard/orders/all-orders/all-orders.component').
                        then((mod)=>mod.AllOrdersComponent)
                    }
                    ,
                    {
                        path: 'orderStatus',
                        loadComponent: () => import('./dashboard/orders/order-status/order-status.component').
                        then((mod)=>mod.OrderStatusComponent)
                    }
                ]
            }
            ,
            {
                path: 'notification',
                loadComponent: () => import('./dashboard/notifications/notifications.component').then((mod)=>mod.NotificationsComponent),
                children:[
                    {
                        path: 'receivedNotification',
                        loadComponent: () => import('./dashboard/notifications/received-notifications/received-notifications.component').
                        then((mod)=>mod.ReceivedNotificationsComponent)
                    }
                    ,
                    {
                        path: 'sendNotification',
                        loadComponent: () => import('./dashboard/notifications/send-notifications/send-notifications.component').
                        then((mod)=>mod.SendNotificationsComponent)
                    }
                ]
            }
        ]
    },
    
    {path:'MyErrorHandlerComponent',
        component: MyErrorHandlerComponent
    },

    {path:'**', component: MyErrorHandlerComponent}
];
