import { Component, ViewChild, HostListener, OnInit, AfterViewInit } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { SidenavService } from '../../../core/services/core/service/sidenav.service';
import { Subscription } from 'rxjs';
// Import Modules for Standalone Component
import { MatSidenavModule } from '@angular/material/sidenav';
import { CommonModule } from '@angular/common';
// Update the import path if the header.component.ts file is located elsewhere
import { Header  } from '../header/header';
import { Sidenav  } from '../sidenav/sidenav';
import { Footer  } from '../footer/footer';
import { RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-full-layout',
  standalone: true,
  imports: [
    MatSidenavModule,
    CommonModule,
    Header,
    Sidenav,
    Footer,
    RouterOutlet
],
  templateUrl: './full-layout.html',
  styleUrls: ['./full-layout.scss']
})
export class FullLayout implements OnInit, AfterViewInit {
  @ViewChild('sidenav') sidenav!: MatSidenav;
  
  public isSmallScreen = false;
  private sidenavSubscription!: Subscription;

  // Mode: 'over' for small screens, 'side' for large screens (auto-hide logic)
  public get sidenavMode(): 'side' | 'over' {
    return this.isSmallScreen ? 'over' : 'side';
  }

  // Opened: true for large screens, false for small screens (auto-hide logic)
  public get sidenavOpened(): boolean {
    return !this.isSmallScreen;
  }

  constructor(private sidenavService: SidenavService) {}

  ngOnInit() {
    this.checkScreenSize();
    
    // Subscribe to the toggle event from the HeaderComponent
    this.sidenavSubscription = this.sidenavService.sidenavToggle$.subscribe(() => {
      this.sidenav.toggle();
    });
  }

  ngAfterViewInit() {
    // Logic for initial state if needed, but the getters handle it.
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.checkScreenSize();
  }

  checkScreenSize() {
    // 768px is a common breakpoint for tablet/mobile
    const newIsSmallScreen = window.innerWidth < 768;
    
    // If the screen size state has changed, update the property
    if (this.isSmallScreen !== newIsSmallScreen) {
      this.isSmallScreen = newIsSmallScreen;
      
      // If switching from small to large, ensure sidenav is open
      if (!this.isSmallScreen && this.sidenav) {
         // Use setTimeout to wait for change detection if needed, but a direct call usually works.
         this.sidenav.open(); 
      }
    }
  }

  ngOnDestroy() {
    this.sidenavSubscription.unsubscribe();
  }
}