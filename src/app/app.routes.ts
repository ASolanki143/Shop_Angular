import { Routes } from '@angular/router';
import { authRoutes } from './features/auth/auth.routes';
import { userRoutes } from './features/user/user.routes';
import { managerRoutes } from './features/manager/manager.routes';

export const routes: Routes = [
    {
        path : '',
        pathMatch : 'full',
        redirectTo : 'auth/login'
    },
    {
        path : 'auth/login',
        children : authRoutes
    },
    {
        path : 'user',
        children : userRoutes
    },
    {
        path : 'manager',
        children : managerRoutes
    }

];
