import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { ContactsService } from '../../../services/contacts.service';
import { ContactStatisticsDto } from '../../../models/data-types.model';

@Component({
  selector: 'app-view-contacts',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule
  ],
  templateUrl: './view-contacts.component.html',
  styleUrl: './view-contacts.component.scss'
})

export class ViewContactsComponent {
  form: FormGroup;
  contacts: ContactStatisticsDto[] = [];
  displayedColumns = [
    'department',
    'currentMonthCount',
    'previousMonthCount',
    'previousYearSameMonthCount'
  ];

  constructor(
      private fb: FormBuilder,
      private contactsService: ContactsService
    ) {
      this.form = this.fb.group({
        month: [new Date().getMonth() + 1, Validators.required],
        year: [new Date().getFullYear(), Validators.required],
        department: [0, Validators.required]
      });
      this.loadContacts();
    }

  loadContacts() {
    const { month, year, department } = this.form.value;
    this.contactsService.getContactsStatistics(month, year, department).subscribe({
      next: (res) => this.contacts = res,
      error: (err) => console.error(err)
    });
  }
}
