import { Component, ContentChild, ContentChildren, ElementRef, input, QueryList, SimpleChanges } from '@angular/core';
import { Input } from '@angular/core';
import { Output, EventEmitter } from '@angular/core';
@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {

  // Input & Output decorators
  @Input() name:string = '';
  
  @Output() buttonClicked = new EventEmitter<string>()
  sendMessage() {
    this.buttonClicked.emit("Hello, my dear parent")
  }

  // (ngOnInit usecase)
  // ngOnInit() {
  //   console.log('ngOnInit called');
  //   console.log('Initial Username:', this.username);
  // }

  // // (ngOnChanges Lifecycle hook usecase)
  // @Input() username : string =''
  // ngOnChanges(changes: SimpleChanges) {
  //   console.log("ngOnChanges called!");
  //   console.log("Previous value:", changes['username'].previousValue);
  //   console.log("Current Value:", changes['username'].currentValue);
  // }

  // // (ngDoCheck usecase)
  // ngDoCheck() {
  //   console.log("ngDoCheck is called");
  // }

  // //(ngOnDestroy)
  // ngOnDestroy() {
  //   console.log("Component is about to be destroyed");
  // }

  //ContentChild()
  @ContentChild('title') titleRef!: ElementRef;
  change() {
    this.titleRef.nativeElement.innerText = 'Content changed'
  }
  // ngAfterContentInit() {
  //   this.titleRef.nativeElement.style.color='blue';
  // }

  @ContentChildren('para') paragraphs!: QueryList<ElementRef>
  ngAfterContentInit() {
    this.paragraphs.forEach((p,index) => {
      p.nativeElement.style.fontWeight = 'italic';
      p.nativeElement.style.color = 'green'
    })
  }


}
