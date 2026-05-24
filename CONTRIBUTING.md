# Contributing to Apex

## Getting Started

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Follow the [Coding Standards](docs/CODING_STANDARDS.md)
4. Run `npm run lint` and `npm run check` before committing
5. Submit a pull request to `develop`

## Pull Request Guidelines

- Keep PRs focused — one feature or fix per PR
- Include a description of what changed and why
- Reference any related issues
- Ensure CI passes before requesting review

## Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add product tabs section
fix: correct CLS on hero banner
perf: lazy load below-fold images
a11y: add focus trap to cart drawer
docs: update SEO strategy
```

## Code Review Checklist

- [ ] Follows coding standards
- [ ] No accessibility regressions
- [ ] No performance regressions
- [ ] Theme check passes
- [ ] Works with empty store (no products/collections)
