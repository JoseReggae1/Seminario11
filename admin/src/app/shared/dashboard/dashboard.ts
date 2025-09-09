import { Component, ViewChild, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MaterialModule } from "../../material/material-module";
import { DrawerMenu } from "../drawer-menu/drawer-menu";
import { MatDrawer } from '@angular/material/sidenav';
import { ScreenSize } from '../../services/screem-size';
import { inject } from '@angular/core';
import { SettingsMenu } from "../settings-menu/settings-menu";

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet, MaterialModule, DrawerMenu, SettingsMenu],      
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
@ViewChild('drawer') drawer!: MatDrawer;

private readonly screenSizeService = inject(ScreenSize);

ismobile = this.screenSizeService.isMobile;

onNavigation(){
  if(this.ismobile()){
    this.drawer.close();
}
}
}
