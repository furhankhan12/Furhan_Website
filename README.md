# mdbreact Example

This example shows how to use [MDBReact](https://mdbootstrap.com/docs/react) with Next.js.

## Deploy your own

Deploy the example using [Vercel](https://vercel.com?utm_source=github&utm_medium=readme&utm_campaign=next-example):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/git/external?repository-url=https://github.com/vercel/next.js/tree/canary/examples/with-mdbreact&project-name=with-mdbreact&repository-name=with-mdbreact)

## How to use

Execute [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app) with [npm](https://docs.npmjs.com/cli/init) or [Yarn](https://yarnpkg.com/lang/en/docs/cli/create/) to bootstrap the example:

```bash
npx create-next-app --example with-mdbreact with-mdbreact-app
# or
yarn create next-app --example with-mdbreact with-mdbreact-app
```

Deploy it to the cloud with [Vercel](https://vercel.com/new?utm_source=github&utm_medium=readme&utm_campaign=next-example) ([Documentation](https://nextjs.org/docs/deployment)).

## Portfolio runtime and credentials

Use Node.js 26 and install locked dependencies with `npm ci`. Run
`npm run build` to check the production build. Vercel reads the Node major
from `package.json`.

Copy `.env.example` to `.env.local` for local setup. In Vercel, add a newly
issued `OPENWEATHER_API_KEY` for the environments that should enable the
weather demo. It is used only by `/api/weather`; do not prefix it with
`NEXT_PUBLIC_`. Without it, the demo reports that weather is unavailable.
Keep Spotify and MongoDB credentials server-only. Rotate the previous
OpenWeather key and revoke both prior Google Maps keys (or the single key
if shared) if they are still active. Removing them from the code does not
remove them from Git history or existing deployments.
