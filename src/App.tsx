import React, { useState } from 'react';
import './portfolio.scss';
import Journey from './Journey';

const github = 'https://github.com/natinaelaberashi';
const projects = [
  {title:'Transaction Processing & Operations Analytics',category:'Transaction operations',desc:'SQL analysis of synthetic transaction records, including approval and decline patterns, channel comparisons, payment exceptions and operational KPIs.',link:github+'/it-support-ticket-system',tag:'SQL case study'},
  {title:'CloudDesk IT Service Desk Analytics',category:'Analytics application',desc:'Interactive dashboard exploring 600 synthetic tickets, priority, backlog, resolution times, SLA compliance and team workload.',link:'https://natinaelaberashi.github.io/cloud-desk-it-support/',tag:'Live dashboard'},
  {title:'Enterprise IT Security & Analytics Lab',category:'Identity & analytics',desc:'Interactive synthetic access-review and service desk analytics lab: 12 demo identities, MFA coverage, privileged-access findings, 36 sample tickets, Python and SQL analysis.',link:'https://natinaelaberashi.github.io/portfolio-website/projects/enterprise-it-security-analytics-lab/',tag:'Live interactive lab'},
  {title:'Data Analytics & Operations Lab',category:'Data analytics',desc:'Independent SQL exercises, sample data and operations reporting materials.',link:github+'/portfolio-website/tree/main/data-analytics-operations-lab',tag:'Learning project'},
  {title:'Power BI Operations Dashboard',category:'Reporting & dashboards',desc:'Power BI dashboard development materials, SQL, sample data and a build guide.',link:github+'/portfolio-website/tree/main/power-bi-operations-dashboard',tag:'Learning project'},
  {title:'Payment Product Operations Lab',category:'Payment operations',desc:'Payment operations exercises with sample data, SQL scripts and supporting documentation.',link:github+'/portfolio-website/tree/main/payment-product-operations-lab',tag:'Learning project'},
  {title:'Customer Support Analytics',category:'Transferable analytics',desc:'Independent operational case analytics with sample data and reporting exercises.',link:github+'/portfolio-website/tree/main/customer-support-analytics',tag:'Learning project'}
];
const jobs = [
  {date:'Aug 2024 — Present',role:'Customer Representative – Payment Data & Operations',company:'Euronet Polska · Ria Money Transfer project',detail:'Maintained 93%+ case quality across 400+ weekly requests by validating records, prioritising issues and tracking discrepancies. Investigated failed and delayed transfers using SQL checks, Postman and application logs, and reported recurring exceptions in Excel and Power BI.'},
  {date:'Jul 2023 — Jun 2024',role:'Technical Support Representative',company:'Concentrix CVG International · Poland',detail:'Kept approximately 45 CRM records current daily while handling 80+ inquiries by documenting findings and tracking open requests. Received Golden Performer recognition.'}
];
const areas = [
  {num:'01',title:'Customer data management',desc:'CRM data accuracy, record validation and customer operations.'},
  {num:'02',title:'Business performance reporting',desc:'KPI monitoring, operational trends and management reporting.'},
  {num:'03',title:'Business intelligence',desc:'Developing SQL and Power BI skills for reporting and visualization.'},
  {num:'04',title:'Data analytics & insights',desc:'Excel analysis, data quality and continued Python learning.'}
];
function App(){
 const [menu,setMenu]=useState(false);
 const [filter,setFilter]=useState('All');
 const categories=['All','Transaction operations','Analytics application','Data analytics','Reporting & dashboards','Payment operations','Transferable analytics','Identity & analytics'];
 const shown=filter==='All'?projects:projects.filter(p=>p.category===filter);
 return <div className="site">
  <a className="skip" href="#main">Skip to main content</a>
  <header className="topbar"><div className="wrap nav">
    <a className="brand" href="#home" aria-label="Natinael Abera Shibeshi, home"><span className="brand-mark">NA.</span><span>Natinael <b>Shibeshi</b></span></a>
    <button className="menu-toggle" type="button" aria-expanded={menu} aria-controls="site-links" onClick={()=>setMenu(!menu)}>{menu?'Close':'Menu'} <span aria-hidden="true">{menu?'×':'☰'}</span></button>
    <nav id="site-links" aria-label="Main navigation" className={menu?'links open':'links'}>
     {['About','Expertise','Experience','Projects','Education','Journey','Contact'].map(s=><a key={s} href={'#'+s.toLowerCase()} onClick={()=>setMenu(false)}>{s}</a>)}
    </nav>
   </div></header>
  <main id="main">
   <section className="hero" id="home"><div className="wrap hero-grid">
    <div><p className="eyebrow"><span className="pulse" aria-hidden="true"></span> OPEN TO PROFESSIONAL ROLES · GRADUATE PROGRAMMES · INTERNSHIPS</p>
     <h1>Data Operations<br/><em>&amp; Reporting</em></h1>
     <p className="hero-industries">Payments · Financial Operations · Application Support</p>
     <div className="hero-introduction">
      <p className="hero-lead">I investigate payment exceptions, validate transaction data and build operational reports with SQL, Excel and Power BI. At Euronet Polska, I supported cross-border remittances on the Ria Money Transfer project.</p>
      <p className="hero-lead">Based in Warsaw and pursuing an MSc in Computer Science with a Data Science specialization at WSB University.</p>
     </div>
     <div className="actions"><a className="primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a><a className="secondary" href="#contact">Get in touch <span aria-hidden="true">→</span></a></div>
     <div className="hero-meta"><span>SQL · Excel · Power BI</span><span>Data quality · KPI reporting</span><span>Cross-border payments</span></div>
    </div>
    <aside className="hero-panel" aria-label="Professional snapshot">
     <div className="panel-head"><span>PROFILE / AT A GLANCE</span><span className="panel-dot" aria-hidden="true">✦</span></div>
     <div className="metric"><strong>Operations</strong><span>Customer support, payment processes and case ownership</span></div>
     <div className="metric"><strong>Excel</strong><span>Operational reporting and data validation</span></div>
     <div className="metric"><strong>SQL</strong><span>Developing analytical skills</span></div><div className="panel-rule"></div>
     <p className="panel-label">CAREER FOCUS</p><p className="panel-focus">Data <span>↗</span> Operations <span>↗</span> Technology</p>
     <p className="panel-foot">MSc Computer Science – Data Science · WSB University</p>
    </aside>
   </div><div className="hero-index wrap"><span>01 / INTRODUCTION</span><span>SCROLL TO EXPLORE ↓</span></div></section>
   <section className="section about" id="about"><div className="wrap split"><div><p className="kicker">01 — ABOUT</p><h2>Connecting customer operations with <em>data &amp; technology.</em></h2></div><div className="body-copy"><p>My experience at Euronet and Concentrix spans payment-related customer operations, transaction investigations, case management, data accuracy and cross-functional collaboration.</p><p>I am exploring opportunities in <strong>data analytics, reporting, master data, customer and business operations, banking, payments and logistics-related services</strong>. With an MSc in Management and a bachelor's degree in Civil Engineering, I am currently pursuing an MSc in Computer Science – Data Science at WSB University, developing my skills in Excel, SQL, Python and business intelligence.</p><p className="note">Professional experience and developing academic specializations are presented separately throughout this portfolio.</p></div></div></section>
   <section className="section expertise" id="expertise"><div className="wrap"><div className="section-head"><div><p className="kicker">02 — EXPERTISE</p><h2>Where operations <em>meet analytics.</em></h2></div><p>Professional experience in financial services and business operations, complemented by a developing analytical toolkit.</p></div><div className="expertise-grid">{areas.map(a=><article className="area" key={a.num}><span className="area-num">{a.num} / FOCUS AREA</span><h3>{a.title}</h3><p>{a.desc}</p><span className="area-arrow" aria-hidden="true">↗</span></article>)}</div><div className="skill-strip"><span>Microsoft Excel</span><span>REST APIs · Postman</span><span>Data validation</span><span>KPI reporting</span><span>SQL</span><span>Power BI</span><span>Python (learning)</span></div></div></section>
   <section className="section experience" id="experience"><div className="wrap"><div className="section-head"><div><p className="kicker">03 — EXPERIENCE</p><h2>Building on financial operations <em>through data science.</em></h2></div></div><div className="timeline">{jobs.map(j=><article className="job" key={j.role}><span className="job-date">{j.date}</span><div><h3>{j.role}</h3><p className="company">{j.company}</p><p>{j.detail}</p></div><span className="job-symbol" aria-hidden="true">↗</span></article>)}</div></div></section>
   <section className="section projects" id="projects"><div className="wrap"><div className="section-head"><div><p className="kicker">04 — SELECTED WORK</p><h2>Projects & <em>explorations.</em></h2></div><p>Explore runnable demos, SQL queries and findings from projects using synthetic data.</p></div>
   <div className="filters" role="group" aria-label="Filter projects">{categories.map(c=><button type="button" aria-pressed={filter===c} className={filter===c?'filter active':'filter'} key={c} onClick={()=>setFilter(c)}>{c}</button>)}</div>
   <div className="project-grid">{shown.map((p,i)=><article className="project-card" key={p.title}><div className="project-top"><span>{p.category.toUpperCase()}</span><span>0{i+1}</span></div><div className="project-visual" aria-hidden="true"><span className="visual-bars"><i/><i/><i/><i/><i/><i/><i/></span><span className="visual-cross">✳</span></div><div className="project-info"><span className="project-tag">{p.tag}</span><h3>{p.title}</h3><p>{p.desc}</p><a href={p.link} target="_blank" rel="noopener noreferrer" aria-label={'Open '+p.title}>{p.tag.startsWith('Live')?'Open demo':'View project'} <span aria-hidden="true">↗</span></a></div></article>)}</div>
   <p className="project-disclaimer">Portfolio demonstrations are separate from employment experience. The projects presented here use synthetic or demonstration data and do not contain confidential employer or customer information.</p>
   <a className="text-link" href={github} target="_blank" rel="noopener noreferrer">Explore all GitHub repositories <span aria-hidden="true">↗</span></a>
   </div></section>
   <section className="section education" id="education"><div className="wrap"><p className="kicker">05 — EDUCATION</p><div className="section-head"><h2>Always <em>learning.</em></h2></div><div className="edu-grid"><article><span className="edu-label">2026 — PRESENT</span><h3>MSc Computer Science – Data Science</h3><p>WSB University · Poland</p><span>In progress</span><p className="edu-desc">Developing capabilities in programming, data analytics, statistics and applied data science.</p></article><article><span className="edu-label">2021 — 2023</span><h3>MSc Management &amp; Organization</h3><p>Silesian University of Technology · Poland</p><span>Completed · GPA 4.75/5.00</span><p className="edu-desc">Graduate study in management, organisational practice and business operations.</p></article><article><span className="edu-label">Completed 2017</span><h3>BSc Civil Engineering</h3><p>Addis College · Ethiopia</p><span>Completed</span><p className="edu-desc">Engineering principles, applied mathematics and structured problem-solving.</p></article></div><div className="section-head" id="certificates" style={{marginTop:'42px'}}><div><p className="kicker">SELECTED CREDENTIALS</p><h2>Professional <em>Certifications &amp; Credentials</em></h2></div></div><div className="edu-grid" aria-label="Professional development credentials"><article><span className="edu-label">SQL COURSE</span><h3>SQL for Financial Analysis</h3><p>SQL queries and data analysis for finance and reporting</p><span>Professional development</span></article><article><span className="edu-label">CISCO · IT SUPPORT</span><h3>Technical Support</h3><p>IT troubleshooting, technical support and problem-solving</p><span>Professional development</span></article><article><span className="edu-label">DEC 2026 · LINKEDIN LEARNING</span><h3>Learning Excel What-If Analysis</h3><p>Microsoft Excel, scenario modelling and what-if analysis</p><span>Course completed · 2 Dec 2026</span></article><article><span className="edu-label">DEC 2026 · LINKEDIN LEARNING</span><h3>Data Analytics for Business Professionals</h3><p>Business analytics and data-driven decision-making</p><span>Course completed · 1 Dec 2026</span></article><article><span className="edu-label">DEC 2026 · LINKEDIN LEARNING</span><h3>Introduction to Career Skills in Data Analytics (2022)</h3><p>Data analytics foundations and technical career skills</p><span>Course completed · 1 Dec 2026</span></article><article><span className="edu-label">2026</span><h3>IBM SkillsBuild — Data Fundamentals</h3><p>Data analysis, data science foundations and visualisation</p><a className="text-link" href="https://www.credly.com/badges/6d1cc01c-20bf-4b3b-b0f0-e7290e90f28f/public_url" target="_blank" rel="noopener noreferrer">Verify credential ↗</a></article><article><span className="edu-label">2026</span><h3>Cisco — Python Essentials 1</h3><p>Python programming and algorithmic thinking</p><a className="text-link" href="https://www.credly.com/badges/8900df41-20ad-4a92-9291-b5be08d42bf9/public_url" target="_blank" rel="noopener noreferrer">Verify credential ↗</a></article><article><span className="edu-label">2025</span><h3>beVisioneers Fellowship — Cohort 2</h3><p>Foundation Year: sustainability, innovation and leadership</p><a className="text-link" href="https://eu.credential.net/90708b1d-43d8-421c-8a4f-7e171d931c6a" target="_blank" rel="noopener noreferrer">View certificate ↗</a></article></div></div></section>
   <Journey/>
   <section className="contact-section" id="contact"><div className="wrap contact-grid"><div><p className="kicker">07 — LET'S CONNECT</p><h2>Let's turn insight <em>into impact.</em></h2>
   <p>Open to data operations, reporting, payments operations and application support roles in Warsaw and across Poland.</p><a className="primary" href="mailto:shibnatabera@gmail.com">Email me <span aria-hidden="true">↗</span></a></div><div className="contact-links"><a href="mailto:shibnatabera@gmail.com"><span>Email</span><strong>shibnatabera@gmail.com</strong><b aria-hidden="true">↗</b></a><a href="https://www.linkedin.com/in/natinael-abera-shibeshi-8077b826b" target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><strong>Connect professionally</strong><b aria-hidden="true">↗</b></a><a href={github} target="_blank" rel="noopener noreferrer"><span>GitHub</span><strong>Explore repositories</strong><b aria-hidden="true">↗</b></a></div></div></section>
  </main>
  <footer><div className="wrap footer"><span>© {new Date().getFullYear()} Natinael Abera Shibeshi</span><span>DATA ANALYTICS · CUSTOMER OPERATIONS · TECHNOLOGY</span><a href="#home">Back to top ↑</a></div></footer>
 </div>;
}
export default App;
