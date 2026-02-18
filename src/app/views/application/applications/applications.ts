import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeneralService } from '../../../general.service';

@Component({
    selector: 'app-applications',
    imports: [CommonModule],
    templateUrl: './applications.html',
    styleUrl: './applications.css'
})
export class Applications implements OnInit {
    dataList: any[] = [];

    constructor(public service: GeneralService) {}

    ngOnInit() {
        this.getData();
    }

    async getData() {
        const result = await this.service.requestOperation('get-application', {});
        this.dataList = result.data;
    }

    async deleteData(id: any) {
        const result = await this.service.requestOperation(`delete-application/${id}`, {});
        this.dataList = result.data;
        if (result.status) {
            this.getData();
        }
    }

    updateData(value: any) {
        this.service.setPatchedData(value);
        this.service.goTo('/home/addEditApplication');
    }
}
