"use client";
import {useState} from "react";
export default function Header(){
const [menu,setMenu]=useState(false);
return (<header><nav><a className={"brand"} href={"#home"}><img alt={"Marketing Jugaad logo"} src={"/logo.webp"} />{"MARKETING"}<br />{"JUGAAD"}</a><div className={"links"+(menu?" open":"")} id={"links"}><a href={"#home"} onClick={()=>setMenu(false)}>{"Home"}</a><a href={"#about"} onClick={()=>setMenu(false)}>{"About"}</a><a href={"#services"} onClick={()=>setMenu(false)}>{"Services"}</a><a href={"#work"} onClick={()=>setMenu(false)}>{"Our work"}</a><a href={"#insights"} onClick={()=>setMenu(false)}>{"Insights"}</a><a href={"#contact"} onClick={()=>setMenu(false)}>{"Contact"}</a></div><a className={"pill navcta"} href={"#contact"}>{"Let's grow ↗"}</a><button aria-label={"Toggle navigation"} className={"menu"} onClick={()=>setMenu(v=>!v)} aria-expanded={menu}>{"☰"}</button></nav></header>);
}
