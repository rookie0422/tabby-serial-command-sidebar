/**
 * Plugin-level design tokens that map to Tabby theme CSS variables.
 *
 * Every token carries a fallback matching the current dark-theme value for
 * compatibility with older Tabby versions.  The stylesheet in styles.ts
 * should only reference `--qb-*` tokens, never raw colours or `--theme-*`
 * variables directly.
 *
 * Tabby's theme scale (dark → light):
 *   bg:  less-2 (deepest) → less → base → more → more-2 (lightest)
 *   fg:  more-2 (highest contrast) → more → base → less → less-2 (lowest)
 */

export const THEME_TOKENS = `
    body {
        /* ── Background scale (deepest → lightest) ── */
        --qb-bg-deep:    var(--theme-bg-less-2,  #0b1424);
        --qb-bg:         var(--theme-bg-less,     #111b2c);
        --qb-bg-mid:     var(--theme-bg,          #172033);
        --qb-bg-raised:  var(--theme-bg-more,     #1b2940);
        --qb-bg-hover:   var(--theme-bg-more-2,   #24334d);

        /* ── Foreground scale (highest contrast → lowest) ── */
        --qb-fg-emphasis:  var(--theme-fg-more,     #f8fafc);
        --qb-fg:           var(--theme-fg,           #e5e7eb);
        --qb-fg-muted:     var(--theme-fg-less,      #94a3b8);
        --qb-fg-subtle:    var(--theme-fg-less-2,    #64748b);

        /* ── Semantic accents ── */
        --qb-accent:       var(--theme-primary,   #38bdf8);
        --qb-accent-fg:    var(--theme-primary-fg, #052e16);
        --qb-success:      var(--theme-success,    #22c55e);
        --qb-success-fg:   var(--theme-success-fg, #052e16);
        --qb-danger:       var(--theme-danger,     #ef4444);
        --qb-danger-fg:    #f87171;
        --qb-warning:      var(--theme-warning,    #f59e0b);
        --qb-warning-fg:   var(--theme-warning-fg, #fef3c7);
        --qb-info:         var(--theme-info,       #0ea5e9);

        /* ── Borders (derived from muted-fg via color-mix for broad support) ── */
        --qb-border-dim:    color-mix(in srgb, var(--qb-fg-muted) 16%, transparent);
        --qb-border:        color-mix(in srgb, var(--qb-fg-muted) 22%, transparent);
        --qb-border-strong: color-mix(in srgb, var(--qb-fg-muted) 28%, transparent);

        /* ── Shadows ── */
        --qb-shadow-sm:   0 14px 30px rgba(0, 0, 0, .28);
        --qb-shadow-lg:   0 24px 80px rgba(0, 0, 0, .62);
        --qb-shadow-menu: 0 16px 40px rgba(0, 0, 0, .52);

        /* ── Misc ── */
        --qb-danger-bg:        rgba(127, 29, 29, .55);
        --qb-danger-hover-bg:  rgba(127, 29, 29, .55);
        --qb-status-ok-bg:    #166534;
        --qb-status-ok-fg:    #dcfce7;
        --qb-status-error-bg: #991b1b;
        --qb-status-error-fg: #fee2e2;
    }
`
