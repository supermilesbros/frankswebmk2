<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const items = ref<NavigationMenuItem[]>([
  {
    label: 'About Us',
    icon: 'i-lucide-book-open',
    to: '/',
    children: [
      {
        label: 'Introduction',
        description: 'Fully styled and customizable components for Nuxt.',
        icon: 'i-lucide-house'
      },
      {
        label: 'Installation',
        description: 'Learn how to install and configure Nuxt UI in your application.',
        icon: 'i-lucide-cloud-download'
      },
      {
        label: 'Icons',
        icon: 'i-lucide-smile',
        description: 'You have nothing to do, @nuxt/icon will handle it automatically.'
      },
      {
        label: 'Colors',
        icon: 'i-lucide-swatch-book',
        description: 'Choose a primary and a neutral color from your Tailwind CSS theme.'
      },
      {
        label: 'Theme',
        icon: 'i-lucide-cog',
        description: 'You can customize components by using the `class` / `ui` props or in your app.config.ts.'
      }
    ]
  },
  {
    label: 'Rentals',
    icon: 'i-lucide-book-open',
    to: '/rentals',
  },
  {
    label: 'Rentals',
    icon: 'i-lucide-book-open',
    to: '/rentals',
  },
  {
    label: 'Rentals',
    icon: 'i-lucide-book-open',
    to: '/rentals',
  },

])
</script>

<template>
  <UNavigationMenu 
    orientation="horizontal" 
    content-orientation="horizontal" 
    :items="items" 
    variant="link" 
    color="secondary" 
    class="w-full justify-center"
    :ui="{
      viewport: 'bg-background',
      linkLabel: 'text-blue'
    }"
  />
</template>

<style lang="css">

</style>
