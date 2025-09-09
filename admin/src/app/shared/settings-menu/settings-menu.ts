import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MaterialModule } from '../../material/material-module';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-settings-menu',
  imports: [MatIconModule, MaterialModule, MatButtonModule],
  templateUrl: './settings-menu.html',
  styleUrl: './settings-menu.scss'
})
export class SettingsMenu {

}
