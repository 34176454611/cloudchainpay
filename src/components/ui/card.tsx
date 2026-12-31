import * as React from 'react';
import {cn} from '@/lib/utils';

export function Card({className,...props}:React.HTMLAttributes<HTMLDivElement>){return <div className={cn('rounded-2xl border border-[var(--line)] bg-white text-slate-900 shadow-sm dark:bg-[#101a2b] dark:text-slate-50',className)} {...props}/>;}
export function CardHeader({className,...props}:React.HTMLAttributes<HTMLDivElement>){return <div className={cn('flex flex-col gap-2 p-6',className)} {...props}/>;}
export function CardTitle({className,...props}:React.HTMLAttributes<HTMLHeadingElement>){return <h3 className={cn('font-semibold tracking-tight',className)} {...props}/>;}
export function CardDescription({className,...props}:React.HTMLAttributes<HTMLParagraphElement>){return <p className={cn('text-sm leading-7 text-slate-600 dark:text-slate-200',className)} {...props}/>;}
export function CardContent({className,...props}:React.HTMLAttributes<HTMLDivElement>){return <div className={cn('px-6 pb-6',className)} {...props}/>;}
export function CardFooter({className,...props}:React.HTMLAttributes<HTMLDivElement>){return <div className={cn('flex items-center px-6 pb-6',className)} {...props}/>;}
