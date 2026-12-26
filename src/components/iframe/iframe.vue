<script lang="ts" setup>
defineOptions({ name: 'IFrame' })

const props = withDefaults(defineProps<{ src?: string }>(), { src: '' })
const loading = ref(true)
const frameRef = ref<HTMLIFrameElement | null>(null)
const src = computed(() => {
  const { hostname } = window.location
  if (
    !import.meta.env.DEV ||
    !props.src.startsWith(`${import.meta.env.VITE_BASE_URL}/`) ||
    (hostname !== 'localhost' && hostname !== '127.0.0.1')
  ) {
    return props.src
  }
  // 本地后端的内嵌页面与管理端使用同一个回环域名，避免被当成跨站页面。
  return props.src.replace(
    /^(?<scheme>https?:\/\/)(?:localhost|127\.0\.0\.1)(?=[:/])/i,
    `$<scheme>${hostname}`
  )
})

/** 加载完成：通过模板的 @load 绑定，在 iframe 创建时就注册，不会错过加载事件 */
function handleLoad() {
  loading.value = false
}

watch(src, () => {
  loading.value = true
})

/** 卸载 */
onBeforeUnmount(() => {
  if (!frameRef.value) {
    return
  }
  frameRef.value.src = 'about:blank'
})
</script>
<template>
  <div
    v-loading="loading"
    class="w-full h-[calc(100vh-var(--top-tool-height)-var(--tags-view-height)-var(--app-content-padding)-var(--app-content-padding)-2px)]"
  >
    <iframe
      ref="frameRef"
      :src="src"
      @load="handleLoad"
      frameborder="0"
      scrolling="auto"
      height="100%"
      width="100%"
      allowfullscreen="true"
      webkitallowfullscreen="true"
      mozallowfullscreen="true"
    ></iframe>
  </div>
</template>
