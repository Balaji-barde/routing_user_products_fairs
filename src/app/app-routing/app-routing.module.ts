import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeDashboardComponent } from '../shared/components/home-dashboard/home-dashboard.component';
import { UsersDashboardComponent } from '../shared/components/users-dashboard/users-dashboard.component';
import { FairsDashboardComponent } from '../shared/components/fairs-dashboard/fairs-dashboard.component';
import { ProductsDashboardComponent } from '../shared/components/products-dashboard/products-dashboard.component';
import { PageNotFoundComponent } from '../shared/components/page-not-found/page-not-found.component';
import { UserCardComponent } from '../shared/components/users-dashboard/user-card/user-card.component';
import { UserFormComponent } from '../shared/components/users-dashboard/user-form/user-form.component';

let appRoutes: Routes = [


    {
    path:'',
    redirectTo:"home",
    pathMatch:'full'
    
  },
  {
    path: 'home',
    component: HomeDashboardComponent,
  },

  {
    path: 'users',
    component: UsersDashboardComponent,
    children: [
      {
        path:"add",
        component:UserFormComponent
      },
        {
        path: ':id/edit',
        component: UserFormComponent
      },
      {
        path: ':id',
        component: UserCardComponent,
      },
    ],
  },
  {
    path: 'fairs',
    component: FairsDashboardComponent,
  },
  {
    path: 'products',
    component: ProductsDashboardComponent,
  },
  {
    path: 'page-not-found',
    component: PageNotFoundComponent,
  },

  {
    path: '**',
    redirectTo: 'page-not-found',
  },
];

@NgModule({
  declarations: [],
  imports: [RouterModule.forRoot(appRoutes)],
})
export class AppRoutingModule {}
