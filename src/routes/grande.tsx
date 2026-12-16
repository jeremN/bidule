import {createFileRoute} from '@tanstack/react-router';
import {Menu} from '../components/Menu';

export const Route=createFileRoute('/grande')({
  head:()=>({meta:[{title:'Bidule · Grande section'}]}),
  component:()=> <Menu section="grande"/>
});
