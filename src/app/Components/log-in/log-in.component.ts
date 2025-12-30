import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../Services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-log-in',
    imports: [ReactiveFormsModule, CommonModule, RouterLink],
    templateUrl: './log-in.component.html',
    styleUrl: './log-in.component.css'
})
export class LogInComponent {
    loginForm: FormGroup;
    errorMessage: string = '';

    constructor(
        private fb: FormBuilder,
        private authService: AuthService,
        private router: Router
    ) {
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]]
        });
    }

    onSubmit(): void {
        if (this.loginForm.valid) {
            const { email, password } = this.loginForm.value;
            this.authService.login(email, password).subscribe({
                next: (success) => {
                    if (success) {
                        this.router.navigate(['/Home']);
                    } else {
                        this.errorMessage = 'Invalid email or password';
                    }
                },
                error: (error) => {
                    this.errorMessage = 'An error occurred during login';
                    console.error('Login error:', error);
                }
            });
        } else {
            this.errorMessage = 'Please fill in all required fields correctly';
        }
    }

    get email() {
        return this.loginForm.get('email');
    }

    get password() {
        return this.loginForm.get('password');
    }
}
