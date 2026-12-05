import { NavGroup } from '@/types';

/**
 * Navigation for the product dashboards.
 * Kept: overview, product (generic table+CRUD), users, forms.
 * Removed with the demo strip: workspaces/teams, kanban, chat, ai-chat,
 * react-query demo, elements, exclusive, profile, notifications, billing.
 */
export const navGroups: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      {
        title: 'Dashboard',
        url: '/dashboard/overview',
        icon: 'dashboard',
        isActive: false,
        shortcut: ['d', 'd'],
        items: []
      },
      {
        title: 'Product',
        url: '/dashboard/product',
        icon: 'product',
        shortcut: ['p', 'p'],
        isActive: false,
        items: []
      },
      {
        title: 'Users',
        url: '/dashboard/users',
        icon: 'user',
        shortcut: ['u', 'u'],
        isActive: false,
        items: []
      }
    ]
  },
  {
    label: 'Build',
    items: [
      {
        title: 'Forms',
        url: '/dashboard/forms',
        icon: 'forms',
        isActive: false,
        items: [
          { title: 'Basic', url: '/dashboard/forms/basic', icon: 'forms' },
          { title: 'Multi-Step', url: '/dashboard/forms/multi-step', icon: 'forms' },
          { title: 'Sheet Form', url: '/dashboard/forms/sheet-form', icon: 'forms' },
          { title: 'Advanced', url: '/dashboard/forms/advanced', icon: 'forms' }
        ]
      }
    ]
  }
];
