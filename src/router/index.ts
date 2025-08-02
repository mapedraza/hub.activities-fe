import { createRouter, createWebHistory, type RouteMeta } from 'vue-router'
import DashboardLayoutVue from '@/layouts/dashboard.vue';

interface IRouteMeta {
  title: string
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/dashboard/overview',
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/Login.vue'),
      meta: {
        title: 'Login',
      } as RouteMeta & IRouteMeta,
    },
    {
      path: '/dashboard',
      component: DashboardLayoutVue,
      redirect: '/dashboard',
      meta: {
        title: 'Dashboard',
      },
      children: [
        {
          path: '',
          redirect: '/dashboard/overview'
        },
        {
          path: 'overview',
          name: 'overview',
          component: () => import('@/views/dashboard/overview/Index.vue'),
          meta: {
            title: 'Home',
          } as RouteMeta & IRouteMeta
        },
        {
          path: 'contacts',
          name: 'contacts',
          children: [
            {
              path: '',
              component: () => import('@/views/dashboard/contacts/Index.vue'),
            },
            {
              path: ':id',
              name: 'contact_details',
              component: () => import('@/views/dashboard/contacts/Details.vue'),
              meta: {
                title: 'Details',
              } as RouteMeta & IRouteMeta
            }
          ],
          meta: {
            title: 'Contacts',
          } as RouteMeta & IRouteMeta
        },
        {
          path: 'organizations',
          name: 'organizations',
          component: () => import('@/views/dashboard/organizations/Index.vue'),
          meta: {
            title: 'Organizations',
          } as RouteMeta & IRouteMeta
        },
        {
          path: 'activities',
          name: 'activities',
          component: () => import('@/views/dashboard/activities/Index.vue'),
          meta: {
            title: 'Activities',
          } as RouteMeta & IRouteMeta
        },
        {
          path: 'data-upload',
          name: 'data_upload',
          component: () => import('@/views/dashboard/data-upload/Index.vue'),
          meta: {
            title: 'Data Upload',
          } as RouteMeta & IRouteMeta
        },
        {
          name: 'user',
          path: 'user',
          component: () => import('@/views/dashboard/user/Index.vue'),
          meta: {
            title: 'User',
          } as RouteMeta & IRouteMeta
        },
        {
          path: 'settings',
          name: 'settings_index',
          redirect: '/dashboard/settings/profile',
          children: [
            {
              path: '',
              redirect: '/dashboard/settings/profile'
            },
            {
              path: 'account',
              name: 'settings_account',
              component: () => import('@/views/dashboard/settings/Account.vue'),
              meta: {
                title: 'Settings Account',
              }
            },
            {
              path: 'appearance',
              name: 'settings_appearance',
              component: () => import('@/views/dashboard/settings/Appearance.vue'),
              meta: {
                title: 'Settings Appearance',
              }
            },
            {
              path: 'profile',
              name: 'settings_profile',
              component: () => import('@/views/dashboard/settings/Profile.vue'),
              meta: {
                title: 'Settings Profile',
              }
            }
          ],
          meta: {
            title: 'Settings',
          } as RouteMeta & IRouteMeta
        },

      ],
    },
    {
      path: '/:pathMatch(.*)',
      name: 'not-found',
      component: () => import('@/views/404.vue'),
      meta: {
        title: 'Page Not Found',
      } as RouteMeta & IRouteMeta,
    },
  ]
});

router.beforeEach((to, from, next) => {
  // Set document title
  document.title = to.meta.title as string;
  
  // Fix for Vue Router missing params issue
  // This prevents navigation errors when moving between routes
  Object.keys(from.params).forEach(key => {
    if (to.params[key] === undefined) {
      to.params[key] = ' ';
    }
  });
  
  next();
})

export default router
