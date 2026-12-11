import { cookies } from 'next/headers';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { Toaster } from 'react-hot-toast';
import './globals.css';

export const metadata = {
    title: 'Rick&MortyDex',
    description: 'Enciclopédia de personagens de Rick and Morty',
};

export default async function RootLayout({ children }) {
    const cookieStore = await cookies();
    const tema = cookieStore.get('theme')?.value === 'light' ? 'light' : 'dark';

    return (
      <html lang="pt-BR" data-theme={tema}>
        <body className="antialiased">
          <AntdRegistry>{children}</AntdRegistry>
        </body>
      </html>
    );
}
