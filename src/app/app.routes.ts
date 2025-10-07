import { Routes } from '@angular/router';
import { ApiCallsComponent } from './api-calls/api-calls.component';
import { UserApiComponent } from './user-api/user-api.component';

export const routes: Routes = [
    {path:'form', component:ApiCallsComponent},
    {path:'user', component:UserApiComponent}
];
