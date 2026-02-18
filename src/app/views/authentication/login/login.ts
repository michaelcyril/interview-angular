import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GeneralService } from '../../../general.service';

@Component({
    selector: 'app-login',
    imports: [FormsModule],
    templateUrl: './login.html',
    styleUrl: './login.css'
})
export class Login {
    username: string | null = null;
    password: string | null = null;
    response: string | null = null;

    constructor(public service: GeneralService) {}

    async action() {
        const result = await this.service.requestOperation('login', {
            username: this.username,
            password: this.password
        });

        this.response = result?.message;
        setTimeout(() => {
            this.response = null;
        }, 3000);

        if (result.status) {
            localStorage.setItem('token', result.data.token);
            localStorage.setItem('profile', JSON.stringify(result.data.user));
            this.service.goTo('/');
        }
    }
}
