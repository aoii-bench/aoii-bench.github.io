# AoII Bench page design

## Direction

AoII Bench is a benchmark and a data publication. The page should explain its measurement boundary, show the working software, and then let a reader inspect results under stated conditions. The opening description is factual. The first visual follows a single robot along a winding illustrative route. Two short card sections explain latency gaps and consumer age budgets before the measurement timeline. A real desktop recording follows the explanation.

References are [Our World in Data](https://ourworldindata.org/search) for chart-led reading and adjacent source notes, and [Perfetto](https://perfetto.dev/) for concrete functions and a direct route into documentation. These are references for information hierarchy, not copied assets or components. The supplied local visual references informed the existing product captures. The redesigned page has its own editorial identity.

## Grid and typography

A 1200 px canvas contains the introduction, tools and measurements. A thin review strip precedes the header; the introduction keeps one headline and one sentence. The ROS 2 distributions, interfaces and evaluated middleware appear under the tool heading. The timeline places its controls in a side panel so the plot starts on the same row. Section descriptions appear beneath their headings. On smaller screens the timeline stacks and controls wrap.

Use the system sans-serif stack throughout, with heavier headings and tabular values in the timeline controls. Code uses the local monospace stack. The opening heading scales from 28 to 49 px, body text is 17 px, interactive chart labels start at 14 px, and supporting captions start at 13 px. No font files are required.

## Palette and components

White is the main surface. The introduction and panels use pale blue `#F4F7FE` against dark navy text. Cobalt `#244FD5` identifies scheduled-time latency and primary actions; teal `#087F79` identifies publish-call latency; violet `#673AB7` identifies AoII. Dropped sends and outages use red marks and bands. Equally weighted marker shapes identify middleware in alphabetical order.

The dark theme uses navy `#0B1220` for the page, `#17263D` for panels and light gray `#EEF3FB` for text. Brighter cobalt, teal, violet and red retain the chart meanings. Original figure SVGs, application captures and recordings keep their own colors on white media panels; they are not inverted.

Use spacing between sections and reserve rules for tables and controls. Use native form controls, original application recordings and a documentation sidebar. Group controls with their charts. Avoid repeating cards, ornamental icons, gradients, faux window chrome, uppercase micro-labels and slogan headings. Preliminary status appears once near each evidence group, with a plain caption explaining conditions.

## Content and figure grammar

1. The headline leads into a looping route animation. The route begins from a two-second link outage. The sliders and the vertical middleware selector sit to its left. The route illustrates deviations without claiming recorded coordinates. A three-card problem section explains why latency omits outages, loss bursts and publication lag. A second three-card section describes selective, reactive and cumulative consumers. The measurement timeline follows these explanations. One aligned figure uses the same time axis for scheduled events, publish calls, observations, both latency measures and AoII. Controls expose transport delay, loss bursts, link outages, publisher work and period. Outages use a shaded band, and dropped sends use crosses. The model and its assumptions ship locally.
2. The native desktop tour leads the tool section. Planning, running and inspecting select the corresponding application views, and the existing tabs retain their captions. The overload recording follows the image viewer. The browser walkthrough remains a separate practice flow. Install, quick start, campaigns and troubleshooting use a docs-like navigation structure.
3. The data section starts with an interactive p99-versus-mean-AoII scatter of retained runs. Middleware is alphabetical and uses equally weighted marker shapes. Selecting one middleware emphasizes its points while keeping the others visible. The horizontal scale is logarithmic and the vertical scale includes zero. Filter selections determine the source caption, which links directly to the derivation notes. Each point retains its own QoS and condition. The details panel sits beside the plot on desktop and below it on phones. Local-run distributions and paired clock boundaries remain in the main results. A collapsed supplementary disclosure follows Results with the historical observations and archived correlation, before scope and Project. No ranking or winner language is introduced.

Adapted plotting code and sanitized inputs are reproducible. Original scripts and data remain read only. A small `config.js` exposes `DATA_DOWNLOADS = false`. It hides data-download links in the page and report until enabled, while charts remain available. This controls presentation, not access security for files included in an offline folder.

## Review plan

Preserve before screenshots. Build, render at 1440 / 768 / 390 px, critique against the avoid-list, revise and repeat the render / critique cycle at least twice. Also check 375 px, print, keyboard controls, both clipboard paths, data-downloads off/on, local links, images, videos, console errors, reduced motion and source/privacy integrity. Keep the critique and execution evidence in the authoring workspace.


## Final review refinements

Release availability is visible before the model. QoS, RMW, p99 and AoII are defined. Timeline and result charts retain a positive layout width through print and resize transitions. The desktop tab panel uses valid semantics. Matrix commands use quoted host-ID variables instead of shell redirection placeholders. The usage instructions remain in the documentation section. The print layout uses a white background and keeps the timeline chart full-width.
