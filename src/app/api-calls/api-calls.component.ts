import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { ActivatedRoute } from '@angular/router';
import { User } from '../Interface/iuser';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-api-calls',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './api-calls.component.html',
  styleUrl: './api-calls.component.css'
})
export class ApiCallsComponent {

  route = inject(ActivatedRoute)
  router = inject(Router)
  apiSer = inject(ApiService)
  reactiveForm!: FormGroup
  userObj:User = {}

  ngOnInit() {
    this.reactiveForm = new FormGroup({
      userId : new FormControl(null),
      title: new FormControl(null),
      comp: new FormControl(false)
    })

    this.route.queryParamMap.subscribe((params) => {
      const id = params.get('id')
      if(id){
        this.apiSer.getUserById(id).subscribe((user) => {
          this.userObj = {...user};
          this.reactiveForm.patchValue(user)
        })
      }
    })

  }

  onFormSubmit() {
    console.log("Form Submitted:", this.reactiveForm.value)

    //POST METHOD
    if(this.reactiveForm.valid){
      const userData = {
        //display in console
        userId: this.reactiveForm.value.userId,
        title: this.reactiveForm.value.title,
        completed: this.reactiveForm.value.comp
      }
      this.apiSer.postUser(userData).subscribe((data) => {
        console.log("Form Submitted", data);
        this.reactiveForm.reset()
      })
    }
    else{
      alert("form is not properly filled.")
    }
  }

  updateUserDetails() {
    const update:User = {
      ...this.userObj,
      ...this.reactiveForm.value,
    }
    this.apiSer.updateUser(update).subscribe((data) => {
      console.log(data);
      if(data){
        this.reactiveForm.reset();
        this.router.navigate(['user'])
      }
    })
  }
}
