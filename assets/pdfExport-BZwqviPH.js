const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/html2canvas-ChSblxV2.js","assets/rolldown-runtime-BCiCTKAo.js","assets/jspdf.es.min-BQqWkTZ5.js","assets/preload-helper-DPLiBXHw.js","assets/browser-D5K_K_gj.js"])))=>i.map(i=>d[i]);
import{o as e,r as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./preload-helper-DPLiBXHw.js";import{m as r,t as i}from"./status-CNlky08B.js";import{n as a,r as o}from"./exportWorkbook-Czo55ZDN.js";var s={primary:`#2A9090`,primaryDark:`#1B6B6B`,text:`#1A2B2B`,muted:`#5C7070`,border:`#D8E4E4`,headerBg:`#EEF6F6`,danger:`#B4451F`,page:`#FFFFFF`};function c(e){return e==null?``:String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function l(e){if(!e)return`—`;let t=new Date(e);return Number.isNaN(t.getTime())?`—`:t.toLocaleDateString(`he-IL`)}function u(e,t=``){return`<section data-pdf-block style="margin:0 0 14px;${t}">${e}</section>`}function d(e){return`<h2 style="margin:0 0 8px;font-size:13px;font-weight:700;color:${s.primaryDark};
    border-bottom:2px solid ${s.primary};padding-bottom:4px;">${c(e)}</h2>`}var f=`padding:6px 8px;border:1px solid ${s.border};font-size:11px;color:${s.text};vertical-align:top;text-align:right;`,p=`${f}background:${s.headerBg};color:${s.primaryDark};font-weight:700;`;function m(e,t,n){return`<table style="width:100%;border-collapse:collapse;table-layout:fixed;">${n?`<colgroup>${n.map(e=>`<col style="width:${e}">`).join(``)}</colgroup>`:``}
    <thead><tr>${e.map(e=>`<th style="${p}">${c(e)}</th>`).join(``)}</tr></thead>
    <tbody>${t.map(e=>`<tr>${e.map(e=>`<td style="${f}">${e}</td>`).join(``)}</tr>`).join(``)}</tbody>
  </table>`}function h(e){let t=c(e);return t?`<span style="white-space:pre-wrap;word-break:break-word;">${t}</span>`:`—`}function g(e){let{assignment:t,cycle:n}=e;return u(`
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;
      border-bottom:3px solid ${s.primary};padding-bottom:10px;">
      <div>
        <div style="font-size:18px;font-weight:800;color:${s.primaryDark};">הערכת עובד/ת שנתית</div>
        <div style="font-size:12px;color:${s.muted};margin-top:2px;">
          ${c(n?.title??t.cycleId)}${n?` · שנת ${c(n.evaluationYear)}`:``}
        </div>
      </div>
      <div style="text-align:left;font-size:11px;color:${s.muted};">
        <div style="font-weight:700;color:${s.primaryDark};font-size:13px;">עיריית מגדל העמק</div>
        <div>פורטל עובדים · Migdal 365</div>
      </div>
    </div>`)}function _(e){let{assignment:t,meeting:n}=e,a=(e,t)=>`
    <div style="border:1px solid ${s.border};border-radius:4px;padding:6px 8px;">
      <div style="font-size:9px;color:${s.muted};">${c(e)}</div>
      <div style="font-size:11px;color:${s.text};font-weight:600;">${c(t)||`—`}</div>
    </div>`;return u(`
    ${d(`פרטי המוערך/ת`)}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
      ${a(`שם`,t.employeeName)}
      ${a(`תפקיד`,t.employeeRoleSnapshot)}
      ${a(`אגף`,t.employeeDepartmentSnapshot)}
      ${a(`יחידה`,t.employeeUnitSnapshot)}
      ${a(`מנהל/ת מעריך/ה`,t.managerNameSnapshot)}
      ${a(`שלב בתהליך`,i[r(t)])}
      ${a(`הוגש ע"י העובד/ת`,l(t.employeeSubmittedDate))}
      ${a(`הוגש ע"י המנהל/ת`,l(t.managerSubmittedDate))}
      ${a(`שיחת משוב`,l(t.feedbackMeetingDate??n?.meetingDate))}
    </div>
    ${t.isExcluded?`<div style="margin-top:8px;font-size:11px;color:${s.danger};">
      הוחרג/ה מהמחזור${t.exclusionReason?` — ${c(t.exclusionReason)}`:``}</div>`:``}`)}var v={none:`תואם`,moderate:`פער קל`,significant:`פער משמעותי`};function y(e){return e.comparison.groups.length===0?u(`${d(`השוואת הערכות`)}
      <div style="font-size:11px;color:${s.muted};">לא נמצאו שאלות להשוואה בין השאלונים.</div>`):e.comparison.groups.map((e,t)=>{let n=e.rows.map(e=>{let t=(e,t,n,r)=>{let i=e===null?n?h(n):`—`:`<b>${c(t??e)}</b>${t?` <span style="color:${s.muted};">(${c(e)})</span>`:``}`;return r?`${i}<div style="margin-top:3px;color:${s.muted};font-size:10px;white-space:pre-wrap;">${c(r)}</div>`:i},n=e.gap===null?`<span style="color:${s.muted};">—</span>`:`${e.gap>0?`+`:``}${c(e.gap)}<div style="font-size:9px;color:${s.muted};">${c(v[e.severity]??``)}</div>`,r=e.employeeQuestion?.title,i=e.managerQuestion?.title;return[r&&i&&r!==i?`${h(r)}<div style="margin-top:3px;font-size:9px;color:${s.muted};">נוסח המנהל/ת: ${c(i)}</div>`:h(r??i??``),t(e.employeeRating,e.employeeRatingLabel,e.employeeText,e.employeeComment),t(e.managerRating,e.managerRatingLabel,e.managerText,e.managerComment),n]});return u(`
      ${t===0?d(`השוואת הערכות — עובד/ת מול מנהל/ת`):``}
      <h3 style="margin:0 0 6px;font-size:12px;font-weight:700;color:${s.text};">${c(e.sectionTitle)}</h3>
      ${m([`שאלה / כשירות`,`הערכה עצמית`,`הערכת המנהל/ת`,`פער`],n,[`40%`,`24%`,`24%`,`12%`])}`)}).join(``)}function b(e){let t=e.summary;if(!t)return``;let n=[[`סיכום השיחה`,t.generalFeedbackSummary??t.managerSummary],[`חוזקות ונקודות לשימור`,o(t.strengthsItems,t.strengths)],[`תחומים לשיפור`,o(t.improvementItems,t.improvementAreas)],[`צורכי למידה והתפתחות`,t.learningNeeds],[`משוב המוערך/ת`,t.employeeComments],[`סיכום / התייחסות מנהל/ת האגף`,t.departmentManagerSummary]].filter(e=>!!e[1]?.trim());return n.length===0?``:u(`
    ${d(`סיכום שיחת המשוב`)}
    ${n.map(([e,t])=>`
      <div style="margin-bottom:8px;">
        <div style="font-size:11px;font-weight:700;color:${s.primaryDark};margin-bottom:2px;">${c(e)}</div>
        <div style="font-size:11px;color:${s.text};white-space:pre-wrap;word-break:break-word;
          border-right:3px solid ${s.border};padding-right:8px;">${c(t)}</div>
      </div>`).join(``)}`)}function x(e){if(e.goals.length===0)return``;let t={open:`פתוח`,inProgress:`בתהליך`,achieved:`הושג`,cancelled:`בוטל`},n=e.goals.map(e=>[h(e.title),h(e.successMeasure),h(e.employeeActions??(e.managerActions?``:e.requiredActions)),h(e.managerActions),c(l(e.targetDate)),c(t[e.goalStatus]??e.goalStatus)]);return u(`
    ${d(`יעדים לשנה הבאה`)}
    ${m([`יעד`,`מדד הצלחה`,`פעולות מהעובד/ת`,`פעולות מהמנהל/ת`,`תאריך יעד`,`סטטוס`],n,[`22%`,`18%`,`20%`,`20%`,`10%`,`10%`])}`)}function S(){return u(`
    <div style="border-top:1px solid ${s.border};padding-top:6px;display:flex;justify-content:space-between;
      font-size:9px;color:${s.muted};">
      <span>הופק מפורטל העובדים · ${c(new Date().toLocaleDateString(`he-IL`))}</span>
      <span>מסמך פנימי — חסוי</span>
    </div>`)}function C(e){return`<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8">
    <title>${c(e.assignment.employeeName)}</title></head>
    <body style="margin:0;padding:28px;background:${s.page};color:${s.text};
      font-family:'Segoe UI','Arial','Noto Sans Hebrew','David',sans-serif;direction:rtl;text-align:right;">
      ${g(e)}
      ${_(e)}
      ${y(e)}
      ${b(e)}
      ${x(e)}
      ${S()}
    </body></html>`}var w=t({PDF_PAGE_WIDTH_PX:()=>794,buildEvaluationPdfBlob:()=>M,downloadEvaluationPdf:()=>N,downloadPdfFromHtml:()=>j}),T=18,E=.9;async function D(t,r){let i=document.createElement(`iframe`);i.setAttribute(`aria-hidden`,`true`),i.setAttribute(`sandbox`,`allow-same-origin`),i.style.cssText=`position:fixed;left:-10000px;top:0;border:0;width:794px;height:600px;`,document.body.appendChild(i);try{let a=i.contentDocument;if(!a)throw Error(`לא ניתן היה להכין את מסמך ההערכה להורדה.`);a.open(),a.write(t),a.close(),await new Promise(e=>setTimeout(e,60)),a.fonts?.ready&&await a.fonts.ready,await Promise.all([...a.images].map(e=>e.complete?null:new Promise(t=>{e.onload=e.onerror=()=>t(null)}))),i.style.height=`${Math.max(a.body.scrollHeight,600)}px`;let{default:o}=await n(async()=>{let{default:t}=await import(`./html2canvas-ChSblxV2.js`).then(t=>e(t.default,1));return{default:t}},__vite__mapDeps([0,1])),s=[...a.querySelectorAll(`[data-pdf-block]`)],c=[];for(let e of s)c.push(await o(e,{scale:r,backgroundColor:`#FFFFFF`,logging:!1,useCORS:!1,windowWidth:794,width:e.scrollWidth,height:e.scrollHeight}));return c}finally{i.remove()}}async function O(e,t){let{jsPDF:r}=await n(async()=>{let{jsPDF:e}=await import(`./jspdf.es.min-BQqWkTZ5.js`);return{jsPDF:e}},__vite__mapDeps([2,1,3,4])),i=new r({unit:`pt`,format:`a4`,orientation:`portrait`,compress:!0}),a=i.internal.pageSize.getWidth(),o=i.internal.pageSize.getHeight(),s=a-36,c=o-36-(t?k:0),l=T,u=!0;for(let n of e){if(n.width===0||n.height===0)continue;let e=s/n.width,r=n.height*e;if(r>c){let t=Math.floor(c/e);for(let r=0;r<n.height;r+=t){let a=Math.min(t,n.height-r),o=document.createElement(`canvas`);o.width=n.width,o.height=a;let c=o.getContext(`2d`);if(!c)break;c.fillStyle=`#FFFFFF`,c.fillRect(0,0,o.width,o.height),c.drawImage(n,0,r,n.width,a,0,0,n.width,a),u||i.addPage(),i.addImage(o.toDataURL(`image/jpeg`,E),`JPEG`,T,T,s,a*e),u=!1,l=T+a*e}}else!u&&l+r>o-T-(t?k:0)&&(i.addPage(),l=T),i.addImage(n.toDataURL(`image/jpeg`,E),`JPEG`,T,l,s,r),l+=r,u=!1}if(t){let e=i.getNumberOfPages();for(let n=1;n<=e;n++)i.setPage(n),i.addImage(A(t,n,e),`PNG`,T,o-T-k+4,s,k-6)}return i.output(`blob`)}var k=20;function A(e,t,n){let r=document.createElement(`canvas`);r.width=1600,r.height=40;let i=r.getContext(`2d`);return i&&(i.fillStyle=`#FFFFFF`,i.fillRect(0,0,r.width,r.height),i.fillStyle=`#5C7070`,i.font=`22px Arial, sans-serif`,i.textBaseline=`middle`,i.direction=`rtl`,i.textAlign=`right`,i.fillText(e.text,r.width-6,20),i.textAlign=`left`,i.fillText(`עמוד ${t} מתוך ${n}`,6,20)),r.toDataURL(`image/png`)}async function j(e,t,n,r=2){let i=await D(e,r);if(i.length===0)throw Error(`לא נמצא תוכן להפקת המסמך.`);let o=await O(i,n),s=URL.createObjectURL(o),c=document.createElement(`a`);c.href=s,c.download=`${a(t)}.pdf`,c.click(),URL.revokeObjectURL(s)}async function M(e,t=2){let n=await D(C(e),t);if(n.length===0)throw Error(`לא נמצא תוכן להפקת מסמך ההערכה.`);return O(n)}async function N(e,t){let n=await M(e),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`${a(t)}.pdf`,i.click(),URL.revokeObjectURL(r)}export{w as n,c as r,j as t};