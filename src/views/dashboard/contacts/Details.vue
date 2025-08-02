<script setup lang="ts">
import { DataTable, type ColumnDef } from '@/components/ui/data-table';
import data from '@/assets/tasks.json';
import { ref, h } from 'vue';
import { Checkbox } from '@/components/ui/checkbox';
import DataTableHeader from '@/components/ui/data-table/DataTableHeader.vue';
import type { Column } from '@tanstack/vue-table';
import { Badge } from '@/components/ui/badge';

interface IData {
  id: string
  title: string
  status: string
  label: string
  priority: string
}

const tagVariants: Record<string, string> = {
  bug: 'danger',
  documentation: 'success',
  feature: 'warning',
};

const tasks = ref(data);
</script>

<template>
  <div>
    <page-header title="Contactos"></page-header>
    <p class="text-muted-foreground">
        Details {{ $route.params.id }}
    </p>
  </div>
</template>
