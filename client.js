/**
 * dsh-refresh-button — client half.
 *
 * 会话标题栏右侧的图标组里多一个「↻ 刷新」按钮：点一下重新加载整个页面，
 * 会话列表、工作区、设置都会从磁盘和 Host 重新拉一遍。
 * 桌面端原本没有刷新入口（F5 / Ctrl+R 都未绑定），这个按钮补上这一操作。
 */
window.__ModuleLoader__.load({
  id: 'dsh-refresh-button',
  factory: function (require) {
    'use strict'

    var React = require('react')
    var h = React.createElement
    var NS = 'dsh-refresh-button'
    var SPIN_MS = 220

    var CSS = [
      '.dsh-refresh-button{display:inline-flex;align-items:center;justify-content:center;',
      'width:28px;height:28px;padding:0;border:0;border-radius:7px;background:transparent;',
      'color:var(--dsw-alias-label-secondary);cursor:pointer;',
      'transition:background .12s ease,color .12s ease}',
      '.dsh-refresh-button:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}',
      '.dsh-refresh-button:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}',
      '.dsh-refresh-button[data-spinning="true"]{cursor:progress}',
      '.dsh-refresh-button[data-spinning="true"] svg{animation:dsh-refresh-spin .5s linear infinite}',
      '@keyframes dsh-refresh-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}',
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
        },
        h('path', { d: 'M13.4 8a5.4 5.4 0 1 1-1.6-3.8' }),
        h('path', { d: 'M13.7 2.4v2.8H10.9' }),
      )
    }

    function RefreshButton(props) {
      var t = props.t
      var pair = React.useState(false)
      var spinning = pair[0]
      var setSpinning = pair[1]

      function onClick() {
        if (spinning) return
        setSpinning(true)
        var delay = SPIN_MS
        try {
          if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) delay = 0
        } catch (error) {
          /* matchMedia unavailable: keep the default delay */
        }
        window.setTimeout(function () {
          try {
            window.location.reload()
          } catch (error) {
            /* reload refused: leave the page as is */
          }
        }, delay)
      }

      var label = t('title')
      return h(
        React.Fragment,
        null,
        h('style', { dangerouslySetInnerHTML: { __html: CSS } }),
        h(
          'button',
          {
            type: 'button',
            className: 'dsh-refresh-button',
            'data-spinning': spinning ? 'true' : 'false',
            title: label,
            'aria-label': label,
            onClick: onClick,
          },
          h(Icon),
        ),
      )
    }

    function fallbackTranslate() {
      var zh = false
      try {
        zh = /^zh/i.test((document.documentElement.lang || '') + (navigator.language || ''))
      } catch (error) {
        zh = false
      }
      if (zh) return function () { return '刷新页面（重新加载界面与会话列表）' }
      return function () { return 'Reload the page (refreshes the UI and the session list)' }
    }

    return {
      inject: ['slots'],
      apply: function (ctx) {
        var locale = typeof ctx.get === 'function' ? ctx.get('locale') : undefined
        var t = fallbackTranslate()

        if (locale && typeof locale.register === 'function') {
          ctx.effect(function () {
            var disposeZh = locale.register(NS, 'zh', {
              title: '刷新页面（重新加载界面与会话列表）',
            })
            var disposeEn = locale.register(NS, 'en', {
              title: 'Reload the page (refreshes the UI and the session list)',
            })
            return function () {
              disposeZh()
              disposeEn()
            }
          })
          if (typeof locale.bind === 'function') {
            var bound = locale.bind(NS)
            t = function (key) { return bound(key) }
          }
        }

        var translate = t
        function Bound(props) {
          return h(RefreshButton, { wide: props && props.wide, t: translate })
        }

        ctx.slots.inject('conversation.session.header.utilities', function () {
          return ctx.slots.register(
            {
              name: 'conversation.session.header.utilities',
              id: 'dsh-refresh-button',
              order: -20,
            },
            Bound,
          )
        })
      },
    }
  },
})
