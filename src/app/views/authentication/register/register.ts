import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GeneralService } from '../../../general.service';

@Component({
    selector: 'app-register',
    imports: [FormsModule],
    templateUrl: './register.html',
    styleUrl: './register.css'
})
export class Register {
    email: string | null = null;
    first_name: string | null = null;
    last_name: string | null = null;
    phone: string | null = null;
    profile_type: string | null = null;
    password: string | null = null;
    response: string | null = null;

    constructor(public service: GeneralService) {}

    async action() {
        const result = await this.service.requestOperation('create-user', {
            username: this.email,
            first_name: this.first_name,
            last_name: this.last_name,
            phone: this.phone,
            profile_type: this.profile_type,
            password: this.password
        });

        this.response = result?.message;
        setTimeout(() => {
            this.response = null;
        }, 3000);
    }
}
