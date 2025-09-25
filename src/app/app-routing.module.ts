import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StaticPageComponent } from './pages/static-page/static-page.component';
import { DynamicListComponent } from './pages/dynamic-list/dynamic-list.component';
import { LoginFormComponent } from './pages/login-form/login-form.component';

const routes: Routes = [
  { path: '', component: StaticPageComponent },
  { path: 'list', component: DynamicListComponent },
  { path: 'login', component: LoginFormComponent },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { bindToComponentInputs: true })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
