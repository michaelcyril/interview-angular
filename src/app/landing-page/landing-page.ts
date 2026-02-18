import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { GeneralService } from '../general.service';

@Component({
    selector: 'app-landing-page',
    imports: [RouterOutlet, RouterLink, RouterLinkActive],
    templateUrl: './landing-page.html',
    styleUrl: './landing-page.css'
})
export class LandingPage {
    constructor(public service: GeneralService, private router: Router) {}

    goTo(path:string){
        this.router.navigate([path])
    }
}
