import {Navigate, Route, Routes} from 'react-router-dom';
import {envService} from '@/services/env-service';
import {DistributionMode} from '@/types/env';
import InternalPage from '@/pages/internal/InternalPage';
import ExternalPage from '@/pages/external/ExternalPage';
import OfflinePage from '@/pages/offline/OfflinePage';

/**
 * 根据发布模式决定根路径跳转到哪个页面
 */
function getRootRedirect(): string {
    const mode = envService.getDistributionMode();
    switch (mode) {
        case DistributionMode.EXTERNAL:
            return '/external';
        case DistributionMode.OFFLINE:
            return '/offline';
        case DistributionMode.INTERNAL:
        default:
            return '/internal';
    }
}

export default function App() {
    return (
        <Routes>
            {/* 根路径：根据发布模式自动跳转 */}
            <Route path='/' element={<Navigate to={getRootRedirect()} replace />} />

            {/* 对内页面 */}
            <Route path='/internal' element={<InternalPage />} />

            {/* 对外页面 */}
            <Route path='/external' element={<ExternalPage />} />

            {/* 线下页面 */}
            <Route path='/offline' element={<OfflinePage />} />

            {/* 其他路径统一重定向到模式对应的主页 */}
            <Route path='*' element={<Navigate to={getRootRedirect()} replace />} />
        </Routes>
    );
}

