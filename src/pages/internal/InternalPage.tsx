import {envService} from '@/services/env-service';
import EnvBanner from '@/components/EnvBanner';

export default function InternalPage() {
    const env = envService.getReleaseEnv();

    return (
        <>
            <EnvBanner env={env} />
            <div style={{
                minHeight: '100vh',
                paddingTop: 36,
                background: 'linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 50%, #EDE9FE 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '72px 20px 40px',
                gap: 32,
            }}>
                <div className='anim-float' style={{fontSize: 72}}>🏢</div>

                <div className='card anim-fade-up' style={{textAlign: 'center', minWidth: 320}}>
                    <span className='badge anim-pulse' style={{background: '#DBEAFE', color: '#1D4ED8'}}>
                        Internal
                    </span>
                    <h1 style={{fontSize: 28, fontWeight: 700, color: '#1E40AF', margin: '12px 0 8px'}}>
                        对内版本
                    </h1>
                    <p style={{color: '#6B7280', fontSize: 15, lineHeight: 1.6}}>
                        面向内部员工，运行于美团内网环境
                    </p>
                </div>

                <div className='env-block anim-fade-up-delay-1'>
                    <div style={{marginBottom: 8}}>
                        <span style={{color: '#475569'}}>$ </span>
                        <span style={{color: '#94A3B8'}}>echo $VITE_DISTRIBUTION_MODE</span>
                    </div>
                    <div style={{color: '#60A5FA', marginBottom: 12}}>{envService.getDistributionMode()}</div>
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
                    {['SSO 登录', '内网数据', '灰度开关', '调试工具'].map(label => (
                        <span key={label} style={{
                            padding: '6px 16px',
                            borderRadius: 8,
                            background: 'rgba(255,255,255,0.8)',
                            border: '1px solid #BFDBFE',
                            color: '#1D4ED8',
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

