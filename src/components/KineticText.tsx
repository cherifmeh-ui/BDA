import React from 'react';
import {interpolate,spring,useCurrentFrame,useVideoConfig} from 'remotion';
export const KineticText:React.FC<{text:string;accent?:string;delay?:number;size?:number;maxWidth?:number}>=({text,accent,delay=0,size=82,maxWidth=900})=>{
 const frame=useCurrentFrame(),{fps}=useVideoConfig(),p=spring({frame:frame-delay,fps,config:{damping:18,stiffness:110}});
 const opacity=interpolate(frame-delay,[0,8],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
 return <div style={{maxWidth,margin:'0 auto',color:accent??'#F5F5F2',fontFamily:'Manrope,sans-serif',fontWeight:800,fontSize:size,lineHeight:1.06,letterSpacing:'-.055em',textAlign:'center',whiteSpace:'pre-line',opacity,transform:`translateY(${(1-p)*42}px)`}}>{text}</div>;
};
