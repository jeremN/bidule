import { createFileRoute } from '@tanstack/react-router';
import { Count } from '../components/Games';

export const Route = createFileRoute('/apprendre')({ component: Count });
