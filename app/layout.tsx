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
                        50: '#f0f4ff',
                        100: '#d9e2ff',
                        200: '#bbcbff',
                        300: '#8da6ff',
                        400: '#5977ff',
                        500: '#2b3fff',
                        600: '#0018ff',
                        700: '#0014e6',
                        800: '#0011bf',
                        900: '#070D1F', // Navy from logo
                      },
                      accent: {
                        500: '#EB5E28', // Orange from logo
                        600: '#d44d1d',
                      }
                    },
                    fontFamily: {
                      sans: ['Inter', 'system-ui', 'sans-serif'],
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
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body className="font-sans antialiased bg-white text-gray-900">
                {children}
            </body>
        </html>
    );
}
