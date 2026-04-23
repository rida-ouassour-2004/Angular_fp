import { Routes } from '@angular/router';
import { About } from './about/about';
import { Search } from './search/search';
import { Contact } from './contact/contact';
export const routes: Routes = [
    {path:"search",component: Search},
    {path:"about",component: About},
    {path:"contact",component: Contact}
];
