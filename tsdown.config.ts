import { defineConfig } from 'tsdown';

export default defineConfig([
    {
        sourcemap: true,
        format: ['esm'],
        external: ['vue', 'pinia', '@pinia/colada'],
        dts: {
            build: true,
        },
        target: 'esnext',
        clean: true,
        entry: ['src/index.ts'],
        globalName: 'PiniaColadaSaveKey',
    },
]);
