import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Blog } from './blog/blog';
import { About } from './about/about';
import { NotFound } from './not-found/not-found';
import { Post } from './post/post';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'blog', component: Blog},
    {path: 'blog/:slug', component: Post},
    {path: 'about', component: About},
    {path: '**', component: NotFound}
];
