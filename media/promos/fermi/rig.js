// Fermi the Ferret. Coordinates in a 420 unit square, joints local to the torso.
window.FermiRig = {create(box,N){
  const pair = fn => [-1,1].map(fn).join('');
  const gradient=(id,a,b,c)=>`<linearGradient id="${id}" x2=".25" y2="1"><stop stop-color="${a}"/><stop offset=".56" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  box.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 420" width="100%" height="100%" fill="url(#coat)" stroke="#301811" stroke-linecap="round" stroke-linejoin="round" stroke-width="3">
  <title>Fermi the Ferret</title>
  <defs>
  ${gradient('coat','#bc7040','#874124','#4b2117')}
  ${gradient('cream','#fffef2','#fff3d6','#ebbe96')}
  ${gradient('vest','#6576ea','#3d4cbb','#23327c')}
  ${gradient('metal','#ffffff','#8893ad','#e4edff')}
  ${gradient('ear','#e58259','#ffbf94','#ffdcaa')}
  <clipPath id="lip"><path id="boundary"/></clipPath>
  </defs>
  <g id="tail">
  <path d="M172 284 Q113 300 94 245 Q84 210 89 202 L78 214 Q76 178 45 164 Q53 178 41 201 L35 188 Q10 224 26 268 L14 255 Q17 302 57 327 L40 325 Q93 371 167 330Z"/>
  <path fill="#e39757" stroke="none" d="M145 309 Q80 285 74 237 L69 246 Q66 218 55 205 Q59 233 48 245 L41 233 Q37 262 62 286 L45 279 Q72 313 114 315 L99 308Z"/>
  <path fill="#461b12" stroke="none" d="M42 300 Q79 334 130 321 L110 330 L144 328 Q80 357 42 300"/>
  </g>
  <path d="M170 231 Q120 322 161 368 Q158 379 133 384 C111 390 111 407 133 408 L177 408 Q190 406 194 382 Q197 354 218 357 Q245 355 248 383 Q250 408 267 408 H308 C329 406 322 389 304 385 Q282 380 280 368 Q321 316 270 234Z"/>
  <path fill="url(#cream)" stroke="none" d="M169 244 L160 302 L167 295 Q169 340 209 352 L203 344 Q256 370 272 289 L278 295 L264 246Z"/>
  ${pair(s=>`<g transform="translate(219 0) scale(${s} 1)"><path d="M36 400 Q45 376 74 383 C96 385 113 405 87 407 H51" stroke="none"/><path fill="none" stroke-width="2" d="M87 406 Q87 396 76 391 M74 406 Q73 398 64 393"/></g>`)}
  <g id="body">
  ${pair(s=>`<g transform="translate(220 0) scale(${s} 1)"><g id="arm${s}">
  <path d="M48 164 Q87 161 101 118 L100 102 Q95 88 102 84 Q110 81 114 96 L122 73 Q127 60 134 68 Q137 71 131 90 Q148 69 154 79 Q158 84 141 101 Q160 92 161 102 Q163 109 143 117 Q129 123 126 132 Q110 201 57 221 Q32 190 48 164Z"/>
  <path stroke="none" fill="#d78448" d="M67 179 Q93 168 108 132 Q107 171 80 188 L85 179Z"/>
  <path fill="#6a2c18" stroke-width="1.4" d="M111 108 Q125 94 136 107 Q130 117 118 119Z"/>
  </g></g>`)}
  <path fill="url(#cream)" d="M163 112 L159 189 L220 226 L279 191 L272 114Z"/>
  <path fill="#deae88" stroke="none" d="M166 138 L187 173 L186 162 Q225 185 259 154 L249 173 L269 142Z"/>
  <g stroke="#111947">
  <path fill="url(#vest)" d="M163 155 Q174 172 222 212 L228 249 L185 281 L146 256 Q161 197 151 169Z"/>
  <path fill="url(#vest)" d="M276 155 L208 210 L205 252 L245 282 L293 257 Q276 192 288 167Z"/>
  <path fill="#ff9d00" stroke-width="1.6" d="M242 211 Q261 179 266 192 L272 210Z"/>
  <path fill="#ffda50" stroke="none" d="M248 207 L265 192 L254 207Z"/>
  <path fill="#283698" stroke-width="1.5" d="M237 207 L275 204 L274 212 L239 215Z M154 236 L178 247 L176 251 L153 241Z M261 249 L284 239 L285 244 L263 253Z"/>
  ${[221,244].map(y=>`<circle cx="222" cy="${y}" r="6" fill="url(#vest)" stroke-width="2"/><circle cx="220" cy="${y-2}" r="2" fill="#c2e4ff" stroke="none"/>`).join('')}
  </g>
  <g id="head" transform="translate(220 0)">
  ${pair(s=>`<g transform="scale(${s} 1)"><ellipse cx="64" cy="49" rx="28" ry="33" fill="url(#cream)"/><ellipse cx="68" cy="49" rx="18" ry="23" fill="url(#ear)" stroke="none"/><path d="M56 60 L76 47 L67 46 L74 39 Q60 37 53 46" stroke="none"/></g>`)}
  <path d="M-80 81 Q-71 27 -20 25 L-29 17 L-5 23 L8 12 L6 23 L31 18 L21 26 Q75 31 81 85 Q99 115 68 127 L75 128 Q46 136 23 152 Q0 169 -24 151 L-70 129 L-61 129 Q-98 117 -80 81Z"/>
  <path fill="url(#cream)" stroke="none" d="M-80 88 Q-62 31 -26 45 L-30 40 Q-16 43 0 55 Q18 42 32 41 L27 45 Q63 32 81 90 Q96 113 62 124 L68 126 Q43 135 19 151 Q0 163 -20 150 L-62 126 L-55 125 Q-95 116 -80 88"/>
  <path fill="#56291b" stroke="none" d="M-77 86 Q-58 30 -11 61 L0 65 L11 61 Q59 30 77 86 Q51 117 21 92 Q0 74 -22 94 Q-50 116 -77 86"/>
  <path fill="none" stroke="url(#metal)" stroke-width="6" d="M-15 78 Q0 67 15 78 M-60 79 L-78 76 M60 79 L78 76"/>
  ${pair(s=>`<g transform="translate(${s*35} 79)">
  <g class="eye">
  <ellipse rx="18" ry="20" fill="#fff" stroke-width="2"/>
  <g class="iris"><ellipse cx="${-3*s}" cy="2" rx="14" ry="17" fill="#542e20" stroke-width="1.5"/><circle cx="${-3*s}" cy="1" r="12" fill="#170f13" stroke="none"/>
  <circle cx="${-3*s+5}" cy="-6" r="4.7" fill="white" stroke="none"/><circle cx="${-3*s-5}" cy="6" r="2" fill="white" stroke="none"/></g></g>
  <circle r="25" fill="none" stroke="#20171a" stroke-width="7"/><circle r="25" fill="none" stroke="url(#metal)" stroke-width="4"/>
  <path d="M-19 -11 Q-15 -19 -7 -20" stroke="white" fill="none" stroke-width="2"/>
  <path transform="scale(${s} 1)" fill="none" stroke-width="1.6" d="M19 28 Q43 20 67 25 M21 32 Q48 30 64 41 M19 36 Q39 39 50 50"/>
  </g>`)}
  <path d="M-14 99 C-14 89 14 89 14 99 Q13 106 0 109 Q-12 106 -14 99" fill="#25181b" stroke-width="2"/>
  <ellipse cx="-3" cy="96" rx="7" ry="2" fill="#fff" opacity=".55" stroke="none"/>
  <path id="smile" fill="#46161b"/>
  <g clip-path="url(#lip)" stroke="none"><ellipse id="tongue" rx="20" ry="10" fill="#ff7961"/><rect id="teeth" x="-24" width="48" height="14" rx="6" fill="#fffdf2"/></g>
  </g></g></svg>`;
  const svg=box.querySelector('svg'), get=id=>svg.querySelector('#'+id);
  const move=(id,t)=>get(id).setAttribute('transform',t);
  const phones=N.segments.flatMap(s=>s.pieces.flatMap(w=>w.phonemes));
  // Half width, smile curvature, jaw travel, tooth exposure, tongue lift.
  const rest=[29,10,0,0,0], shapes=[
    [/^(M|B|P)$/, [24,5,0,0,0]], [/^(F|V)$/, [22,4,7,6,0]],
    [/^(W|UW|UH)$/, [11,1,15,0,0]], [/^(AO|OW|OY|R)$/, [16,1,23,3,0]],
    [/^(AA|AH|AE|AW|AY)$/, [28,4,26,5,0]], [/^(IY|IH|EH|EY|ER)$/, [30,6,15,5,0]],
    [/^(L|TH|DH)$/, [24,4,14,4,8]], [/./,[25,5,9,5,1]]
  ];
  const smooth=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x));
  function mouth(ms){
    let a=rest;
    for(const p of phones){
      if(p.startMs>ms+55)break;
      if(p.endMs<ms-55)continue;
      const b=shapes.find(([re])=>re.test(p.p))[1];
      const k=smooth((ms-p.startMs+55)/65)*smooth((p.endMs-ms+55)/65);
      a=a.map((x,i)=>x+(b[i]-x)*k);
    }
    const [w,c,h,t,l]=a,y=119-c*.65;
    const d=h<1?`M${-w} ${y} Q0 ${y+2*c} ${w} ${y}`:`M${-w} ${y} Q0 ${y+2*c} ${w} ${y} C${w*.62} ${y+1.33*(c+h)} ${-w*.62} ${y+1.33*(c+h)} ${-w} ${y}Z`;
    get('smile').setAttribute('fill',h<1?'none':'#46161b');
    get('teeth').parentNode.setAttribute('opacity',h<1?0:1);
    for(const id of ['smile','boundary'])get(id).setAttribute('d',d);
    get('teeth').setAttribute('y',y+c+t-14);
    get('tongue').setAttribute('cy',y+c+h+2-l);
  }
  const poses={welcome:[4,102,5],tip:[105,18,-4],thinking:[108,100,10],encouraging:[38,32,-3],celebration:[0,0,5]};
  function draw(ms){
    let pose=poses.welcome;
    for(const sc of window.PROMO.scenes){
      if(sc.startMs>ms)break;
      if(sc.pose)pose=pose.map((x,i)=>x+(poses[sc.pose][i]-x)*smooth((ms-sc.startMs)/410));
    }
    const [left,right,tilt]=pose,t=ms/1000;
    move('body',`translate(0 ${2*Math.sin(4*t)})`);
    move('tail',`rotate(${5*Math.sin(4*t)} 155 309)`);
    move('head',`translate(220 0) rotate(${tilt+2*Math.sin(5*t)} 0 145)`);
    move('arm-1',`rotate(${left+(ms<2300?9:3)*Math.sin(10*t)} 63 187)`);
    move('arm1',`rotate(${right+5*Math.sin(5*t)} 63 187)`);
    const blink=Math.min(...[1960,4560,7880,10940,14750,16880,20710,22340,25940,28600].map(b=>Math.abs(ms-b)));
    svg.querySelectorAll('.eye').forEach(e=>e.setAttribute('transform',`scale(1 ${.06+.94*smooth(blink/95)})`));
    svg.querySelectorAll('.iris').forEach(e=>e.setAttribute('transform',`translate(${right<90&&right>8?3:0} ${tilt>8?-3:0})`));
    mouth(ms);
  }
  draw(0);
  return {svg,draw};
}};
