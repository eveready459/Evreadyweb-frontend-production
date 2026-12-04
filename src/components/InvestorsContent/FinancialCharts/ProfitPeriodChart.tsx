import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
} from 'recharts';

const data = [
    { name: 'Q1', value: 600 },
    { name: 'Q2', value: 750 },
    { name: 'Q3', value: 780 },
    { name: 'Q4', value: 960 },
];

const ProfitPeriodChart = () => {
    return (
        <div className="text-center text-white w-full h-80">
            <h2 className="text-[#888888] text-[25px] leading-[150%] tracking-[-2%] mb-4">Profit for the Period</h2>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={data}
                    margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="#474747" />
                    <XAxis dataKey="name" stroke="#ccc" />
                    <YAxis stroke="#ccc" domain={[0, 1200]} />

                     <Tooltip contentStyle={{ backgroundColor: '#222', border: 'none' }} />

                    <Bar
                        dataKey="value"
                        radius={[0, 0, 0, 0]}
                        fill="#888"
                        isAnimationActive={false}
                        activeBar={false} // disables hover highlight on bars
                    >
                        {data.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={index === data.length - 1 ? '#EE1C25' : '#890900'}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default ProfitPeriodChart;
