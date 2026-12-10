import React,{createContext,useContext} from 'react';
import {AbsoluteFill,Sequence,interpolate,useCurrentFrame,useVideoConfig,staticFile} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {Audio} from '@remotion/media';
import {Draw,Person,Plate,Guests,Party,FoodMatrix,Handline,Distribution,Snack,ease,progress} from './Illustrations';
import source from './questao.json';
import timings from './captions.json';
import score from '../roteiro.json';
const Variant=createContext('A');

const {dados:d}=source;
const Canvas:React.FC<{children:React.ReactNode}>=({children})=>{const f=useCurrentFrame();const z=1.045-.045*progress(f,0,65)+.018*progress(f,65,210);return <svg width="1080" height="1920" style={{position:'absolute',inset:0,transform:`scale(${z}) translateY(${-7*progress(f,85,180)}px)`,transformOrigin:'540px 910px'}}>{children}</svg>;};
loadFont({family:'Study',url:staticFile('fonts/DejaVuSans.ttf'),weight:'400'});
loadFont({family:'Study',url:staticFile('fonts/DejaVuSans-Bold.ttf'),weight:'700'});
const C={ink:'#172B50',blue:'#244EB7',paper:'#FCF8ED',accent:'#E5A130',muted:'#62718A'};
export type Props={variant:string;hookOnly:boolean};

const Reveal:React.FC<{children:React.ReactNode;start?:number;style?:React.CSSProperties}> = ({children,start=0,style})=>{
 const f=useCurrentFrame();
 return <div style={{opacity:progress(f,start,16),translate:`0 ${interpolate(f,[start,start+22],[24,0],{easing:ease,extrapolateLeft:'clamp',extrapolateRight:'clamp'})}px`,...style}}>{children}</div>;
};

const Speech:React.FC<{step:string;fallback:string}>=({step,fallback})=>{
 const f=useCurrentFrame();const variant=useContext(Variant);
 const keys:Record<string,string>={'QUESTÃO REAL':'hook','01 / LEIA':'plano','03 / MULTIPLIQUE':'total','02 / LEIA':'chegada','04 / DIVIDA':'divisao','05 / CONFIRA':'resposta','RESOLVA COMIGO':'fecho'};
 const data=(timings as Record<string,Record<string,{text:string;start:number;end:number}[]>>)[variant]?.[keys[step]];
 if(!data)return <>{fallback}</>;
 const now=f/30;let index=data.findIndex(w=>now<w.end);if(index<0)index=data.length-1;
 // Blocos curtos; cada palavra é marcada pelo alinhamento da síntese.
 const blocks:{begin:number;words:typeof data}[]=[];
 for(let at=0;at<data.length;){const begin=at;let length=0;const words:typeof data=[];
  while(at<data.length&&words.length<4&&(words.length===0||length+data[at].text.length+1<=34)){length+=data[at].text.length+1;words.push(data[at++]);}
  blocks.push({begin,words});
 }
 const {begin,words}=blocks.find(b=>index>=b.begin&&index<b.begin+b.words.length)??blocks[blocks.length-1];
 return <>{words.map((w,i)=>{const p=progress(f,w.start*30,5);const active=now>=w.start&&now<=w.end+.08;return <span key={begin+i} style={{display:'inline-block',whiteSpace:'pre',color:active?C.blue:C.ink,opacity:now<w.start?.42:1,transform:`translateY(${8*(1-p)}px)`,textShadow:active?'0 0 12px #244EB718':'none'}}>{w.text}{i<words.length-1?' ':''}</span>;})}</>;
};

const Frame:React.FC<{children:React.ReactNode;step:string;heading:React.ReactNode;sub?:string;caption?:string}> = ({children,step,heading,sub,caption})=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{backgroundColor:C.paper,fontFamily:'Study',color:C.ink}}>
  <svg width="1080" height="1920" style={{position:'absolute',inset:0}}>
   <defs><pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#738AB0" strokeWidth=".7" opacity=".12"/></pattern></defs>
   <rect width="1080" height="1920" fill="url(#grid)"/>
   <path d="M85 0V1920" stroke="#D89274" strokeWidth="2" opacity=".25"/>
   <path d="M1000 0V1920" stroke="#D89274" strokeWidth="2" opacity=".1"/>
   <circle cx="1000" cy="170" r="250" fill="#E8BD56" opacity=".045"/>
  </svg>
  <div style={{position:'absolute',left:132,top:217,right:132,fontSize:27,fontWeight:700,letterSpacing:2,color:C.blue,display:'flex',justifyContent:'space-between'}}><span>MATEMÁTICA DESENHADA</span><span>{step}</span></div>
  <Reveal start={step==='QUESTÃO REAL'?-24:0} style={{position:'absolute',left:130,top:297,right:130,fontSize:80,fontWeight:700,lineHeight:1.12,letterSpacing:-3}}>{heading}</Reveal>
  {sub&&<Reveal start={10} style={{position:'absolute',left:132,top:500,right:132,fontSize:34,lineHeight:1.35,color:C.muted}}>{sub}</Reveal>}
  {children}
  {caption&&<Reveal start={18} style={{position:'absolute',left:132,top:1290,width:816,fontSize:42,fontWeight:700,lineHeight:1.35,padding:'25px 26px',borderLeft:`7px solid ${C.accent}`,backgroundColor:'#F0E9D7',boxSizing:'border-box',minHeight:166}}><Speech step={step} fallback={caption}/></Reveal>}
  <div style={{position:'absolute',left:132,right:132,top:1491,fontSize:23,color:C.muted,lineHeight:1.4}}>VUNESP · PM-SP · 17/09/2023 · QUESTÃO 26<br/>Resolução independente · gabarito definitivo: versão 1</div>
  <div style={{position:'absolute',height:5,backgroundColor:C.blue,left:132,top:1591,width:816*progress(f,0,220),opacity:.2}}/>
 </AbsoluteFill>;
};

const Hook:React.FC<{variant:string;frame?:number}> = ({variant,frame})=>{
 const observed=useCurrentFrame();const f=frame??observed;
 const main=variant==='B'?<>A festa lotou.<br/>A comida, <span style={{color:C.blue}}>não.</span></>:variant==='C'?<>Mais convidados.<br/>Dá <span style={{color:C.blue}}>pra todo mundo?</span></>:<>Vamos resolver<br/>essa <span style={{color:C.blue}}>questão<br/>de concurso?</span></>;
 return <Frame step="QUESTÃO REAL" heading={main} caption="A mesma comida. Mais gente para dividir.">
  <Canvas>
   <Party f={f+20}/>
   <Person x={238} y={1175} scale={2.8} f={f+25} index={0} shirt="#2F78C4"/>
   <Plate x={688} y={998} count={12} scale={1.02} f={f+25}/>
   <g opacity={progress(f,6,15)}><rect x="546" y="626" width="326" height="103" rx="22" fill={C.blue}/><text x="709" y="696" textAnchor="middle" fill="white" fontSize="59" fontFamily="Study" fontWeight="700">{d.previstos} → {d.presentes}</text></g>
   <Handline f={f-22} x={545} y={746} width={320}/>
  </Canvas>
 </Frame>;
};

const Plan:React.FC=()=>{
 const f=useCurrentFrame();
 return <Frame step="01 / LEIA" heading={<>Leia a questão.<br/><span style={{color:C.blue}}>Imagine a festa.</span></>} sub="18 pessoas previstas. 12 salgadinhos por pessoa." caption="Primeiro, descubra quanto foi encomendado.">
  <Canvas>
   <Party f={f}/><Person x={254} y={1182} scale={2.8} f={f} shirt="#2F78C4"/><g opacity={1-progress(f,130,20)} transform="translate(427 420) scale(.48)"><Guests f={f-30} count={18}/></g><Plate x={710} y={967} f={f-130} count={d.porPessoaInicial} spacing={8} scale={1.05}/>
   <g opacity={progress(f,185,18)}><text x="715" y="690" textAnchor="middle" fill={C.blue} fontSize="56" fontWeight="700">{d.porPessoaInicial} por pessoa</text><Draw d="M714 720V796M701 783L714 796L727 783" f={f-185} color={C.blue} width={5}/></g>
   <g opacity={progress(f,70,20)}><rect x="137" y="1158" width="231" height="64" rx="10" fill={C.blue}/><text x="252" y="1203" textAnchor="middle" fill="white" fontSize="33" fontWeight="700">GERSON</text></g>
  </Canvas>
 </Frame>;
};

const Total:React.FC=()=>{
 const f=useCurrentFrame();
 return <Frame step="03 / MULTIPLIQUE" heading={<>Quanto tinha<br/><span style={{color:C.blue}}>na bandeja?</span></>} caption="18 pessoas × 12 salgadinhos = 216 no total.">
  <Canvas>
   <g opacity={progress(f,0,18)}><text x="540" y="603" textAnchor="middle" fontFamily="Study" fontSize="68" fontWeight="700">{d.previstos} × {d.porPessoaInicial} = <tspan fill={C.blue}>{f>145?d.total:'…'}</tspan></text></g>
   <g opacity={progress(f,40,15)}><text x="540" y="675" textAnchor="middle" fontFamily="Study" fontSize="39" fill={C.muted}>18 × 10 = 180　　 18 × 2 = 36</text></g><g transform="translate(54 110) scale(.9)"><FoodMatrix f={f-10}/></g>
   <g opacity={progress(f,160,18)}><rect x="322" y="1185" width="436" height="74" rx="15" fill={C.blue}/><text x="540" y="1229" textAnchor="middle" fill="white" fontSize="37" fontWeight="700">TOTAL FIXO: {d.total}</text></g>
  </Canvas>
 </Frame>;
};

const Arrival:React.FC=()=>{
 const f=useCurrentFrame();const n=Math.round(interpolate(f,[24,60],[d.previstos,d.presentes],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}));
 return <Frame step="02 / LEIA" heading={<>Só que chegaram<br/><span style={{color:C.blue}}>{d.presentes} convidados.</span></>} sub="De fato, estiveram na festa 24 pessoas." caption="A quantidade de comida não aumentou.">
  <Canvas>
   <g transform="translate(54 40) scale(.9)"><Guests f={f} count={d.presentes} extra/></g>
   <g opacity={progress(f,145,20)}><path d="M120 1180H960" stroke="#9BB2C9" strokeWidth="4"/><text x="540" y="1178" textAnchor="middle" fill={C.blue} fontFamily="Study" fontSize="45" fontWeight="700">{d.presentes} pessoas · a mesma encomenda</text></g>
   {['A) 10','B) 9','C) 8','D) 7','E) 6'].map((label,i)=><g key={label} opacity={progress(f,273+i*15,18)} transform={`translate(0 ${14*(1-progress(f,273+i*15,18))})`}><rect x={133+i*164} y="1203" width="153" height="65" rx="16" fill="#EEE6D3"/><text x={209+i*164} y="1249" textAnchor="middle" fontSize="36" fontWeight="700" fill={C.ink}>{label}</text></g>)}
  </Canvas>
 </Frame>;
};

const Share:React.FC=()=>{
 const f=useCurrentFrame();
 return <Frame step="04 / DIVIDA" heading={<>Agora, é dividir<br/><span style={{color:C.blue}}>entre todo mundo.</span></>} sub="O total de salgadinhos dividido pelo total de pessoas." caption="216 ÷ 24 = 9 salgadinhos para cada pessoa.">
  <Canvas>
   <g opacity={progress(f,0,20)}><text x="540" y="675" textAnchor="middle" fontFamily="Study" fontSize="93" fontWeight="700">{d.total} ÷ {d.presentes} = <tspan fill={C.blue}>{f>216?d.porPessoaFinal:'…'}</tspan></text></g>
   <Handline f={f-216} x={793} y={706} width={71}/>
   <Plate x={540} y={1001} count={d.porPessoaFinal} scale={1.34} f={f-15} empty/><Distribution f={f-30}/><g opacity={progress(f,250,18)}><text x="540" y="760" textAnchor="middle" fontSize="40" fill={C.muted} fontFamily="Study">24 × 9 = 216</text></g>
   <g opacity={progress(f,278,18)}><text x="540" y="1231" textAnchor="middle" fontFamily="Study" fontSize="39" fill={C.muted}>3 fileiras de 3 = {d.porPessoaFinal}</text></g>
  </Canvas>
 </Frame>;
};

const Answer:React.FC=()=>{
 const f=useCurrentFrame();
 return <Frame step="05 / CONFIRA" heading={<>Mais pessoas.<br/><span style={{color:C.blue}}>Menos para cada.</span></>} caption="Essa é a ideia da proporcionalidade inversa.">
  <Canvas>
   <Draw d="M154 660H926V1146H154Z" f={f} duration={30} fill="#F1EAD7" color="#D7C9A6" width={3}/>
   <g opacity={progress(f,15,20)} fontFamily="Study"><text x="330" y="745" textAnchor="middle" fontSize="32" fill={C.muted}>PESSOAS</text><text x="745" y="745" textAnchor="middle" fontSize="32" fill={C.muted} opacity={progress(f,37,18)}>POR PESSOA</text><text x="330" y="843" textAnchor="middle" fontSize="79" fontWeight="700">{d.previstos} → {d.presentes}</text><text x="745" y="843" textAnchor="middle" fontSize="79" fontWeight="700" opacity={progress(f,43,18)}>{d.porPessoaInicial} → {d.porPessoaFinal}</text></g>
   <g opacity={progress(f,180,18)}><rect x="257" y="949" width="566" height="133" rx="24" fill={C.blue}/><text x="540" y="1036" fontFamily="Study" textAnchor="middle" fill="white" fontSize="59" fontWeight="700">B) {d.porPessoaFinal} salgadinhos</text></g>
   <Draw d="M432 1190L461 1220L523 1156" f={f-196} color="#3B8372" width={11}/><text x="553" y="1209" fontFamily="Study" fontSize="32" fill="#3B8372" opacity={progress(f,199,16)}>GABARITO CONFERIDO</text>
  </Canvas>
 </Frame>;
};

const End:React.FC=()=>{
 const f=useCurrentFrame();
 return <Frame step="RESOLVA COMIGO" heading={<>O segredo é<br/><span style={{color:C.blue}}>preservar o total.</span></>} caption="Salve para revisar. A próxima questão vem aí.">
  <Canvas>
   <Plate x={540} y={978} count={d.porPessoaFinal} scale={1.2} f={f+30}/>
   <text x="540" y="674" fontFamily="Study" textAnchor="middle" fill={C.blue} fontSize="68" fontWeight="700">18 × 12 = 24 × 9</text>
   <Handline f={f-10} x={205} y={710} width={670}/>
  </Canvas>
 </Frame>;
};

const Wipes:React.FC=()=>{
 const f=useCurrentFrame();
 const boundaries=score.cenas.slice(1).map(c=>c.inicio*30);
 return <>{boundaries.map(b=>{const t=f-b;if(t< -14||t>14)return null;
 const position=(v:number)=>v<=0?interpolate(v,[-14,0],[-1200,0],{easing:ease,extrapolateLeft:'clamp',extrapolateRight:'clamp'}):interpolate(v,[0,14],[0,1200],{easing:ease,extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <AbsoluteFill key={b}>
  {[2,1,0].map(e=><AbsoluteFill key={e} style={{backgroundColor:e?'#9DAED9':C.blue,translate:`${position(t-e*.45)}px 0`,width:1200,opacity:e?.23:1,borderRight:'10px solid #E5A130'}}/>)}
  <svg width="1080" height="1920" style={{position:'absolute',transform:`translateX(${position(t)}px)`}}><circle cx="540" cy="960" r="220" fill="#FCF8ED"/><Snack x={540} y={948} f={80} scale={7}/></svg>
 </AbsoluteFill>;})}</>;
};

export const Video:React.FC<Props>=({variant,hookOnly})=>{
 const {fps}=useVideoConfig();
 return <Variant.Provider value={variant}><AbsoluteFill>
  {score.cenas.filter(c=>!hookOnly||c.id==='hook').map(c=>{
   const view:Record<string,React.ReactNode>={hook:<Hook variant={variant}/>,plano:<Plan/>,chegada:<Arrival/>,total:<Total/>,divisao:<Share/>,resposta:<Answer/>,fecho:<End/>};
   return <Sequence key={c.id} name={c.id} from={c.inicio*fps} durationInFrames={(c.fim-c.inicio)*fps}>{view[c.id]}</Sequence>;
  })}
  {!hookOnly&&<Wipes/>}
  <Audio volume={Math.SQRT1_2} src={staticFile(hookOnly?`audio/hook-${variant}.wav`:`audio/mix-${variant}.wav`)}/>
 </AbsoluteFill></Variant.Provider>;
};

export const Cover:React.FC=()=> <Hook variant="A" frame={65}/>;
