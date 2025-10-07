import { Component, EventEmitter, Output } from '@angular/core';
import { ChildComponent } from './child/child.component';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-parent',
  imports: [ChildComponent, CommonModule],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'  
})
export class ParentComponent {
  // currentItem = "Mobile"

  //Using ngFor Directive 
  listOfString: string[] = ['Sarah', 'Afshan', 'Junaid']


  // Using @Output
  receivedMessage =''
  handleMessage(message:string) {
    this.receivedMessage = message;
  }

  //ngOnChanges usecase
  // name = 'Sarah'
  // sendChanges() {
  //   this.name='Firdous'
  // }

  isLoggedIn = true;
  toggleLogin() {
    this.isLoggedIn = !this.isLoggedIn
  }
  
  
}
