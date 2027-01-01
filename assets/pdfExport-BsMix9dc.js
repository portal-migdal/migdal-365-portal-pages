const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/html2canvas-ChSblxV2.js","assets/rolldown-runtime-BCiCTKAo.js","assets/jspdf.es.min-CuZzLdlU.js","assets/preload-helper-DPLiBXHw.js","assets/browser-D5K_K_gj.js"])))=>i.map(i=>d[i]);
import{o as e,r as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./preload-helper-DPLiBXHw.js";import{I as r,L as i,P as a,R as o}from"./evaluationService-BVMLxP--.js";import{m as s,t as c}from"./status-CNlky08B.js";import{n as l,r as u}from"./exportWorkbook-D0aq--sw.js";var d={primary:`#2A9090`,primaryDark:`#1B6B6B`,text:`#1A2B2B`,muted:`#5C7070`,border:`#D8E4E4`,headerBg:`#EEF6F6`,danger:`#B4451F`,page:`#FFFFFF`};function f(e){return e==null?``:String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function p(e){if(!e)return`—`;let t=new Date(e);return Number.isNaN(t.getTime())?`—`:t.toLocaleDateString(`he-IL`)}function m(e,t=``){return`<section data-pdf-block style="margin:0 0 14px;${t}">${e}</section>`}function h(e){return`<h2 style="margin:0 0 8px;font-size:13px;font-weight:700;color:${d.primaryDark};
    border-bottom:2px solid ${d.primary};padding-bottom:4px;">${f(e)}</h2>`}var g=`padding:6px 8px;border:1px solid ${d.border};font-size:11px;color:${d.text};vertical-align:top;text-align:right;`,_=`${g}background:${d.headerBg};color:${d.primaryDark};font-weight:700;`;function v(e,t,n){return`<table style="width:100%;border-collapse:collapse;table-layout:fixed;">${n?`<colgroup>${n.map(e=>`<col style="width:${e}">`).join(``)}</colgroup>`:``}
    <thead><tr>${e.map(e=>`<th style="${_}">${f(e)}</th>`).join(``)}</tr></thead>
    <tbody>${t.map(e=>`<tr>${e.map(e=>`<td style="${g}">${e}</td>`).join(``)}</tr>`).join(``)}</tbody>
  </table>`}function y(e){let t=f(e);return t?`<span style="white-space:pre-wrap;word-break:break-word;">${t}</span>`:`—`}function b(e){let{assignment:t,cycle:n}=e;return m(`
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;
      border-bottom:3px solid ${d.primary};padding-bottom:10px;">
      <div>
        <div style="font-size:18px;font-weight:800;color:${d.primaryDark};">הערכת עובד/ת שנתית</div>
        <div style="font-size:12px;color:${d.muted};margin-top:2px;">
          ${f(n?.title??t.cycleId)}${n?` · שנת ${f(n.evaluationYear)}`:``}
        </div>
      </div>
      <div style="text-align:left;font-size:11px;color:${d.muted};">
        <div style="font-weight:700;color:${d.primaryDark};font-size:13px;">עיריית מגדל העמק</div>
        <div>פורטל עובדים · Migdal 365</div>
      </div>
    </div>`)}function x(e){let{assignment:t,meeting:n}=e,r=(e,t)=>`
    <div style="border:1px solid ${d.border};border-radius:4px;padding:6px 8px;">
      <div style="font-size:9px;color:${d.muted};">${f(e)}</div>
      <div style="font-size:11px;color:${d.text};font-weight:600;">${f(t)||`—`}</div>
    </div>`;return m(`
    ${h(`פרטי המוערך/ת`)}
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;">
      ${r(`שם`,t.employeeName)}
      ${r(`תפקיד`,t.employeeRoleSnapshot)}
      ${r(`אגף`,t.employeeDepartmentSnapshot)}
      ${r(`יחידה`,t.employeeUnitSnapshot)}
      ${r(`מנהל/ת מעריך/ה`,t.managerNameSnapshot)}
      ${r(`שלב בתהליך`,c[s(t)])}
      ${r(`הוגש ע"י העובד/ת`,p(t.employeeSubmittedDate))}
      ${r(`הוגש ע"י המנהל/ת`,p(t.managerSubmittedDate))}
      ${r(`שיחת משוב`,p(t.feedbackMeetingDate??n?.meetingDate))}
    </div>
    ${t.isExcluded?`<div style="margin-top:8px;font-size:11px;color:${d.danger};">
      הוחרג/ה מהמחזור${t.exclusionReason?` — ${f(t.exclusionReason)}`:``}</div>`:``}`)}var S={manager:`#185FA5`,employee:`#854F0B`,same:`#3B6D11`};function C(e,t){return`<span style="position:relative;display:inline-block;box-sizing:border-box;width:22px;height:22px;border-radius:50%;
    border:1px solid ${t??`#B9C8C8`};background:${t??d.page};color:${t?`#FFFFFF`:d.muted};
    font-size:11px;font-weight:700;line-height:20px;text-align:center;">${e}</span>`}function w(e,t){let{employeeRating:n,managerRating:r}=e,i=n!==null&&r!==null&&n!==r?`<span style="position:absolute;top:9px;height:4px;background:#B9C8C8;right:${(Math.min(n,r)-.5)*36}px;width:${Math.abs(n-r)*36}px;"></span>`:``,a=Array.from({length:t},(e,t)=>t+1).map(e=>{let t=e===n&&e===r?C(`✓`,S.same):e===r?C(`מ`,S.manager):e===n?C(`ע`,S.employee):C(e);return`<span style="position:absolute;top:0;right:${(e-1)*36}px;width:36px;text-align:center;">${t}</span>`}).join(``);return`<div style="position:relative;flex:none;width:${t*36}px;height:22px;">${i}${a}</div>`}function T(e){let t=(e,t)=>`<div style="display:flex;align-items:center;gap:5px;">${e}<span>${t}</span></div>`,n=r(e);return`<div style="display:flex;gap:18px;font-size:11px;color:${d.text};margin-bottom:8px;">
      ${t(C(`מ`,S.manager),`הערכת מנהל/ת`)}${t(C(`ע`,S.employee),`הערכת עובד/ת`)}${t(C(`✓`,S.same),`הערכה זהה`)}${t(C(1),`לא נבחר`)}
    </div>
    ${n.map((e,t)=>`<div style="font-size:10px;color:${d.muted};line-height:1.5;"><b>${t+1}</b> – ${f(e)}</div>`).join(``)}`}function E(e,t){let n=i(e),r=e.employeeQuestion?.title,s=e.managerQuestion?.title,c=e.gap===null?n===null&&e.employeeRating!==null&&e.managerRating!==null?`סולם שונה`:``:a(e.gap),l=e.gap===0?`background:#E6F4E8;color:#256B2F;`:e.severity===`significant`?`background:#FDF4DC;color:#7A5905;`:`background:${d.headerBg};color:${d.muted};`,u=(e,r)=>n!==null&&e!==null&&r&&t[e-1]!==r?`${r}\n`:``,p=o(e),m=(e,t)=>t.trim()?`<div style="margin-top:4px;font-size:11px;line-height:1.5;color:${d.text};white-space:pre-wrap;word-break:break-word;"><b>${e}:</b> ${f(t.trim())}</div>`:``;return`<div style="border:1px solid ${d.border};border-radius:6px;padding:8px 12px;">
      <div style="font-size:12px;font-weight:700;line-height:1.5;color:${d.text};">${f(r??s??``)}</div>
      ${r&&s&&r!==s?`<div style="font-size:9px;color:${d.muted};">נוסח המנהל/ת: ${f(s)}</div>`:``}
      ${n!==null||c?`<div style="display:flex;align-items:center;gap:16px;margin-top:6px;">
        ${n===null?``:w(e,n)}
        ${c?`<span style="font-size:10px;line-height:1.4;padding:3px 8px;border-radius:4px;${l}">${f(c)}</span>`:``}
      </div>`:``}
      ${m(`עובד/ת`,u(e.employeeRating,e.employeeRatingLabel)+p.employee)}
      ${m(`מנהל/ת`,u(e.managerRating,e.managerRatingLabel)+p.manager)}
    </div>`}function D(e){if(e.comparison.groups.length===0)return m(`${h(`השוואת הערכות`)}
      <div style="font-size:11px;color:${d.muted};">לא נמצאו שאלות להשוואה בין השאלונים.</div>`);let t=r(e.comparison);return m(`${h(`השוואת הערכות — עובד/ת מול מנהל/ת`)}${T(e.comparison)}`)+e.comparison.groups.map(e=>e.rows.map((n,r)=>m(`
      ${r===0?`<h3 style="margin:0 0 6px;font-size:13px;font-weight:700;color:${d.primaryDark};">${f(e.sectionTitle)}</h3>`:``}
      ${E(n,t)}`,`padding-bottom:${r===e.rows.length-1?14:6}px;margin:0;`)).join(``)).join(``)}function O(e){let t=e.summary;if(!t)return``;let n=[[`סיכום השיחה`,t.generalFeedbackSummary??t.managerSummary],[`חוזקות ונקודות לשימור`,u(t.strengthsItems,t.strengths)],[`תחומים לשיפור`,u(t.improvementItems,t.improvementAreas)],[`צורכי למידה והתפתחות`,t.learningNeeds],[`משוב המוערך/ת`,t.employeeComments],[`סיכום / התייחסות מנהל/ת האגף`,t.departmentManagerSummary]].filter(e=>!!e[1]?.trim());return n.length===0?``:m(`
    ${h(`סיכום שיחת המשוב`)}
    ${n.map(([e,t])=>`
      <div style="margin-bottom:8px;">
        <div style="font-size:11px;font-weight:700;color:${d.primaryDark};margin-bottom:2px;">${f(e)}</div>
        <div style="font-size:11px;color:${d.text};white-space:pre-wrap;word-break:break-word;
          border-right:3px solid ${d.border};padding-right:8px;">${f(t)}</div>
      </div>`).join(``)}`)}function k(e){if(e.goals.length===0)return``;let t={open:`פתוח`,inProgress:`בתהליך`,achieved:`הושג`,cancelled:`בוטל`},n=e.goals.map(e=>[y(e.title),y(e.successMeasure),y(e.employeeActions??(e.managerActions?``:e.requiredActions)),y(e.managerActions),f(p(e.targetDate)),f(t[e.goalStatus]??e.goalStatus)]);return m(`
    ${h(`יעדים לשנה הבאה`)}
    ${v([`יעד`,`מדד הצלחה`,`פעולות מהעובד/ת`,`פעולות מהמנהל/ת`,`תאריך יעד`,`סטטוס`],n,[`22%`,`18%`,`20%`,`20%`,`10%`,`10%`])}`)}function A(){return m(`
    <div style="border-top:1px solid ${d.border};padding-top:6px;display:flex;justify-content:space-between;
      font-size:9px;color:${d.muted};">
      <span>הופק מפורטל העובדים · ${f(new Date().toLocaleDateString(`he-IL`))}</span>
      <span>מסמך פנימי — חסוי</span>
    </div>`)}function j(e){return`<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8">
    <title>${f(e.assignment.employeeName)}</title></head>
    <body style="margin:0;padding:28px;background:${d.page};color:${d.text};
      font-family:'Segoe UI','Arial','Noto Sans Hebrew','David',sans-serif;direction:rtl;text-align:right;">
      ${b(e)}
      ${x(e)}
      ${D(e)}
      ${O(e)}
      ${k(e)}
      ${A()}
    </body></html>`}var M=t({PDF_PAGE_WIDTH_PX:()=>794,buildEvaluationPdfBlob:()=>B,downloadEvaluationPdf:()=>V,downloadPdfFromHtml:()=>z}),N=18,P=.9;async function F(t,r){let i=document.createElement(`iframe`);i.setAttribute(`aria-hidden`,`true`),i.setAttribute(`sandbox`,`allow-same-origin`),i.style.cssText=`position:fixed;left:-10000px;top:0;border:0;width:794px;height:600px;`,document.body.appendChild(i);let a=document.createElement(`style`);a.textContent=`body > div[style*="visibility: hidden"] > img { display: inline !important; }`,document.head.appendChild(a);try{let a=i.contentDocument;if(!a)throw Error(`לא ניתן היה להכין את מסמך ההערכה להורדה.`);a.open(),a.write(t),a.close(),await new Promise(e=>setTimeout(e,60)),a.fonts?.ready&&await a.fonts.ready,await Promise.all([...a.images].map(e=>e.complete?null:new Promise(t=>{e.onload=e.onerror=()=>t(null)}))),i.style.height=`${Math.max(a.body.scrollHeight,600)}px`;let{default:o}=await n(async()=>{let{default:t}=await import(`./html2canvas-ChSblxV2.js`).then(t=>e(t.default,1));return{default:t}},__vite__mapDeps([0,1])),s=[...a.querySelectorAll(`[data-pdf-block]`)],c=[];for(let e of s)c.push(await o(e,{scale:r,backgroundColor:`#FFFFFF`,logging:!1,useCORS:!1,windowWidth:794,width:e.scrollWidth,height:e.scrollHeight}));return c}finally{i.remove(),a.remove()}}async function I(e,t){let{jsPDF:r}=await n(async()=>{let{jsPDF:e}=await import(`./jspdf.es.min-CuZzLdlU.js`);return{jsPDF:e}},__vite__mapDeps([2,1,3,4])),i=new r({unit:`pt`,format:`a4`,orientation:`portrait`,compress:!0}),a=i.internal.pageSize.getWidth(),o=i.internal.pageSize.getHeight(),s=a-36,c=o-36-(t?L:0),l=N,u=!0;for(let n of e){if(n.width===0||n.height===0)continue;let e=s/n.width,r=n.height*e;if(r>c){let t=Math.floor(c/e);for(let r=0;r<n.height;r+=t){let a=Math.min(t,n.height-r),o=document.createElement(`canvas`);o.width=n.width,o.height=a;let c=o.getContext(`2d`);if(!c)break;c.fillStyle=`#FFFFFF`,c.fillRect(0,0,o.width,o.height),c.drawImage(n,0,r,n.width,a,0,0,n.width,a),u||i.addPage(),i.addImage(o.toDataURL(`image/jpeg`,P),`JPEG`,N,N,s,a*e),u=!1,l=N+a*e}}else!u&&l+r>o-N-(t?L:0)&&(i.addPage(),l=N),i.addImage(n.toDataURL(`image/jpeg`,P),`JPEG`,N,l,s,r),l+=r,u=!1}if(t){let e=i.getNumberOfPages();for(let n=1;n<=e;n++)i.setPage(n),i.addImage(R(t,n,e),`PNG`,N,o-N-L+4,s,L-6)}return i.output(`blob`)}var L=20;function R(e,t,n){let r=document.createElement(`canvas`);r.width=1600,r.height=40;let i=r.getContext(`2d`);return i&&(i.fillStyle=`#FFFFFF`,i.fillRect(0,0,r.width,r.height),i.fillStyle=`#5C7070`,i.font=`22px Arial, sans-serif`,i.textBaseline=`middle`,i.direction=`rtl`,i.textAlign=`right`,i.fillText(e.text,r.width-6,20),i.textAlign=`left`,i.fillText(`עמוד ${t} מתוך ${n}`,6,20)),r.toDataURL(`image/png`)}async function z(e,t,n,r=2){let i=await F(e,r);if(i.length===0)throw Error(`לא נמצא תוכן להפקת המסמך.`);let a=await I(i,n),o=URL.createObjectURL(a),s=document.createElement(`a`);s.href=o,s.download=`${l(t)}.pdf`,s.click(),URL.revokeObjectURL(o)}async function B(e,t=2){let n=await F(j(e),t);if(n.length===0)throw Error(`לא נמצא תוכן להפקת מסמך ההערכה.`);return I(n)}async function V(e,t){let n=await B(e),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`${l(t)}.pdf`,i.click(),URL.revokeObjectURL(r)}export{M as n,f as r,z as t};