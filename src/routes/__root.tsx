/// <reference types="vite/client" />
import type { ReactNode } from 'react';
import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router';
import appCss from '../styles.css?url';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width,initial-scale=1,viewport-fit=cover' },
      { name: 'theme-color', content: '#0b1222' },
      { title: 'Bidule' },
      { name: 'description', content: "Des machines en 3D qu'on fait marcher pour comprendre comment elles fonctionnent. Pour les petits, dès la maternelle." }
    ],
    links: [
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: import.meta.env.BASE_URL + 'favicon.png' },
      { rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: import.meta.env.BASE_URL + 'favicon.svg' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: import.meta.env.BASE_URL + 'apple-touch-icon.png' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800&display=swap' },
      { rel: 'stylesheet', href: appCss }
    ]
  }),
  shellComponent: RootDocument,
  component: Outlet
});

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
