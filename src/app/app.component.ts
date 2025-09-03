import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  addressField = [0];
  firstName: string = '';
  lastName: string;
  address: string[] = [];

  constructor() {}
  ngOnInit() {}

  handleOnCLick() {
    console.log('in button clicked', this.firstName);
    console.log('---------------------------------------------');
    this.addressField.push(0);
  }

  submitForm() {
    console.log('firstName', this.firstName);
    console.log('lastName', this.lastName);
    console.log('address', this.address);
  }
}
