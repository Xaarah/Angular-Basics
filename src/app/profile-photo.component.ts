
import { Component } from '@angular/core';

@Component({
    selector: 'profile-photo',
    template: `<img src="img.png" alt="Your profile photo">`,
    styles: [` img {border-radius: 50%} `]
    //code for html and css is in files and here we are specifying that
    // templateUrl: 'profile-photo.component.html',
    // styleUrl: 'profile-photo.component.css'
})

export class ProfilePhoto {}
