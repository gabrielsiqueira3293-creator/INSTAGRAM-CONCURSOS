import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {loadFont} from '@remotion/fonts';
import {Draw, Person, Plate, Snack, FoodMatrix, progress} from './Illustrations';
import question from './questao.json';
import score from '../roteiro.json';

const C = {paper:'#FCF8ED', ink:'#172B50', blue:'#244EB7', pale:'#E6EDF8', muted:'#62718A', gold:'#E5A130'};
const d = question.dados;
loadFont({family:'Study',url:staticFile('fonts/DejaVuSans.ttf'),weight:'400'});
loadFont({family:'Study',url:staticFile('fonts/DejaVuSans-Bold.ttf'),weight:'700'});

const Label: React.FC<{x:number;y:number;children:React.ReactNode;size?:number;color?:string}> =
 ({x,y,children,size=52,color=C.ink}) => <text x={x} y={y} textAnchor="middle" fontFamily="Study" fontSize={size} fontWeight="700" fill={color}>{children}</text>;

const Badge: React.FC<{x:number;y:number;children:React.ReactNode;f:number;width?:number;size?:number}> =
 ({x,y,children,f,width=190,size=88}) => {
  const p=progress(f,0,22);
  return <g transform={`translate(${x} ${y}) scale(${.88+.12*p})`} opacity={p}>
   <rect x={-width/2} y="-92" width={width} height="120" rx="30" fill={C.blue}/>
   <Label x={0} y={0} size={size} color="white">{children}</Label>
  </g>;
 };

const Scene: React.FC<{children:React.ReactNode;party?:boolean;frame?:number}> = ({children,party=false,frame}) => {
 const observed=useCurrentFrame();const f=frame??observed;
 const z=1.035-.035*progress(f,0,65)+.012*progress(f,65,240);
 return <AbsoluteFill style={{background:C.paper,fontFamily:'Study'}}>
  <svg width="1080" height="1920" style={{position:'absolute'}}>
   <circle cx="870" cy="870" r="580" fill="#F7E7C8" opacity=".24"/>
   <circle cx="120" cy="1400" r="370" fill={C.pale} opacity=".26"/>
   <g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
    {party&&<g>
     <Draw d="M80 375Q540 470 1000 375" f={f+30} color="#8CA2C4" width={4}/>
     {Array.from({length:10},(_,i)=><Draw key={i} d={`M${100+i*92} ${389+Math.sin(i/9*Math.PI)*38}l28 63l27 -59Z`} f={f+20} start={i*2} fill={i%2?'#E98669':'#F6C257'} color="#B58651" width={2}/>)}
    </g>}
    {children}
   </g>
  </svg>
  <div style={{position:'absolute',top:245,left:138,fontSize:28,fontWeight:700,letterSpacing:2,color:C.muted}}>QUESTÃO REAL</div>
  <div style={{position:'absolute',top:1515,left:138,fontSize:24,color:C.muted}}>VUNESP · PM-SP · 2023 · Q26</div>
 </AbsoluteFill>;
};

const Hook: React.FC<{frame?:number}> = ({frame}) => {
 const observed=useCurrentFrame();const f=frame??observed;
 return <Scene party frame={f}>
  <Label x={540} y={585} size={66}>Resolve comigo?</Label>
  <Person x={245} y={1350} scale={3.9} f={f+38}/>
  <Plate x={720} y={1110} count={12} scale={1.24} f={f+25}/>
  <Badge x={700} y={795} width={430} f={f-5} size={80}>18 → 24</Badge>
  <g opacity={progress(f,16,20)}><Label x={700} y={1380} size={98} color={C.blue}>?</Label></g>
 </Scene>;
};

const ReadingPlan: React.FC = () => {
 const f=useCurrentFrame();const change=progress(f,130,28);
 return <Scene party>
  <Person x={235} y={1360} scale={3.8} f={f+10}/>
  <Badge x={710-475*change} y={610+85*change} f={f-35}>18</Badge>
  <g opacity={1-change}>
   {Array.from({length:18},(_,i)=><Person key={i} x={478+i%6*82} y={850+Math.floor(i/6)*205} scale={1.18} index={i} f={f-45-i*2.5}/>)}
  </g>
  <Plate x={715} y={1125} count={12} scale={1.28} f={f-130} spacing={7}/>
  <Badge x={715} y={815} f={f-187}>12</Badge>
  <g opacity={progress(f,190,20)}><Label x={715} y={875} size={34} color={C.muted}>por pessoa</Label></g>
 </Scene>;
};

const Order:React.FC<{f:number}> = ({f}) => <g transform="translate(820 590)">
 <Draw d="M-75 18H75M-60 18Q-60 -52 0 -52Q60 -52 60 18M-10 -58H10" f={f} fill="#E7EAF0" color={C.muted} width={5}/>
 <g opacity={progress(f,24,18)} transform="translate(35 0)">
  <rect x="-23" y="-8" width="46" height="39" rx="8" fill={C.blue}/>
  <Draw d="M-13 -7V-20Q0 -40 13 -20V-7" f={f-24} color={C.blue} width={6}/>
 </g>
</g>;

const ReadingArrival:React.FC=()=>{
 const f=useCurrentFrame();
 return <Scene>
  <Badge x={380} y={575} width={430} f={f+30} size={80}>{f<100?'18':'18 → 24'}</Badge>
  <Order f={f-125}/>
  <g opacity={progress(f,160,20)}><Label x={820} y={670} size={29} color={C.muted}>mesma encomenda</Label></g>
  {Array.from({length:24},(_,i)=>{
   const extra=i>=18;const local=extra?f-62-(i-18)*9:f+60;
   return <g key={i} opacity={extra?progress(local,0,16):1} transform={`translate(${extra?80*(1-progress(local,0,28)):0} 0)`}>
    <Person x={204+i%6*135} y={852+Math.floor(i/6)*158} scale={1.02} index={i} f={local+30} cheer={extra}/>
   </g>;
  })}
  {Object.entries(question.questao.alternativas).map(([letter,number],i)=><g key={letter} opacity={progress(f,273+i*15,18)} transform={`translate(${207+i*164} 1420)`}>
   <circle cy="-20" r="61" fill={C.pale}/><Label x={0} y={-32} size={20} color={C.muted}>{letter}</Label><Label x={0} y={15} size={46}>{number}</Label>
  </g>)}
 </Scene>;
};

const Total:React.FC=()=>{
 const f=useCurrentFrame();
 return <Scene>
  <g opacity={progress(f,0,18)}><Label x={540} y={480} size={116}>18 × 12</Label></g>
  <g transform="translate(0 -20)"><FoodMatrix f={f-10}/></g>
  <Draw d="M185 644V625H899V644" f={f-35} color={C.blue} width={4}/>
  <g opacity={progress(f,50,18)}><Label x={540} y={605} size={43} color={C.blue}>18</Label></g>
  <Draw d="M130 702H109V1117H130" f={f-55} color={C.blue} width={4}/>
  <g opacity={progress(f,72,18)}><Label x={70} y={930} size={43} color={C.blue}>12</Label></g>
  <g opacity={progress(f,132,24)}>
   <Draw d="M540 1190V1245M522 1226L540 1245L558 1226" f={f-132} color={C.blue} width={6}/>
   <Badge x={540} y={1400} width={350} size={118} f={f-145}>216</Badge>
  </g>
 </Scene>;
};

// Cada um dos 216 símbolos mantém sua identidade até chegar a um dos 24 pratos.
// O movimento é um diagrama de repartição, sem alterar a quantidade representada.
const Repartition:React.FC<{f:number}>=({f})=>{
 const focus=progress(f,177,43);const focusGroup=8;
 const grid=(g:number)=>({x:200+g%6*136,y:680+Math.floor(g/6)*180});
 const selected=grid(focusGroup);
 return <g>
  {Array.from({length:24},(_,g)=>{
   const at=grid(g);const p=progress(f,38+g*1.5,40);const chosen=g===focusGroup;
   const x=chosen?at.x+(540-at.x)*focus:at.x;
   const y=chosen?at.y+(1020-at.y)*focus:at.y;
   const z=chosen?1+3.45*focus:1;
   return <g key={g} opacity={p*(chosen?1:1-focus)}>
    <Person x={chosen?at.x+(835-at.x)*focus:at.x} y={chosen?at.y-61+(1260-at.y+61)*focus:at.y-61} scale={chosen?.38+.96*focus:.38} f={f+40} index={g}/>
    <g transform={`translate(${x} ${y}) scale(${z})`}><ellipse cy="7" rx="57" ry="41" fill="#102348" opacity=".08"/><ellipse rx="55" ry="39" fill="#FAFCFA" stroke="#8DA7C9" strokeWidth="2"/><ellipse rx="47" ry="32" fill="none" stroke="#D1DFED"/></g>
   </g>;
  })}
  {Array.from({length:d.total},(_,i)=>{
   const group=Math.floor(i/9);const item=i%9;const at=grid(group);const chosen=group===focusGroup;
   const p=progress(f,38+group*1.5,40);
   const sx=190+i%18*41;const sy=680+Math.floor(i/18)*35;
   let tx=at.x+(item%3-1)*23;let ty=at.y+(Math.floor(item/3)-1)*21-2;
   if(chosen){tx+=(540+(item%3-1)*92-tx)*focus;ty+=(1020+(Math.floor(item/3)-1)*84-8-ty)*focus;}
   const scale=.49+(.32-.49)*p+(chosen?1.10*focus:0);
   return <g key={i} opacity={chosen?1:1-focus}><Snack x={sx+(tx-sx)*p} y={sy+(ty-sy)*p-35*Math.sin(p*Math.PI)} f={80} scale={scale} index={i}/></g>;
  })}
  {Array.from({length:3},(_,i)=><g key={i} opacity={progress(f,265+i*17,12)*(1-progress(f,279+i*17,15))}>
   <rect x="401" y={888+i*84} width="278" height="80" rx="30" fill="none" stroke={C.gold} strokeWidth="6"/>
  </g>)}
 </g>;
};

const Share:React.FC=()=>{
 const f=useCurrentFrame();
 return <Scene>
  <Label x={540} y={465} size={104}>216 ÷ 24{f>=216?' = 9':''}</Label>
  <Repartition f={f}/>
  <g opacity={progress(f,225,20)}><Badge x={540} y={1370} f={f-225} width={210} size={104}>9</Badge></g>
 </Scene>;
};

const Comparison:React.FC<{x:number;people:number;snacks:number;f:number;numberOpacity:number}> = ({x,people,snacks,f,numberOpacity}) => <g opacity={progress(f,0,20)}>
 <Badge x={x} y={500} f={f+10} width={165} size={86}>{people}</Badge>
 {Array.from({length:people},(_,i)=><Person key={i} x={x-153+i%6*61} y={700+Math.floor(i/6)*115} scale={.68} index={i} f={f+35-i}/>)}
 <Plate x={x} y={1190} count={snacks} scale={.96} f={f+10}/>
 <g opacity={numberOpacity}><Label x={x} y={1410} size={86} color={C.blue}>{snacks}</Label></g>
</g>;

const Answer:React.FC=()=>{
 const f=useCurrentFrame();
 return <Scene>
  <Comparison x={290} people={18} snacks={12} f={f} numberOpacity={1-progress(f,180,18)}/>
  <Comparison x={790} people={24} snacks={9} f={f-38} numberOpacity={1-progress(f,180,18)}/>
  <Draw d="M485 790H585M563 768L585 790L563 812" f={f-25} color={C.blue} width={6}/>
  <Draw d="M486 1190H584M562 1168L584 1190L562 1212" f={f-50} color={C.blue} width={6}/>
  <g opacity={progress(f,180,20)}>
   <rect x="362" y="1310" width="356" height="146" rx="35" fill={C.blue}/><Label x={540} y={1414} size={91} color="white">B · 9</Label>
   <Draw d="M720 1378L748 1404L800 1342" f={f-198} color="#3B8372" width={10}/>
  </g>
 </Scene>;
};

const End:React.FC=()=>{
 const f=useCurrentFrame();
 return <Scene party>
  <Label x={540} y={620} size={63} color={C.blue}>18 × 12 = 24 × 9</Label>
  <Plate x={540} y={1015} count={9} scale={1.75} f={f+35}/>
  <g opacity={progress(f,30,20)}><Label x={540} y={1415} size={46}>Salve para revisar</Label></g>
 </Scene>;
};

const Transitions:React.FC=()=>{
 const f=useCurrentFrame();
 return <>{score.cenas.slice(1).map(c=>{
  const t=f-c.inicio*30;if(t< -11||t>11)return null;
  const pos=(v:number)=>v<=0?-1200*(1-progress(v,-11,11)):1200*progress(v,0,11);
  return <AbsoluteFill key={c.id}>
   {[2,1,0].map(e=><AbsoluteFill key={e} style={{width:1200,backgroundColor:e?'#A9BADF':C.blue,opacity:e?.2:1,transform:`translateX(${pos(t-e*.4)}px)`}}/>)}
   <svg width="1080" height="1920" style={{position:'absolute',transform:`translateX(${pos(t)}px)`}}><circle cx="540" cy="960" r="205" fill={C.paper}/><Snack x={540} y={945} f={80} scale={6}/></svg>
  </AbsoluteFill>;
 })}</>;
};

export const GraphicVideo:React.FC=()=>{
 const views:Record<string,React.ReactNode>={hook:<Hook/>,plano:<ReadingPlan/>,chegada:<ReadingArrival/>,total:<Total/>,divisao:<Share/>,resposta:<Answer/>,fecho:<End/>};
 return <AbsoluteFill>
  {score.cenas.map(c=><Sequence key={c.id} name={c.id} from={c.inicio*30} durationInFrames={(c.fim-c.inicio)*30}>{views[c.id]}</Sequence>)}
  <Transitions/>
  <Audio volume={Math.SQRT1_2} src={staticFile('audio/mix-A.wav')}/>
 </AbsoluteFill>;
};

export const GraphicCover:React.FC=()=> <Hook frame={65}/>;
