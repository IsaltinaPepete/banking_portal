import { Component, input } from '@angular/core';

import {
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import {
  LucideDynamicIcon,
  LucideLayoutDashboard,
  LucideUsers,
  LucideWallet,
  LucideArrowLeftRight,
  LucideLandmark,
  LucideLogOut
} from '@lucide/angular';

@Component({
  selector: 'app-sidebar',
  imports: [
    RouterLink,
    RouterLinkActive,
    LucideDynamicIcon,
    LucideLandmark,
    LucideLogOut
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar {

  collapsed = input(false);

  menuItems = [
    {
      label: 'Dashboard',
      route: '/',
      icon: LucideLayoutDashboard,
      exact: true
    },
    {
      label: 'Clientes',
      route: '/customers',
      icon: LucideUsers,
      exact: false
    },
    {
      label: 'Contas',
      route: '/accounts',
      icon: LucideWallet,
      exact: false
    },
    {
      label: 'Transacções',
      route: '/transactions',
      icon: LucideArrowLeftRight,
      exact: false
    }
  ];

}