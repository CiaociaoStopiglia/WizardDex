import { cookies } from 'next/headers';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ConfigProvider } from 'antd';
import { ToastContainer } from 'react-toastify';
import './globals.css';

export const metadata = {
    title: 'AccioDex',
    description: 'Enciclopédia de personagens com favoritos e tema claro/escuro',
};

export default async function RootLayout({ children }) {
    const cookieStore = await cookies();
    const tema = cookieStore.get('theme')?.value === 'light' ? 'light' : 'dark';

    return (
        <html lang="pt-BR" data-theme={tema}>
            <body className="antialiased">
                <AntdRegistry>
                    <ConfigProvider theme={{ token: { colorPrimary: '#c9a227' } }}>
                        {children}
                    </ConfigProvider>
                </AntdRegistry>
                <ToastContainer position="bottom-right" autoClose={2500} theme="colored" />
            </body>
        </html>
    );
}
