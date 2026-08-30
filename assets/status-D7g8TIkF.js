(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const c of r.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function s(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(e){if(e.ep)return;e.ep=!0;const r=s(e);fetch(e.href,r)}})();class a extends Error{constructor(n,s){super(`발행 데이터를 읽을 수 없다: ${n}`),this.name="DataUnavailableError",this.path=n,this.cause=s}}function l(t){if(t.startsWith("/"))throw new Error(`루트 절대경로 금지 (R4): ${t}`);if(t!==t.toLowerCase())throw new Error(`발행 경로는 소문자여야 한다 (R6): ${t}`);return`/apartment-analysis-web/data/${t}`}async function i(t){const n=l(t);let s;try{s=await fetch(n)}catch(e){throw new a(n,e)}if(!s.ok)throw new a(n,new Error(`HTTP ${s.status}`));const o=s.headers.get("content-type")??"";if(!o.includes("json"))throw new a(n,new Error(`content-type 이 JSON 이 아니다: ${o}`));return s.json()}function f(){return i("manifest.json")}const d=()=>i("regions.json");function h(t){if(!/^\d{5}$/.test(t))throw new Error(`sggCd 는 5자리 숫자다: ${t}`);return i(`sgg/${t}.json`)}function m(t){if(!/^\d{5}$/.test(t))throw new Error(`sggCd 는 5자리 숫자다: ${t}`);return i(`names/${t}.json`)}function u(t,n="2010-01"){const[s,o]=n.split("-").map(Number),e=s*12+(o-1)+t;return{year:Math.floor(e/12),month:e%12+1}}function g(t,n="2010-01"){const{year:s,month:o}=u(t,n);return`${s}-${String(o).padStart(2,"0")}`}function y(t){return t==null?"—":t>=1e4?`${(t/1e4).toFixed(2)}억`:`${t.toLocaleString("ko-KR")}만`}function $(t,n){var e;const s=n instanceof a?n.path:"(알 수 없음)",o=((e=n==null?void 0:n.cause)==null?void 0:e.message)??(n==null?void 0:n.message)??"";t.innerHTML=`
    <div class="notice">
      <h3>발행 데이터가 아직 없다</h3>
      <p>요청 경로 <span class="path">${p(s)}</span> — ${p(o)}</p>
      <p>다음 중 하나다.</p>
      <ol>
        <li><strong>파이프라인 미구현</strong> — <span class="path">pipelines/build_web_mart.py</span>
            가 아직 없다. 이게 정상 초기 상태다.</li>
        <li><strong>빌드는 됐는데 데이터가 안 들어감</strong> —
            <span class="path">site/data/</span> 가 비어 있다.
            <span class="path">npm run build</span> 는 데이터를 만들지 않는다.</li>
        <li><strong>base 경로 오설정 (R4)</strong> — 하위 경로로 열지 않았다.
            <span class="path">npx vite preview</span> 로 확인한다.
            루트에서 연 <span class="path">python -m http.server</span> 로는 재현되지 않는다.</li>
        <li><strong>샤드 누락 (R11)</strong> — manifest 가 참조하는 파일이 발행되지 않았다.
            <span class="path">uv run python scripts/check_site.py</span> 가 잡는다.</li>
      </ol>
      <p>자세한 내용: <span class="path">docs/GITHUB_PAGES.md</span></p>
    </div>`}function w(t,n){t.innerHTML=`<div class="notice"><h3>오류</h3><p>${p((n==null?void 0:n.message)??String(n))}</p></div>`}function p(t){return String(t).replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n])}export{w as a,d as b,h as c,m as d,y as f,f as l,g as m,$ as r};
