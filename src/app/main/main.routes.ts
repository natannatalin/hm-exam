import { Routes } from '@angular/router';
import { CreateContactComponent } from './components/create-contact/create-contact.component';
import { ViewContactsComponent } from './components/view-contacts/view-contacts.component';

export const routes: Routes = [
   {
      path: '',
      children: [
         {path: '', redirectTo: 'create-contact', pathMatch: 'full'},
         {path: 'create-contact', component: CreateContactComponent},
         {path: 'view-contacts', component: ViewContactsComponent},
         {path: '**', redirectTo: 'create-contact'}
      ]
   }
];