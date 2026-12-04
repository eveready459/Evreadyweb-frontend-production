'use client';

import React, { useState } from 'react';
import { Range, getTrackBackground } from 'react-range';

const MIN = 0.1;
const MAX = 50;
const TICK_COUNT = 10;
const STEP = (MAX - MIN) / TICK_COUNT;
const ticks = Array.from({ length: TICK_COUNT + 1 }, (_, i) =>
  parseFloat((MIN + STEP * i).toFixed(1))
);

export default function WattageSlider() {
  const [values, setValues] = useState([ticks[0], ticks[1]]);

  return (
    <div className="flex flex-col items-center gap-4 pt-10 pb-4 pl-4.5 pr-6 w-full max-w-xl mx-auto">
      <Range
        values={values}
        step={STEP}
        min={MIN}
        max={MAX}
        onChange={setValues}
        renderTrack={({ props, children }) => (
          <div
            onMouseDown={props.onMouseDown}
            onTouchStart={props.onTouchStart}
            className="w-full h-6 flex flex-col justify-center relative"
          >
            {/* Track */}
            <div
              ref={props.ref}
              className="w-full h-[4px] bg-gray-300 relative"
              style={{
                background: getTrackBackground({
                  values,
                  colors: ['#A3A3A3', '#EE1C25', '#A3A3A3'],
                  min: MIN,
                  max: MAX,
                }),
              }}
            >
              {children}
            </div>

            {/* Tick Marks */}
            <div className="absolute top-[14px] mt-0 left-0 w-full flex justify-between">
              {ticks.map((tick, i) => (
                <div key={i} className="flex flex-col items-center w-0">
                  <div className="w-[1px] h-[10px] bg-[#A3A3A3]" />
                </div>
              ))}
            </div>
          </div>
        )}
        renderThumb={({ index, props }) => {
          const { key, ...thumbProps } = props;

          return (
            <div
              key={key}
              {...thumbProps}
              className="relative z-10 focus:outline-none"
              style={{ top: '-12px' }}
            >
              {/* Tooltip */}
              {/* <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-base font-bold text-[#484848] bg-white border-2 border-red-600 px-1 py-1 rounded">
              {values[index].toFixed(1)}
              <div className="absolute left-1/2 -bottom-[10px] w-0 h-0 -translate-x-1/2 border-l-8 border-r-8 border-t-[10px] border-l-transparent border-r-transparent border-t-red-600"></div>
            </div> */}

              {index === 0 ? (
                // First thumb: tooltip on top
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-base font-bold text-[#484848] bg-white border-2 border-red-600 px-1 py-1 rounded">
                  {values[index].toFixed(1)}
                  <div className="absolute left-1/2 -bottom-[10px] w-0 h-0 -translate-x-1/2 border-l-8 border-r-8 border-t-[10px] border-l-transparent border-r-transparent border-t-red-600"></div>
                </div>
              ) : (
                // Second thumb: tooltip on bottom
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-base font-bold text-[#484848] bg-white border-2 border-red-600 px-1 py-1 rounded">
                  {values[index].toFixed(1)}
                  <div className="absolute left-1/2 -bottom-[10px] w-0 h-0 -translate-x-1/2 border-l-8 border-r-8 border-t-[10px] border-l-transparent border-r-transparent border-t-red-600"></div>
                </div>
              )}
              <div className="w-4 h-4 bg-transparent" />
            </div>
          )
        }}
      />

      {/* Min and Max Labels */}
      <div className="w-full flex justify-between text-[14px] leading-[23px] tracking-[0] text-black font-normal">
        <span>{MIN} Wattage</span>
        <span>{MAX} Wattage</span>
      </div>
    </div>
  );
}
