# Distrogenesis

A guide to the foundational Linux distributions: how each one is developed, governed, tested, and released.

## Build

The site uses [Zola](https://www.getzola.org).

```sh
zola serve   # preview at http://127.0.0.1:1111
zola build   # write the site to public/
```

Pushing to `main` deploys it to GitHub Pages.

## Layout

| Path | Contents |
|------|----------|
| `content/` | One Markdown page per distribution, plus the Compare, Map, Criteria, and Characters pages |
| `data/models/` | Release-model diagrams, drawn as SVG at build time |
| `data/map.toml`, `data/lineage.toml` | Charts and lineage |
| `data/characters.toml` | The characters |
| `static/pics/` | Portraits, with 480 px versions in `thumbs/` |
| `unused-pics/` | Alternative portraits, not published |

## Editing

- Cite only official documentation and wikis under a page's **Sources**.
- After checking a page's facts, update `reviewed` in its front matter.

## License

See [LICENSE](LICENSE). The characters, including their quotes and portraits, are AI-generated; logos belong to their respective projects.
