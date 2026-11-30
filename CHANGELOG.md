# Changelog

## [2.15.1](https://github.com/bitrix24/b24ui/compare/v2.15.0...v2.15.1) (2026-11-30)


### Bug Fixes

* **page-columns:** align card columns in Safari ([#804](https://github.com/bitrix24/b24ui/issues/804)) ([c8c99fd](https://github.com/bitrix24/b24ui/commit/c8c99fd9b6de83374305740005f9aef37ebc9200))

## [2.15.0](https://github.com/bitrix24/b24ui/compare/v2.14.0...v2.15.0) (2026-10-16)


### Features

* **App:** follow the `@nuxtjs/i18n` locale (nuxt/ui@43ba8a0) ([#779](https://github.com/bitrix24/b24ui/issues/779)) ([8cb6763](https://github.com/bitrix24/b24ui/commit/8cb67630c93bef15705590bc23f0bc00d68d79f9))
* **Calendar:** add `yearsPerPage` prop (nuxt/ui@cc4acae) ([#715](https://github.com/bitrix24/b24ui/issues/715)) ([4601f04](https://github.com/bitrix24/b24ui/commit/4601f0428f50c075d13387f68015825b851ccd6d))
* **Chart:** new component (nuxt/ui@8b37286) ([#785](https://github.com/bitrix24/b24ui/issues/785)) ([5172f2b](https://github.com/bitrix24/b24ui/commit/5172f2bd21ad3665f369901c350ca62cbf3d55aa))
* **ChatReasoning:** add `autoOpen` prop (nuxt/ui@dad748e) ([#704](https://github.com/bitrix24/b24ui/issues/704)) ([aecef09](https://github.com/bitrix24/b24ui/commit/aecef0901175a8bef74fd6dcd3b2e5cb12dee8b1))
* **CheckboxGroup:** add `max` prop (nuxt/ui@63a0c05) ([#732](https://github.com/bitrix24/b24ui/issues/732)) ([f4c9e75](https://github.com/bitrix24/b24ui/commit/f4c9e75190afcbd52065999f9079c67b45d83e74))
* **components:** add `loop` prop (nuxt/ui@a96f56f) ([#730](https://github.com/bitrix24/b24ui/issues/730)) ([19167c8](https://github.com/bitrix24/b24ui/commit/19167c81e2a682f944f8441d0e4b9b0f8a2e6bff))
* **components:** allow controlling heading element via `as` prop (nuxt/ui@623d6d2) ([#766](https://github.com/bitrix24/b24ui/issues/766)) ([10abbc3](https://github.com/bitrix24/b24ui/commit/10abbc3cc61e3692f4f3b353a08679c39e803e95))
* **ContextMenu:** add `open` and `pressOpenDelay` props (nuxt/ui@73c489b) ([#735](https://github.com/bitrix24/b24ui/issues/735)) ([f83a69a](https://github.com/bitrix24/b24ui/commit/f83a69a8a0a5151a1f088d97eeb2ded7dd68e144))
* **FileUpload:** add `reject` event for dropped files (nuxt/ui@c8f5ffc) ([#744](https://github.com/bitrix24/b24ui/issues/744)) ([a67d01a](https://github.com/bitrix24/b24ui/commit/a67d01a23cde2b1f8b4a3c164dcbdd12a3f89820))
* **FileUpload:** support custom file items in `v-model` (nuxt/ui@a352073) ([#755](https://github.com/bitrix24/b24ui/issues/755)) ([3d35d35](https://github.com/bitrix24/b24ui/commit/3d35d35a866dea5bd95c36d3204bbb4c41cadf93))
* **InputMenu:** add default slot (nuxt/ui@3274113) ([#705](https://github.com/bitrix24/b24ui/issues/705)) ([af25c33](https://github.com/bitrix24/b24ui/commit/af25c33a788c7bb916689509cdccdb7d144e8e42))
* **InputNumber:** add `startingValue` and `allowInvalid` props (nuxt/ui@d856ec3) ([#733](https://github.com/bitrix24/b24ui/issues/733)) ([6a9b112](https://github.com/bitrix24/b24ui/commit/6a9b1124c6160ff68373f11d8cda57844c4bd50a))
* **module:** export prose components from `@bitrix24/b24ui-nuxt/components/prose` (nuxt/ui@5c302c3) ([#718](https://github.com/bitrix24/b24ui/issues/718)) ([29a21c7](https://github.com/bitrix24/b24ui/commit/29a21c7b069a6c248380869f9f136089a557dbe2))
* **NavigationMenu:** add `viewport` prop (nuxt/ui@4a3464e) ([#703](https://github.com/bitrix24/b24ui/issues/703)) ([e8692b9](https://github.com/bitrix24/b24ui/commit/e8692b965966436acbc1c56a66d9d07abaf372ab))
* **ProsePrompt:** add `prompt` prop (nuxt/ui@8c92e5f) ([#756](https://github.com/bitrix24/b24ui/issues/756)) ([cfa2eda](https://github.com/bitrix24/b24ui/commit/cfa2eda303f025fb913076aa00b9fb6060c07c9c))
* **Sidebar:** add `breakpoint` prop (nuxt/ui@2113daa) ([#729](https://github.com/bitrix24/b24ui/issues/729)) ([2450afb](https://github.com/bitrix24/b24ui/commit/2450afbb841ce760e5e5dea63bab4a2e239685b8))
* **Toast:** add `closeOnClick` to actions (nuxt/ui@378873a) ([#734](https://github.com/bitrix24/b24ui/issues/734)) ([b31af2e](https://github.com/bitrix24/b24ui/commit/b31af2e0c82d0e789b1135b3e2e1db1ed6cd0457))


### Bug Fixes

* **App:** forward `nonce` prop (nuxt/ui@9271533) ([#714](https://github.com/bitrix24/b24ui/issues/714)) ([d0d28bf](https://github.com/bitrix24/b24ui/commit/d0d28bf29d6e3dde7912a04c5dcea88521fc947c))
* **Avatar,Listbox:** replace nonexistent `text-<n>` font sizes with theme tokens ([#738](https://github.com/bitrix24/b24ui/issues/738)) ([7ef1dbd](https://github.com/bitrix24/b24ui/commit/7ef1dbdfacf0ff8f23790a5d537331ed8438ebe9))
* **Chart:** render tooltip above center slot (nuxt/ui@5cf6b3a) ([#786](https://github.com/bitrix24/b24ui/issues/786)) ([0a4f281](https://github.com/bitrix24/b24ui/commit/0a4f2814f6dedb88e4a8b7c1afd06f19d1404f36))
* **ChatMessages/ChatPromptSubmit:** add accessible names to icon buttons (nuxt/ui@3cd30e0) ([#721](https://github.com/bitrix24/b24ui/issues/721)) ([b0dbcb2](https://github.com/bitrix24/b24ui/commit/b0dbcb21c4ed6093d7f5f97b22ba7718232f486f))
* **ChatPrompt:** submit with POST so input cannot leak via GET before hydration (nuxt/ui@57f7699) ([#664](https://github.com/bitrix24/b24ui/issues/664)) ([f5fc47e](https://github.com/bitrix24/b24ui/commit/f5fc47e01247e3c63e17d49551aa7af6d3016ac1))
* **ColorModeButton:** resolve label after mount (nuxt/ui@9a12b1f) ([#746](https://github.com/bitrix24/b24ui/issues/746)) ([852e17b](https://github.com/bitrix24/b24ui/commit/852e17bb04760d076fd63d9220fa17848cf00853))
* **components:** localize hardcoded accessibility labels (nuxt/ui@fc7137c) ([#772](https://github.com/bitrix24/b24ui/issues/772)) ([7a7e83a](https://github.com/bitrix24/b24ui/commit/7a7e83ab4576ae2a5ba04ebdd76dae21005aa102))
* **components:** prevent empty trailing slot when loading (nuxt/ui@1f46ce1) ([#747](https://github.com/bitrix24/b24ui/issues/747)) ([79b7d95](https://github.com/bitrix24/b24ui/commit/79b7d959c47a540656204474c9365f6d25140317))
* **components:** spin trailing loading icon with avatar (nuxt/ui@2fc9ba0) ([#751](https://github.com/bitrix24/b24ui/issues/751)) ([6bc6da5](https://github.com/bitrix24/b24ui/commit/6bc6da56b77a33099741257d82d9d4baef7edb4a))
* **ContentSearch,DashboardSearch:** handle `undefined` selection when an item is toggled off (nuxt/ui@14f13af) ([#754](https://github.com/bitrix24/b24ui/issues/754)) ([3c465dc](https://github.com/bitrix24/b24ui/commit/3c465dce6c7727d1217ecd74db9c4b0cb698b204))
* **ContentToc:** raise list min height (nuxt/ui@2b535b0) ([#699](https://github.com/bitrix24/b24ui/issues/699)) ([b78a443](https://github.com/bitrix24/b24ui/commit/b78a443c92a2e932349961d0ea5f2a4120edbcc9))
* **DashboardPanel,DashboardSidebar:** drop self-cancelling border classes ([#742](https://github.com/bitrix24/b24ui/issues/742)) ([94737ff](https://github.com/bitrix24/b24ui/commit/94737ffa1900a808689661c933c4fadb04e9d02d)), closes [#709](https://github.com/bitrix24/b24ui/issues/709)
* **DashboardSidebar/Header:** use translated toggle label as menu dialog title (nuxt/ui@51e98da) ([#672](https://github.com/bitrix24/b24ui/issues/672)) ([d60f7d9](https://github.com/bitrix24/b24ui/commit/d60f7d919e4bcbf50f338eb5b70f48003647689d))
* **Drawer:** don't disable body pointer events with `noBodyStyles` (nuxt/ui@04f253e) ([#770](https://github.com/bitrix24/b24ui/issues/770)) ([32b3f35](https://github.com/bitrix24/b24ui/commit/32b3f352a16c177f6c2628d3eeae45dcfe92709c))
* **Drawer:** emit `after:leave` and `after:enter` when the animation ends (nuxt/ui@5cd317b) ([#702](https://github.com/bitrix24/b24ui/issues/702)) ([2f8ce32](https://github.com/bitrix24/b24ui/commit/2f8ce324dd65a23c138e28ed04409467218ce982))
* **Editor:** align link styles with prose (nuxt/ui@f943f20) ([#725](https://github.com/bitrix24/b24ui/issues/725)) ([3bb026a](https://github.com/bitrix24/b24ui/commit/3bb026ad857f79201c5be4bde0527eef2e8f23f2))
* **FileUpload:** make `highlight` visible with the current border color ([#740](https://github.com/bitrix24/b24ui/issues/740)) ([3d25861](https://github.com/bitrix24/b24ui/commit/3d25861ae697c8f2605640fe794eab12e26bb468))
* **FileUpload:** make the `dropzone` prop reactive (nuxt/ui@f4322e7) ([#791](https://github.com/bitrix24/b24ui/issues/791)) ([058c804](https://github.com/bitrix24/b24ui/commit/058c80425d5ca2b4e4a273ee0471f2d1e7c6eabd))
* **Form:** accept empty values in `state` type (nuxt/ui@a59a3a3) ([#745](https://github.com/bitrix24/b24ui/issues/745)) ([8b701da](https://github.com/bitrix24/b24ui/commit/8b701da50fab6c39de7c73486daaf8eba579e96c))
* **Form:** keep dirty state and validation in sync with input (nuxt/ui@56b1156) ([#669](https://github.com/bitrix24/b24ui/issues/669)) ([4a21ba8](https://github.com/bitrix24/b24ui/commit/4a21ba8f8547b990ce2a900f323550faa796719c))
* **Form:** merge unnamed nested forms into a parent without schema (nuxt/ui@384fdc1) ([#667](https://github.com/bitrix24/b24ui/issues/667)) ([9e4712e](https://github.com/bitrix24/b24ui/commit/9e4712e84f7a10c6b312c1f165986cdbaa5eb01e))
* **Kbd:** avoid hydration mismatch for platform-specific keys (nuxt/ui@78e72fb) ([#749](https://github.com/bitrix24/b24ui/issues/749)) ([098b79a](https://github.com/bitrix24/b24ui/commit/098b79a0ee3fbb697f548aa07abc82c1d16fc5b6))
* **Link:** promote queued prefetch on interaction (nuxt/ui@974cc0d) ([#711](https://github.com/bitrix24/b24ui/issues/711)) ([33beadd](https://github.com/bitrix24/b24ui/commit/33beadd884637ee153fe905a168b3bb387a17d78))
* **Listbox:** add accessible name to listbox (nuxt/ui@6bbb358) ([#767](https://github.com/bitrix24/b24ui/issues/767)) ([751a4ad](https://github.com/bitrix24/b24ui/commit/751a4ad80c2d1028931d59b478a204a61a97c902))
* **Modal,Drawer,ProseImg:** align overlay blur with Slideover ([#739](https://github.com/bitrix24/b24ui/issues/739)) ([56d83dc](https://github.com/bitrix24/b24ui/commit/56d83dc35deec27314b1be9eb1adf8f7b0a2ec67))
* **module:** detect kebab-case components in Pug templates (nuxt/ui@42ba532) ([#666](https://github.com/bitrix24/b24ui/issues/666)) ([56a1ece](https://github.com/bitrix24/b24ui/commit/56a1ece0ae4a9c457d830d7e62cfb579ccbebe6b))
* **module:** generate classes prefixed by `usePrefix` (nuxt/ui@77c92de) ([#663](https://github.com/bitrix24/b24ui/issues/663)) ([f61c09c](https://github.com/bitrix24/b24ui/commit/f61c09ce3a69730a6597de9b565981a11e3d67a0))
* **NavigationMenu:** drop undefined `collapsed` class from vertical links ([#743](https://github.com/bitrix24/b24ui/issues/743)) ([e8fdbed](https://github.com/bitrix24/b24ui/commit/e8fdbed2296c0e2733ea0edc27f0549715d1a4cf))
* **PageCard:** keep content and menu lists within their bounds ([#784](https://github.com/bitrix24/b24ui/issues/784)) ([1597804](https://github.com/bitrix24/b24ui/commit/1597804524df48bdb1b2a1f188c64218fc4ee7cd)), closes [#783](https://github.com/bitrix24/b24ui/issues/783)
* **Pagination:** localize `aria-label` of controls and pages (nuxt/ui@d2d3da0) ([#722](https://github.com/bitrix24/b24ui/issues/722)) ([3f124ad](https://github.com/bitrix24/b24ui/commit/3f124ad026933273ba283208cd222415a1521d46))
* **ProseA:** hide underline on focus (nuxt/ui@3cd61ed) ([#724](https://github.com/bitrix24/b24ui/issues/724)) ([d9d35e1](https://github.com/bitrix24/b24ui/commit/d9d35e18c6455ab98b5e714414287ba44a010381))
* **ProsePrompt:** replace undefined `text-highlighted` with `text-label` ([#741](https://github.com/bitrix24/b24ui/issues/741)) ([1cff3c4](https://github.com/bitrix24/b24ui/commit/1cff3c4d943b5c9448c2f25f92539652a065aee2)), closes [#709](https://github.com/bitrix24/b24ui/issues/709)
* **Select/SelectMenu:** keep focus moved on selection (nuxt/ui@6138bf0) ([#675](https://github.com/bitrix24/b24ui/issues/675)) ([402bb6f](https://github.com/bitrix24/b24ui/commit/402bb6faab8c63e36ee36db9a5493f275a4e236b))
* **SelectMenu:** keep controls outside the listbox (nuxt/ui@ded6848) ([#768](https://github.com/bitrix24/b24ui/issues/768)) ([9f30116](https://github.com/bitrix24/b24ui/commit/9f30116ef563e5e9dc8e7bc7c1efa3280082c908))
* **SelectMenu:** keep menu open when focus moves outside (nuxt/ui@26016e8) ([#701](https://github.com/bitrix24/b24ui/issues/701)) ([08deead](https://github.com/bitrix24/b24ui/commit/08deeadd9cb4abf26654217362ab8ec19092d584))
* **Table:** measure virtualized rows with variable heights (nuxt/ui@0e487d6) ([#790](https://github.com/bitrix24/b24ui/issues/790)) ([11f9b32](https://github.com/bitrix24/b24ui/commit/11f9b32e3d880c2463d470ca0731d2d6dce484cd))
* **Table:** respect `defaultColumn` cell and header (nuxt/ui@da9125c) ([#780](https://github.com/bitrix24/b24ui/issues/780)) ([4faaa8b](https://github.com/bitrix24/b24ui/commit/4faaa8b38abb01a81b12155d534f089e62eff4a6))
* **theme:** correct mistyped and redundant classes ([#695](https://github.com/bitrix24/b24ui/issues/695)) ([b98646f](https://github.com/bitrix24/b24ui/commit/b98646f49979aefe5b72d3c10ea1be51381eb52b))
* **theme:** remove unknown and conflicting classes (nuxt/ui@96d0a50) ([#694](https://github.com/bitrix24/b24ui/issues/694)) ([67ece55](https://github.com/bitrix24/b24ui/commit/67ece552ab5b3140b7da97f0f94589f92a2dca88))
* **useOverlay:** resolve every pending promise when reopened (nuxt/ui@2f50c2e) ([#660](https://github.com/bitrix24/b24ui/issues/660)) ([301a4a7](https://github.com/bitrix24/b24ui/commit/301a4a73d3ed160da6c071f4ddedb57dcc366d2c))
* **useToast:** skip pulse while toast is animating (nuxt/ui@e51d3a9) ([#773](https://github.com/bitrix24/b24ui/issues/773)) ([547c438](https://github.com/bitrix24/b24ui/commit/547c4380d9f54c334f6c030872877e4c4dd545a5))
* **useTour:** accept any CSS selector as step target (nuxt/ui@8a7270d) ([#731](https://github.com/bitrix24/b24ui/issues/731)) ([66267c8](https://github.com/bitrix24/b24ui/commit/66267c8784548550cdf4973a57c01db402d7c929))
* **utils:** stop casting path keys and create containers by index in `set` (nuxt/ui@4bfd115) ([#665](https://github.com/bitrix24/b24ui/issues/665)) ([295b003](https://github.com/bitrix24/b24ui/commit/295b003ee9c6026e4490be5ff47407a44b83d696))


### Performance

* **components:** import Reka UI primitives by name instead of from `reka-ui/namespaced` (nuxt/ui@896d609) ([#757](https://github.com/bitrix24/b24ui/issues/757)) ([ef41aea](https://github.com/bitrix24/b24ui/commit/ef41aeabe93c091115777e35ead494ba7949a5f8))
* **components:** pick link props without a reactive proxy (nuxt/ui@68d0467) ([#787](https://github.com/bitrix24/b24ui/issues/787)) ([3eed8cf](https://github.com/bitrix24/b24ui/commit/3eed8cf513ede8ad68f458f45b4574a0c03243de))
* **DashboardSearch,ContentSearch:** lazy load modal and command palette (nuxt/ui@6f50933) ([#750](https://github.com/bitrix24/b24ui/issues/750)) ([f04a27d](https://github.com/bitrix24/b24ui/commit/f04a27dad32a7779cd492249d190b18016eb0dd3))
* **Header,DashboardSidebar,Sidebar:** lazy load menu overlay (nuxt/ui@691899a) ([#748](https://github.com/bitrix24/b24ui/issues/748)) ([010d417](https://github.com/bitrix24/b24ui/commit/010d4177b920b687d21fe0211ba603529619fc3e))
* **Toaster:** lazy load toast component (nuxt/ui@1b09a26) ([#752](https://github.com/bitrix24/b24ui/issues/752)) ([98001e3](https://github.com/bitrix24/b24ui/commit/98001e36484ef8ac89072f2ff3118452aa1f7b88))
* **useComponentProps:** skip prop resolution for Vue internal flags (nuxt/ui@c029710) ([#769](https://github.com/bitrix24/b24ui/issues/769)) ([67bc033](https://github.com/bitrix24/b24ui/commit/67bc03349845962be5d5d93c3f19678730e6cf9d))


### Docs

* **contributing:** fix stale paths, categories and theme examples (nuxt/ui@a70c691) ([#688](https://github.com/bitrix24/b24ui/issues/688)) ([ea46d28](https://github.com/bitrix24/b24ui/commit/ea46d28542169a2b5ef492303842e8cc42deddef))
* **Drawer:** use a neutral placeholder in the responsive example (nuxt/ui@21616a8) ([#670](https://github.com/bitrix24/b24ui/issues/670)) ([560693e](https://github.com/bitrix24/b24ui/commit/560693e3deea5f22b33e514df74c8a15e0acf045))
* **layout:** keep exact matches in the components filter ([#793](https://github.com/bitrix24/b24ui/issues/793)) ([b8835d9](https://github.com/bitrix24/b24ui/commit/b8835d959f69f260db5f889f8fdc59215c649c7f))
* **mcp:** clarify tool and resource descriptions (nuxt/ui@6c683b3) ([#690](https://github.com/bitrix24/b24ui/issues/690)) ([176e8d8](https://github.com/bitrix24/b24ui/commit/176e8d8a911dd75d65086b934d04bf0293c4d28c))
* **nuxt.config:** pre-bundle tiptap and zod deps (nuxt/ui@765a4f5) ([#727](https://github.com/bitrix24/b24ui/issues/727)) ([dc27feb](https://github.com/bitrix24/b24ui/commit/dc27feb95830bb09052203fd513ed85672aa13a0))
* **nuxt.config:** silence jiti fallback warnings (nuxt/ui@ac6bfdf) ([#713](https://github.com/bitrix24/b24ui/issues/713)) ([0a19962](https://github.com/bitrix24/b24ui/commit/0a19962579842c9d8ca6580615290a8eeae650d2))
* reduce heap used by the server bundle (nuxt/ui@d0f0b54) ([#684](https://github.com/bitrix24/b24ui/issues/684)) ([51476d6](https://github.com/bitrix24/b24ui/commit/51476d63381d7572e7893fd32017675e5313c580))
* replace Soon badges with release versions for 2.15.0 ([#801](https://github.com/bitrix24/b24ui/issues/801)) ([d22f829](https://github.com/bitrix24/b24ui/commit/d22f8299e44a7a31397bd072c84e3dc52e4ffadd))
* **search:** init index and mount modal on first open (nuxt/ui@988f56b7) ([#758](https://github.com/bitrix24/b24ui/issues/758)) ([7780d03](https://github.com/bitrix24/b24ui/commit/7780d031e336c5c6f9fca12fadfc7a9f8d604f9d))
* **server:** migrate to `nuxt/server` (nuxt/ui@9c4e33b) ([#753](https://github.com/bitrix24/b24ui/issues/753)) ([e78ec4b](https://github.com/bitrix24/b24ui/commit/e78ec4bfeb51c4937b5139acac3b2f7822fed306))
* **server:** trim navigation payload (nuxt/ui@6067cdf) ([#736](https://github.com/bitrix24/b24ui/issues/736)) ([75aebb3](https://github.com/bitrix24/b24ui/commit/75aebb332a5d2779eeeca9c2d5a8a8d75993463a))
* update Claude models to 5.5 (nuxt/ui@92ef57e) ([#687](https://github.com/bitrix24/b24ui/issues/687)) ([5957516](https://github.com/bitrix24/b24ui/commit/5957516b4305b9248a71f43363bf42e04bcc485a))
* use plain model ids instead of `gateway()` (nuxt/ui@322fcfb) ([#692](https://github.com/bitrix24/b24ui/issues/692)) ([a97f3b7](https://github.com/bitrix24/b24ui/commit/a97f3b7dc619de3d3a484257235ac4add05cbcda))


### Chore

* **deps:** drop the unimport override ([#710](https://github.com/bitrix24/b24ui/issues/710)) ([80fa697](https://github.com/bitrix24/b24ui/commit/80fa69759d4aed64fec212f9fdd4b3ffe14cef86))
* **deps:** update all non-major dependencies (nuxt/ui@ce132a0) ([#698](https://github.com/bitrix24/b24ui/issues/698)) ([3c307f5](https://github.com/bitrix24/b24ui/commit/3c307f51fd708694bf9b8060b8e4f251d75af621))
* **deps:** update all non-major dependencies (nuxt/ui@dcfd215) ([#764](https://github.com/bitrix24/b24ui/issues/764)) ([8c29c44](https://github.com/bitrix24/b24ui/commit/8c29c448d5d9eaf8cd331cb55ba84462597eff4a))
* **deps:** update exsolve to v1.1.3 (nuxt/ui@8ca24d9) ([#686](https://github.com/bitrix24/b24ui/issues/686)) ([2a28ffa](https://github.com/bitrix24/b24ui/commit/2a28ffa4c882e9427f59ffa13e845d030da8467f))
* **deps:** update nuxt framework to ^4.6.1 (nuxt/ui@0d6c88d) ([#765](https://github.com/bitrix24/b24ui/issues/765)) ([481f261](https://github.com/bitrix24/b24ui/commit/481f261778167c9393398fb82123b9aec482af9c))
* **deps:** update nuxt to v4.6 (nuxt/ui@b1e89e8) ([#707](https://github.com/bitrix24/b24ui/issues/707)) ([ed2ee72](https://github.com/bitrix24/b24ui/commit/ed2ee72f73fd97ee4c6183c8968127aa0330425e))
* **deps:** update reka-ui to v2.11.0 (nuxt/ui@fa7a930) ([#719](https://github.com/bitrix24/b24ui/issues/719)) ([6120720](https://github.com/bitrix24/b24ui/commit/6120720c5e99785a48366f08ce95ded050852e64))
* **deps:** update tiptap to ^3.31.4 (nuxt/ui@62d6b74) ([#700](https://github.com/bitrix24/b24ui/issues/700)) ([55f25f4](https://github.com/bitrix24/b24ui/commit/55f25f4d81278b76c78ecc25ad6b3493e3cdd39f))
* **eslint:** lint theme files with `better-tailwindcss` (nuxt/ui@1c25c62) ([#696](https://github.com/bitrix24/b24ui/issues/696)) ([08ea18c](https://github.com/bitrix24/b24ui/commit/08ea18ce54a5c7367cb3f6ab6c7514683ce14a80))
* **FileUpload:** fix documented prop defaults (nuxt/ui@f5f0f57) ([#697](https://github.com/bitrix24/b24ui/issues/697)) ([54b51f4](https://github.com/bitrix24/b24ui/commit/54b51f40513c3dfcf08280ecf272cefd60d7373a))
* **InputTime:** use namespaced `TimeRangeField` (nuxt/ui@50cde92) ([#716](https://github.com/bitrix24/b24ui/issues/716)) ([e8d5132](https://github.com/bitrix24/b24ui/commit/e8d513245df01cb7eff0a3b1b2e682b21ff60e4f))
* **skills:** fix dashboard storage values (nuxt/ui@0aa26aa) ([#689](https://github.com/bitrix24/b24ui/issues/689)) ([97a3bd2](https://github.com/bitrix24/b24ui/commit/97a3bd2a38e56ddb7a47093c9302b92adb39969d))
* **sync:** log nuxt/ui@2d42448 as n/a (nuxt/ui@2d42448) ([#794](https://github.com/bitrix24/b24ui/issues/794)) ([de9cbdf](https://github.com/bitrix24/b24ui/commit/de9cbdfeb58c71a5c850b048078066296dfce408))
* **sync:** log nuxt/ui@4629ed4 as skip (nuxt/ui@4629ed4) ([#799](https://github.com/bitrix24/b24ui/issues/799)) ([703c646](https://github.com/bitrix24/b24ui/commit/703c646e3a8de816a9282990f44a63f28ab544b8))
* **sync:** log nuxt/ui@52e8d28 as n/a (nuxt/ui@52e8d28) ([#796](https://github.com/bitrix24/b24ui/issues/796)) ([e4568c0](https://github.com/bitrix24/b24ui/commit/e4568c0e7ce79192290dab086caa78a62ee79d8c))
* **sync:** log nuxt/ui@6902550 as n/a (nuxt/ui@6902550) ([#798](https://github.com/bitrix24/b24ui/issues/798)) ([777062f](https://github.com/bitrix24/b24ui/commit/777062f8bc201b4b2bd6f5205b31e18784479685))
* **sync:** log nuxt/ui@b1053b8 as n/a (nuxt/ui@b1053b8) ([#797](https://github.com/bitrix24/b24ui/issues/797)) ([18e6e32](https://github.com/bitrix24/b24ui/commit/18e6e32e74f7efa9b77d6c30f8a50ac9528a435a))
* **sync:** log nuxt/ui@b749ed5 as n/a (nuxt/ui@b749ed5) ([#795](https://github.com/bitrix24/b24ui/issues/795)) ([2d29429](https://github.com/bitrix24/b24ui/commit/2d29429c4960037ca694c8c1eb7f11586c78a005))
* **sync:** log nuxt/ui@ea486a9 as n/a (nuxt/ui@ea486a9) ([#789](https://github.com/bitrix24/b24ui/issues/789)) ([9a4fd94](https://github.com/bitrix24/b24ui/commit/9a4fd942f11213f4600b661d790196985c755dff))
* **sync:** reconcile the 322fcfbb entry with [#692](https://github.com/bitrix24/b24ui/issues/692) ([#693](https://github.com/bitrix24/b24ui/issues/693)) ([f60f9cd](https://github.com/bitrix24/b24ui/commit/f60f9cd0098a433d0b599d62b6e955b370329e17))
* **sync:** reconcile the 4629ed4e entry with [#799](https://github.com/bitrix24/b24ui/issues/799) ([#800](https://github.com/bitrix24/b24ui/issues/800)) ([051b805](https://github.com/bitrix24/b24ui/commit/051b805059666b4c2e78be2fe16fa48d2a827a38))
* **sync:** reconcile the 6067cdf1 entry with [#736](https://github.com/bitrix24/b24ui/issues/736) ([#737](https://github.com/bitrix24/b24ui/issues/737)) ([f15f46c](https://github.com/bitrix24/b24ui/commit/f15f46c27cc87c4a28531f46fea233da681ac8dd))
* **sync:** reconcile the 6138bf09 entry with [#675](https://github.com/bitrix24/b24ui/issues/675) ([#676](https://github.com/bitrix24/b24ui/issues/676)) ([1125fb0](https://github.com/bitrix24/b24ui/commit/1125fb028e097bceb94b396cebadfab2d2ae35b0))
* **sync:** reconcile the 6365a617 entry with [#682](https://github.com/bitrix24/b24ui/issues/682) ([#683](https://github.com/bitrix24/b24ui/issues/683)) ([c0a38fe](https://github.com/bitrix24/b24ui/commit/c0a38fe61ad0f2cca770dbfbec889d069968d011))
* **sync:** reconcile the 993fe483 entry with [#761](https://github.com/bitrix24/b24ui/issues/761) ([#762](https://github.com/bitrix24/b24ui/issues/762)) ([473f493](https://github.com/bitrix24/b24ui/commit/473f4933b8bb3c17f21a0c93f5d1d96a04379e13))
* **sync:** reconcile the b1e89e88 entry with [#707](https://github.com/bitrix24/b24ui/issues/707) ([#708](https://github.com/bitrix24/b24ui/issues/708)) ([0d26f83](https://github.com/bitrix24/b24ui/commit/0d26f830b8f77348710d1c00065d8e0058c9c167))
* **sync:** reconcile the f4322e7a entry with [#791](https://github.com/bitrix24/b24ui/issues/791) ([#792](https://github.com/bitrix24/b24ui/issues/792)) ([d696111](https://github.com/bitrix24/b24ui/commit/d69611183901280e88a874a341a00dbc3ae9598a))
* **sync:** reconcile the fcb1f9fc entry with [#781](https://github.com/bitrix24/b24ui/issues/781) ([#782](https://github.com/bitrix24/b24ui/issues/782)) ([011d148](https://github.com/bitrix24/b24ui/commit/011d148bb2ffe7670768bfb38302d09e78f3d53a))
* **sync:** record nuxt/ui@18cd2b53 as n/a ([#777](https://github.com/bitrix24/b24ui/issues/777)) ([35c0a55](https://github.com/bitrix24/b24ui/commit/35c0a553cfd65f5fe8aa906143f06f4fdc4ef547))
* **sync:** record nuxt/ui@1ec7cb06 as n/a ([#763](https://github.com/bitrix24/b24ui/issues/763)) ([e4208f8](https://github.com/bitrix24/b24ui/commit/e4208f8b88d9c0250cb0f16a06fa769fdc267f1d))
* **sync:** record nuxt/ui@1fd5540 as n/a ([#723](https://github.com/bitrix24/b24ui/issues/723)) ([3bfae5b](https://github.com/bitrix24/b24ui/commit/3bfae5b8ec33a9868a8ba6851431c492bc91cd45))
* **sync:** record nuxt/ui@26f28e0 as skip ([#681](https://github.com/bitrix24/b24ui/issues/681)) ([7b461bc](https://github.com/bitrix24/b24ui/commit/7b461bcaa95e9c4c04bfa3e888925e4bcc08b2e5))
* **sync:** record nuxt/ui@52056f4 as n/a ([#671](https://github.com/bitrix24/b24ui/issues/671)) ([e6f492c](https://github.com/bitrix24/b24ui/commit/e6f492c711afdde35d85e0521e32980ec8860f10))
* **sync:** record nuxt/ui@608a3d3 as n/a ([#728](https://github.com/bitrix24/b24ui/issues/728)) ([db4db1a](https://github.com/bitrix24/b24ui/commit/db4db1a69176dec0f0d6283b5425779663a1cfd5))
* **sync:** record nuxt/ui@60b9f03 as no-op ([#720](https://github.com/bitrix24/b24ui/issues/720)) ([f67e97a](https://github.com/bitrix24/b24ui/commit/f67e97a9dea6031448deb91709f3741d3229d0e2))
* **sync:** record nuxt/ui@62a1df3 as n/a ([#679](https://github.com/bitrix24/b24ui/issues/679)) ([c60a180](https://github.com/bitrix24/b24ui/commit/c60a1805a253ceb43f691ae686e60b537972ba30))
* **sync:** record nuxt/ui@6365a61 as n/a ([#682](https://github.com/bitrix24/b24ui/issues/682)) ([cd21c31](https://github.com/bitrix24/b24ui/commit/cd21c317f06b011ca01c5d88b2ea4b5627f7fe7c))
* **sync:** record nuxt/ui@6b67381 as n/a ([#677](https://github.com/bitrix24/b24ui/issues/677)) ([2afef14](https://github.com/bitrix24/b24ui/commit/2afef14e9186e0a630e0be25e5fc867b84ab8629))
* **sync:** record nuxt/ui@6ec7b209 as n/a ([#771](https://github.com/bitrix24/b24ui/issues/771)) ([b5671c1](https://github.com/bitrix24/b24ui/commit/b5671c1c0beda56f895aa2ac99b7423cfe8e4f95))
* **sync:** record nuxt/ui@73c735b7 as n/a ([#775](https://github.com/bitrix24/b24ui/issues/775)) ([15e2f0d](https://github.com/bitrix24/b24ui/commit/15e2f0dedcd0fb0ca88fad81a5d12eae4a85d111))
* **sync:** record nuxt/ui@74c640a as n/a ([#712](https://github.com/bitrix24/b24ui/issues/712)) ([c28705b](https://github.com/bitrix24/b24ui/commit/c28705bdbde1b2125ec75718ef2b31d00f4c0984))
* **sync:** record nuxt/ui@795405d7 as n/a ([#759](https://github.com/bitrix24/b24ui/issues/759)) ([a937b1b](https://github.com/bitrix24/b24ui/commit/a937b1bbdd9feb29d83a7c44183445d7f7b483cb))
* **sync:** record nuxt/ui@8134a4e0 as n/a ([#778](https://github.com/bitrix24/b24ui/issues/778)) ([b741306](https://github.com/bitrix24/b24ui/commit/b7413061c826458f83e1810c5f241ed3acdbc1e8))
* **sync:** record nuxt/ui@86321bf as n/a ([#674](https://github.com/bitrix24/b24ui/issues/674)) ([2d7a9f1](https://github.com/bitrix24/b24ui/commit/2d7a9f17d2b59bbf0f5e671d105c7f241ebc1de3))
* **sync:** record nuxt/ui@8f96200a as n/a ([#776](https://github.com/bitrix24/b24ui/issues/776)) ([30920c1](https://github.com/bitrix24/b24ui/commit/30920c158ebea8b68798695295ce8aca1f41aa34))
* **sync:** record nuxt/ui@926097a as n/a ([#662](https://github.com/bitrix24/b24ui/issues/662)) ([37630bc](https://github.com/bitrix24/b24ui/commit/37630bc154e0438e38f276aac7e04efafa19a64d))
* **sync:** record nuxt/ui@95dad294 as n/a ([#760](https://github.com/bitrix24/b24ui/issues/760)) ([bf25424](https://github.com/bitrix24/b24ui/commit/bf25424e442c4cbcbfc885be90f7130f32ea5d69))
* **sync:** record nuxt/ui@993fe483 as n/a ([#761](https://github.com/bitrix24/b24ui/issues/761)) ([3bee425](https://github.com/bitrix24/b24ui/commit/3bee425025a00f4f22b74ce793c28ea81f7cf760))
* **sync:** record nuxt/ui@a04c3fb as no-op ([#706](https://github.com/bitrix24/b24ui/issues/706)) ([7ed3b48](https://github.com/bitrix24/b24ui/commit/7ed3b489fdcb7e22eac52de67dec89fac74bf225))
* **sync:** record nuxt/ui@ad2c6784 as n/a ([#774](https://github.com/bitrix24/b24ui/issues/774)) ([3a9abeb](https://github.com/bitrix24/b24ui/commit/3a9abebdfa0aeb148c1551281c3b7d3e751ed2d9))
* **sync:** record nuxt/ui@afa2be2 as n/a ([#678](https://github.com/bitrix24/b24ui/issues/678)) ([82c11ec](https://github.com/bitrix24/b24ui/commit/82c11ec7d55273fa732082dbb89c3c3f58bccfc1))
* **sync:** record nuxt/ui@b17799a as no-op ([#726](https://github.com/bitrix24/b24ui/issues/726)) ([9d57067](https://github.com/bitrix24/b24ui/commit/9d57067c84edfe2873095359b8ca7fdd41c80994))
* **sync:** record nuxt/ui@d285014 as n/a ([#691](https://github.com/bitrix24/b24ui/issues/691)) ([16a95bb](https://github.com/bitrix24/b24ui/commit/16a95bba32bc89a631423b4c5dd66451689ee4b6))
* **sync:** record nuxt/ui@d32c367 as n/a ([#658](https://github.com/bitrix24/b24ui/issues/658)) ([3605f0f](https://github.com/bitrix24/b24ui/commit/3605f0fc6953dd32298c3283d1948336b2c2d1f9))
* **sync:** record nuxt/ui@d3972b8 as n/a ([#661](https://github.com/bitrix24/b24ui/issues/661)) ([27f01b8](https://github.com/bitrix24/b24ui/commit/27f01b85373669a4803e76e6e2c3c0e75ff9bcaa))
* **sync:** record nuxt/ui@d6437a8 as n/a ([#673](https://github.com/bitrix24/b24ui/issues/673)) ([4fff3de](https://github.com/bitrix24/b24ui/commit/4fff3dec42eddfb90cd4c077b23445695a58ee91))
* **sync:** record nuxt/ui@db30f7f as n/a ([#717](https://github.com/bitrix24/b24ui/issues/717)) ([84ac23f](https://github.com/bitrix24/b24ui/commit/84ac23f3d7980b382e5d6c62f97eea98e7194ead))
* **sync:** record nuxt/ui@dfccadb as n/a ([#680](https://github.com/bitrix24/b24ui/issues/680)) ([43dc95a](https://github.com/bitrix24/b24ui/commit/43dc95a53592921d080527b63465267373822c4b))
* **sync:** record nuxt/ui@e8dd339 as n/a ([#685](https://github.com/bitrix24/b24ui/issues/685)) ([7153881](https://github.com/bitrix24/b24ui/commit/71538818341e6c30b2b31af17078f1fee49550a5))
* **sync:** record nuxt/ui@fcb1f9fc as n/a ([#781](https://github.com/bitrix24/b24ui/issues/781)) ([cad392f](https://github.com/bitrix24/b24ui/commit/cad392f0e9966f38ba7f4419bfdcae26d80433a3))
* use native sqlite connector for `@nuxt/content` (nuxt/ui@f9aa756) ([#788](https://github.com/bitrix24/b24ui/issues/788)) ([fe636ab](https://github.com/bitrix24/b24ui/commit/fe636ab6a39df6ebb79433615380e21e862f28ee))


### CI

* bump the github-actions group with 2 updates ([#668](https://github.com/bitrix24/b24ui/issues/668)) ([5785437](https://github.com/bitrix24/b24ui/commit/57854372e54d501cf0458223b6c1d1f4f02f59af))

## [2.14.0](https://github.com/bitrix24/b24ui/compare/v2.13.0...v2.14.0) (2026-09-29)


### Features

* **Card:** add `size` prop for compact and roomy padding ([#475](https://github.com/bitrix24/b24ui/issues/475)) ([b821eef](https://github.com/bitrix24/b24ui/commit/b821eef3fee81fc1b6be66ef9aee22d87302bec1))
* **DateTimePicker:** a date-and-time picker with presets ([#578](https://github.com/bitrix24/b24ui/issues/578)) ([66c24cf](https://github.com/bitrix24/b24ui/commit/66c24cfc6e3d00b7943c57b6f091d1cbe5ce70db))
* **User:** add `color` prop forwarded to inner Avatar ([#27](https://github.com/bitrix24/b24ui/issues/27)) ([4e5b808](https://github.com/bitrix24/b24ui/commit/4e5b808e81985148e51c3914071ac9ceb72be0b0))


### Bug Fixes

* **Accordion/ChatReasoning/ChatTool/FooterColumns/Table:** paint the focus outline the theme declares ([#614](https://github.com/bitrix24/b24ui/issues/614)) ([a33e52c](https://github.com/bitrix24/b24ui/commit/a33e52c65f6dceec32be70c719e6ee4eb288675c))
* **Button:** let a caller's data-slot reach the root ([#619](https://github.com/bitrix24/b24ui/issues/619)) ([7ccc67a](https://github.com/bitrix24/b24ui/commit/7ccc67a8001b4bae1142ee9939e32c10b1115524))
* **components:** spell per-item b24ui overrides as Partial (nuxt/ui@c617565) ([#623](https://github.com/bitrix24/b24ui/issues/623)) ([676170c](https://github.com/bitrix24/b24ui/commit/676170c0a56f99d720ad3d2ae582b236755c3dfa))
* **ContentSearch/DashboardSearch:** use translated search label as dialog title (nuxt/ui@3c55cf2) ([#651](https://github.com/bitrix24/b24ui/issues/651)) ([6951ad2](https://github.com/bitrix24/b24ui/commit/6951ad23739f2b5c2702e33d2829771055928fcd))
* **DashboardNavbar:** render title only when defined (nuxt/ui@7c4c6e3) ([#599](https://github.com/bitrix24/b24ui/issues/599)) ([e936c56](https://github.com/bitrix24/b24ui/commit/e936c5614e1674cf1f5c74f88cb58dd845cd86c1))
* **FieldGroup:** add defaultVariants in theme (nuxt/ui@0317d50) ([bb8c7b7](https://github.com/bitrix24/b24ui/commit/bb8c7b7480c281aa3b1114002f9177506868d9d2))
* **Form:** include nested forms in parent dirty state (nuxt/ui@8977394) ([#644](https://github.com/bitrix24/b24ui/issues/644)) ([079635b](https://github.com/bitrix24/b24ui/commit/079635b68e6b8daec445833796155511c43e1340))
* **InputMenu:** round corners in a FieldGroup, ignore multiple in autocomplete (nuxt/ui@619c732, nuxt/ui@27a3ef7) ([#611](https://github.com/bitrix24/b24ui/issues/611)) ([619b1de](https://github.com/bitrix24/b24ui/commit/619b1deaa9dd2b1e0e532f47f218fa8df29bbc85))
* **Link:** propagate click handler errors to Vue error handling (nuxt/ui@074152b7) ([2d88f6d](https://github.com/bitrix24/b24ui/commit/2d88f6dec6f4e4fa9ee259c37ade51129a7da78d))
* **SelectMenu/InputDate/InputTime/InputMenu:** three upstream component fixes (nuxt/ui@aab2d10, nuxt/ui@8e4546e, nuxt/ui@b3d4342) ([#609](https://github.com/bitrix24/b24ui/issues/609)) ([7cae308](https://github.com/bitrix24/b24ui/commit/7cae308e803487a2e6728cee6dc9167cbd4a08b5))
* **SelectMenu/InputMenu:** ignore the clear button when disabled (nuxt/ui@9ea37c1) ([#617](https://github.com/bitrix24/b24ui/issues/617)) ([8ab7049](https://github.com/bitrix24/b24ui/commit/8ab704962d625b12c71b71ea1639276f26e5dd9a))
* **Table:** correct the aria-sort predicate on sortable headers (nuxt/ui@74ad017) ([#622](https://github.com/bitrix24/b24ui/issues/622)) ([b92a1be](https://github.com/bitrix24/b24ui/commit/b92a1bedb1bab11672e0cccab19234da71c20bfc))
* **Table:** keep footer separator above pinned columns (nuxt/ui@e8756fd) ([#648](https://github.com/bitrix24/b24ui/issues/648)) ([113a5db](https://github.com/bitrix24/b24ui/commit/113a5db0697e0536ddba05494cc7562223decb9e))
* **Table:** make rows with a select event keyboard accessible (nuxt/ui@187c34f) ([#627](https://github.com/bitrix24/b24ui/issues/627)) ([a66fd9a](https://github.com/bitrix24/b24ui/commit/a66fd9a80795d92ed807f5173dce1a195e46c857))
* **theme:** drop double quotes from menu class strings (nuxt/ui@5a04c6c) ([#645](https://github.com/bitrix24/b24ui/issues/645)) ([32ad489](https://github.com/bitrix24/b24ui/commit/32ad48932c38aeeaf6374e252407d21a60dee392))
* **Toaster:** prevent onClick from being called twice (nuxt/ui@796f79d) ([#621](https://github.com/bitrix24/b24ui/issues/621)) ([37c6183](https://github.com/bitrix24/b24ui/commit/37c61838ac846222b60893c23dae6019da8a2cdb))
* **useFilter/EditorToolbar:** keep group structure while filtering, name icon-only buttons (nuxt/ui@032a152, nuxt/ui@7f0250e) ([fab024e](https://github.com/bitrix24/b24ui/commit/fab024e2bc9d1366e6ca5eee56bfeaaaa8e0e7d4))
* **vue:** resolve explicit component imports to their Vue overrides (nuxt/ui@27a5fe4) ([3253a93](https://github.com/bitrix24/b24ui/commit/3253a930dd4f7572400abc3b020887b23a42c203))


### Docs

* **chat:** bring the AI SDK samples up to v7 ([fd8b9de](https://github.com/bitrix24/b24ui/commit/fd8b9decfccccb006bbd58ac8baa1b48e29d0fc2))
* **contributing:** fix stale paths and categories (nuxt/ui@2a20624) ([7ea75a5](https://github.com/bitrix24/b24ui/commit/7ea75a565699b9e4651718ed6d27f17a0666f56f))
* **contributing:** show the release-post AI prompt in the open ([#572](https://github.com/bitrix24/b24ui/issues/572)) ([94ba442](https://github.com/bitrix24/b24ui/commit/94ba4423d2c57a6b0c8887adb37c6382166610d0))
* **DescriptionList:** show how to link a description through the slot ([#576](https://github.com/bitrix24/b24ui/issues/576)) ([75d9bb7](https://github.com/bitrix24/b24ui/commit/75d9bb7c71d55c60ec0dce97fc9d2327e858b9a6))
* flatten the migration guide and its MCP tool (nuxt/ui@a3c3ff3, nuxt/ui@60db60e) ([#608](https://github.com/bitrix24/b24ui/issues/608)) ([0fe8ece](https://github.com/bitrix24/b24ui/commit/0fe8ece3a4cb6ca5f53064a6236bd841760cc10b))
* **NavigationMenu:** say which slot styles children in vertical orientation (nuxt/ui@e47e2dd) ([bf84ad9](https://github.com/bitrix24/b24ui/commit/bf84ad9fc7e1bb6aac39d8f3fda2ec31a909a3a9))
* **skills:** correct five stale component APIs (nuxt/ui@14e64c4) ([5a8649f](https://github.com/bitrix24/b24ui/commit/5a8649fafdf90ad6bb00d43b0d6eb093e0db40cc))
* **skills:** pass `silent` where the example expects a boolean (nuxt/ui@beb7d46) ([#580](https://github.com/bitrix24/b24ui/issues/580)) ([3d4f278](https://github.com/bitrix24/b24ui/commit/3d4f278c38c806c56f7089497fe9a70c8b6ad303))
* **theme:** note that layer merging breaks function slot overrides (nuxt/ui@da3fd11) ([#624](https://github.com/bitrix24/b24ui/issues/624)) ([6078c8c](https://github.com/bitrix24/b24ui/commit/6078c8cf7e86cfce65c84fb637df4865477a9699))


### Tests

* **CommandPalette:** wait out the throttle window instead of racing it ([#615](https://github.com/bitrix24/b24ui/issues/615)) ([51886fc](https://github.com/bitrix24/b24ui/commit/51886fc5fcd5bca2df4b82bac313209c1c990dfa))


### Chore

* **cli:** register new components in ThemeDefaults again (nuxt/ui@4bfb47d) ([3260579](https://github.com/bitrix24/b24ui/commit/3260579b9efd25621b9d9fa068b8ae01ee603c41))
* **cli:** stop shipping the cli in the package (nuxt/ui@db45a3e) ([#600](https://github.com/bitrix24/b24ui/issues/600)) ([0293b2b](https://github.com/bitrix24/b24ui/commit/0293b2b5b5c87cefce7d5284e6115c3f2f0a798c))
* **composables:** use unref to simplify prop resolution (nuxt/ui@480d332) ([#626](https://github.com/bitrix24/b24ui/issues/626)) ([70eb985](https://github.com/bitrix24/b24ui/commit/70eb9858e8b7a64d61b718cf2bda0e2ba68cdbe0))
* **deps:** drop the spent `@nuxtjs/mdc` override ([#603](https://github.com/bitrix24/b24ui/issues/603)) ([3a0aa32](https://github.com/bitrix24/b24ui/commit/3a0aa3222effa78e494e1b2f4493e13e83d974cb))
* **deps:** move to pnpm catalog (nuxt/ui@d9dd847) ([#602](https://github.com/bitrix24/b24ui/issues/602)) ([92244b7](https://github.com/bitrix24/b24ui/commit/92244b7fde91f7d817f79ff25124058732158de8))
* **deps:** shorten peer dependency ranges (nuxt/ui@d00e9de) ([#605](https://github.com/bitrix24/b24ui/issues/605)) ([be088f4](https://github.com/bitrix24/b24ui/commit/be088f44b735ad92f5eadbeb89f074e8d63f9f4a))
* **deps:** update all non-major dependencies (nuxt/ui@acc4bb8) ([#650](https://github.com/bitrix24/b24ui/issues/650)) ([32cfbc6](https://github.com/bitrix24/b24ui/commit/32cfbc63f2d1b7bd482a5721717b87bd7adcd5cc))
* **deps:** update non-major dependencies (nuxt/ui@69b075a) ([#579](https://github.com/bitrix24/b24ui/issues/579)) ([ef7d0cb](https://github.com/bitrix24/b24ui/commit/ef7d0cbdff7f88b84bb9a5366718c7809fcace4e))
* **deps:** update non-major dependencies and pnpm (nuxt/ui@69138ce) ([#625](https://github.com/bitrix24/b24ui/issues/625)) ([b1bb62b](https://github.com/bitrix24/b24ui/commit/b1bb62b714030acecb606adcf057632078722a9c))
* **deps:** update pnpm to v12 (nuxt/ui@61b6d53) ([#597](https://github.com/bitrix24/b24ui/issues/597)) ([3ef9979](https://github.com/bitrix24/b24ui/commit/3ef9979b8ee82f8d21bba6e4e9b08fab4c576a6c))
* **deps:** update reka-ui to 2.10.5 (nuxt/ui@8034f83) ([4751db2](https://github.com/bitrix24/b24ui/commit/4751db2142756508707ed1b3df1656fa750d26cf))
* lint tailwind classes in docs and playgrounds (nuxt/ui@9caf575) ([#588](https://github.com/bitrix24/b24ui/issues/588)) ([3c9b41e](https://github.com/bitrix24/b24ui/commit/3c9b41e58d8525057eeb35c5435e0fa32065b82b))
* remove the AI chat from the docs site and the playgrounds ([8b08f7d](https://github.com/bitrix24/b24ui/commit/8b08f7de1265b2021eafa6a64f406a18773dedbb))
* **sync:** reconcile [#651](https://github.com/bitrix24/b24ui/issues/651) entries and record nuxt/ui@4145e2d as n/a ([#652](https://github.com/bitrix24/b24ui/issues/652)) ([e2f9562](https://github.com/bitrix24/b24ui/commit/e2f956219024a77e175b5d3f978b1a5c281fa487))
* **sync:** reconcile the [#580](https://github.com/bitrix24/b24ui/issues/580) ledger entry ([#581](https://github.com/bitrix24/b24ui/issues/581)) ([88d26f2](https://github.com/bitrix24/b24ui/commit/88d26f201dfcb6247336f9f01a6f09400d9b3017))
* **sync:** reconcile the [#584](https://github.com/bitrix24/b24ui/issues/584) ledger entry ([#585](https://github.com/bitrix24/b24ui/issues/585)) ([80f0a2c](https://github.com/bitrix24/b24ui/commit/80f0a2c8a9d52715bcb07be247a3760ec35314aa))
* **sync:** reconcile the [#586](https://github.com/bitrix24/b24ui/issues/586) ledger entry ([#587](https://github.com/bitrix24/b24ui/issues/587)) ([4f3d9d1](https://github.com/bitrix24/b24ui/commit/4f3d9d17577eb5c5891331f4a77be4c1cac58778))
* **sync:** reconcile the 032a1521 and 7f0250ea entries with [#638](https://github.com/bitrix24/b24ui/issues/638) ([34351ef](https://github.com/bitrix24/b24ui/commit/34351efa2392c9cbc0b9335f38e52fe690242320))
* **sync:** reconcile the 12e51704 and 5a04c6c4 entries with [#645](https://github.com/bitrix24/b24ui/issues/645) ([#646](https://github.com/bitrix24/b24ui/issues/646)) ([4ffde27](https://github.com/bitrix24/b24ui/commit/4ffde27e3e5e93d7ad119f8b06859e53ae42a934))
* **sync:** reconcile the 3da141cb entry with [#656](https://github.com/bitrix24/b24ui/issues/656) ([#657](https://github.com/bitrix24/b24ui/issues/657)) ([12ab7a6](https://github.com/bitrix24/b24ui/commit/12ab7a6faf698ba5a03d79d80b3c9d6b9ea8ec5c))
* **sync:** reconcile the 4145e2d2 entry with [#652](https://github.com/bitrix24/b24ui/issues/652) ([#653](https://github.com/bitrix24/b24ui/issues/653)) ([feb1053](https://github.com/bitrix24/b24ui/commit/feb105353fa8ac74d33dc2cbcc8631de6a5d9b88))
* **sync:** reconcile the 8034f837 entry with [#641](https://github.com/bitrix24/b24ui/issues/641) ([dbb17be](https://github.com/bitrix24/b24ui/commit/dbb17be0f8bd305117fadb52fc8673e13fcb419b))
* **sync:** reconcile the 927786c3 and bab8c5af entries with [#632](https://github.com/bitrix24/b24ui/issues/632) ([b9e8bad](https://github.com/bitrix24/b24ui/commit/b9e8bad081c73f47eaa05085077aa411cb4bb5cd))
* **sync:** reconcile the 9ea37c16 entry with [#617](https://github.com/bitrix24/b24ui/issues/617) ([#618](https://github.com/bitrix24/b24ui/issues/618)) ([b6b0743](https://github.com/bitrix24/b24ui/commit/b6b0743255aa3eeaa81051fef413b2713b1822b9))
* **sync:** reconcile the a96823da entry with [#612](https://github.com/bitrix24/b24ui/issues/612) ([#613](https://github.com/bitrix24/b24ui/issues/613)) ([dae6e2d](https://github.com/bitrix24/b24ui/commit/dae6e2d1c1a2e096232698f2316931a94487a25d))
* **sync:** reconcile the e8756fd3 entry with [#648](https://github.com/bitrix24/b24ui/issues/648) ([#649](https://github.com/bitrix24/b24ui/issues/649)) ([4abfcf2](https://github.com/bitrix24/b24ui/commit/4abfcf2a4f058a72efa3bc8c5da04fb3f4c70ccd))
* **sync:** reconcile the nuxt/ui@35c74bb entry with [#594](https://github.com/bitrix24/b24ui/issues/594) ([#595](https://github.com/bitrix24/b24ui/issues/595)) ([2d1d597](https://github.com/bitrix24/b24ui/commit/2d1d5976ca4a72ccd84b5c7c03c04aba0467629d))
* **sync:** reconcile the nuxt/ui@a3e64fb entry with [#590](https://github.com/bitrix24/b24ui/issues/590) ([#591](https://github.com/bitrix24/b24ui/issues/591)) ([a5e4ee6](https://github.com/bitrix24/b24ui/commit/a5e4ee60bc8aaa069d8a3560ea118c5b1b55bc8c))
* **sync:** reconcile the nuxt/ui@ae72719 entry with [#592](https://github.com/bitrix24/b24ui/issues/592) ([#593](https://github.com/bitrix24/b24ui/issues/593)) ([1f4fc57](https://github.com/bitrix24/b24ui/commit/1f4fc57cb7f2e68a3a8595fcc060120eb5f32c2c))
* **sync:** reconcile the three component-fix entries with [#609](https://github.com/bitrix24/b24ui/issues/609) ([#610](https://github.com/bitrix24/b24ui/issues/610)) ([851fd58](https://github.com/bitrix24/b24ui/commit/851fd58d7a4db02b29c1ca4d5df71412b61441a7))
* **sync:** record nuxt/ui@26a19da as not applicable ([#601](https://github.com/bitrix24/b24ui/issues/601)) ([d868f80](https://github.com/bitrix24/b24ui/commit/d868f80b2cfd4123c69b06596f35a8452e1465a2))
* **sync:** record nuxt/ui@2aa1702 as not applicable ([#596](https://github.com/bitrix24/b24ui/issues/596)) ([17b46d1](https://github.com/bitrix24/b24ui/commit/17b46d178bd5d5447709bca7e813978a683d4246))
* **sync:** record nuxt/ui@35c74bb as not applicable ([#594](https://github.com/bitrix24/b24ui/issues/594)) ([f220b72](https://github.com/bitrix24/b24ui/commit/f220b72e98fa9033cae4bdbb582d51871360a327))
* **sync:** record nuxt/ui@3da141c as n/a ([#656](https://github.com/bitrix24/b24ui/issues/656)) ([aa8a6c7](https://github.com/bitrix24/b24ui/commit/aa8a6c79bb0d814a9ec5ade9c2c10990340a9e5a))
* **sync:** record nuxt/ui@6a3f31b as not applicable ([#620](https://github.com/bitrix24/b24ui/issues/620)) ([cbfb50b](https://github.com/bitrix24/b24ui/commit/cbfb50beefb9fc79918201426ab5f0659bd0388d))
* **sync:** record nuxt/ui@927786c and nuxt/ui@bab8c5a, closing the v4.11.2 batch ([a17ebdd](https://github.com/bitrix24/b24ui/commit/a17ebdd1e28bc006bceb24eba7207a3c30b924d0))
* **sync:** record nuxt/ui@a3e64fb as a no-op ([#590](https://github.com/bitrix24/b24ui/issues/590)) ([025055d](https://github.com/bitrix24/b24ui/commit/025055d9cd50db284649118c70b283f9dcfaae4c))
* **sync:** record nuxt/ui@a581357 as not applicable ([#6981](https://github.com/bitrix24/b24ui/issues/6981)) ([#616](https://github.com/bitrix24/b24ui/issues/616)) ([9e7d41f](https://github.com/bitrix24/b24ui/commit/9e7d41f2beb8669779a07aa6c28610d006278ada))
* **sync:** record nuxt/ui@a96823d as a no-op ([#6973](https://github.com/bitrix24/b24ui/issues/6973)) ([#612](https://github.com/bitrix24/b24ui/issues/612)) ([dbf00c4](https://github.com/bitrix24/b24ui/commit/dbf00c491c7abe4651c7546bdc5e6bcd7d33ec62))
* **sync:** record nuxt/ui@ae72719 as a no-op ([#592](https://github.com/bitrix24/b24ui/issues/592)) ([97bf40a](https://github.com/bitrix24/b24ui/commit/97bf40ac76393f3d7b0c40006650c00134bf80a7))
* **sync:** record nuxt/ui@ee37a5b as not applicable ([#607](https://github.com/bitrix24/b24ui/issues/607)) ([ecd9e83](https://github.com/bitrix24/b24ui/commit/ecd9e83a7f6c882ee1e53324a099d5a3a4a08e12))
* **sync:** record two upstream infrastructure commits as not applicable ([#598](https://github.com/bitrix24/b24ui/issues/598)) ([66a94cb](https://github.com/bitrix24/b24ui/commit/66a94cb65ee4e898fd9b8b5183e13244bf47a31a))
* **sync:** record upstream's docs navigation rework as not applicable ([#584](https://github.com/bitrix24/b24ui/issues/584)) ([62deeaf](https://github.com/bitrix24/b24ui/commit/62deeaf65c1e77b9438e1a70554a235e62514cae))
* **sync:** record upstream's parser auto-close change as not applicable ([#586](https://github.com/bitrix24/b24ui/issues/586)) ([d921ac2](https://github.com/bitrix24/b24ui/commit/d921ac2d57a8634e5a060f12d9ac6bdca75f2de8))
* **unplugin:** resolve vue runtime paths from a file url (nuxt/ui@b6cb897) ([#606](https://github.com/bitrix24/b24ui/issues/606)) ([72c9605](https://github.com/bitrix24/b24ui/commit/72c960545230450d9cf0aba832b729862ec996b1))
* **unplugin:** resolve vue runtime paths from runtimeDir (nuxt/ui@b0e1d71) ([#604](https://github.com/bitrix24/b24ui/issues/604)) ([453c82a](https://github.com/bitrix24/b24ui/commit/453c82addc32a2809ce009d186dd8a3be569c875))
* **vscode:** scope Tailwind classRegex to default export objects (nuxt/ui@36d5543) ([#589](https://github.com/bitrix24/b24ui/issues/589)) ([007ce18](https://github.com/bitrix24/b24ui/commit/007ce1857dd39f084be373bac1575f9783249103))


### CI

* **typecheck:** typecheck the Vue playground against the built package (nuxt/ui@1dbb606) ([#655](https://github.com/bitrix24/b24ui/issues/655)) ([40e87fa](https://github.com/bitrix24/b24ui/commit/40e87fae57b34d1af559910c368cfa57572e2e35)), closes [#654](https://github.com/bitrix24/b24ui/issues/654)

## [2.13.0](https://github.com/bitrix24/b24ui/compare/v2.12.0...v2.13.0) (2026-09-11)


### Features

* **CheckboxGroup/RadioGroup:** support `icon` in items ([#464](https://github.com/bitrix24/b24ui/issues/464)) ([a2d9083](https://github.com/bitrix24/b24ui/commit/a2d9083d900e7c8832647da37d6bd4ff76a747d6))


### Bug Fixes

* **Calendar,DropdownMenu:** stop props leaking into the DOM as attributes ([#545](https://github.com/bitrix24/b24ui/issues/545)) ([299a7ab](https://github.com/bitrix24/b24ui/commit/299a7ab6d5344e1d35295d4014fbd939a73eebf5)), closes [#477](https://github.com/bitrix24/b24ui/issues/477)
* **ChatMessages,Checkbox,RadioGroup:** allow a per-side colour, wrap option rows ([#537](https://github.com/bitrix24/b24ui/issues/537)) ([2227a69](https://github.com/bitrix24/b24ui/commit/2227a69ed5eb03f756f1a6c90f9b437f06ebaaa4))
* **CommandPalette:** stop a value-less match hiding the highlight behind it ([#563](https://github.com/bitrix24/b24ui/issues/563)) ([18f8c59](https://github.com/bitrix24/b24ui/commit/18f8c5990337ee14571075bf5fa000fe52a0fee0)), closes [#392](https://github.com/bitrix24/b24ui/issues/392)
* **Countdown:** never render NaN or a negative dash length in the ring ([#480](https://github.com/bitrix24/b24ui/issues/480)) ([6f0e71e](https://github.com/bitrix24/b24ui/commit/6f0e71ef9d2633ab621bab532baf878751c6b6f4)), closes [#454](https://github.com/bitrix24/b24ui/issues/454)
* **docs:** serve agents real pipe tables and unbroken code blocks ([#534](https://github.com/bitrix24/b24ui/issues/534)) ([19fe6cd](https://github.com/bitrix24/b24ui/commit/19fe6cdf252d5efec6e9d73935ca3da4cc24e989))
* **docs:** serve the two discovery endpoints the site advertises ([#492](https://github.com/bitrix24/b24ui/issues/492)) ([820f0ef](https://github.com/bitrix24/b24ui/commit/820f0efb7fca72e05a2d2ca5b5132fd6c9fedc70))
* **Form,Range:** omit method on nested forms, emit a number for one thumb ([#509](https://github.com/bitrix24/b24ui/issues/509)) ([7203420](https://github.com/bitrix24/b24ui/commit/7203420bd074d1081d4d540133e3e98bdc96da86))
* **Form:** clear only the targeted field inside a nested form (nuxt/ui@2b29c33) ([#570](https://github.com/bitrix24/b24ui/issues/570)) ([670cb28](https://github.com/bitrix24/b24ui/commit/670cb2805915a0b5d0ca551cb91c08f71d09cbf6))
* **FormField:** announce the blocks that rendered, not the props that were set ([#549](https://github.com/bitrix24/b24ui/issues/549)) ([40b0d48](https://github.com/bitrix24/b24ui/commit/40b0d485f35ba30a3fceb665c03aff95e77756d0)), closes [#497](https://github.com/bitrix24/b24ui/issues/497)
* **Input,Textarea:** keep `0` with `nullable` and `optional` (nuxt/ui@6d6737a) ([#559](https://github.com/bitrix24/b24ui/issues/559)) ([2b4ad13](https://github.com/bitrix24/b24ui/commit/2b4ad139e2f4855cbf4d2ee54609e2e097520b08))
* **InputMenu,InputTags:** cap a tag against the field, not at 180px ([#470](https://github.com/bitrix24/b24ui/issues/470)) ([1db360a](https://github.com/bitrix24/b24ui/commit/1db360acdc30aec6adef6a7d02ac63d8dd65f45f)), closes [#342](https://github.com/bitrix24/b24ui/issues/342)
* **InputNumber:** work uncontrolled with only a default value (nuxt/ui@2d4782b) ([#552](https://github.com/bitrix24/b24ui/issues/552)) ([704312d](https://github.com/bitrix24/b24ui/commit/704312dbb4d0940bc15ca2915a92177e844d99d9))
* **Link:** export `onNuxtReady` from the Vue stubs ([#546](https://github.com/bitrix24/b24ui/issues/546)) ([87af000](https://github.com/bitrix24/b24ui/commit/87af000cd25db5c579f84d786749a7b6afe5f71b))
* **Link:** restore prefetching under Nuxt 4.5's custom slot ([#538](https://github.com/bitrix24/b24ui/issues/538)) ([941e9f2](https://github.com/bitrix24/b24ui/commit/941e9f2cd9be0b4a657d0d06d6b8f60232ab7382))
* **Link:** stop forwarding `isAction` to the router link ([#505](https://github.com/bitrix24/b24ui/issues/505)) ([794c25f](https://github.com/bitrix24/b24ui/commit/794c25fb5d7fa9e2325ec0fd93745970ced21228))
* **Link:** wait for onNuxtReady before observing visibility ([#541](https://github.com/bitrix24/b24ui/issues/541)) ([89f81a7](https://github.com/bitrix24/b24ui/commit/89f81a79a844c5eca59ad317bfa2474fe157fed1))
* **Modal,Slideover:** render the actions slot when nothing else opens the header ([#512](https://github.com/bitrix24/b24ui/issues/512)) ([8c4ef59](https://github.com/bitrix24/b24ui/commit/8c4ef59121b1289bee04fbe96cf2e3a331ee80f9)), closes [#87](https://github.com/bitrix24/b24ui/issues/87)
* **module:** annotate the runtime plugins so declaration emit succeeds ([#510](https://github.com/bitrix24/b24ui/issues/510)) ([05f1e81](https://github.com/bitrix24/b24ui/commit/05f1e813b153da6041c9ed6a6326e37bccc618a4))
* **NavigationMenu:** drop the duplicate accordion trigger (nuxt/ui@726e142) ([#547](https://github.com/bitrix24/b24ui/issues/547)) ([81e18d3](https://github.com/bitrix24/b24ui/commit/81e18d3a46c38cc618c6678a7f0227badd374ace))
* **PinInput:** emit blur whenever focus leaves the group (nuxt/ui@22efd35) ([#566](https://github.com/bitrix24/b24ui/issues/566)) ([903ae14](https://github.com/bitrix24/b24ui/commit/903ae146d76bde0c6863927bf876987e04cd16a8))
* **playgrounds:** add the InputMenu autocomplete-mode row both are missing ([#520](https://github.com/bitrix24/b24ui/issues/520)) ([b8b7156](https://github.com/bitrix24/b24ui/commit/b8b71565ca0b7a7a3efdd370aee17f1b091c62f8))
* **Range:** forward aria attributes to the thumb ([#466](https://github.com/bitrix24/b24ui/issues/466)) ([4e42a22](https://github.com/bitrix24/b24ui/commit/4e42a221295eff94dbabbbbeecb778ef09991c48))
* **Select,SelectMenu:** add the fixed prop to hold the mobile text size ([#525](https://github.com/bitrix24/b24ui/issues/525)) ([0a8c87c](https://github.com/bitrix24/b24ui/commit/0a8c87cae218f28a754d8d2965d307599375a038))
* **SelectMenu:** honour searchInput autofocus false when the menu opens ([#527](https://github.com/bitrix24/b24ui/issues/527)) ([bdb8acb](https://github.com/bitrix24/b24ui/commit/bdb8acb23a5013388ca000f4dad023baa516e3c2))
* **SelectMenu:** open the menu on arrow keys (nuxt/ui@cf9e838) ([#567](https://github.com/bitrix24/b24ui/issues/567)) ([9f57aa0](https://github.com/bitrix24/b24ui/commit/9f57aa043a8f5017e69446f8093c9f7bc68ceffd))
* **Table:** exclude hidden columns from colspan (nuxt/ui@2e8f533) ([#550](https://github.com/bitrix24/b24ui/issues/550)) ([bf25c1e](https://github.com/bitrix24/b24ui/commit/bf25c1ebff9fc38f9612c2b0254779cce9bf0404))
* **Table:** expose the sort state of a column header with aria-sort ([#554](https://github.com/bitrix24/b24ui/issues/554)) ([af408f5](https://github.com/bitrix24/b24ui/commit/af408f59c9a6613ffd18182cd0e2f21557b0d11a)), closes [#479](https://github.com/bitrix24/b24ui/issues/479)
* **theme:** colour every focus outline from the design system's focus token ([#474](https://github.com/bitrix24/b24ui/issues/474)) ([a72b0cc](https://github.com/bitrix24/b24ui/commit/a72b0cc22c7396fb97bd4425226ea9a8c1cd53e1)), closes [#191](https://github.com/bitrix24/b24ui/issues/191)
* **types:** declare `prefix` on the app-config type the module writes it to ([#562](https://github.com/bitrix24/b24ui/issues/562)) ([0d46a68](https://github.com/bitrix24/b24ui/commit/0d46a683e872987d1f1c6345593ac1b0c9e0524f)), closes [#486](https://github.com/bitrix24/b24ui/issues/486)
* **types:** stop advertising `isAction` on components that cannot honour it ([#517](https://github.com/bitrix24/b24ui/issues/517)) ([5c7ac86](https://github.com/bitrix24/b24ui/commit/5c7ac865abd47a34d530ecdbc748478fc0e6e20d))
* **virtualizer:** fall back to `md` for a custom size (nuxt/ui@9076ca2) ([#556](https://github.com/bitrix24/b24ui/issues/556)) ([bcbff28](https://github.com/bitrix24/b24ui/commit/bcbff28231eea23681e475b06f541855468381cd))


### Docs

* **composables,utils:** document every published export, and keep it that way ([#499](https://github.com/bitrix24/b24ui/issues/499)) ([4e544ac](https://github.com/bitrix24/b24ui/commit/4e544accc15a2838a8b510e2979d1fd6b6d044a8))
* cover the undocumented composables and the deprecated layout kit ([#530](https://github.com/bitrix24/b24ui/issues/530)) ([45eb1a8](https://github.com/bitrix24/b24ui/commit/45eb1a8a7867b4105cbcfa30ad18b1240cfe26c0)), closes [#95](https://github.com/bitrix24/b24ui/issues/95)
* **error:** show the `error.vue` note to Nuxt readers only (nuxt/ui@797feea) ([#565](https://github.com/bitrix24/b24ui/issues/565)) ([9a55619](https://github.com/bitrix24/b24ui/commit/9a5561981845783ffc293d1591d3483375695cb9))
* fix broken links and outdated content ([#488](https://github.com/bitrix24/b24ui/issues/488)) ([bfaf4df](https://github.com/bitrix24/b24ui/commit/bfaf4dfefb7d815bcfbc5540eef27a6c48cfb393))
* **FormField:** document the four remaining slots ([#496](https://github.com/bitrix24/b24ui/issues/496)) ([4560d54](https://github.com/bitrix24/b24ui/commit/4560d5439351b4aa08b32ec373298a9c1dd804bc)), closes [#462](https://github.com/bitrix24/b24ui/issues/462)
* **governance:** add CONTRIBUTING.md and the two issue forms ([#501](https://github.com/bitrix24/b24ui/issues/501)) ([219e6d7](https://github.com/bitrix24/b24ui/commit/219e6d7642c25b86c9af1f24e6aad995ba829e88))
* **popover:** use the documented trigger-width variable (nuxt/ui@5fd94e1) ([#555](https://github.com/bitrix24/b24ui/issues/555)) ([ab6f76e](https://github.com/bitrix24/b24ui/commit/ab6f76e0d668b161f378e266e63c064f57a90e2b))
* **security:** add SECURITY.md now that a private channel exists ([#503](https://github.com/bitrix24/b24ui/issues/503)) ([cea9be1](https://github.com/bitrix24/b24ui/commit/cea9be124b4e7dc7a2026b627587ba28a76835e4))
* **sync:** backfill the four missing port logs and guard the pairing ([#518](https://github.com/bitrix24/b24ui/issues/518)) ([f6484c5](https://github.com/bitrix24/b24ui/commit/f6484c5b0680b2f6cc6566e5329536b5775fe060))
* **sync:** record that the tiptap stack stays in dependencies ([#568](https://github.com/bitrix24/b24ui/issues/568)) ([e54c931](https://github.com/bitrix24/b24ui/commit/e54c931c937c80aaccb1adf321d632572d6be533)), closes [#352](https://github.com/bitrix24/b24ui/issues/352)
* **theme:** document global config and the slot-class replacer ([#532](https://github.com/bitrix24/b24ui/issues/532)) ([97bbd96](https://github.com/bitrix24/b24ui/commit/97bbd965bc74f0a1ae6a9b4af7407ea3ca07c020)), closes [#184](https://github.com/bitrix24/b24ui/issues/184)


### Tests

* **ci:** gate coverage at the measured baseline ([#500](https://github.com/bitrix24/b24ui/issues/500)) ([f288620](https://github.com/bitrix24/b24ui/commit/f288620b844a5c59ff2d8fd5354877d823e294b1))
* **console-gate:** fix two specs the gate caught, and correct what they were ([#507](https://github.com/bitrix24/b24ui/issues/507)) ([bf731d8](https://github.com/bitrix24/b24ui/commit/bf731d85c14b91ed83ca94565d38cea75b850193))
* **console-gate:** the dialog warnings are the harness, not the components ([#508](https://github.com/bitrix24/b24ui/issues/508)) ([f4d0852](https://github.com/bitrix24/b24ui/commit/f4d0852dddeefe3582c57e7fd1ab1900725140da))
* **console:** fail a test that renders while warning ([#506](https://github.com/bitrix24/b24ui/issues/506)) ([0397ea5](https://github.com/bitrix24/b24ui/commit/0397ea5d2564e2bbde73821550c6c52d9a84594f))
* cover the eleven components we wrote that nothing tested ([#519](https://github.com/bitrix24/b24ui/issues/519)) ([f40e261](https://github.com/bitrix24/b24ui/commit/f40e261f26d5d2d8ac9a0a38491c737246c677f4)), closes [#86](https://github.com/bitrix24/b24ui/issues/86)
* cover the last of the thirteen, and the three upstream helpers a user can see ([#521](https://github.com/bitrix24/b24ui/issues/521)) ([0914146](https://github.com/bitrix24/b24ui/commit/09141466c7e80820b2118117b8b254ecfe2bc32c)), closes [#86](https://github.com/bitrix24/b24ui/issues/86)
* cover the two keyboard paths we hand-wrote ([#522](https://github.com/bitrix24/b24ui/issues/522)) ([e731479](https://github.com/bitrix24/b24ui/commit/e73147972e23e04aaf56b8cc0bc96469e813a7f8)), closes [#86](https://github.com/bitrix24/b24ui/issues/86)
* **Form:** assert the labelled group linkage, and pin the snapshot rule to a reproduction ([#498](https://github.com/bitrix24/b24ui/issues/498)) ([a2d632c](https://github.com/bitrix24/b24ui/commit/a2d632cb4f678af3c501cae1189240557ccf8b26))
* **harness:** mount hand-written wrappers into the document too, and unmount them ([#516](https://github.com/bitrix24/b24ui/issues/516)) ([594e199](https://github.com/bitrix24/b24ui/commit/594e19995e21d4bbe91c7d899b258e2b056ac66e)), closes [#513](https://github.com/bitrix24/b24ui/issues/513)
* **Link:** wait for the visibility observer instead of a fixed timeout ([#543](https://github.com/bitrix24/b24ui/issues/543)) ([6ae5680](https://github.com/bitrix24/b24ui/commit/6ae5680deb9b3c1e01cf046588bc431019ec3393))
* **skill:** guard colour values and CSS custom properties in examples ([#533](https://github.com/bitrix24/b24ui/issues/533)) ([b516433](https://github.com/bitrix24/b24ui/commit/b516433d84a02a5f29852ca63e1cf7d1f38bbd18)), closes [#345](https://github.com/bitrix24/b24ui/issues/345)
* **smoke:** boot the built package in a browser ([#483](https://github.com/bitrix24/b24ui/issues/483)) ([462fa4e](https://github.com/bitrix24/b24ui/commit/462fa4e95e5c6f59415900884d941a7dcaaf6665)), closes [#329](https://github.com/bitrix24/b24ui/issues/329) [#485](https://github.com/bitrix24/b24ui/issues/485)
* **stringified-props:** scan the corpus once, outside the timed test ([#561](https://github.com/bitrix24/b24ui/issues/561)) ([b14f8e9](https://github.com/bitrix24/b24ui/commit/b14f8e9777856f2b86621c77204520139f6a64c0))
* **theme:** compile the popup-cap arbitrary values instead of only reading them ([#564](https://github.com/bitrix24/b24ui/issues/564)) ([e40b041](https://github.com/bitrix24/b24ui/commit/e40b041f76e0c037ec95a430e4a574a2c616a859)), closes [#457](https://github.com/bitrix24/b24ui/issues/457)


### Chore

* **Button,Textarea:** deprecate three props that render nothing ([#529](https://github.com/bitrix24/b24ui/issues/529)) ([1da904d](https://github.com/bitrix24/b24ui/commit/1da904d6ec1be130a23a208f618cc4b5dfb422be)), closes [#63](https://github.com/bitrix24/b24ui/issues/63)
* clear the theme `[@todo](https://github.com/todo)` ledger and the dead module config ([#531](https://github.com/bitrix24/b24ui/issues/531)) ([914f9bf](https://github.com/bitrix24/b24ui/commit/914f9bf7d0d273ccd41fc78c9623ab349bc51170)), closes [#90](https://github.com/bitrix24/b24ui/issues/90)
* **deps:** sync the three upstream dependency commits ([#524](https://github.com/bitrix24/b24ui/issues/524)) ([1e33c0a](https://github.com/bitrix24/b24ui/commit/1e33c0a2b4385bef98ea195656848806d84a0331))
* **deps:** update non-major dependencies and tiptap to ^3.30.2 ([#482](https://github.com/bitrix24/b24ui/issues/482)) ([5a06163](https://github.com/bitrix24/b24ui/commit/5a06163dcdbca4a79955c9dabff611b5141fd048))
* **deps:** update non-major dependencies, pin happy-dom (nuxt/ui@ebd4adf) ([#551](https://github.com/bitrix24/b24ui/issues/551)) ([d57db68](https://github.com/bitrix24/b24ui/commit/d57db68231238c2a2e06e2e96eea1dcf3be622dc))
* **deps:** update tiptap to ^3.31.3, pin prosemirror-view (nuxt/ui@042bf3b) ([#553](https://github.com/bitrix24/b24ui/issues/553)) ([8cd4eca](https://github.com/bitrix24/b24ui/commit/8cd4eca99f8bf6ab188495f47a6b37217ccb1959))
* **EditorToolbar:** type the dropdown-child path instead of suppressing it ([#535](https://github.com/bitrix24/b24ui/issues/535)) ([ffc8766](https://github.com/bitrix24/b24ui/commit/ffc8766aa316cfc3bb4861f38ddf88698275413b))
* **sync:** close the ledger's decision vocabulary and guard its shape ([#515](https://github.com/bitrix24/b24ui/issues/515)) ([147a8fc](https://github.com/bitrix24/b24ui/commit/147a8fc4d93e9a69e88428969f53ecb99db07e6a))
* **sync:** reconcile the [#509](https://github.com/bitrix24/b24ui/issues/509) ledger entries with their merged PR ([#511](https://github.com/bitrix24/b24ui/issues/511)) ([72fd8ac](https://github.com/bitrix24/b24ui/commit/72fd8aca55a7dbe62505f139d216a026e999e3a8))
* **sync:** reconcile the [#524](https://github.com/bitrix24/b24ui/issues/524) and [#525](https://github.com/bitrix24/b24ui/issues/525) ledger entries ([#526](https://github.com/bitrix24/b24ui/issues/526)) ([d5fd859](https://github.com/bitrix24/b24ui/commit/d5fd85948c4815101572862b9546569821bedb11))
* **sync:** reconcile the [#527](https://github.com/bitrix24/b24ui/issues/527) ledger entry ([#528](https://github.com/bitrix24/b24ui/issues/528)) ([e7e3e03](https://github.com/bitrix24/b24ui/commit/e7e3e03377a78d9521430f1ca3e016f43a4a8540))
* **sync:** reconcile the [#534](https://github.com/bitrix24/b24ui/issues/534) ledger entry ([#536](https://github.com/bitrix24/b24ui/issues/536)) ([f788ced](https://github.com/bitrix24/b24ui/commit/f788ced9b1c6e594ff59bb329ca30f9b54fc36ad))
* **sync:** reconcile the [#537](https://github.com/bitrix24/b24ui/issues/537) and [#538](https://github.com/bitrix24/b24ui/issues/538) ledger entries ([#539](https://github.com/bitrix24/b24ui/issues/539)) ([a7921fc](https://github.com/bitrix24/b24ui/commit/a7921fc66ddbd9409c926af36011369d5801548b))
* **sync:** reconcile the [#541](https://github.com/bitrix24/b24ui/issues/541) ledger entry ([#542](https://github.com/bitrix24/b24ui/issues/542)) ([dbd5e7d](https://github.com/bitrix24/b24ui/commit/dbd5e7dd19103c0c72da5112588e2483e8f55852))
* **sync:** reconcile the [#543](https://github.com/bitrix24/b24ui/issues/543) ledger entry ([#544](https://github.com/bitrix24/b24ui/issues/544)) ([0f0438b](https://github.com/bitrix24/b24ui/commit/0f0438b72e3282fd5edb2ba812576d7df9b9c768))
* **sync:** reconcile the [#547](https://github.com/bitrix24/b24ui/issues/547) ledger entries ([#548](https://github.com/bitrix24/b24ui/issues/548)) ([d0ede5d](https://github.com/bitrix24/b24ui/commit/d0ede5d3fe0fd1cedb70a92595e79e4133b547f9))
* **sync:** reconcile the [#557](https://github.com/bitrix24/b24ui/issues/557) ledger entries ([#558](https://github.com/bitrix24/b24ui/issues/558)) ([670043d](https://github.com/bitrix24/b24ui/commit/670043da56f2fdf3a654cd7fde68d53c22635cc7))
* **sync:** reconcile the [#559](https://github.com/bitrix24/b24ui/issues/559) ledger entry ([#560](https://github.com/bitrix24/b24ui/issues/560)) ([5e7a48d](https://github.com/bitrix24/b24ui/commit/5e7a48d867214ff3af44ffd3f08ee8c212b2823c))
* **sync:** reconcile the [#567](https://github.com/bitrix24/b24ui/issues/567) ledger entry ([#569](https://github.com/bitrix24/b24ui/issues/569)) ([529d5c5](https://github.com/bitrix24/b24ui/commit/529d5c546676cd035584795d709e28074c1d0df2))
* **sync:** reconcile the [#570](https://github.com/bitrix24/b24ui/issues/570) ledger entry ([#571](https://github.com/bitrix24/b24ui/issues/571)) ([7ca8c74](https://github.com/bitrix24/b24ui/commit/7ca8c7447ea53f41c9348ccfe32ba79172f7dae7))
* **sync:** reconcile the 9bdb89b0 entry with [#502](https://github.com/bitrix24/b24ui/issues/502) ([#504](https://github.com/bitrix24/b24ui/issues/504)) ([273c418](https://github.com/bitrix24/b24ui/commit/273c4182347811c4a489998acef4f11da3273355))
* **sync:** reconcile the 9ef3ee39 entry with [#492](https://github.com/bitrix24/b24ui/issues/492) ([#493](https://github.com/bitrix24/b24ui/issues/493)) ([57f2acc](https://github.com/bitrix24/b24ui/commit/57f2acc5fb776a97b2189e7eea210780b1d6be41))
* **sync:** reconcile the a1776153 and dd4bc8e8 entries with [#482](https://github.com/bitrix24/b24ui/issues/482) ([#484](https://github.com/bitrix24/b24ui/issues/484)) ([cbc4ca3](https://github.com/bitrix24/b24ui/commit/cbc4ca37937d50d26c93158b11fc1896740d64f4))
* **sync:** reconcile the b751eaef entry with [#494](https://github.com/bitrix24/b24ui/issues/494) ([#495](https://github.com/bitrix24/b24ui/issues/495)) ([287843a](https://github.com/bitrix24/b24ui/commit/287843a6c9497d545834dadd25faff63aada92fb))
* **sync:** reconcile the bb55709f entry with [#490](https://github.com/bitrix24/b24ui/issues/490) ([#491](https://github.com/bitrix24/b24ui/issues/491)) ([b4ba6f1](https://github.com/bitrix24/b24ui/commit/b4ba6f10477986278a2ac8dd1537922264886d33))
* **sync:** reconcile the c6a756c5 entry with [#488](https://github.com/bitrix24/b24ui/issues/488) ([#489](https://github.com/bitrix24/b24ui/issues/489)) ([04b3776](https://github.com/bitrix24/b24ui/commit/04b3776783d0d4eeef5b45c8cd419f169cf486d0))
* **sync:** reconcile the last four entries with [#464](https://github.com/bitrix24/b24ui/issues/464) and [#466](https://github.com/bitrix24/b24ui/issues/466) ([#467](https://github.com/bitrix24/b24ui/issues/467)) ([30b4c1f](https://github.com/bitrix24/b24ui/commit/30b4c1fbdab6d289e47513f51ffca69547cf6080))
* **sync:** record the checkbox border-default swap as a no-op ([#502](https://github.com/bitrix24/b24ui/issues/502)) ([0e2cb6e](https://github.com/bitrix24/b24ui/commit/0e2cb6e0fdbbe729de639122836fbf94667df548))
* **sync:** record the clientBundle.scan icons doc as a no-op ([#490](https://github.com/bitrix24/b24ui/issues/490)) ([95d7304](https://github.com/bitrix24/b24ui/commit/95d730458ea144269a07b4250a6cacc7692ad23c))
* **sync:** record the tickserv showcase entry as a no-op ([#494](https://github.com/bitrix24/b24ui/issues/494)) ([2e45e25](https://github.com/bitrix24/b24ui/commit/2e45e2579d5aa043d31838564dd4c769f2af6bba))
* **sync:** record three upstream docs commits as not applicable ([#557](https://github.com/bitrix24/b24ui/issues/557)) ([7b2a7cf](https://github.com/bitrix24/b24ui/commit/7b2a7cf909f3b2ca7218231cb69cd11ab75f064e))


### CI

* bump actions/upload-artifact from 5.0.0 to 7.0.1 ([#523](https://github.com/bitrix24/b24ui/issues/523)) ([5cc9662](https://github.com/bitrix24/b24ui/commit/5cc9662e04f90eb065fdd870bf0a333a342f500b))
* **release:** reject unconfigured commit types and require ports to name upstream ([#471](https://github.com/bitrix24/b24ui/issues/471)) ([a673850](https://github.com/bitrix24/b24ui/commit/a673850ac05a81aeddf26150a5a65d7fc69d9eab)), closes [#437](https://github.com/bitrix24/b24ui/issues/437)
* **release:** require a frozen lockfile and an explicit provenance flag ([#468](https://github.com/bitrix24/b24ui/issues/468)) ([132d952](https://github.com/bitrix24/b24ui/commit/132d952a7f89704cc428870148c0b92daf55f766)), closes [#91](https://github.com/bitrix24/b24ui/issues/91) [#98](https://github.com/bitrix24/b24ui/issues/98)

## [2.12.0](https://github.com/bitrix24/b24ui/compare/v2.11.0...v2.12.0) (2026-08-21)


### Features

* **ProgressGroup:** new component ([#443](https://github.com/bitrix24/b24ui/issues/443)) ([367cbf5](https://github.com/bitrix24/b24ui/commit/367cbf5ea17ecb8a1ceefb3da120eb3d5ea50e8c))
* **Splitter:** new component ([#441](https://github.com/bitrix24/b24ui/issues/441)) ([62a2acc](https://github.com/bitrix24/b24ui/commit/62a2acc83dea33baa63d55ab1e8a1ce1b2cb4f43))
* **theme:** tokenize the popup height caps ([#430](https://github.com/bitrix24/b24ui/issues/430)) ([648cd19](https://github.com/bitrix24/b24ui/commit/648cd19e627122875d37baa2c4952c7016874ae1)), closes [#73](https://github.com/bitrix24/b24ui/issues/73)
* **vue:** support `experimental.componentDetection` ([#396](https://github.com/bitrix24/b24ui/issues/396)) ([530b961](https://github.com/bitrix24/b24ui/commit/530b96165b9bdf250f596fc7c599042f947d8c3f))


### Bug Fixes

* **Calendar:** correct the size scale ([#394](https://github.com/bitrix24/b24ui/issues/394)) ([7ca3e74](https://github.com/bitrix24/b24ui/commit/7ca3e745066a790bcf535f9a600a1d4ef1b56e62))
* **CommandPalette:** cut search highlights on grapheme clusters, not code points ([#371](https://github.com/bitrix24/b24ui/issues/371)) ([54b93e3](https://github.com/bitrix24/b24ui/commit/54b93e33ec8cac5af65a1c8e505caebb7df26514))
* **CommandPalette:** keep astral characters intact when truncating search results ([#365](https://github.com/bitrix24/b24ui/issues/365)) ([01252a6](https://github.com/bitrix24/b24ui/commit/01252a62cf991cb44a7495283564669336857234)), closes [#339](https://github.com/bitrix24/b24ui/issues/339)
* **CommandPalette:** weigh the grapheme-snap ceiling against the value ([#388](https://github.com/bitrix24/b24ui/issues/388)) ([c909bc7](https://github.com/bitrix24/b24ui/commit/c909bc7df603b2ef462c0f84c9a98390effe66af))
* **components:** resolve theme props consistently in form controls ([#397](https://github.com/bitrix24/b24ui/issues/397)) ([6b7920f](https://github.com/bitrix24/b24ui/commit/6b7920f97858d81083efe43183da1ddfa1072313))
* **ContentSearch:** stop `sanitizeSnippet` rebuilding tags from its input ([#405](https://github.com/bitrix24/b24ui/issues/405)) ([fe4a466](https://github.com/bitrix24/b24ui/commit/fe4a466dc8341cce48159ecef151c30a1d84045a))
* **ContentSearch:** stop escaping content that its sink escapes anyway ([#414](https://github.com/bitrix24/b24ui/issues/414)) ([9096fda](https://github.com/bitrix24/b24ui/commit/9096fda1be7a73c6d07b2d717889b7b41a08d79c))
* **docs:** move the AI providers onto the provider spec ai@7 expects ([#438](https://github.com/bitrix24/b24ui/issues/438)) ([e3f48be](https://github.com/bitrix24/b24ui/commit/e3f48be59e6df70cd1fa7962abf251d3ffe46b0c))
* **Editor:** ignore updates without document changes ([#355](https://github.com/bitrix24/b24ui/issues/355)) ([e198cf7](https://github.com/bitrix24/b24ui/commit/e198cf79c0294f1aa71aa5490b653fac92f991d9))
* **icons:** make the dictionary's promises true, and enforce both of them ([#382](https://github.com/bitrix24/b24ui/issues/382)) ([924c3a8](https://github.com/bitrix24/b24ui/commit/924c3a83182ba640d1bf97970987bb6ef138e622))
* **icons:** route components through the dictionary ([#399](https://github.com/bitrix24/b24ui/issues/399)) ([4295af8](https://github.com/bitrix24/b24ui/commit/4295af807ea3e03a07e074a0e4d5b4ed425de41d)), closes [#380](https://github.com/bitrix24/b24ui/issues/380)
* **locale:** use the endonym for Hindi and close the Chinese bracket ([#367](https://github.com/bitrix24/b24ui/issues/367)) ([b084ccb](https://github.com/bitrix24/b24ui/commit/b084ccb74e62c6b68e90e492a61d3fdcaf28b092))
* **Modal:** return focus to the trigger after closing ([#458](https://github.com/bitrix24/b24ui/issues/458)) ([3caa3c0](https://github.com/bitrix24/b24ui/commit/3caa3c040bfcef299c1adf16ccc7b7dadf4014ae)), closes [#159](https://github.com/bitrix24/b24ui/issues/159)
* **Range:** bind form aria attributes on thumbs instead of root ([#431](https://github.com/bitrix24/b24ui/issues/431)) ([6ac1671](https://github.com/bitrix24/b24ui/commit/6ac16717fef4eb30cd9c4117ace32cdf89aeab50))
* **theme:** blank top-level `base` in `applyUnstyled` ([#368](https://github.com/bitrix24/b24ui/issues/368)) ([c64c2b0](https://github.com/bitrix24/b24ui/commit/c64c2b08a85384e91256ddd02ae3c2643158e654))
* **theme:** keep variants when replacing slot classes in app config ([#407](https://github.com/bitrix24/b24ui/issues/407)) ([65ff532](https://github.com/bitrix24/b24ui/commit/65ff5325e5d03a7404368e26f54cfca174199439))
* **Theme:** merge `class` from `props` with the component class ([#403](https://github.com/bitrix24/b24ui/issues/403)) ([612b898](https://github.com/bitrix24/b24ui/commit/612b898344d48cc77ff58db55a1de82f67907876))
* **theme:** replace deprecated bare tailwind aliases ([#455](https://github.com/bitrix24/b24ui/issues/455)) ([3b1b017](https://github.com/bitrix24/b24ui/commit/3b1b017e6e204274ca4eead3ae2fa9e03d05e879))
* **theme:** respect reduced motion on movement transitions ([#384](https://github.com/bitrix24/b24ui/issues/384)) ([c10cfb3](https://github.com/bitrix24/b24ui/commit/c10cfb31c3471c608dc79dfb12df96371272cda8))
* **utils:** stop dotted-path walkers writing through the prototype chain ([#424](https://github.com/bitrix24/b24ui/issues/424)) ([901bc8a](https://github.com/bitrix24/b24ui/commit/901bc8a429a86f30977830a61db7907cdcdb157d))


### Docs

* **ComponentCode:** fix number input after clearing ([#370](https://github.com/bitrix24/b24ui/issues/370)) ([0bf9ec4](https://github.com/bitrix24/b24ui/commit/0bf9ec44dbe95da5ec6ced5d880aaf4b86f4cea0))
* **contributing:** add Telegram release post guidelines ([#460](https://github.com/bitrix24/b24ui/issues/460)) ([c7dbeb1](https://github.com/bitrix24/b24ui/commit/c7dbeb1b213cc1c00494e0429eee6497f1f59719))
* correct commands, install tab, branding and component count ([#426](https://github.com/bitrix24/b24ui/issues/426)) ([de72464](https://github.com/bitrix24/b24ui/commit/de72464d032dc0ca4a4e8ee7af92b296960525fd)), closes [#94](https://github.com/bitrix24/b24ui/issues/94)
* **FormField:** document the label slot ([#461](https://github.com/bitrix24/b24ui/issues/461)) ([32b76b1](https://github.com/bitrix24/b24ui/commit/32b76b19cbca5a7fabc1dd8148576ed85ac1fac2)), closes [#48](https://github.com/bitrix24/b24ui/issues/48)
* **mcp:** add `x-mcp-tools` header to specify available tools ([#373](https://github.com/bitrix24/b24ui/issues/373)) ([28e4250](https://github.com/bitrix24/b24ui/commit/28e4250ac370cf85b663acad7f5705c57b148328))
* **mcp:** rank component search by intent and compact the metadata ([#389](https://github.com/bitrix24/b24ui/issues/389)) ([e66d494](https://github.com/bitrix24/b24ui/commit/e66d4948c586a75fc759d9509195de1002b6001a))
* **mcp:** resolve examples by their prerendered name ([#393](https://github.com/bitrix24/b24ui/issues/393)) ([1f4399f](https://github.com/bitrix24/b24ui/commit/1f4399f2be540813b1316c19f1ca173085a4c84b))
* **playgrounds:** position markup with logical properties ([#416](https://github.com/bitrix24/b24ui/issues/416)) ([0ea7203](https://github.com/bitrix24/b24ui/commit/0ea7203a923ecdadeb087e67343f308ab032bef6))
* **release:** document the CI approval and the `revert:` subject ([#440](https://github.com/bitrix24/b24ui/issues/440)) ([4211cab](https://github.com/bitrix24/b24ui/commit/4211cabb7d224f0eeebe011965f015e4c9375dbf))
* **rtl:** align table examples to the end, mirror the trailing slot ([#413](https://github.com/bitrix24/b24ui/issues/413)) ([8d794ca](https://github.com/bitrix24/b24ui/commit/8d794ca2edf99147e9e5d0ebcf85412ed2321209))
* **rtl:** position examples with logical properties ([#401](https://github.com/bitrix24/b24ui/issues/401)) ([47f8c9a](https://github.com/bitrix24/b24ui/commit/47f8c9acb331c9b6870379680e82f88cf86d9032)), closes [#400](https://github.com/bitrix24/b24ui/issues/400)
* **showcase:** widen the screenshotOptions schema ([#432](https://github.com/bitrix24/b24ui/issues/432)) ([807d52e](https://github.com/bitrix24/b24ui/commit/807d52efaf8a29cc23b97df3a047c082752bfad0))
* **skills:** position recipe markup with logical properties ([#415](https://github.com/bitrix24/b24ui/issues/415)) ([cc58a1e](https://github.com/bitrix24/b24ui/commit/cc58a1e73f49ffa69c2264f34575870f7621ee1c))
* **sync:** check dependency parity with upstream, not just the queue ([#429](https://github.com/bitrix24/b24ui/issues/429)) ([848bc19](https://github.com/bitrix24/b24ui/commit/848bc1908c2ba78c9d079fbe129c31d5174254da))
* **sync:** correct four false claims about `search.ts` and its coverage ([#409](https://github.com/bitrix24/b24ui/issues/409)) ([fe077e9](https://github.com/bitrix24/b24ui/commit/fe077e92d86b996ff0c0a91026425738eb0aa812))
* **sync:** correct three claims left stale by closing [#380](https://github.com/bitrix24/b24ui/issues/380) ([#402](https://github.com/bitrix24/b24ui/issues/402)) ([bf3444d](https://github.com/bitrix24/b24ui/commit/bf3444d328051cc49b312e23cfddca55943c6adf))
* **sync:** record that upstream's Slider is this fork's Range ([#423](https://github.com/bitrix24/b24ui/issues/423)) ([844830f](https://github.com/bitrix24/b24ui/commit/844830f24ddf6315952b99a953aa2a95a4f00479))
* **sync:** record the b24ui-only `useTokenSearch` divergence as a porting invariant ([#366](https://github.com/bitrix24/b24ui/issues/366)) ([7ce6238](https://github.com/bitrix24/b24ui/commit/7ce6238cbaccdbb6c6569a50c87aaca5f429a5fc))
* **sync:** register new components in every docs and playground registry ([#447](https://github.com/bitrix24/b24ui/issues/447)) ([a9d1b95](https://github.com/bitrix24/b24ui/commit/a9d1b952f4e1e2d1bcab87e5377c205dbda80a9a))
* **table:** pin TanStack Table links to v8 ([#445](https://github.com/bitrix24/b24ui/issues/445)) ([fc562bc](https://github.com/bitrix24/b24ui/commit/fc562bcefd685fd8f5fe0ace4d99293a46359c16))
* **tabs:** improve content section ([#383](https://github.com/bitrix24/b24ui/issues/383)) ([1c1a61a](https://github.com/bitrix24/b24ui/commit/1c1a61a8a88eec05d80cba90a0270c38d105b892))
* use logical properties so the tree indent and timeline flip under RTL ([#386](https://github.com/bitrix24/b24ui/issues/386)) ([171dc14](https://github.com/bitrix24/b24ui/commit/171dc14a84f22b93b9925eb088812febb913c093))


### Tests

* **CommandPalette:** cover the b24ui-only `useTokenSearch` argument ([#369](https://github.com/bitrix24/b24ui/issues/369)) ([531921a](https://github.com/bitrix24/b24ui/commit/531921ad34504b118b9fcb455ffeb6049170e8ff))
* **CommandPalette:** cover the gaps an independent review pass found ([#390](https://github.com/bitrix24/b24ui/issues/390)) ([18dc2ff](https://github.com/bitrix24/b24ui/commit/18dc2ff7658ddf15f049645e54a7484de0412528))
* **CommandPalette:** drive real fuse.js at the mark-insertion boundary ([#385](https://github.com/bitrix24/b24ui/issues/385)) ([fc89b5f](https://github.com/bitrix24/b24ui/commit/fc89b5fe0d6abd070ad6ce2b50a8142c32f73602))
* **CommandPalette:** pin the CRLF conjunction and the malformed-region guard ([#412](https://github.com/bitrix24/b24ui/issues/412)) ([73b9044](https://github.com/bitrix24/b24ui/commit/73b904462fbd145c7d46fb4e76ce0581d781ea2d))
* **locale:** guard message keys, placeholders and codes across locales ([#372](https://github.com/bitrix24/b24ui/issues/372)) ([f958a55](https://github.com/bitrix24/b24ui/commit/f958a552a9db48cc2a47cb2fea757a3f1e3946eb))
* pin the suite timezone to UTC ([#418](https://github.com/bitrix24/b24ui/issues/418)) ([24f17f9](https://github.com/bitrix24/b24ui/commit/24f17f991895f3a6ab372a1a28794c090793d852)), closes [#84](https://github.com/bitrix24/b24ui/issues/84)
* **Table:** give the `date` column something to assert ([#448](https://github.com/bitrix24/b24ui/issues/448)) ([8163f55](https://github.com/bitrix24/b24ui/commit/8163f5552ca76f2f2e6ad331209361bd8186732a))
* **Table:** make the `status` column's colour branches reachable ([#452](https://github.com/bitrix24/b24ui/issues/452)) ([2c8661b](https://github.com/bitrix24/b24ui/commit/2c8661b22e2ce5a24cf287073b7714fa3878e550))


### Chore

* **deps:** align dependencies with upstream, including two majors ([#425](https://github.com/bitrix24/b24ui/issues/425)) ([e5c7e65](https://github.com/bitrix24/b24ui/commit/e5c7e658bfcc87788c0aa02ff7d86779a3e4ed5b))
* **deps:** declare TypeScript instead of deriving it ([#453](https://github.com/bitrix24/b24ui/issues/453)) ([5b7ae68](https://github.com/bitrix24/b24ui/commit/5b7ae688b5ba4e27565e8353ec57e1a008595a98))
* **deps:** narrow tailwind source scope in docs and playgrounds ([#417](https://github.com/bitrix24/b24ui/issues/417)) ([72a5957](https://github.com/bitrix24/b24ui/commit/72a595726fb10827a1d62727c05c10330e504aa8))
* **deps:** update `@nuxtjs/mdc` to ^0.23.1 ([#360](https://github.com/bitrix24/b24ui/issues/360)) ([27b4db3](https://github.com/bitrix24/b24ui/commit/27b4db3001e96605ffa6fdfb2ee242b80fe78c87))
* **deps:** update all non-major dependencies ([#357](https://github.com/bitrix24/b24ui/issues/357)) ([575e44b](https://github.com/bitrix24/b24ui/commit/575e44bebf107a3061125b906ce4d47ec6efdafc))
* **deps:** update dependency reka-ui to v2.10.3 ([#428](https://github.com/bitrix24/b24ui/issues/428)) ([c602ea0](https://github.com/bitrix24/b24ui/commit/c602ea0689c94dca3831ce313745271b039f8246))
* **deps:** update nuxt framework to ^4.5.2 ([#359](https://github.com/bitrix24/b24ui/issues/359)) ([770b965](https://github.com/bitrix24/b24ui/commit/770b96525ceaa5ba4833668f3bd1a6ff49681b6a))
* **deps:** update tiptap to ^3.29.2 ([#358](https://github.com/bitrix24/b24ui/issues/358)) ([b5355a5](https://github.com/bitrix24/b24ui/commit/b5355a54fcba4c9c1a95f14f9b7cd03da1c3c2f3))
* remove dead code ([#395](https://github.com/bitrix24/b24ui/issues/395)) ([c4d291c](https://github.com/bitrix24/b24ui/commit/c4d291c9849dd8fb8e56086ae8af8cfc0cd6daf9))
* **sync:** derive `icon-map.json` from the shared icon keys, and guard it ([#378](https://github.com/bitrix24/b24ui/issues/378)) ([af5dd57](https://github.com/bitrix24/b24ui/commit/af5dd5718b00f789a0fe9d06ae5e0bf9ad2b736c))
* **sync:** make the manual sync the only sync ([#377](https://github.com/bitrix24/b24ui/issues/377)) ([c1cfa78](https://github.com/bitrix24/b24ui/commit/c1cfa78f3dbf0d8196a595b19bce6da433027022))
* **sync:** reconcile 0fabbe5 and repair the cursor ([#408](https://github.com/bitrix24/b24ui/issues/408)) ([a56a173](https://github.com/bitrix24/b24ui/commit/a56a17357c3ef21b257913e61d14f84c375c5f5c))
* **sync:** reconcile 3dbca02 with its merged PR ([#374](https://github.com/bitrix24/b24ui/issues/374)) ([e7f1774](https://github.com/bitrix24/b24ui/commit/e7f1774bab76f57a8e4afe25701c9330e3dcb601))
* **sync:** reconcile 7c74269 with its merged PR ([#398](https://github.com/bitrix24/b24ui/issues/398)) ([b58b080](https://github.com/bitrix24/b24ui/commit/b58b080832c7070b78806c187d75329a27fc7cc2))
* **sync:** reconcile the 14ac2438 entry with [#443](https://github.com/bitrix24/b24ui/issues/443) ([#444](https://github.com/bitrix24/b24ui/issues/444)) ([53613e9](https://github.com/bitrix24/b24ui/commit/53613e99dfbfa6bba3acb1c6f2223cc4564e9b34))
* **sync:** reconcile the 545f9e37 and be58f3f5 entries with [#445](https://github.com/bitrix24/b24ui/issues/445) ([#446](https://github.com/bitrix24/b24ui/issues/446)) ([fa9cca4](https://github.com/bitrix24/b24ui/commit/fa9cca47d1e177ec9e080d6af2e5add6ce009098))
* **sync:** reconcile the a4fe7d86 and 08e75317 entries with [#419](https://github.com/bitrix24/b24ui/issues/419) ([#422](https://github.com/bitrix24/b24ui/issues/422)) ([0fbc91c](https://github.com/bitrix24/b24ui/commit/0fbc91cf65a2bce6d333ff63b50333cbbf063156))
* **sync:** reconcile the cf5f15e3 and f6d188bd entries with [#432](https://github.com/bitrix24/b24ui/issues/432) ([#433](https://github.com/bitrix24/b24ui/issues/433)) ([28677ed](https://github.com/bitrix24/b24ui/commit/28677edfa95c155173efeee5028208185cc5eeaf))
* **sync:** reconcile the e2a253ec, d4f2ca02 and a7f26a32 entries with [#455](https://github.com/bitrix24/b24ui/issues/455) ([#456](https://github.com/bitrix24/b24ui/issues/456)) ([593911f](https://github.com/bitrix24/b24ui/commit/593911f6b114e1c1298ecaf2830b18b7a1fe1ed2))
* **sync:** record CLAUDE.md and the bench scaling as skipped ([#439](https://github.com/bitrix24/b24ui/issues/439)) ([167cd6f](https://github.com/bitrix24/b24ui/commit/167cd6f3f42ee6c97a888f0953463d9c6545c6a2))
* **sync:** record the two calendar-template commits as not applicable ([#404](https://github.com/bitrix24/b24ui/issues/404)) ([9ea693d](https://github.com/bitrix24/b24ui/commit/9ea693d4357b80a45fd65353b7914d3743745c90))
* **sync:** record the volta.net and triadtrainer showcase entries as no-ops ([#442](https://github.com/bitrix24/b24ui/issues/442)) ([b6252d8](https://github.com/bitrix24/b24ui/commit/b6252d891521e7d8fe536bc69543b638f301404d))
* **sync:** record three upstream commits that do not apply ([#361](https://github.com/bitrix24/b24ui/issues/361)) ([c31d250](https://github.com/bitrix24/b24ui/commit/c31d250d192732857ffaa2e77f1bed2b6e19bda5))
* **theme:** sort the prose code icon map into upstream's order ([#419](https://github.com/bitrix24/b24ui/issues/419)) ([ef8ba7b](https://github.com/bitrix24/b24ui/commit/ef8ba7b8e429525b5c4c36065f34914d0941d24e))


### CI

* **release:** restore the `revert` and `feature` changelog sections ([#435](https://github.com/bitrix24/b24ui/issues/435)) ([cbd7c00](https://github.com/bitrix24/b24ui/commit/cbd7c0072ee8e60cb45614549a03214d821f8174))

## [2.11.0](https://github.com/bitrix24/b24ui/compare/v2.10.0...v2.11.0) (2026-08-10)


### Features

* **Timeline,Stepper:** resolve model values through valueKey for numbers too ([#326](https://github.com/bitrix24/b24ui/issues/326)) ([8891da1](https://github.com/bitrix24/b24ui/commit/8891da161a21b891f187769b419a2673551f545e))


### Bug Fixes

* **CommandPalette:** stop the raw label and suffix reaching v-html ([#338](https://github.com/bitrix24/b24ui/issues/338)) ([595923b](https://github.com/bitrix24/b24ui/commit/595923b9a3b5efb64c61aa78a6e61a4cdbfc4a85)), closes [#82](https://github.com/bitrix24/b24ui/issues/82)
* **deps:** declare `vue` as a peer dependency (requires Vue &gt;= 3.5) ([#351](https://github.com/bitrix24/b24ui/issues/351)) ([432e01d](https://github.com/bitrix24/b24ui/commit/432e01d76d29bd8db9b4f5df5aa6fb06671e66db))
* four component bugs — grouped children, leaked refs, KeepAlive, slot-only description ([#341](https://github.com/bitrix24/b24ui/issues/341)) ([e3d169a](https://github.com/bitrix24/b24ui/commit/e3d169ade594aeb3d415a511cf52b19c32c1e72e))
* leaked listeners in Countdown, accumulated observers in ChatMessages, dev-time style refresh ([#335](https://github.com/bitrix24/b24ui/issues/335)) ([85dc54e](https://github.com/bitrix24/b24ui/commit/85dc54ed05f897100292f97655c38f54cbfb67d7)), closes [#79](https://github.com/bitrix24/b24ui/issues/79) [#80](https://github.com/bitrix24/b24ui/issues/80) [#81](https://github.com/bitrix24/b24ui/issues/81) [#83](https://github.com/bitrix24/b24ui/issues/83)


### Docs

* **content:** using @nuxt/content in a client-only app ([#334](https://github.com/bitrix24/b24ui/issues/334)) ([8b9bf3f](https://github.com/bitrix24/b24ui/commit/8b9bf3f6ebd51dcb1122c08285536c3b0c29b69c)), closes [#332](https://github.com/bitrix24/b24ui/issues/332)
* **skill:** dead routing refs, phantom components, manifest desync, broken examples ([#343](https://github.com/bitrix24/b24ui/issues/343)) ([0fb88ac](https://github.com/bitrix24/b24ui/commit/0fb88acf0e2bef241e9ba0c74c9126bf6d0e9fab))
* **skill:** generate skills/index.json instead of hand-maintaining it ([#346](https://github.com/bitrix24/b24ui/issues/346)) ([227cd4e](https://github.com/bitrix24/b24ui/commit/227cd4e96414e66bd7d008e9ed95fcc01a21dff9))
* **sync:** record the Timeline/Stepper resolution divergence as a porting invariant ([#330](https://github.com/bitrix24/b24ui/issues/330)) ([87a5933](https://github.com/bitrix24/b24ui/commit/87a593380436c4c4edbcc0353257a502bb49722a))


### Chore

* **deps:** allow `typescript` v7 as peer dependency (e7b126b) ([#348](https://github.com/bitrix24/b24ui/issues/348)) ([0748129](https://github.com/bitrix24/b24ui/commit/074812954b5fd1a85e71a3b71d0b66f6dee21383))
* **sync:** reconcile e7b126b with its merged PR ([#350](https://github.com/bitrix24/b24ui/issues/350)) ([480098a](https://github.com/bitrix24/b24ui/commit/480098afb7918a8610152b33decd1ccc1ef96c83))
* **sync:** reconcile the deferred takumi entry with [#324](https://github.com/bitrix24/b24ui/issues/324) ([#325](https://github.com/bitrix24/b24ui/issues/325)) ([aa9d6c2](https://github.com/bitrix24/b24ui/commit/aa9d6c225e5b1f4e45a44e894ecaf43ae02ffba2))


### CI

* automate releases with release-please and harden the publish gate ([#327](https://github.com/bitrix24/b24ui/issues/327)) ([8be1522](https://github.com/bitrix24/b24ui/commit/8be152259c01f25a6ebbdfd16d05ed8e3b5952f0)), closes [#313](https://github.com/bitrix24/b24ui/issues/313)
* bump the github-actions group with 4 updates ([#333](https://github.com/bitrix24/b24ui/issues/333)) ([34ecc68](https://github.com/bitrix24/b24ui/commit/34ecc685d5478de6a59723a62b7726080ddf2cb8))
* finish the [#315](https://github.com/bitrix24/b24ui/issues/315) hardening with a release watchdog and pinned actions ([#331](https://github.com/bitrix24/b24ui/issues/331)) ([a825945](https://github.com/bitrix24/b24ui/commit/a8259458c1bdd3911e6b95a68fb0d35a8123d162))

## [2.10.0](https://github.com/bitrix24/b24ui/compare/v2.9.0...v2.10.0) (2026-08-06)

### Features

* **Listbox:** new component
* **InputRating:** new component
* **Calendar:** add month and year selection
* **prose:** configurable heading anchors and copy button
* **Empty:** add `loading` and `loadingIcon` props
* **ChatPrompt:** add `body` slot
* **ChatTool:** add `actions` prop for tool approval
* **Prompt:** add claude action
* **Drawer:** add `close` and `closeIcon` props
* **Editor:** allow disabling starter kit for plain text
* **ContentToc:** scroll list independently and center active link
* **Table:** add `getScrollElement` virtualize option
* **ScrollArea:** add `getScrollElement` virtualize option

### Bug Fixes

* **module:** avoid unhead v2-only `hookOnce` in colors plugin — fixes app initialization crash in SPA mode (`ssr: false`) on Nuxt `>= 4.5.1`
* **module:** honour the `b24ui.version` option in `appConfig` — it was declared but ignored on the Nuxt path
* **Modal:** emit transition events from overlay when scrollable
* **theme:** unify motion easing and respect `prefers-reduced-motion`
* **ContentToc:** prevent list from collapsing
* **CommandPalette:** always escape search highlight to prevent XSS
* **theme:** use logical properties for RTL
* **components:** respect `prefers-reduced-motion` in animations
* **Editor:** prevent suggestion menu blinking on keystroke
* **types:** type prose components in app config
* **defineShortcuts:** defer standalone shortcuts that prefix a chain
* **defineShortcuts:** add missing `arrowdown` to shiftable keys
* **useToast:** dedupe duplicate ids and handle max of 0
* **useResizable:** recover from corrupted persisted storage
* **useResizable:** share resize logic between mouse and touch
* **useScrollspy:** unobserve previous headings on update
* **useFileUpload:** keep dropzone type filter reactive to `accept`
* **useComponentProps:** let app config `defaultVariants` override `withDefaults`
* **inertia:** make `useRoute().fullPath` reactive across navigations
* **FileUpload:** add `aria-disabled` attribute when disabled
* **SelectMenu/InputMenu:** only re-highlight first item with `create-item`
* **Link:** apply `rel` prop to internal links
* **ChatMessages:** re-evaluate streaming indicator on each render
* **Button:** allow inline event handlers with non-void return types
* **docs:** register `loadingIcon` cast so the Empty page prerenders

### Performance

* **components:** memoize tv slot invocations with simple args
* **Button/Select/SelectMenu/InputMenu:** narrow reactive dependencies
* **vue:** skip rewriting unchanged templates
* **module:** declare `sideEffects` for barrel tree-shaking
* **types:** decouple `useComponentProps` from the component-types barrel
* **types:** import cross-component types from source, not the barrel
* **components:** drop the redundant inner in component extend

### Docs

* use content native sqlite connector
* **input-rating:** remove stray `defaultValue` line in size
* **chat:** sanitize ai endpoint error logging
* **installation:** note vue-tsc build race with auto-import declarations
* **useCanonical:** type link array as unhead `Link[]`
* **typography:** improve headers and text page
* **select-menu/input-menu:** use grouped items in items type example
* **sidebar:** render examples with gpu transform
* **color-mode-button:** remove fallback slot example

### Tests

* add benchmarks
* **plugins:** bring `src/runtime/plugins/` under test — the directory matched no vitest `include`, so the SPA crash above could not have been caught
* **composables:** add specs for `defineLocale`, `useKbd` and `useFormField`
* **ChatPrompt:** avoid using fake timers before suspended

### Chore

* **deps:** update Nuxt framework to `^4.5.1` — moves `@unhead/vue` from `^2.1.15` to `^3.2.3` and Vite to v8
* **deps:** update Tiptap to `^3.29.0`, reka-ui to `v2.10.1`, `@nuxt/test-utils` to `^4.1.0`, and 40 package versions refreshed in total
* **docs:** drop the dead og-image stack — `@takumi-rs/core` and `nuxt-og-image` were unused and blocked upstream syncs; 54 packages leave the lockfile
* **github:** improve workflows
* **playground:** expose all public composables in repl
* sync with nuxt/ui upstream (no-op syncs)

## [2.9.0](https://github.com/bitrix24/b24ui/compare/v2.8.0...v2.9.0) (2026-06-27)

### Features

* **useTour:** new composable for guided tours
* **module:** add `theme.unstyled` option
* **theme:** allow replacing slot classes with a function
* **vite:** add `root` option to override `.b24ui-nuxt` directory location
* **components:** allow hiding icon with `false`
* **ChatMessage:** add `body` slot and improve actions alignment
* **ChatMessages:** expose `registerMessageRef`
* **ContentSearch:** add async search support via `search` / `searchStatus`
* **ContentSearch/DashboardSearch:** support `unmountOnHide` prop
* **ContentSearch/DashboardSearch:** forward input config to command palette
* **FileUpload:** expose `removeFile` in slots
* **Modal/Slideover:** add `leave` and `enter` events
* **PinInput:** add `separator` prop
* **ScrollArea:** add `shadow` prop
* **Select/SelectMenu:** use `multiple` in theme
* **Sidebar:** add `transition` prop

### Bug Fixes

* **Link:** fall back to original path when `localePath` fails
* **Link:** set default for `locale` prop
* **Separator:** forward fall-through attributes to root
* **components:** forward `$attrs` to root element when `to` prop is absent
* **components:** apply `theme.prefix` to hardcoded utility classes
* **module:** remove inline script in SPA mode for strict CSP
* **module:** merge custom variants into AppConfig type
* **module:** expose component theme keys in AppConfig type
* **module:** revert `tagPriority` to `-2` for inline style tag
* **module:** ship stripped `#build/b24ui.css` fallback for tooling
* **templates:** resolve vite root to an absolute path for `#build` aliases
* **ProseCodeCollapse:** cap root max-height instead of toggling pre height
* **ProseKbd:** type default slot as `VNode[]`
* **ProseKbd:** add default slot and make `value` optional
* **CommandPalette:** only scroll to highlighted item when focused
* **Select:** open menu on label click
* **SelectMenu:** bind `id` and aria attributes on trigger
* **InputMenu/SelectMenu:** re-highlight first item when items change
* **InputMenu/Select/SelectMenu:** respect `trailing: false` over default `trailingIcon`
* **InputNumber/InputDate/InputTime/Calendar:** restore `locale` prop
* **Tabs:** render active indicator during SSR
* **Modal/Slideover/Drawer:** suppress reka-ui `aria-hidden` focus warning
* **Form:** support setting the `name` attribute
* **Form:** add `method="post"` to prevent credential leaking via GET
* **ChatMessage:** add `wrap-break-word` to content slot
* **ContentSearch:** preserve intermediate ancestors in breadcrumb prefix
* **ContentToc:** apply `b24ui.trigger` prop to trigger elements
* **Textarea:** autoresize on mount with pre-filled value
* **FileUpload:** pass `disabled` attribute to button variant
* **docs:** resolve prerender payload 204 and build warnings
* **docs:** drop redundant homepage payload prerender ignore

### Docs

* **Chat:** refocus prompt when sidebar reopens
* **Chat:** validate AI assistant currentPage input
* **tabs:** add bottom tab bar example
* **search:** init index on nuxt ready
* **search:** improve relevance and tooltip behavior
* **form-field:** add a warning to help field
* **composables:** improve examples
* **navigation:** query `description` field for content toc
* **toast:** add `duration` prop docs and remove misleading AppConfig notes from examples
* SEO metadata and docs-tail bookkeeping (badges / community / typecheck)
* fix missing CSS variables on prerendered pages

### CI

* **deploy:** raise Node heap limit to fix docs prerender OOM
* move playground builds out of PR CI into the deploy job

### Chore

* **deps:** update Nuxt to `^4.4.6`, Tiptap `^3.24.0`, reka-ui `v2.9.8`, Vite, vue-tsc `^3.3.3`, vitest-environment-nuxt v2, pnpm v11, pnpm/action-setup v6 and 25 dependency refreshes in total
* **repl:** expose composables subpath in the playground
* sync with nuxt/ui upstream (no-op syncs)
* add `.cursor` to `.gitignore`

## [2.8.0](https://github.com/bitrix24/b24ui/compare/v2.7.1...v2.8.0) (2026-05-20)

### Features

* **Avatar/AvatarGroup:** add `color` prop
* **Breadcrumb:** add `color` prop
* **ChatMessage:** add `color` prop and `header` slot
* **Error:** add `icon` prop and `leading` slot
* **Error:** add `avatar` and `color` props alongside icon
* **CommandPalette:** search and highlight `description` field
* **ContentSearch/DashboardSearch:** enable Fuse.js token search by default
* **DashboardGroup:** add `storageOptions` prop
* **PageCard/PageCardGroup:** add `avatar` prop with Button.vue pattern

### Bug Fixes

* **ProsePrompt:** type `icon` prop as `IconComponent`
* **ProsePrompt:** preserve copy formatting and centralize icon registry
* **ProsePrompt:** preserve line breaks and lists when copying prompt
* **CommandPalette:** preserve relative order of `ignoreFilter` groups
* **CommandPalette:** only split tokens in highlight when `useTokenSearch` is enabled
* **CommandPalette:** update default fuse keys in docs and search components
* **defineShortcuts:** use `e.code` for alt shortcuts to handle macOS key remapping
* **useComponentProps:** treat array-typed theme values as `ClassValue` leaves
* **module:** don't require `@nuxtjs/mdc` when using `content` option

### Docs

* **Modal:** host the Sales dynamics widget in a Modal; add marketing/promo composition example
* **Card/Popover:** add Sales dynamics widget recipe and entity-info popover example
* **contributing:** note when `items.color` is required; document embedded-Avatar pattern and value slots
* remove stale "Soon" badges and coming-soon notes

### Chore

* **ci:** add CI workflow and gate npm publish on it
* **deps:** update all non-major dependencies (tailwindcss `^4.3.0`, reka-ui `2.9.7`, vue-tsc `^3.2.8`)
* **tests:** update snapshots

## [2.7.1](https://github.com/bitrix24/b24ui/compare/v2.7.0...v2.7.1) (2026-05-08)

### Features

* **PageCardGroup:** new component
* **Theme:** override component prop defaults
* **Separator:** add `position` prop

### Bug Fixes

* **Banner:** test localStorage
* **Form:** improve errors type
* **module:** pass computed ref directly to useHead innerHTML

### Docs

* **Search:** stabilize Fuse config reference to prevent re-indexing on every keystroke
* **Search:** restore Ask AI item in search results via ignoreFilter group
* **app:** move Search inside ClientOnly alongside Chat
* prerender navigation and move theme-color to composable
* improve agent readability surfaces
* gate `defineOgImage` / `useSchemaOrg` in `import.meta.server` and pass missing props
* improve og images compatibility with nuxt-og-image takumi

### Tests

* improve test snapshots and stabilize Checkbox/CheckboxGroup/Table/Theme suites

### Chore

* **deps:** update all non-major dependencies
* **skills:** add prose components definition

## [2.7.0](https://github.com/bitrix24/b24ui/compare/v2.6.1...v2.7.0) (2026-05-01)

### Features

* **ProsePrompt:** new component
* **tw:size:** improve size based on Tailwind CSS default widths (tsk:31740)

### Bug Fixes

* **ChatMessage:** make actions slot accessible on touch devices
* **ProseImg:** close zoom overlay on Escape key
* **Link:** prevent double-prefixing with `@nuxtjs/i18n` auto-localization
* **playgrounds/repl:** use b24-icons
* **playgrounds/repl:** use b24Link props
* **playgrounds/repl:** error NuxtLink (tsk:32534)
* **playgrounds/nuxt|demo:** control size (tsk:32362)
* **scripts/bx-translate-locales:** rebase to .claude

### Docs

* **ColorMode:** improve
* **form:** document `error-pattern` usage
* upgrade `nuxt-og-image` and add `nuxt-schema-org`

### Tests

* **Countdown:** improve
* **DescriptionList:** improve

## [2.6.1](https://github.com/bitrix24/b24ui/compare/v2.6.0...v2.6.1) (2026-04-27)

### Features

* **CommandPalette:** add `searchDelay` prop

### Bug Fixes

* **ContentSearch/DashboardSearch:** pick shared props from CommandPalette
* **ContentSearch:** speed up navigation mapping
* **ChatMessage/ChatMessages:** preserve generic message type in slot scope
* **Drawer:** handle RTL mode
* **ContextMenu|DropdownMenu|EditorSuggestionMenu|InputMenu|NavigationMenu|Select:** improve select state

### Chore

* **scripts/b24-self-task:** run AI with task description from bitrix24 (tsk:32364)
* **scripts/bx-translate-locales:** run AI for translate

## [2.6.0](https://github.com/bitrix24/b24ui/compare/v2.5.3...v2.6.0) (2026-04-23)

### ⚠ BREAKING CHANGES

* **module ** use `moduleDependencies` to manipulate options

### Features

* add standalone [Vue REPL playground](https://bitrix24.github.io/b24ui/play/#eNp9kT1PwzAQhv+K8VwSIWCpAhKgSoUBKmD0EjlHSHFsy3duI1X575wdWjpU3ez34/ycvJMP3hebCHIuK9Sh8yQQKHphatveKUmo5L2yylblZE8Xgt6bmoBvQlSr4BCWV0KbGpFL/eUtt5ZgjBNbF0xzUZV/GS5U5VFbzvgJ7exX1xZrdJY5dmmmktr1vjMQ3jx1zjLGXGQneTVP3r5kjUKE2V7X36B/TuhrHJKm5CoAQtiAkgeP6tACTfbi4xUGPh/M3jXRcPqM+Q7oTEyMU+wx2oaxj3KZ9rn3LlBn209cDAQW90sl0JQcc15J/oynM6v/414XN7mn7CjHX85Vljw=)
* **Sidebar:** new component
* **ChatShimmer:** new component
* **ChatReasoning:** new component
* **ChatTool:** new component
* **Tooltip:** support global content configuration via App tooltip prop
* **DropdownMenu:** add `filter` prop
* **InputMenu:** add `autocomplete` prop
* **Checkbox/Switch:** add support for `trueValue` / `falseValue`
* **FileUpload:** add `fileImage` prop
* **Table:** implement row pinning
* **unplugin:** add support for prose components
* **InputTime:** add `range` prop
* **ChatMessage:** add `files` slot
* **EditorSuggestionMenu:** expose suggestion matching options
* **Select:** support `item-aligned` position mode
* **components:** resolve `defaultVariants` in template logic
* **CommandPalette:** add `group-label` slot
* **Textarea:** expose `autoResize` method
* **Link:** auto-localize internal links when `@nuxtjs/i18n` is installed
* **Table:** support sticky header/footer in virtualized mode
* **Card:** add `title` and `description` props

### Bug Fixes

* **Error:** support `status` and `statusText` properties
* **ContentSurround:** handle RTL mode
* **Avatar:** use resolved size for image width/height
* **ProsePre:** move shiki line highlight styles to theme
* **Modal|Slideover:** improve theme
* **ChatShimmer:** handle RTL mode
* **DashboardSearchButton:** use valid HTML structure for trailing slot
* **module:** only auto-import public composables and allow Vite opt-out
* **FileUpload:** make multiple, accept and reset options reactive
* **Editor:** guard `lift` calls for unavailable list extensions
* **NavigationMenu:** improve RTL support for viewport and indicator
* **NavigationMenu:** propagate disabled state to item in vertical orientation
* **Modal/Slideover/Popover/Drawer:** prevent double `close:prevent` emit
* **ChatMessages:** keep indicator visible until first content arrives
* **ChatMessage:** hide files slot when no file parts exist
* **AI:** use `part.state` for streaming detection and deprecate `isReasoningStreaming`
* **module:** inline defaultVariants and prefix in dev template
* **ChatPrompt:** guard enter during composition
* **DashboardSidebar:** always pass `collapsed: false` in mobile menu slots
* **module:** transpile `reka-ui` to prevent injection errors
* **Modal/Slideover/Drawer:** suppress reka ui title and description warnings
* **Header/DashboardSidebar/Sidebar:** allow autofocus in menu for proper focus trapping
* **ChatMessages:** reset scroll icon when messages are cleared
* **ChatMessages:** prevent layout shift caused by indicator during streaming
* **Link:** ensure single-root rendering for `v-show` and `$el` resolution
* **module:** use relative `tagPriority` for inline style tags
* **InputTags:** add missing field group variant
* **ProsePre:** get code from DOM if `code` prop is missing
* **FieldGroup:** prevent context from leaking into portals
* **ChatPromptSubmit:** ignore `disabled` prop when status is not `ready`
* **ChatMessages:** use MutationObserver for auto-scroll during streaming
* **ProseCodeCollapse:** match background on overscroll
* **ProseImg:** respect markdown width attribute
* **InputDate/InputTime:** increase segments width
* **useDevice:** use breakpointsTailwind from '@vueuse/core'
* **ContentToc:** use links for scrollspy instead of hardcoded h2/h3
* **Accordion/Tabs:** use item value as stable key to avoid remounts
* **Modal/Slideover:** drop empty header wrapper when empty
* **FileUpload:** use form field `color` and `highlight` instead of raw props
* **Tooltip:** resolve incorrect style application for content slot via b24ui and class
* **LocaleSelect:** resolve incorrect flag display

### Docs

* improve build performance and client-side navigation
* **table:** add column span example
* **editor:** reorder drag handle as last child in examples
* **content:** update filenames to be consistent
* **input:** fix duplicated calling code in phone number example
* add Vue imports to code examples in Vue mode
* **ComponentCode/ComponentExample:** include framework in code key
* **ComponentCode/ComponentExample:** pre-render both framework code variants
* **header:** add animated toggle example
* **chat:** render user messages as plain text instead of markdown
* **select:** remove `by` prop mention
* **installation:** replace `classRegex` with `classFunctions` for Tailwind CSS IntelliSense
* **Chat:** add line height to user message text
* **Chat:** extract theme guide into tool and add framework context
* **mcp:** update to latest version
* **chat:** update tool names to match consolidated MCP tools
* **chat:** pass current page context and handle request abort
* **chat:** call tools directly instead of self-referential HTTP
* **chat:** migrate from `@nuxtjs/mdc` to `@comark/nuxt`
* **calendar:** improve date range picker example
* improve agent readability score
* **form:** update elements example
* **form:** add missing input tags in example

## [2.5.3](https://github.com/bitrix24/b24ui/compare/v2.5.2...v2.5.3) (2026-03-30)

### Features

* **skills:** add skills
* **Container:** improve theme
* **ProseCard:** support iconName
* **theming:** add bg and border like `text-default`, `bg-elevated`, `border-muted`

### Bug Fixes

* **module:** add `@source` on components

### Docs

* **install:** add templates

## [2.5.2](https://github.com/bitrix24/b24ui/compare/v2.5.1...v2.5.2) (2026-03-26)

### Features

* **useDevice:** new composables for detect the current platform (Bitrix24 mobile/desktop app or web) and screen size
* **playgrounds:** improve page shortcuts

### Bug Fixes

* **NavigationMenu:** improve theme
* **DashboardSidebar|Header:** improve menu

### Docs

* **dashboard:** improve

## [2.5.1](https://github.com/bitrix24/b24ui/compare/v2.4.2...v2.5.1) (2026-03-24)

### ⚠ BREAKING CHANGES

* **Slideover** remove usage `sidebarLayout` and improve theme

### Features

* **Toast** improve theme

### Bug Fixes

* **NavigationMenu** improve theme
* **DashboardSidebar** improve theme
* **DashboardPanel** improve theme

## [2.4.2](https://github.com/bitrix24/b24ui/compare/v2.4.1...v2.4.2) (2026-03-19)

### Features

* **platform** added utilities for determining the execution environment
* **DashboardToolbar** improve theme
* **NavigationMenu** improve theme and colors for `light`
* **DashboardNavbar** improve theme
* **DropdownMenu** improve theme
* **DashboardSidebar** improve theme
* **DashboardPanel** improve theme
* **Table** improve theme

### Bug Fixes

* **Input|Textarea:** padding for `noPadding+loading`
* **components:** improve `disabled` state
* **CommandPalette:** improve `back` button and divide color

### Chore

* **platform:** improve
* **air:** mark `--air-theme-bg-image-blurred` as `deprecate`. Now we use something like `backdrop-blur-md` or `backdrop-blur-md`

## [2.4.1](https://github.com/bitrix24/b24ui/compare/v2.4.0...v2.4.1) (2026-03-04)

### Features

* **designSystem:** add tw `scrollbar-both-edges`
* **colorMode:** add appConfig colorModeStorageKey

### Bug Fixes

* **Page:** make slot presence reactive for variant computation
* **useResizable:** use function declaration to prevent false auto-import
* **ContentToc:** add relative positioning to content slot
* **components:** improve arrow styling with `stroke-default` and `fill-bg`
* **components:** improve slots return types and tests

### Docs

* **deprecated:** mark components as deprecated
* **navigation-menu:** improve examples
* **input:** add phone number example

## [2.4.0](https://github.com/bitrix24/b24ui/compare/v2.3.0...v2.4.0) (2026-02-26)

### Features

* **plugins\platform:** detect `bitrixMobile`
* **Theme:** new component
* **Toaster:** prevent duplicate toasts and add pulse animation
* **Form:** add HTML5 validation to programmatic submit
* **NavigationMenu:** handle `chip` in items
* **NavigationMenu:** allow tooltip usage in `horizontal` orientation
* **ScrollArea:** add `skipMeasurement` virtualize option
* **dictionary:** add menu icon
* **dictionary:** add panel icon
* **Theme:** new component
* **Drawer:** new component
* **Header|Main|Footer|FooterColumns:** new component
* **Page|PageAside|PageBody|PageHeader|PageSection|PageFeature:** new component
* **DashboardNavbar|DashboardPanel|DashboardResizeHandle|DashboardSidebar|DashboardSidebarCollapse|DashboardSidebarToggle|DashboardToolbar:** new component
* **Header:** add `autoClose` prop

### Bug Fixes

* **Prose.A:** add prop `raw`
* **ColorModeImage:** add baseURL support for public paths
* **Table:** improve perfs with `shallowRef` when watch deep is disabled
* **EditorMentionMenu:** use `char` prop as mention prefix instead of always `@`
* **Checkbox/Switch:** prevent `data-state` conflict when used inside Tooltip
* **defineShortcuts:** add alt key guard
* **ChatMessages:** prevent flash at top before scrolling to bottom on mount
* **InputMenu/Select/SelectMenu:** exclude cosmetic items from model value type
* **colorMode:** improve
* **InputMenu/SelectMenu:** sort filtered items by match relevance
* **Toast:** allow `update` to keep toast open and reset duration
* **Toast:** improve animation smoothness
* **components:** nullable and optional type support
* **components:** add `fixed` prop to prevent responsive text size reduction
* **types:** improve `DotPathKeys` accuracy and `GetItemKeys` performance
* **NavigationMenu:** allow clicking trailing slot in horizontal orientation
* **NavigationMenu:** unique auto-generated item values for grouped items
* **defineShortcuts:** allow shifted special character shortcuts
* **types:** resolve `isArrayOfArray` type return
* **NavigationMenu:** prevent navigation when clicking trailing area in horizontal orientation
* **components:** prevent `transformUI` from mutating cached `useComponentUI` value

## [2.3.0](https://github.com/bitrix24/b24ui/compare/v2.2.1...v2.3.0) (2026-02-12)

### ⚠ BREAKING CHANGES

* **component-meta:** `B24UIMeta` remove from dist. Processing of this data is transferred to the future mcp documentation server.

### Features

* **Calendar:** add `weekNumbers` prop
* **CommandPalette/InputMenu/SelectMenu:** handle virtualizer `estimateSize` as function
* **CommandPalette:** add `input` prop
* **CommandPalette:** add `size` prop
* **components:** add `by` prop
* **components:** add `valueKey` prop
* **Editor:** add `placeholder.mode` prop
* **Editor:** add `size` prop in menus
* **Editor:** add `taskList` handler
* **Editor:** add support for code inside links
* **Editor:** handle boolean in `image` and `mention` props
* **EditorMentionMenu:** handle async search with `ignoreFilter` prop
* **EditorDragHandle:** proxy `nested` / `nestedOptions` props and emit `hover` event
* **InputMenu/Select/SelectMenu:** expose `viewportRef` for infinite scroll
* **InputMenu/SelectMenu:** add `clear` prop
* **Link:** support custom navigate function in vue
* **ProseTd/ProseTh:** handle `align` prop
* **Timeline/Stepper:** add wrapper slot and fix dynamic slot conditions
* **Timeline:** add `select` event

### Bug Fixes

* **Banner:** isolate banner visibility using per-instance CSS variables
* **Banner:** prevent XSS via id prop injection
* **CommandPalette/ContextMenu/DropdownMenu:** keyboard selection on link items
* **CommandPalette:** prevent XSS in search highlight
* **ContentSurround:** align next link to right on tablet without prev
* **defineShortcuts:** check shift modifier for special character shortcuts
* **Editor:** set `contentType` when updating value
* **Editor:** support all heading levels by default
* **EditorToolbar:** prevent `onClick` from being called twice on items
* **EditorToolbar:** prevent disabled dropdown when items have no kind
* **EditorToolbar:** proxy size prop to dropdown menu
* **Error:** render as `main` instead of `div`
* **FileUpload:** emit null when clearing file
* **FileUpload:** keep input visible when preview is disabled with multiple files
* **useOverlay:** refine close event argument extraction
* **CheckboxGroup:** update `update:modelValue` emit type
* **InputMenu/InputNumber/SelectMenu:** proxy `size` to buttons
* **InputMenu:** prevent focus on trailing button
* **Modal/Popover/Slideover:** prevent unexpected close on touch when interacting with other overlays
* **ChatMessages:** allow message props to override role defaults
* **useEditorMenu:** rank filtered results by relevance
* **NavigationMenu:** streamline linkLabelExternalIcon rendering by nesting component into linkLabel
* **Skeleton:** improve colors

## [2.2.1](https://github.com/bitrix24/b24ui/compare/v2.1.17...v2.2.1) (2025-12-18)

### Features

* **ScrollArea:** new component
* **unplugin:** add `scanPackages` option
* **unplugin:** add `router` option to disable router

### Bug Fixes

* **ChatMessage/ChatMessages:** improve colors

### Docs

* **editor:** improve loading icon on image upload

### Chore

* **deps:** update all non-major dependencies

## [2.1.17](https://github.com/bitrix24/b24ui/compare/v2.1.16...v2.1.17) (2025-12-17)

### Features

* **Slideover:** add `inset` prop
* **FormField:** add `orientation` prop

### Bug Fixes

* **ProseCallout:** ul/ol color
* **SidebarLayout:** support dark and light mode
* **Slideover:** fix scroll for long content

### Docs

* **template:** improve

## [2.1.16](https://github.com/bitrix24/b24ui/compare/v2.1.15...v2.1.16) (2025-12-16)

### Bug Fixes

* **ProseCallout/ProseCode/ProseCollapse/ProsePre:** improve dark and light theme

### Chore

* **deps:** update tailwindcss to ^4.1.18
* **deps:** update all non-major dependencies

## [2.1.15](https://github.com/bitrix24/b24ui/compare/v2.1.14...v2.1.15) (2025-12-15)

### Bug Fixes

* **EditorToolbar:** map dropdown items recursively to support `kind`

### Docs

* **app:** add component theme visualizer
* **editor:** add ai completion example

### Chore

* **deps:** update nuxt framework to ^4.2.2
* **useEditorCompletion:** use config.public.useAI for disable Completion

## [2.1.14](https://github.com/bitrix24/b24ui/compare/v2.1.13...v2.1.14) (2025-12-11)

### Features

* **locale/Indian:** add locale Indian (हिन्दी)
* **module:** generate `@source` for nuxt layers
* **extractShortcuts:** add `separator` option
* **twMergeConfig:** add `base-mode` in classGroups

### Bug Fixes

* **PageCard:** handle `reverse` prop under lg screens

### Docs

* **toast:** add callback example
* **use-overlay:** missing composable instance
* **extract-shortcuts:** add own page
* **composables:** add `defineLocale` and `extendLocale`

## [2.1.13](https://github.com/bitrix24/b24ui/compare/v2.1.12...v2.1.13) (2025-12-10)

### Bug Fixes

* **tw-style:** add in font size txt-xs, txt-sm, txt-md, txt-lg
* **dark:** now support dark theme: ContextMenu, DropdownMenu, EditorSuggestionMenu, Editor, EditorToolbar, InputMenu, Modal, NavigationMenu, Popover, Select, SelectMenu, Slideover, Tooltip
* **types:** add proseH5, proseH6
* **PageCard:** add $attrs to root
* **ContextMenuContent/DropdownMenuContent:** fix some warning
* **ProseA/ProseCallout/ProseCard:** improve focus styles
* **BlogPost/ChangelogVersion/PageFeature/User:** allow tab focus

### Docs

* **ai:** restore deepseek-reasoner
* **components:** remove redundant links inside callouts with to prop
* **Editor:** improve examples

## [2.1.12](https://github.com/bitrix24/b24ui/compare/v2.1.11...v2.1.12) (2025-12-09)

### Features

* **Editor:** new component
* **InputMenu/Select/SelectMenu:** add `modelModifiers` prop
* **ContextMenu/DropdownMenu:** expose `sub` prop on content slots
* **defineShortcuts:** add `layoutIndependent` option

### Bug Fixes

* **FormField:** hide error if error prop is false

### Docs

* fix GitHub link
* **file-upload:** correct `Schema` type casting
* **integrations:** add SSR page for Vue

### Chore

* **deps:** update all non-major dependencies
* **deps:** update tiptap to v3.13.0
* **Select:** add `aria-label` to axe test case
* **Popover:** add better comment about disabled Axe rule

## [2.1.11](https://github.com/bitrix24/b24ui/compare/v2.1.10...v2.1.11) (2025-12-04)

### Features

* **useSpeechRecognition:** add composable for speech recognition

### Bug Fixes

* **InputDate/InputTime:** add missing field group variant

### Docs

* **ChatAI:** improve
* **LocaleSelect:** improve GitHub link

## [2.1.10](https://github.com/bitrix24/b24ui/compare/v2.1.9...v2.1.10) (2025-12-02)

### Bug Fixes

* **ChatMessage:** colors

### Docs

* **contribution:** remove test vue command
* **Slideover:** fix overlay blur default value
* **ChatAI:** improve

### Chore

* **deps:** update dependency reka-ui to v2.6.1
* **InputDate:** usage `SegmentPart` from `reka-ui`
* **deps:** update all non-major dependencies
* **deps**: remove debug resolution
* **deps:** update vueuse monorepo to v14

## [2.1.9](https://github.com/bitrix24/b24ui/compare/v2.1.8...v2.1.9) (2025-12-01)

### Bug Fixes

* **ContentSearch/DasboardSearch:** set full height on mobile to prevent jump
* **Table:** only forward necessary props
* **ColorModeButton:** improve icon class merging

### Docs

* **input-date/input-time/calendar:** add note about date format
* **mcp:** use `@nuxtjs/mcp-toolkit`

### Chore

* **vitest:** move vue config into vitest project
* **components:** reduce type verbosity by omitting link props from action buttons

## [2.1.8](https://github.com/bitrix24/b24ui/compare/v2.1.7...v2.1.8) (2025-11-25)

### Bug Fixes

* **Table:** properly position pinned columns based on `size`
* **Button:** some improve the label style

### Docs

* **llms:** improve generate
* **transformMDC:** improve generate

### Chore

* **deps:** update all non-major dependencies
* **deps:** update actions/checkout action to v6

## [2.1.7](https://github.com/bitrix24/b24ui/compare/v2.1.6...v2.1.7) (2025-11-24)

### Bug Fixes

* **module:** put back `#build/ui.css` alias
* **ChatPromptSubmit:** proxy event to `stop` and `reload` emits
* **Range:** add `aria-label` to thumb
* **ProseCard:** change hover text color

### Docs

* **installation/vue:** typo fix
* **typography/CardGroup:** typo fix
* **ComponentCode:** add missing cast imports
* **LLMs:** fix typo
* **transformMDC:** fix external links for self docs, improve generateComponentCode

## [2.1.6](https://github.com/bitrix24/b24ui/compare/v2.1.5...v2.1.6) (2025-11-20)

### Bug Fixes

* **Link:** ensure consistency across Nuxt, Vue and Inertia
* **Link:** define NuxtLinkProps instead of importing from `#app`

### Docs

* update props schema to prevent hydration issues
* **ComponentCode:** Improve import generation
* **llms:** Improve llms format
* **llms:** Improve llms format callout

## [2.1.5](https://github.com/bitrix24/b24ui/compare/v2.1.4...v2.1.5) (2025-11-19)

### Bug Fixes

* **NavigationMenu:** proxy `modelValue` / `defaultValue` in vertical orientation
* **NavigationMenu:** hide label and trailing with css when collapsed
* **ContentSearchButton/DashboardSearchButton:** hide label and trailing with css when collapsed
* **CheckboxGroup/RadioGroup/Switch:** consistent disabled styles

### Docs

* **navigation-menu:** incorrect index in model value example

### Chore

* **deps:** remove @vueuse/nuxt

## [2.1.4](https://github.com/bitrix24/b24ui/compare/v2.1.3...v2.1.4) (2025-11-18)

### Features

* **Table:** handle virtualizer `estimateSize` as function

### Bug Fixes

* **module:** scan layers when using component detection
* **ColorModeButton:** use css to display color mode icon
* **components:** calc virtualizer estimateSize based on item description
* **InputMenu:** prevent change event when selecting create item

### Docs

* improve llms

## [2.1.3](https://github.com/bitrix24/b24ui/compare/v2.1.2...v2.1.3) (2025-11-17)

### Features

* **components:** add `data-slot` attributes

### Bug Fixes

* **types:** export missing utils types
* **CommandPalette/ContentSearch:** improve performances and filtering logic
* **inertia:** set serverRendered dynamically to prevent SSR crash

### Docs

* **app:** improve navigation filtering logic
* **components:** add search to filter navigation

### Chore

* **deps:** update

## [2.1.2](https://github.com/bitrix24/b24ui/compare/v2.1.1...v2.1.2) (2025-11-13)

### Features

* **FileUpload:** add `preview` prop
* **icons:** use @bitrix24/b24icons-nuxt

### Bug Fixes

* **Link:** partial extend for `vue-router` and `inertia`
* **ProseCallout:** add MdnWebDocIcon|InfoCircleIcon

### Docs

* **config:** add extraAllowedHosts
* **input-date:** add DatePicker and DateRangePicker examples

## [2.1.1](https://github.com/bitrix24/b24ui/compare/v2.1.0...v2.1.1) (2025-11-11)

### Bug Fixes

* **components:** remove `locale` / `dir` props proxy
* **Advice:** restore icons and avatar
* **ChatMessage:** icons color improve

### Docs

* **mcp:** update deprecated server.tool()
* **chatAi:** add DeepSeek in dev mode
* **playground\nuxt:** add DeepSeek in dev mode

## [2.1.0](https://github.com/bitrix24/b24ui/compare/v2.0.9...v2.1.0) (2025-11-10)

### ⚠ BREAKING CHANGES

* **module:** properly export composables from module
* **components:** consistent exposed refs

### Features

* **components:** extend native HTML attributes
* **InputDate:** new component
* **InputTime:** new component

### Bug Fixes

* **FileUpload:** ensure native validation works with required
* **Input/InputNumber/Textarea:** make `modelModifiers` generic
* **components:** clean html attributes extend
* **vue:** check `import.meta.env.SSR` to support `vite-ssg`
* **Table:** apply styles to `th` based on column meta

### Docs

* **form:** type validate method schema
* **locale-select:** use `model-value` instead of `v-model` in examples

### Chore

* **deps:** update all non-major dependencies
* **deps:** update nuxt framework to ^4.2.1

## [2.0.9](https://github.com/bitrix24/b24ui/compare/v2.0.8...v2.0.9) (2025-11-04)

### Features

* **Modal:** add `scrollable` prop
* **module:** add `theme.prefix` option

### Bug Fixes

* **Form:** refine `nested` prop type handling and simplify logic

### Chore

* **deps:** update vue-tsc to ^3.1.3

## [2.0.8](https://github.com/bitrix24/b24ui/compare/v2.0.7...v2.0.8) (2025-11-01)

### Chore

* **deps:** remove `unimport` resolution

### Bug Fixes

* **RadioGroup:** update `update:modelValue` emit type
* **vite:** write theme templates

### Docs

* **llms:** expand `components-list` in raw markdown

## [2.0.7](https://github.com/bitrix24/b24ui/compare/v2.0.6...v2.0.7) (2025-10-30)

### Chore

* **ChatPrompt:** improve
* **ChatPromptSubmit:** improve
* **ChatPalette:** improve
* **deps:** update nuxt framework to ^4.2.0
* **deps:** patch `@nuxt/vite-builder`
* **Form:** skip tests because of race condition

### Docs

* **nuxt.config:** reduce component meta bundle size

### Bug Fixes

* **module:** detect lazy components when using `experimental.componentDetection`
* **NavigationMenu/Tabs:** ensure proper badge display
* **Button:** width for one icon

## [2.0.6](https://github.com/bitrix24/b24ui/compare/v2.0.5...v2.0.6) (2025-10-28)

### Features

* **dictionary/icons:** add arrowDown,arrowUp,stop,reload
* **chat:** new components: ChatMessages, ChatPalette, ChatPrompt, ChatPromptSubmit

### Chore

* **deps:** update all non-major dependencies
* **deps:** update vue-tsc to ^3.1.2
* **deps:** update devdependency vite to ^7.1.12

### Bug Fixes

* **utils\dashboard|SidebarLayout:** downgrade
* **ChatMessage:** some improve

## [2.0.5](https://github.com/bitrix24/b24ui/compare/v2.0.4...v2.0.5) (2025-10-27)

### Features

* **ChatMessage:** new component

### Bug Fixes

* **utils\dashboard:** added a little entropy

## [2.0.4](https://github.com/bitrix24/b24ui/compare/v2.0.3...v2.0.4) (2025-10-27)

### Bug Fixes
* **useFieldGroup:** change Symbol
* **DashboardGroup:** improve props

## [2.0.3](https://github.com/bitrix24/b24ui/compare/v2.0.2...v2.0.3) (2025-10-24)

### Features
* **InputNumber:** handle `increment` / `decrement` as booleans
* **SidebarLayout/DashboardGroup:** improve sidebarLoading hook

### Bug Fixes
* **Error:** render as `div` instead of `main`

## [2.0.2](https://github.com/bitrix24/b24ui/compare/v2.0.1...v2.0.2) (2025-10-23)

### Features
* **SidebarLayout/DashboardGroup:** add sidebarLoading hook

### Chore
* **deps:** update dependency reka-ui to v2.6.0

## [2.0.1](https://github.com/bitrix24/b24ui/compare/v2.0.0...v2.0.1) (2025-10-22)

### Features

* **ProseImg:** improve `zoom` transition
* **CommandPalette:** preserve group order in search results
* **CommandPalette:** add `children-icon` prop to use `trailing-icon` in input

### Bug Fixes
* **Breadcrumb:** handle `active` in items
* **ContextMenu/DropdownMenu:** allow item content class override
* **CommandPalette/ContextMenu/DropdownMenu:** ensure items truncate work & itemTrailingIcon color
* **ContentSearch:** de-duplicate description and suffix

## [2.0.0](https://github.com/bitrix24/b24ui/compare/v1.0.4...v2.0.0) (2025-10-21)

### ⚠ BREAKING CHANGES
* **components:** rename nullify modifier to nullable and add optional
* **Form:** don't mutate the form's state if transformations are enabled
* **Table:** consistent args order in select event
* **Slideover|SidebarLayout:** remove composable useSidebarLayout
* **FieldGroup:** rename from ButtonGroup

### Features

* **components:** implement virtualization and expose `b24ui` in slot props
* **components:** add `description` support in items and icons position
* **module:** add `experimental.componentDetection` option
* **overlays:** add `close` method to Popover slots
* **useToast:** handle `max` global configuration
* **menus:** add global event handlers and checkbox examples
* **prose:** new components (Callout, Collapsible, CodeCollapse, CodeIcon, Tabs, Accordion, Badge, Kbd, Steps, Card, CodeGroup, CodePreview, Script)
* **layout:** new components (Error, PageLinks, ContentSurround, ContentToc, Empty, PageCard, PageGrid, PageColumns, PageList)
* **inputs:** new components (CheckboxGroup, ColorPicker, FileUpload, InputTags, PinInput)
* **navigation:** new components (ContextMenu, Pagination, Timeline, User, Breadcrumb, ContentSearch, DashboardGroup, Stepper)
* **data-display:** new components (Table, Banner, Card)
* **color-mode:** improve configuration across all components
* **locale:** improve configuration

### Bug Fixes

* **prose:** fix colors, sizes and add hash support for headings
* **prose:** improve code hover and table sizing
* **layouts:** improve SidebarLayout theme and Slideover close button
* **NavigationMenu:** improve theme
* **Form:** remove Joi and Yup in favor of @standard-schema/spec
* **Form:** fix nested validation and reactivity issues
* **inputs:** fix hover states and remove unwanted styles
* **Table:** fix hydration errors and footer spacing
* **FileUpload:** fix focus management and image preview
* **Calendar:** fix width and color issues
* **unplugin:** handle components resolution with subpath

### Docs

* **app:** implement AI search
* **components:** add props, slots display components
* **examples:** add input mask demonstration

### Chore

* **deps:** import `@nuxt/ui-pro` components
* **tests:** add accessibility tests
* **style:** fix CSS variable naming

## [1.0.4](https://github.com/bitrix24/b24ui/compare/v1.0.3...v1.0.4) (2025-09-02)

### Features

* **useFormField:** export form errors injection key

### Bug Fixes

* **components:** broken types for `update:model-value` event
* **Form:** update `Form` interface to accept RegExp
* **InputMenu/Select/SelectMenu:** show placeholder when model value is falsy
* **InputMenu:** prevent `focus-outside` event on content

## [1.0.3](https://github.com/bitrix24/b24ui/compare/v1.0.2...v1.0.3) (2025-08-26)

### Bug Fixes
* **SidebarLayout**: for mode `useLightContent` set new padding, restore `containerWrapper` context `light`

## [1.0.2](https://github.com/bitrix24/b24ui/compare/v1.0.1...v1.0.2) (2025-08-25)

### Bug Fixes
* **SidebarLayout**: color for `loadingIcon` for `edge-dark` context when using `useLightContent`

### Features
* **Slideover**: add b24ui `sidebarLayoutLoadingWrapper` and `sidebarLayoutLoadingIcon`

## [1.0.1](https://github.com/bitrix24/b24ui/compare/v0.7.2...v1.0.1) (2025-08-20)

### AirWeb
* **TableWrapper** fix `color`
* **ProseHr\ProseUl\ProseOl\ProseA\ProseBlockquote** fix color
* **ProseP** fix `color`, add prop `small`, add prop accent `{default, accent, accent-more, less, less-more}`
* **ProseH*** fix `color`, add prop `accent` `{default, accent, accent-more, less, less-more}`
* **ProseH1\ProseH2\ProseH3\ProseH4\ProseH5\ProseH6** fix color, add prop accent `{default, accent, accent-more, less, less-more}`
* **ProseCode** fix `color`, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`
* **ProseCode** fix `color`, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`
* **NavbarDivider\SidebarHeading** fix `color`
* **Popover** fix `color`, `arrow`
* **DropdownMenu** fix color, `arrow`, remove `size`, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`
* **NavigationMenu** fix `hint`, `delayDuration`, remove `contentOrientation`, `highlight`, `highlightColor`, `arrow`, `color`, `variant.link`
* **StackedLayout** remove, use SidebarLayout
* **SidebarLayout** add slots `content-top`, `content-actions`, `loading`, add prop `inner`, `offContentScrollbar` 
* **useSidebarLayout** add composable 
* **Button** prop `normal-case` now `true`, new size `{xl, lg, md, sm, xs, xss}`, deprecate prop `depth`, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-secondary, air-secondary-alert, air-secondary-accent, air-secondary-accent-1, air-secondary-accent-2, air-secondary-no-accent, air-tertiary, air-tertiary-accent, air-tertiary-no-accent, air-selection, air-boost}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai, link}`
* **Separator** add type `double`, remove prop `color`, add prop `accent` `{default, accent, less}`, prop `size` `{thin, thick}`
* **Skeleton** add prop `accent` `{default, accent, less}`
* **Slideover** remove prop `scrollbarThin`, prop `side` now `bottom`, calc size from `max-w-*`, use `SidebarLayout` for render content
* **Modal** fix `color`, add slot `contentWrapper`
* **Kbd** fix `arrow`, fix `color`, remove `depth`, add prop `accent` `{default, accent, less}`
* **Tooltip** fix `arrow`, fix `color`, remove `kbdsDepth`, add prop `kbdsAccent` from `Kbd`
* **Toast** fix `color`, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning, air-secondary}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`
* **Alert** fix `color`, add prop `inverted`, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning, air-secondary, air-secondary-alert, air-secondary-accent, air-secondary-accent-1, air-secondary-accent-2, air-tertiary}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`
* **Container** fix `size`
* **Accordion** fix `color`
* **Advice** fix `color`, remove empty `Avatar`
* **Chip** fix `color`, add prop `hideZero`, add prop `trailingIcon`, add prop `inverted`, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning, air-secondary, air-secondary-accent, air-secondary-accent-1, air-tertiary}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`, deprecate `size` `{3xs, 2xs, xs, xl, 2xl, 3xl}`
* **Badge** fix `color`, add prop `inverted`, remove `depth`, remove `useFill` now use `inverted`, new `size` `{xss, xs, sm, md, lg, xl}`, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning, air-secondary, air-secondary-alert, air-secondary-accent, air-secondary-accent-1, air-secondary-accent-2, air-tertiary, air-selection}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`
* **Switch** fix `color`, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`
* **Checkbox** fix `color`, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`
* **RadioGroup** fix `color`, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`
* **Progress** fix `color`, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning, air-secondary}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`
* **Range** fix `color`, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`
* **Calendar** fix `color`, off `yearControls`, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`
* **DescriptionList** fix `color`
* **Input\InputNumber\Textarea** fix `color`, fix `size`, use `Badge` as tag, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`
* **Select\SelectMenu\InputMenu** fix `color`, fix `size`, fix dropdown height, use `Badge` as tag, new `color` `{air-primary, air-primary-success, air-primary-alert, air-primary-copilot, air-primary-warning}`, deprecate `color` `{default, danger, success, warning, primary, secondary, collab, ai}`
* **From\FormField** fix `color`, fix `size`
* **Tabs** fix `color`, fix `size`, remove prop `color`, remove variant `pill`

### Features

* **Form:** support error RegExp in exposed methods
* **useOverlay:** return promise on `open` method

### Bug Fixes

* **Input:** incorrect rendering of type `date` / `time` on iOS
* **InputMenu/Select/SelectMenu:** add display value fallback when no items found
* **Select/InputMenu:** handle focus via label inside a FormField
* **Tabs:** add missing Badge import
* **Toast:** add type for progress `ui` prop
* **Tooltip:** render only if `text` or `kbds` are present
* **Link** ensure target `_blank` is flagged as external for Inertia and Vue
* **Form** default slot types

## [0.7.2](https://github.com/bitrix24/b24ui/compare/v0.7.1...v0.7.2) (2025-07-14)

### Bug Fixes

* **Prose/Em:** improve types

## [0.7.1](https://github.com/bitrix24/b24ui/compare/v0.7.0...v0.7.1) (2025-07-13)

### Bug Fixes

* **Slideover/Modal:** dialogContent class

### Features

* **AirWeb:** start work with new theme

## [0.7.0](https://github.com/bitrix24/b24ui/compare/v0.6.9...v0.7.0) (2025-07-01)

### ⚠ BREAKING CHANGES

* **components:** `class` should have priority over `ui` prop
* **NavigationMenu:** revert new `collapsible` field
* **InputMenu/Select/SelectMenu:** manual viewport to display scrollbars
* **useOverlay:** correct spelling of `unmount` function

### Features

* **components:** add `b24ui` field in items
* **useOverlay:** add `closeAll` method
* **useOverlay:** add `isOpen` method to check overlay state
* **NavigationMenu:** handle `tooltip` in items
* **NavigationMenu:** add `collapsible` field in items
* **NavigationMenu:** handle `vertical` orientation with Accordion instead of Collapsible
* **NavigationMenu:** add `tooltip` and `popover` props
* **NavigationMenu:** add `trigger` type in items
* **Modal/Slideover:** add `after:enter` event
* **Modal/Slideover:** add `close` method in slots
* **Modal/Slideover:** add `actions` slot
* **Popover:** add `anchor` slot
* **Toast:** add `progress` prop to hide progress bar
* **Select/SelectMenu:** handle dynamic `autofocus`
* **Select/SelectMenu/Tabs:** expose trigger refs
* **Badge:** add `square` prop
* **Avatar:** add `chip` prop
* **Form:** expose loading state to default slot
* **InputNumber:** add `increment-disabled` / `decrement-disabled` props
* **extendLocale:** new composable
* **Accordion:** new component
* **Tooltip:** add `reference` prop
* **Input/Textarea:** add `default-value` prop

### Bug Fixes

* **defineShortcuts:** bring back `meta` to `ctrl` convert on non macros platforms
* **RadioGroup:** improve items `value` field type
* **useOverlay:** improve types and docs
* **templates:** put back args to watch in dev
* **templates:** dont write unused variants in theme files
* **Calendar:** add `place-items-center` to grid row
* **theme:** improve app config types for `b24ui` object
* **inertia|vue:** link always render as anchor tag
* **Tabs:** prevent trigger truncate without parent width
* **Tabs:** set `focus:outline-none` with `link` variant
* **Badge/Button:** handle zero value in label correctly
* **Select:** support more primitive types in `value` field
* **Toaster:** allow `base` slot override
* **vue:** make `useAppConfig` reactive
* **inertia:** make `useAppConfig` reactive
* **NavigationMenu:** arrow position conflict
* **Link:** consistent behavior between nuxt, vue and inertia
* **Input/Textarea:** handle generic types
* **Range:** handle generic types
* **FormField:** use `div` for `error` and `help` slots
* **module:** configure fix
* **FormField:** block form field injection after use
* **Checkbox/RadioGroup:** render correct element without `variant`
* **InputNumber:** handle inside button group
* **ButtonGroup:** add `z-index` on focused element
* **NavigationMenu:** incorrect hover when disabled and active
* **Tooltip:** increase padding for consistency
* **CheckboxGroup/RadioGroup:** variant `table` borders in RTL mode
* **Input/Textarea:** define model modifiers types
* **DropdownMenu:** wrap groups in a viewport
* **NavigationMenu:** set content `max-height` in `horizontal` orientation
* **Select/SelectMenu:** display falsy values
* **Select/SelectMenu:** prevent empty string display when multiple
* **Form:** conditionally type form data via `transform` prop
* **Toast:** calc height on next tick
* **useOverlay:** use original props when not provided to `open`
* **Modal/Slideover:** don't emit `close:prevent` on `closeAutoFocus`
* **defineShortcuts:** allow `meta_-` shortcut
* **useOverlay:** set props to original props when `defaultOpen` is set
* **NavigationMenu:** nested accordion context at every level
* **Toaster:** smoother visibility transition for stacked toasts
* **components:** remove default `md` size on buttons
* **Modal:** prevent scrollbars overflow
* **Form:** expose reactive fields
* **SelectMenu:** dynamic input size
* **use-overlay:** add caveats section regarding provide/inject limit
* **vue:** handle override when importing from `@nuxt/ui`
* **playground:** set ButtonGroup ps|pe for Button = color.link
* **NavigationMenu:** dark color for hover

### Docs 
* **input:** add mask example
* **installation:** add tip to improve types in vue
* **examples:** use `useClipboard` instead of `navigator.clipboard`

## [0.6.9](https://github.com/bitrix24/b24ui/compare/v0.6.8...v0.6.9) (2025-06-05)

### Docs

- **hero:** improve demo

## [0.6.8](https://github.com/bitrix24/b24ui/compare/v0.6.7...v0.6.8) (2025-06-04)

### Chore

* **deps:** update all non-major dependencies
* **tests:** improve
* **Calendar:** improve types

### Docs

* **form:** add example for external validate

## [0.6.7](https://github.com/bitrix24/b24ui/compare/v0.6.6...v0.6.7) (2025-04-24)

### Features

* **components:** add new `content-top` and `content-bottom` slots
* **Modal/Popover/Slideover:** add `close:prevent` event

### Bug Fixes

* **InputMenu/SelectMenu:** remove `valueKey` string case

### Docs

* **installation:** update instructions for inertia

### Chore

* **Skeleton:** remove `aria-busy:cursor-progress` class

## [0.6.6](https://github.com/bitrix24/b24ui/compare/v0.6.5...v0.6.6) (2025-04-23)

### Bug Fixes

* **usePortal:** adjust portal target resolution logic
* **Skeleton:** improve accessibility

### Docs

* **calendar:** add external controls example

## [0.6.5](https://github.com/bitrix24/b24ui/compare/v0.6.4...v0.6.5) (2025-04-22)

### Bug Fixes

* **App:** fix server side for `portal` prop

## [0.6.4](https://github.com/bitrix24/b24ui/compare/v0.6.3...v0.6.4) (2025-04-22)

### Features

* **Form:** add `attach` prop to opt-out of nested form attachement
* **App:** add global `portal` prop

### Bug Fixes

* **Form:** input and output type inference
* **Alert/Toast:** display actions when using slots

### Chore

* **deps:** update all non-major dependencies

## [0.6.3](https://github.com/bitrix24/b24ui/compare/v0.6.2...v0.6.3) (2025-04-18)

### Bug Fixes

* **Link:** proxy `download` property
* **components:** respect `transform-origin` in popper content
* **InputMenu/Select/SelectMenu:** add `min-w-fit` to `content` slot
* **vite:** vitest skipping nuxt imports transformations

### Docs

* **color-mode:** fix computed setter logic in `ColorModeButton.vue` example

## [0.6.2](https://github.com/bitrix24/b24ui/compare/v0.6.1...v0.6.2) (2025-04-16)

### Features

* **unplugin:** routing support for inertia

### Bug Fixes

* **Form:** loses focus on submit
* **types:** improve dynamic slots

### Chore

* **deps:** update all non-major dependencies
* **deps:** update tailwindcss to ^4.1.4

### Docs

* **form:** fix typo in expose section
* **installation:** improve `.vscode/settings.json` json

## [0.6.1](https://github.com/bitrix24/b24ui/compare/v0.6.0...v0.6.1) (2025-04-14)

### Features

* **Form:** export loading state
* **Tabs:** add `list-leading` and `list-trailing` slots
* **components:** refactor types after `@nuxt/module-builder` upgrade
* **types:** handle `ClassValue` in `b24ui` prop

### Chore

* run test suite on **windows**
* **deps:** update all non-major dependencies

## [0.6.0](https://github.com/bitrix24/b24ui/compare/v0.5.11...v0.6.0) (2025-04-10)

### ⚠ BREAKING CHANGES

* **deps:** update `@nuxt/module-builder`
* **OverlayProvider:** return an overlay instance from `.open()`

### Features

* **InputMenu/SelectMenu:** handle `resetSearchTermOnSelect`
* **Select:** handle `onSelect` field in items

### Bug Fixes
* **InputMenu/SelectMenu:** prevent `disabled` items to be selected

### Chore

* **deps:** update all non-major dependencies
* **package:** export utils, types

### Docs

* **form:** improve types

## [0.5.11](https://github.com/bitrix24/b24ui/compare/v0.5.10...v0.5.11) (2025-04-07)

### Bug Fixes

* **deps:** back `@nuxt/module-builder` v0.8.4

## [0.5.10](https://github.com/bitrix24/b24ui/compare/v0.5.9...v0.5.10) (2025-04-07)

### Bug Fixes

* **Popover:** arrow stroke at dark
* **InputMenu/SelectMenu:** support arbitrary `value`
* **NavigationMenu:** improve content slot

### Chore

* **NavigationMenu:** remove slots types in `createReusableTemplate`
* **module:** update metas
* **deps:** update `@nuxt/module-builder`
* **deps:** update all non-major dependencies

### Docs

* **radio-group:** items only accept strings or numbers

## [0.5.9](https://github.com/bitrix24/b24ui/compare/v0.5.8...v0.5.9) (2025-04-02)

### Features

* **Textarea:** add `autoresize-delay` prop
* **Textarea:** add `resize-none` class with `autoresize` prop
* **Textarea:** add `icon`, `loading`, etc. props to match Input

### Chore

* **Input/InputNumber/Textarea:** clean functions order
* **deps:** update nuxt framework to ^3.16.2

## [0.5.8](https://github.com/bitrix24/b24ui/compare/v0.5.7...v0.5.8) (2025-04-01)

### Features

* **InputNumber:** add support for `stepSnapping` & `disableWheelChange` props
* **RadioGroup:** add `card` and `table` variants

### Bug Fixes

* **InputMenu/SelectMenu:** correctly call `onSelect` events
* **InputMenu:** emit `change` on multiple item removal
* **DropdownMenu:** handle RTL mode

## [0.5.7](https://github.com/bitrix24/b24ui/compare/v0.5.6...v0.5.7) (2025-03-31)

### Bug Fixes

* **Avatar:** proxy `$attrs` to default slot
* **vue:** mock `nuxtApp.hooks` & `useRuntimeHook`
* **useOverlay:** refine `open` method type to infer close emit return type
* **DropdownMenuContent:** remove unwanted `any`

### Chore

* **layout:** add StackedLayout & SidebarLayout

### Docs

* **SidebarLayout/B24StackedLayout:** add demo link

## [0.5.6](https://github.com/bitrix24/b24ui/compare/v0.5.5...v0.5.6) (2025-03-28)

### Features

* **StackedLayout:** improve

### Bug Fixes

* InputMenu: reset `searchTerm` on `update:open`
* input:tag: improve

### Chore

* **SidebarLayout:** improve
* **playground:** improve
* **playground:** use StackedLayout

## 0.5.5 (2025-03-27)

### Bug Fixes

* **FormField:** add `help` to `aria-describedby` attribute
* **Form:** clear dirty state after submit

### Chore

* **deps:** update all non-major dependencies
* **NavigationMenu:** improve

### Docs

* **Collapsible:** improve

## 0.5.4 (2025-03-26)

### Features

* **Calendar:** allow year and month buttons styling

### Bug Fixes

* **Switch:** prevent transition on focus
* **Tabs:** remove `focus:outline-hidden` class
* **Button:** use `focus:outline-none` instead of `focus:outline-hidden`
* **NavigationMenu:** add `z-index` on viewport
* **Link:** properly pick all `aria-*` & `data-*` attrs
* **Link:** proxy `onClick`
* **Link:** prevent `active="true"` binding on html
* **Link:** handle `aria-current` like `NuxtLink` / `RouterLink`
* **components:** improve generic types
* **Container:** add `w-full` class

### Chore

* **defineLocale:** put back `@__NO_SIDE_EFFECTS__`
* **docs/playground:** add `vite.optimizeDeps
* **github:** improve module workflow
* **deps:** declare form validation libraries as `peerDependencies`
* **choredeps:** remove `typescript` resolution
* **deps:** add `zod`

### Docs

* **i18n:** remove `next` tag from `@nuxtjs/i18n` installation

## 0.5.3 (2025-03-24)

### Chore

* **deps:** move `@standard-schema/spec` to `dependencies`

### Docs

* **NavigationMenu:** improve

### Bug Fixes

* **defineLocale/defineShortcuts:** remove `@__NO_SIDE_EFFECTS__`

## 0.5.2 (2025-03-22)

### Chore

* **NavigationMenu:** improve

## 0.5.1 (2025-03-21)

### Features

* **components:** handle events in `content` prop

### Bug Fixes

* **Modal/Slideover/Toast:** prevent unnecessary close instantiation
* **module:** handle tailwindcss import without `theme(static)`
* **RadioGroup:** handle `disabled` on items

### Chore
* **deps:** update all non-major dependencies
* **deps:** update `vaul-vue`
* **deps:** update tailwindcss to ^4.0.15
* **NavigationMenu:** improve

## 0.5.0 (2025-03-20)

### ⚠ BREAKING CHANGES

* **Form:**** drop explicit support for `zod` and `valibot`

### Bug Fixes

* **DropdownMenu:** remove `any` from `proxySlots`

### Chore

* **Playground:** improve navigation
* **Form:** improve TSDoc
* **deps:** update nuxt framework to ^3.16.1
* **NavigationMenu:** improve
* **Navbar.../Sidebar...:** improve

## 0.4.11 (2025-03-19)

### Features

* **Collapsible:** add new component
* **NavigationMenu:** add new component

### Bug Fixes

* **useLocale**: unique symbol
* **module:** mark functions used in exports as pure

### Chore

* **components:** add eol in script tag to fix syntax highlight
* **SidebarLayout:** make auto close Slideover
* **Navbar.../Sidebar...:** improve tv

## 0.4.10 (2025-03-18)

### Docs

* **installation:** improve vscode recommendations

### Features

* **SidebarLayout:** new components (documentation is being prepared)

### Bug Fixes
* **vue:** missing unhead context
* **unplugin:** include `@compodium/examples` in auto-imports paths

### Chore

* **deps:** update
* **Demo/Playground/Playground-Vue:** use SidebarLayout

## 0.4.9 (2025-03-14)

### Docs

* **Prose:** add content and typography

### Chore

* **deps:** update

## 0.4.8 (2025-03-13)

### Features

* **Calendar:** new component

### Chore

* **deps:** update
* **Locales:** add iso `locale`

## 0.4.7 (2025-03-12)

### Features

* **Form:** global errors
* **Popover:** new component
* **Demo:** add prose page

### Bug Fixes

* **vue:** prevent calling `useHead` in colors

## 0.4.6 (2025-03-11)

### Features
* **useLocale:** handle generic messages
* **ProseTable:** add new prose

### Chore
* **deps:** update vueuse monorepo to v13
* **deps:** remove `happy-dom` resolution
* **deps:** update all non-major dependencies
* **deps:** add `vue` / `vue-router` as dependencies
* **vitest:** improve config to ignore docs `.c12`

## 0.4.5 (2025-03-10)

### Features

* **Input/Textarea:** allow `null` value in model
* **ProseImg:** add new prose

### Bug Fixes

* **Button:** missing import
* **Form:** input blur validation on submit

### Chore

* **deps:** update tailwindcss to ^4.0.12
* **deps:** update all non-major dependencies
* **deps:** update dependency tailwind-variants to v1
* **deps:** update nuxt framework to ^3.16.0
* **deps:** update @unhead/vue to ^2.0.0-rc.9
* **LinkBase:** update types for `nuxt@3.16`

## 0.4.4 (2025-03-08)

### Features

* **i18n:** the list of localizations matches Bitrix24

### Docs
* **i18n:** add info for vue & nuxt

## 0.4.3 (2025-03-07)

### Chore

* **Avatar:** add props `style`
* **Prose:** improve
* **deps:** update all non-major dependencies

## 0.4.2 (2025-03-06)

### Features
* **Button:** handle `active` state
* **Modal/Slideover:** add props `overlayBlur`

### Chore
* **deps:** update tailwindcss to ^4.0.10

## 0.4.1 (2025-03-05)

### Bug Fixes

* **InputMenu:** wrong `required` in multiple mode
* **InputMenu/SelectMenu:** proxy `required` in root props

### Features

* **prose:** new prose components

### Chore

* **Slideover:** add safeList
* **components:** add `@IconComponent` tag on icon properties
* **components:** improve tsdoc
* **deps:** update dependency ohash to v2
* **Modal/Slideover:** add backdrop blur
* **DescriptionList:** move from `components/content` to `components`
* **TableWrapper:** move from `components/prose` to `components/content`

### Docs

* **getting-started:** improve

## 0.4.0 (2025-03-03)

### Bug Fixes

* **Button:** loader state
* **OverlayProvider:** fix types

### Features

* **package:** export `components` and `composables`

## 0.3.5 (2025-02-28)

### Bug Fixes

* **Toaster:** modal & toast
* **Button:** loader state

## 0.3.4 (2025-02-28)

### ⚠ BREAKING CHANGES

* **useOverlay:** handle programmatic modals and slideovers

### Features
* **Slideover:** new component

### Chore

* **vue:** stub `useColorMode`
* **vue:** auto import `useAppConfig`

## 0.3.3 (2025-02-27)

### Docs

* **ColorMode:** add info

### Chore

* **css:** source to root dir
* **vue:** add `useCookie` stub
* **vue:** export `defineShortcuts` & `useLocale` & `useConfetti` composables

### Bug Fixes

* **Link:** improve external links handling in vue

## 0.3.2 (2025-02-26)

### Features
* **useConfetti:** add composable to programmatically control `canvas-confetti`

### Docs
* **install:** improve info

### Chore
* **tailwindcss/vite:** improve source

## 0.3.1 (2025-02-25)

### Features
* **Modal:** add `scrollbarThin` prop

### Bug Fixes
* **FormFields:** required label dark class
* **Toaster:** add def position
* **Button:** loader size
* **Modal:** header min-height

### Docs
* **InputMenu:** improve

### Chore
* **deps:** update
* **docs:** improve app
* **demo:** improve
* **Form:** improve example

## 0.3.0 (2025-02-24)

### ⚠ BREAKING CHANGES

* **tailwindcss/vite:** improve for tailwindcss/vite v4.0.8

### Features
* **DropdownMenu/InputMenu/Select:** add item attr `color`

### Bug Fixes
* **components:** missing `$attrs` bind
* **Switch:** use with Tooltip

## 0.2.9 (2025-02-21)

### Features
* **Form:** add prop to disable state transformation
* **TableWrapper:** new component

### Docs
* **Installation:** improve
* **TableWrapper:** new component

### Bug Fixes
* **Tooltip:** bind `$attrs` on trigger
* **Form:** ensure loading state resets to false after an error
* **Modal:** disable close autofocus
* **Modal:** use `dvh` unit
* **Avatar:** render on SSR
* **vite:** exclude `@nuxt/ui` from vite pre-optimization
* **Modal:** fixed header height

### Chore
* **deps:** update `reka-ui` and `vaul-vue`
* **Toaster:** fix ts error

## 0.2.8 (2025-02-18)

### Docs

* **SelectMenu:** improve

### Bug Fixes

* **module:** use key when merging modules options
* **Badge:** improve show underline

### Chore
* **Avatar/Stepper:** fix types for `vue-tsc@2.2.0`
* **playground/playground-vue/demo:** move styles into `main.css`

## 0.2.7 (2025-02-17)

### Bug Fixes

* **Modal:** fix max-w

## 0.2.6 (2025-02-17)

### Features

* **DropdownMenu:** add `external-icon` prop
* **Link:** allow usage without `vue-router` in vue

### Docs

* **InputNumber:** improve
* **DropdownMenu:** improve

### Chore

* **demo:** make self workspace for demo

### Bug Fixes

* **InputMenu/Textarea:** add missing `PartialString` type on `b24ui` prop
* **Modal:** always fullscreen on mobile

## 0.2.5 (2025-02-12)

### Docs

* **Modal:** improve

### Chore

* **deps:** update
* **test-vue:** add content & prose folders

### Bug Fixes

* **SelectMenu:** wrap content with `FocusScope`
* **DescriptionList:** display description in the dark
* **RadioGroup:** make `RadioGroup.legend` eq `FormField.label`

## 0.2.4 (2025-02-11)

### Features

* **InputNumber:** new component

### Chore

* **module:** fix some style, test & etc

### Bug Fixes

* **Modal:** addPlugin

## 0.2.3 (2025-02-09)

### Features

* **Modal/ModalProvider/ModalDialogClose:** new component
* **useModal:** new composables

### Chore

* **css:** use new syntax for css variables

### Bug Fixes

* **Button:** px-0 for link color
* **Button/Checkbox/RadioGroup/Range/Switch:** focus-visible state

## 0.2.2 (2025-02-07)

### Features

* **module:** fake generate `tailwindcss` theme colors (for compatibility only)
* **DropdownMenu:** new component

## 0.2.1 (2025-02-06)

### Features

* **Alert/Toast/DescriptionList:** add `orientation` prop
* **Toast:** handle vnodes in `title` and `description`
* **useToast:** proxy emits
* **InputMenu:** new component

### Bug Fixes

* **Toast:** rename `click` to `onClick` for consistency
* **useToast:** don't return a promise on `add`

### Docs

* **Install:** improve
* **SelectMenu:** improve
* **InputMenu:** improve

## 0.1.7 (2025-02-05)

### Features

* **SelectMenu:** new component

### Bug Fixes

* **Button:** not render loaders if not loading
* **form:** import types from `@bitrix24/b24ui-nuxt`
* **App:** wrap `ModalProvider` / `SlideoverProvider` inside `TooltipProvider`

### Chore
* **types:** export `utils`
* **templates:** import from `@bitrix24/b24ui-nuxt`
* **package:** export `utils`

## 0.1.6 (2025-02-04)

### Features
* **Select:** improve
* **ButtonGroup:** improve split mode
* **Badge:** add support within button groups

### Bug Fixes

* **Link:** add import B24LinkBase

### Docs

* **Tooltip:** improve
* **Avatar:** improve

## 0.1.5 (2025-01-31)

### Features
* **unplugin:**  expose options for embedded plugins, throw warnings for duplication

### Bug Fixes

* **test-vue:** improve

### Docs

* **Toast:** improve
* **Progress:** improve

## 0.1.4 (2025-01-30)

### Docs
* **Advice:** improve
* **Chip:** improve

### Bug Fixes

* **Badge:** missing `B24Avatar` import
* **Toast|Alert:** if/else for Icons and Avatars
* **Select:** remove from useFormField deferInputValidation
* **theme:** Cast them slots types to string
* **Test:** improve

## 0.1.3 (2025-01-29)

### Bug Fixes

* **Tooltip:** bg-color

## 0.1.2 (2025-01-29)

### Bug Fixes

* **icon:** fixed typing of icons in components

## 0.1.1 (2025-01-28)

### Features
- components
  - Advice
  - Alert
  - App
  - Avatar
  - AvatarGroup
  - Badge
  - Button
  - ButtonGroup
  - Checkbox
  - Chip
  - Container
  - Countdown
  - Form
  - FormField
  - Input
  - Kbd
  - Link
  - LinkBase
  - Progress
  - RadioGroup
  - Range
  - Select
  - Separator
  - Skeleton
  - Switch
  - Tabs
  - Textarea
  - Toast
  - Toaster
  - Tooltip
- components::content
  - DescriptionList
- vue plugin
- playground
- docs
