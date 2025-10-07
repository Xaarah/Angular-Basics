import { Component } from '@angular/core';
import { LcComponent } from './lc/lc.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-life-cycle',
  imports: [LcComponent, FormsModule],
  templateUrl: './life-cycle.component.html',
  styleUrl: './life-cycle.component.css'
})
export class LifeCycleComponent {
  // new = 'Sarah';
  parentName=''

  showChild:boolean = true;
  toggle() {
    this.showChild = !this.showChild
  }
}

