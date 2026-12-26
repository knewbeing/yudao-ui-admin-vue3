<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { useI18n } from '@/hooks/web/useI18n'
import { getMenuUnavailableReason, getRouteTitle } from '@/utils/route-title'

defineOptions({ name: 'MenuUnavailable' })

const route = useRoute()
const { t } = useI18n()

const title = computed(() => getRouteTitle(route.meta) || t('layout.menuUnavailable.label'))
const reason = computed(() => getMenuUnavailableReason(route.meta) || '')
</script>

<template>
  <ElResult icon="warning" :title="title" :sub-title="reason" />
</template>
