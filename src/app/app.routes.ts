import { Routes } from '@angular/router';
import { Contact } from './pages/contact/contact';
import { Home } from './pages/home/home';
import { Mobility } from './pages/mobility/mobility';
import { Healthcare } from './pages/healthcare/healthcare';
import { Aerospace } from './pages/aerospace/aerospace';
import { Industrial } from './pages/industrial/industrial';

export const routes: Routes = [{path:'home',component:Home},{path:'mobility',component:Mobility},{path:'healthcare',component:Healthcare},{path:'aerospace',component:Aerospace},{path:'industrial',component:Industrial},{path:'contact',component:Contact},{path:'',redirectTo:'/home',pathMatch:'full'}];
