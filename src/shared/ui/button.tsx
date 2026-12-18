import type { ComponentProps } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '@/shared/lib/cn'

const variants = {
    default: 'bg-primary text-primary-foreground hover:bg-primary-hover',
    outline: 'border border-border bg-card text-foreground hover:bg-muted',
    glass: 'border border-white/35 bg-black/40 text-white hover:bg-black/70'
}

type ButtonProps = ComponentProps<'button'> & {
    variant?: keyof typeof variants
    size?: 'default' | 'sm'
    asChild?: boolean
}

export function Button({ className, variant = 'default', size, asChild, ...props }: ButtonProps) {
    const Component = asChild ? Slot : 'button'
    const classes = cn(
        'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:cursor-wait disabled:opacity-60 [&_svg]:size-4',
        variants[variant],
        size === 'sm' ? 'h-9 px-3.5 text-sm' : 'h-11 px-5 text-sm',
        className
    )
    return <Component data-slot='button' className={classes} {...props} />
}
