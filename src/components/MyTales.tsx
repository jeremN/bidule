import { Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { archive, compose, choices } from './tales';
import { read } from './progress';
import { TaleArt } from './TaleArt';

export function MyTales(){
  const [ids,set]=useState<string[]>([]);
  useEffect(()=>set(archive(read('tales'))),[]);
  if(!ids.length)return null;
  return <section className="my-tales">
    <h2>Mes inventions</h2>
    <div className="stickers">
      {ids.map(id=>{
        const tale=compose(id);
        return <Link key={id} className="world" to="/inventer" search={{livre:id}}>
          <TaleArt book={tale} page={3}/>
          <strong>{tale.title}<small>{choices[2][tale.object]} · {choices[3][tale.end]}</small></strong>
        </Link>;
      })}
    </div>
  </section>;
}
