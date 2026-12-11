import { Component, OnInit, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { HealthApiService } from '../core/services/health-api.service';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="shell">
      <aside class="sidebar">
        <div class="brand">
          <span class="brand-dot"></span>
          <div>
            <div class="brand-name">HuaKoi</div>
            <div class="brand-sub">Huawei Health Desktop</div>
          </div>
        </div>

        <nav class="nav-list">
          <a routerLink="/overview" routerLinkActive="active" class="nav-item">
            Overview
          </a>
          <a routerLink="/workouts" routerLinkActive="active" class="nav-item">
            Workouts
          </a>
          <a routerLink="/heart-rate" routerLinkActive="active" class="nav-item">
            Heart Rate
          </a>
          <a routerLink="/sleep" routerLinkActive="active" class="nav-item">
            Sleep
          </a>
        </nav>

        <div class="sidebar-footer">
          <div class="device-pill">HUAWEI Watch Fit 4 Pro</div>
          <div class="device-sub">Huawei Health Cloud API v2</div>
        </div>
      </aside>

      <div class="main-area">
        <header class="topbar">
          <div class="topbar-left">
            <label class="date-label" for="global-date">Date</label>
            <input
              id="global-date"
              type="date"
              class="date-input"
              [value]="api.selectedDate()"
              (change)="onDateChange($event)"
            />
          </div>

          <div class="topbar-right">
            @if (api.authStatus(); as status) {
              @if (!status.configured) {
                <span class="badge badge-warn">
                  Missing .env: {{ status.missingEnv.join(', ') }}
                </span>
              } @else if (status.authenticated) {
                <span class="badge badge-ok">HUAWEI ID Connected</span>
                <button class="btn" (click)="logout()">Sign out</button>
              } @else {
                <a class="btn btn-primary" [href]="api.loginUrl()">
                  Connect HUAWEI ID
                </a>
              }
            }
          </div>
        </header>

        <main class="content">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
  styles: `
    .shell {
      display: grid;
      grid-template-columns: 240px 1fr;
      min-height: 100vh;
    }
    .sidebar {
      background: var(--bg-surface);
      border-right: 1px solid var(--border-subtle);
      padding: 20px 16px;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 4px 8px;
    }
    .brand-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--accent-orange);
      box-shadow: 0 0 12px rgba(255, 107, 44, 0.7);
    }
    .brand-name {
      font-size: 18px;
      font-weight: 700;
      letter-spacing: -0.02em;
    }
    .brand-sub {
      font-size: 11px;
      color: var(--text-muted);
    }
    .nav-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .nav-item {
      padding: 10px 12px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 500;
      color: var(--text-secondary);
      transition: background 0.15s ease, color 0.15s ease;
    }
    .nav-item:hover {
      background: var(--bg-elevated);
      color: var(--text-primary);
    }
    .nav-item.active {
      background: rgba(255, 107, 44, 0.14);
      color: var(--accent-orange);
      font-weight: 600;
    }
    .sidebar-footer {
      margin-top: auto;
      padding: 12px;
      border-radius: 12px;
      background: var(--bg-elevated);
      border: 1px solid var(--border-subtle);
    }
    .device-pill {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-primary);
    }
    .device-sub {
      font-size: 11px;
      color: var(--text-muted);
      margin-top: 2px;
    }
    .main-area {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 14px 28px;
      border-bottom: 1px solid var(--border-subtle);
      background: rgba(11, 13, 16, 0.85);
      backdrop-filter: blur(8px);
      position: sticky;
      top: 0;
      z-index: 20;
    }
    .topbar-left,
    .topbar-right {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .date-label {
      font-size: 12px;
      color: var(--text-secondary);
      font-weight: 600;
    }
    .date-input {
      background: var(--bg-surface);
      border: 1px solid var(--border-subtle);
      color: var(--text-primary);
      border-radius: 8px;
      padding: 6px 10px;
      font-size: 13px;
    }
    .content {
      padding: 24px 28px 40px;
      max-width: 1400px;
      width: 100%;
    }
    @media (max-width: 900px) {
      .shell {
        grid-template-columns: 1fr;
      }
      .sidebar {
        border-right: none;
        border-bottom: 1px solid var(--border-subtle);
      }
      .nav-list {
        flex-direction: row;
        flex-wrap: wrap;
      }
      .sidebar-footer {
        display: none;
      }
    }
  `,
})
export class ShellComponent implements OnInit {
  readonly api = inject(HealthApiService);

  ngOnInit(): void {
    this.api.loadAuthStatus().subscribe();
  }

  onDateChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    if (value) {
      this.api.selectedDate.set(value);
    }
  }

  logout(): void {
    this.api.logout().subscribe();
  }
}
