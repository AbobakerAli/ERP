import React, { useMemo, useState } from 'react';
import { AlertTriangle, CircleDot, Gauge, Ruler, Rotate3D } from 'lucide-react';
import StandardKOPinModel from '@/components/3d/StandardKOPinModel';

const styles = [
  {
    id: 'style1',
    label: 'Style 1',
    title: 'No Head',
    description: 'Straight standard KO pin body with no head profile.',
  },
  {
    id: 'style2',
    label: 'Style 2',
    title: 'Standard Head',
    description: 'Flat standard head profile with fixed geometry.',
  },
  {
    id: 'style3',
    label: 'Style 3',
    title: 'Angled Head',
    description: 'Fixed-angle head profile for standard angled-head applications.',
  },
];

const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
});

function formatMeasurement(value, digits = 3) {
  return value.toFixed(digits).replace(/\.?0+$/, '');
}

function calculatePrice(style, length, diameter) {
  const volume = Math.PI * Math.pow(diameter / 2, 2) * length;
  const styleAdder = style === 'style1' ? 0 : style === 'style2' ? 5.75 : 8.5;
  const machiningFactor = style === 'style3' ? 1.18 : style === 'style2' ? 1.1 : 1;

  return (18 + styleAdder + volume * 14.5 + length * 0.85 + diameter * 9.25) * machiningFactor;
}

function DimensionSlider({ icon: Icon, label, value, min, max, step, unit, onChange }) {
  return (
    <label className="block min-w-0 rounded-2xl border border-white/10 bg-black/25 p-5">
      <span className="flex items-center justify-between gap-4">
        <span className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-red-300">
            <Icon className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-semibold text-white">{label}</span>
            <span className="block text-xs uppercase tracking-[0.18em] text-slate-500">
              {min} to {max} {unit}
            </span>
          </span>
        </span>
        <span className="shrink-0 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 text-sm font-semibold text-white">
          {formatMeasurement(value)} {unit}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-5 block h-2 w-full min-w-0 cursor-pointer appearance-none rounded-full bg-[linear-gradient(90deg,#d46d71,#f1f1e8)] accent-[#d46d71]"
      />
    </label>
  );
}

export default function StandardKOPinsPage() {
  const [selectedStyle, setSelectedStyle] = useState('style2');
  const [length, setLength] = useState(6);
  const [diameter, setDiameter] = useState(0.375);

  const activeStyle = styles.find((style) => style.id === selectedStyle) || styles[1];
  const estimatedPrice = useMemo(
    () => calculatePrice(selectedStyle, length, diameter),
    [selectedStyle, length, diameter]
  );

  return (
    <div className="brand-page overflow-x-hidden pt-24">
      <section className="mx-auto box-border w-[calc(100vw-6rem)] max-w-7xl overflow-hidden px-0 py-12 sm:w-[calc(100vw-3rem)] md:py-16 lg:w-full lg:px-8">
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="brand-chip mb-5">Standard KO Pins</span>
            <h1 className="max-w-3xl text-4xl font-light tracking-tight text-white md:text-6xl">
              Configure Standard{' '}
              <span className="bg-gradient-to-r from-[#d46d71] to-[#f1f1e8] bg-clip-text font-semibold text-transparent">
                KO Pins
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
              Select a standard style, tune length and diameter, and review a live 3D preview with estimated pricing.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4">
            <p className="text-[10px] uppercase tracking-[0.28em] text-slate-500">Selected</p>
            <p className="mt-1 text-lg font-semibold text-white">{activeStyle.label} · {activeStyle.title}</p>
          </div>
        </div>

        <div className="grid min-w-0 gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:items-stretch">
          <aside className="brand-panel min-w-0 overflow-hidden rounded-[2rem] p-5 sm:p-6">
            <div className="grid gap-3 sm:grid-cols-3">
              {styles.map((style) => {
                const isActive = selectedStyle === style.id;

                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setSelectedStyle(style.id)}
                    className={`min-h-28 min-w-0 rounded-2xl border p-4 text-left transition ${
                      isActive
                        ? 'border-red-300/55 bg-red-500/15 text-white shadow-lg shadow-red-950/30'
                        : 'border-white/10 bg-black/20 text-slate-300 hover:border-white/25 hover:bg-white/[0.05]'
                    }`}
                    aria-pressed={isActive}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.2em]">{style.label}</span>
                      <CircleDot className={`h-4 w-4 ${isActive ? 'text-red-300' : 'text-slate-600'}`} />
                    </span>
                    <span className="mt-4 block text-base font-semibold">{style.title}</span>
                    <span className="mt-2 block text-xs leading-relaxed text-slate-400">{style.description}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-4">
              <div className="flex min-w-0 gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-200" />
                <p className="min-w-0 text-sm leading-relaxed text-amber-50/85">
                  Standard head design — modifications will result in a custom (non-standard) pin.
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <DimensionSlider
                icon={Ruler}
                label="Length Selector"
                value={length}
                min={2}
                max={12}
                step={0.125}
                unit="in"
                onChange={setLength}
              />
              <DimensionSlider
                icon={Gauge}
                label="Diameter Selector"
                value={diameter}
                min={0.062}
                max={1}
                step={0.001}
                unit="in"
                onChange={setDiameter}
              />
            </div>
          </aside>

          <section className="brand-model-stage min-w-0 overflow-hidden rounded-[2rem]">
            <div className="flex flex-col gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.28em] text-slate-500">Interactive Model</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">{activeStyle.title}</h2>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-slate-300">
                <Rotate3D className="h-4 w-4 text-red-300" />
                Click and drag to rotate
              </div>
            </div>

            <div className="grid min-h-[560px] min-w-0 gap-0 lg:grid-cols-[1fr_230px]">
              <div className="relative min-h-[410px] min-w-0">
                <StandardKOPinModel style={selectedStyle} length={length} diameter={diameter} />
              </div>

              <div className="border-t border-white/10 bg-black/20 p-5 lg:border-l lg:border-t-0">
                <p className="text-[10px] uppercase tracking-[0.28em] text-slate-500">Estimated Price</p>
                <p className="mt-3 text-4xl font-semibold text-white">{formatter.format(estimatedPrice)}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  Placeholder estimate scales by material volume, length, diameter, and fixed style machining factor.
                </p>

                <div className="mt-8 space-y-3">
                  <div className="flex items-center justify-between border-b border-white/8 pb-3 text-sm">
                    <span className="text-slate-500">Length</span>
                    <span className="font-semibold text-white">{formatMeasurement(length)} in</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/8 pb-3 text-sm">
                    <span className="text-slate-500">Diameter</span>
                    <span className="font-semibold text-white">{formatMeasurement(diameter)} in</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Head</span>
                    <span className="font-semibold text-white">{selectedStyle === 'style1' ? 'None' : 'Fixed'}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
