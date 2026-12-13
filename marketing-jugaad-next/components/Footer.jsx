"use client";
import {useState} from "react";
export default function Footer({show}){

return (<footer><div className={"eyebrow"}>{"Digital growth. Ads. Content."}</div><h2>{"Marketing Jugaad ↗"}</h2><a href={"#home"}>{"Back to top ↑"}</a>{" · "}<a href={"https://www.instagram.com/marketing.jugad/"}>{"Instagram"}</a>{" · "}<button onClick={()=>show('Privacy','This demo does not store form submissions. Email inquiries are handled through your email application.')} style={{"background": "none", "border": "0", "color": "inherit"}}>{"Privacy"}</button></footer>);
}
