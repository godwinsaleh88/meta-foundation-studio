If `npm install` fails or hangs:

1.  **Terminate the stuck process** (Done).
2.  **Clean npm cache** (Done).
3.  **Retry `npm install`** (Attempted, resulted in broken install).
4.  **Switch to Yarn**:
    *   Install Yarn: `npm install -g yarn`
    *   Clean broken `node_modules`
    *   Run `yarn install`
5.  **Alternative**: Use `pnpm` or `winget` if Yarn fails.
