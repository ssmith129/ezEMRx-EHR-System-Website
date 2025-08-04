// Centralized navigation configuration for consistent routing
import { 
  Home, 
  FileText, 
  Users, 
  MessageSquare, 
  Settings,
  BarChart3,
  Mail,
  Shield,
  HelpCircle,
  Calendar,
  Activity
} from 'lucide-react';

export interface NavigationItem {
  name: string;
  href: string;
  icon: React.ComponentType<any>;
  badge?: number | string;
  badgeColor?: 'primary' | 'success' | 'warning' | 'error';
  description?: string;
  new?: boolean;
  children?: NavigationItem[];
}

export interface NavigationGroup {
  title: string;
  items: NavigationItem[];
  collapsible?: boolean;
  defaultExpanded?: boolean;
}

export const NAVIGATION_GROUPS: NavigationGroup[] = [
  {
    title: 'Core Functions',
    collapsible: false,
    defaultExpanded: true,
    items: [
      { 
        name: 'Dashboard', 
        href: '/app/dashboard',
        icon: Home,
        description: 'Overview and quick actions'
      },
      { 
        name: 'Smart Charting', 
        href: '/app/charting',
        icon: FileText,
        description: 'AI-enhanced documentation',
        new: true
      }
    ]
  },
  {
    title: 'Patient Care',
    collapsible: true,
    defaultExpanded: true,
    items: [
      { 
        name: 'Patient Search', 
        href: '/app/patients/search',
        icon: Users,
        description: 'Find and manage patients'
      },
      { 
        name: 'Referrals', 
        href: '/app/referrals',
        icon: Users,
        badge: 3,
        badgeColor: 'warning',
        description: 'Manage patient referrals'
      },
      { 
        name: 'Case Notes', 
        href: '/app/notes',
        icon: MessageSquare,
        description: 'Collaborative documentation'
      },
      { 
        name: 'Appointments', 
        href: '/app/appointments',
        icon: Calendar,
        description: 'Schedule and manage appointments'
      }
    ]
  },
  {
    title: 'Analytics & Reports',
    collapsible: true,
    defaultExpanded: false,
    items: [
      { 
        name: 'Reports', 
        href: '/app/reports',
        icon: BarChart3,
        description: 'Analytics and insights'
      },
      { 
        name: 'Compliance', 
        href: '/app/compliance',
        icon: Shield,
        badge: '94%',
        badgeColor: 'success',
        description: 'Compliance monitoring'
      }
    ]
  },
  {
    title: 'Communication',
    collapsible: true,
    defaultExpanded: true,
    items: [
      { 
        name: 'Messages', 
        href: '/app/messages',
        icon: Mail,
        badge: 5,
        badgeColor: 'primary',
        description: 'Secure messaging'
      }
    ]
  },
  {
    title: 'System',
    collapsible: true,
    defaultExpanded: false,
    items: [
      { 
        name: 'Settings', 
        href: '/app/settings',
        icon: Settings,
        description: 'System configuration'
      },
      { 
        name: 'Help & Support', 
        href: '/app/help',
        icon: HelpCircle,
        description: 'Documentation and support'
      }
    ]
  }
];

// Breadcrumb generation helper
export const generateBreadcrumbs = (pathname: string): Array<{label: string, href: string}> => {
  const segments = pathname.split('/').filter(Boolean);
  const breadcrumbs = [{ label: 'ezEMRx', href: '/app/dashboard' }];
  
  // Find the current page in navigation
  const allItems = NAVIGATION_GROUPS.flatMap(group => group.items);
  const currentItem = allItems.find(item => item.href === pathname);
  
  if (currentItem) {
    breadcrumbs.push({ label: currentItem.name, href: currentItem.href });
  }
  
  return breadcrumbs;
};

// Route configuration for consistent routing
export const ROUTE_PATHS = {
  HOME: '/',
  DASHBOARD: '/app/dashboard',
  CHARTING: '/app/charting',
  PATIENTS: {
    SEARCH: '/app/patients/search',
    LIST: '/app/patients/list',
    DETAIL: '/app/patients/:id'
  },
  REFERRALS: '/app/referrals',
  CASE_NOTES: '/app/notes',
  REPORTS: '/app/reports',
  COMPLIANCE: '/app/compliance',
  MESSAGES: '/app/messages',
  APPOINTMENTS: '/app/appointments',
  SETTINGS: '/app/settings',
  HELP: '/app/help'
} as const;

// Helper function to check if current path matches route
export const isActiveRoute = (currentPath: string, routePath: string): boolean => {
  if (routePath.includes(':')) {
    // Handle dynamic routes
    const routePattern = routePath.replace(/:[^/]+/g, '[^/]+');
    const regex = new RegExp(`^${routePattern}$`);
    return regex.test(currentPath);
  }
  return currentPath === routePath;
};