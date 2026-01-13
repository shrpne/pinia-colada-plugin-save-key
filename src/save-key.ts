/**
 * Pinia Colada Save Key plugin.
 *
 * Saves the query key used when data is set into the entry extensions.
 *
 * @module @pinia/colada-plugin-save-key
 */

import type { EntryKey, PiniaColadaPlugin } from '@pinia/colada';
import type { ShallowRef } from 'vue';
import { shallowRef } from 'vue';

export function PiniaColadaSaveKey(): PiniaColadaPlugin {
    return ({ queryCache }) => {
        queryCache.$onAction(({ name, args, after }) => {
            if (name === 'extend') {
                const [entry] = args;
                entry.ext.dataKey = shallowRef<EntryKey | undefined>(undefined);
                return;
            }
            if (name === 'fetch') {
                const [entry] = args;
                after(() => {
                    if (entry.ext.dataKey) {
                        entry.ext.dataKey.value = entry.key;
                    }
                });
            }
        });
    };
}

declare module '@pinia/colada' {
    interface UseQueryEntryExtensions<
        TData,
        // eslint-disable-next-line unused-imports/no-unused-vars
        TError,
        // eslint-disable-next-line unused-imports/no-unused-vars
        TDataInitial,
    > {
        /**
         * Key used when data was last set. Requires the {@link PiniaColadaSaveKey} plugin.
         */
        dataKey?: ShallowRef<EntryKey | undefined>;
    }
}
