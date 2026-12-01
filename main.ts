import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const K=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([\w.]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const E=x=>({e:x}),e=v=>v&&v.e,P=-22091616e5;
function p(s,NS,NR){const t=[];let m,i=0;K.lastIndex=0;while(K.lastIndex<s.length&&(m=K.exec(s)))t.push(m);const o=v=>t[i]?.[5]===v,b=(n,a)=>()=>{let x=n();while(t[i]&&a.includes(t[i][5]))x=['b',t[i++][5],x,n()];return x},q=()=>{const x=t[i++];if(x[1]||x[2])return['l',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const[a,c=a]=x[3].replace(/\$/g,'').split(':').map(A),r={c1:Math.min(a[0],c[0]),r1:Math.min(a[1],c[1]),c2:Math.max(a[0],c[0]),r2:Math.max(a[1],c[1])};(a===c?NS:NR).push(r);return['g',r,a===c]}if(x[4]){const a=x[4].toUpperCase(),u=[];if(!o('('))return['l',{TRUE:true,FALSE:false}[a]??E('#NAME?')];for(i++;!o(')');o(',')&&i++)u.push(j());i++;return['f',a,u]}const w=j();i++;return w},u=()=>(o('-')||o('+')?['n',t[i++][5],u()]:q()),v=()=>{let a=u();for(;o('%');i++)a=['p',a];return a},j=b(b(b(b(b(v,'^'),'*/'),'+-'),'&'),'<=>=<>');return[j(),NS,NR]}
function W(s){
const M=new Map(),S=[];
for(const l of s.split('\n')){if(!l)continue;const[r,x]=l.split('\t'),[c,f]=A(r),y={c,r:f,ref:r};if(x[0]==='='){[y.a,y.p,y.q]=p(x.slice(1),[],[]);S.push(y)}else y.v=x[0]==="'"?x.slice(1):{TRUE:true,FALSE:false}[x]??(/^-?\d+(\.\d+)?$/.test(x)?+x:x);M.set(f*32+c,y)}
for(const f of S){const o=new Set();for(const u of f.p){const g=M.get(u.r1*32+u.c1);if(g&&g.a)o.add(g)}for(const u of f.q)for(const g of S)if(g.c>=u.c1&&g.c<=u.c2&&g.r>=u.r1&&g.r<=u.r2)o.add(g);f.w=[...o]}
const O=new Set();
for(const f of S){const z=new Set(),s=[...f.w];while(s.length){const u=s.pop();if(u===f){O.add(f);break}if(!z.has(u)){z.add(u);s.push(...u.w)}}}
const V='#VALUE!',Z='#DIV/0!',Q='#REF!',K='#N/A',G='#NUM!';
const Y=x=>isFinite(x)?x:E(G);
const g=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(O.has(x))return E('#CIRC!');return x.v??=m(X(x.a))};
const m=v=>v===null?0:v;
const N=v=>{if(v===+v)return v;if(v===null)return 0;if(e(v))return v;if(v===true||v===false)return+v;let s=v.trim(),f=s.endsWith('%');if(f)s=s.slice(0,-1).trim();if(!s||/[^0-9eE+.-]/.test(s))return E(V);const n=Number(s);return n!==n?E(V):f?n/100:n};
const T=v=>{if(v===v+'')return v;if(v===null)return'';if(e(v))return v;if(v===true||v===false)return v?'TRUE':'FALSE';return v===0?'0':''+ +v.toPrecision(15)};
const B=v=>{if(v===true||v===false)return v;if(e(v))return v;if(v===null)return false;if(v===+v)return v!==0;const x=v.toUpperCase();return x==='TRUE'?true:x==='FALSE'?false:E(V)};
const R=v=>v===+v?0:v===v+''?1:2;
const U=(a,b)=>{a=a===null?(b===+b?0:b===b+''?'':false):a;b=b===null?(a===+a?0:a===a+''?'':false):b;const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0};
const u=x=>x[0]==='g'?x[1]:null;
const c=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let a=q.c1;a<=q.c2;a++)o.push(g(a,r));return o};
const k=a=>{const o=[];for(const x of a){const q=u(x);if(q){for(const v of c(q)){if(e(v))return v;if(v===+v)o.push(v)}}else{const v=N(X(x));if(e(v))return v;o.push(v)}}return o};
const l=(v,a,t)=>{let f=-1;for(let x=0;x<a.length;x++){const s=a[x];if(s===null||v===null||e(s)||e(v)||R(s)!==R(v))continue;const o=U(s,v);if(t===0){if(o===0)return x}else if(t===1?o<=0:o>=0)f=x;else break}return f};
const h=v=>e(v)?v:Math.trunc(v);
const t=(a,b,x)=>a.length>=b&&a.length<=x;
const i=(a,b)=>{if(!t(a,1,2))return E(V);const x=T(X(a[0]));if(e(x))return x;const s=a.length===2?h(N(X(a[1]))):1;if(e(s))return s;if(s<0)return E(V);return b?x.slice(0,s):s===0?'':x.slice(-s)};
const j=(a,b)=>{if(!t(a,1,1))return E(V);let x=N(X(a[0]));if(e(x))return x;x=Math.floor(x);if(x<61||x>2958465)return E(G);const d=new Date(P+x*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][b]};
const w=(a,f)=>{const x=k(a);return e(x)?x:f(x)};
const F={
SUM:a=>w(a,x=>Y(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>w(a,x=>x.length?Y(x.reduce((s,v)=>s+v,0)/x.length):E(Z)),
MIN:a=>w(a,x=>x.length?Math.min(...x):0),
MAX:a=>w(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let s=0;for(const x of a){const q=u(x);if(q){for(const v of c(q))if(v===+v)s++;continue}const v=X(x);if(v===+v||v===true||v===false||v===v+''&&!e(N(v)))s++}return s},
IF:a=>{if(!t(a,2,3))return E(V);const x=B(X(a[0]));if(e(x))return x;return x?X(a[1]):a.length===3?X(a[2]):false},
VLOOKUP:a=>{if(!t(a,3,4))return E(V);const v=X(a[0]);if(e(v))return v;if(v===null)return E(K);const q=u(a[1]);if(!q)return E(V);const n=h(N(X(a[2])));if(e(n))return n;const s=a.length===4?B(X(a[3])):true;if(e(s))return s;if(n<1)return E(V);if(n>q.c2-q.c1+1)return E(Q);const o=l(v,c({...q,c2:q.c1}),s?1:0);return o<0?E(K):g(q.c1+n-1,q.r1+o)},
INDEX:a=>{if(!t(a,2,3))return E(V);const q=u(a[0]);if(!q)return E(V);let n=h(N(X(a[1])));if(e(n))return n;let s=1;if(a.length===3){s=h(N(X(a[2])));if(e(s))return s}else if(q.r1===q.r2&&q.c2>q.c1)s=n,n=1;if(n<1||s<1)return E(V);if(n>q.r2-q.r1+1||s>q.c2-q.c1+1)return E(Q);return g(q.c1+s-1,q.r1+n-1)},
MATCH:a=>{if(!t(a,2,3))return E(V);const v=X(a[0]);if(e(v))return v;if(v===null)return E(K);const q=u(a[1]);if(!q)return E(V);let n=1;if(a.length===3){n=h(N(X(a[2])));if(e(n))return n;n=Math.sign(n)}if(q.r1!==q.r2&&q.c1!==q.c2)return E(K);const o=l(v,c(q),n);return o<0?E(K):o+1},
CONCAT:a=>{let s='';for(const x of a){const q=u(x);for(const v of q?c(q):[X(x)]){const o=T(v);if(e(o))return o;s+=o}}return s},
LEFT:a=>i(a,1),RIGHT:a=>i(a,0),
LEN:a=>{if(!t(a,1,1))return E(V);const x=T(X(a[0]));return e(x)?x:x.length},
DATE:a=>{if(!t(a,3,3))return E(V);const s=a.map(x=>h(N(X(x))));const v=s.find(e);if(v)return v;const[y,m,d]=s;if(y<1900||y>9999)return E(G);const n=(Date.UTC(y,m-1,d)-P)/864e5;if(n<61||n>2958465)return E(G);return n},
YEAR:a=>j(a,0),MONTH:a=>j(a,1),DAY:a=>j(a,2)};
const b=(o,a,x)=>{if(o==='&'){const s=T(a);if(e(s))return s;const t=T(x);return e(t)?t:s+t}if('+-*/^'.includes(o)){const s=N(a);if(e(s))return s;const t=N(x);if(e(t))return t;if(o!=='/'&&o!=='^')return Y(o==='+'?s+t:o==='-'?s-t:s*t);if(o==='/')return t===0?E(Z):Y(s/t);if(s===0)return t===0?E(G):t<0?E(Z):0;const u=Math.pow(s,t);return u!==u?E(G):Y(u)}if(e(a))return a;if(e(x))return x;const s=U(a,x);return{'=':s===0,'<>':s!==0,'<':s<0,'>':s>0,'<=':s<=0,'>=':s>=0}[o]};
function X(n){const k=n[0];if(k==='l')return n[1];if(k==='g')return n[2]?g(n[1].c1,n[1].r1):E(V);if(k==='n'){const v=X(n[2]);if(n[1]==='+')return v;const x=N(v);return e(x)?x:-x||0}if(k==='p'){const x=N(X(n[1]));return e(x)?x:x/100}if(k==='f'){const f=F[n[1]];return f===undefined?E('#NAME?'):f(n[2])}return b(n[1],X(n[2]),X(n[3]))}
const z=v=>e(v)?v.e:v===true||v===false?(v?'TRUE':'FALSE'):v===v+''?JSON.stringify(v):''+(v||0);
return S.map(y=>y.ref+'\t'+z(g(y.c,y.r))+'\n').join('')}
for(const id of b(I).sort()){a(O+'/'+id,{recursive:true});d(O+'/'+id+'/values.txt',W(c(I+'/'+id+'/workbook.txt','utf8')))}