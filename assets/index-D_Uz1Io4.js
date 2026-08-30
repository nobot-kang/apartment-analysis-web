import{r as g,a as m,l as p,b as f,f as u}from"./status-D7g8TIkF.js";const l=document.getElementById("status"),h=document.querySelector("#regions tbody");async function $(){var r,s;const n=await p();if(((r=n.sgg)==null?void 0:r.length)!==61)throw new Error(`manifest.sgg 가 ${(s=n.sgg)==null?void 0:s.length}개다. 61개여야 한다.`);const i=await f();y(i,n),l.innerHTML=""}function y(n,i){const r=new Map(i.sgg.map(t=>[t.code,t])),s=new Map,d=new Map;for(let t=0;t<n.sgg.length;t++){const a=n.sgg[t],o=n.month[t],e=s.get(a);(!e||o>e.month)&&(e&&d.set(a,e),s.set(a,{month:o,price:n.pyeong_price[t],n:n.n[t]}))}h.innerHTML=[...s.entries()].sort((t,a)=>(a[1].price??0)-(t[1].price??0)).map(([t,a])=>{const o=r.get(t)??{name:t,sido:""},e=d.get(t),c=e!=null&&e.price?(a.price-e.price)/e.price*100:null;return`<tr>
        <td><a href="./region.html?sgg=${t}">${o.name}</a></td>
        <td>${o.sido}</td>
        <td class="num">${u(a.price)}</td>
        <td class="num">${c==null?"—":`${c>0?"+":""}${c.toFixed(1)}%`}</td>
        <td class="num">${a.n??"—"}</td>
      </tr>`}).join("")}$().catch(n=>{n.name==="DataUnavailableError"?g(l,n):m(l,n)});
