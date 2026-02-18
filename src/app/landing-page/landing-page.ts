import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GeneralService } from '../general.service';

@Component({
    selector: 'app-landing-page',
    imports: [RouterOutlet],
    templateUrl: './landing-page.html',
    styleUrl: './landing-page.css'
})
export class LandingPage {
    constructor(public service: GeneralService) {}
}
