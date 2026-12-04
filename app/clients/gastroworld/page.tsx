import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {title:"Gastroworld Clinic Case Study",description:"A real Appointify360 implementation for Gastroworld Clinic."};

export default function GastroworldPage(){return <>
  <PageHero eyebrow="Client implementation" title="Gastroworld Clinic" copy="A customised gastroenterology clinic website and management platform for Dr. Manoj Kolhe in Akurdi, PCMC, Pune."/>
  <section className="section"><div className="container grid-2" style={{alignItems:"center"}}>
    <div><span className="pill">Gastroenterology & hepatology</span><h2 className="section-title" style={{fontSize:44,marginTop:18}}>Customised for specialised care workflows.</h2><p className="section-copy">The implementation includes clinic services, doctor and team information, online booking and the shared operational admin system.</p></div>
    <div className="client-image card" style={{minHeight:390}}><Image src="/clients/gastroworld-banner.webp" alt="Gastroworld Clinic" fill style={{objectFit:"cover"}}/></div>
  </div></section>
  <section className="section section-soft"><div className="container grid-3">{["Customised clinic website","Gastroenterology service pages","Doctor and team information","Online appointment booking","Appointment calendar","Multi-doctor availability","Patient management","Digital prescriptions","Medicine and revenue management","Communication and reminders"].map(x=><article className="card" style={{padding:24}} key={x}><span className="highlight-icon">✓</span><h3>{x}</h3></article>)}</div></section>
  <section className="section"><div className="container" style={{textAlign:"center"}}><a className="btn btn-primary" href="https://gastroworldclinic.com" target="_blank" rel="noopener noreferrer">Explore Gastroworld Website →</a></div></section>
</>}
