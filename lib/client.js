window.__ModuleLoader__.load({
  id: 'dsh-session-overview',
  factory: (require) => {
    var module = { exports: {} }
    var exports = module.exports

    const React = require('react')
    const { createElement: h, useEffect, useRef, useState } = React

    /** Locale namespace and the id/label of the tab this package contributes. */
    const NS = 'sessionOverview'
    const VIEW_ID = 'overview'

    const zh = {
      'view.label': '概览',
      eyebrow: '会话视图',
      'hero.subtitle': '一屏读懂本次会话的活动、用量与轮次。',
      'hero.updated': '最近活动 {time}',
      'status.running': '运行中',
      'status.idle': '空闲',
      'status.blank': '新会话',
      'status.loading': '载入中',
      'status.error': '连接异常',
      'status.removed': '已移除',
      'metric.turns': '轮次',
      'metric.turns.hint': '{steps} 个步骤',
      'metric.steps': '步骤',
      'metric.steps.hint': '模型与工具执行记录',
      'metric.tokens': '总 Token',
      'metric.tokens.hint': '输入 {input} · 输出 {output}',
      'metric.tokens.empty': '尚无用量',
      'metric.context': '上下文',
      'metric.context.hint': '{used} / {window}',
      'metric.context.empty': '尚未采样',
      'section.info': '会话信息',
      'section.metrics': '概览指标',
      'section.usage': '用量与耗时',
      'section.timeline': '轮次时间线',
      'details.id': '会话 ID',
      'details.workspace': '工作区',
      'details.preset': '代理预设',
      'details.model': '模型',
      'details.updated': '最近活动',
      'details.history': '历史',
      'details.history.all': '已加载全部',
      'details.history.more': '可继续加载更早记录',
      'details.parent': '父会话',
      'details.origin': '来源',
      'details.origin.subagent': '子代理',
      'value.none': '无',
      'value.unknown': '未知',
      copy: '复制',
      copied: '已复制',
      'copy.failed': '复制失败',
      'usage.scope': '全会话',
      'usage.total': '累计 Token',
      'usage.input': '未缓存输入',
      'usage.output': '输出',
      'usage.cacheRead': '缓存读取',
      'usage.cacheWrite': '缓存写入',
      'usage.empty': '本会话尚未记录 Token 用量。',
      'context.label': '上下文占用',
      'context.none': '尚未收到上下文采样。',
      'timing.model': '模型耗时',
      'timing.tools': '工具耗时',
      'timing.ttft': '平均首字',
      'timing.decode': '解码速度',
      'timing.empty': '—',
      'timeline.count': '{count} 轮',
      'timeline.recent': '最近 {count} / 共 {total} 轮',
      'timeline.empty': '还没有轮次。发出第一条消息后，会话脉络会出现在这里。',
      'timeline.expand': '展开全部',
      'timeline.collapse': '只看最近',
      'timeline.promptEmpty': '（未记录提示词）',
      'timeline.responseEmpty': '（等待回复）',
      'timeline.responseMissing': '（无回复记录）',
    }

    const en = {
      'view.label': 'Overview',
      eyebrow: 'Session overview',
      'hero.subtitle': 'A compact read of this session’s activity, usage, and turns.',
      'hero.updated': 'Updated {time}',
      'status.running': 'Running',
      'status.idle': 'Idle',
      'status.blank': 'New session',
      'status.loading': 'Loading',
      'status.error': 'Connection error',
      'status.removed': 'Removed',
      'metric.turns': 'Turns',
      'metric.turns.hint': '{steps} steps',
      'metric.steps': 'Steps',
      'metric.steps.hint': 'Recorded model and tool steps',
      'metric.tokens': 'Tokens',
      'metric.tokens.hint': '{input} in · {output} out',
      'metric.tokens.empty': 'No usage yet',
      'metric.context': 'Context',
      'metric.context.hint': '{used} of {window}',
      'metric.context.empty': 'Not sampled yet',
      'section.info': 'Session',
      'section.metrics': 'At a glance',
      'section.usage': 'Usage & timing',
      'section.timeline': 'Turn timeline',
      'details.id': 'Session ID',
      'details.workspace': 'Workspace',
      'details.preset': 'Agent preset',
      'details.model': 'Model',
      'details.updated': 'Last activity',
      'details.history': 'History',
      'details.history.all': 'Fully loaded',
      'details.history.more': 'Older records available',
      'details.parent': 'Parent session',
      'details.origin': 'Origin',
      'details.origin.subagent': 'Subagent',
      'value.none': 'None',
      'value.unknown': 'Unknown',
      copy: 'Copy',
      copied: 'Copied',
      'copy.failed': 'Copy failed',
      'usage.scope': 'Whole session',
      'usage.total': 'Total tokens',
      'usage.input': 'Uncached input',
      'usage.output': 'Output',
      'usage.cacheRead': 'Cache read',
      'usage.cacheWrite': 'Cache write',
      'usage.empty': 'No token usage has been recorded for this session.',
      'context.label': 'Context occupancy',
      'context.none': 'No context sample yet.',
      'timing.model': 'Model time',
      'timing.tools': 'Tool time',
      'timing.ttft': 'Avg. first token',
      'timing.decode': 'Decode speed',
      'timing.empty': '—',
      'timeline.count': '{count} turns',
      'timeline.recent': 'Latest {count} of {total} turns',
      'timeline.empty': 'No turns yet. Once the conversation starts, its arc will appear here.',
      'timeline.expand': 'Show all',
      'timeline.collapse': 'Show latest',
      'timeline.promptEmpty': '(no prompt captured)',
      'timeline.responseEmpty': '(awaiting response)',
      'timeline.responseMissing': '(no response recorded)',
    }

    // Injected once per module materialization and claimed by the client module
    // system (the same convention the shipped client plugins use).
    const CSS_TAG = 'dsh-session-overview/SessionOverview.css'
    const css = `
.dsv-root {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxs-12);
  font-variant-numeric: tabular-nums;
}

.dsv-scroll {
  box-sizing: border-box;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 30px 28px calc(var(--dsh-composer-height, 152px) + 28px);
  scrollbar-gutter: stable;
}

.dsv-scroll:focus-visible {
  outline: 1px solid var(--dsw-alias-state-business-primary);
  outline-offset: -1px;
}

.dsv-page {
  width: 100%;
  max-width: 1040px;
  margin: 0 auto;
}

.dsv-hero {
  padding: 2px 2px 20px;
}

.dsv-kicker-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.dsv-kicker {
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  font-weight: 600;
  letter-spacing: .09em;
  text-transform: uppercase;
}

.dsv-status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  flex: none;
  padding: 4px 9px 4px 7px;
  border: .5px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxs-12);
  line-height: 16px;
}

.dsv-status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-state-idle-primary);
}

.dsv-status-running .dsv-status-dot {
  background: var(--dsw-alias-state-success-primary);
  box-shadow: 0 0 0 0 color-mix(in srgb, var(--dsw-alias-state-success-primary) 45%, transparent);
  animation: dsv-pulse 1.8s ease-out infinite;
}

.dsv-status-danger .dsv-status-dot { background: var(--dsw-alias-state-error-primary); }
.dsv-status-warn .dsv-status-dot { background: var(--dsw-alias-state-warn-primary); }
.dsv-status-muted .dsv-status-dot { background: var(--dsw-alias-state-idle-primary); }

@keyframes dsv-pulse {
  0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--dsw-alias-state-success-primary) 45%, transparent); }
  70% { box-shadow: 0 0 0 5px color-mix(in srgb, var(--dsw-alias-state-success-primary) 0%, transparent); }
  100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--dsw-alias-state-success-primary) 0%, transparent); }
}

.dsv-title {
  margin: 12px 0 0;
  font-size: 28px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -.02em;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

.dsv-subtitle {
  margin: 7px 0 0;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxs-12);
  line-height: 19px;
}

.dsv-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 15px;
}

.dsv-chip {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 3px 9px;
  border: .5px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  line-height: 17px;
}

.dsv-chip-quiet {
  border-color: transparent;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
}

.dsv-alert {
  margin-bottom: 16px;
  padding: 10px 12px;
  border: .5px solid var(--dsw-alias-state-error-secondary);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-state-error-primary);
  font: var(--dsw-font-xxs-12);
  line-height: 18px;
}

.dsv-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 11px;
  margin: 4px 0 16px;
}

.dsv-metric {
  min-width: 0;
  padding: 14px 15px 13px;
  border: .5px solid var(--dsw-alias-border-l2);
  border-radius: 14px;
  background: var(--dsw-alias-bg-layer-1);
}

.dsv-metric-label {
  display: block;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  font-weight: 500;
  letter-spacing: .03em;
}

.dsv-metric-value {
  display: block;
  margin-top: 5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 25px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -.02em;
}

.dsv-metric-hint {
  display: block;
  margin-top: 5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  line-height: 15px;
}

.dsv-grid {
  display: grid;
  grid-template-columns: minmax(0, .92fr) minmax(0, 1.28fr);
  align-items: start;
  gap: 14px;
}

.dsv-panel {
  min-width: 0;
  padding: 17px 19px 18px;
  border: .5px solid var(--dsw-alias-border-l2);
  border-radius: 16px;
  background: var(--dsw-alias-bg-layer-1);
}

.dsv-panel + .dsv-panel {
  margin-top: 14px;
}

/* The two grid panels sit side by side, while the timeline panel below the
   grid still needs the vertical gap. The grid collapses to one column at the
   narrow breakpoint, where the second panel gets its gap back. */
.dsv-grid .dsv-panel + .dsv-panel { margin-top: 0; }
.dsv-grid + .dsv-panel { margin-top: 14px; }

.dsv-panel-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.dsv-panel-head h2 {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}

.dsv-panel-hint {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
}

.dsv-rows {
  display: flex;
  flex-direction: column;
  margin: 12px 0 0;
}

.dsv-row {
  display: grid;
  grid-template-columns: 78px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  padding: 9px 0;
  border-top: .5px solid var(--dsw-alias-border-l1);
}

.dsv-row:first-child { border-top: 0; }

.dsv-row-label {
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxs-12);
}

.dsv-row-value {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxs-12);
}

.dsv-value {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsv-code {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  padding: 2px 6px;
  border-radius: 5px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-family: var(--dsw-font-family-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-size: 11px;
  line-height: 17px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsv-copy {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 3px;
  max-width: 92px;
  padding: 2px 5px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  font: inherit;
  font-size: 10.5px;
  line-height: 16px;
  cursor: pointer;
}

.dsv-copy:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-secondary); }
.dsv-copy:focus-visible { outline: 1px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
.dsv-copy[data-state="copied"] { color: var(--dsw-alias-state-success-primary); }
.dsv-copy[data-state="failed"] { color: var(--dsw-alias-state-error-primary); }
.dsv-copy-icon { font-size: 11px; line-height: 1; }
.dsv-copy-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.dsv-total-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-top: 14px;
}

.dsv-total-label {
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxs-12);
}

.dsv-total-value {
  font-size: 24px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: -.02em;
}

.dsv-stack {
  display: flex;
  gap: 2px;
  box-sizing: border-box;
  height: 9px;
  margin: 11px 0 13px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2);
}

.dsv-seg {
  min-width: 2px;
  height: 100%;
}

.dsv-seg-input { background: var(--dsw-alias-state-business-primary); }
.dsv-seg-output { background: var(--dsw-alias-state-success-primary); }
.dsv-seg-cache-read { background: var(--dsw-alias-state-warn-primary); }
.dsv-seg-cache-write { background: var(--dsw-alias-brand-primary); }

.dsv-legend {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px 16px;
}

.dsv-legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
}

.dsv-legend-dot {
  width: 7px;
  height: 7px;
  flex: none;
  border-radius: 2px;
}

.dsv-legend-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dsv-legend-value { margin-left: auto; color: var(--dsw-alias-label-secondary); font-weight: 500; }

.dsv-divider {
  height: .5px;
  margin: 15px 0 13px;
  background: var(--dsw-alias-border-l1);
}

.dsv-context-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxs-12);
}

.dsv-context-percent { color: var(--dsw-alias-label-primary); font-weight: 600; }

.dsv-meter {
  height: 7px;
  margin-top: 8px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2);
}

.dsv-meter-fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  transition: width .3s ease;
}

.dsv-meter-ok { background: var(--dsw-alias-state-success-primary); }
.dsv-meter-warn { background: var(--dsw-alias-state-warn-primary); }
.dsv-meter-danger { background: var(--dsw-alias-state-error-primary); }

.dsv-context-hint {
  margin-top: 6px;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
}

.dsv-timing {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.dsv-timing-cell {
  min-width: 0;
  padding: 8px 9px;
  border-radius: 9px;
  background: var(--dsw-alias-bg-layer-2);
}

.dsv-timing-label {
  display: block;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  line-height: 14px;
}

.dsv-timing-value {
  display: block;
  margin-top: 3px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
}

.dsv-button {
  padding: 3px 9px;
  border: .5px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxxs-11);
  line-height: 16px;
  cursor: pointer;
}

.dsv-button:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsv-button:focus-visible { outline: 1px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }

.dsv-timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  margin: 13px 0 0;
  padding: 0;
  list-style: none;
}

.dsv-timeline::before {
  content: "";
  position: absolute;
  top: 15px;
  bottom: 16px;
  left: 13px;
  width: .5px;
  background: var(--dsw-alias-border-l2);
}

.dsv-turn {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 7px 0;
}

.dsv-turn-index {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  flex: none;
  width: 27px;
  height: 27px;
  margin-top: 1px;
  border: .5px solid var(--dsw-alias-border-l2);
  border-radius: 50%;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  font-weight: 600;
}

.dsv-turn-body {
  min-width: 0;
  flex: 1;
  padding: 1px 0 12px;
  border-bottom: .5px solid var(--dsw-alias-border-l1);
}

.dsv-turn:last-child .dsv-turn-body { border-bottom: 0; padding-bottom: 2px; }

.dsv-turn-prompt {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxs-12);
  line-height: 19px;
  overflow-wrap: anywhere;
}

.dsv-turn-response {
  margin: 4px 0 0;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxs-12);
  line-height: 18px;
  overflow-wrap: anywhere;
}

.dsv-turn-response-empty { color: var(--dsw-alias-label-tertiary); }

.dsv-empty {
  margin-top: 13px;
  padding: 26px 20px;
  border: .5px dashed var(--dsw-alias-border-l2);
  border-radius: 12px;
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxs-12);
  line-height: 19px;
  text-align: center;
}

.dsv-placeholder { color: var(--dsw-alias-label-tertiary); }

@media (max-width: 900px) {
  .dsv-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .dsv-grid { grid-template-columns: minmax(0, 1fr); }
  .dsv-grid .dsv-panel + .dsv-panel { margin-top: 14px; }
}

@media (max-width: 620px) {
  .dsv-scroll { padding: 22px 15px calc(var(--dsh-composer-height, 152px) + 22px); }
  .dsv-title { font-size: 22px; }
  .dsv-kicker-row { align-items: flex-start; flex-direction: column; gap: 9px; }
  .dsv-metrics { gap: 8px; }
  .dsv-metric { padding: 12px 12px 11px; }
  .dsv-metric-value { font-size: 22px; }
  .dsv-panel { padding: 15px 14px 16px; }
  .dsv-row { grid-template-columns: 68px minmax(0, 1fr); gap: 9px; }
  .dsv-copy-text { display: none; }
  .dsv-timing { grid-template-columns: minmax(0, 1fr); }
}

@media (prefers-reduced-motion: reduce) {
  .dsv-status-running .dsv-status-dot { animation: none; }
  .dsv-meter-fill { transition: none; }
}
`

    if (typeof document !== 'undefined' && document.querySelector(`style[data-plugin-css=${JSON.stringify(CSS_TAG)}]`) === null) {
      const tag = document.createElement('style')
      tag.dataset.plugin = 'dsh-session-overview'
      tag.dataset.pluginCss = CSS_TAG
      tag.textContent = css
      document.head.appendChild(tag)
    }

    const numberFormat = new Intl.NumberFormat(undefined)
    const compactFormat = new Intl.NumberFormat(undefined, { notation: 'compact', maximumFractionDigits: 1 })

    /** Format an integer with grouping, leaving non-finite values as an em dash. */
    function formatNumber(value) {
      return Number.isFinite(value) ? numberFormat.format(Math.round(value)) : '—'
    }

    /** Compact form for headline figures (1.2K, 3.4M). */
    function formatCompact(value) {
      if (!Number.isFinite(value)) return '—'
      return value >= 1000 ? compactFormat.format(value) : numberFormat.format(Math.round(value))
    }

    /** Human-friendly wall time from milliseconds. */
    function formatDuration(value) {
      if (!Number.isFinite(value) || value < 0) return '—'
      if (value < 1000) return `${Math.round(value)}ms`
      const seconds = value / 1000
      if (seconds < 60) return `${seconds < 10 ? seconds.toFixed(1) : Math.round(seconds)}s`
      const minutes = Math.floor(seconds / 60)
      const remainder = Math.round(seconds % 60)
      if (minutes < 60) return remainder === 0 ? `${minutes}m` : `${minutes}m ${remainder}s`
      const hours = Math.floor(minutes / 60)
      const restMinutes = minutes % 60
      return restMinutes === 0 ? `${hours}h` : `${hours}h ${restMinutes}m`
    }

    /** Local date and time for the last activity stamp. */
    function formatDateTime(value) {
      if (!Number.isFinite(value) || value <= 0) return '—'
      const date = new Date(value)
      if (Number.isNaN(date.valueOf())) return '—'
      try {
        return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date)
      } catch {
        return date.toLocaleString()
      }
    }

    /** Safe numeric read from a projection payload. */
    function finite(value) {
      return typeof value === 'number' && Number.isFinite(value) ? value : 0
    }

    /** Join class names, dropping falsey entries. */
    function cx() {
      return Array.prototype.filter.call(arguments, Boolean).join(' ')
    }

    /** Status pill derived from the session lifecycle snapshot. */
    function statusOf(session, t) {
      if (session === undefined) return { tone: 'muted', label: t('status.loading') }
      if (session.removed) return { tone: 'muted', label: t('status.removed') }
      if (session.openState === 'error') return { tone: 'danger', label: t('status.error') }
      if (session.openState === 'loading') return { tone: 'warn', label: t('status.loading') }
      if (session.running) return { tone: 'running', label: t('status.running') }
      if (session.blank) return { tone: 'muted', label: t('status.blank') }
      return { tone: 'muted', label: t('status.idle') }
    }

    /** Copy-to-clipboard control with a transient confirmation state. */
    function CopyButton({ text, t }) {
      const [state, setState] = useState('idle')
      const timer = useRef(null)
      const alive = useRef(true)
      useEffect(() => () => {
        alive.current = false
        if (timer.current !== null) clearTimeout(timer.current)
      }, [])
      const copy = async () => {
        let ok = false
        try {
          if (typeof navigator !== 'undefined' && navigator.clipboard !== undefined) {
            await navigator.clipboard.writeText(text)
            ok = true
          }
        } catch {
          ok = false
        }
        if (!ok) {
          try {
            const area = document.createElement('textarea')
            area.value = text
            area.setAttribute('readonly', '')
            area.style.position = 'fixed'
            area.style.opacity = '0'
            document.body.appendChild(area)
            area.select()
            ok = document.execCommand('copy')
            area.remove()
          } catch {
            ok = false
          }
        }
        if (!alive.current) return
        setState(ok ? 'copied' : 'failed')
        if (timer.current !== null) clearTimeout(timer.current)
        timer.current = setTimeout(() => {
          if (alive.current) setState('idle')
        }, 1600)
      }
      const label = state === 'copied' ? t('copied') : state === 'failed' ? t('copy.failed') : t('copy')
      return h('button', {
        type: 'button',
        className: 'dsv-copy',
        title: label,
        'aria-label': label,
        'data-state': state,
        onClick: () => { void copy() },
      },
        h('span', { className: 'dsv-copy-icon', 'aria-hidden': 'true' }, state === 'copied' ? '✓' : state === 'failed' ? '!' : '⧉'),
        h('span', { className: 'dsv-copy-text' }, label),
      )
    }

    /** One label/value row with an optional copy affordance. */
    function InfoRow({ label, value, code, copyText, t }) {
      const body = code
        ? h('code', { className: 'dsv-code', title: value }, value)
        : h('span', { className: 'dsv-value', title: value }, value)
      return h('div', { className: 'dsv-row' },
        h('dt', { className: 'dsv-row-label' }, label),
        h('dd', { className: 'dsv-row-value' }, body, copyText ? h(CopyButton, { text: copyText, t }) : null),
      )
    }

    /** A headline metric card. */
    function Metric({ label, value, hint }) {
      return h('article', { className: 'dsv-metric' },
        h('span', { className: 'dsv-metric-label' }, label),
        h('span', { className: 'dsv-metric-value', title: value }, value),
        h('span', { className: 'dsv-metric-hint', title: hint }, hint),
      )
    }

    /** One turn row in the session timeline. */
    function TurnRow({ turn, t, live }) {
      const emptyResponse = turn.response === ''
        ? (live ? t('timeline.responseEmpty') : t('timeline.responseMissing'))
        : turn.response
      return h('li', { className: 'dsv-turn' },
        h('span', { className: 'dsv-turn-index', title: `T${turn.turn}` }, `T${turn.turn}`),
        h('div', { className: 'dsv-turn-body' },
          h('p', { className: 'dsv-turn-prompt' }, turn.prompt === '' ? t('timeline.promptEmpty') : turn.prompt),
          h('p', { className: cx('dsv-turn-response', turn.response === '' && 'dsv-turn-response-empty') }, emptyResponse),
        ),
      )
    }

    /**
     * The Overview tab body. It is deliberately read-only: all values come
     * from the standard session/projection hooks, so switching tabs or
     * paging older history never mutates the conversation.
     */
    function SessionOverviewView(props) {
      const { sessionId, useSession, useSessions, useProjection, t } = props
      const session = useSession(snapshot => snapshot)
      const row = useSessions(state => state.byId[sessionId])
      const titleValue = useProjection('title')
      const presetValue = useProjection('agentPreset')
      const modelSelection = useProjection('modelSelection')
      const statsValue = useProjection('sessionStats')
      const usageValue = useProjection('tokenUsage')
      const contextValue = useProjection('contextPressure')
      const outlineValue = useProjection('turnOutline')
      const [showAll, setShowAll] = useState(false)

      const stats = statsValue !== null && typeof statsValue === 'object' ? statsValue : {}
      const usage = usageValue !== null && typeof usageValue === 'object'
        ? (usageValue.totals !== null && typeof usageValue.totals === 'object' ? usageValue.totals : usageValue)
        : {}
      const context = contextValue !== null && typeof contextValue === 'object' ? contextValue : {}
      const turns = Array.isArray(outlineValue) ? outlineValue : []

      const turnCount = finite(stats.turns)
      const stepCount = finite(stats.steps)
      const inputTokens = finite(usage.uncachedInputTokens)
      const outputTokens = finite(usage.outputTokens)
      const cacheReadTokens = finite(usage.cacheReadTokens)
      const cacheWriteTokens = finite(usage.cacheWriteTokens)
      const totalTokens = inputTokens + outputTokens + cacheReadTokens + cacheWriteTokens
      const promptTokens = inputTokens + cacheReadTokens + cacheWriteTokens
      const contextWindow = finite(context.contextWindow)
      const contextUsed = finite(context.projectedTokens ?? context.pressureTokens)
      const hasContext = contextWindow > 0 && (context.projectedTokens !== undefined || context.pressureTokens !== undefined)
      const rawPercent = hasContext ? (contextUsed / contextWindow) * 100 : 0
      const contextPercent = hasContext ? Math.max(0, Math.min(100, Math.round(rawPercent))) : null
      const contextTone = contextPercent === null ? 'ok' : contextPercent >= 90 ? 'danger' : contextPercent >= 70 ? 'warn' : 'ok'
      const averageTtft = finite(stats.ttftSteps) > 0 ? finite(stats.ttftMs) / finite(stats.ttftSteps) : null
      const decodeRate = finite(stats.decodeMs) > 0 ? finite(stats.decodeTokens) / (finite(stats.decodeMs) / 1000) : null

      const title = typeof titleValue === 'string' && titleValue.trim() !== ''
        ? titleValue
        : (typeof row?.displayTitle === 'string' && row.displayTitle !== '' ? row.displayTitle : t('value.unknown'))
      const workspace = typeof row?.cwd === 'string' && row.cwd !== '' ? row.cwd : t('value.none')
      const preset = typeof presetValue === 'string' && presetValue !== '' ? presetValue : t('value.none')
      const selection = modelSelection !== null && typeof modelSelection === 'object'
        ? (modelSelection.pending ?? modelSelection.lastUsed)
        : null
      const model = selection !== null && typeof selection === 'object' && typeof selection.model === 'string'
        ? (typeof selection.provider === 'string' && selection.provider !== ''
          ? `${selection.provider} / ${selection.model}`
          : selection.model)
        : t('value.unknown')
      const updatedAt = finite(row?.updatedAt)
      const updatedText = updatedAt > 0 ? formatDateTime(updatedAt) : t('value.none')
      const status = statusOf(session, t)
      const historyLabel = session?.hasMore ? t('details.history.more') : t('details.history.all')
      const alertText = session?.lastAgentError
        ?? (session?.openError !== null && typeof session?.openError === 'object' ? session.openError.message : null)
      const visibleTurns = showAll ? turns : turns.slice(-6)
      const timelineHint = turns.length === 0
        ? t('timeline.count', { count: 0 })
        : showAll
          ? t('timeline.count', { count: turns.length })
          : t('timeline.recent', { count: visibleTurns.length, total: turns.length })

      const segments = [
        { key: 'input', label: t('usage.input'), value: inputTokens, tone: 'input' },
        { key: 'output', label: t('usage.output'), value: outputTokens, tone: 'output' },
        { key: 'cache-read', label: t('usage.cacheRead'), value: cacheReadTokens, tone: 'cache-read' },
        { key: 'cache-write', label: t('usage.cacheWrite'), value: cacheWriteTokens, tone: 'cache-write' },
      ]

      return h('div', { className: 'dsv-root', 'data-conversation-composer-overlay': '' },
        h('div', {
          className: 'dsv-scroll',
          role: 'region',
          'aria-label': t('eyebrow'),
          tabIndex: 0,
        },
          h('div', { className: 'dsv-page' },
            h('div', { className: 'dsv-hero' },
              h('div', { className: 'dsv-kicker-row' },
                h('span', { className: 'dsv-kicker' }, t('eyebrow')),
                h('span', { className: `dsv-status dsv-status-${status.tone}` },
                  h('span', { className: 'dsv-status-dot', 'aria-hidden': 'true' }),
                  status.label,
                ),
              ),
              h('h1', { className: 'dsv-title', title }, title),
              h('p', { className: 'dsv-subtitle' }, t('hero.subtitle')),
              h('div', { className: 'dsv-chips' },
                h('span', { className: 'dsv-chip', title: model }, model),
                h('span', { className: 'dsv-chip', title: preset }, preset),
                h('span', { className: 'dsv-chip dsv-chip-quiet' }, t('hero.updated', { time: updatedText })),
              ),
            ),
            alertText === null || alertText === undefined || alertText === ''
              ? null
              : h('div', { className: 'dsv-alert', role: 'status' }, String(alertText)),
            h('section', { className: 'dsv-metrics', 'aria-label': t('section.metrics') },
              h(Metric, {
                label: t('metric.turns'),
                value: formatNumber(turnCount),
                hint: t('metric.turns.hint', { steps: formatNumber(stepCount) }),
              }),
              h(Metric, {
                label: t('metric.steps'),
                value: formatNumber(stepCount),
                hint: t('metric.steps.hint'),
              }),
              h(Metric, {
                label: t('metric.tokens'),
                value: formatCompact(totalTokens),
                hint: totalTokens > 0
                  ? t('metric.tokens.hint', { input: formatCompact(promptTokens), output: formatCompact(outputTokens) })
                  : t('metric.tokens.empty'),
              }),
              h(Metric, {
                label: t('metric.context'),
                value: contextPercent === null ? '—' : `${contextPercent}%`,
                hint: contextPercent === null
                  ? t('metric.context.empty')
                  : t('metric.context.hint', { used: formatCompact(contextUsed), window: formatCompact(contextWindow) }),
              }),
            ),
            h('div', { className: 'dsv-grid' },
              h('section', { className: 'dsv-panel', 'aria-label': t('section.info') },
                h('div', { className: 'dsv-panel-head' },
                  h('h2', null, t('section.info')),
                  h('span', { className: 'dsv-panel-hint', title: historyLabel }, historyLabel),
                ),
                h('dl', { className: 'dsv-rows' },
                  h(InfoRow, { label: t('details.id'), value: sessionId, code: true, copyText: sessionId, t }),
                  h(InfoRow, { label: t('details.workspace'), value: workspace, code: true, copyText: workspace !== t('value.none') ? workspace : undefined, t }),
                  h(InfoRow, { label: t('details.preset'), value: preset, t }),
                  h(InfoRow, { label: t('details.model'), value: model, t }),
                  h(InfoRow, { label: t('details.updated'), value: updatedText, t }),
                  row?.parentId
                    ? h(InfoRow, { label: t('details.parent'), value: row.parentId, code: true, copyText: row.parentId, t })
                    : null,
                  row?.origin === 'subagent'
                    ? h(InfoRow, { label: t('details.origin'), value: t('details.origin.subagent'), t })
                    : null,
                ),
              ),
              h('section', { className: 'dsv-panel', 'aria-label': t('section.usage') },
                h('div', { className: 'dsv-panel-head' },
                  h('h2', null, t('section.usage')),
                  h('span', { className: 'dsv-panel-hint' }, t('usage.scope')),
                ),
                h('div', { className: 'dsv-total-row' },
                  h('span', { className: 'dsv-total-label' }, t('usage.total')),
                  h('span', { className: 'dsv-total-value', title: formatNumber(totalTokens) }, formatCompact(totalTokens)),
                ),
                h('div', { className: 'dsv-stack', role: 'img', 'aria-label': t('usage.total') },
                  segments.map(segment => segment.value > 0
                    ? h('span', {
                      key: segment.key,
                      className: `dsv-seg dsv-seg-${segment.tone}`,
                      style: { flexGrow: segment.value },
                      title: `${segment.label}: ${formatNumber(segment.value)}`,
                    })
                    : null),
                ),
                totalTokens === 0
                  ? h('div', { className: 'dsv-context-hint' }, t('usage.empty'))
                  : h('div', { className: 'dsv-legend' },
                    segments.map(segment => h('span', { className: 'dsv-legend-item', key: segment.key },
                      h('span', { className: `dsv-legend-dot dsv-seg-${segment.tone}`, 'aria-hidden': 'true' }),
                      h('span', { className: 'dsv-legend-name' }, segment.label),
                      h('span', { className: 'dsv-legend-value', title: formatNumber(segment.value) }, formatCompact(segment.value)),
                    )),
                  ),
                h('div', { className: 'dsv-divider' }),
                h('div', { className: 'dsv-context-head' },
                  h('span', null, t('context.label')),
                  h('span', { className: 'dsv-context-percent' }, contextPercent === null ? '—' : `${contextPercent}%`),
                ),
                h('div', { className: 'dsv-meter', role: 'img', 'aria-label': t('context.label') },
                  h('span', {
                    className: `dsv-meter-fill dsv-meter-${contextTone}`,
                    style: { width: `${contextPercent ?? 0}%` },
                  }),
                ),
                h('div', { className: 'dsv-context-hint' },
                  hasContext
                    ? t('metric.context.hint', { used: formatCompact(contextUsed), window: formatCompact(contextWindow) })
                    : t('context.none'),
                ),
                h('div', { className: 'dsv-divider' }),
                h('div', { className: 'dsv-timing' },
                  h('div', { className: 'dsv-timing-cell' },
                    h('span', { className: 'dsv-timing-label' }, t('timing.model')),
                    h('span', { className: 'dsv-timing-value' }, stepCount > 0 ? formatDuration(stats.llmMs) : t('timing.empty')),
                  ),
                  h('div', { className: 'dsv-timing-cell' },
                    h('span', { className: 'dsv-timing-label' }, t('timing.tools')),
                    h('span', { className: 'dsv-timing-value' }, stepCount > 0 ? formatDuration(stats.toolMs) : t('timing.empty')),
                  ),
                  h('div', { className: 'dsv-timing-cell' },
                    h('span', { className: 'dsv-timing-label' }, t('timing.ttft')),
                    h('span', { className: 'dsv-timing-value' }, averageTtft === null ? t('timing.empty') : formatDuration(averageTtft)),
                  ),
                  h('div', { className: 'dsv-timing-cell' },
                    h('span', { className: 'dsv-timing-label' }, t('timing.decode')),
                    h('span', { className: 'dsv-timing-value' }, decodeRate === null ? t('timing.empty') : `${decodeRate.toFixed(1)} tok/s`),
                  ),
                ),
              ),
            ),
            h('section', { className: 'dsv-panel', 'aria-label': t('section.timeline') },
              h('div', { className: 'dsv-panel-head' },
                h('h2', null, t('section.timeline')),
                h('span', { className: 'dsv-panel-hint', title: timelineHint }, timelineHint),
                turns.length > 6
                  ? h('button', {
                    type: 'button',
                    className: 'dsv-button',
                    onClick: () => { setShowAll(current => !current) },
                  }, showAll ? t('timeline.collapse') : t('timeline.expand'))
                  : null,
              ),
              turns.length === 0
                ? h('div', { className: 'dsv-empty' }, t('timeline.empty'))
                : h('ol', { className: 'dsv-timeline' },
                  visibleTurns.map((turn, index) => h(TurnRow, {
                    key: turn.turn,
                    turn,
                    t,
                    live: session?.running === true && index === visibleTurns.length - 1,
                  })),
                ),
            ),
          ),
        ),
      )
    }

    /** Wire the tab into the live conversation view roster. */
    function apply(ctx) {
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'session-overview: dictionaries')
      const t = ctx.locale.bind(NS)
      ctx.slots.inject('conversation.view', () => ctx.slots.register({
        name: 'conversation.view',
        id: VIEW_ID,
        order: 5,
        locale: NS,
        label: () => t('view.label'),
      }, SessionOverviewView))
    }

    exports.inject = ['slots', 'locale']
    exports.apply = apply
    return module.exports
  },
})
