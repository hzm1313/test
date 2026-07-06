# test-multi-env

多环境启动测试项目，参考 `mcopilot-nocode` 实现，支持「对内 / 对外 / 线下」三种发布模式 × 多种运行环境的组合启动，每种模式展示独立的页面。

## 项目结构

```
test-multi-env/
├── src/
│   ├── types/env.ts                    # 环境枚举定义（DistributionMode / ReleaseEnv）
│   ├── services/env-service.ts         # 环境服务（读取 Vite 环境变量）
│   ├── pages/
│   │   ├── internal/InternalPage.tsx   # 对内版本页面（蓝色主题）
│   │   ├── external/ExternalPage.tsx   # 对外版本页面（黄色主题）
│   │   └── offline/OfflinePage.tsx     # 线下版本页面（绿色主题）
│   ├── App.tsx                         # 路由配置（根据发布模式自动跳转）
│   └── main.tsx                        # 应用入口
├── vite.config.js                      # Vite 配置（页面标题注入 + 启动提示）
├── index.html                          # HTML 入口
├── tsconfig.json
└── package.json
```

## 环境变量说明

| 变量                    | 说明                                      | 可选值                          |
| ----------------------- | ----------------------------------------- | ------------------------------- |
| `VITE_DISTRIBUTION_MODE` | 发布模式，决定启动哪个版本的页面          | `internal` / `external` / `offline` |
| `NODE_ENV`              | 运行环境，影响接口 BaseURL 等配置         | `local` / `test` / `pre` / `prod`  |

## 安装依赖

```bash
pnpm install
```

## 启动命令

### 对内版本（Internal）

```bash
# 对内 + 测试环境（默认）
pnpm run dev

# 对内 + 本地环境
pnpm run dev:local

# 对内 + 测试环境
pnpm run dev:test

# 对内 + 预发环境
pnpm run dev:pre

# 对内 + 生产环境
pnpm run dev:prod
```

### 对外版本（External）

```bash
# 对外 + 测试环境（默认）
pnpm run ex-dev

# 对外 + 本地环境
pnpm run ex-dev:local

# 对外 + 测试环境
pnpm run ex-dev:test
```

### 线下版本（Offline）

```bash
# 线下 + 本地环境
pnpm run offline-dev
```

## 构建命令

```bash
# 对内版本构建
pnpm run build

# 对外版本构建
pnpm run ex-build

# 线下版本构建
pnpm run offline-build
```

## 各模式页面效果

| 发布模式   | 路由        | 页面主题 | 页面标题                |
| ---------- | ----------- | -------- | ----------------------- |
| `internal` | `/internal` | 🔵 蓝色  | 【对内版】多环境测试项目 |
| `external` | `/external` | 🟡 黄色  | 【对外版】多环境测试项目 |
| `offline`  | `/offline`  | 🟢 绿色  | 【线下版】多环境测试项目 |

启动后访问 `http://localhost:5173`，会自动根据 `VITE_DISTRIBUTION_MODE` 跳转到对应页面。

