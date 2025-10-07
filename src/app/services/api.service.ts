import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../Interface/iuser';

@Injectable({
  providedIn: 'root'
})

export class ApiService {

  http = inject(HttpClient)

  //GET API
  getList(): Observable<User[]> {
    const url ="http://localhost:3000/todos"
    return this.http.get<User[]> (url)
  }

  //POST API
  postUser(user:User):Observable<User> {
    const url = "http://localhost:3000/todos"
    return this.http.post<User>(url, user)
  }

  //GET API BY ID
  getUserById(id:string):Observable<User> {
    const url = "http://localhost:3000/todos/"+ id;
    return this.http.get<User>(url)
  }

  //PUT API
  updateUser(user:User):Observable<User> {
    const url = "http://localhost:3000/todos/" + user.id;
    return this.http.put<User>(url, user)
  }

  //DELETE API
  deleteUser(id:number):Observable<User> {
    const url ="http://localhost:3000/todos/" + id
    return this.http.delete<User>(url)
  }
}
