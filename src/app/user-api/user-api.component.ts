import { Component, inject } from '@angular/core';
import { ApiService } from '../services/api.service';
import { User } from '../Interface/iuser';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-api',
  imports: [CommonModule],
  templateUrl: './user-api.component.html',
  styleUrl: './user-api.component.css'
})
export class UserApiComponent {
  apiSer = inject(ApiService)
  displayData: User[] = []
  router = inject(Router)

  ngOnInit() {
    this.getAllUsers() 
  }
  getAllUsers() {
    this.apiSer.getList().subscribe((data) => {
      this.displayData = data
    })
  }

  onEdit(user:User) {
    this.router.navigate(['/form'], {queryParams: {id: user.id} })
  }

  onDelete(id:number) {
    this.apiSer.deleteUser(id).subscribe(() => {
      this.getAllUsers();
    })
  }
}


