---
"react-router": patch
---

Improve route matching performance

- Avoid unnecessary extra calls to `matchRoutes` in data router scenarios
  - This includes adding back the optimization that was removed in `7.6.0` ([#13562](https://github.com/remix-run/react-router/pull/13562))
    - The issues that prompted the revert have been addressed by using the available router `matches` but always updating `match.route` to the latest route in the `manifest`
- When we do call `matchRoutes`, always try to use a pre-computed flattened/ranked route `branches` array to avoid extra calls to `flattenRoutes`/`rankRouteBranches`
