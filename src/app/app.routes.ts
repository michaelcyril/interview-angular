import { Routes } from '@angular/router';
import { LandingPage } from './landing-page/landing-page';
import { Login } from './views/authentication/login/login';
import { Register } from './views/authentication/register/register';
import { ChangePassword } from './views/authentication/change-password/change-password';
import { UserProfile } from './views/authentication/user-profile/user-profile';
import { Applications } from './views/application/applications/applications';
import { AddEditApplication } from './views/application/add-edit-application/add-edit-application';
import { Platforms } from './views/platform/platforms/platforms';
import { AddEditPlatform } from './views/platform/add-edit-platform/add-edit-platform';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'home',
    },
    {
        path: 'home',
        component: LandingPage,
        children: [
            {
                path: '',
                pathMatch: 'full',
                redirectTo: 'applications',
            },
            {
                path: 'applications',
                component: Applications
            },
            {
                path: 'addEditApplication',
                component: AddEditApplication
            },
            {
                path: 'platforms',
                component: Platforms
            },
            {
                path: 'addEditPlatform',
                component: AddEditPlatform
            },
        ]
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'register',
        component: Register
    },
    {
        path: 'changePassword',
        component: ChangePassword
    },
    {
        path: 'userProfile',
        component: UserProfile
    },
];
