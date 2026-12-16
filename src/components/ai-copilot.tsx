"use client";

import { useMemo, useState } from "react";
import { Activity, ArrowRight, Bot, Check, CheckCircle2, ChevronRight, CircleHelp, Clock3, Copy, MessageCircle, PhoneCall, Send, Sparkles, Target, WandSparkles, Zap } from "lucide-react";
import data from "@/data/copilot.json";
import { ConnectedTabs, GlassPanel, NeonButton } from "./premium-ui";

type Lead = typeof data.leadQueue[number];
const rupees = (n:number) => "₹" + new Intl.NumberFormat("en-IN").format(n);

export default function AICopilot(){
  const [selectedId,setSelectedId]=useState(data.leadQueue[0].id);
  const [templateId,setTemplateId]=useState(data.playbooks[1].id);
  const [draft,setDraft]=useState("");
  const [events,setEvents]=useState<string[]>(["10:42 · Ananya Sharma · Test-drive follow-up recommended","10:18 · Rahul Kumar · Finance comparison flagged"]);
  const [tab,setTab]=useState<"assist"|"playbooks"|"activity">("assist");
  const [toast,setToast]=useState("");
  const lead=useMemo(()=>data.leadQueue.find(x=>x.id===selectedId) as Lead,[selectedId]);
  const template=data.playbooks.find(x=>x.id===templateId)!;
  const fillTemplate=(id=templateId)=>{
    const chosen=data.playbooks.find(x=>x.id===id)!;
    setTemplateId(id);
    setDraft(chosen.template.replaceAll("{{name}}",lead.name.split(" ")[0]).replaceAll("{{vehicle}}",lead.vehicle));
  };
  const log=(label:string)=>{
    setEvents(e=>[new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})+" · "+lead.name+" · "+label,...e]);
    setToast(label+" — recorded in this preview");
    window.setTimeout(()=>setToast(""),2600);
  };
  const copyDraft=async()=>{try{await navigator.clipboard.writeText(draft);setToast("Draft copied to clipboard");}catch{setToast("Clipboard unavailable in this browser");}};
  return <div className="copilot-page">
    <section className="copilot-hero glass-panel">
      <div className="copilot-hero-copy"><div className="copilot-kicker"><span className="neon-pulse"/> INTELLIGENCE WORKSPACE <span className="demo-chip">WORKSPACE PREVIEW</span></div><h2>Every enquiry has a <em>next best move.</em></h2><p>Prioritise customer intent, prepare thoughtful follow-ups and keep your sales team moving.</p><div className="copilot-hero-meta"><span><Bot size={14}/> Context-aware suggestions</span><span><Activity size={14}/> Sample CRM data</span></div></div>
      <div className="copilot-orb"><div className="orb-ring ring-a"/><div className="orb-ring ring-b"/><div className="orb-core"><Sparkles size={34}/></div><span className="orb-caption">DEALEROS AI</span></div>
    </section>
    <div className="copilot-insights">{data.insights.map((x,i)=><article className="glass-panel insight-card" key={x.label}><span className="insight-index">0{i+1}</span><small>{x.label}</small><b>{x.value}</b><p>{x.detail}</p></article>)}</div>
    <div className="copilot-tabs"><ConnectedTabs items={[{value:"assist",label:"AI assistant"},{value:"playbooks",label:"Playbooks"},{value:"activity",label:"Activity log"}]} value={tab} onChange={setTab}/></div>
    {tab==="assist"&&<div className="copilot-workspace">
      <section className="glass-panel lead-queue"><div className="copilot-section-head"><div><span className="section-kicker">PRIORITY QUEUE</span><h3>Opportunities to move</h3></div><span className="queue-count">{data.leadQueue.length} leads</span></div>
        {data.leadQueue.map((item,i)=><button key={item.id} className={selectedId===item.id?"queue-lead selected":"queue-lead"} onClick={()=>{setSelectedId(item.id);setDraft("");}}><span className="queue-rank">{String(i+1).padStart(2,"0")}</span><span className="queue-avatar">{item.name.split(" ").map(x=>x[0]).join("")}</span><span className="queue-person"><b>{item.name}</b><small>{item.vehicle} · {item.stage}</small><small className="queue-next">{item.nextBestAction}</small></span><span className={"priority-chip "+item.priority.toLowerCase()}>{item.priority}</span></button>)}
      </section>
      <section className="glass-panel copilot-detail">
        <div className="copilot-section-head"><div><span className="section-kicker">CUSTOMER CONTEXT</span><h3>{lead.name}</h3></div><span className="confidence"><Sparkles size={13}/> {lead.confidence}% relevance</span></div>
        <div className="lead-context-grid"><div><small>INTERESTED IN</small><b>{lead.vehicle}</b></div><div><small>PIPELINE VALUE</small><b>{rupees(lead.value)}</b></div><div><small>CURRENT STAGE</small><b>{lead.stage}</b></div><div><small>LEAD OWNER</small><b>{lead.owner}</b></div></div>
        <div className="intent-card"><div className="intent-icon"><Target size={16}/></div><div><small>CUSTOMER SIGNAL</small><p>{lead.intent}</p></div></div>
        <div className="next-action"><div className="next-action-icon"><Zap size={16}/></div><div><small>RECOMMENDED NEXT BEST ACTION</small><b>{lead.nextBestAction}</b><span><Clock3 size={12}/> {lead.due} · Preferred channel: {lead.channel}</span></div></div>
        <div className="composer-head"><div><span className="section-kicker">RESPONSE STUDIO</span><h3>Prepare a customer message</h3></div><NeonButton variant="secondary" onClick={()=>fillTemplate()}><WandSparkles size={14}/> Generate draft</NeonButton></div>
        <div className="template-row">{data.playbooks.map(p=><button className={templateId===p.id?"template-pill active":"template-pill"} onClick={()=>fillTemplate(p.id)} key={p.id}>{p.title}</button>)}</div>
        <textarea className="copilot-draft" value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Choose a playbook or write a customer-ready response…"/>
        <div className="composer-actions"><NeonButton variant="secondary" onClick={copyDraft} disabled={!draft.trim()}><Copy size={14}/> Copy draft</NeonButton><NeonButton variant="secondary" onClick={()=>log("Call reminder queued (simulated)")}><PhoneCall size={14}/> Queue call</NeonButton><NeonButton onClick={()=>log("WhatsApp message queued (simulated)")} disabled={!draft.trim()}><MessageCircle size={14}/> Queue WhatsApp <ArrowRight size={14}/></NeonButton></div>
        <p className="demo-footnote"><CircleHelp size={12}/> No message is sent and no call is placed. Actions are logged locally in this preview; no message is sent and no call is placed.</p>
      </section>
    </div>}
    {tab==="playbooks"&&<div className="playbook-grid">{data.playbooks.map(p=><article className="glass-panel playbook-card" key={p.id}><div className="playbook-icon"><WandSparkles size={17}/></div><h3>{p.title}</h3><p>{p.description}</p><button onClick={()=>{setTab("assist");fillTemplate(p.id);}}>Use this playbook <ArrowRight size={14}/></button></article>)}</div>}
    {tab==="activity"&&<section className="glass-panel activity-log"><div className="copilot-section-head"><div><span className="section-kicker">LOCAL SESSION</span><h3>Copilot activity</h3></div><span className="queue-count">{events.length} events</span></div>{events.map((e,i)=><div className="copilot-event" key={i}><span className="event-dot"/><p>{e}</p><small>SIMULATED</small></div>)}</section>}
    {toast&&<div className="copilot-toast"><CheckCircle2 size={15}/>{toast}</div>}
    <p className="copilot-disclaimer"><CheckCircle2 size={13}/> {data.assistant.disclaimer}</p>
  </div>;
}