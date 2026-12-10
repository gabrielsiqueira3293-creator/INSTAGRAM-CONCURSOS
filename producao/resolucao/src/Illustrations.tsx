import React from 'react';
import {Easing, interpolate} from 'remotion';

export const ease = Easing.bezier(.22,1,.36,1);
export const progress=(f:number,start=0,duration=20)=>interpolate(f,[start,start+duration],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:ease});
const ink='#15274A';
export const Draw:React.FC<{d:string;f:number;start?:number;duration?:number;color?:string;width?:number;fill?:string}> = ({d,f,start=0,duration=25,color=ink,width=5,fill='none'}) => {
 const p=progress(f,start,duration);
 return <path d={d} fill={fill} fillOpacity={fill==='none'?0:progress(f,start+duration*.6,duration*.4)} stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1-p}/>;
};

export const Person:React.FC<{x:number;y:number;f:number;index?:number;scale?:number;shirt?:string;cheer?:boolean}> = ({x,y,f,index=0,scale=1,shirt,cheer=false}) => {
 const skins=['#EAB58E','#985D43','#D89469','#BA7D57'];
 const colors=['#2F78C4','#E87453','#805CB2','#439989','#E6AC36','#547DA5'];
 const skin=skins[index%4];const s=shirt||colors[index%6];
 const sway=Math.sin(Math.max(f,0)/19+index)*1.3;
 return <g transform={`translate(${x} ${y}) scale(${scale})`}>
  <ellipse cx="0" cy="0" rx="31" ry="5" fill={ink} opacity={.12*progress(f,0,15)}/>
  <Draw d="M-31 2H32" f={f} duration={12} width={3} color="#B7C6D4"/>
  <g transform={`rotate(${sway},0,-55)`}>
   <Draw d="M-15 -42L-18 -8L-30 -5L-29 0H-9L0 -40L9 0H29L30 -5L18 -8L15 -42Z" f={f} start={8} fill="#243A5B" width={3}/>
   <Draw d="M-18 -84Q0 -91 18 -84L24 -45Q0 -33 -24 -45Z" f={f} start={5} fill={s} width={3}/>
   <Draw d={cheer?'M-19 -77L-34 -96L-36 -112':'M-19 -77L-29 -58L-25 -38'} f={f} start={10} width={10} color={skin}/>
   <Draw d={cheer?'M19 -77L34 -96L36 -112':'M19 -77L29 -58L25 -38'} f={f} start={12} width={10} color={skin}/>
   <Draw d="M-6 -90V-82H6V-90" f={f} fill={skin} color={skin} width={4}/>
   <Draw d="M-22 -111C-23 -139 23 -139 22 -111L19 -100Q0 -83 -19 -100Z" f={f} fill={skin} width={3}/>
   <Draw d="M-22 -115Q-23 -145 8 -136Q24 -137 25 -114Q11 -116 8 -126Q-4 -114 -22 -115Z" f={f} start={3} fill={index%3===1?'#3A2630':'#322A32'} width={2}/>
   <g opacity={progress(f,15,12)}>
    <circle cx="-8" cy="-110" r="2.4" fill={ink}/><circle cx="8" cy="-110" r="2.4" fill={ink}/>
    <path d="M-7 -101Q0 -96 7 -101" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round"/>
   </g>
  </g>
 </g>;
};

export const Snack:React.FC<{x:number;y:number;f:number;scale?:number;index?:number}> = ({x,y,f,scale=1,index=0}) => <g transform={`translate(${x} ${y}) scale(${scale})`}>
 <ellipse cx="0" cy="16" rx="16" ry="4" fill="#8C5C2E" opacity={progress(f,8,12)*.16}/>
 <Draw d="M0 -19C-3 -7 -18 2 -17 10C-17 24 17 24 17 10C18 1 4 -7 0 -19Z" f={f} start={0} duration={20} color="#975A2A" width={2.7} fill={index%3===0?'#FFD378':'#F8BA57'}/>
 <path d="M-8 7Q-11 12 -6 15" fill="none" stroke="#FFE6AC" strokeWidth="3" strokeLinecap="round" opacity={progress(f,15,10)}/>
</g>;

export const Plate:React.FC<{x:number;y:number;f:number;count:number;scale?:number;spacing?:number;empty?:boolean}> = ({x,y,f,count,scale=1,spacing=3,empty=false}) => {
 const cols=count===12?4:3;const rows=Math.ceil(count/cols);
 return <g transform={`translate(${x} ${y}) scale(${scale})`}>
  <ellipse cy="35" rx="196" ry="133" fill="#14264B" opacity={.11*progress(f,0,15)}/>
  <Draw d="M-192 -8C-192 -172 192 -172 192 -8C192 154 -192 154 -192 -8Z" f={f} duration={34} fill="#F8F8F0" width={5}/>
  <Draw d="M-160 -8C-160 -139 160 -139 160 -8C160 119 -160 119 -160 -8Z" f={f} start={5} duration={30} color="#A6BDD7" width={2}/>
  {!empty&&Array.from({length:count},(_,i)=><Snack key={i} x={(i%cols-(cols-1)/2)*69} y={(Math.floor(i/cols)-(rows-1)/2)*64-9} f={f-16-i*spacing} scale={1.18} index={i}/>)}
 </g>;
};

export const Guests:React.FC<{f:number;count:number;extra?:boolean}> = ({f,count,extra=false}) => <g>
 {Array.from({length:count},(_,i)=>{const local=extra&&i>=18?f-80-(i-18)*10:f-i*1.7;const x=177+(i%6)*144;const y=735+Math.floor(i/6)*151;return <g key={i} transform={`translate(${extra&&i>=18?96*(1-progress(local,0,26)):0} 0)`} opacity={progress(local,0,12)}><Person x={x} y={y} scale={.87} index={i} f={extra&&i>=18?local+40:local} cheer={extra&&i>=18}/></g>;})}
</g>;

export const Party:React.FC<{f:number}> = ({f}) => <g>
 <Draw d="M120 570Q540 655 960 570" f={f} duration={40} width={3} color="#6683B3"/>
 {Array.from({length:9},(_,i)=><Draw key={i} d={`M${175+i*90} ${591+Math.sin(i/8*Math.PI)*27}l24 51l24 -49Z`} f={f} start={6+i*2} fill={i%2?'#E98669':'#F6C257'} width={2} color="#997653"/>)}
 <Draw d="M80 1218H1000" f={f} duration={40} color="#AFC1D6" width={4}/>
</g>;

export const FoodMatrix:React.FC<{f:number}> = ({f}) => <g>
 <Draw d="M150 716Q150 685 180 685H900Q930 685 930 716V1130Q930 1160 900 1160H180Q150 1160 150 1130Z" f={f} duration={30} fill="#E5D7B7" color="#AA9470" width={5}/>
 <Draw d="M169 707H910V1137H169Z" f={f} start={12} duration={35} fill="#FBF3DE" color="#C6B28D" width={2}/>
 {Array.from({length:216},(_,i)=>{const row=Math.floor(i/18);return <Snack key={i} x={190+(i%18)*41} y={737+row*35} scale={.49} index={i} f={f-(row<10?15+row*7+(i%18)*.45:123+(row-10)*13+(i%18)*.45)}/>;})}
</g>;

// Diagrama: cada símbolo percorre uma seta até sua posição no prato.
export const Distribution:React.FC<{f:number}> = ({f}) => <g>
 <Draw d="M190 825Q290 830 357 910" f={f-10} width={4} color="#9DB2CC"/>
 {Array.from({length:9},(_,i)=>{const p=progress(f,28+i*12,34);const tx=540+(i%3-1)*69*1.34;const ty=1001+(Math.floor(i/3)-1)*64*1.34-9*1.34;return <g key={i} opacity={progress(f,25+i*12,8)}><Snack x={190+(tx-190)*p} y={825+(ty-825)*p-65*Math.sin(Math.PI*p)} f={80} scale={.5+1.08*p} index={i}/></g>;})}
 {Array.from({length:3},(_,i)=>{const p=progress(f,245+i*17,20);return <g key={i} opacity={p*(1-progress(f,262+i*17,20))}><rect x="405" y={860+i*86} width="270" height="79" rx="32" fill="none" stroke="#E5A130" strokeWidth="6"/></g>;})}
</g>;

export const Handline:React.FC<{f:number;x:number;y:number;width:number;color?:string}> = ({f,x,y,width,color='#E8AA39'}) => <Draw d={`M${x} ${y}Q${x+width*.38} ${y-7} ${x+width} ${y-2}`} f={f} duration={17} color={color} width={9}/>;
