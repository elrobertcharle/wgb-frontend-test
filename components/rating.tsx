import React from 'react'

type Props = {
    rating: number // e.g., 4.5
    outOf?: number
}

const StarRating: React.FC<Props> = ({ rating, outOf = 5 }) => {
    return (
        <div className="flex items-center gap-2">
            {/* Stars */}
            <div className="flex space-x-0.5">
                {Array.from({ length: outOf }).map((_, i) => {
                    const full = i + 1 <= Math.floor(rating)
                    const half = rating > i && rating < i + 1

                    return (
                        <div
                            key={i}
                            className="relative w-3 h-3 rounded bg-foreground/23 overflow-hidden"
                        >
                            {/* Full black fill */}
                            {full && (
                                <div className="absolute inset-0 bg-secondary " />
                            )}

                            {/* Half black fill */}
                            {half && (
                                <div className="absolute inset-0 bg-secondary w-1/2 " />
                            )}
                        </div>
                    )
                })}
            </div>

            {/* Numeric Value */}
            <span className="text-foreground/50 text-sm font-medium">{rating.toFixed(1)}</span>
        </div>
    )
}

export default StarRating
