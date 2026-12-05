import React, {useEffect, useState} from 'react';
import {registerRoot, Composition, AbsoluteFill, Sequence, Img, staticFile, useCurrentFrame, interpolate, Easing, delayRender, continueRender} from 'remotion';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/500.css';
import '@fontsource/ibm-plex-sans/600.css';
import timing from './timing.json';

const B='#111412',W='#F3F1EA',G='#ADB4AC',M='#9BD0AF',R='#E68473';
const FONT='IBM Plex Sans';
const photos=['S1_00772_423','S2_00772_754','S3_00772_1580'];
const labels=['Palm-lined boulevard','Church spires','Car window'];
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const ease=Easing.bezier(.22,1,.36,1);
const ramp=(f:number,a=0,n=20)=>interpolate(f,[a,a+n],[0,1],{...clamp,easing:ease});
const image=(i:number)=>`editorial/kf/${photos[i]}.jpg`;
const T:React.FC<{children:React.ReactNode;x?:number;y?:number;size?:number;color?:string;width?:number;weight?:number;style?:React.CSSProperties}>=({children,x=100,y=100,size=64,color=W,width=1720,weight=500,style})=><div style={{position:'absolute',left:x,top:y,width,fontSize:size,color,fontWeight:weight,lineHeight:1.12,letterSpacing:'-.025em',...style}}>{children}</div>;
const Reveal:React.FC<{children:React.ReactNode;at?:number;x?:number;y?:number;size?:number;width?:number;color?:string}>=({children,at=0,x=100,y=100,size=80,width=1720,color=W})=>{const f=useCurrentFrame(),p=ramp(f,at,24);return <div style={{position:'absolute',left:x,top:y,width,overflow:'hidden',paddingBottom:8}}><div style={{fontSize:size,color,lineHeight:1.08,letterSpacing:'-.035em',fontWeight:500,transform:`translateY(${(1-p)*115}%)`}}>{children}</div></div>};
const Photo:React.FC<{i:number;x:number;y:number;w:number;h:number;at?:number}>=({i,x,y,w,h,at=0})=>{const f=useCurrentFrame(),p=ramp(f,at,24);return <div style={{position:'absolute',left:x,top:y,width:w,height:h,overflow:'hidden',clipPath:`inset(0 ${(1-p)*100}% 0 0)`}}><Img alt="Reply 404 source image" src={staticFile(image(i))} style={{width:'100%',height:'100%',objectFit:'cover',transform:`scale(${1.04-.04*p})`}}/></div>};
const Note:React.FC<{children:React.ReactNode;light?:boolean}>=({children,light=false})=><T y={868} size={24} color={light?'#576159':G} style={{letterSpacing:0}}>{children}</T>;
type Props={c:number[];e:number[];dur:number};

const Hook:React.FC<Props>=({c,dur})=>{const f=useCurrentFrame(),second=f>c[1]-4;return <AbsoluteFill style={{background:B}}>
 {!second?<><div style={{position:'absolute',left:800,top:0,width:1120,height:900,overflow:'hidden'}}><Img alt="Reply 404 source image" src={staticFile(image(0))} style={{width:'100%',height:'100%',objectFit:'cover',transform:`scale(${1+f*.0003})`}}/></div><T x={100} y={100} size={25} color={G}>REPLY 404 / VBS 2027</T><Reveal y={300} width={780} size={106}>A live search<br/>competition.</Reveal><T y={625} size={58} color={M}>3–5 minutes.</T><T y={706} size={30} color={G}>One task. A moving target.</T></>:
 <><Reveal at={c[1]} y={105} size={86}>One video. A chain of events.</Reveal>{[0,1,2].map(i=><React.Fragment key={i}><Photo i={i} x={100+i*574} y={300} w={548} h={390} at={c[1]+i*9}/><T x={100+i*574} y={725} size={32} width={548} color={G}>{labels[i]}</T></React.Fragment>)}</>}
 </AbsoluteFill>};

const Task:React.FC<Props>=({c,e})=>{const f=useCurrentFrame(),p=interpolate(f,[c[0],e[0]],[0,2.99],clamp),i=Math.min(2,Math.floor(p));const steps=['Find','Check','Mark','Submit'];return <AbsoluteFill style={{background:B}}>
 <Photo i={i} x={0} y={0} w={1100} h={900}/><div style={{position:'absolute',left:1100,top:0,width:820,height:900,background:W}}/>
 <T x={1180} y={92} size={26} width={620} color={'#596259'}>THE QUERY</T><Reveal at={0} x={1180} y={200} width={650} size={76} color={B}>{labels[i]}</Reveal><T x={1180} y={430} width={610} size={34} color={'#596259'}>{['Driving along a boulevard lined with palm trees.','Approaching distant church spires.','Looking through the car window.'][i]}</T>
 <div style={{position:'absolute',left:1180,top:655,display:'flex',gap:20}}>{[0,1,2].map(k=><div key={k} style={{width:174,height:5,background:k<=i?B:'#D2D7CE'}}/>)}</div>
 <T x={1180} y={708} size={28} color={'#596259'}>Three clues. Same video.</T>
 {f>c[1]?<AbsoluteFill style={{background:B,opacity:ramp(f,c[1],16),height:900}}><Reveal at={c[1]+6} y={115} size={92}>Find the chain. Verify the answer.</Reveal>{steps.map((s,k)=><React.Fragment key={s}><T x={100+k*440} y={365} width={400} size={130} color={M} style={{opacity:ramp(f,c[1]+k*16,20)}}>{String(k+1).padStart(2,'0')}</T><T x={100+k*440} y={550} width={400} size={48} style={{opacity:ramp(f,c[1]+k*16+5,20)}}>{s}</T></React.Fragment>)}</AbsoluteFill>:null}
 </AbsoluteFill>};

const Problem:React.FC<Props>=()=>{const f=useCurrentFrame();return <AbsoluteFill style={{background:B}}><Reveal y={96} size={86}>A good frame can be the wrong answer.</Reveal>
 {[0,1,2].map(i=><React.Fragment key={i}><Photo i={i} x={100+i*574} y={310+i*55} w={548} h={310} at={i*10}/><T x={100+i*574} y={660+i*55} width={548} size={32} color={i===1?R:G}>{['One event','Another event','Still not a sequence'][i]}</T></React.Fragment>)}
 <Note>Searching each event independently can break the sequence.</Note></AbsoluteFill>};

const System:React.FC<Props>=({c,dur})=>{const f=useCurrentFrame(),fused=f>c[2]+20;return <AbsoluteFill style={{background:W}}>
 <Reveal color={B} y={90} size={84}>Search the video in four ways.</Reveal>
 <Photo i={0} x={100} y={290} w={490} h={370}/><T y={700} width={500} size={28} color={'#576159'}>Sampled keyframes · shared frame ID</T>
 {['Image','On-screen text','Speech','Objects'].map((s,i)=>{const p=ramp(f,c[0]+20+i*12,22);return <React.Fragment key={s}><T x={720} y={285+i*120} width={440} size={48} color={B} style={{opacity:p,transform:`translateX(${(1-p)*30}px)`}}>{s}</T><T x={1250} y={297+i*120} width={550} size={32} color={'#576159'} style={{opacity:p}}>{['FAISS','Elasticsearch','Elasticsearch / BM25','SQLite'][i]}</T><div style={{position:'absolute',left:720,top:369+i*120,width:1060*p,height:1,background:'#BDC4B9'}}/></React.Fragment>})}
 {fused?<AbsoluteFill style={{height:900,background:W,opacity:ramp(f,c[2]+20,16)}}><T y={115} size={34} color={'#576159'}>ONE SHARED FRAME ID</T><Reveal at={c[2]+20} y={255} color={B} size={112}>Different clues.<br/>One ranked result.</Reveal><T y={570} size={38} color={'#576159'}>Channel scores are combined by harmonic fusion.</T><Photo i={0} x={1380} y={260} w={420} h={350} at={c[2]+25}/><Note light>System architecture: Table 1 and Fig. 1 · fusion: Eq. 1</Note></AbsoluteFill>:<Note light>Actual search channels and backends · Table 1, camera-ready paper</Note>}
 </AbsoluteFill>};

const Gemtra:React.FC<Props>=({c,e,dur})=>{const f=useCurrentFrame(),rel=f>=c[2],gallery=f>=c[3];const x=(t:number)=>210+t/200*1450;const tt=[[16.9,48,101,150],[10,30.2,88,176],[22,63.2,120,196]];const chosen=[16.9,30.2,63.2];return <AbsoluteFill style={{background:B}}>
 <Reveal y={80} size={84}>{gallery?'The correct video ranks first.':rel?'The query defines the relations.':'GEMTRA connects the events.'}</Reveal>
 {!rel?<><svg width={1920} height={900} style={{position:'absolute'}}>{tt.map((row,k)=><g key={k}><line x1={200} x2={1740} y1={330+k*170} y2={330+k*170} stroke={'#3D4740'} strokeWidth={2}/>{row.map((t,j)=><circle key={t} cx={x(t)} cy={330+k*170} r={10} fill={t===chosen[k]?M:'#111412'} stroke={t===chosen[k]?M:'#67756B'} strokeWidth={2} opacity={ramp(f,25+k*15+j*5)}/>)}</g>)}{[0,1].map(k=><line key={k} x1={x(chosen[k])} y1={330+k*170} x2={x(chosen[k+1])} y2={500+k*170} stroke={M} strokeWidth={5} pathLength={1} strokeDasharray={1} strokeDashoffset={1-ramp(f,c[1]+k*65+20,50)}/>)}</svg>
 {[0,1,2].map(k=><React.Fragment key={k}><T x={100} y={303+k*170} size={32} width={90} color={G}>{k+1}</T><div style={{position:'absolute',left:x(chosen[k])+28,top:265+k*170,width:270,height:125,opacity:ramp(f,c[1]+k*45+25,20)}}><Img alt="Reply 404 source image" src={staticFile(image(k))} style={{width:200,height:112,objectFit:'cover'}}/><T x={215} y={36} size={30} color={M} width={170}>{['0:16','0:30','1:03'][k]}</T></div></React.Fragment>)}
 <Note>V3C_00772 · candidate positions are schematic · beam search checks valid sequences</Note></>:
 !gallery?<>{['BEFORE','OVERLAP','NEAR','OPTIONAL'].map((s,i)=>{const a=c[2]+i*(e[2]-c[2])/4;return <div key={s} style={{position:'absolute',left:100,top:285+i*133,width:1720,opacity:ramp(f,a,12)}}><div style={{fontSize:44,color:i===3?G:M,width:450}}>{s}</div><div style={{position:'absolute',left:560,top:8,fontSize:34,color:G}}>{['Ends before the next event starts. Gap ≤ 60 s.','The two event intervals intersect.','End-to-start distance within 5 s.','An event may be absent and left empty.'][i]}</div></div>})}</>:
 <><div style={{position:'absolute',left:100,top:245,width:1720,height:565,overflow:'hidden'}}><Img alt="Reply 404 source image" src={staticFile('editorial/ui/fig2_gallery_full_3x.png')} style={{width:1720,position:'absolute',top:-80}}/></div><Note>Actual gallery capture · query v3c_draft_05 · V3C_00772 ranked #1</Note></>}
 </AbsoluteFill>};

const Inspector:React.FC<Props>=({c,e})=>{const f=useCurrentFrame(),p=ramp(f,c[1],90),late=f>c[1]+(e[1]-c[1])*.7;return <AbsoluteFill style={{background:B}}>
 <Reveal y={80} size={84}>{late?'Mark the interval. Queue the answer.':'Check what happens, frame by frame.'}</Reveal>
 <div style={{position:'absolute',left:100,top:240,width:1720,height:595,overflow:'hidden',background:'#0A0D0B'}}><Img alt="Reply 404 source image" src={staticFile('editorial/ui/fig3_inspector_full_3x.png')} style={{position:'absolute',width:1280*(.98+p*.3),height:780*(.98+p*.3),left:230-p*170,top:-20-p*155-155*ramp(f,c[1]+(e[1]-c[1])*.7,22)}}/></div>
 <T x={120} y={770} size={30} color={M} style={{background:B,padding:'8px 12px',width:'auto'}}>0:16 → 0:30 → 1:03　 /　L 0:12 — R 1:10</T>
 <Note>Actual Inspector capture · camera movement and labels added for explanation</Note></AbsoluteFill>};

const Dres:React.FC<Props>=({c})=>{const f=useCurrentFrame(),uncertain=f>c[1];return <AbsoluteFill style={{background:W}}>
 <Reveal y={100} color={B} size={96}>{uncertain?'Uncertain outcome? Check first.':'Preview. Confirm. Submit once.'}</Reveal>
 {!uncertain?<>{['Preview','Confirm','Send'].map((s,i)=><React.Fragment key={s}><T x={100+i*585} y={370} width={500} size={78} color={B} style={{opacity:ramp(f,c[0]+i*18,24)}}>{s}</T><div style={{position:'absolute',left:100+i*585,top:515,width:400*ramp(f,c[0]+i*18,30),height:5,background:'#354E3C'}}/></React.Fragment>)}</>:
 <><T y={325} size={56} color={B}>The connection drops mid-request.</T><T y={480} size={68} color={'#954B3D'}>Do not resend yet.</T><T y={620} size={42} color={'#576159'}>Check DRES before trying again.</T></>}
 <Note light>Submission workflow illustration · resending stays blocked while the outcome is unknown</Note></AbsoluteFill>};

const Results:React.FC<Props>=({c})=>{const f=useCurrentFrame(),rows=[['GEMTRA · beam 64',26],['GEMTRA · beam 1',18],['Greedy chronological',14],['Independent matching',12],['DANTE',7]] as const;return <AbsoluteFill style={{background:W}}>
 <T y={70} size={28} color={'#576159'}>OFFLINE EVALUATION / TABLE 2</T><Reveal y={135} size={82} color={B}>26 solved. Compared with 12.</Reveal><T y={255} size={30} color={'#576159'}>36 author-written queries · 100 V3C1 videos · identical candidate pools</T>
 {rows.map(([s,n],i)=>{const p=ramp(f,c[0]+i*8,35),main=i===0||i===3;return <React.Fragment key={s}><T x={100} y={360+i*89} width={570} size={main?35:30} color={main?B:'#667166'}>{s}</T><div style={{position:'absolute',left:700,top:365+i*89,height:35,width:n/36*1000*p,background:i===0?'#355A41':main?'#7B8B79':'#CCD3C7'}}/><T x={725+n/36*1000} y={358+i*89} width={120} size={38} color={main?B:'#667166'}>{n}</T></React.Fragment>})}
 <Note light>{f<c[1]?'DANTE supports ordered queries only; other query types count as unsolved.':'Solved: correct video, event times ±2 s, valid relations, absent optional events empty.'}</Note></AbsoluteFill>};

const Close:React.FC<Props>=()=>{const f=useCurrentFrame();return <AbsoluteFill style={{background:B}}><Img alt="Reply 404 source image" src={staticFile('editorial/logo.png')} style={{position:'absolute',left:100,top:130,width:180,height:180}}/><T x={340} y={125} size={114}>Reply 404</T><T x={345} y={270} size={34} color={G}>Nam-Khanh Le · University of Science, VNU-HCM</T><Reveal y={490} size={96}>Search. Align. Verify. Submit.</Reveal><T y={760} size={31} color={G}>Interactive Video Retrieval with Multi-Event Temporal Alignment</T><T y={842} size={25} color={G}>MMM 2027 / Video Browser Showdown / Paper 874</T></AbsoluteFill>};

const MAP:Record<string,React.FC<Props>>={hook:Hook,task:Task,problem:Problem,system:System,gemtra:Gemtra,inspector:Inspector,dres:Dres,results:Results,close:Close};
const Main:React.FC=()=>{const f=useCurrentFrame(),[handle]=useState(()=>delayRender('Editorial fonts'));useEffect(()=>{Promise.all([400,500,600].map(n=>document.fonts.load(`${n} 40px "${FONT}"`))).then(()=>continueRender(handle));},[handle]);const cap=timing.captions.find(c=>f/30>=c.start&&f/30<c.end);return <AbsoluteFill style={{background:B,fontFamily:FONT,color:W}}>
 {timing.scenes.map(s=>{const Comp=MAP[s.id];return <Sequence key={s.id} from={s.from} durationInFrames={s.frames}><Comp c={s.lines.map(l=>Math.round((l.start-s.start)*30))} e={s.lines.map(l=>Math.round((l.end-s.start)*30))} dur={s.frames}/></Sequence>})}
 <div style={{position:'absolute',left:0,right:0,bottom:0,height:158,background:B}}/>
 {cap?<div style={{position:'absolute',left:160,right:160,top:950,fontSize:37,lineHeight:1.24,textAlign:'center',color:W,fontWeight:400}}>{cap.text}</div>:null}
 <AbsoluteFill style={{background:B,opacity:interpolate(f,[3578,3599],[0,1],clamp),pointerEvents:'none'}}/>
 </AbsoluteFill>};
registerRoot(()=> <Composition id="Editorial" component={Main} durationInFrames={3600} fps={30} width={1920} height={1080}/>);
