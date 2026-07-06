import {fileURLToPath, URL} from 'url';
import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

const DISTRIBUTION_MODE = process.env.VITE_DISTRIBUTION_MODE || 'internal';
const NODE_ENV = process.env.NODE_ENV || 'local';

const injectPageTitlePlugin = () => {
    const titles = {
        internal: '【对内版】多环境测试项目',
        external: '【对外版】多环境测试项目',
        offline: '【线下版】多环境测试项目',
    };

    return {
        name: 'inject-page-title',
        transformIndexHtml(html) {
            const title = titles[DISTRIBUTION_MODE] || titles.internal;
            return html.replace('{{PAGE_TITLE}}', title);
        },
    };
};

const printDevInfoPlugin = () => {
    return {
        name: 'print-dev-info',
        configureServer(server) {
            server.httpServer?.once('listening', () => {
                console.log('');
                console.log('\x1b[36m%s\x1b[0m', `  ➜  Distribution Mode: ${DISTRIBUTION_MODE}`);
                console.log('\x1b[36m%s\x1b[0m', `  ➜  Node Env:          ${NODE_ENV}`);
                console.log('');
            });
        },
    };
};

export default defineConfig({
    server: {
        host: 'localhost',
        port: 4000,
    },
    plugins: [react(), injectPageTitlePlugin(), printDevInfoPlugin()],
    resolve: {
        alias: [
            {
                find: '@',
                replacement: fileURLToPath(new URL('./src', import.meta.url)),
            },
        ],
    },
    define: {
        'process.env': {},
    },
});

