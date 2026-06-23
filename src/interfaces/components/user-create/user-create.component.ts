import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserFacadeService } from '../../services/user-facade.service';

@Component({
  selector: 'app-user-create',
  templateUrl: './user-create.component.html',
  styleUrls: ['./user-create.component.css'],
})
export class UserCreateComponent implements OnInit {
  userForm!: FormGroup;
  isSubmitting = false;
  hidePassword = true;

  constructor(
    private fb: FormBuilder,
    private userFacadeService: UserFacadeService,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.userForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      firstName: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(100)]],
      lastName: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(100)]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(128)]],
    });
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    const formValue = this.userForm.value;

    this.userFacadeService.createUser(formValue).subscribe({
      next: (result) => {
        this.snackBar.open('User created successfully', 'Close', { duration: 3000 });
        this.router.navigate(['/users', result.id]);
      },
      error: (error) => {
        this.snackBar.open(error.message || 'Error creating user', 'Close', { duration: 5000 });
        this.isSubmitting = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/users']);
  }

  getErrorMessage(field: string): string {
    const control = this.userForm.get(field);
    if (!control) {
      return '';
    }

    if (control.hasError('required')) {
      return `${this.getFieldLabel(field)} is required`;
    }
    if (control.hasError('email')) {
      return 'Invalid email format';
    }
    if (control.hasError('minlength')) {
      const error = control.getError('minlength');
      return `${this.getFieldLabel(field)} must be at least ${error.requiredLength} characters`;
    }
    if (control.hasError('maxlength')) {
      const error = control.getError('maxlength');
      return `${this.getFieldLabel(field)} cannot exceed ${error.requiredLength} characters`;
    }
    return '';
  }

  private getFieldLabel(field: string): string {
    const labels: { [key: string]: string } = {
      email: 'Email',
      firstName: 'First name',
      lastName: 'Last name',
      password: 'Password',
    };
    return labels[field] || field;
  }
}