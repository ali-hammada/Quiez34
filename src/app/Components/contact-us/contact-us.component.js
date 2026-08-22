
import { Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-contact-us',
    imports: [ReactiveFormsModule, CommonModule],
    templateUrl: './contact-us.component.html',
    styleUrl: './contact-us.component.css'
})
export class ContactUsComponent {
    
    __init() {this.isSubmitted = false}

    constructor( fb) {;this.fb = fb;ContactUsComponent.prototype.__init.call(this);
        this.contactForm = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(2)]],
            email: ['', [Validators.required, Validators.email]],
            subject: ['', [Validators.required, Validators.minLength(5)]],
            message: ['', [Validators.required, Validators.minLength(10)]]
        });
    }

    onSubmit() {
        this.isSubmitted = true;
        if (this.contactForm.valid) {
            console.log('Contact Form Data:', this.contactForm.value);
            // Here you would typically send the data to a service
            alert('Thank you for your message! We will get back to you soon.');
            this.contactForm.reset();
            this.isSubmitted = false;
        }
    }

    get f() {
        return this.contactForm.controls;
    }
}
