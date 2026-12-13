"use client"

import { useState } from "react"
import { Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type FollowButtonProps = {
  className?: string
  onFollow?: () => void
}

export function FollowButton({ className, onFollow }: FollowButtonProps) {
  const [isFollowing, setIsFollowing] = useState(false)

  const handleFollow = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    event.stopPropagation()
    setIsFollowing((previous) => !previous)
    onFollow?.()
  }

  return (
    <Button
      type="button"
      variant={isFollowing ? "secondary" : "default"}
      size="sm"
      className={cn("mb-[1%] rounded-md px-[1em] font-medium", className)}
      aria-pressed={isFollowing}
      onClick={handleFollow}
    >
      {isFollowing ? (
        <>
          <Check className="size-4" />
          Following
        </>
      ) : (
        "Follow"
      )}
    </Button>
  )
}
