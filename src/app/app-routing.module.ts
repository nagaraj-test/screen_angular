import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ScreenShareComponent } from './screenshare/screenshare.component';

const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'share', component: ScreenShareComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

