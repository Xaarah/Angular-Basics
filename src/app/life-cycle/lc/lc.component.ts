import { Component, ContentChild, ElementRef, Input, SimpleChanges, ViewChild } from '@angular/core';

@Component({
  selector: 'app-lc',
  imports: [],
  templateUrl: './lc.component.html',
  styleUrl: './lc.component.css'
})
export class LcComponent {

  @Input() name:string = '';
  ngOnInit() {
    console.log('ngOnInit is called');
    // console.log('Name is:', this.name);
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('ngOnChanges called');
    console.log('Previous Value:', changes['name']?.previousValue);
    console.log('Current Value:', changes['name']?.currentValue);
  }

  ngDoCheck() {
    console.log('ngDoCheck called');
  }

  @ContentChild('project') para!: ElementRef;
  ngAfterContentInit() {
    console.log('ngAfterContentInit is called');
    console.log('Projected text:', this.para.nativeElement.textContent);
  }

  ngAfterContentChecked() {
    console.log('ngAfterContentChecked is called'); 
  }

  @ViewChild('para') paragraph!:ElementRef
  ngAfterViewInit() {
    console.log("ngaFterViewInit is called");
    console.log("Template text:", this.paragraph.nativeElement.textContent);
  }

  ngAfterViewChecked() {
    console.log("ngAfterViewChecked is called"); 
  }

  ngOnDestroy() {
    console.log("ngOnDestroy is called");
  }
}
