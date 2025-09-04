import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { ProductDashboardComponent } from './product/product-dashboard.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, HttpClientModule, ProductDashboardComponent],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
