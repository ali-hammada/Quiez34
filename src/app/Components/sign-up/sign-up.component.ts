import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../Services/auth.service';
import { IUser } from '../../Models/iuser';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-sign-up',
    standalone: true,
    imports: [ReactiveFormsModule, CommonModule, RouterLink],
    templateUrl: './sign-up.component.html',
    styleUrl: './sign-up.component.css'
})
export class SignUpComponent {
    signupForm: FormGroup;
    errorMessage: string = '';
    successMessage: string = '';

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.signupForm = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(2)]],
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]],
            confirmPassword: ['', [Validators.required]]
        }, { validators: this.passwordMatchValidator });
    }

    passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
        const password = control.get('password');
        const confirmPassword = control.get('confirmPassword');
        if (password && confirmPassword && password.value !== confirmPassword.value) {
            return { passwordMismatch: true };
        }
        return null;
    }

    onSubmit(): void {
        if (this.signupForm.valid) {
            const { name, email, password } = this.signupForm.value;
            const user: IUser = { id: 0, name, email, password };
            this.authService.signup(user).subscribe({
                next: (success) => {
                    if (success) {
                        this.successMessage = 'Account created successfully! Redirecting...';
                        setTimeout(() => {
                            this.router.navigate(['/Home']);
                        }, 2000);
                    } else {
                        this.errorMessage = 'Email already exists';
                    }
                },
                error: (error) => {
                    this.errorMessage = 'An error occurred during sign up';
                    console.error('Sign up error:', error);
                }
            });
        } else {
            this.errorMessage = 'Please fill in all required fields correctly';
        }
    }

    get name() {
        return this.signupForm.get('name');
    }

    get email() {
        return this.signupForm.get('email');
    }

    get password() {
        return this.signupForm.get('password');
    }

    get confirmPassword() {
        return this.signupForm.get('confirmPassword');
    }
}
