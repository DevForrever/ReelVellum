import type { ComponentProps } from 'react'
import { cn } from '@/shared/lib/cn'

export function Input({ className, ...props }: ComponentProps<'input'>) {
    return (
        <input
            data-slot='input'
            className={cn(
                'block w-full min-w-0 rounded-[7px] border border-border bg-background px-3 py-2.5 font-normal text-foreground disabled:opacity-55',
                className
            )}
            {...props}
        />
    )
}
