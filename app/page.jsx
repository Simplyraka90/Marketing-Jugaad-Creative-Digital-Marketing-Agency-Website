"use client";
import {useEffect,useRef,useState} from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import About from "../components/About";
import Services from "../components/Services";
import Work from "../components/Work";
import Dashboard from "../components/Dashboard";
import Process from "../components/Process";
import Industries from "../components/Industries";
import Insights from "../components/Insights";
import FAQ from "../components/FAQ";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Modal from "../components/Modal";
const names=["Content Creation", "Social Media Management", "Meta Ads", "Google Ads", "E-commerce Marketing", "Growth Consultation", "Branding Strategies"],descs=["Stories worth stopping for.", "Build a community, not just a following.", "Creative campaigns built around your goals.", "Be found when it matters most.", "Turn product discovery into action.", "Find your next opportunity for growth.", "Make your brand unmistakable."];
export default function Page(){const dialogRef=useRef(null);const [modal,setModal]=useState({title:"",description:""});function show(title,description){setModal({title,description});dialogRef.current?.showModal()}function detail(i){show(names[i],descs[i]+" We can discuss a tailored approach based on your audience, objectives and budget.")}useEffect(()=>{if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches)return;const nodes=document.querySelectorAll(".reveal");const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove("pending");obs.unobserve(e.target)}}),{threshold:.08});nodes.forEach(e=>{e.classList.add("pending");obs.observe(e)});return()=>{obs.disconnect();nodes.forEach(e=>e.classList.remove("pending"))}},[]);return <><Header/><main><Hero/><Marquee/><About/><Services detail={detail}/><Work/><Dashboard/><Process/><Industries/><Insights/><FAQ/><Contact/></main><Footer show={show}/><Modal modal={modal} dialogRef={dialogRef}/></>}
