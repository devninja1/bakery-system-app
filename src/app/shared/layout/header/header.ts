import { Component, Input } from '@angular/core';
import { SidenavService } from '../../../core/services/core/service/sidenav.service';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatIconModule, MatButtonModule, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
@Input() isSmallScreen = false;

  constructor(private sidenavService: SidenavService) {}

  onToggleSidenav() {
    this.sidenavService.toggle();
  }
}
