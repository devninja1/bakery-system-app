import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SidenavService {  
// Use a Subject to send a signal to toggle the sidenav
  private sidenavToggleSource = new Subject<void>();
  sidenavToggle$ = this.sidenavToggleSource.asObservable();

  constructor() { }

  public toggle() {
    this.sidenavToggleSource.next();
  }
}