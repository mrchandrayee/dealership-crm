"use client";
import {useState} from "react";
import {ArrowRight,ArrowUpRight,CheckCircle2,Play,X} from "lucide-react";

type Props={onNavigate:(page:string)=>void};
const roles=["Owner / Managing Director","General Manager","Sales Manager","Sales Executive","Accounts / Cashier","Finance Partner","Insurance Partner","RTO Coordinator","After-sales Manager"];
const journeys=[
 {number:"01",title:"Capture an enquiry",description:"Create a customer and review the lead queue.",page:"Leads"},
 {number:"02",title:"Progress a customer deal",description:"Explore test drive, quotation and booking.",page:"Deal workspace"},
 {number:"03",title:"Explore vehicle operations",description:"Review stock, delivery and RTO workflows.",page:"Inventory"},
 {number:"04",title:"Review integrations",description:"Inspect providers, API flows and setup needs.",page:"Integrations"},
 {number:"05",title:"Explore the SaaS business",description:"Review dealership tenants and subscription plans.",page:"SaaS Console"},
 {number:"06",title:"Review performance",description:"Explore team and dealership reporting.",page:"Reports"}
];
export default function GuidedTestLauncher({onNavigate}:Props){
 const [open,setOpen]=useState(false);
 const [role,setRole]=useState(roles[3]);
 const go=(page:string)=>{setOpen(false);onNavigate(page);};
 return <>
  <button className="btn-primary" onClick={()=>setOpen(true)}><Play size={14}/> Launch guided test <ArrowUpRight size={14}/></button>
  {open&&<div className="modal-backdrop" onClick={()=>setOpen(false)}>
   <section className="modal guided-test-modal" role="dialog" aria-modal="true" aria-labelledby="guided-test-title" onClick={event=>event.stopPropagation()}>
    <div className="modal-head"><div><span className="eyebrow">DEALEROS · HANDS-ON PRODUCT TEST</span><h2 id="guided-test-title">Choose how you want to test DealerOS</h2><p>Pick a role and open a workspace. Try the available actions using sample dealership records.</p></div><button className="icon-btn" aria-label="Close" onClick={()=>setOpen(false)}><X size={18}/></button></div>
    <label>Testing role<select value={role} onChange={event=>setRole(event.target.value)}>{roles.map(item=><option key={item} value={item}>{item}</option>)}</select></label>
    <div className="guided-test-role"><CheckCircle2 size={15}/> Previewing as <b>{role}</b>. Role selection is for guided evaluation; it does not enforce production permissions.</div>
    <div className="guided-test-grid">{journeys.map(item=><button key={item.number} onClick={()=>go(item.page)}><span>{item.number}</span><b>{item.title}</b><small>{item.description}</small><i>Open workspace <ArrowUpRight size={12}/></i></button>)}</div>
    <div className="modal-actions"><button className="btn-secondary" onClick={()=>setOpen(false)}>Close</button><button className="btn-primary" onClick={()=>go("Deal workspace")}>Start with customer journey <ArrowRight size={14}/></button></div>
   </section>
  </div>}
 </>;
}
