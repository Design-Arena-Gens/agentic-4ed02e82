## Agentic Hello

A small conversational landing page built with Next.js and Tailwind CSS. It greets visitors, shares how the assistant is "feeling," and invites people to introduce themselves so the conversation can adapt on the spot.

### Getting Started

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the experience locally.

### Available Scripts

- `npm run dev` — start the local development server with hot reloading.
- `npm run lint` — lint the codebase using the Next.js ESLint config.
- `npm run build` — create an optimized production build.
- `npm start` — serve the production build locally.

### Deployment

The project is ready for one-command deployment to Vercel. Make sure the `VERCEL_TOKEN` environment variable is available, then run:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-4ed02e82
```

Once the deployment finishes, verify it via:

```bash
curl https://agentic-4ed02e82.vercel.app
```
