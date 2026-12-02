import {LOCALES} from './locales.mjs';
import hi from './hi.mjs';
import es from './es.mjs';
import ptbr from './pt-br.mjs';
import id from './id.mjs';
import ar from './ar.mjs';
import de from './de.mjs';
import ja from './ja.mjs';
import zhcn from './zh-cn.mjs';
import zhtw from './zh-tw.mjs';
import ru from './ru.mjs';
import richEs from './rich-es.mjs';
import richPt from './rich-pt-br.mjs';
import richHi from './rich-hi.mjs';
// Every language registered in locales.mjs gets /<code>/ home + tool pages, hreflang links, sitemap entries and llms.txt entries automatically.
const MOD={hi,es,'pt-br':ptbr,id,ar,de,ja,'zh-cn':zhcn,'zh-tw':zhtw,ru};
// Expanded, hand-written content for the most used tools (replaces the compact text, tips and FAQ; keeps the generic free/private FAQ).
const RICH={es:richEs,'pt-br':richPt,hi:richHi};
export const LANGS=Object.fromEntries(LOCALES.map(m=>{const L={...m,...MOD[m.code]},R=RICH[m.code];if(R)for(const [s,r] of Object.entries(R)){const t=L.tools[s];if(t)L.tools[s]={...t,a:r.a,t:r.t,faq:[...r.faq,...t.faq.slice(-2)]}}return[m.code,L]}));
const EN={lang:'en',code:'en',gt:'en',name:'English'};
export const altsFor=slug=>{const a=[{...EN,url:`/${slug}/`}];for(const [k,L] of Object.entries(LANGS))if(L.tools[slug])a.push({lang:L.hreflang,code:k,gt:L.gt,name:L.name,url:`/${k}/${slug}/`});return a.length>1?a:[]};
export const homeAlts=()=>[{...EN,url:'/'},...Object.entries(LANGS).map(([k,L])=>({lang:L.hreflang,code:k,gt:L.gt,name:L.name,url:`/${k}/`}))];
