# 🛠️ KubeJS Master Tool

Gerador de receitas KubeJS para Minecraft (vanilla e Create) em site estático — sem build e sem dependências.

**Acesso:** https://thameusz.github.io/KubeJS-Master-Tool/

## ✨ Funcionalidades

- 20 telas de receita: Shaped, Shapeless, Fornalha, Blasting/Smoking/Campfire, Stonecutting, Smithing, Mixer, Compacting, Crusher, Milling, Cutting, Filling, Sandpaper, Splashing, Haunting, Item Application, Deployer, Pressing, Sequenced Assembly e Remover.
- Interface em português (padrão) e inglês.
- Exemplos prontos, rascunhos automáticos por aba, histórico (filtrar por tipo, fixar/copiar/carregar) e botão **Limpar** por tela.
- **Backup local**: exportar/importar rascunhos, histórico, script e idioma em `kubejs-master-tool-backup.json`.
- Shaped com grade 3x3, mais opções (A–H), tags `#`, limpar grade e clique direito para apagar slot.
- Crusher com múltiplos outputs principais e secundários; Sequenced com passo `Filling` (mB, padrão 250).
- Reordenação de linhas, validação de campos, `Ctrl/Cmd+Enter` para gerar.
- **Adicionar ao script**: reúne as receitas geradas em `ServerEvents.recipes(event => { ... })` com **editar no lugar**, reordenação (↑/↓), cópia e download de `recipes.js`.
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

Os testes validam as 20 telas em PT e EN, o código JavaScript gerado, o toggle de tag no Shaped, a validação de campos, o script completo e o botão Limpar.

## 🌐 Publicação (GitHub Pages)

O workflow `.github/workflows/deploy-pages.yml` publica o conteúdo de `web/` a cada push em `main` e executa os testes antes do deploy.

Configuração: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## 💻 Versão desktop (Python/Tkinter)

`gerador_kubejs.py`, `gerador_kubejs.spec`, `build/` e `dist/` mantêm o utilitário original em Python com Tkinter e PyInstaller, usado para automatizar a sintaxe de receitas KubeJS para modpacks de Minecraft, com foco no Create Mod (Shaped, Fornalha, Mixer com `none`/`heated`/`superheated`, Crusher com chance e outputs secundários, Deployer, Sequenced Assembly e Remover).

Para executar: vá até `dist/` e rode `KubeJS_Master_Tool.exe`, ou execute `python gerador_kubejs.py` (Tkinter costuma ser nativo).

---

# 🛠️ KubeJS Master Tool (EN)

Static KubeJS recipe generator for Minecraft (vanilla and Create) — no build, no dependencies.

**Live:** https://thameusz.github.io/KubeJS-Master-Tool/

## ✨ Features

- 20 recipe screens: Shaped, Shapeless, Furnace, Blasting/Smoking/Campfire, Stonecutting, Smithing, Mixer, Compacting, Crusher, Milling, Cutting, Filling, Sandpaper, Splashing, Haunting, Item Application, Deployer, Pressing, Sequenced Assembly and Remove.
- Portuguese (default) and English interface.
- Ready examples, per-tab drafts, history (filter by type, pin/copy/load) and a per-screen **Clear** button.
- **Local backup**: export/import drafts, history, script and language as `kubejs-master-tool-backup.json`.
- Shaped 3x3 grid with A–H keys, `#` tags, clear grid and right-click to erase a slot.
- Crusher with multiple primary/secondary outputs; Sequenced `Filling` step (mB, default 250).
- Row reordering, field validation, `Ctrl/Cmd+Enter` to generate.
- **Add to script** collects recipes into `ServerEvents.recipes(event => { ... })` with **in-place editing**, reordering (↑/↓), copy and `recipes.js` download.
- Responsive layout for phones and tablets (scrollable nav strip and sheet-style popovers).

## 🚀 Usage

Open `web/index.html` or run `python -m http.server 8000 --directory web`. Drafts, history, script and language are stored in the browser's `localStorage`.

## 🧪 Tests

`node web/tests/generator.test.js`

## 🌐 GitHub Pages

`.github/workflows/deploy-pages.yml` deploys `web/` on every push to `main` after running the tests. Enable **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## 💻 Legacy desktop app (Python/Tkinter)

`gerador_kubejs.py`, `gerador_kubejs.spec`, `build/` and `dist/` preserve the original Python/Tkinter/PyInstaller tool for Minecraft modpacks focused on Create Mod recipes (Shaped, Furnace, Mixer heat options, Crusher chances and secondary outputs, Deployer, Sequenced Assembly and Recipe Remover). Run `dist/KubeJS_Master_Tool.exe` or `python gerador_kubejs.py`.
