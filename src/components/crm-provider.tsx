 "use client";
import { createContext, useContext, useMemo, useState } from "react";
type Ctx = { tenant: string; setTenant: (v:string)=>void; toast: string; notify:(v:string)=>void; clear:()=>void };
const CRMContext = createContext<Ctx | null>(null);
export function CRMProvider({children}:{children:React.ReactNode}) {
 const [tenant,setTenant]=useState("Saarathi Motors"); const [toast,setToast]=useState("");
 const notify=(v:string)=>{setToast(v); window.setTimeout(()=>setToast(""),2600)};
 const value=useMemo(()=>({tenant,setTenant,toast,notify,clear:()=>setToast("")}),[tenant,toast]);
 return <CRMContext.Provider value={value}>{children}{toast && <div className="toast"><span className="toast-dot"/> {toast}</div>}</CRMContext.Provider>
}
export function useCRM(){const v=useContext(CRMContext); if(!v) throw new Error("CRMProvider missing"); return v;}
