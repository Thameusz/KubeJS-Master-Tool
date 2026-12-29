# 🛠️ KubeJS Master Tool

Gerador de receitas KubeJS para Minecraft (vanilla, Create, Mekanism, Applied Energistics 2 e ForgeWeave) em site estático — sem build e sem dependências.

**Acesso:** https://thameusz.github.io/KubeJS-Master-Tool/

## ✨ Funcionalidades

- 22 telas vanilla/Create/utilitárias: Crafting Table (Shaped e Shapeless na mesma aba), Fornalha, Blasting/Smoking/Campfire, Stonecutting, Smithing, Mechanical Crafting, Mixer, Compacting, Crusher, Milling, Cutting, Filling, Item Drain (`create:emptying`), Sandpaper, Splashing, Haunting, Item Application, Deployer, Pressing, Sequenced Assembly, Remover e Substituir.
- **Utilitários de receita** (KubeJS 7 / Minecraft 1.21.1): Remover gera `event.remove` filtrando por ID, output, input, tipo e mod; Substituir gera `event.replaceInput` ou `event.replaceOutput` com os mesmos filtros. Filtros combinados exigem que a receita atenda a todos (AND). Remover exige ao menos um filtro; Substituir sem filtro mostra um aviso, pois vale para todas as receitas.
- 19 telas para Mekanism 1.21.1: Enriching, Crushing, Smelting, Combining, Compressing, Purifying, Injecting, Metallurgic Infusing e Sawing, mais o pacote químico Chemical Infuser, Oxidizer, Dissolution, Washer, Crystallizer, Reaction, Rotary, Separator, Isotopic Centrifuge e Thermal Evaporation. As máquinas principais usam `event.recipes.mekanism` (KubeJS Mekanism); Rotary e Reaction usam JSON nativo com `event.custom` para representar todos os campos opcionais.
- 5 telas para Applied Energistics 2: Charger, Inscriber, Transform, Entropy e Matter Cannon, gerando o JSON nativo do AE2 com `event.custom`, sem addon adicional.
- 9 telas para os registros de receita do [ForgeWeave](https://github.com/gkissel/forgeweave): Fusão, Fundição, Ligas, Combustível, Entidades, Núcleos, Modificadores, Gravação e Bancada de Modificadores, geradas com `ServerEvents.registry` e `event.createFromJson`.
- Interface em português (padrão) e inglês.
- Sidebar organizada por categoria: Vanilla, Create, Mekanism, Applied Energistics 2, ForgeWeave e Utilitário, com cabeçalhos recolhíveis para economizar espaço.
- **Busca e favoritos**: pesquisa por aba, título, mod ou ID, ignorando acentos; favoritos persistentes com filtro dedicado; categorias recolhidas se expandem automaticamente durante a busca.
- Exemplos prontos, rascunhos automáticos por aba, histórico (filtrar por tipo, fixar/copiar/carregar) e botão **Limpar** por tela.
- **Backup local**: exportar/importar rascunhos, histórico, script, idioma, favoritos e categorias recolhidas em `kubejs-master-tool-backup.json`.
- Crafting Table com seletor Shaped/Shapeless: grade 3x3, mais opções (A–H), tags `#`, limpar grade e clique direito para apagar slot no modo Shaped.
- Mechanical Crafting com grade de 1×1 até 9×9 e até 81 ingredientes distintos: escolha a chave e clique nos slots. Ao diminuir a grade, os slots de fora ficam guardados e voltam quando ela aumenta. Usa `event.recipes.create.mechanical_crafting` (KubeJS Create).
- Item Drain (drenagem) com JSON nativo `create:emptying` via `event.custom`: item ou tag, fluido em mB e item devolvido opcional.
- Crusher com múltiplos outputs principais e secundários; Sequenced com passo `Filling` (mB, padrão 250).
- Reordenação de linhas, validação de campos, `Ctrl/Cmd+Enter` para gerar.
- **Adicionar ao script**: reúne receitas comuns em `ServerEvents.recipes(event => { ... })` e entradas ForgeWeave em blocos `ServerEvents.registry`, com **edição no lugar**, reordenação (↑/↓), cópia e download de `recipes.js`.
- Layout responsivo para celular e tablet (navegação em faixa rolável e popovers em formato de painel).

## 🚀 Como usar

Abra `web/index.html` no navegador, ou sirva a pasta:

```powershell
python -m http.server 8000 --directory web
```

Depois acesse `http://localhost:8000`. Rascunhos, histórico, script e idioma ficam salvos no `localStorage` do navegador.

## 🧪 Testes

```powershell
node web/tests/generator.test.js
```

Os testes validam as 55 abas em PT e EN, os dois modos da Crafting Table, o código JavaScript gerado, as integrações Mekanism/AE2/ForgeWeave, o pacote químico, categorias recolhíveis, busca e favoritos, listas dinâmicas e rascunhos, validação de campos, script completo e botão Limpar.

## 🌐 Publicação (GitHub Pages)

O workflow `.github/workflows/deploy-pages.yml` publica o conteúdo de `web/` a cada push em `main` e executa os testes antes do deploy.

Configuração: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## 💻 Versão desktop (Python/Tkinter)

`gerador_kubejs.py`, `gerador_kubejs.spec`, `build/` e `dist/` mantêm o utilitário original em Python com Tkinter e PyInstaller, usado para automatizar a sintaxe de receitas KubeJS para modpacks de Minecraft, com foco no Create Mod (Shaped, Fornalha, Mixer com `none`/`heated`/`superheated`, Crusher com chance e outputs secundários, Deployer, Sequenced Assembly e Remover).

Para executar: vá até `dist/` e rode `KubeJS_Master_Tool.exe`, ou execute `python gerador_kubejs.py` (Tkinter costuma ser nativo).

---

# 🛠️ KubeJS Master Tool (EN)

Static KubeJS recipe generator for Minecraft (vanilla, Create, Mekanism, Applied Energistics 2 and ForgeWeave) — no build, no dependencies.

**Live:** https://thameusz.github.io/KubeJS-Master-Tool/

## ✨ Features

- 22 vanilla/Create/utility screens: Crafting Table (Shaped and Shapeless in one tab), Furnace, Blasting/Smoking/Campfire, Stonecutting, Smithing, Mechanical Crafting, Mixer, Compacting, Crusher, Milling, Cutting, Filling, Item Drain (`create:emptying`), Sandpaper, Splashing, Haunting, Item Application, Deployer, Pressing, Sequenced Assembly, Remove and Replace.
- **Recipe utilities** (KubeJS 7 / Minecraft 1.21.1): Remove generates `event.remove` filtered by ID, output, input, type and mod; Replace generates `event.replaceInput` or `event.replaceOutput` with the same filters. Combined filters must all match (AND). Remove needs at least one filter; Replace with no filter shows a warning, because it applies to every recipe.
- 19 screens for Mekanism 1.21.1: Enriching, Crushing, Smelting, Combining, Compressing, Purifying, Injecting, Metallurgic Infusing and Sawing, plus the chemical package Chemical Infuser, Oxidizer, Dissolution, Washer, Crystallizer, Reaction, Rotary, Separator, Isotopic Centrifuge and Thermal Evaporation. The main machines use `event.recipes.mekanism` (KubeJS Mekanism); Rotary and Reaction use native JSON with `event.custom` to represent every optional field.
- 5 screens for Applied Energistics 2: Charger, Inscriber, Transform, Entropy and Matter Cannon, generating native AE2 JSON with `event.custom`, with no additional addon.
- 9 screens for [ForgeWeave](https://github.com/gkissel/forgeweave) recipe registries: Melting, Casting, Alloying, Fuel, Entity Melting, Core Transform, Modifiers, Embossing and Modifier Worktable, generated with `ServerEvents.registry` and `event.createFromJson`.
- Portuguese (default) and English interface.
- Sidebar grouped by category: Vanilla, Create, Mekanism, Applied Energistics 2, ForgeWeave and Utility, with collapsible headers to save space.
- **Search and favorites**: search by tab, title, mod or ID with accent-insensitive matching; persistent favorites with a dedicated filter; collapsed categories expand automatically while searching.
- Ready examples, per-tab drafts, history (filter by type, pin/copy/load) and a per-screen **Clear** button.
- **Local backup**: export/import drafts, history, script, language, favorites and collapsed categories as `kubejs-master-tool-backup.json`.
- Crafting Table with Shaped/Shapeless selector: 3x3 grid with A–H keys, `#` tags, clear grid and right-click to erase a slot in Shaped mode.
- Mechanical Crafting with a grid from 1×1 to 9×9 and up to 81 distinct ingredients: pick a key, then click the slots. Shrinking the grid keeps the outer slots saved, and they come back when it grows. Uses `event.recipes.create.mechanical_crafting` (KubeJS Create).
- Item Drain (draining) with native `create:emptying` JSON through `event.custom`: item or tag, fluid in mB and an optional returned item.
- Crusher with multiple primary/secondary outputs; Sequenced `Filling` step (mB, default 250).
- Row reordering, field validation, `Ctrl/Cmd+Enter` to generate.
- **Add to script** collects regular recipes into `ServerEvents.recipes(event => { ... })` and ForgeWeave entries into `ServerEvents.registry` blocks, with **in-place editing**, reordering (↑/↓), copy and `recipes.js` download.
- Responsive layout for phones and tablets (scrollable nav strip and sheet-style popovers).

## 🚀 Usage

Open `web/index.html` or run `python -m http.server 8000 --directory web`. Drafts, history, script and language are stored in the browser's `localStorage`.

## 🧪 Tests

`node web/tests/generator.test.js`

## 🌐 GitHub Pages

`.github/workflows/deploy-pages.yml` deploys `web/` on every push to `main` after running the tests. Enable **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## 💻 Legacy desktop app (Python/Tkinter)

`gerador_kubejs.py`, `gerador_kubejs.spec`, `build/` and `dist/` preserve the original Python/Tkinter/PyInstaller tool for Minecraft modpacks focused on Create Mod recipes (Shaped, Furnace, Mixer heat options, Crusher chances and secondary outputs, Deployer, Sequenced Assembly and Recipe Remover). Run `dist/KubeJS_Master_Tool.exe` or `python gerador_kubejs.py`.
