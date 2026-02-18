import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GeneralService } from '../../../general.service';

@Component({
    selector: 'app-add-edit-platform',
    imports: [FormsModule],
    templateUrl: './add-edit-platform.html',
    styleUrl: './add-edit-platform.css'
})
export class AddEditPlatform implements OnInit {
    name: string | null = null;
    response: string | null = null;

    constructor(public service: GeneralService) {}

    ngOnInit() {
        this.name = this.service.getPatchedData()?.name;
    }

    async action() {
        const id = this.service.getPatchedData()?.id;
        const result = await this.service.requestOperation(id !== null ? 'update-platform' : 'create-platform', {
            name: this.name,
            ...(id && { id })
        });

        this.response = result?.message;
        setTimeout(() => {
            this.response = null;
        }, 3000);
    }
}
