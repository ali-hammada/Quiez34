
import { Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-log-in',
    imports: [ReactiveFormsModule, CommonModule, RouterLink],
    templateUrl: './log-in.component.html',
    styleUrl: './log-in.component.css'
})
export class LogInComponent {
    
    __init() {this.errorMessage = ''}

    constructor(
         fb,
         authService,
         router
    ) {;this.fb = fb;this.authService = authService;this.router = router;LogInComponent.prototype.__init.call(this);
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]]
        });
    }

    onSubmit() {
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
