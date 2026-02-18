import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GeneralService } from '../../../general.service';

@Component({
    selector: 'app-change-password',
    imports: [FormsModule],
    templateUrl: './change-password.html',
    styleUrl: './change-password.css'
})
export class ChangePassword {
    old_password: string | null = null;
    new_password: string | null = null;
    response: string | null = null;

    constructor(public service: GeneralService) {}

    async action() {
        const result = await this.service.requestOperation('change-password', {
            old_password: this.old_password,
            new_password: this.new_password
        });

        this.response = result?.message;
        setTimeout(() => {
            this.response = null;
        }, 3000);
    }
}
