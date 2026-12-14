import { createFileRoute } from '@tanstack/react-router';
import { Memory } from '../components/Games';

export const Route = createFileRoute('/jouer')({ component: Memory });
