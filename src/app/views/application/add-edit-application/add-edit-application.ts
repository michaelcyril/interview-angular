import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GeneralService } from '../../../general.service';

@Component({
    selector: 'app-add-edit-application',
    imports: [FormsModule],
    templateUrl: './add-edit-application.html',
    styleUrl: './add-edit-application.css'
})
export class AddEditApplication implements OnInit {
    resume: string | null = null;
    response: string | null = null;

    constructor(public service: GeneralService) {}

    ngOnInit() {
        this.resume = this.service.getPatchedData()?.resume;
    }

    async action() {
        const id = this.service.getPatchedData()?.id;
        const result = await this.service.requestOperation(id !== null ? 'update-application' : 'create-application', {
            resume: this.resume,
            ...(id && { id })
        });

        this.response = result?.message;
        setTimeout(() => {
            this.response = null;
        }, 3000);
    }
}
