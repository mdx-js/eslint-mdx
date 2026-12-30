# Change Log

## 3.10.3

### Patch Changes

- [#703](https://github.com/mdx-js/eslint-mdx/pull/703) [`553487a`](https://github.com/mdx-js/eslint-mdx/commit/553487a3e969cae2db85a52107f159acc8acc577) Thanks [@ZhenyangZent](https://github.com/ZhenyangZent)! - Adjust `endColumn` by the trimmed line indentation in the markdown code block processor.
- Updated dependencies []:
  - eslint-mdx@3.10.3

## 3.10.2

### Patch Changes

- Updated dependencies [[`972986d`](https://github.com/mdx-js/eslint-mdx/commit/972986d8cbc93c079127a99c2f8af451b3499ab0)]:
  - eslint-mdx@3.10.2

## 3.10.1

### Patch Changes

- [#693](https://github.com/mdx-js/eslint-mdx/pull/693) [`304b957`](https://github.com/mdx-js/eslint-mdx/commit/304b95739f7ff845e61d91ecb19d1165bc243113) Thanks [@JounQin](https://github.com/JounQin)! - Deprecate the stringify-based autofixes from `mdx/remark`; enable the `native` config for targeted fixes. A one-time warning is emitted when a fallback fix is computed, and `deprecationWarnings: false` silences it.

- [#694](https://github.com/mdx-js/eslint-mdx/pull/694) [`fc570db`](https://github.com/mdx-js/eslint-mdx/commit/fc570dbaa2a8e81cab15a41804051bb7d2b243cc) Thanks [@JounQin](https://github.com/JounQin)! - Support `{ enabled: true }` on optionless native rules so they can be activated from ESLint without a remark config entry.
- Updated dependencies [[`c4cecb8`](https://github.com/mdx-js/eslint-mdx/commit/c4cecb847e074688ba501648ce88abfa27415d12)]:
  - eslint-mdx@3.10.1

## 3.10.0

### Minor Changes

- [`8ccf1a9`](https://github.com/mdx-js/eslint-mdx/commit/8ccf1a9a3abe3db5a30dd1472f75c3be98373305) Thanks [@JounQin](https://github.com/JounQin)! - Expose resolved remark configuration through parser services and add native ESLint implementations for the mapped `remark-lint` rules. The native rules are opt-in via the new `native` config; `base` / `flat` keep the stable `mdx/remark` behavior.

### Patch Changes

- Updated dependencies [[`8ccf1a9`](https://github.com/mdx-js/eslint-mdx/commit/8ccf1a9a3abe3db5a30dd1472f75c3be98373305)]:
  - eslint-mdx@3.10.0

## 3.9.5

### Patch Changes

- Updated dependencies [[`51bd834`](https://github.com/mdx-js/eslint-mdx/commit/51bd834d46f9db5de848078b199ac2847025be17)]:
  - eslint-mdx@3.9.5

## 3.9.4

### Patch Changes

- [#650](https://github.com/mdx-js/eslint-mdx/pull/650) [`d970e2b`](https://github.com/mdx-js/eslint-mdx/commit/d970e2bee206d9d06756cb7c8ca93c5af4841e79) Thanks [@JounQin](https://github.com/JounQin)! - fix: skip remark autofixes when output is unchanged or expands past 2x
- Updated dependencies []:
  - eslint-mdx@3.9.4

## 3.9.3

### Patch Changes

- [#648](https://github.com/mdx-js/eslint-mdx/pull/648) [`ee85742`](https://github.com/mdx-js/eslint-mdx/commit/ee8574214ba0aba5829251af7c0de5c036143f14) Thanks [@JounQin](https://github.com/JounQin)! - perf: compute remark differences only when fixes are applied
- Updated dependencies []:
  - eslint-mdx@3.9.3

## 3.9.2

### Patch Changes

- [#646](https://github.com/mdx-js/eslint-mdx/pull/646) [`928f50d`](https://github.com/mdx-js/eslint-mdx/commit/928f50d3554d9155dd309ccfa768de65f76753ae) Thanks [@JounQin](https://github.com/JounQin)! - perf: skip remark difference generation when there are no lint messages
- Updated dependencies []:
  - eslint-mdx@3.9.2

## 3.9.1

### Patch Changes

- [#629](https://github.com/mdx-js/eslint-mdx/pull/629) [`8241610`](https://github.com/mdx-js/eslint-mdx/commit/824161091084ce69c94686643f0116afb08448c7) Thanks [@paoValle](https://github.com/paoValle)! - fix: mute the code block rules under their @stylistic names too

  `eol-last` and `padded-blocks` were deprecated in ESLint v8.53.0 in favour of
  `@stylistic/eslint-plugin`, which carries them with its own prefix. The code
  blocks config switches both off, and now also switches off
  `@stylistic/eol-last` and `@stylistic/padded-blocks`, so the examples stay muted
  for users who run the plugin.

  The deprecated entries stay: a rule set to `off` that the installed ESLint no
  longer has is bypassed rather than resolved, so they are inert on the version
  that removes them and still mute the rule on the versions that have it.

  Closes [#601](https://github.com/mdx-js/eslint-mdx/issues/601).

- Updated dependencies []:
  - eslint-mdx@3.9.1

## 3.9.0

### Patch Changes

- [#634](https://github.com/mdx-js/eslint-mdx/pull/634) [`7921c79`](https://github.com/mdx-js/eslint-mdx/commit/7921c79fe49c64d82eb5c31725410c8aa33b2b52) Thanks [@JounQin](https://github.com/JounQin)! - fix: only apply remark fixes to the reported message range

  A remark fix used to rewrite the whole document, so unrelated formatting changes
  could conflict with `prettier/prettier` and produce circular fixes. Apply only the
  differences that overlap the reported message, as localized fixes.

  Closes [#491](https://github.com/mdx-js/eslint-mdx/issues/491).

- Updated dependencies [[`4241ceb`](https://github.com/mdx-js/eslint-mdx/commit/4241cebb0c654a6acaf94f00f4ae8044325b782f), [`5e0b172`](https://github.com/mdx-js/eslint-mdx/commit/5e0b1728b7d50dc3d3e1a75bfa8f2793004b1e07), [`d41d8ee`](https://github.com/mdx-js/eslint-mdx/commit/d41d8ee9204fa78855a850bbfb9979acff4b8145), [`1c675f4`](https://github.com/mdx-js/eslint-mdx/commit/1c675f47e83e614b31b6e93ac54a7cb86ee97f87), [`2c41867`](https://github.com/mdx-js/eslint-mdx/commit/2c418677453da02a9156483296bb8359021e0a79), [`43af536`](https://github.com/mdx-js/eslint-mdx/commit/43af5362758e8041d31eae582dcdfd7da9f17264), [`b476a1c`](https://github.com/mdx-js/eslint-mdx/commit/b476a1c4375c450ffde0eb4ee2e07d779eb6d44d), [`b3eb3bf`](https://github.com/mdx-js/eslint-mdx/commit/b3eb3bfc723dae7715e1b4a8b2dab4794385b418), [`fd72b28`](https://github.com/mdx-js/eslint-mdx/commit/fd72b28428a7a87b96ad9430b074c409bdd2608c)]:
  - eslint-mdx@3.9.0

## 3.8.3

### Patch Changes

- Updated dependencies [[`08ae03b`](https://github.com/mdx-js/eslint-mdx/commit/08ae03b0391c66c0ae2cafe38f7bec07179389cb)]:
  - eslint-mdx@3.8.3

## 3.8.2

### Patch Changes

- Updated dependencies [[`f07115b`](https://github.com/mdx-js/eslint-mdx/commit/f07115b9b14e6b4d0eb4635b92632af091863c56)]:
  - eslint-mdx@3.8.2

## 3.8.1

### Patch Changes

- [#615](https://github.com/mdx-js/eslint-mdx/pull/615) [`e36f2db`](https://github.com/mdx-js/eslint-mdx/commit/e36f2dbdaf5a8d350a492cc5655c42d8e5569edb) Thanks [@JounQin](https://github.com/JounQin)! - fix: support ESLint config inspector

- Updated dependencies []:
  - eslint-mdx@3.8.1

## 3.8.0

### Minor Changes

- [#608](https://github.com/mdx-js/eslint-mdx/pull/608) [`d7a37f5`](https://github.com/mdx-js/eslint-mdx/commit/d7a37f59b76a2d1e8782aee60a9f49764d4979c8) Thanks [@controversial](https://github.com/controversial)! - Adds `ecmaFeatures: { jsx: true }` to premade configs

### Patch Changes

- Updated dependencies []:
  - eslint-mdx@3.8.0

## 3.7.1

### Patch Changes

- Updated dependencies [[`a581355`](https://github.com/mdx-js/eslint-mdx/commit/a581355bb56f4c8def8adf5808fdc5b31f9418c6)]:
  - eslint-mdx@3.7.1

## 3.7.0

### Minor Changes

- [#602](https://github.com/mdx-js/eslint-mdx/pull/602) [`e189e74`](https://github.com/mdx-js/eslint-mdx/commit/e189e74c4a9f77cea0c398800652dd897d5fa071) Thanks [@astrochemx](https://github.com/astrochemx)! - feat: `eslint` 10 support

### Patch Changes

- [#606](https://github.com/mdx-js/eslint-mdx/pull/606) [`a381990`](https://github.com/mdx-js/eslint-mdx/commit/a38199079b79ba787fd4c7e50a34b15615ac727b) Thanks [@remcohaszing](https://github.com/remcohaszing)! - chore: use OIDC for publishing

- Updated dependencies [[`a381990`](https://github.com/mdx-js/eslint-mdx/commit/a38199079b79ba787fd4c7e50a34b15615ac727b), [`00a8369`](https://github.com/mdx-js/eslint-mdx/commit/00a836938fed26c4bd95358d25a0f045fcee6245)]:
  - eslint-mdx@3.7.0

## 3.6.2

### Patch Changes

- [#593](https://github.com/mdx-js/eslint-mdx/pull/593) [`3e862c7`](https://github.com/mdx-js/eslint-mdx/commit/3e862c7b260b0c2a23fca37ae4654d3a7664ed21) Thanks [@JounQin](https://github.com/JounQin)! - fix: set `processor` for flat config

- [#593](https://github.com/mdx-js/eslint-mdx/pull/593) [`3e862c7`](https://github.com/mdx-js/eslint-mdx/commit/3e862c7b260b0c2a23fca37ae4654d3a7664ed21) Thanks [@JounQin](https://github.com/JounQin)! - fix: prefer `context.languageOptions.parserOptions` over `context.parserOptions`

- Updated dependencies []:
  - eslint-mdx@3.6.2

## 3.6.1

### Patch Changes

- [#591](https://github.com/mdx-js/eslint-mdx/pull/591) [`a45ee72`](https://github.com/mdx-js/eslint-mdx/commit/a45ee72a71634fbc843596ba36dbc0cc569f0bba) Thanks [@JounQin](https://github.com/JounQin)! - fix: pass through `remarkConfigPath` of `parserOptions`

- Updated dependencies [[`a45ee72`](https://github.com/mdx-js/eslint-mdx/commit/a45ee72a71634fbc843596ba36dbc0cc569f0bba)]:
  - eslint-mdx@3.6.1

## 3.6.0

### Minor Changes

- [#589](https://github.com/mdx-js/eslint-mdx/pull/589) [`7b5e748`](https://github.com/mdx-js/eslint-mdx/commit/7b5e7489f59659df7cc8d03b5ed5354e0f8a452e) Thanks [@JounQin](https://github.com/JounQin)! - feat: support specifying `remarkConfigPath` manually

### Patch Changes

- Updated dependencies [[`7b5e748`](https://github.com/mdx-js/eslint-mdx/commit/7b5e7489f59659df7cc8d03b5ed5354e0f8a452e)]:
  - eslint-mdx@3.6.0

## 3.5.0

### Minor Changes

- [#580](https://github.com/mdx-js/eslint-mdx/pull/580) [`27da917`](https://github.com/mdx-js/eslint-mdx/commit/27da91768c55979f6d65bd6d0226403f05ef5470) Thanks [@renovate](https://github.com/apps/renovate) and [@JounQin](https://github.com/JounQin)! - refactor: target `ES2022` and drop unnecessary `tslib` dependency

### Patch Changes

- [#583](https://github.com/mdx-js/eslint-mdx/pull/583) [`8c9ef4b`](https://github.com/mdx-js/eslint-mdx/commit/8c9ef4beecd864a5083700021284af3a975681a1) Thanks [@JounQin](https://github.com/JounQin)! - fix: use unified `performSyncWork` for parsing with remark config

- Updated dependencies [[`27da917`](https://github.com/mdx-js/eslint-mdx/commit/27da91768c55979f6d65bd6d0226403f05ef5470)]:
  - eslint-mdx@3.5.0

## 3.4.2

### Patch Changes

- [#577](https://github.com/mdx-js/eslint-mdx/pull/577) [`b670ae4`](https://github.com/mdx-js/eslint-mdx/commit/b670ae4b6b8e509d278ab3a90834231666b98609) Thanks [@JounQin](https://github.com/JounQin)! - fix: remove buggy `module-sync` entry

- Updated dependencies [[`b670ae4`](https://github.com/mdx-js/eslint-mdx/commit/b670ae4b6b8e509d278ab3a90834231666b98609), [`b670ae4`](https://github.com/mdx-js/eslint-mdx/commit/b670ae4b6b8e509d278ab3a90834231666b98609)]:
  - eslint-mdx@3.4.2

## 3.4.1

### Patch Changes

- [#569](https://github.com/mdx-js/eslint-mdx/pull/569) [`c101877`](https://github.com/mdx-js/eslint-mdx/commit/c101877715455bd7663510459a4623086091df20) Thanks [@JounQin](https://github.com/JounQin)! - fix: `types` field should point to `.d.cts`

- Updated dependencies [[`c101877`](https://github.com/mdx-js/eslint-mdx/commit/c101877715455bd7663510459a4623086091df20), [`5b965b3`](https://github.com/mdx-js/eslint-mdx/commit/5b965b3b603af656c782f95c63126c1c5c4dfcc0)]:
  - eslint-mdx@3.4.1

## 3.4.0

### Minor Changes

- [#562](https://github.com/mdx-js/eslint-mdx/pull/562) [`3aa0f20`](https://github.com/mdx-js/eslint-mdx/commit/3aa0f20174361adce25f969bfb48a4fc214fcdff) Thanks [@JounQin](https://github.com/JounQin)! - refactor: remove unnecessary `loadEsmModule` helper, use native `import()` instead

- [#564](https://github.com/mdx-js/eslint-mdx/pull/564) [`2672044`](https://github.com/mdx-js/eslint-mdx/commit/267204411119fd25d498ceb727d54e94e2eafd26) Thanks [@JounQin](https://github.com/JounQin)! - feat: check nested code blocks without blank lines

- [#564](https://github.com/mdx-js/eslint-mdx/pull/564) [`2672044`](https://github.com/mdx-js/eslint-mdx/commit/267204411119fd25d498ceb727d54e94e2eafd26) Thanks [@JounQin](https://github.com/JounQin)! - feat: support mdx comments as ESLint directives

### Patch Changes

- [#567](https://github.com/mdx-js/eslint-mdx/pull/567) [`68b2028`](https://github.com/mdx-js/eslint-mdx/commit/68b202867f20587bb3d8dc8e0cd4706080e2f42b) Thanks [@JounQin](https://github.com/JounQin)! - fix: code block filename regexp group names missed

- Updated dependencies [[`3aa0f20`](https://github.com/mdx-js/eslint-mdx/commit/3aa0f20174361adce25f969bfb48a4fc214fcdff)]:
  - eslint-mdx@3.4.0

## 3.3.2

### Patch Changes

- [#558](https://github.com/mdx-js/eslint-mdx/pull/558) [`cb2a660`](https://github.com/mdx-js/eslint-mdx/commit/cb2a660fc1a712b0ac91a603f5b34f7b8a050aac) Thanks [@renovate](https://github.com/apps/renovate)! - fix(deps): pin dependencies, bump `synckit`

- Updated dependencies [[`cb2a660`](https://github.com/mdx-js/eslint-mdx/commit/cb2a660fc1a712b0ac91a603f5b34f7b8a050aac)]:
  - eslint-mdx@3.3.2

## 3.3.1

### Patch Changes

- [#554](https://github.com/mdx-js/eslint-mdx/pull/554) [`816a2a6`](https://github.com/mdx-js/eslint-mdx/commit/816a2a632a4c96c12e8b549321168db428a12917) Thanks [@JounQin](https://github.com/JounQin)! - chore: add `module-sync` entry

- Updated dependencies [[`816a2a6`](https://github.com/mdx-js/eslint-mdx/commit/816a2a632a4c96c12e8b549321168db428a12917)]:
  - eslint-mdx@3.3.1

## 3.3.0

### Minor Changes

- [#552](https://github.com/mdx-js/eslint-mdx/pull/552) [`1c31834`](https://github.com/mdx-js/eslint-mdx/commit/1c31834fa987452df774111e60c36e5912756ad7) Thanks [@JounQin](https://github.com/JounQin)! - feat: the new version is ESM primary, while commonjs is still supported.

  ESM migration:

  ```ts
  // before
  import eslintMdx from 'eslint-mdx'
  import eslintPluginMdx from 'eslint-plugin-mdx'
  ```

  ```ts
  // after
  import * as eslintMdx from 'eslint-mdx'
  import * as eslintPluginMdx from 'eslint-plugin-mdx'
  ```

### Patch Changes

- Updated dependencies [[`1c31834`](https://github.com/mdx-js/eslint-mdx/commit/1c31834fa987452df774111e60c36e5912756ad7)]:
  - eslint-mdx@3.3.0

## 3.2.0

### Minor Changes

- [#550](https://github.com/mdx-js/eslint-mdx/pull/550) [`f093ff9`](https://github.com/mdx-js/eslint-mdx/commit/f093ff9e2f159fffead825dd9f0ff97170e45441) Thanks [@JounQin](https://github.com/JounQin)! - chore: drop `eslint-plugin-markdown` dep

### Patch Changes

- Updated dependencies [[`f093ff9`](https://github.com/mdx-js/eslint-mdx/commit/f093ff9e2f159fffead825dd9f0ff97170e45441)]:
  - eslint-mdx@3.2.0

## 3.1.5

### Patch Changes

- [#521](https://github.com/mdx-js/eslint-mdx/pull/521) [`1a81c44`](https://github.com/mdx-js/eslint-mdx/commit/1a81c44a2dc9f4eff94e79f72cf7b7a82ae23de5) Thanks [@EthanShoeDev](https://github.com/EthanShoeDev)! - fix: `undefined` `place` in vFile message causes TypeError

  Many `remark-lint` errors do not set a place variable in the vFile
  message. This code should accept `undefined` for this field.

  fixes #520

- Updated dependencies []:
  - eslint-mdx@3.1.5

## 3.1.4

### Patch Changes

- [`d593901`](https://github.com/mdx-js/eslint-mdx/commit/d593901379672aeca11d4f60729a7eaa5762fe5c) Thanks [@JounQin](https://github.com/JounQin)! - fix: re-release as latest tag - close #517

- Updated dependencies [[`d593901`](https://github.com/mdx-js/eslint-mdx/commit/d593901379672aeca11d4f60729a7eaa5762fe5c)]:
  - eslint-mdx@3.1.4

## 3.1.3

### Patch Changes

- Updated dependencies [[`1f2dd73`](https://github.com/mdx-js/eslint-mdx/commit/1f2dd73c2be73cc6882e12a693530079c4dc74f1)]:
  - eslint-mdx@3.1.3

## 3.1.2

### Patch Changes

- Updated dependencies [[`f2067c1`](https://github.com/mdx-js/eslint-mdx/commit/f2067c1df1ebc06effaab119251db9247affbbd8)]:
  - eslint-mdx@3.1.2

## 3.1.1

### Patch Changes

- [#499](https://github.com/mdx-js/eslint-mdx/pull/499) [`97ade8f`](https://github.com/mdx-js/eslint-mdx/commit/97ade8f39bad40709bbf25ac5ec9750168281f8d) Thanks [@JounQin](https://github.com/JounQin)! - fix: incorrect docs due to prettier + mdx v2+ incompatible

- Updated dependencies [[`97ade8f`](https://github.com/mdx-js/eslint-mdx/commit/97ade8f39bad40709bbf25ac5ec9750168281f8d)]:
  - eslint-mdx@3.1.1

## 3.1.0

### Minor Changes

- [#497](https://github.com/mdx-js/eslint-mdx/pull/497) [`0f39ad0`](https://github.com/mdx-js/eslint-mdx/commit/0f39ad030fa95d458d4feb2beae506f23d5c9a67) Thanks [@JounQin](https://github.com/JounQin)! - feat: only enable `prettier/prettier` rule for `eslint-plugin-prettier` `<5.1.2`

### Patch Changes

- Updated dependencies []:
  - eslint-mdx@3.1.0

## 3.0.1

### Patch Changes

- [#493](https://github.com/mdx-js/eslint-mdx/pull/493) [`e3c225b`](https://github.com/mdx-js/eslint-mdx/commit/e3c225bbc3e3908984982adbdc259008081db852) Thanks [@JounQin](https://github.com/JounQin)! - fix: incompatible with some react rules: `jsx-curly-brace-presence`, `jsx-sort-props`, `self-closing-comp`

- Updated dependencies [[`e3c225b`](https://github.com/mdx-js/eslint-mdx/commit/e3c225bbc3e3908984982adbdc259008081db852), [`e3c225b`](https://github.com/mdx-js/eslint-mdx/commit/e3c225bbc3e3908984982adbdc259008081db852)]:
  - eslint-mdx@3.0.1

## 3.0.0

### Major Changes

- [#486](https://github.com/mdx-js/eslint-mdx/pull/486) [`508e7ce`](https://github.com/mdx-js/eslint-mdx/commit/508e7cef15d1cdafe2a4ac1c635b8c320567de46) Thanks [@JounQin](https://github.com/JounQin)! - feat!: bump all unified ecosystem dependencies, support mdx v3

- [#486](https://github.com/mdx-js/eslint-mdx/pull/486) [`508e7ce`](https://github.com/mdx-js/eslint-mdx/commit/508e7cef15d1cdafe2a4ac1c635b8c320567de46) Thanks [@JounQin](https://github.com/JounQin)! - chore!: require node >= 18, drop node 12, 14 and 16

### Patch Changes

- Updated dependencies [[`508e7ce`](https://github.com/mdx-js/eslint-mdx/commit/508e7cef15d1cdafe2a4ac1c635b8c320567de46), [`508e7ce`](https://github.com/mdx-js/eslint-mdx/commit/508e7cef15d1cdafe2a4ac1c635b8c320567de46)]:
  - eslint-mdx@3.0.0

## 2.2.0

### Minor Changes

- [#468](https://github.com/mdx-js/eslint-mdx/pull/468) [`5b04837`](https://github.com/mdx-js/eslint-mdx/commit/5b04837cfc8cc9881c18356f9fcd67105d423a75) Thanks [@JounQin](https://github.com/JounQin)! - feat: add metadata for parser, processor and plugin

- [#468](https://github.com/mdx-js/eslint-mdx/pull/468) [`5b04837`](https://github.com/mdx-js/eslint-mdx/commit/5b04837cfc8cc9881c18356f9fcd67105d423a75) Thanks [@JounQin](https://github.com/JounQin)! - feat: support new flat config - close #455

### Patch Changes

- Updated dependencies [[`5b04837`](https://github.com/mdx-js/eslint-mdx/commit/5b04837cfc8cc9881c18356f9fcd67105d423a75)]:
  - eslint-mdx@2.2.0

## 2.1.0

### Patch Changes

- Updated dependencies [[`58639a0`](https://github.com/mdx-js/eslint-mdx/commit/58639a0aa214ec930d07dada0afc1d1449c52a9e), [`9a71318`](https://github.com/mdx-js/eslint-mdx/commit/9a71318de1b6d8d5adac5b7cf7fba0526d294c49), [`296a319`](https://github.com/mdx-js/eslint-mdx/commit/296a319bf7f385d97c6d647e093233552e7d99b3)]:
  - eslint-mdx@2.1.0

## 2.0.5

### Patch Changes

- Updated dependencies [[`bebc564`](https://github.com/mdx-js/eslint-mdx/commit/bebc564fdf0587b2aa47bb13707031da676b851c), [`ff52be2`](https://github.com/mdx-js/eslint-mdx/commit/ff52be232611275307681a53c69ed40c3a419da1)]:
  - eslint-mdx@2.0.5

## 2.0.4

### Patch Changes

- Updated dependencies [[`fb3f154`](https://github.com/mdx-js/eslint-mdx/commit/fb3f154d89b6081d671e2590eb59fd2bf158a213)]:
  - eslint-mdx@2.0.4

## 2.0.3

### Patch Changes

- [#422](https://github.com/mdx-js/eslint-mdx/pull/422) [`d321cf2`](https://github.com/mdx-js/eslint-mdx/commit/d321cf26724631f1184fe57c5f0f365fe652bb68) Thanks [@JounQin](https://github.com/JounQin)! - chore(deps): bump (dev)dependencies

- Updated dependencies [[`2ae592a`](https://github.com/mdx-js/eslint-mdx/commit/2ae592a06b54e252dfbc1c79f9b2beeac9e7a418), [`d321cf2`](https://github.com/mdx-js/eslint-mdx/commit/d321cf26724631f1184fe57c5f0f365fe652bb68)]:
  - eslint-mdx@2.0.3

## 2.0.2

### Patch Changes

- [#412](https://github.com/mdx-js/eslint-mdx/pull/412) [`e69791`](https://github.com/mdx-js/eslint-mdx/commit/e6979104fbee6626bbe9d2ef6293d9f0084e5b54) Thanks [@EdisonSu768](https://github.com/EdisonSu768)! - fix: resolve circular imports in worker

- [#414](https://github.com/mdx-js/eslint-mdx/pull/414) [`58e529c`](https://github.com/mdx-js/eslint-mdx/commit/58e529cdee262455efb36a1e65dc10865d7d9146) Thanks [@JounQin](https://github.com/JounQin)! - chore(deps): upgrade `eslint-plugin-markdown` to `v3`

- Updated dependencies [[`58e529c`](https://github.com/mdx-js/eslint-mdx/commit/58e529cdee262455efb36a1e65dc10865d7d9146), [`58e529c`](https://github.com/mdx-js/eslint-mdx/commit/58e529cdee262455efb36a1e65dc10865d7d9146)]:
  - eslint-mdx@2.0.2

## [2.0.1](https://github.com/mdx-js/eslint-mdx/compare/v2.0.0...v2.0.1) (2022-06-29)

### Bug Fixes

- add missing unist-util-visit and vfile deps ([#405](https://github.com/mdx-js/eslint-mdx/issues/405)) ([6b4fea7](https://github.com/mdx-js/eslint-mdx/commit/6b4fea75c5b63c37b066d6fbd0a3abdf497ebc26))

# [2.0.0](https://github.com/mdx-js/eslint-mdx/compare/v2.0.0-next.6...v2.0.0) (2022-06-19)

**Note:** Version bump only for package eslint-plugin-mdx

# [2.0.0-next.6](https://github.com/mdx-js/eslint-mdx/compare/v2.0.0-next.5...v2.0.0-next.6) (2022-06-19)

**Note:** Version bump only for package eslint-plugin-mdx

# [1.17.0](https://github.com/mdx-js/eslint-mdx/compare/v1.16.0...v1.17.0) (2022-03-21)

### Features

- allow to ignore remark config ([#374](https://github.com/mdx-js/eslint-mdx/issues/374)) ([1c9e3fd](https://github.com/mdx-js/eslint-mdx/commit/1c9e3fdccbd7571cec4ea2758412ace1dfe19222))

# [1.16.0](https://github.com/mdx-js/eslint-mdx/compare/v1.15.1...v1.16.0) (2021-10-20)

### Features

- add support for eslint 8 ([#353](https://github.com/mdx-js/eslint-mdx/issues/353)) ([d47af33](https://github.com/mdx-js/eslint-mdx/commit/d47af33f86522a3292a8ad04f62191f12a3743a4))

## [1.15.1](https://github.com/mdx-js/eslint-mdx/compare/v1.15.0...v1.15.1) (2021-09-15)

**Note:** Version bump only for package eslint-plugin-mdx

# [1.15.0](https://github.com/mdx-js/eslint-mdx/compare/v1.14.1...v1.15.0) (2021-08-21)

### Features

- resolve custom remark config on parsing ([#337](https://github.com/mdx-js/eslint-mdx/issues/337)) ([94fcb4c](https://github.com/mdx-js/eslint-mdx/commit/94fcb4c1346d9bfdec61a8335b65e536d5b59ac4))

## [1.14.1](https://github.com/mdx-js/eslint-mdx/compare/v1.14.0...v1.14.1) (2021-07-14)

### Bug Fixes

- upgrade synckit v0.3.3 for node compatibility ([#326](https://github.com/mdx-js/eslint-mdx/issues/326)) ([a8e7584](https://github.com/mdx-js/eslint-mdx/commit/a8e75842ec1114c1d3524f5b07862edb6ad0290e))

# [1.14.0](https://github.com/mdx-js/eslint-mdx/compare/v1.13.0...v1.14.0) (2021-07-11)

### Features

- bump all upgradable deps, fix related usage ([#321](https://github.com/mdx-js/eslint-mdx/issues/321)) ([ea49cac](https://github.com/mdx-js/eslint-mdx/commit/ea49cacaedf72fb0bcf61aa84c3c0ea5e58f9733))
- call `creatSyncFn` lazily for performance ([#324](https://github.com/mdx-js/eslint-mdx/issues/324)) ([29fe669](https://github.com/mdx-js/eslint-mdx/commit/29fe6699d7e900c4e0437e8d5dc4d6e7301ce600))

# [1.13.0](https://github.com/mdx-js/eslint-mdx/compare/v1.12.0...v1.13.0) (2021-04-29)

### Bug Fixes

- only apply fix once for the whole file ([#309](https://github.com/mdx-js/eslint-mdx/issues/309)) ([47f100b](https://github.com/mdx-js/eslint-mdx/commit/47f100ba69ee4da5607b7411becc3f1cb340b8b7)), closes [#308](https://github.com/mdx-js/eslint-mdx/issues/308)

### Features

- fallback to async API on processSync error via synckit ([#307](https://github.com/mdx-js/eslint-mdx/issues/307)) ([94a08af](https://github.com/mdx-js/eslint-mdx/commit/94a08af03c9bcea05b7e3e3e0a0d1a9267c9a800))
- performance improvement via cache ([a893aa7](https://github.com/mdx-js/eslint-mdx/commit/a893aa7961d64564be349ee68002287450d1726c))
- use official eslint-plugin-markdown package ([#304](https://github.com/mdx-js/eslint-mdx/issues/304)) ([e6828be](https://github.com/mdx-js/eslint-mdx/commit/e6828bee09259511cbef5020a1f0f7c89bca9dd8))

# [1.12.0](https://github.com/mdx-js/eslint-mdx/compare/v1.11.1...v1.12.0) (2021-04-05)

### Bug Fixes

- check is eslint-plugin-react available ([#299](https://github.com/mdx-js/eslint-mdx/issues/299)) ([ed82698](https://github.com/mdx-js/eslint-mdx/commit/ed826983ca21341e4eca819428f596646f0aa533))
- result could be null in `plugins.reduce` ([#302](https://github.com/mdx-js/eslint-mdx/issues/302)) ([9ca50d0](https://github.com/mdx-js/eslint-mdx/commit/9ca50d090ed86b6d0fa8aa131f3c4e62bd83acf7))

### Features

- split markdown messages in postprocess ([#303](https://github.com/mdx-js/eslint-mdx/issues/303)) ([e8a2be0](https://github.com/mdx-js/eslint-mdx/commit/e8a2be01c74efa738c3a88d149d03386824119ca)), closes [/github.com/eslint/eslint-plugin-markdown/pull/183#discussion_r606859003](https://github.com//github.com/eslint/eslint-plugin-markdown/pull/183/issues/discussion_r606859003)

## [1.11.1](https://github.com/mdx-js/eslint-mdx/compare/v1.11.0...v1.11.1) (2021-03-21)

### Bug Fixes

- add helper getPositionAt to fix incorrect loc ([#293](https://github.com/mdx-js/eslint-mdx/issues/293)) ([260a07e](https://github.com/mdx-js/eslint-mdx/commit/260a07e8bccf76508f19df9501b78a8a402e8a34)), closes [#292](https://github.com/mdx-js/eslint-mdx/issues/292)
- clean up `rebass` which is not bundled with mdx ([#295](https://github.com/mdx-js/eslint-mdx/issues/295)) ([4974093](https://github.com/mdx-js/eslint-mdx/commit/49740939da02242f771aecdc4a6beaa48602023c))

# [1.11.0](https://github.com/mdx-js/eslint-mdx/compare/v1.10.0...v1.11.0) (2021-03-18)

### Bug Fixes

- cosmiconfig returns null if no config found ([#285](https://github.com/mdx-js/eslint-mdx/issues/285)) ([52d712a](https://github.com/mdx-js/eslint-mdx/commit/52d712a96471d8f6e31320cb718dfd0c1bb7ca65))

### Features

- fix incorrect node loc ([#288](https://github.com/mdx-js/eslint-mdx/issues/288)) ([c52039c](https://github.com/mdx-js/eslint-mdx/commit/c52039c566c9f6430a414992a24e755f050c332a)), closes [#287](https://github.com/mdx-js/eslint-mdx/issues/287)

# [1.10.0](https://github.com/mdx-js/eslint-mdx/compare/v1.9.1...v1.10.0) (2021-03-16)

### Features

- use eslint-plugin-markdown as processor! ([#283](https://github.com/mdx-js/eslint-mdx/issues/283)) ([abe30cb](https://github.com/mdx-js/eslint-mdx/commit/abe30cbfd62d89f700888053b01331bc74394bd2))
- use processor to display remark reports directly ([#281](https://github.com/mdx-js/eslint-mdx/issues/281)) ([5052eb8](https://github.com/mdx-js/eslint-mdx/commit/5052eb8eb638242c940ce4f48a1245ef07dd6fe4))

## [1.9.1](https://github.com/mdx-js/eslint-mdx/compare/v1.9.0...v1.9.1) (2021-03-11)

**Note:** Version bump only for package eslint-plugin-mdx

# [1.9.0](https://github.com/mdx-js/eslint-mdx/compare/v1.8.2...v1.9.0) (2021-02-22)

### Bug Fixes

- **deps:** update dependency eslint-plugin-react to ^7.21.2 ([204b294](https://github.com/mdx-js/eslint-mdx/commit/204b29499491d8b1a5ec3ba535bab77e783a036d))
- **deps:** update dependency remark-mdx to ^1.6.22 ([8692bf7](https://github.com/mdx-js/eslint-mdx/commit/8692bf70c75a3987a732044a96c9162272bbbe8a))

### Features

- bump (dev)Dependencies, fix: consider first jsx node as open tag - close [#272](https://github.com/mdx-js/eslint-mdx/issues/272) ([#273](https://github.com/mdx-js/eslint-mdx/issues/273)) ([cb846e9](https://github.com/mdx-js/eslint-mdx/commit/cb846e9a565de26f2f174b54f33092bd7f523399)), closes [#207](https://github.com/mdx-js/eslint-mdx/issues/207)

## [1.8.2](https://github.com/mdx-js/eslint-mdx/compare/v1.8.1...v1.8.2) (2020-08-23)

**Note:** Version bump only for package eslint-plugin-mdx

## [1.8.1](https://github.com/mdx-js/eslint-mdx/compare/v1.8.0...v1.8.1) (2020-08-05)

**Note:** Version bump only for package eslint-plugin-mdx

# [1.8.0](https://github.com/mdx-js/eslint-mdx/compare/v1.7.1...v1.8.0) (2020-08-05)

### Features

- remark-mdx is not compatible with normal markdown syntaxes ([#206](https://github.com/mdx-js/eslint-mdx/issues/206)) ([3413315](https://github.com/mdx-js/eslint-mdx/commit/3413315f2305ada846008c67fec83644a426b3b9))

## [1.7.1](https://github.com/mdx-js/eslint-mdx/compare/v1.7.0...v1.7.1) (2020-07-14)

### Bug Fixes

- compatibility with typescript-eslint ([#209](https://github.com/mdx-js/eslint-mdx/issues/209)) ([28dc160](https://github.com/mdx-js/eslint-mdx/commit/28dc160ca108ca44e4f2be3a1d7d645275c2ea6c))

# [1.7.0](https://github.com/mdx-js/eslint-mdx/compare/v1.6.9...v1.7.0) (2020-05-26)

### Bug Fixes

- **deps:** update dependency remark-parse to ^8.0.1 ([a16ebb0](https://github.com/mdx-js/eslint-mdx/commit/a16ebb0ba045d2f39e862a3f915fd5089f2f4594))

### Features

- catch remark process error ([80686eb](https://github.com/mdx-js/eslint-mdx/commit/80686eb0e9cb7e0f8d468d9616b85c1f7ebc6cca))

## [1.6.9](https://github.com/mdx-js/eslint-mdx/compare/v1.6.8...v1.6.9) (2020-04-12)

**Note:** Version bump only for package eslint-plugin-mdx

## [1.6.8](https://github.com/mdx-js/eslint-mdx/compare/v1.6.6...v1.6.8) (2020-01-26)

**Note:** Version bump only for package eslint-plugin-mdx

## [1.6.7](https://github.com/mdx-js/eslint-mdx/compare/v1.6.5...v1.6.7) (2020-01-26)

**Note:** Version bump only for package eslint-plugin-mdx

## [1.6.5](https://github.com/mdx-js/eslint-mdx/compare/v1.6.4...v1.6.5) (2019-12-17)

### Bug Fixes

- add `prepublishOnly` lifecycle script, close [#116](https://github.com/mdx-js/eslint-mdx/issues/116) ([#117](https://github.com/mdx-js/eslint-mdx/issues/117)) ([785117b](https://github.com/mdx-js/eslint-mdx/commit/785117ba3178c698710907e032f59a38289a844b))

## [1.6.4](https://github.com/mdx-js/eslint-mdx/compare/v1.6.3...v1.6.4) (2019-12-10)

### Bug Fixes

- change organization of project repository to mdx-js :tada: ([275b9dc](https://github.com/mdx-js/eslint-mdx/commit/275b9dce5a8b5619d873c841793ef1c5e0bf7f39))

## [1.6.3](https://github.com/rx-ts/eslint-mdx/compare/v1.6.2...v1.6.3) (2019-11-11)

### Bug Fixes

- **dpes:** bump cosmiconfig to v6.0.0 ([712c872](https://github.com/rx-ts/eslint-mdx/commit/712c8726c8b7ff59f4d3620f8a2de18936dd3487))

## [1.6.2](https://github.com/rx-ts/eslint-mdx/compare/v1.6.1...v1.6.2) (2019-11-03)

**Note:** Version bump only for package eslint-plugin-mdx

## [1.6.1](https://github.com/rx-ts/eslint-mdx/compare/v1.6.0...v1.6.1) (2019-10-23)

**Note:** Version bump only for package eslint-plugin-mdx

# [1.6.0](https://github.com/rx-ts/eslint-mdx/compare/v1.5.9...v1.6.0) (2019-10-23)

**Note:** Version bump only for package eslint-plugin-mdx

## [1.5.9](https://github.com/rx-ts/eslint-mdx/compare/v1.5.7...v1.5.9) (2019-10-22)

### Bug Fixes

- package content been cleared unexpectedly ([9b8dd3e](https://github.com/rx-ts/eslint-mdx/commit/9b8dd3e91c06088f66448939f99c33511f37fe7f))

## [1.5.7](https://github.com/rx-ts/eslint-mdx/compare/v1.5.6...v1.5.7) (2019-10-22)

### Bug Fixes

- always pass through parserOptions ([6d58ad8](https://github.com/rx-ts/eslint-mdx/commit/6d58ad84e9ebed6bf2b0f057e55a0669da547ee0))

## [1.5.6](https://github.com/rx-ts/eslint-mdx/compare/v1.5.5...v1.5.6) (2019-10-06)

### Bug Fixes

- **deps:** bump (dev)Dependencies, simplify output structure, prefer esm ([463ed4d](https://github.com/rx-ts/eslint-mdx/commit/463ed4d))

## [1.5.5](https://github.com/rx-ts/eslint-mdx/compare/v1.5.4...v1.5.5) (2019-09-23)

**Note:** Version bump only for package eslint-plugin-mdx

## [1.5.4](https://github.com/rx-ts/eslint-mdx/compare/v1.5.3...v1.5.4) (2019-09-23)

**Note:** Version bump only for package eslint-plugin-mdx

## [1.5.3](https://github.com/rx-ts/eslint-mdx/compare/v1.5.2...v1.5.3) (2019-09-23)

### Bug Fixes

- react could be unavailable, add hardcoded component names to… ([#70](https://github.com/rx-ts/eslint-mdx/issues/70)) ([0281fb3](https://github.com/rx-ts/eslint-mdx/commit/0281fb3))

## [1.5.2](https://github.com/rx-ts/eslint-mdx/compare/v1.5.1...v1.5.2) (2019-09-21)

**Note:** Version bump only for package eslint-plugin-mdx

## [1.5.1](https://github.com/rx-ts/eslint-mdx/compare/v1.5.0...v1.5.1) (2019-09-21)

### Bug Fixes

- correct repository field in package.json, bump devDependencies ([68799e1](https://github.com/rx-ts/eslint-mdx/commit/68799e1))

# [1.5.0](https://github.com/rx-ts/eslint-mdx/compare/v1.4.6...v1.5.0) (2019-09-16)

### Bug Fixes

- ts-jest@24.1.0 breaks tests ([5dad8a5](https://github.com/rx-ts/eslint-mdx/commit/5dad8a5))

### Features

- **configs:** support overrides in recommended config for eslint>=6.4.0 ([f6ee675](https://github.com/rx-ts/eslint-mdx/commit/f6ee675))

## [1.4.6](https://github.com/rx-ts/eslint-mdx/compare/v1.4.5...v1.4.6) (2019-09-09)

### Bug Fixes

- **deps:** update dependency remark-stringify to ^7.0.3 ([#61](https://github.com/rx-ts/eslint-mdx/issues/61)) ([849d9a1](https://github.com/rx-ts/eslint-mdx/commit/849d9a1))

## [1.4.5](https://github.com/rx-ts/eslint-mdx/compare/v1.4.4...v1.4.5) (2019-09-09)

**Note:** Version bump only for package eslint-plugin-mdx

## [1.4.4](https://github.com/rx-ts/eslint-mdx/compare/v1.4.3...v1.4.4) (2019-09-09)

**Note:** Version bump only for package eslint-plugin-mdx

## [1.4.3](https://github.com/rx-ts/eslint-mdx/compare/v1.4.2...v1.4.3) (2019-09-07)

### Bug Fixes

- **core:** add missing dependencies although it worked ([b742150](https://github.com/rx-ts/eslint-mdx/commit/b742150))

## [1.4.2](https://github.com/rx-ts/eslint-mdx/compare/v1.4.1...v1.4.2) (2019-09-04)

**Note:** Version bump only for package eslint-plugin-mdx

## [1.4.1](https://github.com/rx-ts/eslint-mdx/compare/v1.4.0...v1.4.1) (2019-09-01)

**Note:** Version bump only for package eslint-plugin-mdx

# [1.4.0](https://github.com/rx-ts/eslint-mdx/compare/v1.3.1...v1.4.0) (2019-08-22)

### Features

- add support of linting plain markdown files ([9979c79](https://github.com/rx-ts/eslint-mdx/commit/9979c79))

## [1.3.1](https://github.com/rx-ts/eslint-mdx/compare/v1.3.0...v1.3.1) (2019-08-22)

### Bug Fixes

- resolve relative plugin correctly ([99de99a](https://github.com/rx-ts/eslint-mdx/commit/99de99a))

# [1.3.0](https://github.com/rx-ts/eslint-mdx/compare/v1.2.1...v1.3.0) (2019-08-22)

### Features

- resolve remark plugin with prefix `remark-` automatically ([5284395](https://github.com/rx-ts/eslint-mdx/commit/5284395))

## [1.2.1](https://github.com/rx-ts/eslint-mdx/compare/v1.2.0...v1.2.1) (2019-08-21)

### Bug Fixes

- auto disable rule file-extension in favor of option `extensions` ([2338345](https://github.com/rx-ts/eslint-mdx/commit/2338345))

# [1.2.0](https://github.com/rx-ts/eslint-mdx/compare/v1.1.1...v1.2.0) (2019-08-21)

### Features

- add support of partial + processing with filename, close [#49](https://github.com/rx-ts/eslint-mdx/issues/49) ([4383a1e](https://github.com/rx-ts/eslint-mdx/commit/4383a1e))

## [1.1.1](https://github.com/rx-ts/eslint-mdx/compare/v1.1.0...v1.1.1) (2019-08-21)

### Bug Fixes

- cosmiconfig result could be null ([f78dd01](https://github.com/rx-ts/eslint-mdx/commit/f78dd01))

## [1.1.0](https://github.com/rx-ts/eslint-mdx/compare/v0.11.2...v1.1.0) (2019-08-21)

### Features

- feat: integrate with remark plugins without remark-lint, close #19 ([4b50e27](https://github.com/rx-ts/eslint-mdx/commit/4b50e27))
- feat: rename plugin to `eslint-plugin-mdx`, thanks to @azz ([3c6fd15](https://github.com/rx-ts/eslint-mdx/commit/3c6fd15))

## [0.11.2](https://github.com/rx-ts/eslint-mdx/compare/v0.11.1...v0.11.2) (2019-08-13)

**Note:** Version bump only for package @rxts/eslint-plugin-mdx

## [0.11.1](https://github.com/rx-ts/eslint-mdx/compare/v0.11.0...v0.11.1) (2019-08-12)

**Note:** Version bump only for package @rxts/eslint-plugin-mdx

# [0.11.0](https://github.com/rx-ts/eslint-mdx/compare/v0.10.0...v0.11.0) (2019-08-11)

### Features

- all rebass components considered as global variables ([a36a69b](https://github.com/rx-ts/eslint-mdx/commit/a36a69b))
- overrides react/jsx-no-undef to allow globals ([f7d5194](https://github.com/rx-ts/eslint-mdx/commit/f7d5194))

# [0.10.0](https://github.com/rx-ts/eslint-mdx/compare/v0.9.11...v0.10.0) (2019-08-11)

### Features

- remove deprecated functions, test coverage 100% ([fd2694e](https://github.com/rx-ts/eslint-mdx/commit/fd2694e))

## [0.9.11](https://github.com/rx-ts/eslint-mdx/compare/v0.9.10...v0.9.11) (2019-08-10)

**Note:** Version bump only for package @rxts/eslint-plugin-mdx

## [0.9.10](https://github.com/rx-ts/eslint-mdx/compare/v0.9.9...v0.9.10) (2019-08-10)

**Note:** Version bump only for package @rxts/eslint-plugin-mdx

## [0.9.9](https://github.com/rx-ts/eslint-mdx/compare/v0.9.8...v0.9.9) (2019-08-10)

**Note:** Version bump only for package @rxts/eslint-plugin-mdx

## [0.9.8](https://github.com/rx-ts/eslint-mdx/compare/v0.9.6...v0.9.8) (2019-08-10)

**Note:** Version bump only for package @rxts/eslint-plugin-mdx

## [0.9.6](https://github.com/rx-ts/eslint-mdx/compare/v0.9.5...v0.9.6) (2019-08-07)

### Bug Fixes

- custom parser resolved undefined error ([1bbb1ff](https://github.com/rx-ts/eslint-mdx/commit/1bbb1ff))

## [0.9.5](https://github.com/rx-ts/eslint-mdx/compare/v0.9.3...v0.9.5) (2019-08-05)

### Bug Fixes

- options unchangeable issue for default parser ([e76c483](https://github.com/rx-ts/eslint-mdx/commit/e76c483))

## [0.9.4](https://github.com/rx-ts/eslint-mdx/compare/v0.9.3...v0.9.4) (2019-08-05)

### Bug Fixes

- adjacent jsx nodes should be allowed in mdx ([8456381](https://github.com/rx-ts/eslint-mdx/commit/8456381))
- skip combine jsx nodes for root/jsx node ([90583f7](https://github.com/rx-ts/eslint-mdx/commit/90583f7))

## [0.9.3](https://github.com/rx-ts/eslint-mdx/compare/v0.9.1...v0.9.3) (2019-08-04)

### Bug Fixes

- error from typescript parser in plain object ([f634e40](https://github.com/rx-ts/eslint-mdx/commit/f634e40))

## [0.9.1](https://github.com/rx-ts/eslint-mdx/compare/v0.9.0...v0.9.1) (2019-08-03)

### Bug Fixes

- always extends base config ([530160a](https://github.com/rx-ts/eslint-mdx/commit/530160a))

## [0.9.0](https://github.com/rx-ts/eslint-mdx/compare/v0.8.1...v0.9.0) (2019-08-03)

### Features

- support other extensions, detect parsers automatically ([5386098](https://github.com/rx-ts/eslint-mdx/commit/5386098))

## [0.8.1](https://github.com/rx-ts/eslint-mdx/compare/v0.7.1...v0.8.1) (2019-08-03)

### Features

- split into two packages, use lerna as publisher ([#22](https://github.com/rx-ts/eslint-mdx/issues/22)) ([349b1ff](https://github.com/rx-ts/eslint-mdx/commit/349b1ff)), closes [#21](https://github.com/rx-ts/eslint-mdx/issues/21)

## [0.8.0](https://github.com/rx-ts/eslint-mdx/compare/v0.7.1...v0.8.0) (2019-08-03)

### Features

- split into two packages, use lerna as publisher ([#22](https://github.com/rx-ts/eslint-mdx/issues/22)) ([349b1ff](https://github.com/rx-ts/eslint-mdx/commit/349b1ff)), closes [#21](https://github.com/rx-ts/eslint-mdx/issues/21)

## [0.7.1](https://github.com/rx-ts/eslint-mdx/compare/v0.7.0...v0.7.1) (2019-08-03)

### Features

- export a parse function for compatibility usage ([0fdaf9f](https://github.com/rx-ts/eslint-mdx/commit/0fdaf9f))

## [0.7.0](https://github.com/rx-ts/eslint-mdx/compare/v0.6.0...v0.7.0) (2019-08-02)

### Features

- add new rule no-unescaped-entities ([dca8633](https://github.com/rx-ts/eslint-mdx/commit/dca8633))

## [0.6.0](https://github.com/rx-ts/eslint-mdx/compare/v0.5.0...v0.6.0) (2019-08-02)

### Features

- add new rule `no-jsx-html-comments`, close [#13](https://github.com/rx-ts/eslint-mdx/issues/13) ([67ba91e](https://github.com/rx-ts/eslint-mdx/commit/67ba91e))
- processor support for normalize comments in jsx [ci skip] ([114831c](https://github.com/rx-ts/eslint-mdx/commit/114831c))

## [0.5.0](https://github.com/rx-ts/eslint-mdx/compare/v0.4.1...v0.5.0) (2019-07-31)

### Features

- add `@rxts/mdx/no-unused-expressions` rule to replace eslint's ([5d62b55](https://github.com/rx-ts/eslint-mdx/commit/5d62b55))

## [0.4.1](https://github.com/rx-ts/eslint-mdx/compare/v0.4.0...v0.4.1) (2019-07-31)

### Features

- perf: extract `parseMdx`, exports everything in package ([1f965a1](https://github.com/rx-ts/eslint-mdx/commit/1f965a1))

## [0.4.0](https://github.com/rx-ts/eslint-mdx/compare/v0.3.1...v0.4.0) (2019-07-31)

### Features

- add body and comments into ast, fix [#12](https://github.com/rx-ts/eslint-mdx/issues/12) ([5b28bd5](https://github.com/rx-ts/eslint-mdx/commit/5b28bd5))

## [0.3.1](https://github.com/rx-ts/eslint-mdx/compare/v0.3.0...v0.3.1) (2019-07-30)

### Bug Fixes

- `.*` could not match multi lines, use `[\s\S]*` instead, close [#4](https://github.com/rx-ts/eslint-mdx/issues/4) ([f7e7efe](https://github.com/rx-ts/eslint-mdx/commit/f7e7efe))

## [0.3.0](https://github.com/rx-ts/eslint-mdx/compare/v0.2.1...v0.3.0) (2019-07-30)

### Bug Fixes

- inline jsx and comment parsing error, close [#4](https://github.com/rx-ts/eslint-mdx/issues/4), [#7](https://github.com/rx-ts/eslint-mdx/issues/7) ([5297a0b](https://github.com/rx-ts/eslint-mdx/commit/5297a0b))

## [0.2.1](https://github.com/rx-ts/eslint-mdx/compare/v0.2.0...v0.2.1) (2019-07-30)

### Bug Fixes

- eslint@5 is actually supported ([e470ddc](https://github.com/rx-ts/eslint-mdx/commit/e470ddc))

## [0.2.0](https://github.com/rx-ts/eslint-mdx/compare/v0.1.3...v0.2.0) (2019-07-30)

### Features

- support custom parser like babel-eslint ([b718574](https://github.com/rx-ts/eslint-mdx/commit/b718574))

## [0.1.3](https://github.com/rx-ts/eslint-mdx/compare/v0.1.2...v0.1.3) (2019-07-29)

### Bug Fixes

- upgrade peer dependency eslint to >= 6.0.0 ([#3](https://github.com/rx-ts/eslint-mdx/issues/3) [#4](https://github.com/rx-ts/eslint-mdx/issues/4)) ([f0ab288](https://github.com/rx-ts/eslint-mdx/commit/f0ab288))

## [0.1.2](https://github.com/rx-ts/eslint-mdx/compare/v0.1.1...v0.1.2) (2019-07-29)

### Bug Fixes

- show correct column and line on lint error ([90c5390](https://github.com/rx-ts/eslint-mdx/commit/90c5390))

## [0.1.1](https://github.com/rx-ts/eslint-mdx/compare/v0.1.0...v0.1.1) (2019-07-29)

### Bug Fixes

- overrides in node_modules seems not working ([d2f1535](https://github.com/rx-ts/eslint-mdx/commit/d2f1535))

## 0.1.0 (2019-07-29)

### Features

- traverse ast nodes ([6a71e25](https://github.com/rx-ts/eslint-mdx/commit/6a71e25))
