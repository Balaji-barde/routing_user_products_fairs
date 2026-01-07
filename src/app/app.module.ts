import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HomeDashboardComponent } from './shared/components/home-dashboard/home-dashboard.component';
import { UsersDashboardComponent } from './shared/components/users-dashboard/users-dashboard.component';
import { ProductsDashboardComponent } from './shared/components/products-dashboard/products-dashboard.component';
import { FairsDashboardComponent } from './shared/components/fairs-dashboard/fairs-dashboard.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { RouterLinkWithHref, RouterOutlet, RouterLinkActive, RouterLink } from "@angular/router";
import { AppRoutingModule } from './app-routing/app-routing.module';
import { PageNotFoundComponent } from './shared/components/page-not-found/page-not-found.component';
import { UserCardComponent } from './shared/components/users-dashboard/user-card/user-card.component';
import { UserFormComponent } from './shared/components/users-dashboard/user-form/user-form.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './shared/material/material.module';
import { MatCardModule } from "@angular/material/card";
import { MatDividerModule } from "@angular/material/divider";
import { MatButtonModule } from "@angular/material/button";
import { FormsModule } from '@angular/forms';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeDashboardComponent,
    UsersDashboardComponent,
    ProductsDashboardComponent,
    FairsDashboardComponent,
    NavbarComponent,
    PageNotFoundComponent,
    UserCardComponent,
    UserFormComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    RouterLinkWithHref,
    RouterOutlet,
    AppRoutingModule,
    RouterLinkActive,
    RouterLink,
    BrowserAnimationsModule,
    MaterialModule,
    FormsModule
 
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
