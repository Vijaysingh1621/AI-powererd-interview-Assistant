import { BlitzQLogo } from "@/components/ui/BlitzQLogo"
import { cn } from "@/lib/utils"

export const Logo = ({ className }: { className?: string }) => {
  return (
    <BlitzQLogo 
      className={className}
      width={32}
      height={32}
      textClassName="text-xl font-bold"
    />
  )
}