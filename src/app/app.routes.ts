import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';


export const routes: Routes = [
    {
        path: '',
        component: MainLayoutComponent,
        children: [
            {
                path: 'auth',
                loadChildren: () => import('./features/auth/auth.routes').then(m => m.authRoutes)
            },
            {
                path: 'blogs',
                loadChildren: () => import('./features/blog/blog.routes').then(m => m.blogRoutes)
            },
            {
                path: 'dashboard',
                loadComponent: () => import('./features/dashboard/components/my-blogs/my-blogs.component').then(m => m.MyBlogsComponent),
                canActivate: [authGuard]
            },
            {
                path: '', redirectTo: '/blogs', pathMatch: 'full'
            }
        ]
    },
    {
        path: '**', redirectTo: '/blogs'
    }
];
