import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Foxnett Cloud - Deploy in Seconds. Scale with Confidence.',
  description: 'The modern cloud platform for developers. Deploy web applications instantly from GitHub. Zero configuration required. Automatic SSL, global CDN, and infinite scalability.',
  keywords: 'cloud hosting, web hosting, deploy nextjs, deploy django, wordpress hosting, vercel alternative, netlify alternative, heroku alternative',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              tailwind.config = {
                theme: {
                  extend: {
                    colors: {
                      primary: {
                        50: '#eef6ff',
                        100: '#d9eaff',
                        200: '#bcdbff',
                        300: '#8ec7ff',
                        400: '#59a9ff',
                        500: '#328dff',
                        600: '#007bff', // Primary accent
                        700: '#0056cc', // Hover state
                        800: '#0046a6',
                        900: '#070D1F', // Navy from logo
                      },
                      success: '#10b981',
                      error: '#ef4444',
                      warning: '#f59e0b',
                      accent: {
                        500: '#EB5E28', // Orange from logo
                        600: '#d44d1d',
                      },
                      neutral: {
                        50: '#fafafa',
                        100: '#f4f4f5',
                        200: '#e4e4e7',
                        300: '#d4d4d8',
                        400: '#a1a1aa',
                        500: '#71717a',
                        600: '#52525b',
                        700: '#3f3f46',
                        800: '#27272a',
                        900: '#18181b',
                        950: '#09090b',
                      }
                    },
                    fontFamily: {
                      sans: ['Inter', 'system-ui', 'sans-serif'],
                      display: ['Passion One', 'Impact', 'sans-serif'],
                      mono: ['IBM Plex Mono', 'monospace'],
                    },
                  },
                },
              }
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Passion+One:wght@400;700;900&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-[#F5F3EE] text-neutral-900 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
