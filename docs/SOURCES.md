# Sources and derivations

This page distinguishes measured data, fresh native product captures and conceptual drawings. All result values are preliminary. Operational machine identities, non-loopback network addresses, contact information and publication metadata are excluded. Neutral labels and loopback addresses are permitted in the native captures.

## Source roots

Source paths below use aliases to avoid exposing identifying directory names in the public bundle. The authoring workspace's `evidence/source-manifest-private.json` resolves the original source files and hashes. `evidence/local-source-manifest.json` records the new local evidence. Neither source tree was edited.

- **SOURCE**: the supplied read-only benchmark checkout.
- **ARCHIVE**: the supplied read-only analyses directory.
- **LOCAL**: `evidence/` in the authoring workspace.
- **GUI**: the authorized development copy; original source baseline is SOURCE above. `evidence/studio-source-manifest.json` in the authoring workspace maps its raw run and captures by hash.
- **FIGURE_SOURCE**: the supplied read-only figure source directory. `evidence/redesign/figure-source-manifest-private.json` in the authoring workspace maps the exact files and SHA-256 hashes. Original script copies stay in the private review evidence, outside this page.
- **REFERENCE A**: the supplied layout reference's `index.html`, `assets/dashboard.png` and `assets/topic-monitor1.png`, read only.
- **REFERENCE B**: the supplied palette reference's `index.html`, `media/studio-network.png` and `media/studio-ab.png`, read only.

The provided public repository address could not be verified (HTTP 404 without authentication). The page therefore uses the requested repository placeholder. The provided source revision is used for provenance, not asserted to be a publicly downloadable release.

## Claim and number map

| Page location | Claim / number | Source read and transformation |
|---|---|---|
| Hero, problem, mechanism, FAQ | Planned publication, skipped sequence slots, attempts, returns and receives | `SOURCE/workloads/main.cpp`, especially the publish loop, `Event.scheduled`, sender/receiver CSV fields and skip behavior; `SOURCE/<package>/runner.py`; inspected generated CSV ledgers. The wire stamp is a sequence key. Planned time is recorded in the sender ledger and joined to reception; the page does not claim that the wire timestamp is an absolute planned clock. |
| Problem example | 326 attempted and received; 1,800 scheduled; 100%; 18.1% | `ARCHIVE/RMW_Comparison/data/measurements.csv`, row with cohort `wireless-humble`, RMW Cyclone DDS, workload `image-1280x720-rgb8`, rate 30 and QoS `reliable-10`. Export: `data/historical-wireless.csv`. `326 / 326 × 100 = 100`; `326 / 1800 × 100 = 18.111…`, rounded to one decimal. |
| Historical result conditions | Humble; RGB8 1280 × 720; 30 Hz; Keep Last 10; 60 s; one trial for each RMW | The same selected CSV rows: `workload`, `rate`, `qos_id`, `measure_seconds`; exactly one matching row per RMW in the selected wireless cohort. The supplied archive README identifies the wireless cohort. No pooled or averaged repetitions are invented. |
| Historical table and bars | Attempt rates; received / attempted; received / scheduled | All three selected records in `data/historical-wireless.csv`. Attempt rate = `publish_attempt / measure_seconds`. The two delivery columns use their explicitly named denominators. Chart bars use the scheduled denominator. Fast DDS: 206 attempts, 183 received, 1,800 scheduled. Cyclone DDS: 326 / 326 / 1,800. Zenoh: 1,800 / 50 / 1,800 in attempted / received / scheduled order. |
| Historical caveat | Independent-host latency withheld | Source rows have `latency_usable=False`, `clock_scope=uncertain_host_mapping` and an empty `p99_ms`. `clock_reference_p99_ms` is deliberately not charted. The source measurement boundary is `publish_call_before_to_callback_entry`, not planned time. |
| Historical update date | 2026-09-15 | `ARCHIVE/RMW_Comparison/data/build-manifest.json`, `updated_utc=2026-09-15T19:56:32.296743+00:00`. Labeled archive snapshot, not an invented measurement date. |
| Local result date | Measured local date in result file | Runtime `environment.sync.wall_ns` in `LOCAL/results/loopback-*/manifest.json`, converted to the owner's stated timezone. The page generator uses the recorded clock, not a manually fabricated timestamp. |
| Local condition badges | Ubuntu 24.04; ROS 2 Jazzy; IMU 296 B; 100 Hz; Reliable / Keep Last 10; 10 s; one round | `LOCAL/plan-fast.json`, `LOCAL/plan-cyclone.json`, cell timing and workload records, plus runtime OS/ROS inventory. Catalog definitions are in `SOURCE/<package>/catalog.py`. The count and measured duration come from the plan, not wall time spent building or preparing. |
| Archived local examples | p50, p99, jitter, counts and loss | `data/local-ledger.csv`, `data/local-summary.json` and `data/archive/local.json`. Original sources are each cell's `pub.csv`, `sub.csv`, `schedule.json` and `summary.json`; exact hashes are in the local summary. Derivation is specified below. |
| Earlier local evidence | Initial failure and 1,000 scheduled samples per RMW | `LOCAL/results/local/summary.json`, Fast DDS `pub.meta` and outcome exit codes. Public extract: `data/initial-local-outcomes.json`. Initial failed default transport is kept separate from subsequent explicit loopback runs. |
| Optional advanced metric | Spearman ρ 0.929 and 0.527; 9 conditions; 12 shared seeds; update 2026-12-01 | `ARCHIVE/2026-12-01_event_hil_rho/event_hil_scores_9cell.csv` and its README. Public copy: `data/advanced-correlation.csv`. Display rounds rho to three decimals; confidence limits and Kendall statistics are retained in the file. The endpoint is collision rate. No cross-dataset causal claim is made. |
| Idle-desktop FAQ | Delivery unchanged in the selected paired observations | `SOURCE/site/data/observer-cost-pairs.csv`, only `mode=gui`; `SOURCE/site/data/observer-cost-provenance.json`. All selected `delivery_delta` values are zero. Public extract: `data/desktop-cost.json`. Active plots and compositor effects are excluded; no universal CPU-cost bound is claimed. The brief's suggested CPU range was not used because it did not match these selected paired summaries. |
| Install | Ubuntu 22.04/Humble, 24.04/Jazzy; Python 3.10+; Tk; native core and workload builds | `SOURCE/README.md`, `SOURCE/pyproject.toml`, `SOURCE/setup.py`, core/workload CMake files and the locally executed install/build commands. Build parallelism `-j 2` is a chosen convenience setting, also used by `SOURCE/setup.py`; it is not a performance result. |
| Quick start and matrix usage | Actual option names, 100 Hz, one round, `reliable-10`, CLI output | `SOURCE/<package>/cli.py`, `SOURCE/<package>/catalog.py`, command help and executed `LOCAL/plan*-output.json`, `LOCAL/status*-output.json`, `LOCAL/matrix-output.json`. Public transcript: `data/local-transcript.txt`. A matrix `mesh-run` requires `--plan`, not a positional plan. Host-ID angle brackets are placeholders, not actual machine names. |
| Terminal animation | Cells, reservation durations and completed states | Current `GUI/captures-v3/plan-output.json`, `run-output.json` and `status-output.json`, mapped again below. `assets/terminal.svg` is a condensed transcript; `assets/terminal-still.svg` is its static equivalent. Full command context is in `data/campaign-transcript.txt` and README. |
| Earlier workflow diagram | Preserved earlier illustration assets | These files are retained as provenance. The current interactive model is mapped below; it has an explicit illustrative time scale. |
| Current layout and palette | Editorial hierarchy, system typography, ink/rust/blue semantics | `DESIGN.md`, written before implementation, and `assets/style.css`. Earlier REFERENCE A/B informed the native captures. The new web palette and dimensions are presentation choices, not measurements. |

## Local metric derivation

The archived **Zenoh example** uses `LOCAL/results/local-zenoh/` with native transport defaults and the runner's own routing process. `data/zenoh-ledger.csv`, `data/zenoh-summary.json` and `data/archive/zenoh.json` map its numeric values and source hashes. Its workload, rate, QoS, measured duration and quantile definition match the stated earlier local example settings, but its transport configuration is different. It remains separate evidence. A successful run does not qualify a comparison against the UDP-configured rows.

The authoring script `build_evidence.py` reads the original run files and writes the public ledger. For each sender sequence whose **scheduled** timestamp is inside the measurement window, it joins the first matching reception no later than the drain close. Duplicates do not increase the received count. Warmup samples are excluded by their scheduled timestamp.

The measurement origin is subtracted from the three clocks in the public CSV. This preserves all differences while removing irrelevant absolute monotonic clock values.

```text
planned_latency_ns = receive_offset_ns - scheduled_offset_ns
call_latency_ns    = receive_offset_ns - publish_offset_ns
publisher_lateness_ns = publish_offset_ns - scheduled_offset_ns
scheduled_loss_percent = 100 * (scheduled - received_unique) / scheduled
quantile(q) = sorted_values[ceil(q * n) - 1]
jitter = population standard deviation of planned_latency
```

Missing samples contribute to loss; they are not assigned a fabricated finite latency. The earlier local examples retain every received point in their CSV. The new campaign display uses observed extrema per time bucket as specified below. Axis ticks are generated from these values. The webpage bar chart uses a common axis for the rows of one selected dataset.

This local example has a shared-kernel monotonic clock. There is only one short round per RMW, so p99 has sparse tail support and no confidence interval. Explicit loopback configuration is recorded by hash, but packet capture was not performed. It must not be generalized to independent physical machines or Wi-Fi.

### Fast DDS discovery notes

`data/run-attempts.json` retains the earlier executed attempts and conditions, with source summary hashes. In the affected runs the publisher and subscriber did not match before warmup. The default-transport attempt, the source provider's UDP attempt and the expanded static-peer Fast DDS attempt are all retained. The static-peer attempt expanded unicast peer coverage using the declared participant range and still failed to discover the peer. The cause of the earlier shared-network failure remains unverified.

An initial capture-harness run with the loopback interface down was excluded as a setup error. The later campaign checked that loopback was up before launch and succeeded with native transport defaults in a private namespace containing only the loopback interface. This setup is recorded in `data/studio-summary.json` and `data/campaign.json`. The diagnostic extract is `data/fast-diagnostic.json`.

## Materials deliberately not used as result values

The supplied `numbers.tex` was read for context. Its values are preliminary and differ from the selected historical CSV cohort. No number from it is silently substituted into the CSV-derived table. Functional-check data was also inspected as provenance context, but is not used as a performance benchmark. No expected value is presented as a measured result.

## Latest measured campaign and completed desktop review

| Location / quantity | Exact source and derivation |
|---|---|
| Date, machine class, local conditions | `GUI/captures-v3/machine-class.json`, recorded `wall_ns` converted to Asia/Seoul; `GUI/demo-results/pass3-input/plan.json`; campaign `manifest.json`. Class is generalized to shared x86-64 desktop-class WSL environment; no machine name is shipped. |
| 3 RMWs × 2 payloads × 2 rates; 12 conditions; 60 seconds each | Actual plan/cell records in `GUI/demo-results/pass3-matrix`. Public full condition list: `data/campaign.json`, `data/runs/local-campaign.json`. Payload bytes: catalog IMU 296 B; RGB8 1920 × 1080 × 3 = 6,220,800 B, displayed as 6.22 MB. Rates 100 and 1,000 Hz; reliable keep-last depth 10; one round. |
| Planned, attempted, received and missing counts | Each cell's `schedule.json`, `pub.csv`, `sub.csv`, `outcome.json`; hashes in `data/campaign.json`. `scheduled = ceil((end − measure)/period)`. The raw native summaries provide an independent count cross-check. The public `data/campaign-ledger.csv.gz` retains every eligible attempt, including blank receive fields. |
| Paired latency chart, table, ratios | The same received cohort from the matched ledger. Planned = receive entry − scheduled; send-time = receive entry − publish-call entry. Both are in milliseconds, nearest-rank p99. Ratio = planned p99 / send-time p99. The plotted send boundary is explicitly before the call, not an after-return timestamp. |
| Missing stack | Received is muted green; attempted but unreceived = attempted − received; never attempted = scheduled − attempted. Total missing = scheduled − received. Each stack uses the same scheduled denominator. |
| Trace and native charts | `data/studio-traces.js` projects the same raw ledger; actual minima/maxima per time bucket retain spikes while keeping the UI responsive. No smoothing or invented observations. All eligible rows contribute to summary statistics. GUI publisher-lag view uses all attempts, not just received samples. Per-second missing plots use scheduled-time buckets. |
| Current local report | `local-report.html` is a readable export of `data/campaign.json`; all local conditions and evidence links are included. It is a page artifact, not a claim that the native report generator was replaced. |
| Idle observer chart: CPU deltas, 3 rounds, 10 seconds, 31-second warmup | `SOURCE/site/data/observer-cost-pairs.csv` (`mode=gui` only) and `observer-cost-provenance.json`. Public `data/desktop-cost.json` keeps every paired CPU, delivery and p99 difference with neutral platform/workload/rate labels. Dots are the individual differences; displayed number is their median. All selected delivery deltas are zero. Active plots/compositor are excluded; workload and machine class are confounded. Source hash: `ad1d29cb3e789d7c7fd493fc4e1d3ff2151a8e1eeb201d1e51cd8412c77ab788`. Axis limits are chart presentation choices. No collection date is invented. |
| Section 3 desktop captures and recording | Actual `GUI/captures-v3/tab-*.png`, dialogs and result-review recording. `data/studio-capture.json` maps source files, hashes and review actions. The main-view screenshots have the completed campaign loaded. The video additionally contains genuine live measurement intervals. Original plots and counters remain visible; no masks or synthetic metrics are drawn into the native window. |
| Privacy display | `GUI/<package>/desktop_privacy.py`, pairing/setup/mesh/observation view changes; capture uses neutral USER/LOGNAME and a private UTS hostname. Real endpoint identities are not renamed in the campaign; only display/capture values are neutralized. |
| CLI/build/version numbers and conceptual samples | Same source/catalog and command-output records in the historical map above. Diagram sample count, animation durations, SVG coordinates, chart tick count, viewport dimensions and typographic numbers are presentation choices, not experimental measurements. |

Every new metric is preliminary. Sequential execution on a shared WSL host is not a randomized, interference-controlled comparison. A brief intermediate GUI inspection occurred during one image/100 Hz condition. GUI monitoring and recording were active for the Cyclone DDS and Fast DDS large-payload/1000 Hz conditions, while Zenoh used CLI collection; full validation and completed result-review footage followed collection. No active-desktop overhead bound is inferred from this campaign. The physical network and cross-host clock synchronization were not tested.

Earlier short campaigns, failures and their source hashes remain in `data/archive/`, `data/run-attempts.json`, `data/studio-summary.json`, `data/local-summary.json` and `data/zenoh-summary.json`. They are not pooled into the latest campaign. The old studio trace/capture files have been replaced by the latest recording and measured trace; earlier raw evidence remains in the authoring workspace.

The capture/collection harness (`pass3_campaign.sh`) binds private `/tmp` and `/dev/shm` to task-scoped directories. Shared-memory backing is therefore file-backed rather than the default tmpfs. This environment constraint is part of the local result, not a default-system middleware ranking. `data/campaign.json` records the completed manifest and submitted plan hashes.

The current terminal animation reads `GUI/captures-v3/plan-output.json`, `run-output.json` and `status-output.json`. It shows selected actual fields, with neutral output paths and elapsed waits omitted. `12` cells, `1860` reserved seconds and the completed status/counts come from those files. Public transcript: `data/campaign-transcript.txt`; the earlier separate matrix-planning transcript remains in `data/local-transcript.txt`.

The hero's omitted-slot count uses the recorded Cyclone DDS image/1000 Hz condition. The denominator callout selects the largest never-attempted count within the currently selected condition. These choices demonstrate measurement boundaries, not a random sample or middleware ranking. Received / attempted and received / scheduled use the identical numerator. Full values and conditions remain selectable in the results board.

The complete current private source inventory is `evidence/pass3-source-manifest-private.json` in the authoring workspace. It contains every raw campaign/capture/input path, byte count and SHA-256. No private path is included in this page bundle.

## Redesigned measurement model and adapted figures

All numerical model outputs are calculated from the shipped parameter file. They are labeled illustrative and never pooled with real measured rows. Axis ticks, SVG coordinates, responsive dimensions, animation timing and style constants are presentation choices defined in the corresponding script and `DESIGN.md`.

| Current location / quantity | Source read and derivation |
|---|---|
| Illustrative schedule, transport and publish timing | `data/timeline-model.json` and `assets/model.js`. The delay control changes arrival time. The burst drops consecutive eligible transport attempts, and the outage drops sends during its shaded interval. A busy publisher skips a slot before transport. The model has no retransmissions. |
| Shared timeline and latency points | Planned = observed − scheduled, and publish-call latency = observed − publish. Both use observed records only and share the observation time coordinate with the AoII trajectory. Skipped, dropped and pending records do not have plotted latency. |
| Illustrative AoII | The model uses a selective consumer that keeps the newest observed update. More than one source update behind starts an incorrect episode. Age grows until correctness returns. The source stops advancing after the last scheduled update. The plotted peak is an illustrative value. |
| Legacy static condition scatter: 468 source rows, 458 finite-p99 points and 10 omissions in the combined view | `FIGURE_SOURCE/figs/data/continuous_numbers.json`, `s1_points`; lossless numeric projection to `data/figure-study.json` → `scatter.points`. Names are expanded to alphabetical RMW labels; link values are retained. Counts for filtered views are calculated, not manually written. p99 is the across-round median; AoII and delivery are means. Requirement D = T, kappa = 1. Source SHA-256 `fd96d8f95e7a36a3749daad15fb973d68d06efe83f62b58de32e59cfd1b5b1fa`. |
| Legacy scatter design / log floors | `FIGURE_SOURCE/draw_figures.py`, `fig_rq1` panel (a), and `fig_style.py`. Same p99-versus-mean-AoII log/log scatter, RMW shapes and 0.001 ms AoII floor. The label explicitly includes values at/below the floor. Numeric zeros remain zero in the data. Mobile and desktop figures use identical points, axis limits and floors, with different physical sizes. The reduced source extract omits per-point payload/rate/QoS/version labels; the page states that limitation. |
| Consumer outcomes: 216 rows, 195 plotted and 21 missing; three physical-seed means; 100-second windows; 2026-11-25 snapshot | `FIGURE_SOURCE/figs/data/hil_pred/hil.csv` and `meta.json`, projected into `data/figure-study.json` → `hil`. Despite the directory's historical name, metadata says `predicted: false`, and the caption describes measured data. CSV SHA-256 `79e62cbc5e4cf47da02f23d6a2aa9766e18b85b709109c0250e3e32fb7de9c36`. Snapshot date and seed/window semantics come from that metadata. Conditions include clean links, loss bursts, clustered delay, and recorded Wi-Fi and cellular traces. |
| Consumer layout, units and encodings | `FIGURE_SOURCE/draw_hil.py`, `fig_hil_result`: selective tracking error in cm, reactive contacts per 100 encounters, cumulative waiting stop in seconds. The same three scatter panels, log AoII axis, middleware shapes and reliable-filled / best-effort-open marks are retained. The 0.01 ms floor is disclosed and source zeros are preserved. Missing application outcomes are excluded, never replaced with zero. The original fixed x maximum of 2,000 ms clips current source rows. The web version extends the shared log range to the next decade above the largest finite observation (100,000 ms), so every eligible outcome remains visible; chart type, marker identity and panel layout are unchanged. |
| Local paired distribution figures | `FIGURE_SOURCE/draw_figures.py`, `fig_rq1` panel (b), supplies the quantile-box grammar. Data comes from the current campaign's preserved `data/campaign-ledger.csv.gz`, **not** from the archival figure. Within each condition, the received cohort is identical for planned and send-time values, and the three RMW panels share the same log limits. Box q25/q50/q75 and whisker q10/q90 are NumPy linear-interpolation quantiles. The table's p99 remains nearest rank, as used by the measured campaign. Derived values and received counts are in `data/distributions.json`. No clipping or resampling is applied to quantile calculation. |
| Original trend design and data inspected but not charted | `FIGURE_SOURCE/draw_rho.py`, `draw_dmaoii.py`, `draw_rq2.py`, `figs/data/rho/state_cells.csv`, `event_cells.csv` and their source metadata. Sanitized trend rows are retained in `data/figure-study.json` for provenance. No value from these rows is silently substituted into the scatter or local campaign. |
| Figure generation and output identities | `scripts/draw_web_figures.py` is the adapted copy. It generates 24 SVG assets: eight desktop/phone scatter views, three individual consumer panels plus their combined layout, and twelve local distribution panels. `data/figure-assets.json` records their SHA-256 hashes. Private color/grayscale PNG and PDF previews accompany visual review. |
| Preserved product media | Every existing raster and video is unchanged from the preceding capture review. A new hash comparison links each file to the previous scan of all decoded video frames and raster images. The web layout, captions and controls changed; native application numbers were not redrawn. |

The scatter and the hardware-in-the-loop panels are separate source cohorts. The current local campaign, historical wireless observations and observer-cost pairs remain separate as well. A shared visual style does not make their conditions equivalent. The displayed results depend on configuration and versions, and cannot establish a general middleware ranking.

Raw-download visibility is controlled by `config.js`; its default is false. This does not change any figure value or hide the stated source limitations. It also does not encrypt or remove the offline input files. Source notes and readable reports remain visible.


## Robot route comparison

The illustration starts from a two-second link outage. The reference p99 and mean AoII values in `assets/robot-route.js` come from the Jazzy Wi-Fi 2.4 GHz columns of the reliable IMU outage row in Table 3 (`sections/gen/rq1grid.tex`, SHA-256 `a9e56647f27f700b4e4f14a080535beb2f2181baef36d37c1f85ccf45453bc2e`). The paper reports three rounds per implementation.

The animated route offset uses these reference values and the selected slider settings to illustrate greater deviation under worse communications. The visual weights, timing, and coordinates are presentation choices. The display multiplies all illustrated lateral offsets by 1.4. The animation does not reconstruct a measured trajectory or predict a robot's path.

## Measured S1 scatter

The interactive scatter reads a minimal offline extract from the retained Humble and Jazzy benchmark stream tables. One point is one run for one consumer selection. The view uses the original stream values without pooling across rounds or distributions.

| Item | Source and rule |
|---|---|
| Population | `../bench/humble/streams/streams.csv.gz` (canonical rows) and `../bench/jazzy/streams/streams.csv.gz` (paper-eligible rows). Use S1 steady streams with the sensor profile and either best effort or reliable with Keep last 10. Only matched, finite p99 and AoII values can be plotted. |
| Delivered-message latency | The stored per-stream `p99_ms`, as recorded in each benchmark table. It measures the delivered cohort with the source's one-way clock mapping. |
| Consumer requirement | At a deadline of one period and gap threshold of one update, `dt_mean_ms` supplies selective AoII and `dt_complete_mean_ms` supplies cumulative AoII. The cumulative column is populated for point-cloud streams in this extract. |
| Conditions, dates and run counts | Link, payload, rate, QoS, distribution, and round come from the same stream row. The two `inventory/campaigns.csv` files supply the UTC start dates by exact campaign key. `Hxx` and `Jxx` are neutral campaign aliases. Each unique campaign/cell pair is one run. The caption counts distinct campaigns and paired runs in the current view, with the earliest and latest campaign start dates. |
| Display | The horizontal axis is logarithmic. The vertical axis uses `log10(1 + AoII / 0.01 ms)` to include zero. The inspector displays up to six significant digits, while the offline extract retains the source precision. |
| Reproducibility | Run `python3 aoii-bench-page/scripts/build_measured_scatter.py` from the repository root to rebuild `data/measured-scatter.js`. Source data comes from the paper repository. The offline bundle excludes raw campaign, cell and host identifiers. |

## Guided local workflow

The browser walkthrough and its earlier recording originate in the private project page. Section 3 now presents the native desktop captures and overload recording listed above; the earlier `gui-demo.mp4` and `gui-results.png` remain in the bundle for provenance but are not referenced by the page. The walkthrough reads `data/guided-demo.js`, an allowlisted extract of `data/gui-qualification.json`. It preserves the source campaign alias, date, workload, QoS, run window, recorded delivery, and p99.

This was one Cyclone DDS IMU functional check under ROS 2 Jazzy. The browser loads its measured summary and previews report metadata. A practice label has no effect on the recorded campaign, and the page does not run a measurement, contact a host, or write a report. The video predates the GUI campaign-state isolation fix. Remote and multi-host execution were outside this qualification.

## Final page QA

The inherited QA read the source files and checked the earlier figures and captures. The interactive scatter has its own source and coverage above. Copy, semantics and responsive presentation corrections are documented in README.md and DESIGN.md. The separate QA workspace retains individual source comparisons and browser/OCR results.
