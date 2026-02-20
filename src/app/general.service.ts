import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Injectable({
    providedIn: 'root'
})
export class GeneralService {

    constructor(private router: Router, private location: Location) {}

    // USER
    getUserProfile() {
        return localStorage.getItem('profile') !== null ? JSON.parse(localStorage.getItem('profile')!) : null;
    }

    getProfileId() {
        return this.getUserProfile() !== null ? this.getUserProfile().id : null;
    }

    getProfileType() {
        return this.getUserProfile() !== null ? this.getUserProfile().profile_type : null;
    }

    isCreator(id: any) {
        return this.getProfileId() === id;
    }

    hasAccess(profile_type: string) {
        return this.getProfileType() === profile_type;
    }

    logout() {
        localStorage.clear();
        this.goTo('/login');
    }

    // ROUTES
    goTo(path: string) {
        this.router.navigate([path]);
    }

    goBack() {
        this.location.back();
    }

    // PATCHED DATA
    getPatchedData() {
        return localStorage.getItem('patched') !== null ? JSON.parse(localStorage.getItem('patched')!) : null;
    }

    setPatchedData(value: any) {
        localStorage.setItem('patched', JSON.stringify(value));
    }

    clearPachedData() {
        localStorage.removeItem('patched');
    }

    // REQUEST
    async requestOperation(path: string, data: any) {
        const response = await fetch(`http://127.0.0.1:8000/${path}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token') ?? ''}`
            },
            body: JSON.stringify(data)
        });
        const result = await response.json();
        if (result.message === 'Authentication Required.') {
            this.logout();
        }
        return result;
    }
}
