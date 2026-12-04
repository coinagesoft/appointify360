import Link from "next/link";
import Image from "next/image";
import DashboardPreview from "@/components/DashboardPreview";

const features = [
  ["01","Appointment Management","Online booking, rescheduling, cancellation, status tracking and calendar views.","appointments"],
  ["02","Patient Management","Centralised patient records, visit history, search and follow-up tracking.","patients"],
  ["03","Doctor & Staff","Doctor profiles, availability, assignments and role-based admin access.","staff"],
  ["04","Digital Prescriptions","Create prescriptions, generate PDFs and share clinic records.","prescriptions"],
  ["05","Medicines","Searchable medicine database, categories and Excel import.","medicines"],
  ["06","Payments & Revenue","Track payment status, daily collection and revenue reports.","payments"],
] as const;

function FeaturePreview({type}:{type:string}) {
  return (
    <div className={`feature-preview ${type==="medicines"||type==="patients"?"light-orange":""}`}>
      <div className="mock-window">
        <div className="mock-header"><i/><i/><i/></div>
        {type==="appointments"?(
          <div className="mock-calendar">{Array.from({length:28}).map((_,i)=><i key={i}/>)}</div>
        ):<div className="mock-lines"><i/><i/><i/><i/></div>}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Complete clinic management</span>
            <h1>Run Your Clinic <span>Smarter.</span> Manage Everything in One Place.</h1>
            <p className="hero-copy">From appointment scheduling and patient records to prescriptions, payments and follow-ups, simplify your entire clinic workflow with one powerful management platform.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/demo">Book a Free Demo <span>→</span></Link>
              <Link className="btn btn-secondary" href="/features">Explore Features</Link>
            </div>
            <div className="hero-proof"><span>Role-based access</span><span>Integrated workflows</span><span>Clinic customisation</span></div>
          </div>
          <DashboardPreview />
        </div>
      </section>

      <section className="highlights" aria-label="Core capabilities">
        <div className="container highlight-grid">
          {[["▦","Appointments"],["♙","Patient records"],["◆","Multiple doctors"],["✎","Prescriptions"],["₹","Payments"],["◷","Reminders"]].map(([icon,title])=>
            <div className="highlight-item" key={title}><span className="highlight-icon">{icon}</span>{title}</div>
          )}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">One connected platform</span>
            <h2 className="section-title">Everything your clinic needs, organised by workflow.</h2>
            <p className="section-copy">Move from booking to consultation, prescription, payment and follow-up without disconnected tools or repeated data entry.</p>
          </div>
          {features.map(([number,title,description,slug])=>(
            <div className="feature-row" key={slug}>
              <div className="feature-content">
                <span className="pill">Module {number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="feature-list">
                  {slug==="appointments"&&<><span>Online booking</span><span>Calendar management</span><span>Status updates</span><span>Rescheduling</span></>}
                  {slug==="patients"&&<><span>Patient directory</span><span>Visit history</span><span>Search & filters</span><span>Follow-up tracking</span></>}
                  {slug==="staff"&&<><span>Multiple doctors</span><span>Doctor schedules</span><span>Staff roles</span><span>Appointment locations</span></>}
                  {slug==="prescriptions"&&<><span>Digital records</span><span>PDF generation</span><span>Clinic letterhead</span><span>WhatsApp & email</span></>}
                  {slug==="medicines"&&<><span>Medicine database</span><span>Categories</span><span>Search & filtering</span><span>Excel import</span></>}
                  {slug==="payments"&&<><span>Payment tracking</span><span>Revenue dashboard</span><span>Daily collection</span><span>Pending payments</span></>}
                </div>
                <Link className="link-arrow" href={`/features/${slug}`}>Explore {title} →</Link>
              </div>
              <FeaturePreview type={slug}/>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="clients">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">Real clinic implementations</span><h2 className="section-title">Built for different specialties. Proven in live workflows.</h2></div>
          <article className="client-card card">
            <div className="client-image"><Image src="/clients/happy-morning-banner.jpg" alt="Happy Morning Piles Clinic" fill style={{objectFit:"cover"}} /></div>
            <div className="client-content">
              <Image src="/clients/happy-morning.png" alt="Happy Morning logo" width={120} height={72} style={{objectFit:"contain",objectPosition:"left"}} />
              <h3>Happy Morning Piles Clinic</h3>
              <p>Dr. Mahesh Shete · Piles, fissure and fistula treatment · Akurdi, PCMC, Pune</p>
              <div className="tag-row"><span className="pill">Appointments</span><span className="pill">Prescriptions</span><span className="pill">Payments</span></div>
              <div style={{display:"flex",gap:"10px",flexWrap:"wrap"}}>
                <Link className="btn btn-lavender" href="/clients/happy-morning">View Case Study</Link>
                <a className="btn btn-secondary" href="https://happy-morning-piles-clinic.vercel.app/" target="_blank" rel="noopener noreferrer">View Live Website →</a>
              </div>
            </div>
          </article>
          <article className="client-card reverse card">
            <div className="client-image"><Image src="/clients/gastroworld-banner.webp" alt="Gastroworld Clinic" fill style={{objectFit:"cover"}} /></div>
            <div className="client-content">
              <Image src="/clients/gastroworld.webp" alt="Gastroworld logo" width={180} height={72} style={{objectFit:"contain",objectPosition:"left"}} />
              <h3>Gastroworld Clinic</h3>
              <p>Dr. Manoj Kolhe · Gastroenterology, hepatology and therapeutic endoscopy · Akurdi, PCMC, Pune</p>
              <div className="tag-row"><span className="pill">Multi-doctor</span><span className="pill">Calendar</span><span className="pill">Revenue</span></div>
              <div style={{display:"flex",gap:"10px",flexWrap:"wrap"}}>
                <Link className="btn btn-lavender" href="/clients/gastroworld">View Case Study</Link>
                <a className="btn btn-secondary" href="https://gastroworldclinic.com" target="_blank" rel="noopener noreferrer">Explore Website →</a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* <section className="section">
        <div className="container cta-band">
          <h2>Ready to Transform the Way You Manage Your Clinic?</h2>
          <p>Discover a smarter way to manage appointments, patients, doctors and everyday clinic operations.</p>
          <div className="cta-actions"><Link className="btn btn-primary" href="/demo">Book a Free Demo</Link><Link className="btn btn-secondary" href="/contact">Contact Our Team</Link></div>
        </div>
      </section> */}
    </>
  );
}
