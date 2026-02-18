import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GeneralService } from '../../../general.service';

@Component({
    selector: 'app-user-profile',
    imports: [FormsModule],
    templateUrl: './user-profile.html',
    styleUrl: './user-profile.css'
})
export class UserProfile {
    first_name: string | null = null;
    last_name: string | null = null;
    response: string | null = null;

    constructor(public service: GeneralService) {}

    async action() {
        const result = await this.service.requestOperation('update-user', {
            first_name: this.first_name,
            last_name: this.last_name
        });

        this.response = result?.message;
        setTimeout(() => {
            this.response = null;
        }, 3000);
    }
}
