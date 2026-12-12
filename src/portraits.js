// Portraits originaux des commandants (SVG, viewBox 0 0 200 240)
const PORTRAITS=(()=>{
const bg=(id,a,b,c)=>`<defs><radialGradient id="${id}bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs><rect width="200" height="240" fill="url(#${id}bg)"/>`;
const eyes=(x1,x2,y,col,glow)=>`<g fill="${col}"${glow?` style="filter:drop-shadow(0 0 3px ${col})"`:''}><path d="M${x1-7} ${y} q7 -5 14 0 q-7 4 -14 0z"/><path d="M${x2-7} ${y} q7 -5 14 0 q-7 4 -14 0z"/></g><g fill="#111"><circle cx="${x1}" cy="${y-.5}" r="2"/><circle cx="${x2}" cy="${y-.5}" r="2"/></g>`;
const P={};
// PYRA : reine des dragons (feu / acier)
P.pyra=bg('py','#ffb347','#c2401a','#3a0d06')+`
<g fill="#5a1208" opacity=".85"><path d="M100 150 L10 60 Q30 110 20 150 Q50 130 60 160 Q70 140 100 165z"/><path d="M100 150 L190 60 Q170 110 180 150 Q150 130 140 160 Q130 140 100 165z"/></g>
<g stroke="#2a0804" stroke-width="2" fill="none" opacity=".7"><path d="M100 152 L30 85"/><path d="M100 152 L170 85"/><path d="M100 155 L40 130"/><path d="M100 155 L160 130"/></g>
<path d="M40 240 Q45 175 100 165 Q155 175 160 240z" fill="#7a7f8a"/><path d="M55 240 Q62 190 100 182 Q138 190 145 240z" fill="#a8adb8"/>
<path d="M100 186 l10 14 -10 14 -10 -14z" fill="#ff6a1a" stroke="#ffd27a" stroke-width="2"/>
<path d="M78 115 Q76 165 100 172 Q124 165 122 115z" fill="#e7a27a"/>
<path d="M70 120 Q60 70 100 62 Q140 70 130 120 Q128 95 118 88 Q100 100 82 88 Q72 95 70 120z" fill="#8b1a0a"/>
<path d="M70 118 Q58 150 64 175 Q74 150 80 140z" fill="#8b1a0a"/><path d="M130 118 Q142 150 136 175 Q126 150 120 140z" fill="#8b1a0a"/>
<path d="M82 88 Q80 60 62 40 Q78 52 90 78z" fill="#d8d2c4"/><path d="M118 88 Q120 60 138 40 Q122 52 110 78z" fill="#d8d2c4"/>
<path d="M84 78 L90 58 L95 72 L100 52 L105 72 L110 58 L116 78z" fill="#f2c12e" stroke="#7a4a00" stroke-width="1.5"/><circle cx="100" cy="70" r="3" fill="#ff3b1a"/>
${eyes(90,110,128,'#ffcf3a',1)}
<path d="M96 146 q4 3 8 0" stroke="#7a2a1a" stroke-width="2" fill="none"/>
<path d="M84 138 l-6 4 M116 138 l6 4" stroke="#c4501a" stroke-width="2"/>
<g fill="#ffcf3a" opacity=".8"><circle cx="30" cy="40" r="2"/><circle cx="170" cy="30" r="1.5"/><circle cx="160" cy="200" r="2"/><circle cx="25" cy="190" r="1.5"/></g>`;
// VAELIS : gardienne des brumes (eau / glace)
P.vaelis=bg('va','#e8fbff','#5fa8d3','#0c2a4a')+`
<g fill="#fff" opacity=".25"><ellipse cx="40" cy="200" rx="60" ry="14"/><ellipse cx="170" cy="215" rx="55" ry="12"/><ellipse cx="100" cy="230" rx="90" ry="14"/></g>
<path d="M35 240 Q40 170 100 160 Q160 170 165 240z" fill="#1f5f8f"/><path d="M60 240 L100 168 L140 240z" fill="#d9f3ff" opacity=".9"/>
<path d="M75 105 Q62 170 50 200 Q75 185 85 165z M125 105 Q138 170 150 200 Q125 185 115 165z" fill="#e8f6ff"/>
<path d="M80 110 Q78 160 100 167 Q122 160 120 110z" fill="#cfe3f0"/>
<path d="M74 118 Q70 75 100 70 Q130 75 126 118 Q120 92 100 90 Q80 92 74 118z" fill="#f4fbff"/>
<g fill="#bdf0ff" stroke="#fff" stroke-width="1"><path d="M100 40 l6 32 -6 6 -6 -6z"/><path d="M80 52 l10 24 -6 3z"/><path d="M120 52 l-10 24 6 3z"/><path d="M65 66 l18 14 -4 4z"/><path d="M135 66 l-18 14 4 4z"/></g>
${eyes(90,110,124,'#7fe7ff',1)}
<path d="M95 145 q5 2 10 0" stroke="#6a8aa0" stroke-width="2" fill="none"/>
<g stroke="#fff" stroke-width="1.5" opacity=".9"><path d="M30 60 v16 M22 68 h16 M24 62 l12 12 M36 62 l-12 12"/><path d="M168 110 v12 M162 116 h12 M164 112 l8 8 M172 112 l-8 8"/></g>`;
// BORAK : bouclier de l'aube (terre / lumière)
P.borak=bg('bo','#fff4c2','#d9a441','#3b2a12')+`
<g stroke="#fff6c8" stroke-width="3" opacity=".5">${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return`<line x1="${100+Math.cos(a)*55}" y1="${95+Math.sin(a)*55}" x2="${100+Math.cos(a)*100}" y2="${95+Math.sin(a)*100}"/>`}).join('')}</g>
<path d="M20 240 Q25 160 100 150 Q175 160 180 240z" fill="#6b4a2a"/>
<ellipse cx="45" cy="165" rx="30" ry="20" fill="#b8b8c0" stroke="#6b6b75" stroke-width="2"/><ellipse cx="155" cy="165" rx="30" ry="20" fill="#b8b8c0" stroke="#6b6b75" stroke-width="2"/>
<path d="M82 112 Q80 150 100 156 Q120 150 118 112z" fill="#b97f55"/>
<path d="M84 140 Q100 168 116 140 Q112 160 100 164 Q88 160 84 140z" fill="#5a3a22"/>
<path d="M70 120 Q66 70 100 62 Q134 70 130 120 L122 120 Q120 100 100 98 Q80 100 78 120z" fill="#c9c9d2" stroke="#6b6b75" stroke-width="2"/>
<path d="M97 60 h6 v42 h-6z" fill="#f2c94c"/>
${eyes(91,109,122,'#fff',0)}
<path d="M88 112 h8 M104 112 h8" stroke="#3a2a1a" stroke-width="3"/>
<path d="M60 175 Q100 160 140 175 L134 225 Q100 250 66 225z" fill="#e8d9a8" stroke="#7a5a20" stroke-width="3"/>
<circle cx="100" cy="200" r="13" fill="#f2c94c" stroke="#a87a1a" stroke-width="2"/>
<g stroke="#a87a1a" stroke-width="2.5">${[...Array(8)].map((_,i)=>{const a=i*Math.PI/4;return`<line x1="${100+Math.cos(a)*16}" y1="${200+Math.sin(a)*16}" x2="${100+Math.cos(a)*24}" y2="${200+Math.sin(a)*24}"/>`}).join('')}</g>
<path d="M66 225 Q100 250 134 225 L130 240 H70z" fill="#5c8a3a"/>`;
// SYLFE : reine des orages (vent / électrique)
P.sylfe=bg('sy','#f4f0ff','#8a7fd6','#1c1840')+`
<g fill="none" stroke="#dfe7ff" stroke-width="3" opacity=".55"><path d="M10 90 Q60 60 90 90 Q120 120 190 80"/><path d="M5 140 Q50 110 80 135"/><path d="M120 150 Q160 130 195 150"/></g>
<path d="M60 70 Q40 30 75 15 Q70 45 90 55z M140 70 Q160 30 125 15 Q130 45 110 55z M100 50 Q95 20 110 5 Q108 30 116 48z" fill="#cfd8ff" opacity=".9"/>
<path d="M68 110 Q40 140 20 120 Q45 160 70 150z M132 110 Q160 140 180 120 Q155 160 130 150z" fill="#e6ebff" opacity=".8"/>
<path d="M50 240 Q55 175 100 165 Q145 175 150 240z" fill="#5a52a8"/>
<path d="M80 108 Q78 158 100 166 Q122 158 120 108z" fill="#dcd8f5"/>
<path d="M70 118 Q62 60 100 56 Q138 60 130 118 Q126 88 100 84 Q74 88 70 118z" fill="#f2f4ff"/>
${eyes(90,110,122,'#fff35a',1)}
<path d="M95 144 q5 3 10 0" stroke="#6a62a8" stroke-width="2" fill="none"/>
<g fill="#fff35a" stroke="#c9a400" stroke-width="1" style="filter:drop-shadow(0 0 4px #fff35a)"><path d="M30 20 l-12 28 h10 l-6 22 18 -30 h-10 l8 -20z"/><path d="M170 30 l-10 24 h9 l-5 20 16 -27 h-9 l7 -17z"/><path d="M104 190 l-8 18 h7 l-4 14 12 -20 h-7 l5 -12z"/></g>`;
// ZEPHINE : alchimiste du chaos (eau / chaos)
P.zephine=bg('ze','#d9fff4','#3f9e9a','#1a1030')+`
<g fill="#fff" opacity=".35"><circle cx="150" cy="70" r="14"/><circle cx="162" cy="48" r="10"/><circle cx="148" cy="30" r="7"/><circle cx="40" cy="60" r="9"/><circle cx="30" cy="40" r="6"/></g>
<g stroke="#7a5a30" stroke-width="3" fill="#b88a4a"><circle cx="28" cy="190" r="16"/><circle cx="172" cy="200" r="12"/></g><g stroke="#5a3a1a" stroke-width="2" fill="none"><circle cx="28" cy="190" r="7"/><circle cx="172" cy="200" r="5"/></g>
<path d="M40 240 Q45 170 100 162 Q155 170 160 240z" fill="#3a2a5a"/><path d="M85 170 L100 240 L115 170z" fill="#c9b07a"/>
<path d="M80 108 Q78 156 100 164 Q122 156 120 108z" fill="#f0c9a8"/>
<path d="M68 125 Q58 70 100 62 Q142 70 132 125 Q140 160 128 175 Q124 130 118 100 Q100 92 82 100 Q76 130 72 175 Q60 160 68 125z" fill="#2b1a4a"/>
<path d="M66 102 H134" stroke="#5a3a1a" stroke-width="6"/>
<g stroke="#c9963a" stroke-width="3" fill="#7fffd4" opacity=".95"><circle cx="88" cy="100" r="9"/><circle cx="112" cy="100" r="9"/></g>
${eyes(90,110,124,'#b07aff',1)}
<path d="M94 146 q6 -3 12 0" stroke="#8a4a5a" stroke-width="2" fill="none"/>
<path d="M140 170 h12 v14 l14 30 q3 10 -8 10 h-24 q-11 0 -8 -10 l14 -30z" fill="#c78bff" opacity=".85" stroke="#fff" stroke-width="2"/>
<path d="M132 210 q14 -6 32 0 l2 4 q-2 10 -10 10 h-16 q-10 0 -8 -10z" fill="#ff5ad7" opacity=".85"/>
<g fill="#fff" opacity=".7"><circle cx="146" cy="160" r="5"/><circle cx="152" cy="146" r="4"/><circle cx="144" cy="134" r="3"/></g>`;
// MORVAK : seigneur de la meute (terre / ténèbres)
P.morvak=bg('mo','#9a8ab0','#3a2a4a','#0a0610')+`
<circle cx="150" cy="55" r="28" fill="#e8e4d0" opacity=".9"/><circle cx="142" cy="50" r="5" fill="#cfc9b0"/><circle cx="158" cy="64" r="4" fill="#cfc9b0"/>
<g fill="#120a18"><path d="M0 240 V190 L15 175 L25 185 L30 160 L42 182 L55 170 L60 200 V240z"/><path d="M200 240 V195 L185 178 L178 188 L170 165 L160 186 L150 176 L146 205 V240z"/></g>
<path d="M30 240 Q35 165 100 155 Q165 165 170 240z" fill="#4a3a2a"/>
<path d="M30 175 Q60 150 100 160 Q140 150 170 175 Q150 168 140 178 Q120 165 100 172 Q80 165 60 178 Q50 168 30 175z" fill="#6b5a48"/>
<g fill="#e8e0c8" stroke="#6b5a48" stroke-width="1">${[60,75,90,110,125,140].map((x,i)=>`<path d="M${x} ${180+(i%2)*4} l4 12 l4 -12z"/>`).join('')}</g>
<path d="M80 105 Q78 150 100 158 Q122 150 120 105z" fill="#9a8478"/>
<path d="M64 120 Q56 60 100 50 Q144 60 136 120 Q132 90 100 86 Q68 90 64 120z" fill="#5a4a44"/>
<path d="M66 70 L52 30 L80 56z M134 70 L148 30 L120 56z" fill="#5a4a44"/><path d="M68 62 L58 38 L76 54z M132 62 L142 38 L124 54z" fill="#2a1a20"/>
<path d="M70 66 Q100 40 130 66 Q100 58 70 66z" fill="#6b5a50"/>
${eyes(90,110,118,'#b6ff3a',1)}
<path d="M92 142 l4 6 4 -6 4 6 4 -6" stroke="#2a1a20" stroke-width="2" fill="none"/>
<path d="M86 128 l-8 22 M114 128 l8 22" stroke="#3a2a30" stroke-width="2"/>`;
// ILYRA : tisseuse d'arcanes (vent / chaos)
P.ilyra=bg('il','#ffe8ff','#9a4ad6','#160a2a')+`
<g fill="none" stroke="#ffd6ff" stroke-width="2" opacity=".7"><circle cx="100" cy="110" r="78"/><circle cx="100" cy="110" r="68" stroke-dasharray="4 6"/></g>
<g fill="#ffe0ff" font-family="serif" font-size="16" opacity=".9"><text x="18" y="70">ᚠ</text><text x="168" y="60">✶</text><text x="22" y="160">◈</text><text x="170" y="150">ᛟ</text></g>
<path d="M40 240 Q45 170 100 160 Q155 170 160 240z" fill="#3a1a6a"/>
<path d="M100 40 Q60 80 52 175 Q75 160 82 120 Q100 70 118 120 Q125 160 148 175 Q140 80 100 40z" fill="#5a2a9a"/>
<path d="M100 20 L70 80 Q100 70 130 80z" fill="#5a2a9a"/><circle cx="100" cy="22" r="4" fill="#ffd6ff"/>
<path d="M82 106 Q80 152 100 160 Q120 152 118 106z" fill="#f2d2c8"/>
<path d="M78 112 Q78 88 100 86 Q122 88 122 112 Q114 96 100 96 Q86 96 78 112z" fill="#e6e6ff"/>
${eyes(91,109,122,'#ff7af2',1)}
<path d="M95 143 q5 3 10 0" stroke="#9a4a7a" stroke-width="2" fill="none"/>
<path d="M60 200 L100 190 L140 200 L140 222 L100 214 L60 222z" fill="#efe2c8" stroke="#7a5a3a" stroke-width="2"/><path d="M100 190 V214" stroke="#7a5a3a" stroke-width="2"/>
<g style="filter:drop-shadow(0 0 5px #ff7af2)"><circle cx="100" cy="182" r="7" fill="#ffb0ff"/><path d="M100 168 v-8 M88 176 l-6 -5 M112 176 l6 -5" stroke="#ffb0ff" stroke-width="2"/></g>`;
for(const k in P)P[k]=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240">${P[k]}</svg>`;
return P})();
if(typeof module!=='undefined')module.exports=PORTRAITS;
