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
                        50: '#f0f3ff',
                        100: '#e0e7ff',
                        200: '#c7d2fe',
                        300: '#a5b4fc',
                        400: '#818cf8',
                        500: '#6366f1',
                        600: '#4f46e5', // Soft Indigo-Blue
                        700: '#4338ca',
                        800: '#3730a3',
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
