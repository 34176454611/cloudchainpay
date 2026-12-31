import * as React from 'react';
import {cva,type VariantProps} from 'class-variance-authority';
import {cn} from '@/lib/utils';

const badgeVariants=cva('inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium transition-colors',{variants:{variant:{default:'border-transparent bg-orange-600/10 text-orange-700 dark:text-orange-300',secondary:'border-[var(--line)] bg-[var(--surface)] text-[var(--fg)]',success:'border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',warning:'border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-300'}},defaultVariants:{variant:'default'}});
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement>,VariantProps<typeof badgeVariants>{}
export function Badge({className,variant,...props}:BadgeProps){return <span className={cn(badgeVariants({variant}),className)} {...props}/>;}
