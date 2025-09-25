import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavComponent } from './components/nav/nav.component';
import { StaticPageComponent } from './pages/static-page/static-page.component';
import { DynamicListComponent } from './pages/dynamic-list/dynamic-list.component';
import { LoginFormComponent } from './pages/login-form/login-form.component';

@NgModule({
  declarations: [
    AppComponent,
    NavComponent,
    StaticPageComponent,
    DynamicListComponent,
    LoginFormComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
