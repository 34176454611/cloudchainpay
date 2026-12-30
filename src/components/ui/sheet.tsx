import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ComponentProps } from 'react';
export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;
export function SheetContent({ className, children, ...props }: ComponentProps<typeof Dialog.Content>) { return <Dialog.Portal><Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"/><Dialog.Content className={cn('fixed inset-y-0 right-0 z-50 flex w-[min(88vw,380px)] flex-col border-l border-border bg-background p-6 shadow-2xl outline-none',className)} {...props}><div className="mb-8 flex items-center justify-between"><Dialog.Title className="font-semibold">Menu</Dialog.Title><Dialog.Close aria-label="Close menu" className="rounded-full p-2 hover:bg-muted"><X size={18}/></Dialog.Close></div>{children}</Dialog.Content></Dialog.Portal>; }
