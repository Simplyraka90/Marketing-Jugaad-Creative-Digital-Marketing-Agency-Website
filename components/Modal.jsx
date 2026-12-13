"use client";
import {useState} from "react";
export default function Modal({modal,dialogRef}){

return (<dialog id={"modal"} ref={dialogRef}><button aria-label={"Close"} onClick={()=>dialogRef.current?.close()}>{"×"}</button><h3 id={"mt"}>{modal.title}</h3><p id={"md"}>{modal.description}</p><a className={"pill"} href={"#contact"} onClick={()=>dialogRef.current?.close()}>{"Discuss your project ↗"}</a></dialog>);
}
