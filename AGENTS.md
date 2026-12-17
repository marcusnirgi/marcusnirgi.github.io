## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Deployment

`.github/workflows/deploy.yml` builds in a `build` job and deploys in a separate `deploy` job with retries.
Do not merge them back into one job: `actions/deploy-pages` lists artifacts the moment it starts, and the
artifact just uploaded by `actions/upload-pages-artifact` is often not visible yet, which fails the run with
`No artifacts named "github-pages"`. The retries cover the visibility lag, which can reach ~60s.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
