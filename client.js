/**
 * dsh-page-reload — client half.
 *
 * Adds a reload control to the session header. Clicking reloads the page
 * through the browser; the Host keeps running. Transient page state can be
 * lost, so the control warns about that in its accessible description and
 * documentation.
 */
window.__ModuleLoader__.load({
  id: 'dsh-page-reload',
  factory: function(require) {
    'use strict'

    var React = require('react')
    var h = React.createElement
    var NS = 'dsh-page-reload'
    var SLOT = 'conversation.session.header.utilities'
    var COOLDOWN_MS = 1000

    var LOCALES = {
      zh: {
        title: '刷新页面（重新加载界面与会话列表）',
        description: '重新加载当前页面并重新连接 Host；不会重启 Host，未提交的输入或未持久化的附件可能丢失。',
      },
      en: {
        title: 'Reload the page (refreshes the UI and the session list)',
        description: 'Reloads the current page and reconnects to the Host. The Host is not restarted; unsent input and unsaved attachments may be lost.',
      },
    }

    var CSS = [
      '.dsh-page-reload{display:inline-flex;align-items:center;justify-content:center;',
      'width:28px;height:28px;padding:0;border:0;border-radius:7px;background:transparent;',
      'color:var(--dsw-alias-label-secondary);cursor:pointer;flex:none;',
      'transition:background-color .12s ease,color .12s ease}',
      '.dsh-page-reload:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}',
      '.dsh-page-reload:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}',
      '.dsh-page-reload svg{display:block}',
      '@media (prefers-reduced-motion:reduce){.dsh-page-reload{transition:none}}',
    ].join('')

    function Icon() {
      return h(
        'svg',
        {
          viewBox: '0 0 16 16',
          width: 16,
          height: 16,
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
          focusable: 'false',
        },
        h('path', { d: 'M13.4 8a5.4 5.4 0 1 1-1.6-3.8' }),
        h('path', { d: 'M13.7 2.4v2.8H10.9' }),
      )
    }

    function RefreshButton(props) {
      var t = props.t
      var lastAttempt = React.useRef(0)
      var label = t('title')
      var description = t('description')

      function onClick() {
        var now = Date.now()
        if (now - lastAttempt.current < COOLDOWN_MS) return
        lastAttempt.current = now
        try {
          window.location.reload()
        } catch (error) {
          // If the browser refuses synchronously, keep the control retryable.
          lastAttempt.current = 0
          console.error('[dsh-page-reload] reload failed:', error)
        }
      }

      return h(
        React.Fragment,
        null,
        h('style', { dangerouslySetInnerHTML: { __html: CSS } }),
        h(
          'button',
          {
            type: 'button',
            className: 'dsh-page-reload',
            title: label,
            'aria-label': label,
            'aria-description': description,
            onClick: onClick,
          },
          h(Icon),
        ),
      )
    }

    return {
      inject: ['slots', 'locale'],
      apply: function(ctx) {
        ctx.effect(function() {
          return ctx.locale.register(NS, LOCALES)
        })
        ctx.slots.inject(SLOT, function() {
          return ctx.slots.register(
            { name: SLOT, id: NS, order: -20, locale: NS },
            RefreshButton,
          )
        })
      },
    }
  },
})
