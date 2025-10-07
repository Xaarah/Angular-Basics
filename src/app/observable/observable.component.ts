import { Component } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-observable',
  imports: [CommonModule],
  templateUrl: './observable.component.html',
  styleUrl: './observable.component.css'
})
export class ObservableComponent {
  data: any[] = [];
  arr1 = [1,3,5,7,9];

  // (2) using of RxJS operator
  myOper = of(this.arr1)

  //------------
  //(1) Creating an observable which emits data
  // myObs = new Observable((emit) => {
  //   // emit.next([1,2,3,4,5]);
  //   setTimeout(() => {emit.next(1)}, 1000);
  //   setTimeout(() => {emit.next(2)}, 2000);
  //   setTimeout(() => {emit.next(3)}, 3000);
  //   // setTimeout(() => {emit.error(new Error('There is some glitch'))}, 4000);
  //   setTimeout(() => {emit.next(4)}, 5000);
  //   setTimeout(() => {emit.next(5)}, 6000);
  //   setTimeout(() => {emit.complete()}, 7000)
  // })

  getAsyncData() {
    // this.myObs.subscribe((value:any) => {
    //   // this.data = value;
    //   this.data.push(value);
    // },
    // (err) => {
    //   alert(err.message)
    // },
    // () => {
    //   alert("All the data is streamed")
    // })

    this.myOper.subscribe({
      next:(value) => {
        this.data.push(value)
        console.log(this.data);
        
      },
      error(err) {
        alert(err.message)
      },
      complete() {
        alert('All the data is streamed')
      }
    })
//------------------
    
    
  }
















}
