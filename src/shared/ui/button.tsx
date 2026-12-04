import type { ComponentProps } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/shared/lib/cn'

const buttonVariants = cva(
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:cursor-wait disabled:opacity-60 [&_svg]:size-[1.05em]',
    {
        variants: {
            variant: {
                default: 'bg-primary text-primary-foreground hover:bg-primary-hover',
                outline: 'border border-border bg-card text-foreground hover:bg-muted',
                ghost: 'text-muted-foreground hover:bg-muted hover:text-foreground',
                glass: 'border border-white/35 bg-black/40 text-white hover:bg-black/70'
            },
            size: { default: 'h-11 px-5 text-sm', sm: 'h-9 px-3.5 text-sm', icon: 'size-9' }
        },
        defaultVariants: { variant: 'default', size: 'default' }
    }
)

export function Button({
    className,
    variant,
    size,
    asChild,
    ...props
}: ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
    const Component = asChild ? Slot : 'button'
    return <Component data-slot='button' className={cn(buttonVariants({ variant, size }), className)} {...props} />
}
