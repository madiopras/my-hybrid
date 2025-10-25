import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router, NavigationEnd, RouterModule } from '@angular/router';
import { AuthService } from './services/auth.service';
import { JwtResponse } from './models/user.model';

// Angular Material Imports
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatBadgeModule } from '@angular/material/badge';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatRippleModule } from '@angular/material/core';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    RouterOutlet,
    RouterModule,
    MatSidenavModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatMenuModule,
    MatCardModule,
    MatDividerModule,
    MatSnackBarModule,
    MatBadgeModule,
    MatChipsModule,
    MatTooltipModule,
    MatProgressBarModule,
    MatRippleModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'My Hybrid App';
  sidebarOpen: boolean = true;
  currentPageTitle: string = 'Dashboard';
  
  menuItems: any[] = [];
  userMenuItems: any[] = [];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeMenuItems();
    this.setupRouterListener();
    this.setupResponsiveSidebar();
  }

  initializeMenuItems(): void {
    this.menuItems = [
      {
        label: 'Dashboard',
        icon: 'dashboard',
        routerLink: ['/dashboard']
      },
      {
        label: 'Users',
        icon: 'people',
        routerLink: ['/users']
      },
      {
        label: 'Settings',
        icon: 'settings',
        routerLink: ['/settings']
      },
      {
        label: 'Reports',
        icon: 'assessment',
        routerLink: ['/reports']
      },
      {
        label: 'Help',
        icon: 'help',
        routerLink: ['/help']
      }
    ];

    this.userMenuItems = [
      {
        label: 'Profile',
        icon: 'person',
        action: () => this.navigateToProfile()
      },
      {
        label: 'Settings',
        icon: 'settings',
        action: () => this.navigateToSettings()
      },
      {
        label: 'Logout',
        icon: 'logout',
        action: () => this.logout()
      }
    ];
  }

  setupRouterListener(): void {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event) => {
        if (event instanceof NavigationEnd) {
          this.updatePageTitle(event.url);
        }
      });
  }

  updatePageTitle(url: string): void {
    const routeMap: { [key: string]: string } = {
      '/dashboard': 'Dashboard',
      '/users': 'Users',
      '/settings': 'Settings',
      '/reports': 'Reports',
      '/help': 'Help'
    };
    
    this.currentPageTitle = routeMap[url] || 'Dashboard';
  }

  getCurrentPageTitle(): string {
    return this.currentPageTitle;
  }

  getCurrentUser(): JwtResponse | null {
    return this.authService.getCurrentUser();
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  navigateToProfile(): void {
    console.log('Navigate to profile');
  }

  navigateToSettings(): void {
    this.router.navigate(['/settings']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  setupResponsiveSidebar(): void {
    // Auto-hide sidebar on mobile
    if (window.innerWidth <= 768) {
      this.sidebarOpen = false;
    }
    
    // Listen for window resize
    window.addEventListener('resize', () => {
      if (window.innerWidth <= 768) {
        this.sidebarOpen = false;
      } else {
        this.sidebarOpen = true;
      }
    });
  }
}
