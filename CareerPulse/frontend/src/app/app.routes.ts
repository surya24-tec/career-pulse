import { Routes } from '@angular/router';
import { NewsListComponent } from './components/news-list/news-list.component';
import { ItJobsComponent } from './components/it-jobs/it-jobs.component';
import { GovJobsComponent } from './components/gov-jobs/gov-jobs.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { SmartRoadmapComponent } from './components/smart-roadmap/smart-roadmap.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { AboutComponent } from './components/about/about.component';

export const routes: Routes = [
  { path: '', redirectTo: 'news', pathMatch: 'full' },
  { path: 'news', component: NewsListComponent },
  { path: 'it-jobs', component: ItJobsComponent },
  { path: 'gov-jobs', component: GovJobsComponent },
  { path: 'admin', component: AdminDashboardComponent },
  { path: 'roadmap', component: SmartRoadmapComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'about', component: AboutComponent }
];
