"use client";

import { BookmarkButton } from "@/components/ui/custom/button/bookmarkbutton";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { IndianRupee, MoreVertical, Ticket } from "lucide-react";
import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import { EventCapacity } from "./eventcapacity";

interface CheckoutCardProps {
  className?: string;
  price: string;
  totalSeats?: number;
  bookedSeats?: number;
}

const CheckoutCard = ({ className, price, totalSeats, bookedSeats }: CheckoutCardProps) => {
  const displayPrice = price.startsWith("$") ? price.slice(1) : price;
  const [isSaved, setIsSaved] = useState(false);

  const handleSaveToggle = (saved: boolean) => {
    setIsSaved(saved);
  };

  return (
    <div
      className={cn(
        "rounded-lg border p-4",
        className
      )}
    >
      {/* Top section - 30% */}
      <div className="flex h-[30%] items-center justify-start p-2">
        <div className="flex items-center text-3xl font-semibold">
          <IndianRupee className="size-6" />
          <span>{displayPrice}</span>
        </div>
      </div>
      <Separator className="my-2" />

      {/* Bottom section - 70% with buttons */}
      <div className="h-[70%] flex flex-col justify-center p-2 space-y-3">
        {/* Row 1: Full width - Checkout Now with ticket icon (matching register button style) */}
        <Button
          className="w-full h-11 gap-1.5 font-semibold"
          variant="default"
        >
          <Ticket className="size-4.5 shrink-0" />
          <span>CHECKOUT NOW</span>
        </Button>

        {/* Row 2: Two columns - Saved and More */}
        <div className="grid grid-cols-2 gap-3">
          {/* Saved button - same style as bookmark from event card (EventCategoryCard) */}
          <BookmarkButton
            isSaved={isSaved}
            onChangeAction={handleSaveToggle}
            showText={true}
            className="h-11 w-full justify-center gap-2 [&>div>button]:w-full"
          />

          {/* More button - dropdown with ellipsis-vertical */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                className="h-11 w-full justify-center gap-2"
                variant="outline"
              >
                <MoreVertical className="size-4 shrink-0" />
                <span>More</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-40 border border-border/50 bg-background/60 backdrop-blur-xl shadow-md p-1.5"
            >
              <DropdownMenuItem className="text-muted-foreground cursor-pointer gap-2 rounded-lg">
                Share Event
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-1" />
              <DropdownMenuItem className="cursor-pointer gap-2 rounded-lg" variant="destructive">
                Report
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

        </div>
        <div>
          <EventCapacity totalSeats={totalSeats} bookedSeats={bookedSeats} />
        </div>
      </div>
    </div>
  );
};

export default CheckoutCard;