import {ReleaseEnv} from '@/types/env';

interface Props {
    env: ReleaseEnv;
}

const ENV_CONFIG: Record<ReleaseEnv, {label: string; bg: string; color: string; dot: string}> = {
    [ReleaseEnv.LOCAL]: {label: '🖥️  本地环境 LOCAL',  bg: '#1E293B', color: '#94A3B8', dot: '#64748B'},
    [ReleaseEnv.TEST]:  {label: '🧪  测试环境 TEST',   bg: '#1C1917', color: '#FCD34D', dot: '#F59E0B'},
    [ReleaseEnv.PRE]:   {label: '🔶  预发环境 PRE',    bg: '#1C0A00', color: '#FB923C', dot: '#EA580C'},
    [ReleaseEnv.PROD]:  {label: '🚀  生产环境 PROD',   bg: '#0F1F0F', color: '#4ADE80', dot: '#16A34A'},
};

export default function EnvBanner({env}: Props) {
    const cfg = ENV_CONFIG[env] ?? ENV_CONFIG[ReleaseEnv.LOCAL];
    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            background: cfg.bg,
            color: cfg.color,
            fontSize: 13,
            fontWeight: 600,
            fontFamily: 'monospace',
            letterSpacing: '0.04em',
            textAlign: 'center',
            padding: '7px 0',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
        }}>
            {/* 呼吸灯 */}
            <span style={{
                display: 'inline-block',
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: cfg.dot,
                boxShadow: `0 0 6px 2px ${cfg.dot}`,
                animation: 'pulse 2s ease-in-out infinite',
            }} />
            {cfg.label}
        </div>
    );
}

