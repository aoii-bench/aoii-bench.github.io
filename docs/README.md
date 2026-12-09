# AoII Bench project page

Open `index.html` directly from disk. All scripts, styles, diagrams, captures and data are local; no server, CDN, external font or network request is needed. Light theme is the default. Review artifacts live outside the distributable folder.

## Page layout

`DESIGN.md` describes the page layout. The introduction contains a compact double-blind review note, the paper title, one measurement description and a left-aligned facts row. Section 3 shows the native desktop tour: the three workflow steps select Benchmark setup, Live run and Results & compare, while adjacent tabs expose Hosts, Runs & reports and Advanced. The existing overload recording follows the viewer. Section 4 contains installation, quick start, campaigns and troubleshooting. The browser walkthrough remains a separate practice flow. The page uses system sans-serif fonts and a navy and cobalt palette. No font package is required. RMW names are alphabetical, markers have equal visual weight, and the page does not rank implementations.

The interactive timeline is an **illustrative model** with one time axis for scheduled events, both latency readings and AoII. `data/timeline-model.json` records every model parameter; its JavaScript companion loads from disk. `assets/model.js` computes the schedule, skipped publications, loss bursts, link outages, periodic observations, latency and AoII from one set of records. The correctness rule is explicitly disclosed. The actual campaign below remains a separate dataset. Neither a missing sample nor an unobserved application outcome becomes a zero-latency observation.

`scripts/draw_web_figures.py` adapts the supplied condition scatter, consumer panels and quantile-box grammar from source scripts read without modification. It generates SVGs with selectable text and independent, larger-label phone figures. Sanitized inputs and derivations are in `data/figure-study.json`, `data/campaign-ledger.csv.gz`, `data/distributions.json` and `SOURCES.md`. `data/figure-assets.json` lists the generated assets and hashes. PNG, grayscale and PDF review versions stay outside the page folder.

From the page folder, using an existing environment with Matplotlib, NumPy and Pillow:

```sh
python scripts/draw_web_figures.py --review-dir ../figure-review
```

Choose an authorized local review directory. The script puts its Matplotlib cache there, reads the bundled inputs and replaces only generated figure assets, distribution summaries and their manifest. Figures retain the original scatter axes, middleware marker shapes, QoS fills and consumer-panel arrangement. The local paired distributions use that figure's quantile-box encoding on the new measured ledger; they are not relabeled archival values. The narrow scatter has the same points and limits as the wider figure.

## Interactive measured scatter

Use the middleware, link and consumer filters to explore the retained S1 runs. Hover or tap a point, or use the previous and next buttons. Arrow keys move between points while a marker has focus. `SOURCES.md` describes the coverage and the offline extraction script.

## Data-download switch

`config.js` contains the single switch:

```js
window.AOII_BENCH_CONFIG = { DATA_DOWNLOADS: false };
```

Leave it `false` until the owner decides on publication. Raw data/transcript/model download links in both `index.html` and `local-report.html` are hidden and have no `href` by default. Set it to `true` and reopen the page to expose the links. Charts, recorded product media, readable reports and source notes remain available in either state. This is a presentation switch, **not access control**: an offline folder necessarily includes the data used by its charts. Do not publish the folder until that inclusion is acceptable.

## Contents

- `index.html`, `assets/style.css`, `assets/app.js`: editorial page, documentation tabs and offline interactions.
- `config.js`, `assets/downloads.js`: common download gate for page and report.
- `DESIGN.md`: design rationale written before implementation.
- `assets/model.js`, `assets/timeline.js`, `data/timeline-model.*`: interactive model.
- `assets/figures/`, `data/figure-study.*`, `data/distributions.*`: adapted data figures and their inputs.
- `assets/studio-*.webp`, `gui-*.webp`: fresh native desktop captures with a completed campaign loaded where applicable.
- `assets/studio-demo.webm`, `studio-full.webm`: actual live Cyclone DDS overload plus a timed sequence of completed GUI states, without audio. Section 3 uses the clean live clip; the full file adds the completed result review.
- `data/campaign.json`: all measured conditions, definitions and original-file hashes.
- `data/campaign-ledger.csv.gz`: every eligible publication attempt and its first matched receive, with timestamps relative to the measurement origin. Empty receive fields mean no eligible reception.
- `data/studio-traces.js`: actual extrema retained in time buckets for responsive plotting. Statistics use every eligible sample.
- `data/runs/*.json`, `data/results.js`: result entries and their generated offline bundle.
- `data/historical-wireless.csv`: selected existing wireless observations with identifiers removed.
- `data/desktop-cost.json`, `data/observer.js`: all selected idle-desktop paired differences, with neutral machine classes and conditions.
- `data/advanced-correlation.csv`: the optional advanced-metric example.
- `data/archive/`, earlier `*-ledger.csv` and `*-summary.json`: prior short examples retained as evidence, outside the latest results selector.
- `data/fast-diagnostic.json`, `run-attempts.json`: retained discovery failures and bounded conclusions.
- `data/studio-capture.json`: current capture provenance and exact source images/recording hashes.
- `local-report.html`: readable page artifact derived from the latest campaign, not a new native report generator.
- `SOURCES.md`: number-to-source map, original source aliases and derivations.

## Updating results

1. Drop a UTF-8 JSON file into `data/runs/`, using a new `id`, recorded date and the schema of an existing file.
2. Include sanitized evidence in `data/`; set `data_file` to its relative path. Record the original source hash, selection rule and definitions in `SOURCES.md`.
3. Run `python scripts/regenerate_results.py` from this folder and reload the page.
4. Verify the condition selector, charts, table, new update entry, mobile layout and links. Archive superseded short examples in `data/archive/`; retain failed attempts as evidence.

Required fields: `id`, `label`, `date`, `title`, `subtitle`, `metric`, `measure_seconds`, `conditions`, `rows`, `table_note`, `scope`, `caveat`, `update`, `data_file`. `report_file` is optional. Supported metrics: `paired_latency`, `planned_p99_ms`, `scheduled_delivery_percent`.

Every row supplies `rmw`, `scheduled`, `attempted`, `received`. Paired latency additionally supplies `condition`, `condition_label`, `planned_p99_ms`, `send_p99_ms`, `publisher_lag_p99_ms`, `p99_ratio`, `never_attempted`, `published_missing`, `missing`, and `execution_status`. Copy `data/runs/local-campaign.json`. `default_condition` controls the initial comparison. The generator validates counts, finite values, missing-sample decomposition, evidence paths and basic identifier hygiene before replacing the bundle. Inspect every source file and capture as well.

The newest paired dataset is selected automatically; a dataset selector appears when there is more than one. The board, conditions, table, missing counts, evidence link and changelog update from the data file. Missing optional report, distribution or per-sample trace inputs produce an explicit unavailable state; old figures are never reused for a new dataset. Other supported metric types appear as additional tables. The separately labeled historical Wi-Fi section retains its original source cohort. Optional per-sample traces are separate: regenerate `data/studio-traces.js` from the same matched ledger, preserving the existing field schema and matching `dataset_id`. For a new dataset, provide its own measured duration in the trace rather than assuming the current campaign duration. New distribution panels require a matching figure export; the existing plot generator is deliberately scoped to the supplied campaign. Never interpolate missing samples into a latency trace. Archive snapshot dates are labeled separately from measured dates.

## Reproducing the measured campaign

The new local example is a sequential campaign on a shared x86-64 desktop-class WSL environment. It uses Jazzy, native RMW defaults, a private loopback-only network namespace, C++ endpoints and reliable keep-last depth 10. There is one round per condition, with 60 seconds measured after preparation/warmup. CPU pinning and unrelated system activity were not controlled. The private `/dev/shm` is bound to task-scoped file-backed storage instead of the default tmpfs; this can affect shared-memory middleware behavior. GUI monitoring and recording were active for the Cyclone DDS and Fast DDS large-payload/1000 Hz cells; Zenoh used CLI collection. One earlier image/100 Hz cell had a brief GUI inspection. This observer activity is disclosed; it is not a controlled overhead experiment.

Set `BENCH_CLI` to the path of the installed benchmark CLI.

```sh
"$BENCH_CLI" plan --workloads imu image-1920x1080-rgb8 \
  --rates 100 1000 --middlewares fast cyclone zenoh \
  --qos reliable-10 --preset standard --rounds 1 \
  --stress --no-isolated-local --output plan.json
"$BENCH_CLI" run --distro jazzy --plan plan.json \
  --run-dir results/local-campaign --wait
```

The `--stress` flag allows the selected rates outside the image workload's ordinary catalog rates. The outer private network namespace has only loopback up. The plan's `--no-isolated-local` means the Runner uses that current namespace; it does not claim validation of the installed privileged network helper or packet-level transport. The earlier shared-network Fast DDS discovery failure remains unresolved, while the loopback-only native-default setup works in the recorded local campaigns.

Sender `scheduled_ns` and `begin_ns` are joined to the earliest receiver `begin_ns` by publisher plus sequence. Only planned slots in the measurement window and receptions by drain close count. Planned latency = receive − scheduled; send-time latency here = receive − publish-call entry, **not** call return. Quantiles use nearest rank. The two latency statistics share an identical received cohort. Publisher-lag p99 uses all attempts; loss includes slots never attempted. A missing sample has no finite latency. Do not interpret a ratio of p99 values as an additive decomposition of a particular sample.

The authoring scripts `pass3_campaign.sh`, `pass3_export.py`, `pass3_sources.py` and `pass3_audit.py` preserve the reproduction and audit trail. They are kept in the authorized authoring workspace, separate from this page bundle. The original checkout is read only.

## Desktop capture scope

The development copy supplies the actual Tk application. All main views and setup, pairing, mesh and observation dialogs were opened. Live run, Results & compare and Runs & reports are captured with the completed campaign loaded. Comparison groups hold the declared workload, rate, QoS, language, path and timing constant. Completed ledgers are cached; active ledgers refresh asynchronously. Partial rows are ignored until complete and failures remain visible.

There was no usable WSLg display socket in this environment. Captures therefore use an isolated Xvfb display in private user/mount/network/UTS namespaces. The capture host is `bench-a`; displayed account is `ubuntu`; application HOME and XDG state/config/data/cache/log paths stay inside the authorized development copy. Privacy mode hides operational addresses and host labels. Pairing previews are disabled in privacy mode so neutral placeholders cannot silently become connection settings. No opaque image masks are used.

The Section 3 overload recording is an actual live measurement interval. The full video adds a timed screenshot sequence of the completed native GUI, with each state held for four seconds. Original chart values and their source condition remain visible. Cut intervals and capture phases are recorded in `data/studio-capture.json`; no chart value is synthesized. Every shipped raster and every decoded video frame is scanned for identifying text; exact duplicate frames may reuse the same OCR result. Contact sheets and full-size key frames are also visually reviewed. OCR is an aid, not a guarantee that arbitrary text can never be missed.

For normal interactive use:

```sh
"$BENCH_DESKTOP_CLI" --no-discovery --privacy --run-dir results/local-campaign
```

Output containment uses `XDG_STATE_HOME`, `XDG_CONFIG_HOME`, `XDG_DATA_HOME`, `XDG_CACHE_HOME`, `TMPDIR`, `ROS_LOG_DIR`. Set the benchmark runtime directory separately. Cooperating runners share that directory for runtime leases. No testbed, remote host or physical network configuration was used for this page.

## TODOs

- **TODO: owner decision on data publication.** `DATA_DOWNLOADS` remains false. Approve the bundled data scope before making the folder public.

- **TODO: repository URL.** The supplied address returned HTTP 404 in the earlier unauthenticated check. Confirm public accessibility before enabling clone, star, fork or release links.
- **TODO: public software citation.** Add a versioned public software archive citation when confirmed.
- **TODO: confirm the public source license.** The inspected source root had no license file; no license badge is invented.
- **TODO: finalize preliminary measurements.** Keep measured, archived and exploratory results clearly labeled until owner review.
- **TODO: qualify repeated comparative performance.** This campaign has one measured minute per condition. Repeated trials, controlled interference and verified transport are still needed for a general leaderboard claim.
- **TODO: qualify the original shared-network Fast DDS failure.** The exact original cause remains unverified; keep the working local setup and historical failures distinct.
- **TODO: verify native WSLg presentation.** Native application behavior was checked on Xvfb, because no WSLg display socket was available.

## Offline and accessibility checks

Native controls work by keyboard. Copy buttons use the Clipboard API and a tested selection-copy fallback. Result choices expose their selected state. A pause control and reduced-motion preference control animations. Print styling preserves measured values and expands explanatory details. Verification includes Chrome at 1440, 768, 390 and 375 px, both clipboard paths, model invariants, all local media, local links, downloads off/on in an isolated fixture, new-file result updates, console errors, accessibility checks and print output. The redesign keeps the previously audited native images and every video frame unchanged; their hashes connect them to the existing visual/OCR review. New text and SVG content is scanned directly. Two critique/fix cycles are recorded before the final render. Exact evidence and limitations are in the authoring `verification/` directory.

## Final page QA

Release availability is visible before the model. QoS, RMW, p99 and AoII are defined. Timeline and result charts retain a positive layout width through print and resize transitions. The desktop tab panel uses valid semantics. Matrix commands use quoted host-ID variables instead of shell redirection placeholders.

The final review used offline Edge rendering at 1440, 768, 390 and 375 pixels, keyboard and mouse interaction checks, media decoding, source-data recomputation and image/video OCR. Detailed execution records and final screenshots are retained in the separate QA workspace. The TODOs above remain unresolved where a public source or release destination has not been provided. No fresh ROS workload, installation or network experiment was executed during this page QA.

Print uses an explicit A4 paper margin so text stays clear of the page edges.
