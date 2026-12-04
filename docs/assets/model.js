'use strict';

globalThis.AoIIBenchModel = function simulate(parameters, {load, period, transport, burst, outage}) {
  const p = parameters;
  const horizon = (p.slots + p.drain_periods) * period;
  const subscriberPeriod = period * p.subscriber_period_ratio;
  const outageStart = p.outage_start_slot * period;
  const outageEnd = outageStart + outage;
  const records = [];
  let busyUntil = -Infinity;
  let burstRemaining = burst;

  for (let slot = 0; slot < p.slots; slot++) {
    const scheduled = slot * period;
    if (scheduled < busyUntil - 1e-9) {
      records.push({slot, scheduled, outcome: 'skipped'});
      continue;
    }
    const publish = scheduled + period * load / 100 * p.work_pattern[slot % p.work_pattern.length];
    busyUntil = publish;
    const inBurst = slot >= p.loss_start_slot && burstRemaining > 0;
    if (inBurst) burstRemaining--;
    const linkDown = publish >= outageStart && publish < outageEnd;
    if (linkDown || inBurst) {
      records.push({slot, scheduled, publish, outcome: linkDown ? 'outage' : 'burst'});
      continue;
    }
    const arrival = publish + transport;
    const observed = Math.ceil((arrival - 1e-9) / subscriberPeriod) * subscriberPeriod;
    records.push({
      slot, scheduled, publish, observed,
      outcome: observed <= horizon ? 'received' : 'pending',
      planned: observed - scheduled, send: observed - publish,
    });
  }

  const received = records.filter(record => record.outcome === 'received')
    .sort((a, b) => a.observed - b.observed || a.slot - b.slot);
  const aoii = [];
  let latest = -1;
  let index = 0;
  let wrongSince = null;
  for (let time = 0; time <= horizon; time += p.step_ms) {
    while (index < received.length && received[index].observed <= time) {
      latest = Math.max(latest, received[index++].slot);
    }
    const current = Math.min(p.slots - 1, Math.floor(time / period));
    const wrong = current - latest > p.incorrect_after_updates;
    if (wrong && wrongSince === null) wrongSince = time;
    if (!wrong && wrongSince !== null) {
      aoii.push([time, time - wrongSince]);
      wrongSince = null;
    }
    aoii.push([time, wrongSince === null ? 0 : time - wrongSince]);
  }
  return {horizon, records, received, aoii, outageStart, outageEnd};
};
