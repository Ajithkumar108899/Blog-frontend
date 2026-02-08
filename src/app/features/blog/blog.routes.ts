import { Routes } from '@angular/router';
import { BlogListComponent } from './components/blog-list/blog-list.component';
import { BlogFormComponent } from './components/blog-form/blog-form.component';
import { BlogDetailComponent } from './components/blog-detail/blog-detail.component';
import { authGuard } from '../../core/guards/auth.guard';

export const blogRoutes: Routes = [
    { path: '', component: BlogListComponent },
    { path: 'create', component: BlogFormComponent, canActivate: [authGuard] },
    { path: ':id', component: BlogDetailComponent },
    { path: ':id/edit', component: BlogFormComponent, canActivate: [authGuard] }
];

