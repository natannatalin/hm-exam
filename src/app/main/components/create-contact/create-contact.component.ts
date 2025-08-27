import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ContactsService } from '../../../services/contacts.service';

@Component({
  selector: 'app-create-contact',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './create-contact.component.html'
})
export class CreateContactComponent {
  contactForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private contactsService: ContactsService,
    private snack: MatSnackBar
  ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      department: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  submit() {
    if (this.contactForm.valid) {
      this.contactsService.createContact(this.contactForm.value).subscribe({
        next: (res) => {
          this.snack.open('Contact created successfully!', 'Close', { duration: 5000 });
          this.contactForm.reset();
          this.contactForm.markAsUntouched();
        },
        error: (err) => {
          this.snack.open('Error creating contact', 'Close', { duration: 5000 });
          console.error(err);
        }
      });
    }
    else {
      this.contactForm.markAllAsTouched();
    }
  }
}
