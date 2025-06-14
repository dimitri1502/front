import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { AuthGuard } from './auth.guard';
import { AdminComponent } from './components/admin/admin.component';
import { UserManagementComponent } from './components/user-management/user-management.component';
import { RegisterComponent } from './components/register/register.component';
import { InfosUserComponent } from './components/infos-user/infos-user.component';

export const routes: Routes = [

    {path: '', component: LoginComponent},
    {path:'reset-password', component: ResetPasswordComponent, canActivate: [AuthGuard]},
    {path: 'admin', component: AdminComponent, canActivate: [AuthGuard]},
    {path: 'management', component: UserManagementComponent, canActivate: [AuthGuard]},
    {path: 'register', component:RegisterComponent, canActivate: [AuthGuard]},
    {path: 'details-user/:id', component: InfosUserComponent, canActivate: [AuthGuard]}
]
