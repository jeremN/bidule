import { Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { say } from './Activity';
import { read } from './progress';

export function AtlasEntry(){
  return <Link className="engins-link atlas-entry" to="/encyclopedie" onClick={()=>say('Mon encyclopédie')}>
    <svg width="32" height="32" viewBox="0 0 40 40" aria-hidden="true" stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
      <path d="M2 9Q13 5 20 11Q27 5 38 9V34Q27 30 20 36Q13 30 2 34Z" fill="#fffdf3"/>
      <path d="M20 11V36M8 16H14M8 23H14M26 16H32M26 23H32"/>
    </svg>Mon encyclopédie →
  </Link>;
}
export function useAtlasVoice(){
  useEffect(()=>()=>window.speechSynthesis?.cancel(),[]);
}
export function Replay({text,lang}:{text:string;lang?:string}){
  const [enabled,setEnabled]=useState(false);
  useEffect(()=>{
    setEnabled(!!window.speechSynthesis&&read('voice')!=='off');
  },[]);
  return enabled?<button className="atlas-replay" aria-label="Réécouter" onClick={()=>say(text,lang)}>
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M1 9H5L12 3V21L5 15H1Z"/><path d="M16 8Q20 12 16 16M19 4Q26 12 19 20" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round"/>
    </svg>
  </button>:null;
}
