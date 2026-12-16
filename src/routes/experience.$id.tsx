import {createFileRoute,Link} from '@tanstack/react-router';
import {Water} from '../components/Water';
import {FirstLook} from '../components/FirstLook';
import {Beans} from '../components/Experiments';
import {Mix} from '../components/Daily';
import {Magnet} from '../components/Lab';
import {Experiment} from '../components/Experiment';
import {topics,classics} from '../components/science';

export const Route=createFileRoute('/experience/$id')({component:Experience});
const activities={water:Water,mix:Mix,magnet:Magnet,beans:Beans};
function Experience(){
  const {id}=Route.useParams();
  const classic=classics.find(key=>key===id);
  if(classic==='balance'||classic==='changes')return <FirstLook key={classic} game={classic}/>;
  if(classic){
    const Game=activities[classic];
    return <Game/>;
  }
  const topic=topics.find(key=>key===id);
  return topic?<Experiment key={topic} topic={topic}/>:<Link to="/laboratoire">‹ Laboratoire</Link>;
}
