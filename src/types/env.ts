export enum DistributionMode {
    /** 对内版本（美团内网用） */
    INTERNAL = 'internal',
    /** 对外版本（外部用户） */
    EXTERNAL = 'external',
    /** 线下版本（离线/本地部署） */
    OFFLINE = 'offline',
}

export enum ReleaseEnv {
    LOCAL = 'local',
    TEST = 'test',
    PRE = 'pre',
    PROD = 'prod',
}

