import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.html',
  styles: `
    .neu-sidebar {
      background: linear-gradient(180deg, #edf2f8 0%, #e2e8f0 60%, #ece5f3 100%);
      box-shadow: 4px 0 12px rgba(0, 0, 0, 0.06);
      border-right: 1px solid rgba(139, 92, 246, 0.06);
    }

    .neu-logo-icon {
      background: linear-gradient(145deg, #6366f1, #8b5cf6);
      box-shadow: 3px 3px 6px #c8ced5, -3px -3px 6px #ffffff;
    }

    .neu-nav-item:hover {
      background: linear-gradient(145deg, #f0f4fa, #dce2e9);
      box-shadow: 3px 3px 6px #c8ced5, -3px -3px 6px #ffffff;
    }

    .neu-nav-active {
      background: linear-gradient(145deg, #f0f4fa, #dce2e9) !important;
      box-shadow: inset 2px 2px 4px #c8ced5, inset -2px -2px 4px #ffffff !important;
      color: #6366f1 !important;
      font-weight: 600;
    }

    .neu-nav-active i {
      color: #6366f1;
    }
  `,
})
export class Layout {
  menuItems = [
    { label: 'Dashboard', icon: 'pi pi-objects-column', route: '/dashboard', exact: true },
    { label: 'Vista Tecnico', icon: 'pi pi-wrench', route: '/technician', exact: true },
    { label: 'Tecnicos', icon: 'pi pi-users', route: '/technicians', exact: true },
  ];
}
