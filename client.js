window.__ModuleLoader__.load({
  id: '@local/dsh-calm',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const STORE = 'dsh-calm.enabled'
    const STYLE_ID = 'dsh-calm-static-motion'
    // Selectors are the exact stable plugin/decorative classes in DSH Desktop 0.3.0-rc.4.
    // Keep functional status spinners and ordinary hover/open transitions.
    const CSS = [
      '.bw-pulse { animation: none !important; opacity: 1 !important; }',
      '.bw-pulse-text { animation: none !important; }',
      '.dsh-theme-glow { animation: none !important; }',
      '._0KdI3W_decoration { display: none !important; }',
      '.qBtc6G_stripTabs { animation: none !important; mask-image: none !important; -webkit-mask-image: none !important; }',
    ].join('\n')
    const listeners = new Set()
    function enabled() {
      try { return localStorage.getItem(STORE) !== 'off' } catch { return true }
    }
    const subscribe = listener => { listeners.add(listener); return () => listeners.delete(listener) }
    function publish() { for (const listener of listeners) listener() }
    function sync() {
      let style = document.getElementById(STYLE_ID)
      if (enabled()) {
        if (!style) {
          style = document.createElement('style')
          style.id = STYLE_ID
          style.textContent = CSS
          document.head.appendChild(style)
        }
      } else if (style) style.remove()
      publish()
    }
    function setEnabled(value) {
      try { localStorage.setItem(STORE, value ? 'on' : 'off') } catch {}
      sync()
    }
    function Setting({ t }) {
      const state = React.useSyncExternalStore(subscribe, enabled, enabled)
      return h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '12px 0' } },
        h('div', { style: { minWidth: 0 } },
          h('div', { style: { color: 'var(--dsw-alias-label-primary)' } }, t('title')),
          h('small', { style: { color: 'var(--dsw-alias-label-secondary)' } }, t('help'))),
        h('button', {
          type: 'button', role: 'switch', 'aria-label': t('title'), 'aria-checked': state,
          onClick: () => setEnabled(!state),
          style: { border: 0, borderRadius: 999, padding: '5px 12px', cursor: 'pointer', color: 'var(--dsw-alias-label-primary)', background: state ? 'var(--dsw-alias-state-business-primary)' : 'var(--dsw-alias-bg-layer-2)' },
        }, state ? t('on') : t('off')))
    }
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const dictionaries = {
          en: { title: 'Reduce decorative animation', help: 'Stop background glow drift, breathing status glow, streaming row shimmer and tab-strip fades. Status spinners remain. Turn off to restore every animation.', on: 'On', off: 'Off' },
          zh: { title: '减少装饰动画', help: '暂停主题光晕漂移、侧栏状态呼吸光、侧栏流式闪烁和标签栏边缘渐隐；保留运行转圈。关闭此项即可恢复全部动画。', on: '已开启', off: '已关闭' },
        }
        const disposers = Object.entries(dictionaries).map(([locale, dict]) => ctx.locale.register('dshCalm', locale, dict))
        const slotDisposer = ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({ name: 'plugins.bundle.config', key: '@local/dsh-calm', locale: 'dshCalm' }, ({ view, t }) => view === 'page' ? h(Setting, { t }) : null))
        sync()
        return () => {
          for (const dispose of disposers) dispose()
          if (typeof slotDisposer === 'function') slotDisposer()
          const style = document.getElementById(STYLE_ID)
          if (style) style.remove()
          listeners.clear()
        }
      },
    }
  },
})
