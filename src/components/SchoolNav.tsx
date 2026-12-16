import {Link} from '@tanstack/react-router';
import {say} from './Activity';

export function SchoolNav(){
  return <nav className="school-level" aria-label="Classe">
    <Link to="/apprendre" activeProps={{'aria-current':'page'}} onClick={()=>say('Petite section')}>Petite section</Link>
    <Link to="/moyenne" activeProps={{'aria-current':'page'}} onClick={()=>say('Moyenne section')}>Moyenne section</Link>
    <Link to="/grande" activeProps={{'aria-current':'page'}} onClick={()=>say('Grande section')}>Grande section</Link>
    <Link to="/cp" activeProps={{'aria-current':'page'}} onClick={()=>say('Cours préparatoire')}>CP</Link>
    <Link to="/ce1" activeProps={{'aria-current':'page'}} onClick={()=>say('Cours élémentaire première année')}>CE1</Link>
    <Link to="/ce2" activeProps={{'aria-current':'page'}} onClick={()=>say('Cours élémentaire deuxième année')}>CE2</Link>
    <Link to="/cm1" activeProps={{'aria-current':'page'}} onClick={()=>say('Cours moyen première année')}>CM1</Link>
    <Link to="/cm2" activeProps={{'aria-current':'page'}} onClick={()=>say('Cours moyen deuxième année')}>CM2</Link>
  </nav>;
}
