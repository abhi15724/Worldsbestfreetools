// Who runs the site, when pages were last updated, and official sources for rules-based tools.
export const SITE_URL='https://worldsbestfreetools.online';
export const AUTHOR={name:'Abhishek Kumar',jobTitle:'Web developer and AI/ML engineer',url:SITE_URL+'/about-us/',sameAs:['https://www.linkedin.com/in/abhishek-kumar-119499156/']};
export const authorLd=()=>({'@type':'Person',name:AUTHOR.name,jobTitle:AUTHOR.jobTitle,url:AUTHOR.url,sameAs:AUTHOR.sameAs});
// Site-wide "last updated" date shown on tool pages. Change it whenever you change tool content.
export const UPDATED='2026-12-03';
// Add a tool here ONLY after you have personally checked its rates, slabs or rules, e.g. 'income-tax-calculator':'2026-12-05'.
// A "rules last reviewed" date is then shown on that page. Left empty on purpose: do not claim a review that has not happened.
export const REVIEWED={};
export const fmtDate=d=>new Date(d+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const RBI=['Reserve Bank of India','https://www.rbi.org.in/'],IT=['Income Tax Department of India','https://www.incometax.gov.in/'],GST=['GST Portal','https://www.gst.gov.in/'],GSTC=['GST Council','https://gstcouncil.gov.in/'],AMFI=['AMFI (mutual funds)','https://www.amfiindia.com/'],SEBI=['SEBI','https://www.sebi.gov.in/'],PFRDA=['PFRDA (National Pension System regulator)','https://www.pfrda.org.in/'],NPST=['NPS Trust','https://www.npstrust.org.in/'],NSI=['National Savings Institute','https://www.nsiindia.gov.in/'],LAB=['Ministry of Labour and Employment','https://labour.gov.in/'],WHO=['World Health Organization','https://www.who.int/'];
// slug -> [[label,url],...]. Rates and rules in these areas change, so each page points readers to the official body.
export const SOURCES={
'income-tax-calculator':[IT],'salary-calculator':[IT],'hra-calculator':[IT],'salary-increment-calculator':[IT],
'gst-calculator':[GST,GSTC],
'emi-calculator':[RBI],'home-loan-emi-calculator':[RBI],'car-loan-emi-calculator':[RBI],'personal-loan-emi-calculator':[RBI],'loan-prepayment-calculator':[RBI],'fd-calculator':[RBI],
'sip-calculator':[AMFI,SEBI],'step-up-sip-calculator':[AMFI,SEBI],'lumpsum-calculator':[AMFI,SEBI],'swp-calculator':[AMFI,SEBI],'cagr-calculator':[AMFI,SEBI],
'nps-calculator':[PFRDA,NPST],'ppf-calculator':[NSI],'gratuity-calculator':[LAB],
'currency-converter':[RBI],'usd-to-inr':[RBI],
'bmi-calculator':[WHO],
};
