import type { ComponentProps } from 'react'
import { cn } from '@/shared/lib/cn'

export function Input({ className, ...props }: ComponentProps<'input'>) {
    return <input data-slot='input' className={cn('form-control', className)} {...props} />
}
