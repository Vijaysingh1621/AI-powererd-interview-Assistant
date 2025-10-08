"use client"

import * as React from "react"
import { motion, type Variants } from "framer-motion"
import { cn } from "@/lib/utils"
import { getOptimizedAnimationConfig } from "./performance"

const defaultContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const defaultItemVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

interface AnimatedGroupProps {
  children: React.ReactNode
  className?: string
  variants?: {
    container?: Variants
    item?: Variants
  }
}

export function AnimatedGroup({ children, className, variants }: AnimatedGroupProps) {
  const containerVariants = variants?.container || defaultContainerVariants
  const itemVariants = variants?.item || defaultItemVariants
  const animConfig = getOptimizedAnimationConfig()

  // Apply optimized animation settings
  const optimizedContainerVariants = {
    ...containerVariants,
    visible: {
      ...containerVariants.visible,
      transition: {
        ...containerVariants.visible?.transition,
        staggerChildren: animConfig.stagger,
      }
    }
  }

  const optimizedItemVariants = {
    ...itemVariants,
    visible: {
      ...itemVariants.visible,
      transition: {
        duration: animConfig.duration,
        type: animConfig.type,
        bounce: animConfig.bounce,
      }
    }
  }

  return (
    <motion.div 
      initial="hidden" 
      animate="visible" 
      variants={optimizedContainerVariants} 
      className={cn(className)}
    >
      {React.Children.map(children, (child, index) => (
        <motion.div key={index} variants={optimizedItemVariants}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  )
}