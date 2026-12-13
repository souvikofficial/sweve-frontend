import { Progress } from "@/components/ui/progress"

interface EventCapacityProps {
    totalSeats?: number | null
    bookedSeats?: number | null
}

export function EventCapacity({ totalSeats, bookedSeats }: EventCapacityProps) {
    const percentageSold = totalSeats != null && totalSeats > 0
        ? Math.min(100, Math.max(0, Math.round(((bookedSeats ?? 0) / totalSeats) * 100)))
        : 0
    const status = percentageSold === 100
        ? "Sold Out"
        : percentageSold >= 80
            ? "Highly Limited"
            : percentageSold >= 50
                ? "Selling Fast"
                : "Available"

    return (
        <div className="mt-5 w-full">
            <div className="flex justify-between">
                <span className="text-zinc-400">Available Seats</span>
                <span className="font-semibold text-white">{status}</span>
            </div>
            <Progress
                value={percentageSold}
                className="mt-3 h-1.5 bg-zinc-800 [&>div]:bg-linear-to-r [&>div]:from-lime-300 [&>div]:to-primary"
            />
            <div className="mt-2.5 text-center text-lg font-bold text-primary">
                {percentageSold}% SOLD OUT
            </div>
        </div>
    )
}
