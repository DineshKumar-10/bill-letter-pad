// import { NgModule } from '@angular/core';
// import { BrowserModule } from '@angular/platform-browser';

// import { AppRoutingModule } from './app-routing.module';
// import { AppComponent } from './app.component';
// import { DashboardComponent } from './pages/dashboard/dashboard.component';
// import { CompanySettingsComponent } from './pages/company-settings/company-settings.component';
// import { CreateBillComponent } from './pages/create-bill/create-bill.component';
// import { BillPreviewComponent } from './shared/bill-preview/bill-preview.component';

// @NgModule({
//   declarations: [
//     AppComponent,
//     DashboardComponent,
//     CompanySettingsComponent,
//     CreateBillComponent,
//     BillPreviewComponent
//   ],
//   imports: [
//     BrowserModule,
//     AppRoutingModule
//   ],
//   providers: [],
//   bootstrap: [AppComponent]
// })
// export class AppModule { }



import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { CompanySettingsComponent } from './pages/company-settings/company-settings.component';
import { CreateBillComponent } from './pages/create-bill/create-bill.component';
import { BillPreviewComponent } from './shared/bill-preview/bill-preview.component';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    CompanySettingsComponent,
    CreateBillComponent,
    BillPreviewComponent
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],

  providers: [],

  bootstrap: [
    AppComponent
  ]
})
export class AppModule {}