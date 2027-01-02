export const cssStudyGuide = {
  subjectId: 'css',
  subjectName: 'CSS',
  title: 'CSS Layout, Styling & Responsive Design',
  subtitle:
    'Box model, selectors, Flexbox, Grid, custom properties, and modern cascade rules.',
  estimatedReadMinutes: 18,
  overview:
    'CSS controls how your HTML looks and adapts across phones, tablets, and desktops. Get comfortable with the box model, specificity, Flexbox, and Grid, then learn how stacking contexts, container queries, and cascade layers prevent layout bugs.',
  modules: [
    {
      id: 'mod-1',
      tier: 'Foundation',
      title: 'Selectors, Box Model, Units & Typography',
      summary:
        'Style elements reliably using clear selectors, predictable sizing, spacing units, and readable text rules.',
      keyConcepts: [
        {
          term: 'Selectors & Combinators',
          description:
            'Use `.class` for reusable styles, `#id` sparingly, `A B` for descendants, and `A > B` for direct children only. Pseudo-classes like `:hover` and `:focus-visible` style interactive states.',
        },
        {
          term: 'Box Model & border-box',
          description:
            'Every element consists of content, `padding`, `border`, and `margin`. Setting `box-sizing: border-box` globally keeps padding and border inside declared widths so layouts stay predictable.',
        },
        {
          term: 'Display Modes',
          description:
            '`block` stacks vertically and accepts width/height. `inline` flows with text and ignores top/bottom margin. `inline-block` flows inline while respecting box dimensions. `display: none` removes the box completely.',
        },
        {
          term: 'Relative Units (rem, em, %, vw, vh)',
          description:
            '`rem` scales with the root `<html>` font size (best for typography and spacing). `em` scales with the current element font size. Use `%` or `vw` for fluid widths.',
        },
        {
          term: 'Specificity Basics',
          description:
            'Specificity ranks `(IDs, classes/attributes/pseudo-classes, elements)`. When specificity ties, the last rule in source order wins. Avoid `!important` unless overriding third-party styles.',
        },
        {
          term: 'Color, Contrast & Focus Rings',
          description:
            'Pair dark ink with light surfaces (at least 4.5:1 contrast for body text). Always preserve clear `:focus-visible` outlines for keyboard users.',
        },
      ],
      bestPractices: [
        'Use `rem` for font sizes so user browser zoom and text-size preferences keep working.',
        'Prefer class selectors over deeply nested tag chains to keep specificity flat and maintainable.',
        'Use `gap` inside Flex and Grid containers instead of fragile child margin overrides.',
        'Keep `:focus-visible` outlines clearly visible on buttons, links, and inputs.',
      ],
    },
    {
      id: 'mod-2',
      tier: 'Intermediate',
      title: 'Flexbox, CSS Grid, Positioning & Media Queries',
      summary:
        'Build clean one- and two-dimensional layouts, sticky headers, and responsive breakpoints without float hacks.',
      keyConcepts: [
        {
          term: 'Flexbox Main vs Cross Axis',
          description:
            '`justify-content` aligns items along the main axis (`row` = horizontal, `column` = vertical). `align-items` aligns along the cross axis. Add `flex-wrap: wrap` so items wrap cleanly on narrow screens.',
        },
        {
          term: 'CSS Grid & Fractional Tracks',
          description:
            'Grid handles rows and columns together. `repeat(3, 1fr)` creates three equal flexible tracks, while `repeat(auto-fill, minmax(260px, 1fr))` adapts column counts automatically.',
        },
        {
          term: 'Positioning Schemes',
          description:
            '`relative` offsets slightly while keeping layout space. `absolute` anchors to the nearest positioned ancestor. `fixed` locks to the viewport. `sticky` scrolls normally until hitting `top`/`bottom`.',
        },
        {
          term: 'Why sticky Sometimes Fails',
          description:
            '`position: sticky` breaks when an ancestor uses `overflow: hidden` or lacks enough height for scrolling. Keep sticky bars as direct children of the main scrolling container.',
        },
        {
          term: 'Media Queries',
          description:
            'Use `@media (max-width: 768px)` or mobile-first `@media (min-width: 768px)` to switch multi-column desktop grids into single-column mobile stacks cleanly.',
        },
        {
          term: 'Transitions & Smooth States',
          description:
            'Animate cheap GPU properties (`transform` and `opacity`) whenever possible. Use short durations (`150ms` to `250ms`) so interfaces feel snappy.',
        },
      ],
      bestPractices: [
        'Use Flexbox for 1D bars (navbars, button rows) and Grid for 2D page sections and card layouts.',
        'Respect user motion settings with `@media (prefers-reduced-motion: reduce)` for heavy animations.',
        'Avoid fixed pixel widths on main content cards; use `width: 100%` paired with `max-width`.',
        'Test layouts at `375px` mobile, `768px` tablet, and `1440px` desktop to catch overflow early.',
      ],
    },
    {
      id: 'mod-3',
      tier: 'Advanced',
      title: 'Stacking Contexts, Cascade Layers & Modern CSS',
      summary:
        'Debug tricky layering bugs, control specificity cleanly with layers and `:where()`, and build reusable component-driven styles.',
      keyConcepts: [
        {
          term: 'Stacking Contexts & z-index',
          description:
            '`z-index` only compares elements inside the same stacking context. Properties like `opacity < 1`, `transform`, `filter`, or `isolation: isolate` create a new context that traps child `z-index` values.',
        },
        {
          term: 'Vertical Margin Collapsing',
          description:
            'In normal block flow, touching vertical margins collapse to `max(a, b)` instead of adding together. Flex, Grid, and BFC containers prevent margin collapsing completely.',
        },
        {
          term: 'Cascade Layers (@layer)',
          description:
            'Declare layer order upfront (`@layer reset, base, utilities;`). **Unlayered** normal declarations always beat layered ones, regardless of ID specificity inside a layer.',
        },
        {
          term: ':where() vs :is()',
          description:
            'Both group selector lists cleanly, but `:where()` always adds `(0, 0, 0)` specificity (ideal for resets), while `:is()` takes the highest specificity among its arguments.',
        },
        {
          term: 'Container Queries (@container)',
          description:
            'Add `container-type: inline-size` to a parent so child components adapt to the **parent width** instead of the global viewport width.',
        },
        {
          term: 'Containing Blocks & Subgrid',
          description:
            'A non-`none` `transform`, `filter`, or `perspective` traps `position: fixed` descendants inside that ancestor. `subgrid` lets nested cards share parent row/column tracks.',
        },
      ],
      bestPractices: [
        'Use `isolation: isolate` on component wrappers to contain internal `z-index` values safely.',
        'Always add `min-width: 0` on flex/grid children that hold long text, URLs, or code blocks.',
        'Prefer `:where()` in base resets so component styles override defaults effortlessly.',
        'Remember `position: fixed` stops tracking the viewport when inside a transformed ancestor.',
      ],
    },
  ],
  quickReference: [
    {
      item: 'border-box',
      description: 'Includes padding and border inside declared width and height.',
    },
    {
      item: 'Flexbox',
      description: 'Aligns direct children along a 1D row or column axis.',
    },
    {
      item: 'CSS Grid',
      description: 'Creates equal responsive columns that shrink safely.',
    },
    {
      item: 'clamp()',
      description: 'Scales a value fluidly between min and max bounds.',
    },
    {
      item: 'Custom property',
      description: 'Reads a CSS variable with an optional fallback value.',
    },
    {
      item: 'Media query',
      description: 'Applies styles conditionally based on viewport size.',
    },
    {
      item: 'Sticky positioning',
      description: 'Pins an element while scrolling inside its container.',
    },
    {
      item: '@layer',
      description: 'Orders cascade precedence cleanly before specificity.',
    },
    {
      item: ':where()',
      description: 'Matches multiple selectors with zero specificity.',
    },
    {
      item: '@container',
      description: 'Styles children based on their parent container width.',
    },
  ],
};
