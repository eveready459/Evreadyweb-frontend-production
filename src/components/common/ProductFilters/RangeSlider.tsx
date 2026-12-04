"use client";

import React, { useState, useEffect } from "react";
import { Range, getTrackBackground } from "react-range";

type Props = {
  data: [number, number];
  range: [number, number];
  filterHandler: (params: any) => void;
  name: string
  value: string
};

export default function RangeSlider({
  data,
  range,
  filterHandler, name, value }: Props) {
  const TICK_COUNT = 10; // number of intervals
  const STEP = (data[1] - data[0]) / TICK_COUNT;

  const ticks = Array.from({ length: TICK_COUNT + 1 }, (_, i) =>
    parseFloat((data[0] + STEP * i).toFixed(1))
  );
  const [values, setValues] = useState<[number, number]>([
    range[0],
    range[1],
  ]);

  useEffect(() => {
    setValues([range[0], range[1]]);
  }, [range]);

  const onChangeHandler = (newValues: number[]) => {
    const [min, max] = newValues as [number, number];
    setValues([min, max]);
    if (name === 'wattRange') {
      filterHandler({ wattRange: [min, max] });
    } else if (name === 'priceRange') {
      filterHandler({ priceRange: [min, max] });
    } else if (name === 'lifeRange') {
      filterHandler({ lifeRange: [min, max] });
    } else if (name === 'mahRange') {
      filterHandler({ mahRange: [min, max] });
    } else if (name === 'ampereRange') {
      filterHandler({ ampereRange: [min, max] });

    }
  };

  return (
    <div className="flex flex-col items-center gap-4 pt-10 pb-4 px-[30px] w-full max-w-xl max-lg:max-w-[95%] mx-auto">
      <Range
        values={values}
        step={STEP}
        min={data[0]}
        max={data[1]}
        onChange={onChangeHandler}
        renderTrack={({ props, children }) => (
          <div
            onMouseDown={props.onMouseDown}
            onTouchStart={props.onTouchStart}
            className="w-full h-6 flex flex-col justify-center relative"
          >
            <div
              ref={props.ref}
              className="w-full h-[4px] bg-gray-300 relative cursor-pointer"
              style={{
                background: getTrackBackground({
                  values,
                  colors: ["#A3A3A3", "#EE1C25", "#A3A3A3"],
                  min: data[0],
                  max: data[1],
                }),
              }}
            >
              {children}
            </div>

            {/* Tick Marks */}
            <div className="absolute top-[14px] left-0 w-full flex justify-between">
              {ticks.map((tick, i) => (
                <div key={i} className="flex flex-col items-center w-0">
                  <div className="w-[1px] h-[10px] bg-[#A3A3A3]" />
                </div>
              ))}
            </div>
          </div>
        )}
        renderThumb={({ index, props }) => {
          const { key, ...thumbProps } = props; // ✅ remove key from spread
          return (
            <div
              key={key} // ✅ pass key explicitly
              {...thumbProps} // ✅ spread remaining props
              className="relative z-10 focus:outline-none"
              style={{ top: "-12px" }}
            >
              {index === 0 ? (
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-base font-bold text-[#484848] bg-white border-2 border-red-600 px-1 py-1 rounded">
                  {values[index].toFixed(1)}
                  <div className="absolute left-1/2 -bottom-[10px] w-0 h-0 -translate-x-1/2 border-l-8 border-r-8 border-t-[10px] border-l-transparent border-r-transparent border-t-red-600"></div>
                </div>
              ) : (
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-base font-bold text-[#484848] bg-white border-2 border-red-600 px-1 py-1 rounded">
                  {values[index].toFixed(1)}
                  <div className="absolute left-1/2 -bottom-[10px] w-0 h-0 -translate-x-1/2 border-l-8 border-r-8 border-t-[10px] border-l-transparent border-r-transparent border-t-red-600"></div>
                </div>
              )}
              <div className="w-4 h-4 bg-transparent" />
            </div>
          );
        }}
      />

      {/* Min and Max Labels */}
      <div className="w-full flex justify-between text-[14px] text-black font-normal">
        <span>{data[0]} {value}</span>
        <span>{data[1]} {value}</span>
      </div>
    </div>
  );
}
