

import { Component, ElementRef, QueryList, ViewChild, ViewChildren } from '@angular/core';
//import { ProfilePhoto } from './profile-photo.component';
import { HeaderComponent } from './header/header.component';
import { ProductListComponent } from './product-list/product-list.component';
import { ParentComponent } from './parent/parent.component';
import { OnInit } from '@angular/core';
import { AsyncSubject, BehaviorSubject, Observable, ReplaySubject, Subject } from 'rxjs';
import { LifeCycleComponent } from './life-cycle/life-cycle.component';
import { CommonModule } from '@angular/common';
import { ObservableComponent } from './observable/observable.component';
import { ApiCallsComponent } from './api-calls/api-calls.component';
import { UserApiComponent } from './user-api/user-api.component';
import { RouterLink, RouterOutlet } from '@angular/router';



@Component({
  selector: 'app-root',
  imports: [ HeaderComponent, ProductListComponent, ParentComponent, LifeCycleComponent, CommonModule, ObservableComponent, ApiCallsComponent, UserApiComponent, RouterLink, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
  
export class AppComponent{
  title = 'project';
  

  ngOnInit() {
    // (1)Create simple Observable
    let obs = new Observable((observer) => {
      console.log("Observable executed");
      
      observer.next(Math.random())
    })
    obs.subscribe((data) => {
      console.log("Subscriber 1:", data);
    })
    obs.subscribe((data) => {
      console.log("Subscriber 2", data);
    })

    // (2) Create simple Subject
    // let sub = new Subject()
    // console.log("Subject Created");
    // sub.subscribe((data) => {
    //   console.log("Subscriber 1:", data);
    // })
    // sub.subscribe((data) => {
    //   console.log("Subscriber 2:", data);
    // })
    // sub.next(Math.random())

    //(3) Create a behavioual subject
    let subj = new BehaviorSubject<number>(200)
    subj.subscribe((data) => {
      console.log("Subscriber 1:", data);
    })
    subj.subscribe((data) => {
      console.log("Subscriber 2:", data);
    })
    subj.next(500)
    subj.subscribe((data) => {
      console.log("Subscriber 3:", data);
    })


    //(4) Create a Replay Subject()
    // let subj = new ReplaySubject(2)
    // subj.next(100);
    // subj.next(200)
    // subj.next(300)
    // subj.subscribe((data) => {
    //   console.log("Subscriber 1:", data);
    // })
    // subj.subscribe((data) => {
    //   console.log("Subscriber 2:", data);
    // })
    // subj.subscribe((data) => {
    //   console.log("Subscriber 3:", data);
    // })

    // (5) Create a Async Subject()
    // let subj = new AsyncSubject()
    // subj.next(100);
    // subj.next(200)
    // subj.next(300)
    // subj.complete()
    // subj.subscribe((data) => {
    //   console.log("Subscriber 1:", data);
    // })
    // subj.subscribe((data) => {
    //   console.log("Subscriber 2:", data);
    // })
    // subj.subscribe((data) => {
    //   console.log("Subscriber 3:", data);
    // })

    //(6) Create a simple Promise

    let prom = new Promise((resolve, reject) => {
      console.log("Promise is called");
      resolve(100);
      resolve(200)
    })
    prom.then((data) => {
      console.log(data);
    })


    //(7) Create a simple Observable

    let obser = new Observable((observer) => {
      console.log("Observable is called");
      observer.next(100);
      observer.next(200);
      observer.next(300);
    })
    obser.subscribe((data) => {
        console.log(data);
    })



  //     //promise
  //     const promise = new Promise((resolve) => {
  //       //console.log("Promise is working");
  //       setTimeout(() => resolve("Promise is working"),2000)
  //     })
  //     promise.then((result) => console.log(result))


  //     //observable
  //     const observable = new Observable((sub) => {
  //       setTimeout(() => {
  //         sub.next("Observable working")}, 1000)
  //       // observable.subscribe((result)=> console.log(result))
  //     }) 
  //     observable.subscribe((result)=> console.log(result))



  //     //Subject
  //     const subject = new Subject();
  //     subject.subscribe(d => console.log(`Subject Subscriber1: ${d}`))
  //     subject.next(2020);
  //     subject.subscribe( d => console.log(`Subject Subscribe2: ${d}`))


  //     //Behaviour Subject
  //     const bSubject = new BehaviorSubject<number>(12);
  //     bSubject.subscribe(d => console.log(`BehaviorSubject Subscriber1: ${d}`));
  //     bSubject.next(200);
  //     bSubject.subscribe(d => console.log(`BehaviorSubject Subscriber2 ${d}`))


  //     //Replay subject
  //     const message$ = new ReplaySubject(2);
  //     message$.next('Hello...');
  //     message$.next('How are you??');
  //     message$.next('How is everything going?');
  //     message$.next('Take care')
  //     message$.subscribe(msg => console.log(`User1: ${msg}`));
  //     message$.next('Get vaccinated...');


  //     //async subject
  //     const asyncSubject$ = new AsyncSubject();
  //     asyncSubject$.next("Value1");
  //     asyncSubject$.next("Value2");
  //     asyncSubject$.next("Value3");
  //     asyncSubject$.subscribe(d => console.log(`User1 ${d}`)); 
  //     asyncSubject$.complete();
  //     asyncSubject$.next("Value4");
  //     asyncSubject$.next("Value5");
  //     asyncSubject$.subscribe(d => console.log(`User2 ${d}`));
  // }

  // ViewChild
  // @ViewChild('myBox') box!:ElementRef;
  // ngAfterViewInit() {
  //   this.box.nativeElement.style.background = 'lightblue';
  //   this.box.nativeElement.innerText = 'ViewChild Works';
   }

  
  //Observables ( (i) values printed at once)
  data: any[] = [];
  // myObservable = new Observable((observer) => {
  //   observer.next([1,2,3,4,5,6])
  // })
  // getData() {
  //   this.myObservable.subscribe((val: any) => {
  //     this.data = val;
  //   })
  // }

  //Observables ( (ii) values printed one after the other)
  myObservable = new Observable((observer) => {
    setTimeout(() => {observer.next(1)}, 1000),
    setTimeout(() => {observer.next(2)}, 2000),
    setTimeout(() => {observer.next(3)}, 3000),
    setTimeout(() => {observer.next(4)}, 4000),
    setTimeout(() => {observer.next(5)}, 5000)
  })
  getData() {
    this.myObservable.subscribe((val) => {
      this.data.push(val)
    })
  }

  @ViewChild('heading') headingRef!: ElementRef
  changeText(){
    this.headingRef.nativeElement.innerText='Text changed'
  }



}

