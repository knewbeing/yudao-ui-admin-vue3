import type { RouteMeta } from 'vue-router'
import { Icon } from '@/components/icon'
import { getMenuUnavailableReason, getRouteTitle } from '@/utils/route-title'

/** 渲染菜单标题（含图标） */
export const useRenderMenuTitle = () => {
  const { t } = useI18n()
  const renderMenuTitle = (meta: RouteMeta) => {
    const { icon } = meta
    const title = meta.title === undefined ? 'Please set title' : getRouteTitle(meta)
    const reason = getMenuUnavailableReason(meta)

    return (
      <>
        {icon ? <Icon icon={icon}></Icon> : undefined}
        <span class="v-menu__title truncate" title={reason}>
          {title}
          {reason ? ` · ${t('layout.menuUnavailable.label')}` : undefined}
        </span>
      </>
    )
  }

  return {
    renderMenuTitle
  }
}
