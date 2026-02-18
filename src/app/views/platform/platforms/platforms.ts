import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeneralService } from '../../../general.service';

@Component({
    selector: 'app-platforms',
    imports: [CommonModule],
    templateUrl: './platforms.html',
    styleUrl: './platforms.css'
})
export class Platforms implements OnInit {
    dataList: any[] = [];

    constructor(public service: GeneralService, ) {}

    ngOnInit() {
        this.getData();
    }

    async getData() {
        const result = await this.service.requestOperation('get-platform', {});
        console.log(result);
        this.dataList = result.data;
    }

    async deleteData(id: any) {
        const result = await this.service.requestOperation(`delete-platform/${id}`, {});
        this.dataList = result.data;
        if (result.status) {
            this.getData();
        }
    }

    updateData(value: any) {
        this.service.setPatchedData(value);
        this.service.goTo('/addEditApplication');
    }
}
