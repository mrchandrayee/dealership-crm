"use client";

import { ReactNode, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Bell, Check, ChevronDown, Command, MoreHorizontal, Search, X } from "lucide-react";

export function GlassPanel({children,className=""}:{children:ReactNode;className?:string}){
 return <section className={`glass-panel ${className}`}>{children}</section>;
}
export function NeonButton({children,onClick,variant="primary",disabled=false,className=""}:{children:ReactNode;onClick?:()=>void;variant?:"primary"|"secondary"|"ghost";disabled?:boolean;className?:string}){
 return <button type="button" disabled={disabled} onClick={onClick} className={`neon-button ${variant} ${className}`}>{children}</button>;
}
export function GlassSearch({value,onChange,placeholder="Search customers, vehicles, IDs…"}:{value:string;onChange:(value:string)=>void;placeholder?:string}){
 const [focused,setFocused]=useState(false);
 return <label className={`glass-search ${focused?"focused":""}`}><Search size={16}/><input value={value} onChange={e=>onChange(e.target.value)} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} placeholder={placeholder}/>{value?<button type="button" onClick={()=>onChange("")}><X size={14}/></button>:<kbd>⌘ K</kbd>}</label>;
}
export function ConnectedTabs<T extends string>({items,value,onChange}:{items:{value:T;label:string;count?:number}[];value:T;onChange:(value:T)=>void}){
 return <div className="connected-tabs" role="tablist">{items.map(item=><button role="tab" aria-selected={value===item.value} className={value===item.value?"active":""} key={item.value} onClick={()=>onChange(item.value)}>{item.label}{item.count!==undefined&&<span>{item.count}</span>}</button>)}</div>;
}
export function StatCard({label,value,change,icon,footnote,trend="up"}:{label:string;value:string;change:string;icon:ReactNode;footnote:string;trend?:"up"|"down"}){
 return <article className="premium-stat-card"><div className="stat-card-top"><span>{label}</span><span className="stat-card-icon">{icon}</span></div><strong>{value}</strong><div className="stat-card-bottom"><span className={trend==="up"?"stat-up":"stat-down"}>{trend==="up"?<ArrowUpRight size={13}/>:<ArrowDown size={13}/>} {change}</span><small>{footnote}</small></div><i className="stat-card-shine"/></article>;
}
export function NeonProgress({value,label,caption}:{value:number;label:string;caption?:string}){
 const bounded=Math.max(0,Math.min(value,100));
 return <div className="neon-progress"><div className="neon-progress-head"><span>{label}</span><b>{bounded}%</b></div><div className="neon-progress-track"><span style={{width:bounded+"%"}}/></div>{caption&&<small>{caption}</small>}</div>;
}
export function ProgressRing({value,label}:{value:number;label:string}){
 const bounded=Math.max(0,Math.min(value,100));
 return <div className="progress-ring-premium" style={{"--ring-value":bounded} as React.CSSProperties}><div><b>{bounded}%</b><small>{label}</small></div></div>;
}
export type Notice={id:string;title:string;description:string;time:string;kind?:"success"|"info"|"warning"};
export function NotificationStack({items,onDismiss}:{items:Notice[];onDismiss:(id:string)=>void}){
 return <div className="notification-stack-premium" aria-live="polite">{items.map(item=><article className={`notice-card ${item.kind||"info"}`} key={item.id}><span className="notice-mark">{item.kind==="success"?<Check size={15}/>:item.kind==="warning"?"!":<Bell size={15}/>}</span><div><b>{item.title}</b><p>{item.description}</p><small>{item.time}</small></div><button onClick={()=>onDismiss(item.id)} aria-label="Dismiss notification"><X size={14}/></button></article>)}</div>;
}
export function FloatingActionDock({onAdd,onSearch,onNotify}:{onAdd:()=>void;onSearch:()=>void;onNotify:()=>void}){
 return <div className="floating-action-dock"><button onClick={onAdd} aria-label="Add enquiry" title="Add enquiry">＋</button><button onClick={onSearch} aria-label="Search" title="Search"><Search size={17}/></button><button onClick={onNotify} aria-label="Notifications" title="Notifications"><Bell size={17}/></button></div>;
}
export function PremiumTable<T extends Record<string,any>>({columns,rows,renderCell}:{columns:{key:string;label:string}[];rows:T[];renderCell?:(row:T,key:string)=>ReactNode}){
 return <div className="premium-table-wrap"><table className="premium-table"><thead><tr>{columns.map(c=><th key={c.key}>{c.label}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={String(row.id??i)}>{columns.map(c=><td key={c.key}>{renderCell?renderCell(row,c.key):row[c.key]}</td>)}</tr>)}</tbody></table>{rows.length===0&&<div className="premium-empty">No matching records found.</div>}</div>;
}
export function PremiumMenu({children}:{children:ReactNode}){
 return <div className="premium-menu-wrap">{children}</div>;
}
