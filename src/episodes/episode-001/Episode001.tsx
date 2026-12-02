import React from 'react';
import {AbsoluteFill,Easing,interpolate,Sequence,useCurrentFrame} from 'remotion';
import {Grain} from '../../components/Grain';
import {Silhouette} from '../../components/Silhouette';
import {KineticText} from '../../components/KineticText';
import {COLORS} from '../../styles/tokens';
import {episodeCopy} from './copy';
const Scene:React.FC<{index:number}>=({index})=>{
 const frame=useCurrentFrame(),scene=episodeCopy.scenes[index],duration=scene.end-scene.start;
 const fadeIn=interpolate(frame,[0,18],[0,1],{extrapolateRight:'clamp'});
 const fadeOut=interpolate(frame,[duration-18,duration],[1,0],{extrapolateLeft:'clamp'});
 const opacity=Math.min(fadeIn,fadeOut),drift=interpolate(frame,[0,duration],[18,-18],{easing:Easing.inOut(Easing.quad)}),final=index===6;
 return <AbsoluteFill style={{backgroundColor:COLORS.ink,opacity,overflow:'hidden'}}>
 <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 50% 48%, #202630 0%, #090B0F 64%)'}}/>
 <div style={{position:'absolute',top:110,left:72,right:72,display:'flex',justifyContent:'space-between',color:COLORS.grey,font:'600 22px Inter',letterSpacing:4}}><span>BDA / {String(index+1).padStart(2,'0')}</span><span>MENTAL UNLOCK</span></div>
 <div style={{position:'absolute',top:205,left:80,color:COLORS.orange,font:'700 22px Inter',letterSpacing:6}}>{scene.label}</div>
 {index===0&&<Silhouette scale={1.1} y={230} glow/>}{index===1&&<Silhouette scale={.9} x={-220} y={270}/>}
 {index===2&&<><Silhouette scale={.82} x={-220} y={250}/><div style={{position:'absolute',left:600,top:650,width:300,height:300,border:'2px solid #454D58',borderRadius:30,transform:`rotate(${drift}deg)`}}/><div style={{position:'absolute',left:665,top:715,width:170,height:170,background:COLORS.orange,borderRadius:24,opacity:.85,transform:`scale(${.8+Math.sin(frame/12)*.08})`}}/></>}
 {index===3&&<div style={{position:'absolute',top:650,left:180,width:720,height:720,border:'2px solid #3C444F',borderRadius:'50%',transform:`rotate(${frame*.15}deg)`}}/>}
 {index===4&&<Silhouette scale={.82} y={250} glow/>}{index===5&&<div style={{position:'absolute',top:650,left:160,right:160,height:360,borderTop:'3px solid #39414C',borderRight:'3px solid #39414C',transform:'skewY(-13deg)'}}/>}
 {final&&<div style={{position:'absolute',top:610,left:160,right:160,height:500,border:'1px solid #343B45',borderRadius:260,boxShadow:'0 0 100px rgba(242,155,56,.08)'}}/>}
 <div style={{position:'absolute',left:75,right:75,top:index===0?1080:760,transform:`translateY(${drift}px)`}}><KineticText text={scene.line} size={index===0?100:final?68:78} accent={index===0||final?COLORS.orange:undefined}/><div style={{height:30}}/><div style={{maxWidth:850,margin:'0 auto',color:COLORS.paper,opacity:.86,font:'500 34px/1.4 Inter',textAlign:'center'}}>{scene.sub}</div></div>
 <div style={{position:'absolute',bottom:105,left:80,right:80,height:5,background:'#303741',borderRadius:5}}><div style={{height:'100%',width:`${((scene.start+frame)/1800)*100}%`,background:COLORS.orange,borderRadius:5}}/></div><Grain/>
 </AbsoluteFill>;
};
export const Episode001:React.FC=()=> <AbsoluteFill style={{backgroundColor:COLORS.ink}}>{episodeCopy.scenes.map((scene,index)=><Sequence key={index} from={scene.start} durationInFrames={scene.end-scene.start}><Scene index={index}/></Sequence>)}</AbsoluteFill>;
