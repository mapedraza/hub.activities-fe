<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface Item {
  title: string
  href: string
}

const $route = useRoute()
const $router = useRouter()

const sidebarNavItems: Item[] = [
  {
    title: 'Profile',
    href: '/dashboard/settings/profile',
  },
  {
    title: 'Account',
    href: '/dashboard/settings/account',
  },
  {
    title: 'Appearance',
    href: '/dashboard/settings/appearance',
  },
  {
    title: 'Notifications',
    href: '/dashboard/settings/notifications',
  },
  {
    title: 'Display',
    href: '/dashboard/settings/display',
  },
]

const handleNavigation = (href: string) => {
  $router.push(href)
}
</script>

<template>
  <nav class="flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1">
    <Button
      v-for="item in sidebarNavItems"
      :key="item.title"
      variant="ghost"
      :class="cn(
        'w-full text-left justify-start',
        $route.path === item.href && 'bg-muted hover:bg-muted',
      )"
      @click="handleNavigation(item.href)"
    >
      {{ item.title }}
    </Button>
  </nav>
</template>