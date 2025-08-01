interface IDashboardMenus {
  title: string
  icon: string
  path: string
  description?: string
  hidden?: boolean
}

export const SIDEBAR_EXPAND_WIDTH = 280;
export const SIDEBAR_COLLAPSED_WIDTH = 72;
export const APP_MENU: Record<string, { name: string, routes: IDashboardMenus[] }> = {
  main: {
    name: 'General',
    routes: [
      {
        title: 'Estado general',
        icon: 'LayoutDashboard',
        path: 'overview',
      },
      {
        title: 'Contactos',
        icon: 'CircleUser',
        path: 'contacts',
        description: 'Gestionar Contactos'
      },
      {
        title: 'Organizaciones',
        icon: 'Building2',
        path: 'organizations',
        description: 'Gestionar Organizaciones'
      },
      {
        title: 'Actividades',
        icon: 'Handshake',
        path: 'activities',
        description: 'Gestionar Actividades'
      },
      {
        title: 'Carga de datos',
        icon: 'FileUp',
        path: 'data-upload',
        description: 'Gestionar Carga de datos'
      },
    ],
  },
  settings: {
    name: 'Configuración',
    routes: [
      {
        path: 'user',
        title: 'User',
        icon: 'Users',
        description: 'Manage User'
      },
      {
        path: 'settings',
        title: 'Settings',
        icon: 'Settings2',
        description: 'Settings'
      },
    ],
  },
};

export const globalSearch = {

};
