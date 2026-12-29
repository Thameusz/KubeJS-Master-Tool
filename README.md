# 🛠️ KubeJS Master Tool

Gerador de receitas KubeJS para Minecraft (vanilla, Create, Mekanism, Applied Energistics 2 e ForgeWeave) em site estático — sem build, e a única dependência já vem no repositório ([TanStack Form](#-dependência)).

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
- **Itens do seu modpack**: o botão **Modpack** lê a pasta da instância, os `.jar`, um `.zip` ou um `.mrpack` e sugere itens, blocos, fluidos, tags e químicos enquanto você preenche os campos, e os IDs das receitas em Remover e Substituir. Veja [Modpack e sugestões](#-modpack-e-sugestões).
- Exemplos prontos, rascunhos automáticos por aba, histórico (filtrar por tipo, fixar/copiar/carregar) e botão **Limpar** por tela.
- **Projetos**: cada um tem o seu script, os seus rascunhos e o nome do modpack com que foi feito. Dá para salvar em arquivo, fazer backup de tudo e abrir de novo um `recipes.js` baixado daqui. Veja [Projetos](#-projetos).
- Crafting Table com seletor Shaped/Shapeless: grade 3x3, mais opções (A–H), tags `#`, limpar grade e clique direito para apagar slot no modo Shaped.
- Mechanical Crafting com grade de 1×1 até 9×9 e até 81 ingredientes distintos: escolha a chave e clique nos slots. Ao diminuir a grade, os slots de fora ficam guardados e voltam quando ela aumenta. Usa `event.recipes.create.mechanical_crafting` (KubeJS Create).
- Item Drain (drenagem) com JSON nativo `create:emptying` via `event.custom`: item ou tag, fluido em mB e item devolvido opcional.
- Crusher com múltiplos outputs principais e secundários; Sequenced com passo `Filling` (mB, padrão 250).
- Reordenação de linhas e `Ctrl/Cmd+Enter` para gerar.
- **Validação enquanto você preenche**: ao parar de digitar ou sair do campo, o problema aparece embaixo dele. Em vermelho, o que impede gerar (obrigatório vazio, formato errado). Em amarelo, um aviso que não bloqueia nada: o ID não existe no modpack carregado, ou é de outro tipo.
- **Adicionar ao script**: reúne receitas comuns em `ServerEvents.recipes(event => { ... })` e entradas ForgeWeave em blocos `ServerEvents.registry`, com **edição no lugar**, reordenação (↑/↓), cópia e download de `recipes.js`.
- Layout responsivo para celular e tablet (navegação em faixa rolável e popovers em formato de painel).

## 🚀 Como usar

Abra `web/index.html` no navegador, ou sirva a pasta:

```powershell
python -m http.server 8000 --directory web
```

Depois acesse `http://localhost:8000`. Projetos, histórico e idioma ficam salvos no `localStorage` do navegador.

## 📁 Projetos

O botão com o nome do projeto, no topo, troca, cria, renomeia, exclui, salva e abre projetos. O que você já tinha antes vira o primeiro projeto, sem mudar nada. Histórico, favoritos, idioma e o modpack carregado são os mesmos em todos.

- **Salvar este projeto** baixa um `.kubejs-project.json` só com o projeto aberto. **Backup de tudo** baixa `kubejs-master-tool-backup.json` com todos os projetos, o histórico, os favoritos e o idioma.
- **Abrir arquivo** aceita os dois, os backups antigos e um `recipes.js`, e sempre cria projetos novos: nada seu é substituído. O histórico, os favoritos e o idioma de um backup só entram se você aceitar.
- **`recipes.js`**: o arquivo de **Baixar .js** leva no fim uma linha de comentário com os dados dos formulários, e por isso pode ser aberto e editado de novo. **Copiar tudo** não leva essa linha. Se o código foi editado à mão, o site avisa que essas edições não vêm junto. Um `.js` sem a linha não pode ser aberto como formulário. Ao escolher a pasta da instância em **Modpack**, os scripts desse tipo em `kubejs/server_scripts` são oferecidos para abrir.
- Cada aba pode ficar em um projeto diferente. Com o mesmo projeto em duas abas, as duas avisam.
- Se o modpack carregado não for o do projeto, os avisos em amarelo ficam desligados até você dizer que o projeto passou a usá-lo.

Quem mexe no código: `web/projects.js` é o único arquivo que lê e grava dados de projeto.

## 📦 Modpack e sugestões

Os campos de ID sugerem itens pelo ID ou pelo nome, em português ou inglês e sem diferenciar acentos. Use ↑/↓ e Enter, ou clique/toque. Digitar livremente continua funcionando. Digite `#` para ver só tags; nos campos com a caixa `#`, ela é marcada sozinha. O vanilla 1.21.1 (receitas incluídas) e as tags comuns do NeoForge (`c:`) já vêm no site.

Para incluir os mods, abra **Modpack** no topo e escolha (ou arraste):

- **a pasta da instância ou a pasta `mods`**: a opção mais completa;
- **arquivos `.jar`**, ou um **`.zip`** que tenha os `.jar` dentro;
- **um `.mrpack`**: ele só lista os mods, então o site mostra a quantidade e o tamanho e baixa do Modrinth se você confirmar. O `.zip` de modpack do CurseForge também só lista os mods, mas não dá para baixar por aqui: instale no launcher e escolha a pasta da instância.

Tudo é lido no navegador e nada é enviado. O resultado fica no IndexedDB deste navegador (não entra no backup) e pode ser trocado ou removido no mesmo painel. Arquivos corrompidos são ignorados e listados.

**Ícones**: são montados a partir dos `.jar`. Os do vanilla não vêm no site, porque as texturas são da Mojang: para vê-los, escolha também o `.jar` do Minecraft (`.minecraft/versions/1.21.1/1.21.1.jar`). Ele também completa os ícones de mods que usam texturas do jogo. Itens desenhados por código (baús, camas, ovos de spawn, modelos OBJ, baldes de mods, fluidos e químicos que o mod só tinge) mostram um cubo neutro.

**Avisos em amarelo**: só aparecem para mods que o modpack carregado contém (sem modpack, só para `minecraft:`). Tags, IDs de receita e IDs `kubejs:` nunca são conferidos.

**Limitações**: itens e receitas criados por scripts do KubeJS e nomes gerados em tempo de execução não aparecem; itens que o mod só registra quando outro mod está instalado podem aparecer mesmo assim. Com o site aberto por `file://`, o Chrome não deixa ler pastas arrastadas: use o botão **Escolher pasta**.

`web/vanilla-data.js` é gerado do `.jar` oficial do cliente e do idioma pt_br da Mojang, mais as tags `c:` do NeoForge. Para refazer: `node scripts/build-vanilla-data.js 1.21.1`.

## 📚 Dependência

`web/vendor/tanstack-form.js` é o [TanStack Form](https://tanstack.com/form) (`@tanstack/form-core` 1.33.6, licença MIT) empacotado em um script comum, para o site continuar abrindo sem build e por `file://`. As versões exatas, os hashes e as licenças de tudo que está dentro ficam em `scripts/build-tanstack-form.js` e no topo do próprio arquivo. Para refazer ou atualizar: `node scripts/build-tanstack-form.js`.

`web/form-adapter.js` liga qualquer tela a ele, e `web/field-rules.js` diz o que é erro ou aviso. Uma tela nova só precisa entrar na tabela `REQUIRED`.

## 🧪 Testes

```powershell
node web/tests/generator.test.js
node web/tests/golden.test.js
node web/tests/storage.test.js
node web/tests/validation.test.js
node web/tests/projects.test.js
node web/tests/pack.test.js
```

Os testes validam as 55 abas em PT e EN, os dois modos da Crafting Table, o código JavaScript gerado, as integrações Mekanism/AE2/ForgeWeave, o pacote químico, categorias recolhíveis, busca e favoritos, listas dinâmicas e rascunhos, validação de campos, script completo e botão Limpar. `golden.test.js` confere que cada tela continua gerando o código gravado em `golden.json`; depois de uma mudança intencional, rode com `--update` e revise o diff. `storage.test.js` cobre rascunhos, histórico e script, inclusive os salvos por versões antigas. `projects.test.js` cobre projetos, abas, arquivos e o `recipes.js`. `validation.test.js` cobre os erros e avisos dos campos, com um relógio controlado pelo teste. `pack.test.js` cobre a leitura de zip, a extração e a filtragem de IDs, a busca e os ícones.

Para comparar todas as telas com outra versão em cerca de 5000 variações (leva alguns minutos): `node web/tests/compare.js <revisão do git>`.

## 🌐 Publicação (GitHub Pages)

O workflow `.github/workflows/deploy-pages.yml` publica o conteúdo de `web/` a cada push em `main` e executa os testes antes do deploy.

Configuração: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## 💻 Versão desktop (Python/Tkinter)

`gerador_kubejs.py`, `gerador_kubejs.spec`, `build/` e `dist/` mantêm o utilitário original em Python com Tkinter e PyInstaller, usado para automatizar a sintaxe de receitas KubeJS para modpacks de Minecraft, com foco no Create Mod (Shaped, Fornalha, Mixer com `none`/`heated`/`superheated`, Crusher com chance e outputs secundários, Deployer, Sequenced Assembly e Remover).

Para executar: vá até `dist/` e rode `KubeJS_Master_Tool.exe`, ou execute `python gerador_kubejs.py` (Tkinter costuma ser nativo).

---

# 🛠️ KubeJS Master Tool (EN)

Static KubeJS recipe generator for Minecraft (vanilla, Create, Mekanism, Applied Energistics 2 and ForgeWeave) — no build, and the only dependency ships in the repository ([TanStack Form](#-dependency)).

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
- **Your modpack's items**: the **Modpack** button reads the instance folder, `.jar` files, a `.zip` or a `.mrpack` and suggests items, blocks, fluids, tags and chemicals as you fill in fields, and recipe IDs in Remove and Replace. See [Modpack and suggestions](#-modpack-and-suggestions).
- Ready examples, per-tab drafts, history (filter by type, pin/copy/load) and a per-screen **Clear** button.
- **Projects**: each has its own script, drafts and the name of the modpack it was made with. Save one to a file, back up everything, and open again a `recipes.js` downloaded here. See [Projects](#-projects).
- Crafting Table with Shaped/Shapeless selector: 3x3 grid with A–H keys, `#` tags, clear grid and right-click to erase a slot in Shaped mode.
- Mechanical Crafting with a grid from 1×1 to 9×9 and up to 81 distinct ingredients: pick a key, then click the slots. Shrinking the grid keeps the outer slots saved, and they come back when it grows. Uses `event.recipes.create.mechanical_crafting` (KubeJS Create).
- Item Drain (draining) with native `create:emptying` JSON through `event.custom`: item or tag, fluid in mB and an optional returned item.
- Crusher with multiple primary/secondary outputs; Sequenced `Filling` step (mB, default 250).
- Row reordering and `Ctrl/Cmd+Enter` to generate.
- **Validation as you fill in**: when you stop typing or leave a field, the problem shows up below it. Red means it cannot generate (required and blank, wrong format). Amber is a warning that never blocks: the ID is not in the loaded modpack, or is of another kind.
- **Add to script** collects regular recipes into `ServerEvents.recipes(event => { ... })` and ForgeWeave entries into `ServerEvents.registry` blocks, with **in-place editing**, reordering (↑/↓), copy and `recipes.js` download.
- Responsive layout for phones and tablets (scrollable nav strip and sheet-style popovers).

## 🚀 Usage

Open `web/index.html` or run `python -m http.server 8000 --directory web`. Projects, history and language are stored in the browser's `localStorage`.

## 📁 Projects

The button with the project's name, at the top, switches, creates, renames, deletes, saves and opens projects. What you had before becomes the first project, unchanged. History, favorites, language and the loaded modpack are the same in all of them.

- **Save this project** downloads a `.kubejs-project.json` with only the open project. **Back up everything** downloads `kubejs-master-tool-backup.json` with every project, the history, the favorites and the language.
- **Open file** takes both, older backups and a `recipes.js`, and always creates new projects: nothing of yours is replaced. The history, favorites and language of a backup only come in if you accept.
- **`recipes.js`**: the file from **Download .js** ends with one comment line holding the form data, so it can be opened and edited again. **Copy all** does not include that line. If the code was edited by hand, the site says those edits do not come along. A `.js` without the line cannot be opened as forms. When you choose the instance folder in **Modpack**, scripts of this kind in `kubejs/server_scripts` are offered to open.
- Each tab can stay on a different project. With the same project in two tabs, both say so.
- If the loaded modpack is not the project's, the amber warnings stay off until you say the project now uses it.

For contributors: `web/projects.js` is the only file that reads and writes project data.

## 📦 Modpack and suggestions

ID fields suggest entries by ID or name, in Portuguese or English, ignoring accents. Use ↑/↓ and Enter, or click/tap. Free typing still works. Type `#` to see only tags; fields with a `#` checkbox have it ticked for you. Vanilla 1.21.1 (recipes included) and NeoForge's common tags (`c:`) ship with the site.

To add your mods, open **Modpack** at the top and choose (or drop):

- **the instance folder or its `mods` folder**: the most complete option;
- **`.jar` files**, or a **`.zip`** that contains the jars;
- **a `.mrpack`**: it only lists the mods, so the site shows how many and how large, and downloads them from Modrinth if you confirm. A CurseForge modpack `.zip` also only lists mods, but they cannot be downloaded here: install it in a launcher and choose the instance folder.

Everything is read in the browser and nothing is uploaded. The result is kept in this browser's IndexedDB (it is not part of the backup) and can be replaced or removed in the same panel. Corrupt files are skipped and listed.

**Icons** are built from the jars. Vanilla ones do not ship with the site because the textures belong to Mojang: to see them, also choose the Minecraft `.jar` (`.minecraft/versions/1.21.1/1.21.1.jar`). It also completes mod icons that use the game's textures. Items drawn by code (chests, beds, spawn eggs, OBJ models, mod buckets, fluids and chemicals a mod only tints) show a neutral cube.

**Amber warnings** only appear for mods the loaded modpack contains (without one, only for `minecraft:`). Tags, recipe IDs and `kubejs:` IDs are never checked.

**Limitations**: items and recipes created by KubeJS scripts and names generated at runtime are not listed; items a mod only registers when another mod is installed may still show up. When the site is opened over `file://`, Chrome does not allow reading dropped folders: use the **Choose folder** button.

`web/vanilla-data.js` is generated from Mojang's official client jar and pt_br language file, plus NeoForge's `c:` tags. To rebuild it: `node scripts/build-vanilla-data.js 1.21.1`.

## 📚 Dependency

`web/vendor/tanstack-form.js` is [TanStack Form](https://tanstack.com/form) (`@tanstack/form-core` 1.33.6, MIT) bundled as one classic script, so the site still opens without a build and over `file://`. The exact versions, hashes and licenses of everything inside are in `scripts/build-tanstack-form.js` and at the top of the file itself. To rebuild or update it: `node scripts/build-tanstack-form.js`.

`web/form-adapter.js` connects any screen to it, and `web/field-rules.js` decides what is an error or a warning. A new screen only needs its entry in the `REQUIRED` table.

## 🧪 Tests

`node web/tests/generator.test.js`, `golden.test.js`, `storage.test.js`, `validation.test.js`, `projects.test.js` and `pack.test.js` in the same folder. `golden.test.js` checks that every screen still generates the code recorded in `golden.json`; after an intended change, run it with `--update` and review the diff.

To compare every screen with another version over about 5000 variations (takes minutes): `node web/tests/compare.js <git revision>`.

## 🌐 GitHub Pages

`.github/workflows/deploy-pages.yml` deploys `web/` on every push to `main` after running the tests. Enable **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## 💻 Legacy desktop app (Python/Tkinter)

`gerador_kubejs.py`, `gerador_kubejs.spec`, `build/` and `dist/` preserve the original Python/Tkinter/PyInstaller tool for Minecraft modpacks focused on Create Mod recipes (Shaped, Furnace, Mixer heat options, Crusher chances and secondary outputs, Deployer, Sequenced Assembly and Recipe Remover). Run `dist/KubeJS_Master_Tool.exe` or `python gerador_kubejs.py`.
