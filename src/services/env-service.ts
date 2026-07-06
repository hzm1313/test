import {DistributionMode, ReleaseEnv} from '@/types/env';

class EnvService {
    private distributionMode: DistributionMode;
    private releaseEnv: ReleaseEnv;

    constructor() {
        this.distributionMode =
            (import.meta.env.VITE_DISTRIBUTION_MODE as DistributionMode) || DistributionMode.INTERNAL;
        this.releaseEnv = (import.meta.env.MODE as ReleaseEnv) || ReleaseEnv.LOCAL;
    }

    getDistributionMode(): DistributionMode {
        return this.distributionMode;
    }

    getReleaseEnv(): ReleaseEnv {
        return this.releaseEnv;
    }
}

export const envService = new EnvService();

