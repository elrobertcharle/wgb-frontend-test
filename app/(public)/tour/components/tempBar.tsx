'use client';

import { useState } from 'react';

const monthsData = [
    { month: 'Jan', temp: 2, high: 6, low: -5, condition: 'Snowy', icon: '❄️' },
    { month: 'Feb', temp: 6, high: 9, low: 0, condition: 'Cloudy', icon: '☁️' },
    { month: 'Mar', temp: 9, high: 13, low: 4, condition: 'Partly Cloudy', icon: '🌤️' },
    { month: 'Apr', temp: 16, high: 20, low: 10, condition: 'Sunny', icon: '☀️' },
    { month: 'May', temp: 22, high: 26, low: 16, condition: 'Sunny', icon: '☀️' },
    { month: 'Jun', temp: 28, high: 32, low: 22, condition: 'Hot', icon: '🔥' },
    { month: 'Jul', temp: 32, high: 35, low: 25, condition: 'Mostly Sunny', icon: '🌞' },
    { month: 'Aug', temp: 30, high: 34, low: 24, condition: 'Hot', icon: '🔥' },
    { month: 'Sep', temp: 25, high: 29, low: 19, condition: 'Warm', icon: '🌤️' },
    { month: 'Oct', temp: 18, high: 22, low: 12, condition: 'Breezy', icon: '🍂' },
    { month: 'Nov', temp: 10, high: 13, low: 5, condition: 'Windy', icon: '💨' },
    { month: 'Dec', temp: -5, high: 1, low: -12, condition: 'Snowy', icon: '❄️' },
];

// Color blending
const hexToRgb = (hex: string) => {
    const bigint = parseInt(hex.replace('#', ''), 16);
    return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
};

const interpolateColor = (c1: string, c2: string, factor: number) => {
    const color1 = hexToRgb(c1);
    const color2 = hexToRgb(c2);
    const r = Math.round(color1.r + (color2.r - color1.r) * factor);
    const g = Math.round(color1.g + (color2.g - color1.g) * factor);
    const b = Math.round(color1.b + (color2.b - color1.b) * factor);
    return `rgb(${r}, ${g}, ${b})`;
};

const zones = [
    { temp: -30, color: '#0AEFFF' },
    { temp: 1, color: '#4091EE' },
    { temp: 7, color: '#FFD300' },
    { temp: 17, color: '#BA1200' },
];

const getTempColor = (temp: number) => {
    for (let i = 0; i < zones.length - 1; i++) {
        const curr = zones[i];
        const next = zones[i + 1];
        if (temp >= curr.temp && temp <= next.temp) {
            const factor = (temp - curr.temp) / (next.temp - curr.temp);
            return interpolateColor(curr.color, next.color, factor);
        }
    }
    return zones[zones.length - 1].color;
};

const getBarHeight = (temp: number) => {
    const minTemp = -30;
    const maxTemp = 40;
    const maxHeight = 160;
    const percent = (temp - minTemp) / (maxTemp - minTemp);
    return `${Math.round(percent * maxHeight)}px`;
};

export default function TemperatureChartWithHover() {
    const [activeMonth, setActiveMonth] = useState(monthsData[6]); // Default: July

    return (
        <div className="flex flex-col items-start gap-8 p-6    mx-auto">
            {/* Info Panel */}
            <div className="flex items-center gap-4 text-foreground   py-4  w-full max-w-md ">
                <div className="text-4xl">{activeMonth.icon}</div>
                <div>
                    <div className="text-lg font-semibold">{activeMonth.month} – {activeMonth.condition}</div>
                    <div className="text-sm">High: {activeMonth.high}°  |  Low: {activeMonth.low}°</div>
                </div>
            </div>

            {/* Bar Chart */}
            <div className="flex items-end gap-4">
                {monthsData.map((month) => (
                    <div
                        key={month.month}
                        className="flex flex-col items-center w-6 text-sm cursor-pointer"
                        onMouseEnter={() => setActiveMonth(month)}
                    >
                        <span className="mb-2 text-foreground ">{month.temp}°</span>
                        <div
                            className="w-6 rounded-md transition-all duration-300 "
                            style={{
                                height: getBarHeight(month.temp),
                                backgroundColor: getTempColor(month.temp),
                                opacity: 0.8,
                            }}
                        />
                        <span className="mt-2 text-foreground/80">{month.month}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
