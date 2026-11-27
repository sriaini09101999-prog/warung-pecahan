import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { calmAudio } from '../utils/sound';

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createSlicePath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    'M',
    cx,
    cy,
    'L',
    start.x,
    start.y,
    'A',
    r,
    r,
    0,
    largeArc,
    0,
    end.x,
    end.y,
    'Z',
  ].join(' ');
}

export const ExplorationSandbox: React.FC = () => {
  const [sandboxTab, setSandboxTab] = useState<'integers' | 'fractions'>(
    'integers'
  );

  // Integer Sandbox state
  const [startNum, setStartNum] = useState<number>(2);
  const [stepNum, setStepNum] = useState<number>(-5);
  const finalNum = startNum + stepNum;

  // Fraction Sandbox state
  const [leftDen, setLeftDen] = useState<number>(4);
  const [leftNum, setLeftNum] = useState<number>(2);
  const [rightDen, setRightDen] = useState<number>(8);
  const [rightNum, setRightNum] = useState<number>(4);

  const minRange = -12;
  const maxRange = 12;
  const stones = Array.from(
    { length: maxRange - minRange + 1 },
    (_, i) => minRange + i
  );

  const getPercent = (val: number) => {
    const clamped = Math.max(minRange, Math.min(maxRange, val));
    const idx = clamped - minRange;
    return ((idx + 0.5) / stones.length) * 100;
  };

  const formatSigned = (v: number) => (v > 0 ? `+${v}` : `${v}`);

  const leftVal = leftNum / leftDen;
  const rightVal = rightNum / rightDen;
  const relationSymbol =
    Math.abs(leftVal - rightVal) < 0.0001
      ? '='
      : leftVal > rightVal
      ? '>'
      : '<';
  const relationDesc =
    relationSymbol === '='
      ? 'Pecahan Senilai (Sama Besar)'
      : relationSymbol === '>'
      ? 'Kue Kiri Lebih Besar'
      : 'Kue Kanan Lebih Besar';

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#DCE5DC]">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1E3228] text-balance">
            Taman Eksplorasi Angka
          </h1>
          <p className="text-sm text-[#536B5E] mt-1">
            Geser dan coba sesukamu untuk melihat cara kerja bilangan bulat dan
            pecahan secara langsung.
          </p>
        </div>

        {/* Segmented Filter Control */}
        <div className="flex items-center gap-1 p-1 bg-[#E6ECE6] rounded-xl">
          <button
            type="button"
            onClick={() => {
              setSandboxTab('integers');
              calmAudio.playStep('neutral');
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              sandboxTab === 'integers'
                ? 'bg-white text-[#1E3228] shadow-xs'
                : 'text-[#536B5E] hover:text-[#1E3228]'
            }`}
          >
            Garis Bilangan Ajaib
          </button>
          <button
            type="button"
            onClick={() => {
              setSandboxTab('fractions');
              calmAudio.playStep('neutral');
            }}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              sandboxTab === 'fractions'
                ? 'bg-white text-[#1E3228] shadow-xs'
                : 'text-[#536B5E] hover:text-[#1E3228]'
            }`}
          >
            Dapur Pecahan Senilai
          </button>
        </div>
      </div>

      {sandboxTab === 'integers' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Stage (7 cols) */}
          <div className="lg:col-span-8 bg-white border border-[#DCE5DC] rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#1E3228]">
                Visualisasi Lompatan Garis Bilangan
              </h2>
              <span className="font-mono-num text-sm font-bold text-[#0F766E]">
                {formatSigned(startNum)} + ({formatSigned(stepNum)}) ={' '}
                {formatSigned(finalNum)}
              </span>
            </div>

            <div className="overflow-x-auto pb-2">
              <div className="min-w-[660px]">
                <div className="relative h-32">
                  <svg
                    className="w-full h-full"
                    viewBox="0 0 1000 128"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <marker
                        id="sandbox-arrow"
                        markerWidth="7"
                        markerHeight="7"
                        refX="5"
                        refY="3.5"
                        orient="auto"
                      >
                        <path
                          d="M0,0 L7,3.5 L0,7 Z"
                          fill={stepNum >= 0 ? '#0F766E' : '#C2410C'}
                        />
                      </marker>
                    </defs>
                    {(() => {
                      const clampedFinal = Math.max(
                        minRange,
                        Math.min(maxRange, finalNum)
                      );
                      const x1 = getPercent(startNum) * 10;
                      const x2 = getPercent(clampedFinal) * 10;
                      const midX = (x1 + x2) / 2;
                      return (
                        <path
                          d={`M ${x1} 105 Q ${midX} 22 ${x2} 105`}
                          fill="none"
                          stroke={stepNum >= 0 ? '#0F766E' : '#C2410C'}
                          strokeWidth="3"
                          markerEnd="url(#sandbox-arrow)"
                        />
                      );
                    })()}
                  </svg>

                  {/* Start Label */}
                  <div
                    className="absolute bottom-1 -translate-x-1/2 font-mono-num text-[11px] font-bold text-[#536B5E] bg-[#F4F7F4] px-1.5 py-0.5 rounded"
                    style={{ left: `${getPercent(startNum)}%` }}
                  >
                    Awal: {formatSigned(startNum)}
                  </div>

                  {/* Final Label */}
                  <div
                    className="absolute top-2 -translate-x-1/2 font-mono-num text-xs font-bold text-white bg-[#0F766E] px-2.5 py-1 rounded-lg shadow-xs"
                    style={{
                      left: `${getPercent(
                        Math.max(minRange, Math.min(maxRange, finalNum))
                      )}%`,
                    }}
                  >
                    Akhir: {formatSigned(finalNum)}
                  </div>
                </div>

                {/* Number Stones */}
                <div className="relative flex items-center justify-between pt-2">
                  <div
                    className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-1 bg-[#DCE5DC]"
                    aria-hidden="true"
                  />
                  {stones.map((n) => {
                    const isStart = n === startNum;
                    const isEnd = n === finalNum;
                    return (
                      <div
                        key={n}
                        className={`relative z-10 w-8 h-9 rounded-lg flex items-center justify-center font-mono-num text-xs font-bold ${
                          isEnd
                            ? 'bg-[#0F766E] text-white'
                            : isStart
                            ? 'bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]'
                            : n === 0
                            ? 'bg-white text-[#1E3228] border-2 border-[#64748B]'
                            : 'bg-[#F8FAF8] text-[#476054] border border-[#DCE5DC]'
                        }`}
                      >
                        {n}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#F8FAF8] border border-[#EDF2ED] rounded-xl text-sm text-[#476054] leading-relaxed">
              <span className="font-semibold text-[#1E3228]">
                Penjelasan Singkat:{' '}
              </span>
              Mulai dari titik{' '}
              <span className="font-mono-num font-bold text-[#1E3228]">
                {formatSigned(startNum)}
              </span>
              , lalu{' '}
              {stepNum === 0
                ? 'diam di tempat (0 langkah)'
                : stepNum > 0
                ? `melangkah maju ke kanan sebanyak ${stepNum} langkah`
                : `melangkah mundur ke kiri sebanyak ${Math.abs(
                    stepNum
                  )} langkah`}
              . Hasil akhirnya berhenti di{' '}
              <span className="font-mono-num font-bold text-[#0F766E]">
                {formatSigned(finalNum)}
              </span>
              .
            </div>
          </div>

          {/* Right Control Deck (4 cols) */}
          <div className="lg:col-span-4 bg-white border border-[#DCE5DC] rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#1E3228]">
                Atur Langkah
              </h3>
              <button
                type="button"
                onClick={() => {
                  setStartNum(0);
                  setStepNum(4);
                  calmAudio.playStep('neutral');
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#536B5E] hover:text-[#1E3228]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="slider-start" className="font-medium text-[#1E3228]">
                  Posisi Awal (Batu)
                </label>
                <span className="font-mono-num font-bold text-[#0F766E]">
                  {formatSigned(startNum)}
                </span>
              </div>
              <input
                id="slider-start"
                type="range"
                min={-6}
                max={6}
                value={startNum}
                onChange={(e) => {
                  setStartNum(Number(e.target.value));
                  calmAudio.playStep('neutral');
                }}
                className="w-full accent-[#0F766E] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono-num text-[#536B5E]">
                <span>-6</span>
                <span>0</span>
                <span>+6</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="slider-step" className="font-medium text-[#1E3228]">
                  Arah & Jumlah Langkah
                </label>
                <span
                  className={`font-mono-num font-bold ${
                    stepNum >= 0 ? 'text-[#0F766E]' : 'text-[#C2410C]'
                  }`}
                >
                  {stepNum >= 0
                    ? `Maju ${formatSigned(stepNum)}`
                    : `Mundur ${stepNum}`}
                </span>
              </div>
              <input
                id="slider-step"
                type="range"
                min={-6}
                max={6}
                value={stepNum}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setStepNum(val);
                  calmAudio.playStep(val >= 0 ? 'forward' : 'backward');
                }}
                className="w-full accent-[#0F766E] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono-num text-[#536B5E]">
                <span>Mundur -6</span>
                <span>0</span>
                <span>Maju +6</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#DCE5DC] rounded-2xl p-5 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-[#1E3228]">
                Bandingkan Dua Kue Pecahan
              </h2>
              <p className="text-xs text-[#536B5E] mt-0.5">
                Coba buat pecahan senilai, misalnya 2/4 di sebelah kiri dan 4/8
                di sebelah kanan!
              </p>
            </div>
            <div className="px-4 py-2 bg-[#E6F4EE] border border-[#B2DEC8] rounded-xl text-sm font-semibold text-[#0F766E]">
              <span className="font-mono-num mr-2">
                {leftNum}/{leftDen} {relationSymbol} {rightNum}/{rightDen}
              </span>
              · {relationDesc}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Cake */}
            <div className="p-5 bg-[#F8FAF8] border border-[#DCE5DC] rounded-2xl flex flex-col items-center gap-4">
              <div className="font-mono-num text-xl font-bold text-[#0F766E]">
                Kue Kiri: {leftNum}/{leftDen}
              </div>

              <svg viewBox="0 0 200 200" className="w-44 h-44">
                <circle
                  cx="100"
                  cy="100"
                  r="92"
                  fill="#F3EDE2"
                  stroke="#D6C7B2"
                  strokeWidth="2.5"
                />
                {Array.from({ length: leftDen }, (_, idx) => {
                  const step = 360 / leftDen;
                  const active = idx < leftNum;
                  return (
                    <path
                      key={idx}
                      d={createSlicePath(
                        100,
                        100,
                        80,
                        idx * step,
                        (idx + 1) * step
                      )}
                      fill={active ? '#34D399' : '#FFFFFF'}
                      stroke="#536B5E"
                      strokeWidth="2"
                    />
                  );
                })}
              </svg>

              <div className="w-full space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-medium text-[#1E3228] mb-1">
                    <label htmlFor="left-num">Pembilang (Diambil)</label>
                    <span className="font-mono-num font-bold">{leftNum}</span>
                  </div>
                  <input
                    id="left-num"
                    type="range"
                    min={0}
                    max={leftDen}
                    value={leftNum}
                    onChange={(e) => {
                      setLeftNum(Number(e.target.value));
                      calmAudio.playSliceSelect(Number(e.target.value));
                    }}
                    className="w-full accent-[#0F766E]"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-[#1E3228] mb-1">
                    <label htmlFor="left-den">Penyebut (Total Potongan)</label>
                    <span className="font-mono-num font-bold">{leftDen}</span>
                  </div>
                  <input
                    id="left-den"
                    type="range"
                    min={2}
                    max={10}
                    value={leftDen}
                    onChange={(e) => {
                      const d = Number(e.target.value);
                      setLeftDen(d);
                      if (leftNum > d) setLeftNum(d);
                      calmAudio.playStep('neutral');
                    }}
                    className="w-full accent-[#0F766E]"
                  />
                </div>
              </div>
            </div>

            {/* Right Cake */}
            <div className="p-5 bg-[#F8FAF8] border border-[#DCE5DC] rounded-2xl flex flex-col items-center gap-4">
              <div className="font-mono-num text-xl font-bold text-[#B45309]">
                Kue Kanan: {rightNum}/{rightDen}
              </div>

              <svg viewBox="0 0 200 200" className="w-44 h-44">
                <circle
                  cx="100"
                  cy="100"
                  r="92"
                  fill="#F3EDE2"
                  stroke="#D6C7B2"
                  strokeWidth="2.5"
                />
                {Array.from({ length: rightDen }, (_, idx) => {
                  const step = 360 / rightDen;
                  const active = idx < rightNum;
                  return (
                    <path
                      key={idx}
                      d={createSlicePath(
                        100,
                        100,
                        80,
                        idx * step,
                        (idx + 1) * step
                      )}
                      fill={active ? '#F59E0B' : '#FFFFFF'}
                      stroke="#536B5E"
                      strokeWidth="2"
                    />
                  );
                })}
              </svg>

              <div className="w-full space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-medium text-[#1E3228] mb-1">
                    <label htmlFor="right-num">Pembilang (Diambil)</label>
                    <span className="font-mono-num font-bold">{rightNum}</span>
                  </div>
                  <input
                    id="right-num"
                    type="range"
                    min={0}
                    max={rightDen}
                    value={rightNum}
                    onChange={(e) => {
                      setRightNum(Number(e.target.value));
                      calmAudio.playSliceSelect(Number(e.target.value));
                    }}
                    className="w-full accent-[#D97706]"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-[#1E3228] mb-1">
                    <label htmlFor="right-den">Penyebut (Total Potongan)</label>
                    <span className="font-mono-num font-bold">{rightDen}</span>
                  </div>
                  <input
                    id="right-den"
                    type="range"
                    min={2}
                    max={10}
                    value={rightDen}
                    onChange={(e) => {
                      const d = Number(e.target.value);
                      setRightDen(d);
                      if (rightNum > d) setRightNum(d);
                      calmAudio.playStep('neutral');
                    }}
                    className="w-full accent-[#D97706]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
