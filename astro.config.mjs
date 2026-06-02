import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

/**
 * GitHub Pages base path:
 * - User/Org Pages repo: <owner>.github.io  -> base "/"
 * - Project Pages repo:  <repo>             -> base "/<repo>/"
 */
function githubPagesBase() {
  const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
  if (!repo) return "/";
  if (repo.endsWith(".github.io")) return "/";
  return `/${repo}/`;
}

function githubPagesSite() {
  const owner = process.env.GITHUB_REPOSITORY?.split("/")[0];
  if (!owner) return undefined;
  return `https://${owner}.github.io`;
}

export default defineConfig({
  integrations: [mdx()],
  site: githubPagesSite(),
  base: githubPagesBase()
});

