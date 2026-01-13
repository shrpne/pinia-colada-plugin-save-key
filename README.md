<h1>
  <img height="76" src="https://github.com/posva/pinia-colada/assets/664177/02011637-f94d-4a35-854a-02f7aed86a3c" alt="Pinia Colada logo">
  Pinia Colada Save Key
</h1>

<a href="https://npmjs.com/package/@shrpne/pinia-colada-plugin-save-key">
  <img src="https://badgen.net/npm/v/@shrpne/pinia-colada-plugin-save-key/latest" alt="npm package">
</a>

Store the query key used when data is set in the query entry extensions.

## Installation

```sh
npm install @shrpne/pinia-colada-plugin-save-key
```

## Usage

```js
import { PiniaColadaSaveKey } from '@shrpne/pinia-colada-plugin-save-key';

// Pass the plugin to Pinia Colada options
app.use(PiniaColada, {
  // ...
  plugins: [PiniaColadaSaveKey()],
});
```

Once installed, each query entry will expose `entry.ext.dataKey` after a successful fetch.

## License

[MIT](http://opensource.org/licenses/MIT)
