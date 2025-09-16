import React from 'react';

type ListItem = {
    text: string;
    isPositive: boolean;
};

interface Props {
    items: ListItem[];
}

const PositiveNegativeList: React.FC<Props> = ({ items }) => {
    return (
        <ul className="md:text-md">
            {items.map((item, index) => (
                <li key={index} className="flex gap-7 items-start relative pb-6">
                    <span className="w-11 h-11 bg-base-200/40 rounded-full shrink-0 flex items-center justify-center relative z-10">
                        {item.isPositive ? (
                            // ✅ Check icon
                            <div className='text-success'>
                                <svg viewBox="0 0 256 256" className="icon text-lg" width="1em" height="1em" fill="currentColor">
                                    <path d="m229.66 77.66l-128 128a8 8 0 0 1-11.32 0l-56-56a8 8 0 0 1 11.32-11.32L96 188.69L218.34 66.34a8 8 0 0 1 11.32 11.32" />
                                </svg></div>
                        ) : (
                            // ❌ X icon
                            <div className='text-error'>
                                <svg viewBox="0 0 256 256" className="icon text-lg" width="1em" height="1em" fill="currentColor">
                                    <path d="M208.49 191.51a12 12 0 0 1-17 17L128 145l-63.51 63.52a12 12 0 0 1-17-17L111 128 47.51 64.49a12 12 0 1 1 17-17L128 111l63.52-63.51a12 12 0 0 1 17 17L145 128Z" />
                                </svg></div>
                        )}
                    </span>
                    <span className="mt-1.5 text-base-400">{item.text}</span>
                </li>
            ))}
        </ul>
    );
};

export default PositiveNegativeList;
