import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { MaterialModule } from '../../material/material-module';
import { RouterLink } from '@angular/router';
import { RouterLinkActive } from '@angular/router'; 


@Component({
  selector: 'app-drawer-menu',
  standalone: true,              
  imports: [MaterialModule, RouterLink],
  templateUrl: './drawer-menu.html',
  styleUrls: ['./drawer-menu.scss'] 
})
export class DrawerMenu {

  @Input() ismobile!: boolean;          
  @Output() itemclicked = new EventEmitter<void>();  

  subMenuOpen = signal<string | null>(null);

  toggleSubMenu(menu: string) {
    this.subMenuOpen.set(this.subMenuOpen() === menu ? null : menu);
  }

  handleItemClick() {
    if (this.ismobile) {
      this.itemclicked.emit();
    }
  }
}
