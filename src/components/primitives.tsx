"use client";

import React,{createContext,useContext,useState} from "react";

type BaseProps=React.HTMLAttributes<HTMLElement>&{className?:string};
const join=(...v:(string|undefined|false)[])=>v.filter(Boolean).join(" ");
type ButtonProps=React.ButtonHTMLAttributes<HTMLButtonElement>&{variant?:"default"|"outline"|"secondary"|"ghost"|"destructive"|"link";size?:"default"|"sm"|"lg"|"icon";asChild?:boolean};
export function Button({variant="default",size="default",asChild=false,className="",children,...props}:ButtonProps){
 const styles={default:"bg-blue-600 text-white hover:bg-blue-700 shadow-sm",outline:"border border-[var(--line)] bg-[var(--surface)] hover:bg-[var(--accent-surface)]",secondary:"bg-[var(--secondary)] text-[var(--fg)] hover:opacity-85",ghost:"hover:bg-[var(--accent-surface)]",destructive:"bg-red-600 text-white hover:bg-red-700",link:"text-blue-600 underline-offset-4 hover:underline"};
 const sizes={default:"h-10 px-4 py-2",sm:"h-8 rounded-lg px-3 text-xs",lg:"h-12 rounded-xl px-6",icon:"size-10"};
 const cls=join("inline-flex shrink-0 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50",styles[variant],sizes[size],className);
 if(asChild&&React.isValidElement(children)){const child=children as React.ReactElement<any>;return React.cloneElement(child,{...props,...child.props,className:join(cls,child.props.className)});}
 return <button className={cls} {...props}>{children}</button>;
}
export function Badge({variant="default",className="",children,...props}:React.HTMLAttributes<HTMLSpanElement>&{variant?:"default"|"secondary"|"outline"|"destructive"}){const styles={default:"bg-blue-600 text-white",secondary:"bg-[var(--secondary)] text-[var(--fg)]",outline:"border border-[var(--line)]",destructive:"bg-red-600 text-white"};return <span className={join("inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-semibold",styles[variant],className)} {...props}>{children}</span>}
export function Card({className="",...props}:React.HTMLAttributes<HTMLDivElement>){return <div className={join("rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-[var(--fg)]",className)} {...props}/>}
export function CardHeader({className="",...props}:React.HTMLAttributes<HTMLDivElement>){return <div className={join("flex flex-col gap-1.5 p-6",className)} {...props}/>}
export function CardContent({className="",...props}:React.HTMLAttributes<HTMLDivElement>){return <div className={join("p-6 pt-0",className)} {...props}/>}
export function CardTitle({className="",...props}:React.HTMLAttributes<HTMLHeadingElement>){return <h3 className={join("text-lg font-semibold leading-none tracking-tight",className)} {...props}/>}
export function CardDescription({className="",...props}:React.HTMLAttributes<HTMLParagraphElement>){return <p className={join("text-sm text-[var(--muted)]",className)} {...props}/>}
export function Alert({className="",...props}:React.HTMLAttributes<HTMLDivElement>){return <div role="note" className={join("relative rounded-xl border border-[var(--line)] bg-[var(--accent-surface)] p-4",className)} {...props}/>}
export function AlertTitle({className="",...props}:React.HTMLAttributes<HTMLHeadingElement>){return <h4 className={join("mb-1 font-semibold leading-none",className)} {...props}/>}
export function AlertDescription({className="",...props}:React.HTMLAttributes<HTMLDivElement>){return <div className={join("text-sm leading-6 text-[var(--muted)]",className)} {...props}/>}
export function Input({className="",...props}:React.InputHTMLAttributes<HTMLInputElement>){return <input className={join("flex h-11 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-sm outline-none placeholder:text-[var(--muted)] focus-visible:ring-2 focus-visible:ring-blue-500",className)} {...props}/>}
export function Label({className="",...props}:React.LabelHTMLAttributes<HTMLLabelElement>){return <label className={join("text-sm font-medium",className)} {...props}/>}
export function Accordion({className="",children,type,collapsible,...props}:React.HTMLAttributes<HTMLDivElement>&{type?:"single"|"multiple";collapsible?:boolean}){return <div className={join("divide-y divide-[var(--line)]",className)} data-accordion-type={type} {...props}>{children}</div>}
export function AccordionItem({className="",children,value,...props}:React.DetailsHTMLAttributes<HTMLDetailsElement>&{value?:string}){return <details data-value={value} className={join("group py-1",className)} {...props}>{children}</details>}
export function AccordionTrigger({className="",children,...props}:React.HTMLAttributes<HTMLElement>){return <summary className={join("flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium marker:hidden [&::-webkit-details-marker]:hidden",className)} {...props}>{children}<span aria-hidden="true" className="text-[var(--muted)] transition-transform group-open:rotate-45">+</span></summary>}
export function AccordionContent({className="",...props}:React.HTMLAttributes<HTMLDivElement>){return <div className={join("pb-4 text-sm leading-7 text-[var(--muted)]",className)} {...props}/>}
type SelectCtx={value:string;setValue:(v:string)=>void;open:boolean;setOpen:(v:boolean)=>void};
const SelectContext=createContext<SelectCtx|null>(null);
export function Select({value="",onValueChange=()=>{},children}: {value?:string;onValueChange?:(v:string)=>void;children:React.ReactNode}){const [open,setOpen]=useState(false);return <SelectContext.Provider value={{value,setValue:onValueChange,open,setOpen}}><div className="relative">{children}</div></SelectContext.Provider>}
export function SelectTrigger({className="",children,...props}:React.ButtonHTMLAttributes<HTMLButtonElement>){const c=useContext(SelectContext);return <button type="button" aria-haspopup="listbox" aria-expanded={!!c?.open} onClick={()=>c?.setOpen(!c.open)} className={join("flex h-10 w-full items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-sm",className)} {...props}>{children}</button>}
export function SelectValue({placeholder}: {placeholder?:string}){const c=useContext(SelectContext);return <span>{c?.value||placeholder||"Select"}</span>}
export function SelectContent({className="",children}:React.HTMLAttributes<HTMLDivElement>){const c=useContext(SelectContext);if(!c?.open)return null;return <div role="listbox" className={join("absolute z-50 mt-2 max-h-64 w-full overflow-auto rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-xl",className)}>{children}</div>}
export function SelectItem({value,children,className=""}:{value:string;children:React.ReactNode;className?:string}){const c=useContext(SelectContext);return <button type="button" role="option" aria-selected={c?.value===value} onClick={()=>{c?.setValue(value);c?.setOpen(false)}} className={join("block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-[var(--accent-surface)]",className)}>{children}</button>}
