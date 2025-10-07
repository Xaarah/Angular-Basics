import { Component } from '@angular/core';
import { TopMenuComponent } from './top-menu/top-menu.component';
import { MainmenuComponent } from './mainmenu/mainmenu.component';

@Component({
  selector: 'app-header',
  imports: [TopMenuComponent,MainmenuComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

}
