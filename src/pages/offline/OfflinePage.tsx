import {envService} from '@/services/env-service';
import EnvBanner from '@/components/EnvBanner';

export default function OfflinePage() {
    const env = envService.getReleaseEnv();

    return (
        <>
            <EnvBanner env={env} />
            <div style={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 50%, #D1FAE5 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '72px 20px 40px',
                gap: 32,
            }}>
                <div className='anim-float' style={{fontSize: 72}}>💻</div>

                <div className='card anim-fade-up' style={{textAlign: 'center', minWidth: 320}}>
                    <span className='badge anim-pulse' style={{background: '#DCFCE7', color: '#065F46'}}>
                        Offline
                    </span>
                    <h1 style={{fontSize: 28, fontWeight: 700, color: '#065F46', margin: '12px 0 8px'}}>
                        线下版本
                    </h1>
                    <p style={{color: '#6B7280', fontSize: 15, lineHeight: 1.6}}>
                        本地 / 私有化部署，完全离线运行
                    </p>
                </div>

                <div className='env-block anim-fade-up-delay-1'>
                    <div style={{marginBottom: 8}}>
                        <span style={{color: '#475569'}}>$ </span>
                        <span style={{color: '#94A3B8'}}>echo $VITE_DISTRIBUTION_MODE</span>
                    </div>
                    <div style={{color: '#6EE7B7', marginBottom: 12}}>{envService.getDistributionMode()}</div>
                    <div style={{marginBottom: 8}}>
                        <span style={{color: '#475569'}}>$ </span>
                        <span style={{color: '#94A3B8'}}>echo $NODE_ENV</span>
                    </div>
                    <div style={{color: '#34D399'}}>
                        {env}
                        <span className='cursor' />
                    </div>
                </div>

                <div className='anim-fade-up-delay-2' style={{display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center'}}>
                    {['完全离线', '私有存储', '本地文件', '企业部署'].map(label => (
                        <span key={label} style={{
                            padding: '6px 16px',
                            borderRadius: 8,
                            background: 'rgba(255,255,255,0.8)',
                            border: '1px solid #A7F3D0',
                            color: '#065F46',
                            fontSize: 13,
                        }}>
                            {label}
                        </span>
                    ))}
                </div>
            </div>
        </>
    );
}

