'use client';

import { Slot } from '@radix-ui/react-slot';
import { useEffect, useMemo, useState } from 'react';
import { cn } from '@/lib/utils';

const variantClasses = {
  solid: 'bg-primary text-primary-foreground hover:bg-primary/90 border border-transparent',
  outline: 'bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-primary-foreground',
  ghost: 'bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20',
};

const sizeClasses = {
  md: 'h-11 min-w-[9rem] px-5 text-sm tracking-wide sm:h-12 sm:min-w-[11rem] sm:px-8',
  sm: 'h-10 min-w-[6.5rem] px-4 text-xs tracking-wide sm:min-w-[8rem] sm:px-5 sm:text-sm',
  lg: 'h-12 min-w-[10rem] px-6 text-sm tracking-wide sm:h-14 sm:min-w-[12rem] sm:px-10 sm:text-base',
};

export function useMotionScale() {
  const [scale, setScale] = useState(1);
  const [targetScale, setTargetScale] = useState(1);

  useEffect(() => {
    let frameId = 0;

    const animate = () => {
      setScale((current) => {
        const next = current + (targetScale - current) * 0.2;
        if (Math.abs(next - targetScale) < 0.001) return targetScale;
        frameId = requestAnimationFrame(animate);
        return next;
      });
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [targetScale]);

  return { scale, setTargetScale };
}

export function MotionButton({
  asChild = false,
  variant = 'solid',
  size = 'md',
  className,
  style,
  onMouseEnter,
  onMouseLeave,
  onMouseDown,
  onMouseUp,
  ...props
}) {
  const Comp = asChild ? Slot : 'button';
  const { scale, setTargetScale } = useMotionScale();
  const motionStyle = useMemo(
    () => ({
      transform: `translateZ(0) scale(${scale})`,
      ...style,
    }),
    [scale, style]
  );

  return (
    <Comp
      style={motionStyle}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-sm font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 disabled:opacity-50 disabled:pointer-events-none',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      onMouseEnter={(event) => {
        setTargetScale(1.04);
        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        setTargetScale(1);
        onMouseLeave?.(event);
      }}
      onMouseDown={(event) => {
        setTargetScale(0.97);
        onMouseDown?.(event);
      }}
      onMouseUp={(event) => {
        setTargetScale(1.04);
        onMouseUp?.(event);
      }}
      {...props}
    />
  );
}
