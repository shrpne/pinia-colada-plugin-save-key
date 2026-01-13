import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { computed, defineComponent, ref } from 'vue';
import { createPinia } from 'pinia';
import { PiniaColada, useQuery } from '@pinia/colada';
import type { UseQueryOptions } from '@pinia/colada';
import { PiniaColadaSaveKey } from './save-key';

describe('Pinia Colada Save Key plugin', () => {
    enableAutoUnmount(afterEach);

    function factory(queryOptions: UseQueryOptions) {
        const wrapper = mount(
            defineComponent({
                template: '<div></div>',
                setup() {
                    return useQuery(queryOptions);
                },
            }),
            {
                global: {
                    plugins: [createPinia(), [PiniaColada, { plugins: [PiniaColadaSaveKey()] }]],
                },
            },
        );

        return { wrapper };
    }

    it('sets dataKey after a successful fetch', async () => {
        let resolveQuery: (value: string) => void;
        const query = vi.fn(
            () =>
                new Promise<string>((resolve) => {
                    resolveQuery = resolve;
                }),
        );

        const { wrapper } = factory({ key: ['todos', 1], query });

        expect(wrapper.vm.dataKey).toBe(undefined);

        resolveQuery!('ok');
        await flushPromises();

        expect(wrapper.vm.dataKey).toEqual(['todos', 1]);
    });

    it('does not update dataKey on errors', async () => {
        let shouldFail = false;
        const query = vi.fn(async () => {
            if (shouldFail) {
                throw new Error('boom');
            }
            return 'ok';
        });

        const { wrapper } = factory({ key: ['todos', 2], query });

        await flushPromises();
        expect(wrapper.vm.dataKey).toEqual(['todos', 2]);

        shouldFail = true;
        await wrapper.vm.refetch();
        await flushPromises();

        expect(wrapper.vm.dataKey).toEqual(['todos', 2]);
    });

    it('keeps computed dataKey in sync across key changes', async () => {
        const wrapper = mount(
            defineComponent({
                template: '<div></div>',
                setup() {
                    const id = ref(1);
                    const query = useQuery(() => ({
                        key: ['todos', id.value],
                        query: async () => {
                            if (id.value === 2) {
                                throw new Error('boom');
                            }
                            return id.value;
                        },
                    }));
                    const computedDataKey = computed(() => query.dataKey.value);
                    return { id, ...query, computedDataKey };
                },
            }),
            {
                global: {
                    plugins: [createPinia(), [PiniaColada, { plugins: [PiniaColadaSaveKey()] }]],
                },
            },
        );

        await flushPromises();
        expect(wrapper.vm.computedDataKey).toEqual(['todos', 1]);

        wrapper.vm.id = 2;
        await flushPromises();
        expect(wrapper.vm.computedDataKey).toBe(undefined);

        wrapper.vm.id = 3;
        await flushPromises();
        expect(wrapper.vm.computedDataKey).toEqual(['todos', 3]);
    });
});
