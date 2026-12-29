/**
 * KubeJS Master Tool - Web
 * Port of the original Python/Tkinter generator.
 * Generates KubeJS recipe snippets and copies them to the clipboard.
 */

/* ------------------------------------------------------------------ */
/* Translations                                                       */
/* ------------------------------------------------------------------ */
const I18N = {
  pt: {
    'brand.sub': 'Gerador de receitas',
    'nav.aria': 'Tipos de receita',
    'nav.vanilla.section': 'Vanilla',
    'nav.create.section': 'Create',
    'nav.shaped.label': 'Crafting Table', 'nav.shaped.hint': 'Vanilla',
    'nav.furnace.label': 'Fornalha', 'nav.furnace.hint': 'Smelting',
    'nav.mixer.label': 'Mixer', 'nav.mixer.hint': 'Create',
    'nav.crusher.label': 'Crusher', 'nav.crusher.hint': 'Create',
    'nav.deployer.label': 'Deployer', 'nav.deployer.hint': 'Create',
    'nav.pressing.label': 'Pressing', 'nav.pressing.hint': 'Create',
    'nav.sequenced.label': 'Sequenced', 'nav.sequenced.hint': 'Assembly',
    'nav.remove.label': 'Remover', 'nav.remove.hint': 'Receita',
    'nav.replace.label': 'Substituir', 'nav.replace.hint': 'Input/Output',
    'topbar.eyebrow': 'KubeJS recipe builder',
    'panel.config': 'Configuração',
    'panel.output': 'Código gerado',
    'btn.copy': 'Copiar',
    'btn.copyTitle': 'Copiar código',
    'lang.label': 'Idioma',
    'output.placeholder': '// Preencha os campos e clique em "Gerar" para ver o código aqui.',
    'toast.copied': 'Código copiado!',
    'toast.copyOk': 'Código copiado com sucesso!',
    'toast.nothing': 'Nada para copiar.',
    'toast.copyFail': 'Não foi possível copiar automaticamente.',
    'toast.generateFirst': 'Gere um código primeiro.',
    'toast.historyCleared': 'Histórico limpo.',
    'toast.historyEmpty': 'Nenhuma receita no histórico.',
    'btn.example': 'Exemplo',
    'btn.clear': 'Limpar',
    'btn.up': 'Mover para cima',
    'btn.down': 'Mover para baixo',
    'validation.id': 'ID inválido: use o formato mod:item_id (sem espaços).',
    'validation.qty': 'Quantidade deve ser um inteiro maior ou igual a 1.',
    'validation.chance': 'Chance deve ser um número entre 0 e 1.',
    'validation.amount': 'Informe um número válido maior que 0.',
    'validation.required': 'Preencha este campo.',
    'issue.error': 'Erro:',
    'issue.warning': 'Aviso:',
    'warn.pack': '{id} não foi encontrado no modpack carregado.',
    'warn.vanilla': '{id} não foi encontrado no Minecraft {v}.',
    'warn.near': 'Quis dizer {id}?',
    'warn.noItem': '{id} é um bloco que não tem item.',
    'warn.kind': '{id} é {found}, e este campo pede {wanted}.',
    'warn.a.item': 'um item',
    'warn.a.block': 'um bloco',
    'warn.a.fluid': 'um fluido',
    'warn.a.chemical': 'um químico',
    'validation.amountNeeded': 'Informe a quantidade: o ID deste campo está preenchido.',
    'storage.failed': 'O navegador não deixou salvar. Libere espaço ou exporte um backup antes de fechar a página.',
    'script.title': 'Script',
    'script.add': 'Adicionar ao script',
    'script.copyAll': 'Copiar tudo',
    'script.download': 'Baixar .js',
    'script.clear': 'Limpar',
    'script.empty': 'Nenhuma receita adicionada.',
    'script.added': 'Receita adicionada ao script.',
    'script.duplicate': 'Essa receita já está no script.',
    'script.cleared': 'Script limpo.',
    'script.moveUp': 'Mover para cima',
    'script.moveDown': 'Mover para baixo',
    'project.title': 'Projetos',
    'project.open': 'Projetos: trocar, salvar e abrir',
    'project.default': 'Meu projeto',
    'project.new': 'Novo projeto',
    'project.name': 'Nome do projeto',
    'project.saveName': 'OK',
    'project.rename': 'Renomear',
    'project.delete': 'Excluir',
    'project.isOpen': 'Aberto',
    'project.recipes': '{n} receita|{n} receitas',
    'project.openFile': 'Abrir arquivo',
    'project.save': 'Salvar este projeto',
    'project.backup': 'Backup de tudo',
    'project.hint': 'Abrir um arquivo sempre cria um projeto novo. Serve um projeto salvo, um backup ou um recipes.js baixado daqui.',
    'project.saveTitle': 'Baixa um arquivo só com as receitas e os rascunhos do projeto aberto',
    'project.backupTitle': 'Baixa um arquivo com todos os projetos, o histórico, os favoritos e o idioma',
    'project.confirmDelete': 'Excluir "{name}" ({n})? Não dá para desfazer.',
    'project.deleted': 'Projeto excluído.',
    'project.fileSaved': 'Projeto salvo em arquivo.',
    'project.backupSaved': 'Backup de tudo salvo em arquivo.',
    'project.opened': 'Aberto como projeto novo: {name}, com {n}.',
    'project.openedMany': '{n} projetos adicionados. Os que você já tinha não mudaram.',
    'project.edited': 'O código de {file} foi editado depois de baixado. Essas edições não estão nos formulários: só veio o que foi gerado aqui.',
    'project.newer': '{file} foi salvo por uma versão mais nova deste site. Pode faltar alguma coisa.',
    'project.noForms': '{file} não pode ser aberto como formulário. Só um recipes.js baixado por este site guarda os dados dos formulários.',
    'project.badFile': '{file} não é um projeto nem um backup válido.',
    'project.noRoom': 'O navegador não teve espaço para abrir {file}. Nada foi alterado.',
    'project.shared': 'O backup também traz histórico, favoritos e idioma. Os seus não foram alterados.',
    'project.sharedAdded': 'Histórico e favoritos adicionados.',
    'project.twoTabs': 'Este projeto está aberto em outra aba. As duas salvam nos mesmos rascunhos: feche uma delas ou abra outro projeto aqui.',
    'project.twoTabsShort': 'Este projeto está aberto em outra aba.',
    'project.otherPack': 'Este projeto foi feito com o modpack {made}, e o carregado é {loaded}. Os avisos de ID ficam desligados.',
    'project.packUnnamed': 'sem nome',
    'project.deletedElsewhere': 'Este projeto foi excluído em outra aba.',
    'project.found': 'A pasta tem scripts feitos neste site. Abra como projeto para continuar editando:',
    'project.action.addShared': 'Juntar aos meus e usar o idioma do backup',
    'project.action.usePack': 'Usar o modpack carregado neste projeto',
    'pack.title': 'Modpack',
    'pack.open': 'Carregar itens do modpack',
    'pack.intro': 'Carregue os mods do seu modpack para preencher os campos pelo nome dos itens. Os arquivos são lidos no seu navegador e nada é enviado.',
    'pack.dropHint': 'Arraste a pasta da instância ou os arquivos para cá, ou escolha:',
    'pack.pickFolder': 'Escolher pasta',
    'pack.pickFiles': 'Escolher .jar, .zip ou .mrpack',
    'pack.cancel': 'Cancelar',
    'pack.close': 'Fechar',
    'pack.empty': 'Nenhum modpack carregado. As sugestões mostram só o vanilla.',
    'pack.phase.read': 'Lendo mods: {done} de {total}',
    'pack.phase.download': 'Baixando mods: {done} de {total}',
    'pack.phase.icons': 'Gerando ícones: {done} de {total} (os IDs já podem ser usados)',
    'pack.n.items': '{n} item|{n} itens',
    'pack.n.blocks': '{n} bloco sem item|{n} blocos sem item',
    'pack.n.fluids': '{n} fluido|{n} fluidos',
    'pack.n.chemicals': '{n} químico|{n} químicos',
    'pack.n.tags': '{n} tag|{n} tags',
    'pack.n.recipes': '{n} receita|{n} receitas',
    'pack.noRecipes': 'Este modpack foi carregado antes de o site ler os IDs de receita. Carregue de novo para vê-los em Remover e Substituir.',
    'pack.icons': 'Ícones: {n} de {total} ({size})',
    'pack.noIcons': 'Sem ícones. Carregue o modpack de novo para gerá-los.',
    'pack.otherTags': 'Tags comuns e de outros mods',
    'pack.gameHint': 'Para ver ícones do vanilla e completar os dos mods, escolha também o .jar do Minecraft {v}. No launcher oficial ele fica em .minecraft/versions/{v}/{v}.jar.',
    'pack.removeIcons': 'Remover ícones',
    'pack.loaded': '{n} itens do modpack carregados.',
    'pack.removed': 'Modpack removido.',
    'pack.busy': 'Espere a importação atual terminar.',
    'pack.cancelled': 'Importação cancelada.',
    'pack.iconsCancelled': 'Geração de ícones cancelada. Os IDs e nomes já carregados continuam valendo.',
    'pack.failed': 'A importação falhou. Tente de novo ou escolha a pasta mods.',
    'pack.noInflate': 'Este navegador não consegue abrir arquivos .jar. Atualize o navegador ou use um mais recente.',
    'pack.dropFolder': 'O navegador não deixou ler a pasta arrastada. Use o botão "Escolher pasta".',
    'pack.noJars': 'Nenhum .jar encontrado. Escolha a pasta da instância ou a pasta mods.',
    'pack.noIds': 'Os .jar foram lidos, mas nenhum tem itens, fluidos ou tags.',
    'pack.curseforge': 'Este .zip do CurseForge só lista {n} mods, sem os arquivos deles. Instale o modpack no launcher e escolha a pasta da instância.',
    'pack.mrpack': 'Este .mrpack lista {n} mods para baixar, sem os arquivos deles. Baixe daqui, ou escolha a pasta da instância instalada.',
    'pack.download': 'Baixar {n} mods ({size})',
    'pack.problems': 'Arquivos ignorados por erro de leitura: {n}.',
    'pack.problemsShow': 'Ver arquivos',
    'pack.problem.zip': 'está corrompido ou incompleto',
    'pack.problem.json': 'tem um JSON inválido:',
    'pack.problem.download': 'não pôde ser baixado',
    'pack.notSaved': 'O navegador não permitiu salvar os dados. Eles valem só até você fechar ou recarregar esta página.',
    'pack.iconsDropped': 'Não houve espaço para salvar os ícones. Os IDs e nomes continuam funcionando.',
    'pack.reimport': 'Ícones do vanilla prontos. Carregue o modpack de novo para completar os ícones dos mods.',
    'ids.list': 'Sugestões de ID',
    'script.edit': 'Editar',
    'script.update': 'Atualizar no script',
    'script.updated': 'Receita atualizada no script.',
    'script.cancelEdit': 'Cancelar edição',
    'script.editUnavailable': 'Não há dados salvos para editar esta receita.',
    'history.title': 'Histórico',
    'history.clear': 'Limpar',
    'history.load': 'Carregar',
    'history.empty': 'Nenhuma receita gerada.',
    'history.filter': 'Filtrar por tipo',
    'history.filterAll': 'Todos os tipos',
    'history.filterEmpty': 'Nenhuma receita desse tipo.',
    'history.pin': 'Fixar',
    'history.unpin': 'Desafixar',
    'nav.compacting.label': 'Compacting', 'nav.compacting.hint': 'Create',
    'nav.splashing.label': 'Splashing', 'nav.splashing.hint': 'Fan',
    'nav.haunting.label': 'Haunting', 'nav.haunting.hint': 'Fan',
    'nav.itemApplication.label': 'Item Application', 'nav.itemApplication.hint': 'Create',
    'nav.shapeless.label': 'Shapeless', 'nav.shapeless.hint': 'Bancada',
    'nav.stonecutting.label': 'Stonecutting', 'nav.stonecutting.hint': 'Vanilla',
    'nav.blasting.label': 'Blasting/Smoking', 'nav.blasting.hint': 'Vanilla',
    'nav.smithing.label': 'Smithing', 'nav.smithing.hint': 'Vanilla',
    'nav.milling.label': 'Milling', 'nav.milling.hint': 'Create',
    'nav.cutting.label': 'Cutting', 'nav.cutting.hint': 'Create',
    'nav.filling.label': 'Filling', 'nav.filling.hint': 'Create',
    'nav.mechanicalCrafting.label': 'Mech. Crafting', 'nav.mechanicalCrafting.hint': 'Create',
    'nav.emptying.label': 'Item Drain', 'nav.emptying.hint': 'Emptying',
    'nav.sandpaper.label': 'Sandpaper', 'nav.sandpaper.hint': 'Create',
    'common.qty': 'Qtd',
    'common.input': 'Input',
    'common.output': 'Output',
    'common.remove': 'Remover',
    'common.chance': 'Chance',
    'common.item': 'Item',
    'common.vanilla': 'Vanilla',
    'common.create': 'Create',
    'common.mekanism': 'Mekanism',
    'common.ae2': 'AE2',
    'common.inout': 'Preencha input e output.',
    'common.errFields': 'Preencha os campos obrigatórios.',
    'common.ingredients': 'Ingredientes',
    'common.addIngredient': '+ Adicionar ingrediente',
    'common.heat': 'Requisito de calor',
    'common.heatNone': 'Nenhum (none)',
    'common.heatHeated': 'Heated (aquecido)',
    'common.heatSuperheated': 'Superheated (superaquecido)',
    'common.heatHint': '"none" não adiciona modificador.',
    'common.tagTitle': 'Marcar como tag (#)',
    'common.inputTagTitle': 'Marcar input como tag (#)',
    'common.inputTagHint': 'Marque # se o input for uma tag.',
    'common.itemOrTag': 'mod:item_id ou tag',
    'common.delIngredient': 'Remover ingrediente',
    'common.errOutput': 'Informe o output.',
    'common.errInput': 'Informe o input.',
    'common.errIngredients': 'Adicione ao menos um ingrediente.',
    'common.errOneOutput': 'Adicione ao menos um output com item.',
    'common.results': 'Resultados',
    'common.addOutput': '+ Adicionar output',

    'compacting.label': 'Compacting',
    'compacting.title': 'Receita Compacting',
    'compacting.accent': '(Create)',
    'compacting.desc': 'Gera <code>event.recipes.create.compacting</code> com ingredientes e calor.',
    'compacting.generate': 'Gerar Compacting',

    'splashing.label': 'Splashing',
    'splashing.title': 'Receita Splashing',
    'splashing.accent': '(Create)',
    'splashing.desc': 'Gera <code>event.recipes.create.splashing</code> (fan com água).',
    'splashing.generate': 'Gerar Splashing',

    'haunting.label': 'Haunting',
    'haunting.title': 'Receita Haunting',
    'haunting.accent': '(Create)',
    'haunting.desc': 'Gera <code>event.recipes.create.haunting</code> (fan com soul fire).',
    'haunting.generate': 'Gerar Haunting',

    'shapeless.label': 'Shapeless',
    'shapeless.title': 'Receita Shapeless',
    'shapeless.accent': '(Bancada)',
    'shapeless.desc': 'Gera uma receita <code>event.shapeless</code> (sem forma).',
    'shapeless.generate': 'Gerar Shapeless',

    'stonecutting.label': 'Stonecutting',
    'stonecutting.title': 'Receita Stonecutting',
    'stonecutting.desc': 'Gera <code>event.stonecutting</code> (bancada de pedra).',
    'stonecutting.generate': 'Gerar Stonecutting',

    'blasting.label': 'Blasting/Smoking/Campfire',
    'blasting.title': 'Blasting / Smoking / Campfire',
    'blasting.desc': 'Gera <code>event.blasting</code>, <code>event.smoking</code> ou <code>event.campfireCooking</code>.',
    'blasting.type': 'Tipo',
    'blasting.generate': 'Gerar receita',

    'smithing.label': 'Smithing',
    'smithing.title': 'Receita Smithing',
    'smithing.desc': 'Gera <code>event.smithing</code> (mesa de ferraria).',
    'smithing.template': 'Template',
    'smithing.base': 'Item base',
    'smithing.addition': 'Item de adição',
    'smithing.out': 'Resultado',
    'smithing.generate': 'Gerar Smithing',
    'smithing.err': 'Preencha resultado, template, base e adição.',

    'milling.label': 'Milling',
    'milling.title': 'Receita Milling',
    'milling.accent': '(Create)',
    'milling.desc': 'Gera <code>event.recipes.create.milling</code> com múltiplos outputs.',
    'milling.generate': 'Gerar Milling',

    'cutting.label': 'Cutting',
    'cutting.title': 'Receita Cutting',
    'cutting.accent': '(Create)',
    'cutting.desc': 'Gera <code>event.recipes.create.cutting</code> (serra).',
    'cutting.generate': 'Gerar Cutting',

    'filling.label': 'Filling',
    'filling.title': 'Receita Filling',
    'filling.accent': '(Create)',
    'filling.desc': 'Gera <code>event.recipes.create.filling</code> (item + fluido).',
    'filling.fluid': 'Fluido',
    'filling.mb': 'Quantidade (mB)',
    'filling.generate': 'Gerar Filling',
    'filling.err': 'Preencha output, input e fluido.',

    'mechanicalCrafting.title': 'Receita Mechanical Crafting',
    'mechanicalCrafting.accent': '(Create)',
    'mechanicalCrafting.desc': 'Gera <code>event.recipes.create.mechanical_crafting</code> com grade de até 9×9 (Mechanical Crafter).',
    'mechanicalCrafting.width': 'Largura',
    'mechanicalCrafting.height': 'Altura',
    'mechanicalCrafting.grid': 'Grade',
    'mechanicalCrafting.gridHint': 'Escolha a letra na lista de chaves e clique nos slots. Clique de novo no slot, ou use o botão direito, para apagar.',
    'mechanicalCrafting.outside': 'Slots preenchidos fora do tamanho atual: {n}. Eles não entram na receita, mas continuam guardados: aumente a grade para vê-los de novo.',
    'mechanicalCrafting.pick': 'Usar {key} na grade',
    'mechanicalCrafting.mirrored': 'Aceitar versão espelhada (accept_mirrored)',
    'mechanicalCrafting.mirroredHint': 'Desmarque para aceitar só o desenho exato da grade.',
    'mechanicalCrafting.generate': 'Gerar Mechanical Crafting',
    'mechanicalCrafting.errGrid': 'Preencha ao menos um slot da grade.',

    'emptying.title': 'Receita Item Drain: Drenagem / Draining',
    'emptying.accent': '(Create)',
    'emptying.desc': 'Tira o fluido de um item no Item Drain. O tipo no Create é <code>create:emptying</code>; não existe <code>create:draining</code>.',
    'emptying.in': 'Item a drenar',
    'emptying.fluid': 'Fluido extraído',
    'emptying.mbHint': 'O tanque do Item Drain comporta 1500 mB. Acima disso, o item fica parado no bloco.',
    'emptying.out': 'Item devolvido (opcional)',
    'emptying.generate': 'Gerar Item Drain',
    'emptying.err': 'Preencha o item a drenar, o fluido e a quantidade.',

    'sandpaper.label': 'Sandpaper',
    'sandpaper.title': 'Receita Sandpaper Polishing',
    'sandpaper.accent': '(Create)',
    'sandpaper.desc': 'Gera <code>event.recipes.create.sandpaper_polishing</code>.',
    'sandpaper.generate': 'Gerar Sandpaper',

    'itemApplication.label': 'Item Application',
    'itemApplication.title': 'Receita Item Application',
    'itemApplication.accent': '(Create)',
    'itemApplication.desc': 'Gera <code>event.recipes.create.item_application</code> (aplicar item em bloco).',
    'itemApplication.base': 'Bloco/item base',
    'itemApplication.tool': 'Item aplicado',
    'itemApplication.out': 'Resultado',
    'itemApplication.generate': 'Gerar Item Application',
    'itemApplication.err': 'Preencha base, item aplicado e resultado.',

    'shaped.label': 'Shaped',
    'shaped.title': 'Receita Crafting Table',
    'shaped.accent': '(Vanilla)',
    'shaped.desc': 'Gere receitas <code>event.shaped</code> ou <code>event.shapeless</code> na mesma tela.',
    'shaped.type': 'Tipo de receita',
    'shaped.shaped': 'Com forma (shaped)',
    'shaped.shapeless': 'Sem forma (shapeless)',
    'shaped.out': 'Output (item)',
    'shaped.grid': 'Grade de crafting',
    'shaped.keys': 'Chaves (itens)',
    'shaped.moreTitle': 'Expandir para A-H',
    'shaped.more': 'Mais opções (A-H)',
    'shaped.generate': 'Gerar receita',
    'shaped.clear': 'Limpar grade',
    'shaped.slot': 'Slot {r},{c}',
    'shaped.errOut': 'Informe o item de output.',
    'shaped.errKeys': 'Defina o item para: {keys}.',

    'furnace.label': 'Fornalha',
    'furnace.title': 'Receita de Fornalha',
    'furnace.desc': 'Gera uma receita <code>event.smelting</code> (fornalha).',
    'furnace.in': 'Input (item de entrada)',
    'furnace.out': 'Output (resultado)',
    'furnace.generate': 'Gerar Fornalha',

    'mixer.label': 'Mixer',
    'mixer.title': 'Receita Mixer',
    'mixer.accent': '(Create)',
    'mixer.desc': 'Mistura no Basin/Mixer do Create. Suporta tags, múltiplos ingredientes e calor.',
    'mixer.ingredients': 'Ingredientes',
    'mixer.add': '+ Adicionar ingrediente',
    'mixer.heat': 'Requisito de calor',
    'mixer.heatNone': 'Nenhum (none)',
    'mixer.heatHeated': 'Heated (aquecido)',
    'mixer.heatSuperheated': 'Superheated (superaquecido)',
    'mixer.heatHint': '"none" não adiciona modificador.',
    'mixer.generate': 'Gerar Mixer',
    'mixer.tagTitle': 'Marcar como tag (#)',
    'mixer.placeholder': 'mod:item_id ou tag',
    'mixer.delAria': 'Remover ingrediente',
    'mixer.errOut': 'Informe o output.',
    'mixer.errIng': 'Adicione ao menos um ingrediente.',

    'crusher.label': 'Crusher',
    'crusher.title': 'Receita Crusher',
    'crusher.accent': '(Create)',
    'crusher.desc': 'Gera <code>event.recipes.create.crushing</code> com múltiplos outputs (principais e secundários).',
    'crusher.tagTitle': 'Marcar input como tag (#)',
    'crusher.tagHint': 'Marque # se o input for uma tag (ex.: forge:ores/iron).',
    'crusher.primary': 'Resultados principais',
    'crusher.addPrimary': '+ Adicionar output principal',
    'crusher.secondary': 'Resultados secundários',
    'crusher.optional': '(opcional)',
    'crusher.addSecondary': '+ Adicionar output secundário',
    'crusher.generate': 'Gerar Crusher',
    'crusher.cardPrimary': 'Resultado principal',
    'crusher.cardSecondary': 'Resultado secundário',
    'crusher.required': '(obrigatório ao menos 1)',
    'crusher.chanceNote': 'chance 0.0 - 1.0',
    'crusher.errKeep': 'Mantenha ao menos 1 output principal.',
    'crusher.errIn': 'Informe o input.',
    'crusher.errPrimary': 'Adicione ao menos um output principal com item.',

    'deployer.label': 'Deployer',
    'deployer.title': 'Receita Deployer',
    'deployer.accent': '(Create)',
    'deployer.desc': 'Gera <code>event.recipes.create.deploying</code>. Opcionalmente mantém o item da mão.',
    'deployer.in': 'Item base (o que recebe a ação)',
    'deployer.tool': 'Ferramenta / item aplicado',
    'deployer.out': 'Resultado',
    'deployer.keep': 'Manter ferramenta (<code style="font-family:var(--mono);font-size:11px;color:#d8c59a;">keepHeldItem</code>)',
    'deployer.generate': 'Gerar Deployer',
    'deployer.err': 'Preencha item base, ferramenta e resultado.',

    'pressing.label': 'Pressing',
    'pressing.title': 'Receita Pressing',
    'pressing.accent': '(Create)',
    'pressing.desc': 'Gera <code>event.recipes.create.pressing</code> (prensa mecânica).',
    'pressing.tagTitle': 'Marcar input como tag (#)',
    'pressing.tagHint': 'Marque # se o input for uma tag.',
    'pressing.generate': 'Gerar Pressing',

    'sequenced.label': 'Sequenced',
    'sequenced.title': 'Sequenced Assembly',
    'sequenced.accent': '(Create)',
    'sequenced.desc': 'Monta uma receita <code>create.sequenced_assembly</code> com passos ordenados e loops.',
    'sequenced.out': 'Output final',
    'sequenced.trans': 'Item transicional (transitionalItem)',
    'sequenced.in': 'Input (item base)',
    'sequenced.loops': 'Loops',
    'sequenced.failToggle': 'Habilitar chance de falha (item de sucata)',
    'sequenced.failTitle': 'Configuração de falha',
    'sequenced.successChance': 'Chance sucesso',
    'sequenced.junk': 'Item de falha (junk)',
    'sequenced.failHint': 'O output vira <code style="font-family:var(--mono);font-size:11px;">Item.of(out).withChance(x), \'junk\'</code>.',
    'sequenced.steps': 'Passos da sequência',
    'sequenced.addStep': '+ Adicionar passo',
    'sequenced.fieldsTitle': '<strong style="color:#c5cfca;">Campos por passo:</strong>',
    'sequenced.fields': 'Deploying = item aplicado &middot; Filling = fluido (ex.: <code>minecraft:water</code>, 250mB por padrão) &middot; Energizing = energia (número) &middot; Pressing/Cutting = o valor é ignorado.',
    'sequenced.generate': 'Gerar Sequenced Assembly',
    'sequenced.stepPlaceholder': 'item / fluido / energia',
    'sequenced.delStepTitle': 'Remover passo',
    'sequenced.err': 'Preencha output, transicional e input.',
    'sequenced.errStep': 'Adicione ao menos um passo.',

    'remove.label': 'Remover',
    'remove.title': 'Remover Receita',
    'remove.desc': 'Gera o código para remover receitas por ID, output, input, tipo ou mod.',
    'remove.badge': 'Utilitário',
    'remove.id': 'ID da receita',
    'remove.example': 'Exemplo: <code style="font-family:var(--mono);font-size:11px;">minecraft:iron_ingot_from_blasting</code>',
    'remove.note': 'Preencha um ou mais campos: a receita só é removida se atender a <strong>todos</strong>. Isso gera <code>event.remove({ ... })</code>, para usar dentro do bloco <code>ServerEvents.recipes</code>.',
    'remove.generate': 'Gerar Remoção',
    'remove.err': 'Preencha ao menos um filtro: sem filtro, todas as receitas seriam removidas.',

    'filter.output': 'Output da receita',
    'filter.input': 'Input da receita',
    'filter.type': 'Tipo da receita',
    'filter.typeHint': 'Exemplo: minecraft:smelting',
    'filter.mod': 'Mod',
    'filter.modHint': 'Namespace do ID da receita. Exemplo: create',
    'filter.tagHint': 'Marque # para usar uma tag.',
    'validation.modId': 'Mod inválido: use só o namespace em minúsculas, ex.: create.',

    'replace.title': 'Substituir Input/Output',
    'replace.desc': 'Troca um item ou tag em várias receitas de uma vez com <code>event.replaceInput</code> ou <code>event.replaceOutput</code>.',
    'replace.mode': 'O que trocar',
    'replace.modeInput': 'Inputs (replaceInput)',
    'replace.modeOutput': 'Outputs (replaceOutput)',
    'replace.find': 'Procurar',
    'replace.findInputHint': 'Marque # para uma tag. Um item também encontra ingredientes em tag que o contêm: <code>minecraft:oak_planks</code> troca <code>#minecraft:planks</code>.',
    'replace.findOutputHint': 'Marque # para encontrar qualquer item da tag.',
    'replace.with': 'Trocar por',
    'replace.withOutputHint': 'Precisa ser um item: um output não pode ser uma tag. A quantidade original é mantida.',
    'replace.filters': 'Em quais receitas (opcional)',
    'replace.warning': 'Sem filtro, a troca vale para <strong>todas as receitas do modpack</strong> que tenham o item procurado.',
    'replace.note': 'Com mais de um filtro, a receita precisa atender a <strong>todos</strong>. Tipos de receita que o KubeJS não conhece não são alterados, nem as receitas criadas no seu próprio script.',
    'replace.generate': 'Gerar Substituição',
    'replace.err': 'Informe o item procurado e o substituto.',
    'replace.errOutputTag': 'O substituto de um output precisa ser um item, não uma tag.',

    /* ForgeWeave */
    'nav.fw.section': 'ForgeWeave',
    'nav.util.section': 'Utilitário',
    'nav.fwMelting.label': 'Fusão', 'nav.fwMelting.hint': 'ForgeWeave',
    'nav.fwCasting.label': 'Fundição', 'nav.fwCasting.hint': 'ForgeWeave',
    'nav.fwAlloy.label': 'Ligas', 'nav.fwAlloy.hint': 'ForgeWeave',
    'nav.fwFuel.label': 'Combustível', 'nav.fwFuel.hint': 'ForgeWeave',
    'nav.fwEntityMelting.label': 'Entidades', 'nav.fwEntityMelting.hint': 'ForgeWeave',
    'nav.fwCoreTransform.label': 'Núcleos', 'nav.fwCoreTransform.hint': 'ForgeWeave',
    'nav.fwModifier.label': 'Modificadores', 'nav.fwModifier.hint': 'ForgeWeave',
    'nav.fwEmbossing.label': 'Gravação', 'nav.fwEmbossing.hint': 'ForgeWeave',
    'nav.fwWorktable.label': 'Bancada mod.', 'nav.fwWorktable.hint': 'ForgeWeave',
    'common.forgeweave': 'ForgeWeave',
    'validation.idList': 'IDs inválidos: use mod:item_id separados por vírgula.',
    'validation.int': 'Informe um número inteiro válido.',
    'validation.nonNegativeInt': 'Informe um inteiro maior ou igual a 0.',
    'fw.id': 'ID da receita',
    'fw.idPlaceholder': 'mypack:minha_receita',
    'fw.errFields': 'Preencha os campos obrigatórios.',
    'fw.tagTitle': 'Marcar como tag (#)',
    'fw.tagHint': 'Marque # para usar uma tag de item.',
    'fw.fluid': 'Fluido',
    'fw.mb': 'Quantidade (mB)',
    'fw.optional': '(opcional)',
    'fw.intOptional': 'Inteiro (opcional)',
    'fw.item': 'Item',
    'fw.ingredient': 'Ingrediente',
    'fw.registerHint': 'Use <code>ServerEvents.registry</code> com <code>event.createFromJson</code> (registro ForgeWeave).',
    'fw.melting.title': 'Receita de Fusão',
    'fw.melting.accent': '(ForgeWeave)',
    'fw.melting.desc': 'Gera <code>event.createFromJson</code> em <code>ServerEvents.registry(\'forgeweave:melting_recipe\')</code>.',
    'fw.melting.generate': 'Gerar Fusão',
    'fw.melting.in': 'Input (item de entrada)',
    'fw.melting.temp': 'Temperatura (opcional)',
    'fw.melting.yield': 'Bônus de minério (opcional)',
    'fw.melting.yieldNone': 'Nenhum',
    'fw.melting.yieldOre': 'Minério (ore)',
    'fw.melting.yieldProcessed': 'Minério processado (processed_ore)',
    'fw.melting.yieldHint': 'Escala o rendimento conforme o tier do núcleo (mutuamente exclusivos).',
    'fw.melting.bpFluid': 'Subproduto: fluido (opcional)',
    'fw.melting.bpAmount': 'Subproduto: quantidade mB (opcional)',
    'fw.melting.errBp': 'Preencha fluido e quantidade do subproduto.',
    'fw.casting.title': 'Receita de Fundição',
    'fw.casting.accent': '(ForgeWeave)',
    'fw.casting.desc': 'Gera <code>event.createFromJson</code> em <code>ServerEvents.registry(\'forgeweave:casting_recipe\')</code>.',
    'fw.casting.generate': 'Gerar Fundição',
    'fw.casting.station': 'Estação',
    'fw.casting.table': 'Mesa de fundição (table)',
    'fw.casting.basin': 'Bacia de fundição (basin)',
    'fw.casting.cast': 'Molde / cast (opcional)',
    'fw.casting.castHint': 'Vazio exige bloco vazio (fundição em bacia).',
    'fw.casting.fluid': 'Fluido (opcional)',
    'fw.casting.fluidHint': 'Vazio aceita qualquer fluido derramado (ex.: encher balde).',
    'fw.casting.result': 'Resultado (item)',
    'fw.casting.resultTags': 'Resultado por tag comum (opcional)',
    'fw.casting.resultTagsHint': 'Tags separadas por vírgula (substitui o item acima).',
    'fw.casting.prefer': 'Preferir mods (opcional)',
    'fw.casting.preferHint': 'IDs de mods separados por vírgula.',
    'fw.casting.time': 'Tempo de resfriamento em ticks (opcional)',
    'fw.casting.consumes': 'Consumir molde (consumes_cast)',
    'fw.casting.resultInInput': 'Resultado no slot de entrada (result_in_input)',
    'fw.casting.priority': 'Prioridade (opcional)',
    'fw.casting.errResult': 'Informe o resultado (item ou tag comum).',
    'fw.alloy.title': 'Receita de Liga',
    'fw.alloy.accent': '(ForgeWeave)',
    'fw.alloy.desc': 'Gera <code>event.createFromJson</code> em <code>ServerEvents.registry(\'forgeweave:alloy_recipe\')</code>.',
    'fw.alloy.generate': 'Gerar Liga',
    'fw.alloy.inputs': 'Fluidos de entrada (mínimo 2)',
    'fw.alloy.addInput': '+ Adicionar fluido',
    'fw.alloy.resultFluid': 'Fluido resultante',
    'fw.alloy.resultAmount': 'Quantidade resultante (mB)',
    'fw.alloy.priority': 'Prioridade (opcional)',
    'fw.alloy.errInputs': 'Adicione ao menos 2 fluidos de entrada.',
    'fw.alloy.errSameFluid': 'O fluido resultante não pode ser um dos inputs.',
    'fw.fuel.title': 'Combustível da Fornalha',
    'fw.fuel.accent': '(ForgeWeave)',
    'fw.fuel.desc': 'Gera <code>event.createFromJson</code> em <code>ServerEvents.registry(\'forgeweave:smeltery_fuel\')</code>.',
    'fw.fuel.generate': 'Gerar Combustível',
    'fw.fuel.duration': 'Duração (ticks de fusão)',
    'fw.fuel.durationHint': 'Ciclos de heatItems, não ticks reais.',
    'fw.fuel.temp': 'Temperatura (opcional)',
    'fw.entity.title': 'Fusão de Entidades',
    'fw.entity.accent': '(ForgeWeave)',
    'fw.entity.desc': 'Gera <code>event.createFromJson</code> em <code>ServerEvents.registry(\'forgeweave:entity_melting_recipe\')</code>.',
    'fw.entity.generate': 'Gerar Fusão de Entidades',
    'fw.entity.entities': 'Entidades (separadas por vírgula)',
    'fw.entity.entitiesHint': 'Ex.: minecraft:blaze, minecraft:magma_cube',
    'fw.entity.errEntities': 'Informe ao menos uma entidade.',
    'fw.core.title': 'Transformação de Núcleo',
    'fw.core.accent': '(ForgeWeave)',
    'fw.core.desc': 'Gera <code>event.createFromJson</code> em <code>ServerEvents.registry(\'forgeweave:core_transform_recipe\')</code>.',
    'fw.core.generate': 'Gerar Transformação de Núcleo',
    'fw.core.from': 'Bloco de origem',
    'fw.core.to': 'Bloco de destino',
    'fw.modifier.title': 'Receita de Modificador',
    'fw.modifier.accent': '(ForgeWeave)',
    'fw.modifier.desc': 'Gera <code>event.createFromJson</code> em <code>ServerEvents.registry(\'forgeweave:modifier_recipe\')</code>.',
    'fw.modifier.generate': 'Gerar Modificador',
    'fw.modifier.modifier': 'ID do modificador',
    'fw.modifier.reagents': 'Reagentes',
    'fw.modifier.addReagent': '+ Adicionar reagente',
    'fw.modifier.units': 'Unidades',
    'fw.modifier.cost': 'Custo por aplicação (opcional)',
    'fw.modifier.maxLevel': 'Nível máximo',
    'fw.modifier.costPerLevel': 'Custos por nível (opcional)',
    'fw.modifier.costPerLevelHint': 'Inteiros separados por vírgula.',
    'fw.modifier.requireAll': 'Exigir todos os reagentes (require_all_reagents)',
    'fw.modifier.errReagents': 'Adicione ao menos um reagente.',
    'fw.embossing.title': 'Receita de Gravação',
    'fw.embossing.accent': '(ForgeWeave)',
    'fw.embossing.desc': 'Gera <code>event.createFromJson</code> em <code>ServerEvents.registry(\'forgeweave:embossing_recipe\')</code>.',
    'fw.embossing.generate': 'Gerar Gravação',
    'fw.embossing.reagents': 'Reagentes',
    'fw.embossing.addReagent': '+ Adicionar reagente',
    'fw.embossing.errReagents': 'Adicione ao menos um reagente.',
    'fw.worktable.title': 'Bancada de Modificadores',
    'fw.worktable.accent': '(ForgeWeave)',
    'fw.worktable.desc': 'Gera <code>event.createFromJson</code> em <code>ServerEvents.registry(\'forgeweave:worktable_recipe\')</code>.',
    'fw.worktable.generate': 'Gerar Bancada',
    'fw.worktable.kind': 'Ação (kind)',
    'fw.worktable.kindRemove': 'Remover modificador (remove)',
    'fw.worktable.kindSort': 'Reordenar modificadores (sort)',
    'fw.worktable.kindHide': 'Ocultar overlay (hide_visuals)',
    'fw.worktable.kindShow': 'Mostrar overlay (show_visuals)',
    'fw.worktable.input': 'Item de entrada',
    'fw.worktable.leftovers': 'Itens devolvidos (leftovers, opcional)',
    'fw.worktable.addLeftover': '+ Adicionar item devolvido',

    /* Mekanism */
    'nav.mek.section': 'Mekanism',
    'nav.mekEnriching.label': 'Enriching', 'nav.mekEnriching.hint': 'Mekanism',
    'nav.mekCrushing.label': 'Crushing', 'nav.mekCrushing.hint': 'Mekanism',
    'nav.mekSmelting.label': 'Smelting', 'nav.mekSmelting.hint': 'Mekanism',
    'nav.mekCombining.label': 'Combining', 'nav.mekCombining.hint': 'Mekanism',
    'nav.mekCompressing.label': 'Compressing', 'nav.mekCompressing.hint': 'Mekanism',
    'nav.mekPurifying.label': 'Purifying', 'nav.mekPurifying.hint': 'Mekanism',
    'nav.mekInjecting.label': 'Injecting', 'nav.mekInjecting.hint': 'Mekanism',
    'nav.mekInfuser.label': 'Infuser', 'nav.mekInfuser.hint': 'Mekanism',
    'nav.mekSawing.label': 'Sawmill', 'nav.mekSawing.hint': 'Mekanism',
    'mekanism.accent': '(Mekanism)',
    'mek.inputQty': 'Qtd. do input',
    'mek.chemical': 'Químico',
    'mek.chemicalAmount': 'Quantidade do químico (mB)',
    'mek.perTick': 'Consumo por tick (per_tick_usage)',
    'mek.mainInput': 'Input principal',
    'mek.extraInput': 'Input extra',
    'mek.mainOutput': 'Output principal',
    'mek.secondaryOutput': 'Output secundário (opcional)',
    'mek.secondaryChance': 'Chance do secundário (0–1)',
    'mek.errChemical': 'Informe o químico e a quantidade.',
    'mek.chemicalTagHint': 'Marque # para usar uma tag de químico.',
    'mek.errOneOutput': 'Informe ao menos um output.',
    'mek.errSecondaryChance': 'Sem output principal, a chance deve ser menor que 1.',
    'mek.enriching.title': 'Enrichment Chamber',
    'mek.enriching.desc': 'Gera <code>event.recipes.mekanism.enriching</code>. Requer KubeJS Mekanism.',
    'mek.enriching.generate': 'Gerar Enriching',
    'mek.crushing.title': 'Crusher',
    'mek.crushing.desc': 'Gera <code>event.recipes.mekanism.crushing</code>. Requer KubeJS Mekanism.',
    'mek.crushing.generate': 'Gerar Crushing',
    'mek.smelting.title': 'Energized Smelter',
    'mek.smelting.desc': 'Gera <code>event.recipes.mekanism.smelting</code>. Requer KubeJS Mekanism.',
    'mek.smelting.generate': 'Gerar Smelting',
    'mek.combining.title': 'Combiner',
    'mek.combining.desc': 'Gera <code>event.recipes.mekanism.combining</code>. Requer KubeJS Mekanism.',
    'mek.combining.generate': 'Gerar Combining',
    'mek.compressing.title': 'Osmium Compressor',
    'mek.compressing.desc': 'Gera <code>event.recipes.mekanism.compressing</code> com item e químico. Requer KubeJS Mekanism.',
    'mek.compressing.generate': 'Gerar Compressing',
    'mek.purifying.title': 'Purification Chamber',
    'mek.purifying.desc': 'Gera <code>event.recipes.mekanism.purifying</code> com item e químico. Requer KubeJS Mekanism.',
    'mek.purifying.generate': 'Gerar Purifying',
    'mek.injecting.title': 'Chemical Injection Chamber',
    'mek.injecting.desc': 'Gera <code>event.recipes.mekanism.injecting</code> com item e químico. Requer KubeJS Mekanism.',
    'mek.injecting.generate': 'Gerar Injecting',
    'mek.infuser.title': 'Metallurgic Infuser',
    'mek.infuser.desc': 'Gera <code>event.recipes.mekanism.metallurgic_infusing</code>. Requer KubeJS Mekanism.',
    'mek.infuser.generate': 'Gerar Metallurgic Infusing',
    'mek.sawing.title': 'Precision Sawmill',
    'mek.sawing.desc': 'Gera <code>event.recipes.mekanism.sawing</code> com output principal e secundário opcional. Requer KubeJS Mekanism.',
    'mek.sawing.generate': 'Gerar Sawing',

    /* Applied Energistics 2 */
    'nav.ae2.section': 'Applied Energistics 2',
    'nav.aeCharger.label': 'Charger', 'nav.aeCharger.hint': 'AE2',
    'nav.aeInscriber.label': 'Inscriber', 'nav.aeInscriber.hint': 'AE2',
    'nav.aeTransform.label': 'Transform', 'nav.aeTransform.hint': 'AE2',
    'nav.aeEntropy.label': 'Entropy', 'nav.aeEntropy.hint': 'AE2',
    'nav.aeMatterCannon.label': 'Matter Cannon', 'nav.aeMatterCannon.hint': 'AE2',
    'ae2.accent': '(AE2)',
    'ae2.mode': 'Modo',
    'ae2.modePress': 'Pressionar (press)',
    'ae2.modeInscribe': 'Inscrever (inscribe)',
    'ae2.middle': 'Input central (middle)',
    'ae2.top': 'Input superior (top, opcional)',
    'ae2.bottom': 'Input inferior (bottom, opcional)',
    'ae2.circumstance': 'Condição (circumstance)',
    'ae2.fluid': 'Fluido',
    'ae2.explosion': 'Explosão',
    'ae2.fluidTag': 'Tag de fluido',
    'ae2.fluidTagHint': 'O JSON nativo do AE2 usa uma tag de fluido, ex.: minecraft:water.',
    'ae2.inputType': 'Tipo do input',
    'ae2.outputType': 'Tipo do output',
    'ae2.block': 'Bloco',
    'ae2.drops': 'Drops de itens',
    'ae2.inputId': 'Bloco ou fluido de entrada',
    'ae2.outputId': 'Bloco ou fluido de saída',
    'ae2.dropItem': 'Item dropado',
    'ae2.ammo': 'Munição (item ou tag)',
    'ae2.weight': 'Peso da munição',
    'ae2.errFields': 'Preencha os campos obrigatórios.',
    'ae2.charger.title': 'Charger',
    'ae2.charger.desc': 'Gera o JSON nativo <code>ae2:charger</code> com <code>event.custom</code>, sem addon extra.',
    'ae2.charger.generate': 'Gerar Charger',
    'ae2.inscriber.title': 'Inscriber',
    'ae2.inscriber.desc': 'Gera o JSON nativo <code>ae2:inscriber</code> com <code>event.custom</code>, sem addon extra.',
    'ae2.inscriber.generate': 'Gerar Inscriber',
    'ae2.transform.title': 'In-world Transformation',
    'ae2.transform.desc': 'Gera o JSON nativo <code>ae2:transform</code> com <code>event.custom</code>, sem addon extra.',
    'ae2.transform.generate': 'Gerar Transform',
    'ae2.entropy.title': 'Entropy Manipulator',
    'ae2.entropy.desc': 'Gera o JSON nativo <code>ae2:entropy</code> para blocos, fluidos ou drops, sem addon extra.',
    'ae2.entropy.generate': 'Gerar Entropy',
    'ae2.matterCannon.title': 'Matter Cannon Ammo',
    'ae2.matterCannon.desc': 'Gera o JSON nativo <code>ae2:matter_cannon</code> com <code>event.custom</code>, sem addon extra.',
    'ae2.matterCannon.generate': 'Gerar Matter Cannon',

    /* Sidebar search / favorites */
    'nav.search': 'Buscar receitas...',
    'nav.searchLabel': 'Buscar tipos de receita',
    'nav.searchClear': 'Limpar busca',
    'nav.favorites': 'Favoritos',
    'nav.favorite': 'Favoritar',
    'nav.unfavorite': 'Desfavoritar',
    'nav.emptySearch': 'Nenhuma aba encontrada.',
    'nav.emptyFavorites': 'Nenhum favorito ainda. Use a estrela ao lado de uma aba.',
    'nav.collapse': 'Recolher categoria',
    'nav.expand': 'Expandir categoria',

    /* Mekanism chemical machines */
    'nav.mekChemicalInfusing.label': 'Chemical Infuser', 'nav.mekChemicalInfusing.hint': 'Mekanism',
    'nav.mekOxidizing.label': 'Oxidizer', 'nav.mekOxidizing.hint': 'Mekanism',
    'nav.mekDissolution.label': 'Dissolution', 'nav.mekDissolution.hint': 'Mekanism',
    'nav.mekWashing.label': 'Washer', 'nav.mekWashing.hint': 'Mekanism',
    'nav.mekCrystallizing.label': 'Crystallizer', 'nav.mekCrystallizing.hint': 'Mekanism',
    'nav.mekReaction.label': 'Reaction (PRC)', 'nav.mekReaction.hint': 'Mekanism',
    'nav.mekRotary.label': 'Rotary', 'nav.mekRotary.hint': 'Mekanism',
    'nav.mekSeparating.label': 'Separator', 'nav.mekSeparating.hint': 'Mekanism',
    'nav.mekCentrifuging.label': 'Centrifuge', 'nav.mekCentrifuging.hint': 'Mekanism',
    'nav.mekEvaporating.label': 'Evaporation', 'nav.mekEvaporating.hint': 'Mekanism',
    'mek.chemicalOutput': 'Químico de saída',
    'mek.chemicalOutputOptional': 'Output químico (opcional)',
    'mek.fluidInput': 'Fluido de entrada',
    'mek.fluidOutput': 'Fluido de saída',
    'mek.fluidAmount': 'Quantidade de fluido (mB)',
    'mek.fluidTagHint': 'Marque # para usar uma tag de fluido.',
    'mek.leftInput': 'Químico esquerdo',
    'mek.rightInput': 'Químico direito',
    'mek.leftOutput': 'Output esquerdo',
    'mek.rightOutput': 'Output direito',
    'mek.itemOutputOptional': 'Output de item (opcional)',
    'mek.duration': 'Duração (ticks)',
    'mek.energyRequired': 'Energia extra por tick em J (opcional)',
    'mek.energyMultiplier': 'Multiplicador de energia (opcional)',
    'mek.rotaryMode': 'Direção da conversão',
    'mek.rotaryBoth': 'Fluido ⇄ químico (ambas)',
    'mek.rotaryFluidToChemical': 'Fluido → químico',
    'mek.rotaryChemicalToFluid': 'Químico → fluido',
    'mek.errOneReactionOutput': 'Informe ao menos um output (item ou químico).',
    'mek.chemicalInfusing.title': 'Chemical Infuser',
    'mek.chemicalInfusing.desc': 'Combina dois químicos com <code>event.recipes.mekanism.chemical_infusing</code>. Requer KubeJS Mekanism.',
    'mek.chemicalInfusing.generate': 'Gerar Chemical Infusing',
    'mek.oxidizing.title': 'Chemical Oxidizer',
    'mek.oxidizing.desc': 'Transforma item em químico com <code>event.recipes.mekanism.oxidizing</code>. Requer KubeJS Mekanism.',
    'mek.oxidizing.generate': 'Gerar Oxidizing',
    'mek.dissolution.title': 'Chemical Dissolution Chamber',
    'mek.dissolution.desc': 'Gera <code>event.recipes.mekanism.dissolution</code> com item e químico. Requer KubeJS Mekanism.',
    'mek.dissolution.generate': 'Gerar Dissolution',
    'mek.washing.title': 'Chemical Washer',
    'mek.washing.desc': 'Gera <code>event.recipes.mekanism.washing</code> com fluido e químico. Requer KubeJS Mekanism.',
    'mek.washing.generate': 'Gerar Washing',
    'mek.crystallizing.title': 'Chemical Crystallizer',
    'mek.crystallizing.desc': 'Transforma químico em item com <code>event.recipes.mekanism.crystallizing</code>. Requer KubeJS Mekanism.',
    'mek.crystallizing.generate': 'Gerar Crystallizing',
    'mek.reaction.title': 'Pressurized Reaction Chamber',
    'mek.reaction.desc': 'Gera o JSON nativo <code>mekanism:reaction</code> com outputs opcionais, duração e energia.',
    'mek.reaction.generate': 'Gerar Reaction',
    'mek.rotary.title': 'Rotary Condensentrator',
    'mek.rotary.desc': 'Gera o JSON nativo <code>mekanism:rotary</code> com uma ou ambas as direções de conversão.',
    'mek.rotary.generate': 'Gerar Rotary',
    'mek.separating.title': 'Electrolytic Separator',
    'mek.separating.desc': 'Separa fluido em dois químicos com <code>event.recipes.mekanism.separating</code>. Requer KubeJS Mekanism.',
    'mek.separating.generate': 'Gerar Separating',
    'mek.centrifuging.title': 'Isotopic Centrifuge',
    'mek.centrifuging.desc': 'Transforma um químico em outro com <code>event.recipes.mekanism.centrifuging</code>. Requer KubeJS Mekanism.',
    'mek.centrifuging.generate': 'Gerar Centrifuging',
    'mek.evaporating.title': 'Thermal Evaporation Plant',
    'mek.evaporating.desc': 'Transforma um fluido em outro com <code>event.recipes.mekanism.evaporating</code>. Requer KubeJS Mekanism.',
    'mek.evaporating.generate': 'Gerar Evaporating'
  },
  en: {
    'brand.sub': 'Recipe generator',
    'nav.aria': 'Recipe types',
    'nav.vanilla.section': 'Vanilla',
    'nav.create.section': 'Create',
    'nav.shaped.label': 'Crafting Table', 'nav.shaped.hint': 'Vanilla',
    'nav.furnace.label': 'Furnace', 'nav.furnace.hint': 'Smelting',
    'nav.mixer.label': 'Mixer', 'nav.mixer.hint': 'Create',
    'nav.crusher.label': 'Crusher', 'nav.crusher.hint': 'Create',
    'nav.deployer.label': 'Deployer', 'nav.deployer.hint': 'Create',
    'nav.pressing.label': 'Pressing', 'nav.pressing.hint': 'Create',
    'nav.sequenced.label': 'Sequenced', 'nav.sequenced.hint': 'Assembly',
    'nav.remove.label': 'Remove', 'nav.remove.hint': 'Recipe',
    'nav.replace.label': 'Replace', 'nav.replace.hint': 'Input/Output',
    'topbar.eyebrow': 'KubeJS recipe builder',
    'panel.config': 'Configuration',
    'panel.output': 'Generated code',
    'btn.copy': 'Copy',
    'btn.copyTitle': 'Copy code',
    'lang.label': 'Language',
    'output.placeholder': '// Fill in the fields and click "Generate" to see the code here.',
    'toast.copied': 'Code copied!',
    'toast.copyOk': 'Code copied successfully!',
    'toast.nothing': 'Nothing to copy.',
    'toast.copyFail': 'Could not copy automatically.',
    'toast.generateFirst': 'Generate code first.',
    'toast.historyCleared': 'History cleared.',
    'toast.historyEmpty': 'No recipes in history.',
    'btn.example': 'Example',
    'btn.clear': 'Clear',
    'btn.up': 'Move up',
    'btn.down': 'Move down',
    'validation.id': 'Invalid ID: use the mod:item_id format (no spaces).',
    'validation.qty': 'Quantity must be an integer greater than or equal to 1.',
    'validation.chance': 'Chance must be a number between 0 and 1.',
    'validation.amount': 'Enter a valid number greater than 0.',
    'validation.required': 'Fill in this field.',
    'issue.error': 'Error:',
    'issue.warning': 'Warning:',
    'warn.pack': '{id} was not found in the loaded modpack.',
    'warn.vanilla': '{id} was not found in Minecraft {v}.',
    'warn.near': 'Did you mean {id}?',
    'warn.noItem': '{id} is a block that has no item.',
    'warn.kind': '{id} is {found}, but this field takes {wanted}.',
    'warn.a.item': 'an item',
    'warn.a.block': 'a block',
    'warn.a.fluid': 'a fluid',
    'warn.a.chemical': 'a chemical',
    'validation.amountNeeded': 'Enter the amount: the ID of this field is filled in.',
    'storage.failed': 'The browser did not allow saving. Free some space or export a backup before closing the page.',
    'script.title': 'Script',
    'script.add': 'Add to script',
    'script.copyAll': 'Copy all',
    'script.download': 'Download .js',
    'script.clear': 'Clear',
    'script.empty': 'No recipes added.',
    'script.added': 'Recipe added to script.',
    'script.duplicate': 'This recipe is already in the script.',
    'script.cleared': 'Script cleared.',
    'script.moveUp': 'Move up',
    'script.moveDown': 'Move down',
    'project.title': 'Projects',
    'project.open': 'Projects: switch, save and open',
    'project.default': 'My project',
    'project.new': 'New project',
    'project.name': 'Project name',
    'project.saveName': 'OK',
    'project.rename': 'Rename',
    'project.delete': 'Delete',
    'project.isOpen': 'Open',
    'project.recipes': '{n} recipe|{n} recipes',
    'project.openFile': 'Open file',
    'project.save': 'Save this project',
    'project.backup': 'Back up everything',
    'project.hint': 'Opening a file always creates a new project. It can be a saved project, a backup or a recipes.js downloaded here.',
    'project.saveTitle': 'Downloads a file with only the recipes and drafts of the open project',
    'project.backupTitle': 'Downloads a file with every project, the history, the favorites and the language',
    'project.confirmDelete': 'Delete "{name}" ({n})? This cannot be undone.',
    'project.deleted': 'Project deleted.',
    'project.fileSaved': 'Project saved to a file.',
    'project.backupSaved': 'Backup of everything saved to a file.',
    'project.opened': 'Opened as a new project: {name}, with {n}.',
    'project.openedMany': '{n} projects added. The ones you already had did not change.',
    'project.edited': 'The code in {file} was edited after it was downloaded. Those edits are not in the forms: only what was generated here came along.',
    'project.newer': '{file} was saved by a newer version of this site. Something may be missing.',
    'project.noForms': '{file} cannot be opened as forms. Only a recipes.js downloaded from this site keeps the form data.',
    'project.badFile': '{file} is not a valid project or backup.',
    'project.noRoom': 'The browser had no room to open {file}. Nothing was changed.',
    'project.shared': 'The backup also has history, favorites and language. Yours were not changed.',
    'project.sharedAdded': 'History and favorites added.',
    'project.twoTabs': 'This project is open in another tab. Both save to the same drafts: close one of them or open another project here.',
    'project.twoTabsShort': 'This project is open in another tab.',
    'project.otherPack': 'This project was made with the modpack {made}, and the loaded one is {loaded}. ID warnings are off.',
    'project.packUnnamed': 'unnamed',
    'project.deletedElsewhere': 'This project was deleted in another tab.',
    'project.found': 'The folder has scripts made on this site. Open one as a project to keep editing it:',
    'project.action.addShared': 'Add to mine and use the backup\'s language',
    'project.action.usePack': 'Use the loaded modpack in this project',
    'pack.title': 'Modpack',
    'pack.open': 'Load modpack items',
    'pack.intro': 'Load your modpack\'s mods to fill in fields by item name. Files are read in your browser and nothing is uploaded.',
    'pack.dropHint': 'Drop the instance folder or files here, or choose:',
    'pack.pickFolder': 'Choose folder',
    'pack.pickFiles': 'Choose .jar, .zip or .mrpack',
    'pack.cancel': 'Cancel',
    'pack.close': 'Close',
    'pack.empty': 'No modpack loaded. Suggestions only show vanilla.',
    'pack.phase.read': 'Reading mods: {done} of {total}',
    'pack.phase.download': 'Downloading mods: {done} of {total}',
    'pack.phase.icons': 'Creating icons: {done} of {total} (IDs are ready to use)',
    'pack.n.items': '{n} item|{n} items',
    'pack.n.blocks': '{n} block without item|{n} blocks without item',
    'pack.n.fluids': '{n} fluid|{n} fluids',
    'pack.n.chemicals': '{n} chemical|{n} chemicals',
    'pack.n.tags': '{n} tag|{n} tags',
    'pack.n.recipes': '{n} recipe|{n} recipes',
    'pack.noRecipes': 'This modpack was loaded before the site read recipe IDs. Load it again to see them in Remove and Replace.',
    'pack.icons': 'Icons: {n} of {total} ({size})',
    'pack.noIcons': 'No icons. Load the modpack again to create them.',
    'pack.otherTags': 'Common tags and tags for other mods',
    'pack.gameHint': 'To see vanilla icons and complete the mod ones, also choose the Minecraft {v} .jar. In the official launcher it is at .minecraft/versions/{v}/{v}.jar.',
    'pack.removeIcons': 'Remove icons',
    'pack.loaded': '{n} modpack items loaded.',
    'pack.removed': 'Modpack removed.',
    'pack.busy': 'Wait for the current import to finish.',
    'pack.cancelled': 'Import cancelled.',
    'pack.iconsCancelled': 'Icon creation cancelled. The IDs and names already loaded still work.',
    'pack.failed': 'The import failed. Try again or choose the mods folder.',
    'pack.noInflate': 'This browser cannot open .jar files. Update it or use a newer one.',
    'pack.dropFolder': 'The browser did not allow reading the dropped folder. Use the "Choose folder" button.',
    'pack.noJars': 'No .jar found. Choose the instance folder or the mods folder.',
    'pack.noIds': 'The .jar files were read, but none has items, fluids or tags.',
    'pack.curseforge': 'This CurseForge .zip only lists {n} mods, without their files. Install the modpack in your launcher and choose the instance folder.',
    'pack.mrpack': 'This .mrpack lists {n} mods to download, without their files. Download them here, or choose the installed instance folder.',
    'pack.download': 'Download {n} mods ({size})',
    'pack.problems': 'Files skipped because they could not be read: {n}.',
    'pack.problemsShow': 'Show files',
    'pack.problem.zip': 'is corrupt or incomplete',
    'pack.problem.json': 'has invalid JSON:',
    'pack.problem.download': 'could not be downloaded',
    'pack.notSaved': 'The browser did not allow saving the data. It lasts until you close or reload this page.',
    'pack.iconsDropped': 'There was no room to save the icons. IDs and names still work.',
    'pack.reimport': 'Vanilla icons are ready. Load the modpack again to complete the mod icons.',
    'ids.list': 'ID suggestions',
    'script.edit': 'Edit',
    'script.update': 'Update in script',
    'script.updated': 'Recipe updated in script.',
    'script.cancelEdit': 'Cancel edit',
    'script.editUnavailable': 'No saved form data to edit this recipe.',
    'history.title': 'History',
    'history.clear': 'Clear',
    'history.load': 'Load',
    'history.empty': 'No recipes generated yet.',
    'history.filter': 'Filter by type',
    'history.filterAll': 'All types',
    'history.filterEmpty': 'No recipes of this type.',
    'history.pin': 'Pin',
    'history.unpin': 'Unpin',
    'nav.compacting.label': 'Compacting', 'nav.compacting.hint': 'Create',
    'nav.splashing.label': 'Splashing', 'nav.splashing.hint': 'Fan',
    'nav.haunting.label': 'Haunting', 'nav.haunting.hint': 'Fan',
    'nav.itemApplication.label': 'Item Application', 'nav.itemApplication.hint': 'Create',
    'nav.shapeless.label': 'Shapeless', 'nav.shapeless.hint': 'Crafting',
    'nav.stonecutting.label': 'Stonecutting', 'nav.stonecutting.hint': 'Vanilla',
    'nav.blasting.label': 'Blasting/Smoking', 'nav.blasting.hint': 'Vanilla',
    'nav.smithing.label': 'Smithing', 'nav.smithing.hint': 'Vanilla',
    'nav.milling.label': 'Milling', 'nav.milling.hint': 'Create',
    'nav.cutting.label': 'Cutting', 'nav.cutting.hint': 'Create',
    'nav.filling.label': 'Filling', 'nav.filling.hint': 'Create',
    'nav.mechanicalCrafting.label': 'Mech. Crafting', 'nav.mechanicalCrafting.hint': 'Create',
    'nav.emptying.label': 'Item Drain', 'nav.emptying.hint': 'Emptying',
    'nav.sandpaper.label': 'Sandpaper', 'nav.sandpaper.hint': 'Create',
    'common.qty': 'Qty',
    'common.input': 'Input',
    'common.output': 'Output',
    'common.remove': 'Remove',
    'common.chance': 'Chance',
    'common.item': 'Item',
    'common.vanilla': 'Vanilla',
    'common.create': 'Create',
    'common.mekanism': 'Mekanism',
    'common.ae2': 'AE2',
    'common.inout': 'Fill in input and output.',
    'common.errFields': 'Fill in the required fields.',
    'common.ingredients': 'Ingredients',
    'common.addIngredient': '+ Add ingredient',
    'common.heat': 'Heat requirement',
    'common.heatNone': 'None (none)',
    'common.heatHeated': 'Heated',
    'common.heatSuperheated': 'Superheated',
    'common.heatHint': '"none" adds no modifier.',
    'common.tagTitle': 'Mark as tag (#)',
    'common.inputTagTitle': 'Mark input as tag (#)',
    'common.inputTagHint': 'Check # if the input is a tag.',
    'common.itemOrTag': 'mod:item_id or tag',
    'common.delIngredient': 'Remove ingredient',
    'common.errOutput': 'Enter the output.',
    'common.errInput': 'Enter the input.',
    'common.errIngredients': 'Add at least one ingredient.',
    'common.errOneOutput': 'Add at least one output with an item.',
    'common.results': 'Outputs',
    'common.addOutput': '+ Add output',

    'compacting.label': 'Compacting',
    'compacting.title': 'Compacting Recipe',
    'compacting.accent': '(Create)',
    'compacting.desc': 'Generates <code>event.recipes.create.compacting</code> with ingredients and heat.',
    'compacting.generate': 'Generate Compacting',

    'splashing.label': 'Splashing',
    'splashing.title': 'Splashing Recipe',
    'splashing.accent': '(Create)',
    'splashing.desc': 'Generates <code>event.recipes.create.splashing</code> (water fan).',
    'splashing.generate': 'Generate Splashing',

    'haunting.label': 'Haunting',
    'haunting.title': 'Haunting Recipe',
    'haunting.accent': '(Create)',
    'haunting.desc': 'Generates <code>event.recipes.create.haunting</code> (soul fire fan).',
    'haunting.generate': 'Generate Haunting',

    'shapeless.label': 'Shapeless',
    'shapeless.title': 'Shapeless Recipe',
    'shapeless.accent': '(Crafting)',
    'shapeless.desc': 'Generates an <code>event.shapeless</code> (shapeless) recipe.',
    'shapeless.generate': 'Generate Shapeless',

    'stonecutting.label': 'Stonecutting',
    'stonecutting.title': 'Stonecutting Recipe',
    'stonecutting.desc': 'Generates <code>event.stonecutting</code> (stonecutter).',
    'stonecutting.generate': 'Generate Stonecutting',

    'blasting.label': 'Blasting/Smoking/Campfire',
    'blasting.title': 'Blasting / Smoking / Campfire',
    'blasting.desc': 'Generates <code>event.blasting</code>, <code>event.smoking</code>, or <code>event.campfireCooking</code>.',
    'blasting.type': 'Type',
    'blasting.generate': 'Generate recipe',

    'smithing.label': 'Smithing',
    'smithing.title': 'Smithing Recipe',
    'smithing.desc': 'Generates <code>event.smithing</code> (smithing table).',
    'smithing.template': 'Template',
    'smithing.base': 'Base item',
    'smithing.addition': 'Addition item',
    'smithing.out': 'Result',
    'smithing.generate': 'Generate Smithing',
    'smithing.err': 'Fill in result, template, base, and addition.',

    'milling.label': 'Milling',
    'milling.title': 'Milling Recipe',
    'milling.accent': '(Create)',
    'milling.desc': 'Generates <code>event.recipes.create.milling</code> with multiple outputs.',
    'milling.generate': 'Generate Milling',

    'cutting.label': 'Cutting',
    'cutting.title': 'Cutting Recipe',
    'cutting.accent': '(Create)',
    'cutting.desc': 'Generates <code>event.recipes.create.cutting</code> (saw).',
    'cutting.generate': 'Generate Cutting',

    'filling.label': 'Filling',
    'filling.title': 'Filling Recipe',
    'filling.accent': '(Create)',
    'filling.desc': 'Generates <code>event.recipes.create.filling</code> (item + fluid).',
    'filling.fluid': 'Fluid',
    'filling.mb': 'Amount (mB)',
    'filling.generate': 'Generate Filling',
    'filling.err': 'Fill in output, input, and fluid.',

    'mechanicalCrafting.title': 'Mechanical Crafting Recipe',
    'mechanicalCrafting.accent': '(Create)',
    'mechanicalCrafting.desc': 'Generates <code>event.recipes.create.mechanical_crafting</code> with a grid of up to 9×9 (Mechanical Crafter).',
    'mechanicalCrafting.width': 'Width',
    'mechanicalCrafting.height': 'Height',
    'mechanicalCrafting.grid': 'Grid',
    'mechanicalCrafting.gridHint': 'Pick a letter in the key list, then click the slots. Click a slot again, or right-click it, to erase.',
    'mechanicalCrafting.outside': 'Filled slots outside the current size: {n}. They are left out of the recipe but still saved: enlarge the grid to see them again.',
    'mechanicalCrafting.pick': 'Use {key} in the grid',
    'mechanicalCrafting.mirrored': 'Accept the mirrored version (accept_mirrored)',
    'mechanicalCrafting.mirroredHint': 'Uncheck to accept only the exact layout of the grid.',
    'mechanicalCrafting.generate': 'Generate Mechanical Crafting',
    'mechanicalCrafting.errGrid': 'Fill at least one grid slot.',

    'emptying.title': 'Item Drain Recipe: Draining',
    'emptying.accent': '(Create)',
    'emptying.desc': 'Takes the fluid out of an item in the Item Drain. The Create type is <code>create:emptying</code>; there is no <code>create:draining</code>.',
    'emptying.in': 'Item to drain',
    'emptying.fluid': 'Extracted fluid',
    'emptying.mbHint': 'The Item Drain tank holds 1500 mB. Above that, the item stays stuck on the block.',
    'emptying.out': 'Returned item (optional)',
    'emptying.generate': 'Generate Item Drain',
    'emptying.err': 'Fill in the item to drain, the fluid, and the amount.',

    'sandpaper.label': 'Sandpaper',
    'sandpaper.title': 'Sandpaper Polishing Recipe',
    'sandpaper.accent': '(Create)',
    'sandpaper.desc': 'Generates <code>event.recipes.create.sandpaper_polishing</code>.',
    'sandpaper.generate': 'Generate Sandpaper',

    'itemApplication.label': 'Item Application',
    'itemApplication.title': 'Item Application Recipe',
    'itemApplication.accent': '(Create)',
    'itemApplication.desc': 'Generates <code>event.recipes.create.item_application</code> (apply item to a block).',
    'itemApplication.base': 'Base block/item',
    'itemApplication.tool': 'Applied item',
    'itemApplication.out': 'Result',
    'itemApplication.generate': 'Generate Item Application',
    'itemApplication.err': 'Fill in base, applied item, and result.',

    'shaped.label': 'Shaped',
    'shaped.title': 'Crafting Table Recipe',
    'shaped.accent': '(Vanilla)',
    'shaped.desc': 'Generate <code>event.shaped</code> or <code>event.shapeless</code> recipes on the same screen.',
    'shaped.type': 'Recipe type',
    'shaped.shaped': 'Shaped',
    'shaped.shapeless': 'Shapeless',
    'shaped.out': 'Output (item)',
    'shaped.grid': 'Crafting grid',
    'shaped.keys': 'Keys (items)',
    'shaped.moreTitle': 'Expand to A-H',
    'shaped.more': 'More options (A-H)',
    'shaped.generate': 'Generate Recipe',
    'shaped.clear': 'Clear grid',
    'shaped.slot': 'Slot {r},{c}',
    'shaped.errOut': 'Enter the output item.',
    'shaped.errKeys': 'Set the item for: {keys}.',

    'furnace.label': 'Furnace',
    'furnace.title': 'Furnace Recipe',
    'furnace.desc': 'Generates an <code>event.smelting</code> (furnace) recipe.',
    'furnace.in': 'Input (input item)',
    'furnace.out': 'Output (result)',
    'furnace.generate': 'Generate Furnace',

    'mixer.label': 'Mixer',
    'mixer.title': 'Mixer Recipe',
    'mixer.accent': '(Create)',
    'mixer.desc': 'Mixes in the Create Basin/Mixer. Supports tags, multiple ingredients, and heat.',
    'mixer.ingredients': 'Ingredients',
    'mixer.add': '+ Add ingredient',
    'mixer.heat': 'Heat requirement',
    'mixer.heatNone': 'None (none)',
    'mixer.heatHeated': 'Heated',
    'mixer.heatSuperheated': 'Superheated',
    'mixer.heatHint': '"none" adds no modifier.',
    'mixer.generate': 'Generate Mixer',
    'mixer.tagTitle': 'Mark as tag (#)',
    'mixer.placeholder': 'mod:item_id or tag',
    'mixer.delAria': 'Remove ingredient',
    'mixer.errOut': 'Enter the output.',
    'mixer.errIng': 'Add at least one ingredient.',

    'crusher.label': 'Crusher',
    'crusher.title': 'Crusher Recipe',
    'crusher.accent': '(Create)',
    'crusher.desc': 'Generates <code>event.recipes.create.crushing</code> with multiple outputs (primary and secondary).',
    'crusher.tagTitle': 'Mark input as tag (#)',
    'crusher.tagHint': 'Check # if the input is a tag (e.g. forge:ores/iron).',
    'crusher.primary': 'Primary outputs',
    'crusher.addPrimary': '+ Add primary output',
    'crusher.secondary': 'Secondary outputs',
    'crusher.optional': '(optional)',
    'crusher.addSecondary': '+ Add secondary output',
    'crusher.generate': 'Generate Crusher',
    'crusher.cardPrimary': 'Primary output',
    'crusher.cardSecondary': 'Secondary output',
    'crusher.required': '(at least 1 required)',
    'crusher.chanceNote': 'chance 0.0 - 1.0',
    'crusher.errKeep': 'Keep at least 1 primary output.',
    'crusher.errIn': 'Enter the input.',
    'crusher.errPrimary': 'Add at least one primary output with an item.',

    'deployer.label': 'Deployer',
    'deployer.title': 'Deployer Recipe',
    'deployer.accent': '(Create)',
    'deployer.desc': 'Generates <code>event.recipes.create.deploying</code>. Optionally keeps the held item.',
    'deployer.in': 'Base item (receives the action)',
    'deployer.tool': 'Tool / applied item',
    'deployer.out': 'Result',
    'deployer.keep': 'Keep tool (<code style="font-family:var(--mono);font-size:11px;color:#d8c59a;">keepHeldItem</code>)',
    'deployer.generate': 'Generate Deployer',
    'deployer.err': 'Fill in base item, tool, and result.',

    'pressing.label': 'Pressing',
    'pressing.title': 'Pressing Recipe',
    'pressing.accent': '(Create)',
    'pressing.desc': 'Generates <code>event.recipes.create.pressing</code> (mechanical press).',
    'pressing.tagTitle': 'Mark input as tag (#)',
    'pressing.tagHint': 'Check # if the input is a tag.',
    'pressing.generate': 'Generate Pressing',

    'sequenced.label': 'Sequenced',
    'sequenced.title': 'Sequenced Assembly',
    'sequenced.accent': '(Create)',
    'sequenced.desc': 'Builds a <code>create.sequenced_assembly</code> recipe with ordered steps and loops.',
    'sequenced.out': 'Final output',
    'sequenced.trans': 'Transitional item (transitionalItem)',
    'sequenced.in': 'Input (base item)',
    'sequenced.loops': 'Loops',
    'sequenced.failToggle': 'Enable failure chance (junk item)',
    'sequenced.failTitle': 'Failure settings',
    'sequenced.successChance': 'Success chance',
    'sequenced.junk': 'Junk item',
    'sequenced.failHint': 'Output becomes <code style="font-family:var(--mono);font-size:11px;">Item.of(out).withChance(x), \'junk\'</code>.',
    'sequenced.steps': 'Sequence steps',
    'sequenced.addStep': '+ Add step',
    'sequenced.fieldsTitle': '<strong style="color:#c5cfca;">Fields per step:</strong>',
    'sequenced.fields': 'Deploying = applied item &middot; Filling = fluid (e.g. <code>minecraft:water</code>, 250mB by default) &middot; Energizing = energy (number) &middot; Pressing/Cutting = value is ignored.',
    'sequenced.generate': 'Generate Sequenced Assembly',
    'sequenced.stepPlaceholder': 'item / fluid / energy',
    'sequenced.delStepTitle': 'Remove step',
    'sequenced.err': 'Fill in output, transitional item, and input.',
    'sequenced.errStep': 'Add at least one step.',

    'remove.label': 'Remove',
    'remove.title': 'Remove Recipe',
    'remove.desc': 'Generates code to remove recipes by ID, output, input, type or mod.',
    'remove.badge': 'Utility',
    'remove.id': 'Recipe ID',
    'remove.example': 'Example: <code style="font-family:var(--mono);font-size:11px;">minecraft:iron_ingot_from_blasting</code>',
    'remove.note': 'Fill in one or more fields: a recipe is removed only if it matches <strong>all</strong> of them. This generates <code>event.remove({ ... })</code>, for use inside the <code>ServerEvents.recipes</code> block.',
    'remove.generate': 'Generate Removal',
    'remove.err': 'Fill in at least one filter: with none, every recipe would be removed.',

    'filter.output': 'Recipe output',
    'filter.input': 'Recipe input',
    'filter.type': 'Recipe type',
    'filter.typeHint': 'Example: minecraft:smelting',
    'filter.mod': 'Mod',
    'filter.modHint': 'Namespace of the recipe ID. Example: create',
    'filter.tagHint': 'Check # to use a tag.',
    'validation.modId': 'Invalid mod: use only the lowercase namespace, e.g. create.',

    'replace.title': 'Replace Input/Output',
    'replace.desc': 'Swaps an item or tag across many recipes at once with <code>event.replaceInput</code> or <code>event.replaceOutput</code>.',
    'replace.mode': 'What to replace',
    'replace.modeInput': 'Inputs (replaceInput)',
    'replace.modeOutput': 'Outputs (replaceOutput)',
    'replace.find': 'Find',
    'replace.findInputHint': 'Check # for a tag. An item also finds tag ingredients that contain it: <code>minecraft:oak_planks</code> replaces <code>#minecraft:planks</code>.',
    'replace.findOutputHint': 'Check # to find any item in the tag.',
    'replace.with': 'Replace with',
    'replace.withOutputHint': 'Must be an item: an output cannot be a tag. The original amount is kept.',
    'replace.filters': 'In which recipes (optional)',
    'replace.warning': 'With no filter, the swap applies to <strong>every recipe in the modpack</strong> that has the item you are looking for.',
    'replace.note': 'With more than one filter, a recipe must match <strong>all</strong> of them. Recipe types KubeJS does not know are left unchanged, and so are recipes created in your own script.',
    'replace.generate': 'Generate Replacement',
    'replace.err': 'Enter the item to find and its replacement.',
    'replace.errOutputTag': 'An output replacement must be an item, not a tag.',

    /* ForgeWeave */
    'nav.fw.section': 'ForgeWeave',
    'nav.util.section': 'Utility',
    'nav.fwMelting.label': 'Melting', 'nav.fwMelting.hint': 'ForgeWeave',
    'nav.fwCasting.label': 'Casting', 'nav.fwCasting.hint': 'ForgeWeave',
    'nav.fwAlloy.label': 'Alloying', 'nav.fwAlloy.hint': 'ForgeWeave',
    'nav.fwFuel.label': 'Fuel', 'nav.fwFuel.hint': 'ForgeWeave',
    'nav.fwEntityMelting.label': 'Entities', 'nav.fwEntityMelting.hint': 'ForgeWeave',
    'nav.fwCoreTransform.label': 'Core', 'nav.fwCoreTransform.hint': 'ForgeWeave',
    'nav.fwModifier.label': 'Modifiers', 'nav.fwModifier.hint': 'ForgeWeave',
    'nav.fwEmbossing.label': 'Embossing', 'nav.fwEmbossing.hint': 'ForgeWeave',
    'nav.fwWorktable.label': 'Worktable', 'nav.fwWorktable.hint': 'ForgeWeave',
    'common.forgeweave': 'ForgeWeave',
    'validation.idList': 'Invalid IDs: use mod:item_id separated by commas.',
    'validation.int': 'Enter a valid integer.',
    'validation.nonNegativeInt': 'Enter an integer greater than or equal to 0.',
    'fw.id': 'Recipe ID',
    'fw.idPlaceholder': 'mypack:my_recipe',
    'fw.errFields': 'Fill in the required fields.',
    'fw.tagTitle': 'Mark as tag (#)',
    'fw.tagHint': 'Check # to use an item tag.',
    'fw.fluid': 'Fluid',
    'fw.mb': 'Amount (mB)',
    'fw.optional': '(optional)',
    'fw.intOptional': 'Integer (optional)',
    'fw.item': 'Item',
    'fw.ingredient': 'Ingredient',
    'fw.registerHint': 'Uses <code>ServerEvents.registry</code> with <code>event.createFromJson</code> (ForgeWeave registry).',
    'fw.melting.title': 'Melting Recipe',
    'fw.melting.accent': '(ForgeWeave)',
    'fw.melting.desc': 'Generates <code>event.createFromJson</code> in <code>ServerEvents.registry(\'forgeweave:melting_recipe\')</code>.',
    'fw.melting.generate': 'Generate Melting',
    'fw.melting.in': 'Input item',
    'fw.melting.temp': 'Temperature (optional)',
    'fw.melting.yield': 'Ore yield bonus (optional)',
    'fw.melting.yieldNone': 'None',
    'fw.melting.yieldOre': 'Ore (ore)',
    'fw.melting.yieldProcessed': 'Processed ore (processed_ore)',
    'fw.melting.yieldHint': 'Scales the yield by core tier (mutually exclusive).',
    'fw.melting.bpFluid': 'Byproduct: fluid (optional)',
    'fw.melting.bpAmount': 'Byproduct: amount mB (optional)',
    'fw.melting.errBp': 'Fill in both the byproduct fluid and amount.',
    'fw.casting.title': 'Casting Recipe',
    'fw.casting.accent': '(ForgeWeave)',
    'fw.casting.desc': 'Generates <code>event.createFromJson</code> in <code>ServerEvents.registry(\'forgeweave:casting_recipe\')</code>.',
    'fw.casting.generate': 'Generate Casting',
    'fw.casting.station': 'Station',
    'fw.casting.table': 'Casting table (table)',
    'fw.casting.basin': 'Casting basin (basin)',
    'fw.casting.cast': 'Cast (optional)',
    'fw.casting.castHint': 'Leave empty to require an empty block (basin casting).',
    'fw.casting.fluid': 'Fluid (optional)',
    'fw.casting.fluidHint': 'Leave empty to match any poured fluid (e.g. filling a bucket).',
    'fw.casting.result': 'Result item',
    'fw.casting.resultTags': 'Common-tag result (optional)',
    'fw.casting.resultTagsHint': 'Comma-separated tags (replaces the item above).',
    'fw.casting.prefer': 'Prefer mods (optional)',
    'fw.casting.preferHint': 'Comma-separated mod ids.',
    'fw.casting.time': 'Cooling time in ticks (optional)',
    'fw.casting.consumes': 'Consume cast (consumes_cast)',
    'fw.casting.resultInInput': 'Result in input slot (result_in_input)',
    'fw.casting.priority': 'Priority (optional)',
    'fw.casting.errResult': 'Enter a result (item or common tag).',
    'fw.alloy.title': 'Alloying Recipe',
    'fw.alloy.accent': '(ForgeWeave)',
    'fw.alloy.desc': 'Generates <code>event.createFromJson</code> in <code>ServerEvents.registry(\'forgeweave:alloy_recipe\')</code>.',
    'fw.alloy.generate': 'Generate Alloying',
    'fw.alloy.inputs': 'Input fluids (at least 2)',
    'fw.alloy.addInput': '+ Add fluid',
    'fw.alloy.resultFluid': 'Result fluid',
    'fw.alloy.resultAmount': 'Result amount (mB)',
    'fw.alloy.priority': 'Priority (optional)',
    'fw.alloy.errInputs': 'Add at least 2 input fluids.',
    'fw.alloy.errSameFluid': 'The result fluid cannot also be an input.',
    'fw.fuel.title': 'Smeltery Fuel',
    'fw.fuel.accent': '(ForgeWeave)',
    'fw.fuel.desc': 'Generates <code>event.createFromJson</code> in <code>ServerEvents.registry(\'forgeweave:smeltery_fuel\')</code>.',
    'fw.fuel.generate': 'Generate Fuel',
    'fw.fuel.duration': 'Duration (melt ticks)',
    'fw.fuel.durationHint': 'heatItems cycles, not real ticks.',
    'fw.fuel.temp': 'Temperature (optional)',
    'fw.entity.title': 'Entity Melting Recipe',
    'fw.entity.accent': '(ForgeWeave)',
    'fw.entity.desc': 'Generates <code>event.createFromJson</code> in <code>ServerEvents.registry(\'forgeweave:entity_melting_recipe\')</code>.',
    'fw.entity.generate': 'Generate Entity Melting',
    'fw.entity.entities': 'Entities (comma-separated)',
    'fw.entity.entitiesHint': 'E.g. minecraft:blaze, minecraft:magma_cube',
    'fw.entity.errEntities': 'Enter at least one entity.',
    'fw.core.title': 'Core Transform Recipe',
    'fw.core.accent': '(ForgeWeave)',
    'fw.core.desc': 'Generates <code>event.createFromJson</code> in <code>ServerEvents.registry(\'forgeweave:core_transform_recipe\')</code>.',
    'fw.core.generate': 'Generate Core Transform',
    'fw.core.from': 'Source block',
    'fw.core.to': 'Target block',
    'fw.modifier.title': 'Modifier Recipe',
    'fw.modifier.accent': '(ForgeWeave)',
    'fw.modifier.desc': 'Generates <code>event.createFromJson</code> in <code>ServerEvents.registry(\'forgeweave:modifier_recipe\')</code>.',
    'fw.modifier.generate': 'Generate Modifier',
    'fw.modifier.modifier': 'Modifier ID',
    'fw.modifier.reagents': 'Reagents',
    'fw.modifier.addReagent': '+ Add reagent',
    'fw.modifier.units': 'Units',
    'fw.modifier.cost': 'Cost per application (optional)',
    'fw.modifier.maxLevel': 'Max level',
    'fw.modifier.costPerLevel': 'Costs per level (optional)',
    'fw.modifier.costPerLevelHint': 'Comma-separated integers.',
    'fw.modifier.requireAll': 'Require all reagents (require_all_reagents)',
    'fw.modifier.errReagents': 'Add at least one reagent.',
    'fw.embossing.title': 'Embossing Recipe',
    'fw.embossing.accent': '(ForgeWeave)',
    'fw.embossing.desc': 'Generates <code>event.createFromJson</code> in <code>ServerEvents.registry(\'forgeweave:embossing_recipe\')</code>.',
    'fw.embossing.generate': 'Generate Embossing',
    'fw.embossing.reagents': 'Reagents',
    'fw.embossing.addReagent': '+ Add reagent',
    'fw.embossing.errReagents': 'Add at least one reagent.',
    'fw.worktable.title': 'Modifier Worktable Recipe',
    'fw.worktable.accent': '(ForgeWeave)',
    'fw.worktable.desc': 'Generates <code>event.createFromJson</code> in <code>ServerEvents.registry(\'forgeweave:worktable_recipe\')</code>.',
    'fw.worktable.generate': 'Generate Worktable',
    'fw.worktable.kind': 'Action (kind)',
    'fw.worktable.kindRemove': 'Remove a modifier (remove)',
    'fw.worktable.kindSort': 'Reorder modifiers (sort)',
    'fw.worktable.kindHide': 'Hide overlays (hide_visuals)',
    'fw.worktable.kindShow': 'Show overlays (show_visuals)',
    'fw.worktable.input': 'Input item',
    'fw.worktable.leftovers': 'Leftover items (leftovers, optional)',
    'fw.worktable.addLeftover': '+ Add leftover item',

    /* Mekanism */
    'nav.mek.section': 'Mekanism',
    'nav.mekEnriching.label': 'Enriching', 'nav.mekEnriching.hint': 'Mekanism',
    'nav.mekCrushing.label': 'Crushing', 'nav.mekCrushing.hint': 'Mekanism',
    'nav.mekSmelting.label': 'Smelting', 'nav.mekSmelting.hint': 'Mekanism',
    'nav.mekCombining.label': 'Combining', 'nav.mekCombining.hint': 'Mekanism',
    'nav.mekCompressing.label': 'Compressing', 'nav.mekCompressing.hint': 'Mekanism',
    'nav.mekPurifying.label': 'Purifying', 'nav.mekPurifying.hint': 'Mekanism',
    'nav.mekInjecting.label': 'Injecting', 'nav.mekInjecting.hint': 'Mekanism',
    'nav.mekInfuser.label': 'Infuser', 'nav.mekInfuser.hint': 'Mekanism',
    'nav.mekSawing.label': 'Sawmill', 'nav.mekSawing.hint': 'Mekanism',
    'mekanism.accent': '(Mekanism)',
    'mek.inputQty': 'Input amount',
    'mek.chemical': 'Chemical',
    'mek.chemicalAmount': 'Chemical amount (mB)',
    'mek.perTick': 'Per-tick usage (per_tick_usage)',
    'mek.mainInput': 'Main input',
    'mek.extraInput': 'Extra input',
    'mek.mainOutput': 'Main output',
    'mek.secondaryOutput': 'Secondary output (optional)',
    'mek.secondaryChance': 'Secondary chance (0–1)',
    'mek.errChemical': 'Enter the chemical and its amount.',
    'mek.chemicalTagHint': 'Check # to use a chemical tag.',
    'mek.errOneOutput': 'Enter at least one output.',
    'mek.errSecondaryChance': 'Without a main output, the chance must be below 1.',
    'mek.enriching.title': 'Enrichment Chamber',
    'mek.enriching.desc': 'Generates <code>event.recipes.mekanism.enriching</code>. Requires KubeJS Mekanism.',
    'mek.enriching.generate': 'Generate Enriching',
    'mek.crushing.title': 'Crusher',
    'mek.crushing.desc': 'Generates <code>event.recipes.mekanism.crushing</code>. Requires KubeJS Mekanism.',
    'mek.crushing.generate': 'Generate Crushing',
    'mek.smelting.title': 'Energized Smelter',
    'mek.smelting.desc': 'Generates <code>event.recipes.mekanism.smelting</code>. Requires KubeJS Mekanism.',
    'mek.smelting.generate': 'Generate Smelting',
    'mek.combining.title': 'Combiner',
    'mek.combining.desc': 'Generates <code>event.recipes.mekanism.combining</code>. Requires KubeJS Mekanism.',
    'mek.combining.generate': 'Generate Combining',
    'mek.compressing.title': 'Osmium Compressor',
    'mek.compressing.desc': 'Generates <code>event.recipes.mekanism.compressing</code> with an item and a chemical. Requires KubeJS Mekanism.',
    'mek.compressing.generate': 'Generate Compressing',
    'mek.purifying.title': 'Purification Chamber',
    'mek.purifying.desc': 'Generates <code>event.recipes.mekanism.purifying</code> with an item and a chemical. Requires KubeJS Mekanism.',
    'mek.purifying.generate': 'Generate Purifying',
    'mek.injecting.title': 'Chemical Injection Chamber',
    'mek.injecting.desc': 'Generates <code>event.recipes.mekanism.injecting</code> with an item and a chemical. Requires KubeJS Mekanism.',
    'mek.injecting.generate': 'Generate Injecting',
    'mek.infuser.title': 'Metallurgic Infuser',
    'mek.infuser.desc': 'Generates <code>event.recipes.mekanism.metallurgic_infusing</code>. Requires KubeJS Mekanism.',
    'mek.infuser.generate': 'Generate Metallurgic Infusing',
    'mek.sawing.title': 'Precision Sawmill',
    'mek.sawing.desc': 'Generates <code>event.recipes.mekanism.sawing</code> with main and optional secondary outputs. Requires KubeJS Mekanism.',
    'mek.sawing.generate': 'Generate Sawing',

    /* Applied Energistics 2 */
    'nav.ae2.section': 'Applied Energistics 2',
    'nav.aeCharger.label': 'Charger', 'nav.aeCharger.hint': 'AE2',
    'nav.aeInscriber.label': 'Inscriber', 'nav.aeInscriber.hint': 'AE2',
    'nav.aeTransform.label': 'Transform', 'nav.aeTransform.hint': 'AE2',
    'nav.aeEntropy.label': 'Entropy', 'nav.aeEntropy.hint': 'AE2',
    'nav.aeMatterCannon.label': 'Matter Cannon', 'nav.aeMatterCannon.hint': 'AE2',
    'ae2.accent': '(AE2)',
    'ae2.mode': 'Mode',
    'ae2.modePress': 'Press',
    'ae2.modeInscribe': 'Inscribe',
    'ae2.middle': 'Middle input',
    'ae2.top': 'Top input (optional)',
    'ae2.bottom': 'Bottom input (optional)',
    'ae2.circumstance': 'Circumstance',
    'ae2.fluid': 'Fluid',
    'ae2.explosion': 'Explosion',
    'ae2.fluidTag': 'Fluid tag',
    'ae2.fluidTagHint': 'Native AE2 JSON uses a fluid tag, e.g. minecraft:water.',
    'ae2.inputType': 'Input type',
    'ae2.outputType': 'Output type',
    'ae2.block': 'Block',
    'ae2.drops': 'Item drops',
    'ae2.inputId': 'Input block or fluid',
    'ae2.outputId': 'Output block or fluid',
    'ae2.dropItem': 'Dropped item',
    'ae2.ammo': 'Ammo (item or tag)',
    'ae2.weight': 'Ammo weight',
    'ae2.errFields': 'Fill in the required fields.',
    'ae2.charger.title': 'Charger',
    'ae2.charger.desc': 'Generates native <code>ae2:charger</code> JSON with <code>event.custom</code>, with no extra addon.',
    'ae2.charger.generate': 'Generate Charger',
    'ae2.inscriber.title': 'Inscriber',
    'ae2.inscriber.desc': 'Generates native <code>ae2:inscriber</code> JSON with <code>event.custom</code>, with no extra addon.',
    'ae2.inscriber.generate': 'Generate Inscriber',
    'ae2.transform.title': 'In-world Transformation',
    'ae2.transform.desc': 'Generates native <code>ae2:transform</code> JSON with <code>event.custom</code>, with no extra addon.',
    'ae2.transform.generate': 'Generate Transform',
    'ae2.entropy.title': 'Entropy Manipulator',
    'ae2.entropy.desc': 'Generates native <code>ae2:entropy</code> JSON for blocks, fluids or drops, with no extra addon.',
    'ae2.entropy.generate': 'Generate Entropy',
    'ae2.matterCannon.title': 'Matter Cannon Ammo',
    'ae2.matterCannon.desc': 'Generates native <code>ae2:matter_cannon</code> JSON with <code>event.custom</code>, with no extra addon.',
    'ae2.matterCannon.generate': 'Generate Matter Cannon',

    /* Sidebar search / favorites */
    'nav.search': 'Search recipes...',
    'nav.searchLabel': 'Search recipe types',
    'nav.searchClear': 'Clear search',
    'nav.favorites': 'Favorites',
    'nav.favorite': 'Favorite',
    'nav.unfavorite': 'Unfavorite',
    'nav.emptySearch': 'No matching tabs.',
    'nav.emptyFavorites': 'No favorites yet. Use the star next to a tab.',
    'nav.collapse': 'Collapse category',
    'nav.expand': 'Expand category',

    /* Mekanism chemical machines */
    'nav.mekChemicalInfusing.label': 'Chemical Infuser', 'nav.mekChemicalInfusing.hint': 'Mekanism',
    'nav.mekOxidizing.label': 'Oxidizer', 'nav.mekOxidizing.hint': 'Mekanism',
    'nav.mekDissolution.label': 'Dissolution', 'nav.mekDissolution.hint': 'Mekanism',
    'nav.mekWashing.label': 'Washer', 'nav.mekWashing.hint': 'Mekanism',
    'nav.mekCrystallizing.label': 'Crystallizer', 'nav.mekCrystallizing.hint': 'Mekanism',
    'nav.mekReaction.label': 'Reaction (PRC)', 'nav.mekReaction.hint': 'Mekanism',
    'nav.mekRotary.label': 'Rotary', 'nav.mekRotary.hint': 'Mekanism',
    'nav.mekSeparating.label': 'Separator', 'nav.mekSeparating.hint': 'Mekanism',
    'nav.mekCentrifuging.label': 'Centrifuge', 'nav.mekCentrifuging.hint': 'Mekanism',
    'nav.mekEvaporating.label': 'Evaporation', 'nav.mekEvaporating.hint': 'Mekanism',
    'mek.chemicalOutput': 'Chemical output',
    'mek.chemicalOutputOptional': 'Chemical output (optional)',
    'mek.fluidInput': 'Fluid input',
    'mek.fluidOutput': 'Fluid output',
    'mek.fluidAmount': 'Fluid amount (mB)',
    'mek.fluidTagHint': 'Check # to use a fluid tag.',
    'mek.leftInput': 'Left chemical',
    'mek.rightInput': 'Right chemical',
    'mek.leftOutput': 'Left output',
    'mek.rightOutput': 'Right output',
    'mek.itemOutputOptional': 'Item output (optional)',
    'mek.duration': 'Duration (ticks)',
    'mek.energyRequired': 'Extra energy per tick in J (optional)',
    'mek.energyMultiplier': 'Energy multiplier (optional)',
    'mek.rotaryMode': 'Conversion direction',
    'mek.rotaryBoth': 'Fluid ⇄ chemical (both)',
    'mek.rotaryFluidToChemical': 'Fluid → chemical',
    'mek.rotaryChemicalToFluid': 'Chemical → fluid',
    'mek.errOneReactionOutput': 'Enter at least one output (item or chemical).',
    'mek.chemicalInfusing.title': 'Chemical Infuser',
    'mek.chemicalInfusing.desc': 'Combines two chemicals with <code>event.recipes.mekanism.chemical_infusing</code>. Requires KubeJS Mekanism.',
    'mek.chemicalInfusing.generate': 'Generate Chemical Infusing',
    'mek.oxidizing.title': 'Chemical Oxidizer',
    'mek.oxidizing.desc': 'Turns an item into a chemical with <code>event.recipes.mekanism.oxidizing</code>. Requires KubeJS Mekanism.',
    'mek.oxidizing.generate': 'Generate Oxidizing',
    'mek.dissolution.title': 'Chemical Dissolution Chamber',
    'mek.dissolution.desc': 'Generates <code>event.recipes.mekanism.dissolution</code> with an item and a chemical. Requires KubeJS Mekanism.',
    'mek.dissolution.generate': 'Generate Dissolution',
    'mek.washing.title': 'Chemical Washer',
    'mek.washing.desc': 'Generates <code>event.recipes.mekanism.washing</code> with a fluid and a chemical. Requires KubeJS Mekanism.',
    'mek.washing.generate': 'Generate Washing',
    'mek.crystallizing.title': 'Chemical Crystallizer',
    'mek.crystallizing.desc': 'Turns a chemical into an item with <code>event.recipes.mekanism.crystallizing</code>. Requires KubeJS Mekanism.',
    'mek.crystallizing.generate': 'Generate Crystallizing',
    'mek.reaction.title': 'Pressurized Reaction Chamber',
    'mek.reaction.desc': 'Generates native <code>mekanism:reaction</code> JSON with optional outputs, duration and energy.',
    'mek.reaction.generate': 'Generate Reaction',
    'mek.rotary.title': 'Rotary Condensentrator',
    'mek.rotary.desc': 'Generates native <code>mekanism:rotary</code> JSON with one or both conversion directions.',
    'mek.rotary.generate': 'Generate Rotary',
    'mek.separating.title': 'Electrolytic Separator',
    'mek.separating.desc': 'Splits a fluid into two chemicals with <code>event.recipes.mekanism.separating</code>. Requires KubeJS Mekanism.',
    'mek.separating.generate': 'Generate Separating',
    'mek.centrifuging.title': 'Isotopic Centrifuge',
    'mek.centrifuging.desc': 'Turns one chemical into another with <code>event.recipes.mekanism.centrifuging</code>. Requires KubeJS Mekanism.',
    'mek.centrifuging.generate': 'Generate Centrifuging',
    'mek.evaporating.title': 'Thermal Evaporation Plant',
    'mek.evaporating.desc': 'Turns one fluid into another with <code>event.recipes.mekanism.evaporating</code>. Requires KubeJS Mekanism.',
    'mek.evaporating.generate': 'Generate Evaporating'
  }
};

const LANG_KEY = 'kubejs-master-tool-lang';
let lang = (() => {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'pt' || saved === 'en') return saved;
  } catch (_) {}
  return 'pt';
})();

function t(key, vars) {
  let s = I18N[lang]?.[key] ?? I18N.pt[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, () => String(v));
  return s;
}

/* ------------------------------------------------------------------ */
/* Utilities                                                          */
/* ------------------------------------------------------------------ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const uid = () => Math.random().toString(36).slice(2, 9);

function esc(value) {
  return String(value ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

/* ForgeWeave datapack registries use ServerEvents.registry + createFromJson. */
function jsKey(key) {
  return /^[A-Za-z_$][\w$]*$/.test(key) ? key : `'${esc(key)}'`;
}

function jsLiteral(value, level = 0) {
  const pad = '  '.repeat(level);
  const inner = '  '.repeat(level + 1);
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (typeof value === 'string') return `'${esc(value)}'`;
  if (Array.isArray(value)) {
    if (!value.length) return '[]';
    const simple = value.every(v => typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean');
    if (simple && value.length <= 3) return `[${value.map(v => jsLiteral(v, level + 1)).join(', ')}]`;
    return `[\n${value.map(v => `${inner}${jsLiteral(v, level + 1)}`).join(',\n')}\n${pad}]`;
  }
  const entries = Object.entries(value);
  if (!entries.length) return '{}';
  const simple = entries.every(([, v]) => typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean');
  if (simple && entries.length <= 2) {
    return `{ ${entries.map(([k, v]) => `${jsKey(k)}: ${jsLiteral(v, level + 1)}`).join(', ')} }`;
  }
  return `{\n${entries.map(([k, v]) => `${inner}${jsKey(k)}: ${jsLiteral(v, level + 1)}`).join(',\n')}\n${pad}}`;
}

function registryBlock(registry, body) {
  return `ServerEvents.registry('${esc(registry)}', event => {\n${body.trimEnd()}\n})\n`;
}

function splitRegistryCode(code) {
  const m = String(code || '').trimEnd().match(/^ServerEvents\.registry\('([^']+)', event => \{\n([\s\S]*?)\n\}\)$/);
  return m ? { registry: m[1], code: m[2] } : { registry: '', code: String(code || '').trimEnd() };
}

function jsonIngredient(value, tag) {
  const id = String(value || '').trim().replace(/^#/, '');
  return tag ? { tag: id } : { item: id };
}

function fwGenerate(registry, id, data) {
  const body = `  event.createFromJson('${esc(id)}', ${jsLiteral(data, 1)})`;
  generateAndCopy(registryBlock(registry, body));
}

function splitCsv(value) {
  return String(value || '').split(',').map(s => s.trim()).filter(Boolean);
}

function showToast(message, type = 'ok') {
  showToast._shown = true;
  const toast = $('#toast');
  const msg = $('#toast-msg');
  const icon = $('#toast-icon');
  msg.textContent = message;
  icon.textContent = type === 'error' ? '!' : '✓';
  toast.classList.toggle('error', type === 'error');
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 2200);
}

async function copyText(text) {
  if (!text) {
    showToast(t('toast.nothing'), 'error');
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
    showToast(t('toast.copyOk'));
    return true;
  } catch (_) {
    // Fallback for file:// or restricted contexts
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
    document.body.removeChild(ta);
    if (ok) {
      showToast(t('toast.copyOk'));
      return true;
    }
    showToast(t('toast.copyFail'), 'error');
    return false;
  }
}

/* Every write goes through here, so a full or blocked storage is reported instead of ignored. */
const unsavedKeys = new Set();

function storeSet(key, value) {
  try {
    localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    unsavedKeys.delete(key);
  } catch (_) { unsavedKeys.add(key); }
  $('#storage-note').hidden = !unsavedKeys.size;
  return !unsavedKeys.has(key);
}

/* For actions that announce success: says what happened instead. */
function savedOrWarn(ok) {
  if (!ok) showToast(t('storage.failed'), 'error');
  return ok;
}

function setOutput(code) {
  $('#code-output-text').textContent = code;
  window.__lastCode = code;
}

function generateAndCopy(code) {
  setOutput(code);
  addHistory(code, currentScreen, captureFormState());
  copyText(code);
}

/* ------------------------------------------------------------------ */
/* History                                                            */
/* ------------------------------------------------------------------ */
const HISTORY_KEY = 'kubejs-master-tool-history';
const HISTORY_MAX = 20;

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (_) { return []; }
}

function saveHistory(list) { return storeSet(HISTORY_KEY, list); }

function sortHistory(list) {
  const pinned = list.filter(entry => entry.pinned);
  const others = list.filter(entry => !entry.pinned).slice(0, HISTORY_MAX);
  return [...pinned, ...others];
}

function addHistory(code, screen, snapshot) {
  const list = loadHistory();
  const existing = list.find(entry => entry.code === code);
  const rest = list.filter(entry => entry.code !== code);
  rest.unshift({ id: existing?.id || uid(), screen, code, snapshot, pinned: Boolean(existing?.pinned) });
  saveHistory(sortHistory(rest));
  if (!$('#history-popover').hidden) renderHistory();
}

function toggleHistoryPin(id) {
  const list = loadHistory();
  const entry = list.find(item => item.id === id);
  if (!entry) return;
  entry.pinned = !entry.pinned;
  saveHistory(sortHistory(list));
  renderHistory();
}

function closeHistory() {
  $('#history-popover').hidden = true;
  $('#btn-history').setAttribute('aria-expanded', 'false');
}

function loadHistoryEntry(entry) {
  closeHistory();
  cancelScriptEdit();
  renderScreen(entry.screen, entry.snapshot);
  setOutput(entry.code);
  saveDraft(entry.screen);
}

let historyFilter = 'all';

function renderHistory() {
  const list = $('#history-list');
  const items = loadHistory();
  const filterSel = $('#history-filter');
  if (filterSel) {
    const types = [...new Set(items.map(entry => entry.screen))];
    if (historyFilter !== 'all' && !types.includes(historyFilter)) historyFilter = 'all';
    filterSel.innerHTML = `<option value="all">${escAttr(t('history.filterAll'))}</option>` +
      types.map(screen => `<option value="${escAttr(screen)}">${escAttr(SCREENS[screen] ? t(SCREENS[screen].label) : screen)}</option>`).join('');
    filterSel.value = historyFilter;
  }
  if (!items.length) {
    list.innerHTML = `<div class="history-empty">${t('history.empty')}</div>`;
    return;
  }
  const filtered = historyFilter === 'all' ? items : items.filter(entry => entry.screen === historyFilter);
  if (!filtered.length) {
    list.innerHTML = `<div class="history-empty">${t('history.filterEmpty')}</div>`;
    return;
  }
  list.innerHTML = filtered.map(entry => {
    const label = SCREENS[entry.screen] ? t(SCREENS[entry.screen].label) : entry.screen;
    const preview = escAttr(entry.code.replace(/\s+/g, ' ').trim().slice(0, 140));
    const pinTitle = escAttr(t(entry.pinned ? 'history.unpin' : 'history.pin'));
    return `
      <div class="history-item${entry.pinned ? ' pinned' : ''}" data-id="${escAttr(entry.id)}">
        <button type="button" class="history-item-main" data-action="load" title="${escAttr(t('history.load'))}">
          <span class="history-item-title">${escAttr(label)}</span>
          <code class="history-item-code">${preview}</code>
        </button>
        <button type="button" class="btn-icon pin-btn${entry.pinned ? ' active' : ''}" data-action="pin" title="${pinTitle}" aria-label="${pinTitle}">&#128204;</button>
        <button type="button" class="btn-icon" data-action="load" title="${escAttr(t('history.load'))}" aria-label="${escAttr(t('history.load'))}">&#8635;</button>
        <button type="button" class="btn-icon" data-action="copy" title="${escAttr(t('btn.copy'))}" aria-label="${escAttr(t('btn.copy'))}">&#10697;</button>
      </div>`;
  }).join('');
  $$('.history-item', list).forEach(el => {
    const entry = items.find(x => x.id === el.dataset.id);
    if (!entry) return;
    $$('[data-action]', el).forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.action === 'load') loadHistoryEntry(entry);
        else if (btn.dataset.action === 'pin') toggleHistoryPin(entry.id);
        else copyText(entry.code);
      });
    });
  });
}

/* ------------------------------------------------------------------ */
/* Script builder (multiple recipes in one file)                      */
/* ------------------------------------------------------------------ */
function loadScript() { return Projects.load('script'); }

function saveScript(list) { return Projects.save('script', list); }

function buildScript() {
  const items = loadScript();
  if (!items.length) return '';
  const groups = [];
  items.forEach(entry => {
    const registry = entry.registry || '';
    const code = entry.code.trimEnd();
    const last = groups[groups.length - 1];
    if (last && last.registry === registry) last.codes.push(code);
    else groups.push({ registry, codes: [code] });
  });
  const blocks = groups.map(group => {
    const body = group.codes.join('\n\n');
    return group.registry
      ? registryBlock(group.registry, body).trimEnd()
      : `ServerEvents.recipes(event => {\n${body}\n})`;
  });
  return blocks.join('\n\n') + '\n';
}

function scriptEntryKey(entry) {
  return `${entry.registry || ''}\n${String(entry.code || '').trimEnd()}`;
}

let editingScriptId = null;
let editPrevDraft = null;

function syncScriptEditUI() {
  const label = $('#btn-add-script span[data-i18n]');
  if (label) {
    label.dataset.i18n = editingScriptId ? 'script.update' : 'script.add';
    label.textContent = t(label.dataset.i18n);
  }
  const btn = $('#btn-add-script');
  if (btn) btn.title = t(editingScriptId ? 'script.update' : 'script.add');
  const cancel = $('#btn-cancel-edit');
  if (cancel) cancel.hidden = !editingScriptId;
}

function cancelScriptEdit() {
  if (!editingScriptId) return;
  if (editPrevDraft) {
    const drafts = loadDrafts();
    [editPrevDraft.current, editPrevDraft.target].forEach(prev => {
      if (!prev) return;
      if (prev.snapshot) drafts[prev.screen] = prev.snapshot;
      else delete drafts[prev.screen];
    });
    saveDrafts(drafts);
  }
  clearTimeout(draftTimer);
  discardForm = true;
  editingScriptId = null;
  editPrevDraft = null;
  syncScriptEditUI();
}

function addToScript() {
  const { registry, code } = splitRegistryCode(window.__lastCode || '');
  if (!code || code.startsWith('//')) { showToast(t('toast.generateFirst'), 'error'); return; }
  const key = `${registry}\n${code}`;
  const snapshot = captureFormState();
  if (editingScriptId) {
    const list = loadScript();
    const entry = list.find(item => item.id === editingScriptId);
    if (!entry) { cancelScriptEdit(); showToast(t('script.editUnavailable'), 'error'); return; }
    if (list.some(item => item.id !== editingScriptId && scriptEntryKey(item) === key)) {
      showToast(t('script.duplicate'), 'error');
      return;
    }
    entry.code = code;
    entry.registry = registry;
    entry.snapshot = snapshot;
    if (!savedOrWarn(saveScript(list))) return;
    editingScriptId = null;
    editPrevDraft = null;
    syncScriptEditUI();
    renderScript();
    showToast(t('script.updated'));
    return;
  }
  const list = loadScript();
  if (list.some(entry => scriptEntryKey(entry) === key)) { showToast(t('script.duplicate'), 'error'); return; }
  list.push({ id: uid(), screen: currentScreen, registry, code, snapshot });
  if (!savedOrWarn(saveScript(list))) return;
  renderScript();
  ProjectPanel.adoptPack();
  ProjectPanel.render();
  showToast(t('script.added'));
}

function startEditScriptItem(id) {
  const entry = loadScript().find(item => item.id === id);
  if (!entry) return;
  const fullCode = entry.registry ? registryBlock(entry.registry, entry.code) : entry.code;
  const snapshot = entry.snapshot || loadHistory().find(item => item.code === fullCode.trimEnd())?.snapshot;
  if (!snapshot || !SCREENS[entry.screen]) {
    showToast(t('script.editUnavailable'), 'error');
    return;
  }
  if (!$('#script-popover').hidden) closeScript();
  cancelScriptEdit();
  saveDraft(currentScreen);
  editPrevDraft = {
    current: { screen: currentScreen, snapshot: loadDraft(currentScreen) },
    target: { screen: entry.screen, snapshot: loadDraft(entry.screen) }
  };
  editingScriptId = id;
  renderScreen(entry.screen, snapshot);
  setOutput(fullCode);
  saveDraft(entry.screen);
  syncScriptEditUI();
}

function removeScriptItem(id) {
  if (editingScriptId === id) cancelScriptEdit();
  savedOrWarn(saveScript(loadScript().filter(entry => entry.id !== id)));
  renderScript();
}

function moveScriptItem(id, dir) {
  const list = loadScript();
  const idx = list.findIndex(entry => entry.id === id);
  const j = idx + dir;
  if (idx < 0 || j < 0 || j >= list.length) return;
  const [item] = list.splice(idx, 1);
  list.splice(j, 0, item);
  savedOrWarn(saveScript(list));
  renderScript();
}

function clearScript() {
  if (!loadScript().length) { showToast(t('script.empty'), 'error'); return; }
  cancelScriptEdit();
  const saved = savedOrWarn(saveScript([]));
  renderScript();
  if (saved) showToast(t('script.cleared'));
}

function closeScript() {
  $('#script-popover').hidden = true;
  $('#btn-script').setAttribute('aria-expanded', 'false');
}

function renderScript() {
  const list = $('#script-list');
  const items = loadScript();
  if (!items.length) {
    list.innerHTML = `<div class="history-empty">${t('script.empty')}</div>`;
    return;
  }
  list.innerHTML = items.map((entry, idx) => {
    const label = SCREENS[entry.screen] ? t(SCREENS[entry.screen].label) : entry.screen;
    const fullCode = entry.registry ? registryBlock(entry.registry, entry.code) : entry.code;
    const preview = escAttr(fullCode.replace(/\s+/g, ' ').trim().slice(0, 140));
    const editTitle = escAttr(t('script.edit'));
    return `
      <div class="history-item${editingScriptId === entry.id ? ' editing' : ''}" data-id="${escAttr(entry.id)}">
        <div class="history-item-main">
          <span class="history-item-title">${escAttr(label)}</span>
          <code class="history-item-code">${preview}</code>
        </div>
        <div class="history-actions">
          <button type="button" class="btn-icon" data-action="edit" title="${editTitle}" aria-label="${editTitle}">&#9998;</button>
          <button type="button" class="btn-icon" data-action="up" title="${escAttr(t('script.moveUp'))}" aria-label="${escAttr(t('script.moveUp'))}" ${idx === 0 ? 'disabled' : ''}>↑</button>
          <button type="button" class="btn-icon" data-action="down" title="${escAttr(t('script.moveDown'))}" aria-label="${escAttr(t('script.moveDown'))}" ${idx === items.length - 1 ? 'disabled' : ''}>↓</button>
          <button type="button" class="btn-icon remove-btn" data-action="remove" title="${escAttr(t('common.remove'))}" aria-label="${escAttr(t('common.remove'))}">&times;</button>
        </div>
      </div>`;
  }).join('');
  $$('.history-item', list).forEach(el => {
    const id = el.dataset.id;
    el.querySelector('[data-action="edit"]').addEventListener('click', () => startEditScriptItem(id));
    el.querySelector('[data-action="remove"]').addEventListener('click', () => removeScriptItem(id));
    el.querySelector('[data-action="up"]').addEventListener('click', () => moveScriptItem(id, -1));
    el.querySelector('[data-action="down"]').addEventListener('click', () => moveScriptItem(id, 1));
  });
}

/* ------------------------------------------------------------------ */
/* Shared small builders                                              */
/* ------------------------------------------------------------------ */
function exampleButton(id) {
  return `<button type="button" class="btn btn-secondary" id="${id}">${t('btn.example')}</button>`;
}

function bindExample(id, generateId, apply) {
  $(`#${id}`).addEventListener('click', () => {
    apply();
    $(`#${generateId}`).click();
  });
}

function clearButton() {
  return `<button type="button" class="btn-ghost js-clear-screen">${t('btn.clear')}</button>`;
}

/* ------------------------------------------------------------------ */
/* Validation                                                         */
/* ------------------------------------------------------------------ */
const ID_RE = /^[a-z0-9_.-]+:[a-z0-9_/.-]+$/i;

const VALIDATORS = {
  id: el => ID_RE.test(el.value.trim().replace(/^#/, '')),
  modId: el => /^[a-z0-9_.-]+$/.test(el.value.trim()),
  qty: el => /^\d+$/.test(el.value.trim()) && Number(el.value.trim()) >= 1,
  chance: el => {
    const n = Number(el.value.trim());
    return Number.isFinite(n) && n >= 0 && n <= 1;
  },
  amount: el => {
    const n = Number(el.value.trim());
    return Number.isFinite(n) && n > 0;
  },
  idList: el => splitCsv(el.value).every(id => ID_RE.test(id)),
  int: el => /^-?\d+$/.test(el.value.trim()),
  nonNegativeInt: el => /^\d+$/.test(el.value.trim()),
  posIntList: el => splitCsv(el.value).every(v => /^\d+$/.test(v) && Number(v) >= 1)
};

const VALIDATION_MSG = {
  id: 'validation.id',
  modId: 'validation.modId',
  qty: 'validation.qty',
  chance: 'validation.chance',
  amount: 'validation.amount',
  idList: 'validation.idList',
  int: 'validation.int',
  nonNegativeInt: 'validation.nonNegativeInt',
  posIntList: 'validation.amount'
};

/* Generate checks the page again on the spot, so it never waits for a check still pending from typing. */
function validateForm() {
  const first = RecipeForm.submit();
  if (!first) return true;
  showToast(first.text === t('validation.required') ? t('common.errFields') : first.text, 'error');
  first.el.focus();
  return false;
}

function moveControls(list, row, onReorder = () => {}) {
  const wrap = document.createElement('div');
  wrap.className = 'row-move';
  const upTitle = escAttr(t('btn.up'));
  const downTitle = escAttr(t('btn.down'));
  wrap.innerHTML = `
    <button type="button" class="btn-icon move-up" title="${upTitle}" aria-label="${upTitle}">&#8593;</button>
    <button type="button" class="btn-icon move-down" title="${downTitle}" aria-label="${downTitle}">&#8595;</button>`;
  wrap.querySelector('.move-up').addEventListener('click', () => {
    const prev = row.previousElementSibling;
    if (!prev) return;
    list.insertBefore(row, prev);
    onReorder();
  });
  wrap.querySelector('.move-down').addEventListener('click', () => {
    const next = row.nextElementSibling;
    if (!next) return;
    list.insertBefore(next, row);
    onReorder();
  });
  return wrap;
}

function field(label, inputHtml, hint = '') {
  return `
    <label class="field">
      <span class="field-label">${label}</span>
      ${inputHtml}
      ${hint ? `<span class="field-hint">${hint}</span>` : ''}
    </label>`;
}

function textInput(id, placeholder = '', { mono = true, value = '', small = false, v = 'id', ids = v === 'id' ? 'item' : '' } = {}) {
  const cls = ['input', mono ? 'mono' : '', small ? 'input-sm' : ''].filter(Boolean).join(' ');
  return `<input type="text" id="${id}" class="${cls}" placeholder="${escAttr(placeholder)}" value="${escAttr(value)}" ${v ? `data-v="${v}"` : ''}${ids ? ` data-ids="${ids}"` : ''} spellcheck="false" autocomplete="off">`;
}

function escAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* ------------------------------------------------------------------ */
/* Fan recipes (splashing / haunting)                                 */
/* ------------------------------------------------------------------ */
function createFanScreen(kind) {
  const id = { splashing: 'sp', haunting: 'ha', milling: 'ml' }[kind];
  const isPurple = kind === 'haunting';
  return {
    label: `${kind}.label`,
    title: `${kind}.title`,
    accentWord: `${kind}.accent`,
    desc: `${kind}.desc`,
    badge: 'common.create',
    accent: isPurple ? 'purple' : 'blue',
    render(root) {
      root.innerHTML = `
        <div class="field">
          <span class="field-label">${t('common.input')}</span>
          <div style="display:flex; align-items:center; gap:10px;">
            <label class="check" title="${escAttr(t('common.inputTagTitle'))}">
              <input type="checkbox" id="${id}-tag">
              <span class="tag-pill">#</span>
            </label>
            <input type="text" id="${id}-in" class="input mono" placeholder="mod:item_id" data-v="id" data-ids="item" spellcheck="false" autocomplete="off" style="flex:1;">
          </div>
          <span class="field-hint">${t('common.inputTagHint')}</span>
        </div>

        <div class="section-divider"></div>
        <div class="subsection-title">${t('common.results')}</div>
        <div id="${id}-list" class="output-rows"></div>
        <div class="list-toolbar">
          <button type="button" class="btn btn-secondary" id="${id}-add">${t('common.addOutput')}</button>
        </div>

        <div class="actions">
          <button type="button" class="btn btn-primary ${isPurple ? 'btn-purple' : 'btn-blue'}" id="${id}-generate">${t(`${kind}.generate`)}</button>
          ${exampleButton(`${id}-example`)}
          ${clearButton()}
        </div>
      `;

      const list = $(`#${id}-list`);
      function addOutput(defaults = {}) {
        const row = document.createElement('div');
        row.className = 'output-row';
        row.dataset.rowId = uid();
        row.innerHTML = `
          <input type="text" class="input mono out-item" placeholder="mod:item_id" data-v="id" data-ids="item" spellcheck="false" autocomplete="off" value="${escAttr(defaults.item || '')}" aria-label="${escAttr(t('common.item'))}">
          <input type="number" class="input mono out-qty" min="1" data-v="qty" value="${escAttr(defaults.qty || '1')}" title="${escAttr(t('common.qty'))}" aria-label="${escAttr(t('common.qty'))}">
          <input type="text" class="input mono out-chance" data-v="chance" value="${escAttr(defaults.chance || '1.0')}" title="${escAttr(t('common.chance'))}" aria-label="${escAttr(t('common.chance'))}">
          <button type="button" class="btn-icon out-del" title="${escAttr(t('common.remove'))}" aria-label="${escAttr(t('common.remove'))}">&times;</button>
        `;
        row.insertBefore(moveControls(list, row), row.querySelector('.out-del'));
        row.querySelector('.out-del').addEventListener('click', () => {
          if (list.children.length <= 1) { row.querySelector('.out-item').value = ''; return; }
          row.remove();
        });
        list.appendChild(row);
      }

      addOutput();
      $(`#${id}-add`).addEventListener('click', () => addOutput());

      $(`#${id}-generate`).addEventListener('click', () => {
        const inp = $(`#${id}-in`).value.trim();
        if (!inp) { showToast(t('common.errInput'), 'error'); $(`#${id}-in`).focus(); return; }
        const tag = $(`#${id}-tag`).checked ? '#' : '';
        const results = [];
        $$('.output-row', list).forEach(row => {
          const item = row.querySelector('.out-item').value.trim();
          if (!item) return;
          const qty = row.querySelector('.out-qty').value.trim() || '1';
          const chance = row.querySelector('.out-chance').value.trim() || '1.0';
          results.push(`      Item.of('${esc(item)}', ${qty}).withChance(${chance})`);
        });
        if (!results.length) { showToast(t('common.errOneOutput'), 'error'); return; }
        generateAndCopy(`  event.recipes.create.${kind}(\n    [\n${results.join(',\n')}\n    ],\n    '${tag}${esc(inp)}'\n  )`);
      });

      bindExample(`${id}-example`, `${id}-generate`, () => {
        list.innerHTML = '';
        $(`#${id}-tag`).checked = false;
        if (kind === 'splashing') {
          $(`#${id}-in`).value = 'create:crushed_raw_iron';
          addOutput({ item: 'minecraft:iron_nugget', qty: '9', chance: '1.0' });
          addOutput({ item: 'minecraft:gold_nugget', qty: '1', chance: '0.25' });
        } else if (kind === 'haunting') {
          $(`#${id}-in`).value = 'minecraft:stone';
          addOutput({ item: 'minecraft:blackstone', qty: '1', chance: '1.0' });
        } else {
          $(`#${id}-in`).value = 'minecraft:gravel';
          addOutput({ item: 'minecraft:flint', qty: '1', chance: '1.0' });
          addOutput({ item: 'minecraft:iron_nugget', qty: '1', chance: '0.25' });
        }
      });
    }
  };
}

/* ------------------------------------------------------------------ */
/* Screen definitions                                                 */
/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
/* ForgeWeave datapack registry screens                                */
/* ------------------------------------------------------------------ */
const FW_REG = {
  fwMelting: 'forgeweave:melting_recipe',
  fwCasting: 'forgeweave:casting_recipe',
  fwAlloy: 'forgeweave:alloy_recipe',
  fwFuel: 'forgeweave:smeltery_fuel',
  fwEntityMelting: 'forgeweave:entity_melting_recipe',
  fwCoreTransform: 'forgeweave:core_transform_recipe',
  fwModifier: 'forgeweave:modifier_recipe',
  fwEmbossing: 'forgeweave:embossing_recipe',
  fwWorktable: 'forgeweave:worktable_recipe'
};

function numInput(id, placeholder, v = 'qty') {
  return `<input type="text" inputmode="numeric" id="${id}" class="input mono" placeholder="${escAttr(placeholder)}" data-v="${v}" spellcheck="false" autocomplete="off">`;
}

function tagInputField(tagId, inputId, label, placeholder, hint = t('common.inputTagHint'), ids = 'item') {
  return `
    <div class="field">
      <span class="field-label">${label}</span>
      <div style="display:flex; align-items:center; gap:10px;">
        <label class="check" title="${escAttr(t('common.tagTitle'))}">
          <input type="checkbox" id="${tagId}">
          <span class="tag-pill">#</span>
        </label>
        <input type="text" id="${inputId}" class="input mono" placeholder="${escAttr(placeholder)}" data-v="id" data-ids="${ids}" spellcheck="false" autocomplete="off" style="flex:1;">
      </div>
      <span class="field-hint">${hint}</span>
    </div>`;
}

function addonSelect(id, options) {
  return `<select id="${id}" class="select">${options.map(([value, label]) => `<option value="${escAttr(value)}">${t(label)}</option>`).join('')}</select>`;
}

function addonActions(prefix, generateKey, btnClass = 'btn-orange') {
  return `
    <div class="actions">
      <button type="button" class="btn btn-primary ${btnClass}" id="${prefix}-generate">${t(generateKey)}</button>
      ${exampleButton(`${prefix}-example`)}
      ${clearButton()}
    </div>`;
}

function fwScreen(key, short, accentKey, accentColor, render) {
  return {
    label: `nav.${key}.label`,
    title: `fw.${short}.title`,
    accentWord: accentKey,
    desc: `fw.${short}.desc`,
    badge: 'common.forgeweave',
    accent: accentColor,
    render
  };
}

function fwRowDel() {
  return `<button type="button" class="btn-icon fw-row-del" title="${escAttr(t('common.remove'))}" aria-label="${escAttr(t('common.remove'))}">&times;</button>`;
}

const FORGEWEAVE_SCREENS = {
  fwMelting: fwScreen('fwMelting', 'melting', 'fw.melting.accent', 'orange', (root) => {
    root.innerHTML = `
      ${field(t('fw.id'), textInput('fwm-id', t('fw.idPlaceholder'), { ids: '' }))}
      ${tagInputField('fwm-tag', 'fwm-in', t('fw.melting.in'), 'c:ingots/iron')}
      <div class="field-row">
        ${field(t('fw.fluid'), textInput('fwm-fluid', 'forgeweave:molten_iron', { v: 'id', ids: 'fluid' }))}
        ${field(t('fw.mb'), numInput('fwm-amount', '144'))}
      </div>
      <div class="field-row">
        ${field(t('fw.melting.temp'), numInput('fwm-temp', '1200'))}
        ${field(t('fw.melting.yield'), addonSelect('fwm-yield', [
          ['', 'fw.melting.yieldNone'],
          ['ore', 'fw.melting.yieldOre'],
          ['processed_ore', 'fw.melting.yieldProcessed']
        ]))}
      </div>
      <div class="field-hint" style="margin-top:-8px;">${t('fw.melting.yieldHint')}</div>
      <div class="section-divider"></div>
      <div class="subsection-title">${t('fw.melting.bpFluid')} ${t('fw.optional')}</div>
      <div class="field-row">
        ${field(t('fw.melting.bpFluid'), textInput('fwm-bp-fluid', 'forgeweave:steam', { v: 'id', ids: 'fluid' }))}
        ${field(t('fw.melting.bpAmount'), numInput('fwm-bp-amount', '20'))}
      </div>
      ${addonActions('fwm', 'fw.melting.generate')}
    `;
    $('#fwm-bp-fluid').dataset.needs = '#fwm-bp-amount';
    $('#fwm-bp-amount').dataset.needs = '#fwm-bp-fluid';
    bindExample('fwm-example', 'fwm-generate', () => {
      $('#fwm-id').value = 'mypack:molten_mythril';
      $('#fwm-in').value = 'c:ingots/mythril';
      $('#fwm-tag').checked = true;
      $('#fwm-fluid').value = 'forgeweave:molten_iron';
      $('#fwm-amount').value = '144';
      $('#fwm-temp').value = '1200';
      $('#fwm-yield').value = '';
      $('#fwm-bp-fluid').value = '';
      $('#fwm-bp-amount').value = '';
    });
    $('#fwm-generate').addEventListener('click', () => {
      const id = $('#fwm-id').value.trim();
      const inp = $('#fwm-in').value.trim();
      const fluid = $('#fwm-fluid').value.trim();
      const amount = $('#fwm-amount').value.trim();
      if (!id || !inp || !fluid || !amount) { showToast(t('fw.errFields'), 'error'); return; }
      const data = {
        input: jsonIngredient(inp, $('#fwm-tag').checked),
        fluid,
        amount: Number(amount)
      };
      const temp = $('#fwm-temp').value.trim();
      if (temp) data.temperature = Number(temp);
      const oreFlag = $('#fwm-yield').value;
      if (oreFlag) data[oreFlag] = true;
      const bpFluid = $('#fwm-bp-fluid').value.trim();
      const bpAmount = $('#fwm-bp-amount').value.trim();
      if (bpFluid || bpAmount) {
        if (!bpFluid || !bpAmount) {
          showToast(t('fw.melting.errBp'), 'error');
          (!bpFluid ? $('#fwm-bp-fluid') : $('#fwm-bp-amount')).focus();
          return;
        }
        data.byproduct = { fluid: bpFluid, amount: Number(bpAmount) };
      }
      fwGenerate(FW_REG.fwMelting, id, data);
    });
  }),

  fwCasting: fwScreen('fwCasting', 'casting', 'fw.casting.accent', 'orange', (root) => {
    root.innerHTML = `
      ${field(t('fw.id'), textInput('fwc-id', t('fw.idPlaceholder'), { ids: '' }))}
      <div class="field-row">
        ${field(t('fw.casting.station'), addonSelect('fwc-station', [
          ['table', 'fw.casting.table'],
          ['basin', 'fw.casting.basin']
        ]))}
        ${field(t('fw.mb'), numInput('fwc-amount', '288'))}
      </div>
      ${tagInputField('fwc-cast-tag', 'fwc-cast', t('fw.casting.cast'), 'forgeweave:cast_pickaxe_head')}
      <div class="field-row">
        ${field(t('fw.casting.fluid'), textInput('fwc-fluid', 'forgeweave:molten_iron', { v: 'id', ids: 'fluid' }), t('fw.casting.fluidHint'))}
        ${field(t('fw.casting.time'), numInput('fwc-time', '40'))}
      </div>
      <div class="section-divider"></div>
      ${field(t('fw.casting.result'), textInput('fwc-result', 'forgeweave:pickaxe_head', { v: 'id' }))}
      <div class="field-row">
        ${field(t('fw.casting.resultTags'), textInput('fwc-tags', 'c:ingots/lead', { v: 'idList', ids: 'itemTag' }), t('fw.casting.resultTagsHint'))}
        ${field(t('fw.casting.prefer'), textInput('fwc-prefer', 'mekanism, create', { v: '' }), t('fw.casting.preferHint'))}
      </div>
      <div class="field-row">
        ${field(t('fw.casting.priority'), numInput('fwc-priority', '-1', 'int'))}
        <div class="field">
          <span class="field-label">&nbsp;</span>
          <label class="check"><input type="checkbox" id="fwc-consumes"><span class="check-label">${t('fw.casting.consumes')}</span></label>
          <label class="check"><input type="checkbox" id="fwc-result-in-input"><span class="check-label">${t('fw.casting.resultInInput')}</span></label>
        </div>
      </div>
      ${addonActions('fwc', 'fw.casting.generate')}
    `;
    bindExample('fwc-example', 'fwc-generate', () => {
      $('#fwc-id').value = 'mypack:iron_pickaxe_head';
      $('#fwc-station').value = 'table';
      $('#fwc-amount').value = '288';
      $('#fwc-cast').value = 'forgeweave:cast_pickaxe_head';
      $('#fwc-cast-tag').checked = false;
      $('#fwc-fluid').value = 'forgeweave:molten_iron';
      $('#fwc-time').value = '';
      $('#fwc-result').value = 'forgeweave:pickaxe_head';
      $('#fwc-tags').value = '';
      $('#fwc-prefer').value = '';
      $('#fwc-priority').value = '';
      $('#fwc-consumes').checked = false;
      $('#fwc-result-in-input').checked = false;
    });
    $('#fwc-generate').addEventListener('click', () => {
      const id = $('#fwc-id').value.trim();
      const amount = $('#fwc-amount').value.trim();
      if (!id || !amount) { showToast(t('fw.errFields'), 'error'); return; }
      const tags = splitCsv($('#fwc-tags').value);
      const resultItem = $('#fwc-result').value.trim();
      if (!tags.length && !resultItem) { showToast(t('fw.casting.errResult'), 'error'); $('#fwc-result').focus(); return; }
      const data = { station: $('#fwc-station').value };
      const cast = $('#fwc-cast').value.trim();
      if (cast) data.cast = jsonIngredient(cast, $('#fwc-cast-tag').checked);
      const fluid = $('#fwc-fluid').value.trim();
      if (fluid) data.fluid = fluid;
      data.amount = Number(amount);
      if (tags.length) {
        data.result = { common_tag: tags };
        const prefer = splitCsv($('#fwc-prefer').value);
        if (prefer.length) data.result.prefer = prefer;
      } else {
        data.result = { id: resultItem };
      }
      const time = $('#fwc-time').value.trim();
      if (time) data.time = Number(time);
      if ($('#fwc-consumes').checked) data.consumes_cast = true;
      if ($('#fwc-result-in-input').checked) data.result_in_input = true;
      const priority = $('#fwc-priority').value.trim();
      if (priority !== '') data.priority = Number(priority);
      fwGenerate(FW_REG.fwCasting, id, data);
    });
  }),

  fwAlloy: fwScreen('fwAlloy', 'alloy', 'fw.alloy.accent', 'orange', (root) => {
    root.innerHTML = `
      ${field(t('fw.id'), textInput('fwa-id', t('fw.idPlaceholder'), { ids: '' }))}
      <div class="section-divider"></div>
      <div class="subsection-title">${t('fw.alloy.inputs')}</div>
      <div id="fwa-inputs" class="output-rows"></div>
      <div class="list-toolbar">
        <button type="button" class="btn btn-secondary" id="fwa-add">${t('fw.alloy.addInput')}</button>
      </div>
      <div class="section-divider"></div>
      <div class="field-row">
        ${field(t('fw.alloy.resultFluid'), textInput('fwa-out-fluid', 'forgeweave:molten_brass', { v: 'id', ids: 'fluid' }))}
        ${field(t('fw.alloy.resultAmount'), numInput('fwa-out-amount', '288'))}
      </div>
      ${field(t('fw.alloy.priority'), numInput('fwa-priority', '1', 'int'))}
      ${addonActions('fwa', 'fw.alloy.generate')}
    `;
    const list = $('#fwa-inputs');
    function addRow(defaults = {}) {
      const row = document.createElement('div');
      row.className = 'fw-fluid-row output-row';
      row.dataset.rowId = uid();
      row.innerHTML = `
        <input type="text" class="input mono fw-in-fluid" placeholder="forgeweave:molten_iron" data-v="id" data-ids="fluid" spellcheck="false" autocomplete="off" value="${escAttr(defaults.fluid || '')}" aria-label="${escAttr(t('fw.fluid'))}">
        <input type="text" inputmode="numeric" class="input mono fw-in-amount" placeholder="144" data-v="qty" data-needs=".fw-in-fluid" value="${escAttr(defaults.amount || '')}" title="${escAttr(t('fw.mb'))}" aria-label="${escAttr(t('fw.mb'))}">
        ${fwRowDel()}
      `;
      row.insertBefore(moveControls(list, row), row.querySelector('.fw-row-del'));
      row.querySelector('.fw-row-del').addEventListener('click', () => {
        if (list.children.length <= 1) {
          row.querySelector('.fw-in-fluid').value = '';
          row.querySelector('.fw-in-amount').value = '';
          return;
        }
        row.remove();
      });
      list.appendChild(row);
    }
    addRow();
    addRow();
    $('#fwa-add').addEventListener('click', () => addRow());
    bindExample('fwa-example', 'fwa-generate', () => {
      list.innerHTML = '';
      addRow({ fluid: 'forgeweave:molten_copper', amount: '144' });
      addRow({ fluid: 'forgeweave:molten_zinc', amount: '144' });
      $('#fwa-id').value = 'mypack:molten_brass';
      $('#fwa-out-fluid').value = 'forgeweave:molten_brass';
      $('#fwa-out-amount').value = '288';
      $('#fwa-priority').value = '';
    });
    $('#fwa-generate').addEventListener('click', () => {
      const id = $('#fwa-id').value.trim();
      const outFluid = $('#fwa-out-fluid').value.trim();
      const outAmount = $('#fwa-out-amount').value.trim();
      if (!id || !outFluid || !outAmount) { showToast(t('fw.errFields'), 'error'); return; }
      const inputs = [];
      $$('.fw-fluid-row', list).forEach(row => {
        const fluid = row.querySelector('.fw-in-fluid').value.trim();
        const amount = row.querySelector('.fw-in-amount').value.trim();
        if (fluid && amount) inputs.push({ fluid, amount: Number(amount) });
      });
      if (inputs.length < 2) { showToast(t('fw.alloy.errInputs'), 'error'); return; }
      if (inputs.some(i => i.fluid === outFluid)) { showToast(t('fw.alloy.errSameFluid'), 'error'); $('#fwa-out-fluid').focus(); return; }
      const data = { inputs, result: { fluid: outFluid, amount: Number(outAmount) } };
      const priority = $('#fwa-priority').value.trim();
      if (priority !== '') data.priority = Number(priority);
      fwGenerate(FW_REG.fwAlloy, id, data);
    });
  }),

  fwFuel: fwScreen('fwFuel', 'fuel', 'fw.fuel.accent', 'orange', (root) => {
    root.innerHTML = `
      ${field(t('fw.id'), textInput('fwf-id', t('fw.idPlaceholder'), { ids: '' }))}
      <div class="field-row">
        ${field(t('fw.fluid'), textInput('fwf-fluid', 'minecraft:lava', { v: 'id', ids: 'fluid' }))}
        ${field(t('fw.mb'), numInput('fwf-amount', '50'))}
      </div>
      <div class="field-row">
        ${field(t('fw.fuel.duration'), numInput('fwf-duration', '100'), t('fw.fuel.durationHint'))}
        ${field(t('fw.fuel.temp'), numInput('fwf-temp', '1300'))}
      </div>
      ${addonActions('fwf', 'fw.fuel.generate')}
    `;
    bindExample('fwf-example', 'fwf-generate', () => {
      $('#fwf-id').value = 'mypack:lava_fuel';
      $('#fwf-fluid').value = 'minecraft:lava';
      $('#fwf-amount').value = '50';
      $('#fwf-duration').value = '100';
      $('#fwf-temp').value = '';
    });
    $('#fwf-generate').addEventListener('click', () => {
      const id = $('#fwf-id').value.trim();
      const fluid = $('#fwf-fluid').value.trim();
      const amount = $('#fwf-amount').value.trim();
      const duration = $('#fwf-duration').value.trim();
      if (!id || !fluid || !amount || !duration) { showToast(t('fw.errFields'), 'error'); return; }
      const data = { fluid, amount: Number(amount), duration: Number(duration) };
      const temp = $('#fwf-temp').value.trim();
      if (temp) data.temperature = Number(temp);
      fwGenerate(FW_REG.fwFuel, id, data);
    });
  }),

  fwEntityMelting: fwScreen('fwEntityMelting', 'entity', 'fw.entity.accent', 'orange', (root) => {
    root.innerHTML = `
      ${field(t('fw.id'), textInput('fwe-id', t('fw.idPlaceholder'), { ids: '' }))}
      ${field(t('fw.entity.entities'), textInput('fwe-entities', 'minecraft:blaze, minecraft:magma_cube', { v: 'idList' }), t('fw.entity.entitiesHint'))}
      <div class="field-row">
        ${field(t('fw.fluid'), textInput('fwe-fluid', 'forgeweave:blazing_blood', { v: 'id', ids: 'fluid' }))}
        ${field(t('fw.mb'), numInput('fwe-amount', '20'))}
      </div>
      ${addonActions('fwe', 'fw.entity.generate')}
    `;
    bindExample('fwe-example', 'fwe-generate', () => {
      $('#fwe-id').value = 'mypack:blaze_melting';
      $('#fwe-entities').value = 'minecraft:blaze, minecraft:magma_cube';
      $('#fwe-fluid').value = 'forgeweave:blazing_blood';
      $('#fwe-amount').value = '20';
    });
    $('#fwe-generate').addEventListener('click', () => {
      const id = $('#fwe-id').value.trim();
      const entities = splitCsv($('#fwe-entities').value);
      const fluid = $('#fwe-fluid').value.trim();
      const amount = $('#fwe-amount').value.trim();
      if (!id || !entities.length || !fluid || !amount) { showToast(t('fw.errFields'), 'error'); return; }
      fwGenerate(FW_REG.fwEntityMelting, id, { entities, fluid, amount: Number(amount) });
    });
  }),

  fwCoreTransform: fwScreen('fwCoreTransform', 'core', 'fw.core.accent', 'purple', (root) => {
    root.innerHTML = `
      ${field(t('fw.id'), textInput('fwct-id', t('fw.idPlaceholder'), { ids: '' }))}
      <div class="field-row">
        ${field(t('fw.core.from'), textInput('fwct-from', 'forgeweave:end_core', { v: 'id', ids: 'block' }))}
        ${field(t('fw.core.to'), textInput('fwct-to', 'forgeweave:deep_core', { v: 'id', ids: 'block' }))}
      </div>
      <div class="field-row">
        ${field(t('fw.fluid'), textInput('fwct-fluid', 'forgeweave:deep_blood', { v: 'id', ids: 'fluid' }))}
        ${field(t('fw.mb'), numInput('fwct-amount', '2000'))}
      </div>
      ${addonActions('fwct', 'fw.core.generate', 'btn-purple')}
    `;
    bindExample('fwct-example', 'fwct-generate', () => {
      $('#fwct-id').value = 'mypack:deep_core';
      $('#fwct-from').value = 'forgeweave:end_core';
      $('#fwct-to').value = 'forgeweave:deep_core';
      $('#fwct-fluid').value = 'forgeweave:deep_blood';
      $('#fwct-amount').value = '2000';
    });
    $('#fwct-generate').addEventListener('click', () => {
      const id = $('#fwct-id').value.trim();
      const fluid = $('#fwct-fluid').value.trim();
      const fromBlock = $('#fwct-from').value.trim();
      const toBlock = $('#fwct-to').value.trim();
      const amount = $('#fwct-amount').value.trim();
      if (!id || !fluid || !fromBlock || !toBlock || !amount) { showToast(t('fw.errFields'), 'error'); return; }
      fwGenerate(FW_REG.fwCoreTransform, id, { fluid, from_block: fromBlock, to_block: toBlock, amount: Number(amount) });
    });
  }),

  fwModifier: fwScreen('fwModifier', 'modifier', 'fw.modifier.accent', 'purple', (root) => {
    root.innerHTML = `
      ${field(t('fw.id'), textInput('fwmd-id', t('fw.idPlaceholder'), { ids: '' }))}
      <div class="field-row">
        ${field(t('fw.modifier.modifier'), textInput('fwmd-modifier', 'forgeweave:haste', { v: 'id', ids: '' }))}
        ${field(t('fw.modifier.maxLevel'), numInput('fwmd-max-level', '1', 'qty'))}
      </div>
      <div class="section-divider"></div>
      <div class="subsection-title">${t('fw.modifier.reagents')}</div>
      <div id="fwmd-reagents" class="output-rows"></div>
      <div class="list-toolbar">
        <button type="button" class="btn btn-secondary" id="fwmd-add">${t('fw.modifier.addReagent')}</button>
      </div>
      <div class="section-divider"></div>
      <div class="field-row">
        ${field(t('fw.modifier.cost'), numInput('fwmd-cost', '1'))}
        ${field(t('fw.modifier.costPerLevel'), textInput('fwmd-cost-levels', '1, 2, 3', { v: 'posIntList' }), t('fw.modifier.costPerLevelHint'))}
      </div>
      <label class="check"><input type="checkbox" id="fwmd-require-all"><span class="check-label">${t('fw.modifier.requireAll')}</span></label>
      ${addonActions('fwmd', 'fw.modifier.generate', 'btn-purple')}
    `;
    const list = $('#fwmd-reagents');
    function addRow(defaults = {}) {
      const row = document.createElement('div');
      row.className = 'fw-reagent-row output-row';
      row.dataset.rowId = uid();
      row.innerHTML = `
        <label class="check" title="${escAttr(t('fw.tagTitle'))}">
          <input type="checkbox" class="fw-re-tag" ${defaults.tag ? 'checked' : ''}>
          <span class="tag-pill">#</span>
        </label>
        <input type="text" class="input mono fw-re-ing" placeholder="minecraft:redstone" data-v="id" data-ids="item" spellcheck="false" autocomplete="off" value="${escAttr(defaults.ingredient || '')}" aria-label="${escAttr(t('fw.ingredient'))}">
        <input type="text" inputmode="numeric" class="input mono fw-re-units" placeholder="1" data-v="qty" value="${escAttr(defaults.units || '')}" title="${escAttr(t('fw.modifier.units'))}" aria-label="${escAttr(t('fw.modifier.units'))}">
        ${fwRowDel()}
      `;
      row.insertBefore(moveControls(list, row), row.querySelector('.fw-row-del'));
      row.querySelector('.fw-row-del').addEventListener('click', () => {
        if (list.children.length <= 1) {
          row.querySelector('.fw-re-ing').value = '';
          row.querySelector('.fw-re-units').value = '';
          row.querySelector('.fw-re-tag').checked = false;
          return;
        }
        row.remove();
      });
      list.appendChild(row);
    }
    addRow();
    $('#fwmd-add').addEventListener('click', () => addRow());
    bindExample('fwmd-example', 'fwmd-generate', () => {
      list.innerHTML = '';
      addRow({ ingredient: 'minecraft:redstone' });
      addRow({ ingredient: 'minecraft:redstone_block', units: '9' });
      $('#fwmd-id').value = 'mypack:haste';
      $('#fwmd-modifier').value = 'forgeweave:haste';
      $('#fwmd-max-level').value = '250';
      $('#fwmd-cost').value = '1';
      $('#fwmd-cost-levels').value = '';
      $('#fwmd-require-all').checked = false;
    });
    $('#fwmd-generate').addEventListener('click', () => {
      const id = $('#fwmd-id').value.trim();
      const modifier = $('#fwmd-modifier').value.trim();
      const maxLevel = $('#fwmd-max-level').value.trim();
      if (!id || !modifier || !maxLevel) { showToast(t('fw.errFields'), 'error'); return; }
      const reagents = [];
      $$('.fw-reagent-row', list).forEach(row => {
        const ing = row.querySelector('.fw-re-ing').value.trim();
        if (!ing) return;
        const entry = { ingredient: jsonIngredient(ing, row.querySelector('.fw-re-tag').checked) };
        const units = row.querySelector('.fw-re-units').value.trim();
        if (units) entry.units = Number(units);
        reagents.push(entry);
      });
      if (!reagents.length) { showToast(t('fw.modifier.errReagents'), 'error'); return; }
      const data = { modifier, reagents };
      const cost = $('#fwmd-cost').value.trim();
      if (cost) data.cost = Number(cost);
      data.max_level = Number(maxLevel);
      const levels = splitCsv($('#fwmd-cost-levels').value);
      if (levels.length) data.cost_per_level = levels.map(Number);
      if ($('#fwmd-require-all').checked) data.require_all_reagents = true;
      fwGenerate(FW_REG.fwModifier, id, data);
    });
  }),

  fwEmbossing: fwScreen('fwEmbossing', 'embossing', 'fw.embossing.accent', 'purple', (root) => {
    root.innerHTML = `
      ${field(t('fw.id'), textInput('fwem-id', t('fw.idPlaceholder'), { ids: '' }))}
      <div class="section-divider"></div>
      <div class="subsection-title">${t('fw.embossing.reagents')}</div>
      <div id="fwem-reagents" class="output-rows"></div>
      <div class="list-toolbar">
        <button type="button" class="btn btn-secondary" id="fwem-add">${t('fw.embossing.addReagent')}</button>
      </div>
      ${addonActions('fwem', 'fw.embossing.generate', 'btn-purple')}
    `;
    const list = $('#fwem-reagents');
    function addRow(defaults = {}) {
      const row = document.createElement('div');
      row.className = 'fw-ing-row output-row';
      row.dataset.rowId = uid();
      row.innerHTML = `
        <label class="check" title="${escAttr(t('fw.tagTitle'))}">
          <input type="checkbox" class="fw-em-tag" ${defaults.tag ? 'checked' : ''}>
          <span class="tag-pill">#</span>
        </label>
        <input type="text" class="input mono fw-em-ing" placeholder="minecraft:gold_block" data-v="id" data-ids="item" spellcheck="false" autocomplete="off" value="${escAttr(defaults.item || '')}" aria-label="${escAttr(t('fw.ingredient'))}">
        ${fwRowDel()}
      `;
      row.insertBefore(moveControls(list, row), row.querySelector('.fw-row-del'));
      row.querySelector('.fw-row-del').addEventListener('click', () => {
        if (list.children.length <= 1) {
          row.querySelector('.fw-em-ing').value = '';
          row.querySelector('.fw-em-tag').checked = false;
          return;
        }
        row.remove();
      });
      list.appendChild(row);
    }
    addRow();
    $('#fwem-add').addEventListener('click', () => addRow());
    bindExample('fwem-example', 'fwem-generate', () => {
      list.innerHTML = '';
      addRow({ item: 'forgeweave:green_slime_crystal' });
      addRow({ item: 'forgeweave:blue_slime_crystal' });
      addRow({ item: 'minecraft:gold_block' });
      $('#fwem-id').value = 'mypack:slime_embossment';
    });
    $('#fwem-generate').addEventListener('click', () => {
      const id = $('#fwem-id').value.trim();
      if (!id) { showToast(t('fw.errFields'), 'error'); return; }
      const reagents = [];
      $$('.fw-ing-row', list).forEach(row => {
        const ing = row.querySelector('.fw-em-ing').value.trim();
        if (ing) reagents.push(jsonIngredient(ing, row.querySelector('.fw-em-tag').checked));
      });
      if (!reagents.length) { showToast(t('fw.embossing.errReagents'), 'error'); return; }
      fwGenerate(FW_REG.fwEmbossing, id, { reagents });
    });
  }),

  fwWorktable: fwScreen('fwWorktable', 'worktable', 'fw.worktable.accent', 'purple', (root) => {
    root.innerHTML = `
      ${field(t('fw.id'), textInput('fwwt-id', t('fw.idPlaceholder'), { ids: '' }))}
      ${field(t('fw.worktable.kind'), addonSelect('fwwt-kind', [
        ['remove', 'fw.worktable.kindRemove'],
        ['sort', 'fw.worktable.kindSort'],
        ['hide_visuals', 'fw.worktable.kindHide'],
        ['show_visuals', 'fw.worktable.kindShow']
      ]))}
      ${tagInputField('fwwt-tag', 'fwwt-in', t('fw.worktable.input'), 'minecraft:wet_sponge')}
      <div class="section-divider"></div>
      <div class="subsection-title">${t('fw.worktable.leftovers')}</div>
      <div id="fwwt-leftovers" class="output-rows"></div>
      <div class="list-toolbar">
        <button type="button" class="btn btn-secondary" id="fwwt-add">${t('fw.worktable.addLeftover')}</button>
      </div>
      ${addonActions('fwwt', 'fw.worktable.generate', 'btn-purple')}
    `;
    const list = $('#fwwt-leftovers');
    function addRow(defaults = {}) {
      const row = document.createElement('div');
      row.className = 'fw-item-row output-row';
      row.dataset.rowId = uid();
      row.innerHTML = `
        <input type="text" class="input mono fw-lo-item" placeholder="minecraft:sponge" data-v="id" data-ids="item" spellcheck="false" autocomplete="off" value="${escAttr(defaults.item || '')}" aria-label="${escAttr(t('fw.item'))}">
        ${fwRowDel()}
      `;
      row.insertBefore(moveControls(list, row), row.querySelector('.fw-row-del'));
      row.querySelector('.fw-row-del').addEventListener('click', () => {
        if (list.children.length <= 1) { row.querySelector('.fw-lo-item').value = ''; return; }
        row.remove();
      });
      list.appendChild(row);
    }
    addRow();
    $('#fwwt-add').addEventListener('click', () => addRow());
    bindExample('fwwt-example', 'fwwt-generate', () => {
      list.innerHTML = '';
      addRow({ item: 'minecraft:sponge' });
      $('#fwwt-id').value = 'mypack:remove_modifier_sponge';
      $('#fwwt-kind').value = 'remove';
      $('#fwwt-in').value = 'minecraft:wet_sponge';
      $('#fwwt-tag').checked = false;
    });
    $('#fwwt-generate').addEventListener('click', () => {
      const id = $('#fwwt-id').value.trim();
      const inp = $('#fwwt-in').value.trim();
      if (!id || !inp) { showToast(t('fw.errFields'), 'error'); return; }
      const data = { kind: $('#fwwt-kind').value, input: jsonIngredient(inp, $('#fwwt-tag').checked) };
      const leftovers = [];
      $$('.fw-item-row', list).forEach(row => {
        const item = row.querySelector('.fw-lo-item').value.trim();
        if (item) leftovers.push({ id: item });
      });
      if (leftovers.length) data.leftovers = leftovers;
      fwGenerate(FW_REG.fwWorktable, id, data);
    });
  })
};

/* ------------------------------------------------------------------ */
/* Shared addon screens (Mekanism / AE2)                               */
/* ------------------------------------------------------------------ */
function addonScreen(key, ns, accentWord, badge, accent, render) {
  return {
    label: `nav.${key}.label`,
    title: `${ns}.title`,
    accentWord,
    desc: `${ns}.desc`,
    badge,
    accent,
    render
  };
}

function itemOutputField(prefix, placeholder, label = t('common.output')) {
  return `
    <div class="field-row">
      ${field(label, textInput(`${prefix}-out`, placeholder))}
      <div class="field narrow">
        <span class="field-label">${t('common.qty')}</span>
        <input type="number" id="${prefix}-out-qty" class="input mono" min="1" data-v="qty" value="1">
      </div>
    </div>`;
}

function mekInputField(prefix, label, placeholder) {
  return `
    <div class="field-row">
      ${tagInputField(`${prefix}-tag`, `${prefix}-in`, label, placeholder)}
      <div class="field narrow">
        <span class="field-label">${t('mek.inputQty')}</span>
        <input type="number" id="${prefix}-qty" class="input mono" min="1" data-v="qty" value="1">
      </div>
    </div>`;
}

function mekItemStack(id, qty) {
  return `Item.of('${esc(id)}', ${qty || '1'})`;
}

function mekItemValue(id, tag, qty) {
  const clean = String(id || '').trim().replace(/^#/, '');
  const amount = String(qty || '1');
  return `${amount === '1' ? '' : `${amount}x `}${tag ? '#' : ''}${clean}`;
}

function mekChemicalValue(id, tag, amount) {
  const clean = String(id || '').trim().replace(/^#/, '');
  return `${amount}x ${tag ? '#' : ''}${clean}`;
}

function mekItemScreen(key, ns, method, prefix, example) {
  return addonScreen(key, ns, 'mekanism.accent', 'common.mekanism', 'blue', (root) => {
    root.innerHTML = `
      ${itemOutputField(prefix, example.out)}
      ${mekInputField(`${prefix}-input`, t('common.input'), example.input)}
      ${addonActions(prefix, `${ns}.generate`, 'btn-blue')}
    `;
    bindExample(`${prefix}-example`, `${prefix}-generate`, () => {
      $(`#${prefix}-out`).value = example.out;
      $(`#${prefix}-out-qty`).value = example.outQty || '1';
      $(`#${prefix}-input-in`).value = example.input;
      $(`#${prefix}-input-qty`).value = example.inputQty || '1';
      $(`#${prefix}-input-tag`).checked = Boolean(example.tag);
    });
    $(`#${prefix}-generate`).addEventListener('click', () => {
      const out = $(`#${prefix}-out`).value.trim();
      const input = $(`#${prefix}-input-in`).value.trim();
      if (!out || !input) { showToast(t('common.inout'), 'error'); return; }
      const inputValue = mekItemValue(input, $(`#${prefix}-input-tag`).checked, $(`#${prefix}-input-qty`).value);
      generateAndCopy(`  event.recipes.mekanism.${method}(\n    ${mekItemStack(out, $(`#${prefix}-out-qty`).value)},\n    '${esc(inputValue)}'\n  )`);
    });
  });
}

function mekChemicalScreen(key, ns, method, prefix, example) {
  return addonScreen(key, ns, 'mekanism.accent', 'common.mekanism', 'purple', (root) => {
    root.innerHTML = `
      ${itemOutputField(prefix, example.out)}
      ${mekInputField(`${prefix}-input`, t('common.input'), example.input)}
      <div class="field-row">
        ${tagInputField(`${prefix}-chemical-tag`, `${prefix}-chemical`, t('mek.chemical'), example.chemical, t('mek.chemicalTagHint'), 'chemical')}
        <div class="field narrow">
          <span class="field-label">${t('mek.chemicalAmount')}</span>
          <input type="number" id="${prefix}-chemical-amount" class="input mono" min="1" data-v="qty" data-needs="#${prefix}-chemical" value="10">
        </div>
      </div>
      <label class="check"><input type="checkbox" id="${prefix}-per-tick"><span class="check-label">${t('mek.perTick')}</span></label>
      ${addonActions(prefix, `${ns}.generate`, 'btn-purple')}
    `;
    bindExample(`${prefix}-example`, `${prefix}-generate`, () => {
      $(`#${prefix}-out`).value = example.out;
      $(`#${prefix}-out-qty`).value = example.outQty || '1';
      $(`#${prefix}-input-in`).value = example.input;
      $(`#${prefix}-input-qty`).value = example.inputQty || '1';
      $(`#${prefix}-input-tag`).checked = Boolean(example.tag);
      $(`#${prefix}-chemical`).value = example.chemical;
      $(`#${prefix}-chemical-tag`).checked = Boolean(example.chemicalTag);
      $(`#${prefix}-chemical-amount`).value = example.amount || '10';
      $(`#${prefix}-per-tick`).checked = Boolean(example.perTick);
    });
    $(`#${prefix}-generate`).addEventListener('click', () => {
      const out = $(`#${prefix}-out`).value.trim();
      const input = $(`#${prefix}-input-in`).value.trim();
      const chemical = $(`#${prefix}-chemical`).value.trim();
      const amount = $(`#${prefix}-chemical-amount`).value.trim();
      if (!out || !input) { showToast(t('common.inout'), 'error'); return; }
      if (!chemical || !amount) { showToast(t('mek.errChemical'), 'error'); return; }
      const args = [
        mekItemStack(out, $(`#${prefix}-out-qty`).value),
        `'${esc(mekItemValue(input, $(`#${prefix}-input-tag`).checked, $(`#${prefix}-input-qty`).value))}'`,
        `'${esc(mekChemicalValue(chemical, $(`#${prefix}-chemical-tag`).checked, amount))}'`
      ];
      if ($(`#${prefix}-per-tick`).checked) args.push('true');
      generateAndCopy(`  event.recipes.mekanism.${method}(\n    ${args.join(',\n    ')}\n  )`);
    });
  });
}

const MEKANISM_SCREENS = {
  mekEnriching: mekItemScreen('mekEnriching', 'mek.enriching', 'enriching', 'mek-enriching', {
    out: 'minecraft:flint', outQty: '2', input: 'minecraft:gravel'
  }),
  mekCrushing: mekItemScreen('mekCrushing', 'mek.crushing', 'crushing', 'mek-crushing', {
    out: 'minecraft:sand', input: 'minecraft:gravel'
  }),
  mekSmelting: mekItemScreen('mekSmelting', 'mek.smelting', 'smelting', 'mek-smelting', {
    out: 'minecraft:iron_ingot', input: 'minecraft:raw_iron'
  }),
  mekCombining: addonScreen('mekCombining', 'mek.combining', 'mekanism.accent', 'common.mekanism', 'blue', (root) => {
    const p = 'mek-combining';
    root.innerHTML = `
      ${itemOutputField(p, 'minecraft:obsidian')}
      ${mekInputField(`${p}-main`, t('mek.mainInput'), 'minecraft:cobblestone')}
      ${mekInputField(`${p}-extra`, t('mek.extraInput'), 'minecraft:water_bucket')}
      ${addonActions(p, 'mek.combining.generate', 'btn-blue')}
    `;
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-out`).value = 'minecraft:obsidian';
      $(`#${p}-out-qty`).value = '1';
      $(`#${p}-main-in`).value = 'minecraft:cobblestone';
      $(`#${p}-main-qty`).value = '1';
      $(`#${p}-main-tag`).checked = false;
      $(`#${p}-extra-in`).value = 'minecraft:water_bucket';
      $(`#${p}-extra-qty`).value = '1';
      $(`#${p}-extra-tag`).checked = false;
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const out = $(`#${p}-out`).value.trim();
      const main = $(`#${p}-main-in`).value.trim();
      const extra = $(`#${p}-extra-in`).value.trim();
      if (!out || !main || !extra) { showToast(t('common.errFields'), 'error'); return; }
      const args = [
        mekItemStack(out, $(`#${p}-out-qty`).value),
        `'${esc(mekItemValue(main, $(`#${p}-main-tag`).checked, $(`#${p}-main-qty`).value))}'`,
        `'${esc(mekItemValue(extra, $(`#${p}-extra-tag`).checked, $(`#${p}-extra-qty`).value))}'`
      ];
      generateAndCopy(`  event.recipes.mekanism.combining(\n    ${args.join(',\n    ')}\n  )`);
    });
  }),
  mekCompressing: mekChemicalScreen('mekCompressing', 'mek.compressing', 'compressing', 'mek-compressing', {
    out: 'mekanism:osmium_ingot', input: 'mekanism:osmium_dust', chemical: 'mekanism:oxygen', amount: '10'
  }),
  mekPurifying: mekChemicalScreen('mekPurifying', 'mek.purifying', 'purifying', 'mek-purifying', {
    out: 'mekanism:clump_iron', input: 'minecraft:raw_iron', chemical: 'mekanism:oxygen', amount: '10'
  }),
  mekInjecting: mekChemicalScreen('mekInjecting', 'mek.injecting', 'injecting', 'mek-injecting', {
    out: 'mekanism:shard_iron', input: 'mekanism:clump_iron', chemical: 'mekanism:hydrogen_chloride', amount: '10'
  }),
  mekInfuser: mekChemicalScreen('mekInfuser', 'mek.infuser', 'metallurgic_infusing', 'mek-infuser', {
    out: 'minecraft:gilded_blackstone', input: 'minecraft:blackstone', chemical: 'mekanism:gold', amount: '20'
  }),
  mekSawing: addonScreen('mekSawing', 'mek.sawing', 'mekanism.accent', 'common.mekanism', 'blue', (root) => {
    const p = 'mek-sawing';
    root.innerHTML = `
      ${itemOutputField(p, 'minecraft:oak_planks', t('mek.mainOutput'))}
      ${mekInputField(`${p}-input`, t('common.input'), 'minecraft:oak_log')}
      <div class="section-divider"></div>
      ${itemOutputField(`${p}-secondary`, 'mekanism:sawdust', t('mek.secondaryOutput'))}
      <div class="field narrow">
        <span class="field-label">${t('mek.secondaryChance')}</span>
        <input type="text" inputmode="decimal" id="${p}-chance" class="input mono" data-v="chance" data-needs="#${p}-secondary-out" value="0.25">
      </div>
      ${addonActions(p, 'mek.sawing.generate', 'btn-blue')}
    `;
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-out`).value = 'minecraft:oak_planks';
      $(`#${p}-out-qty`).value = '6';
      $(`#${p}-input-in`).value = 'minecraft:oak_log';
      $(`#${p}-input-qty`).value = '1';
      $(`#${p}-input-tag`).checked = false;
      $(`#${p}-secondary-out`).value = 'mekanism:sawdust';
      $(`#${p}-secondary-out-qty`).value = '1';
      $(`#${p}-chance`).value = '0.25';
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const main = $(`#${p}-out`).value.trim();
      const secondary = $(`#${p}-secondary-out`).value.trim();
      const input = $(`#${p}-input-in`).value.trim();
      const chanceRaw = $(`#${p}-chance`).value.trim();
      const chance = Number(chanceRaw);
      if (!input) { showToast(t('common.errInput'), 'error'); return; }
      if (!main && !secondary) { showToast(t('mek.errOneOutput'), 'error'); return; }
      if (secondary && (!chanceRaw || chance <= 0)) {
        showToast(t('validation.chance'), 'error');
        $(`#${p}-chance`).focus();
        return;
      }
      if (!main && chance >= 1) { showToast(t('mek.errSecondaryChance'), 'error'); return; }
      const inputValue = `'${esc(mekItemValue(input, $(`#${p}-input-tag`).checked, $(`#${p}-input-qty`).value))}'`;
      let args;
      if (main && secondary) {
        args = [mekItemStack(main, $(`#${p}-out-qty`).value), mekItemStack(secondary, $(`#${p}-secondary-out-qty`).value), String(chance), inputValue];
      } else if (main) {
        args = [mekItemStack(main, $(`#${p}-out-qty`).value), inputValue];
      } else {
        args = [mekItemStack(secondary, $(`#${p}-secondary-out-qty`).value), String(chance), inputValue];
      }
      generateAndCopy(`  event.recipes.mekanism.sawing(\n    ${args.join(',\n    ')}\n  )`);
    });
  })
};

/* ------------------------------------------------------------------ */
/* Mekanism chemical package                                           */
/* ------------------------------------------------------------------ */
function mekChemicalOutputField(prefix, placeholder, label = t('mek.chemicalOutput'), amount = '1000') {
  return `
    <div class="field-row">
      ${field(label, textInput(`${prefix}-out`, placeholder, { ids: 'chemical' }))}
      <div class="field narrow">
        <span class="field-label">${t('mek.chemicalAmount')}</span>
        <input type="number" id="${prefix}-amount" class="input mono" min="1" data-v="qty" data-needs="#${prefix}-out" value="${escAttr(amount)}">
      </div>
    </div>`;
}

function mekChemicalInputField(prefix, label, placeholder, amount = '100') {
  return `
    <div class="field-row">
      ${tagInputField(`${prefix}-tag`, `${prefix}-in`, label, placeholder, t('mek.chemicalTagHint'), 'chemical')}
      <div class="field narrow">
        <span class="field-label">${t('mek.chemicalAmount')}</span>
        <input type="number" id="${prefix}-amount" class="input mono" min="1" data-v="qty" data-needs="#${prefix}-in" value="${escAttr(amount)}">
      </div>
    </div>`;
}

function mekFluidInputField(prefix, label, placeholder, amount = '1000') {
  return `
    <div class="field-row">
      ${tagInputField(`${prefix}-tag`, `${prefix}-in`, label, placeholder, t('mek.fluidTagHint'), 'fluid')}
      <div class="field narrow">
        <span class="field-label">${t('mek.fluidAmount')}</span>
        <input type="number" id="${prefix}-amount" class="input mono" min="1" data-v="qty" data-needs="#${prefix}-in" value="${escAttr(amount)}">
      </div>
    </div>`;
}

function mekFluidOutputField(prefix, label, placeholder, amount = '1000') {
  return `
    <div class="field-row">
      ${field(label, textInput(`${prefix}-out`, placeholder, { ids: 'fluid' }))}
      <div class="field narrow">
        <span class="field-label">${t('mek.fluidAmount')}</span>
        <input type="number" id="${prefix}-amount" class="input mono" min="1" data-v="qty" data-needs="#${prefix}-out" value="${escAttr(amount)}">
      </div>
    </div>`;
}

function mekChemicalOutputValue(id, amount) {
  return `${amount}x ${String(id || '').trim().replace(/^#/, '')}`;
}

function mekGenerate(method, args) {
  generateAndCopy(`  event.recipes.mekanism.${method}(\n    ${args.join(',\n    ')}\n  )`);
}

function mekChemicalOutputJson(id, amount) {
  return { id: String(id || '').trim().replace(/^#/, ''), amount: Number(amount) };
}

function mekChemicalInputJson(id, tag, amount) {
  const clean = String(id || '').trim().replace(/^#/, '');
  return tag ? { tag: clean, amount: Number(amount) } : { chemical: clean, amount: Number(amount) };
}

function mekFluidInputJson(id, tag, amount) {
  const clean = String(id || '').trim().replace(/^#/, '');
  return tag ? { tag: clean, amount: Number(amount) } : { fluid: clean, amount: Number(amount) };
}

function mekSizedItemJson(id, tag, count) {
  const clean = String(id || '').trim().replace(/^#/, '');
  return tag ? { tag: clean, count: Number(count || '1') } : { item: clean, count: Number(count || '1') };
}

Object.assign(MEKANISM_SCREENS, {
  mekChemicalInfusing: addonScreen('mekChemicalInfusing', 'mek.chemicalInfusing', 'mekanism.accent', 'common.mekanism', 'purple', (root) => {
    const p = 'mek-chemical-infusing';
    root.innerHTML = `
      ${mekChemicalOutputField(p, 'mekanism:water_vapor', t('mek.chemicalOutput'), '1')}
      ${mekChemicalInputField(`${p}-left`, t('mek.leftInput'), 'mekanism:hydrogen', '2')}
      ${mekChemicalInputField(`${p}-right`, t('mek.rightInput'), 'mekanism:oxygen', '1')}
      ${addonActions(p, 'mek.chemicalInfusing.generate', 'btn-purple')}
    `;
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-out`).value = 'mekanism:water_vapor';
      $(`#${p}-amount`).value = '1';
      for (const [side, id, amount] of [['left', 'mekanism:hydrogen', '2'], ['right', 'mekanism:oxygen', '1']]) {
        $(`#${p}-${side}-in`).value = id;
        $(`#${p}-${side}-amount`).value = amount;
        $(`#${p}-${side}-tag`).checked = false;
      }
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const out = $(`#${p}-out`).value.trim();
      const left = $(`#${p}-left-in`).value.trim();
      const right = $(`#${p}-right-in`).value.trim();
      if (!out || !left || !right) { showToast(t('common.errFields'), 'error'); return; }
      mekGenerate('chemical_infusing', [
        `'${esc(mekChemicalOutputValue(out, $(`#${p}-amount`).value))}'`,
        `'${esc(mekChemicalValue(left, $(`#${p}-left-tag`).checked, $(`#${p}-left-amount`).value))}'`,
        `'${esc(mekChemicalValue(right, $(`#${p}-right-tag`).checked, $(`#${p}-right-amount`).value))}'`
      ]);
    });
  }),

  mekOxidizing: addonScreen('mekOxidizing', 'mek.oxidizing', 'mekanism.accent', 'common.mekanism', 'purple', (root) => {
    const p = 'mek-oxidizing';
    root.innerHTML = `
      ${mekInputField(`${p}-input`, t('common.input'), 'mekanism:yellow_cake_uranium')}
      ${mekChemicalOutputField(p, 'mekanism:uranium_oxide', t('mek.chemicalOutput'), '100')}
      ${addonActions(p, 'mek.oxidizing.generate', 'btn-purple')}
    `;
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-input-in`).value = 'mekanism:yellow_cake_uranium';
      $(`#${p}-input-qty`).value = '1';
      $(`#${p}-input-tag`).checked = false;
      $(`#${p}-out`).value = 'mekanism:uranium_oxide';
      $(`#${p}-amount`).value = '100';
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const input = $(`#${p}-input-in`).value.trim();
      const out = $(`#${p}-out`).value.trim();
      if (!input || !out) { showToast(t('common.inout'), 'error'); return; }
      mekGenerate('oxidizing', [
        `'${esc(mekChemicalOutputValue(out, $(`#${p}-amount`).value))}'`,
        `'${esc(mekItemValue(input, $(`#${p}-input-tag`).checked, $(`#${p}-input-qty`).value))}'`
      ]);
    });
  }),

  mekDissolution: addonScreen('mekDissolution', 'mek.dissolution', 'mekanism.accent', 'common.mekanism', 'purple', (root) => {
    const p = 'mek-dissolution';
    root.innerHTML = `
      ${mekInputField(`${p}-input`, t('common.input'), 'c:ores/iron')}
      ${mekChemicalInputField(`${p}-chemical`, t('mek.chemical'), 'mekanism:sulfuric_acid', '1')}
      ${mekChemicalOutputField(p, 'mekanism:dirty_iron', t('mek.chemicalOutput'), '1000')}
      <label class="check"><input type="checkbox" id="${p}-per-tick"><span class="check-label">${t('mek.perTick')}</span></label>
      ${addonActions(p, 'mek.dissolution.generate', 'btn-purple')}
    `;
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-input-in`).value = 'c:ores/iron';
      $(`#${p}-input-qty`).value = '1';
      $(`#${p}-input-tag`).checked = true;
      $(`#${p}-chemical-in`).value = 'mekanism:sulfuric_acid';
      $(`#${p}-chemical-amount`).value = '1';
      $(`#${p}-chemical-tag`).checked = false;
      $(`#${p}-out`).value = 'mekanism:dirty_iron';
      $(`#${p}-amount`).value = '1000';
      $(`#${p}-per-tick`).checked = true;
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const input = $(`#${p}-input-in`).value.trim();
      const chemical = $(`#${p}-chemical-in`).value.trim();
      const out = $(`#${p}-out`).value.trim();
      if (!input || !chemical || !out) { showToast(t('common.errFields'), 'error'); return; }
      const args = [
        `'${esc(mekChemicalOutputValue(out, $(`#${p}-amount`).value))}'`,
        `'${esc(mekItemValue(input, $(`#${p}-input-tag`).checked, $(`#${p}-input-qty`).value))}'`,
        `'${esc(mekChemicalValue(chemical, $(`#${p}-chemical-tag`).checked, $(`#${p}-chemical-amount`).value))}'`
      ];
      if ($(`#${p}-per-tick`).checked) args.push('true');
      mekGenerate('dissolution', args);
    });
  }),

  mekWashing: addonScreen('mekWashing', 'mek.washing', 'mekanism.accent', 'common.mekanism', 'blue', (root) => {
    const p = 'mek-washing';
    root.innerHTML = `
      ${mekFluidInputField(`${p}-fluid`, t('mek.fluidInput'), 'minecraft:water', '5')}
      ${mekChemicalInputField(`${p}-chemical`, t('mek.chemical'), 'mekanism:dirty_iron', '1')}
      ${mekChemicalOutputField(p, 'mekanism:clean_iron', t('mek.chemicalOutput'), '1')}
      ${addonActions(p, 'mek.washing.generate', 'btn-blue')}
    `;
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-fluid-in`).value = 'minecraft:water';
      $(`#${p}-fluid-amount`).value = '5';
      $(`#${p}-fluid-tag`).checked = true;
      $(`#${p}-chemical-in`).value = 'mekanism:dirty_iron';
      $(`#${p}-chemical-amount`).value = '1';
      $(`#${p}-chemical-tag`).checked = false;
      $(`#${p}-out`).value = 'mekanism:clean_iron';
      $(`#${p}-amount`).value = '1';
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const fluid = $(`#${p}-fluid-in`).value.trim();
      const chemical = $(`#${p}-chemical-in`).value.trim();
      const out = $(`#${p}-out`).value.trim();
      if (!fluid || !chemical || !out) { showToast(t('common.errFields'), 'error'); return; }
      mekGenerate('washing', [
        `'${esc(mekChemicalOutputValue(out, $(`#${p}-amount`).value))}'`,
        `'${esc(mekChemicalValue(fluid, $(`#${p}-fluid-tag`).checked, $(`#${p}-fluid-amount`).value))}'`,
        `'${esc(mekChemicalValue(chemical, $(`#${p}-chemical-tag`).checked, $(`#${p}-chemical-amount`).value))}'`
      ]);
    });
  }),

  mekCrystallizing: addonScreen('mekCrystallizing', 'mek.crystallizing', 'mekanism.accent', 'common.mekanism', 'purple', (root) => {
    const p = 'mek-crystallizing';
    root.innerHTML = `
      ${mekChemicalInputField(`${p}-chemical`, t('mek.chemical'), 'mekanism:clean_iron', '200')}
      ${itemOutputField(p, 'mekanism:crystal_iron')}
      ${addonActions(p, 'mek.crystallizing.generate', 'btn-purple')}
    `;
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-chemical-in`).value = 'mekanism:clean_iron';
      $(`#${p}-chemical-amount`).value = '200';
      $(`#${p}-chemical-tag`).checked = false;
      $(`#${p}-out`).value = 'mekanism:crystal_iron';
      $(`#${p}-out-qty`).value = '1';
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const chemical = $(`#${p}-chemical-in`).value.trim();
      const out = $(`#${p}-out`).value.trim();
      if (!chemical || !out) { showToast(t('common.inout'), 'error'); return; }
      mekGenerate('crystallizing', [
        mekItemStack(out, $(`#${p}-out-qty`).value),
        `'${esc(mekChemicalValue(chemical, $(`#${p}-chemical-tag`).checked, $(`#${p}-chemical-amount`).value))}'`
      ]);
    });
  }),

  mekReaction: addonScreen('mekReaction', 'mek.reaction', 'mekanism.accent', 'common.mekanism', 'purple', (root) => {
    const p = 'mek-reaction';
    root.innerHTML = `
      ${mekInputField(`${p}-item`, t('common.input'), 'mekanism:substrate')}
      ${mekFluidInputField(`${p}-fluid`, t('mek.fluidInput'), 'minecraft:water', '200')}
      ${mekChemicalInputField(`${p}-chemical`, t('mek.chemical'), 'mekanism:ethene', '100')}
      <div class="field-row">
        ${field(t('mek.duration'), textInput(`${p}-duration`, '400', { v: 'qty', value: '400' }))}
        ${field(t('mek.energyRequired'), textInput(`${p}-energy`, '0', { v: 'nonNegativeInt', value: '0' }))}
      </div>
      <div class="section-divider"></div>
      ${itemOutputField(`${p}-item-out`, 'mekanism:substrate', t('mek.itemOutputOptional'))}
      ${mekChemicalOutputField(`${p}-chemical-out`, 'mekanism:oxygen', t('mek.chemicalOutputOptional'), '10')}
      ${addonActions(p, 'mek.reaction.generate', 'btn-purple')}
    `;
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-item-in`).value = 'mekanism:substrate';
      $(`#${p}-item-qty`).value = '1';
      $(`#${p}-item-tag`).checked = false;
      $(`#${p}-fluid-in`).value = 'minecraft:water';
      $(`#${p}-fluid-amount`).value = '200';
      $(`#${p}-fluid-tag`).checked = true;
      $(`#${p}-chemical-in`).value = 'mekanism:ethene';
      $(`#${p}-chemical-amount`).value = '100';
      $(`#${p}-chemical-tag`).checked = false;
      $(`#${p}-duration`).value = '400';
      $(`#${p}-energy`).value = '200';
      $(`#${p}-item-out-out`).value = 'mekanism:substrate';
      $(`#${p}-item-out-out-qty`).value = '8';
      $(`#${p}-chemical-out-out`).value = 'mekanism:oxygen';
      $(`#${p}-chemical-out-amount`).value = '10';
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const item = $(`#${p}-item-in`).value.trim();
      const fluid = $(`#${p}-fluid-in`).value.trim();
      const chemical = $(`#${p}-chemical-in`).value.trim();
      const duration = $(`#${p}-duration`).value.trim();
      const itemOut = $(`#${p}-item-out-out`).value.trim();
      const chemicalOut = $(`#${p}-chemical-out-out`).value.trim();
      if (!item || !fluid || !chemical || !duration) { showToast(t('common.errFields'), 'error'); return; }
      if (!itemOut && !chemicalOut) { showToast(t('mek.errOneReactionOutput'), 'error'); return; }
      const data = {
        type: 'mekanism:reaction',
        item_input: mekSizedItemJson(item, $(`#${p}-item-tag`).checked, $(`#${p}-item-qty`).value),
        fluid_input: mekFluidInputJson(fluid, $(`#${p}-fluid-tag`).checked, $(`#${p}-fluid-amount`).value),
        chemical_input: mekChemicalInputJson(chemical, $(`#${p}-chemical-tag`).checked, $(`#${p}-chemical-amount`).value),
        duration: Number(duration)
      };
      const energy = $(`#${p}-energy`).value.trim();
      if (energy && Number(energy) > 0) data.energy_required = Number(energy);
      if (itemOut) data.item_output = aeResult(itemOut, $(`#${p}-item-out-out-qty`).value);
      if (chemicalOut) data.chemical_output = mekChemicalOutputJson(chemicalOut, $(`#${p}-chemical-out-amount`).value);
      customRecipeGenerate(data);
    });
  }),

  mekRotary: addonScreen('mekRotary', 'mek.rotary', 'mekanism.accent', 'common.mekanism', 'blue', (root) => {
    const p = 'mek-rotary';
    root.innerHTML = `
      ${field(t('mek.rotaryMode'), addonSelect(`${p}-mode`, [
        ['both', 'mek.rotaryBoth'],
        ['fluidToChemical', 'mek.rotaryFluidToChemical'],
        ['chemicalToFluid', 'mek.rotaryChemicalToFluid']
      ]))}
      <div id="${p}-f2c">
        <div class="subsection-title">${t('mek.rotaryFluidToChemical')}</div>
        ${mekFluidInputField(`${p}-fluid-in`, t('mek.fluidInput'), 'minecraft:water', '1')}
        ${mekChemicalOutputField(`${p}-chemical-out`, 'mekanism:water_vapor', t('mek.chemicalOutput'), '1')}
      </div>
      <div id="${p}-c2f">
        <div class="subsection-title">${t('mek.rotaryChemicalToFluid')}</div>
        ${mekChemicalInputField(`${p}-chemical-in`, t('mek.chemical'), 'mekanism:water_vapor', '1')}
        ${mekFluidOutputField(`${p}-fluid-out`, t('mek.fluidOutput'), 'minecraft:water', '1')}
      </div>
      ${addonActions(p, 'mek.rotary.generate', 'btn-blue')}
    `;
    $(`#${p}-mode`).classList.add('js-sync-visibility');
    function syncMode() {
      const mode = $(`#${p}-mode`).value;
      $(`#${p}-f2c`).hidden = mode === 'chemicalToFluid';
      $(`#${p}-c2f`).hidden = mode === 'fluidToChemical';
    }
    $(`#${p}-mode`).addEventListener('change', syncMode);
    syncMode();
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-mode`).value = 'both';
      $(`#${p}-fluid-in-in`).value = 'minecraft:water';
      $(`#${p}-fluid-in-amount`).value = '1';
      $(`#${p}-fluid-in-tag`).checked = true;
      $(`#${p}-chemical-out-out`).value = 'mekanism:water_vapor';
      $(`#${p}-chemical-out-amount`).value = '1';
      $(`#${p}-chemical-in-in`).value = 'mekanism:water_vapor';
      $(`#${p}-chemical-in-amount`).value = '1';
      $(`#${p}-chemical-in-tag`).checked = false;
      $(`#${p}-fluid-out-out`).value = 'minecraft:water';
      $(`#${p}-fluid-out-amount`).value = '1';
      syncMode();
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const mode = $(`#${p}-mode`).value;
      const f2c = mode !== 'chemicalToFluid';
      const c2f = mode !== 'fluidToChemical';
      const data = { type: 'mekanism:rotary' };
      if (f2c) {
        const fluid = $(`#${p}-fluid-in-in`).value.trim();
        const chemical = $(`#${p}-chemical-out-out`).value.trim();
        if (!fluid || !chemical) { showToast(t('common.errFields'), 'error'); return; }
        data.fluid_input = mekFluidInputJson(fluid, $(`#${p}-fluid-in-tag`).checked, $(`#${p}-fluid-in-amount`).value);
        data.chemical_output = mekChemicalOutputJson(chemical, $(`#${p}-chemical-out-amount`).value);
      }
      if (c2f) {
        const chemical = $(`#${p}-chemical-in-in`).value.trim();
        const fluid = $(`#${p}-fluid-out-out`).value.trim();
        if (!chemical || !fluid) { showToast(t('common.errFields'), 'error'); return; }
        data.chemical_input = mekChemicalInputJson(chemical, $(`#${p}-chemical-in-tag`).checked, $(`#${p}-chemical-in-amount`).value);
        data.fluid_output = { id: fluid, amount: Number($(`#${p}-fluid-out-amount`).value) };
      }
      customRecipeGenerate(data);
    });
  }),

  mekSeparating: addonScreen('mekSeparating', 'mek.separating', 'mekanism.accent', 'common.mekanism', 'purple', (root) => {
    const p = 'mek-separating';
    root.innerHTML = `
      ${mekFluidInputField(`${p}-fluid`, t('mek.fluidInput'), 'minecraft:water', '2')}
      ${mekChemicalOutputField(`${p}-left`, 'mekanism:hydrogen', t('mek.leftOutput'), '2')}
      ${mekChemicalOutputField(`${p}-right`, 'mekanism:oxygen', t('mek.rightOutput'), '1')}
      ${field(t('mek.energyMultiplier'), textInput(`${p}-energy`, '1', { v: 'qty', value: '1' }))}
      ${addonActions(p, 'mek.separating.generate', 'btn-purple')}
    `;
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-fluid-in`).value = 'minecraft:water';
      $(`#${p}-fluid-amount`).value = '2';
      $(`#${p}-fluid-tag`).checked = true;
      $(`#${p}-left-out`).value = 'mekanism:hydrogen';
      $(`#${p}-left-amount`).value = '2';
      $(`#${p}-right-out`).value = 'mekanism:oxygen';
      $(`#${p}-right-amount`).value = '1';
      $(`#${p}-energy`).value = '1';
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const fluid = $(`#${p}-fluid-in`).value.trim();
      const left = $(`#${p}-left-out`).value.trim();
      const right = $(`#${p}-right-out`).value.trim();
      if (!fluid || !left || !right) { showToast(t('common.errFields'), 'error'); return; }
      const args = [
        `'${esc(mekChemicalOutputValue(left, $(`#${p}-left-amount`).value))}'`,
        `'${esc(mekChemicalOutputValue(right, $(`#${p}-right-amount`).value))}'`,
        `'${esc(mekChemicalValue(fluid, $(`#${p}-fluid-tag`).checked, $(`#${p}-fluid-amount`).value))}'`
      ];
      const energy = $(`#${p}-energy`).value.trim();
      if (energy && energy !== '1') args.push(energy);
      mekGenerate('separating', args);
    });
  }),

  mekCentrifuging: addonScreen('mekCentrifuging', 'mek.centrifuging', 'mekanism.accent', 'common.mekanism', 'purple', (root) => {
    const p = 'mek-centrifuging';
    root.innerHTML = `
      ${mekChemicalInputField(`${p}-chemical`, t('mek.chemical'), 'mekanism:uranium_hexafluoride', '1')}
      ${mekChemicalOutputField(p, 'mekanism:fissile_fuel', t('mek.chemicalOutput'), '1')}
      ${addonActions(p, 'mek.centrifuging.generate', 'btn-purple')}
    `;
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-chemical-in`).value = 'mekanism:uranium_hexafluoride';
      $(`#${p}-chemical-amount`).value = '1';
      $(`#${p}-chemical-tag`).checked = false;
      $(`#${p}-out`).value = 'mekanism:fissile_fuel';
      $(`#${p}-amount`).value = '1';
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const chemical = $(`#${p}-chemical-in`).value.trim();
      const chemicalAmount = $(`#${p}-chemical-amount`).value.trim();
      const out = $(`#${p}-out`).value.trim();
      const outAmount = $(`#${p}-amount`).value.trim();
      if (!chemical || !chemicalAmount || !out || !outAmount) { showToast(t('common.errFields'), 'error'); return; }
      mekGenerate('centrifuging', [
        `'${esc(mekChemicalOutputValue(out, outAmount))}'`,
        `'${esc(mekChemicalValue(chemical, $(`#${p}-chemical-tag`).checked, chemicalAmount))}'`
      ]);
    });
  }),

  mekEvaporating: addonScreen('mekEvaporating', 'mek.evaporating', 'mekanism.accent', 'common.mekanism', 'blue', (root) => {
    const p = 'mek-evaporating';
    root.innerHTML = `
      ${mekFluidInputField(`${p}-fluid`, t('mek.fluidInput'), 'minecraft:water', '10')}
      ${mekFluidOutputField(p, t('mek.fluidOutput'), 'mekanism:brine', '1')}
      ${addonActions(p, 'mek.evaporating.generate', 'btn-blue')}
    `;
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-fluid-in`).value = 'minecraft:water';
      $(`#${p}-fluid-amount`).value = '10';
      $(`#${p}-fluid-tag`).checked = true;
      $(`#${p}-out`).value = 'mekanism:brine';
      $(`#${p}-amount`).value = '1';
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const fluid = $(`#${p}-fluid-in`).value.trim();
      const fluidAmount = $(`#${p}-fluid-amount`).value.trim();
      const out = $(`#${p}-out`).value.trim();
      const outAmount = $(`#${p}-amount`).value.trim();
      if (!fluid || !fluidAmount || !out || !outAmount) { showToast(t('common.errFields'), 'error'); return; }
      mekGenerate('evaporating', [
        `'${esc(mekChemicalOutputValue(out, outAmount))}'`,
        `'${esc(mekChemicalValue(fluid, $(`#${p}-fluid-tag`).checked, fluidAmount))}'`
      ]);
    });
  })
});

/* Applied Energistics 2 native recipe JSON (KubeJS event.custom) */
function aeResult(id, qty) {
  return { id, count: Number(qty || '1') };
}

function customRecipeGenerate(data) {
  generateAndCopy(`  event.custom(${jsLiteral(data, 1)})`);
}

const AE2_SCREENS = {
  aeCharger: addonScreen('aeCharger', 'ae2.charger', 'ae2.accent', 'common.ae2', 'blue', (root) => {
    const p = 'ae-charger';
    root.innerHTML = `
      ${tagInputField(`${p}-tag`, `${p}-in`, t('common.input'), 'ae2:certus_quartz_crystal')}
      ${itemOutputField(p, 'ae2:charged_certus_quartz_crystal')}
      ${addonActions(p, 'ae2.charger.generate', 'btn-blue')}
    `;
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-in`).value = 'ae2:certus_quartz_crystal';
      $(`#${p}-tag`).checked = false;
      $(`#${p}-out`).value = 'ae2:charged_certus_quartz_crystal';
      $(`#${p}-out-qty`).value = '1';
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const input = $(`#${p}-in`).value.trim();
      const out = $(`#${p}-out`).value.trim();
      if (!input || !out) { showToast(t('common.inout'), 'error'); return; }
      customRecipeGenerate({
        type: 'ae2:charger',
        ingredient: jsonIngredient(input, $(`#${p}-tag`).checked),
        result: aeResult(out, $(`#${p}-out-qty`).value)
      });
    });
  }),

  aeInscriber: addonScreen('aeInscriber', 'ae2.inscriber', 'ae2.accent', 'common.ae2', 'purple', (root) => {
    const p = 'ae-inscriber';
    root.innerHTML = `
      ${field(t('ae2.mode'), addonSelect(`${p}-mode`, [
        ['press', 'ae2.modePress'],
        ['inscribe', 'ae2.modeInscribe']
      ]))}
      ${tagInputField(`${p}-middle-tag`, `${p}-middle`, t('ae2.middle'), 'minecraft:diamond')}
      <div class="field-row">
        ${tagInputField(`${p}-top-tag`, `${p}-top`, t('ae2.top'), 'ae2:engineering_processor_press')}
        ${tagInputField(`${p}-bottom-tag`, `${p}-bottom`, t('ae2.bottom'), 'ae2:printed_silicon')}
      </div>
      ${itemOutputField(p, 'ae2:printed_engineering_processor')}
      ${addonActions(p, 'ae2.inscriber.generate', 'btn-purple')}
    `;
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-mode`).value = 'press';
      $(`#${p}-middle`).value = 'minecraft:diamond';
      $(`#${p}-middle-tag`).checked = false;
      $(`#${p}-top`).value = 'ae2:engineering_processor_press';
      $(`#${p}-top-tag`).checked = false;
      $(`#${p}-bottom`).value = '';
      $(`#${p}-bottom-tag`).checked = false;
      $(`#${p}-out`).value = 'ae2:printed_engineering_processor';
      $(`#${p}-out-qty`).value = '1';
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const middle = $(`#${p}-middle`).value.trim();
      const out = $(`#${p}-out`).value.trim();
      if (!middle || !out) { showToast(t('ae2.errFields'), 'error'); return; }
      const ingredients = { middle: jsonIngredient(middle, $(`#${p}-middle-tag`).checked) };
      const top = $(`#${p}-top`).value.trim();
      const bottom = $(`#${p}-bottom`).value.trim();
      if (top) ingredients.top = jsonIngredient(top, $(`#${p}-top-tag`).checked);
      if (bottom) ingredients.bottom = jsonIngredient(bottom, $(`#${p}-bottom-tag`).checked);
      customRecipeGenerate({
        type: 'ae2:inscriber',
        mode: $(`#${p}-mode`).value,
        ingredients,
        result: aeResult(out, $(`#${p}-out-qty`).value)
      });
    });
  }),

  aeTransform: addonScreen('aeTransform', 'ae2.transform', 'ae2.accent', 'common.ae2', 'blue', (root) => {
    const p = 'ae-transform';
    root.innerHTML = `
      <div class="field-row">
        ${field(t('ae2.circumstance'), addonSelect(`${p}-circumstance`, [
          ['fluid', 'ae2.fluid'],
          ['explosion', 'ae2.explosion']
        ]))}
        <div id="${p}-fluid-field" style="flex:1;">
          ${field(t('ae2.fluidTag'), textInput(`${p}-fluid`, 'minecraft:water', { ids: 'fluidTag' }), t('ae2.fluidTagHint'))}
        </div>
      </div>
      <div class="section-divider"></div>
      <div class="subsection-title">${t('common.ingredients')}</div>
      <div class="ing-list" id="${p}-list"></div>
      <div class="list-toolbar"><button type="button" class="btn btn-secondary" id="${p}-add">${t('common.addIngredient')}</button></div>
      <div class="section-divider"></div>
      ${itemOutputField(p, 'ae2:fluix_crystal')}
      ${addonActions(p, 'ae2.transform.generate', 'btn-blue')}
    `;
    $(`#${p}-circumstance`).classList.add('js-sync-visibility');
    const list = $(`#${p}-list`);
    function addIng(value = '', isTag = false) {
      const row = document.createElement('div');
      row.className = 'ing-row';
      row.dataset.rowId = uid();
      row.innerHTML = `
        <label class="check" title="${escAttr(t('common.tagTitle'))}">
          <input type="checkbox" class="ae-tr-tag" ${isTag ? 'checked' : ''}>
          <span class="tag-pill">#</span>
        </label>
        <input type="text" class="input mono ae-tr-val" placeholder="${escAttr(t('common.itemOrTag'))}" data-v="id" data-ids="item" value="${escAttr(value)}" spellcheck="false" autocomplete="off">
        <button type="button" class="btn-icon ae-tr-del" title="${escAttr(t('common.remove'))}" aria-label="${escAttr(t('common.delIngredient'))}">&times;</button>
      `;
      row.insertBefore(moveControls(list, row), row.querySelector('.ae-tr-del'));
      row.querySelector('.ae-tr-del').addEventListener('click', () => {
        row.remove();
        if (!list.children.length) addIng();
      });
      list.appendChild(row);
    }
    addIng();
    $(`#${p}-add`).addEventListener('click', () => addIng());
    function syncCircumstance() {
      $(`#${p}-fluid-field`).hidden = $(`#${p}-circumstance`).value !== 'fluid';
    }
    $(`#${p}-circumstance`).addEventListener('change', syncCircumstance);
    syncCircumstance();
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-circumstance`).value = 'fluid';
      $(`#${p}-fluid`).value = 'minecraft:water';
      syncCircumstance();
      list.innerHTML = '';
      addIng('ae2:charged_certus_quartz_crystal');
      addIng('minecraft:redstone');
      addIng('minecraft:quartz');
      $(`#${p}-out`).value = 'ae2:fluix_crystal';
      $(`#${p}-out-qty`).value = '2';
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const out = $(`#${p}-out`).value.trim();
      const ingredients = [];
      $$('.ing-row', list).forEach(row => {
        const value = row.querySelector('.ae-tr-val').value.trim();
        if (value) ingredients.push(jsonIngredient(value, row.querySelector('.ae-tr-tag').checked));
      });
      if (!out || !ingredients.length) { showToast(t('ae2.errFields'), 'error'); return; }
      const type = $(`#${p}-circumstance`).value;
      const fluid = $(`#${p}-fluid`).value.trim();
      if (type === 'fluid' && !fluid) { showToast(t('ae2.errFields'), 'error'); return; }
      customRecipeGenerate({
        type: 'ae2:transform',
        ingredients,
        result: aeResult(out, $(`#${p}-out-qty`).value),
        circumstance: type === 'fluid' ? { type: 'fluid', tag: fluid } : { type: 'explosion' }
      });
    });
  }),

  aeEntropy: addonScreen('aeEntropy', 'ae2.entropy', 'ae2.accent', 'common.ae2', 'purple', (root) => {
    const p = 'ae-entropy';
    root.innerHTML = `
      <div class="field" style="max-width:280px;">
        <span class="field-label">${t('ae2.mode')}</span>
        <select id="${p}-mode" class="select"><option value="heat">Heat</option><option value="cool">Cool</option></select>
      </div>
      <div class="field-row">
        ${field(t('ae2.inputType'), addonSelect(`${p}-in-type`, [['block', 'ae2.block'], ['fluid', 'ae2.fluid']]))}
        ${field(t('ae2.outputType'), addonSelect(`${p}-out-type`, [['block', 'ae2.block'], ['fluid', 'ae2.fluid'], ['drops', 'ae2.drops']]))}
      </div>
      ${field(t('ae2.inputId'), textInput(`${p}-in`, 'minecraft:cobblestone', { ids: 'block' }))}
      <div class="field-row">
        <div class="field" style="flex:1;">
          <span class="field-label" id="${p}-out-label">${t('ae2.outputId')}</span>
          <input type="text" id="${p}-out" class="input mono" placeholder="minecraft:stone" data-v="id" data-ids="block" spellcheck="false" autocomplete="off">
        </div>
        <div class="field narrow" id="${p}-qty-field" hidden>
          <span class="field-label">${t('common.qty')}</span>
          <input type="number" id="${p}-out-qty" class="input mono" min="1" data-v="qty" value="1">
        </div>
      </div>
      ${addonActions(p, 'ae2.entropy.generate', 'btn-purple')}
    `;
    $(`#${p}-in-type`).classList.add('js-sync-visibility');
    $(`#${p}-out-type`).classList.add('js-sync-visibility');
    function syncTypes() {
      const type = $(`#${p}-out-type`).value;
      const drops = type === 'drops';
      $(`#${p}-in`).dataset.ids = $(`#${p}-in-type`).value;
      $(`#${p}-out`).dataset.ids = drops ? 'item' : type;
      $(`#${p}-qty-field`).hidden = !drops;
      $(`#${p}-out-label`).textContent = drops ? t('ae2.dropItem') : t('ae2.outputId');
    }
    $(`#${p}-in-type`).addEventListener('change', syncTypes);
    $(`#${p}-out-type`).addEventListener('change', syncTypes);
    syncTypes();
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-mode`).value = 'heat';
      $(`#${p}-in-type`).value = 'block';
      $(`#${p}-out-type`).value = 'block';
      $(`#${p}-in`).value = 'minecraft:cobblestone';
      $(`#${p}-out`).value = 'minecraft:stone';
      $(`#${p}-out-qty`).value = '1';
      syncTypes();
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const input = $(`#${p}-in`).value.trim();
      const output = $(`#${p}-out`).value.trim();
      if (!input || !output) { showToast(t('ae2.errFields'), 'error'); return; }
      const inputType = $(`#${p}-in-type`).value;
      const outputType = $(`#${p}-out-type`).value;
      const outputData = outputType === 'drops'
        ? { drops: [aeResult(output, $(`#${p}-out-qty`).value)] }
        : { [outputType]: { id: output } };
      customRecipeGenerate({
        type: 'ae2:entropy',
        mode: $(`#${p}-mode`).value,
        input: { [inputType]: { id: input } },
        output: outputData
      });
    });
  }),

  aeMatterCannon: addonScreen('aeMatterCannon', 'ae2.matterCannon', 'ae2.accent', 'common.ae2', 'blue', (root) => {
    const p = 'ae-matter';
    root.innerHTML = `
      ${tagInputField(`${p}-tag`, `${p}-ammo`, t('ae2.ammo'), 'minecraft:iron_ingot')}
      ${field(t('ae2.weight'), textInput(`${p}-weight`, '6.5', { v: 'amount', value: '6.5' }))}
      ${addonActions(p, 'ae2.matterCannon.generate', 'btn-blue')}
    `;
    bindExample(`${p}-example`, `${p}-generate`, () => {
      $(`#${p}-ammo`).value = 'minecraft:iron_ingot';
      $(`#${p}-tag`).checked = false;
      $(`#${p}-weight`).value = '6.5';
    });
    $(`#${p}-generate`).addEventListener('click', () => {
      const ammo = $(`#${p}-ammo`).value.trim();
      const weight = $(`#${p}-weight`).value.trim();
      if (!ammo || !weight) { showToast(t('ae2.errFields'), 'error'); return; }
      customRecipeGenerate({
        type: 'ae2:matter_cannon',
        ammo: jsonIngredient(ammo, $(`#${p}-tag`).checked),
        weight: Number(weight)
      });
    });
  })
};

/* ------------------------------------------------------------------ */
/* Recipe filters (remove / replaceInput / replaceOutput)             */
/* ------------------------------------------------------------------ */
const RECIPE_FILTER_FIELDS = ['id', 'output', 'input', 'type', 'mod'];

function recipeFilterFields(prefix) {
  return `
    <div class="field">${field(t('remove.id'), textInput(`${prefix}-id`, 'mod:recipe_id', { mono: true, ids: 'recipe' }), t('remove.example'))}</div>
    ${tagInputField(`${prefix}-output-tag`, `${prefix}-output`, t('filter.output'), 'minecraft:iron_ingot', t('filter.tagHint'))}
    ${tagInputField(`${prefix}-input-tag`, `${prefix}-input`, t('filter.input'), 'minecraft:raw_iron', t('filter.tagHint'))}
    <div class="field">${field(t('filter.type'), textInput(`${prefix}-type`, 'minecraft:smelting', { ids: '' }), t('filter.typeHint'))}</div>
    <div class="field">${field(t('filter.mod'), textInput(`${prefix}-mod`, 'create', { v: 'modId' }), t('filter.modHint'))}</div>`;
}

/* A leading # typed in the field counts as a tag, same as the checkbox. */
function itemOrTag(value, tag) {
  const raw = String(value || '').trim();
  const id = raw.replace(/^#/, '');
  return id && (tag || raw !== id) ? `#${id}` : id;
}

/* KubeJS combines the keys of one filter object with AND. */
function readRecipeFilter(prefix) {
  const val = name => $(`#${prefix}-${name}`).value.trim();
  const tagged = name => itemOrTag(val(name), $(`#${prefix}-${name}-tag`).checked);
  const all = { id: val('id'), output: tagged('output'), input: tagged('input'), type: val('type').replace(/^#/, ''), mod: val('mod') };
  return Object.fromEntries(Object.entries(all).filter(([, value]) => value));
}

function setRecipeFilter(prefix, values = {}) {
  RECIPE_FILTER_FIELDS.forEach(name => { $(`#${prefix}-${name}`).value = values[name] || ''; });
  $(`#${prefix}-output-tag`).checked = false;
  $(`#${prefix}-input-tag`).checked = false;
}

/* Create sets the shaped pattern limit to 9x9; one symbol per slot covers any recipe. */
const MC_MAX = 9;
const MC_SYMBOLS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!$%&*+-/:;<=>?@^_~|';

/* The key field a crafting slot refers to, or null for an empty slot. */
function slotKeyInput(cell) {
  const symbol = cell.textContent.trim();
  if (!symbol) return null;
  return $(cell.closest('#mc-grid') ? `#mc-key-${MC_SYMBOLS.indexOf(symbol)}` : `#sh-key-${symbol}`);
}

const SCREENS = {
  ...FORGEWEAVE_SCREENS,
  ...MEKANISM_SCREENS,
  ...AE2_SCREENS,
  shaped: {
    label: 'shaped.label',
    title: 'shaped.title',
    accentWord: 'shaped.accent',
    desc: 'shaped.desc',
    badge: 'common.vanilla',
    accent: 'green',
    render(root, preserved) {
      root.innerHTML = `
        <div class="field" style="max-width: 320px;">
          <span class="field-label">${t('shaped.type')}</span>
          <select id="sh-type" class="select js-sync-visibility">
            <option value="shaped">${t('shaped.shaped')}</option>
            <option value="shapeless">${t('shaped.shapeless')}</option>
          </select>
        </div>
        <div class="field-row">
          ${field(t('shaped.out'), textInput('sh-out', 'minecraft:chest', { mono: true }))}
          <div class="field narrow">
            <label class="field">
              <span class="field-label">${t('common.qty')}</span>
              <input type="number" id="sh-qty" class="input mono" min="1" data-v="qty" value="1">
            </label>
          </div>
        </div>

        <div class="section-divider"></div>

        <div id="sh-shaped-section">
        <div class="shaped-layout">
          <div class="grid-wrap">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:10px;">
              <span class="grid-label" style="margin-bottom:0;">${t('shaped.grid')}</span>
              <button type="button" class="btn-ghost btn-sm" id="sh-clear">${t('shaped.clear')}</button>
            </div>
            <div class="craft-grid" id="sh-grid">
              ${Array.from({ length: 9 }).map((_, i) => {
                const r = Math.floor(i / 3), c = i % 3;
                return `<button type="button" class="grid-cell" data-r="${r}" data-c="${c}" aria-label="${escAttr(t('shaped.slot', { r: r + 1, c: c + 1 }))}"> </button>`;
              }).join('')}
            </div>
          </div>

          <div class="keys-wrap">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:10px;">
              <span class="grid-label" style="margin-bottom:0;">${t('shaped.keys')}</span>
              <label class="check" title="${escAttr(t('shaped.moreTitle'))}">
                <input type="checkbox" id="sh-more">
                <span class="check-label">${t('shaped.more')}</span>
              </label>
            </div>
            <div class="key-list" id="sh-keys"></div>
          </div>
        </div>
        </div>

        <div id="sh-shapeless-section" hidden>
          <div class="subsection-title">${t('common.ingredients')}</div>
          <div class="ing-list" id="sl-list"></div>
          <div class="list-toolbar">
            <button type="button" class="btn btn-secondary" id="sl-add">${t('common.addIngredient')}</button>
          </div>
        </div>

        <div class="actions">
          <button type="button" class="btn btn-primary btn-green" id="sh-generate">${t('shaped.generate')}</button>
          ${exampleButton('sh-example')}
          ${clearButton()}
        </div>
      `;

      const grid = preserved?.shaped?.grid
        ? preserved.shaped.grid.map(row => [...row])
        : [[' ',' ',' '], [' ',' ',' '], [' ',' ',' ']];
      let keys = [...(preserved?.shaped?.keys || ['A','B','C','D'])];
      const keyValues = {};
      Object.entries(preserved?.shaped?.keyValues || {}).forEach(([k, v]) => {
        if (typeof v === 'string') keyValues[k] = { value: v.replace(/^#/, ''), tag: v.startsWith('#') };
        else keyValues[k] = { value: v?.value || '', tag: Boolean(v?.tag) };
      });
      $('#sh-more').checked = keys.length > 4;

      function getOpts() { return [' ', ...keys]; }

      function renderKeys() {
        // preserve current values and tag toggles
        keys.forEach(k => {
          const el = $(`#sh-key-${k}`);
          const tagEl = $(`#sh-tag-${k}`);
          if (el) keyValues[k] = { value: el.value, tag: Boolean(tagEl?.checked) };
        });
        const list = $('#sh-keys');
        list.innerHTML = keys.map(k => {
          const entry = keyValues[k] || { value: '', tag: false };
          return `
          <div class="key-row">
            <span class="key-badge ${grid.some(row => row.includes(k)) ? '' : 'dim'}" id="sh-badge-${k}">${k}</span>
            <label class="check" title="${escAttr(t('common.tagTitle'))}">
              <input type="checkbox" id="sh-tag-${k}" ${entry.tag ? 'checked' : ''}>
              <span class="tag-pill">#</span>
            </label>
            <input type="text" id="sh-key-${k}" class="input mono" placeholder="mod:item_id" data-v="id" data-ids="item" spellcheck="false" autocomplete="off" value="${escAttr(entry.value)}">
          </div>`;
        }).join('');
      }

      function syncBadges() {
        keys.forEach(k => {
          const badge = $(`#sh-badge-${k}`);
          if (badge) badge.classList.toggle('dim', !grid.some(row => row.includes(k)));
        });
      }

      function normalizeGrid() {
        // when shrinking back to A-D, clear E-H from grid
        const allowed = new Set([' ', ...keys]);
        for (let r=0;r<3;r++) for (let c=0;c<3;c++) {
          if (!allowed.has(grid[r][c])) grid[r][c] = ' ';
        }
        $$('.grid-cell', root).forEach(btn => {
          const r = Number(btn.dataset.r), c = Number(btn.dataset.c);
          const v = grid[r][c];
          btn.textContent = v === ' ' ? ' ' : v;
          btn.classList.toggle('filled', v !== ' ');
        });
      }

      renderKeys();
      syncBadges();
      normalizeGrid();

      $('#sh-more').addEventListener('change', (e) => {
        keys = e.target.checked ? ['A','B','C','D','E','F','G','H'] : ['A','B','C','D'];
        normalizeGrid();
        renderKeys();
        syncBadges();
      });

      $$('.grid-cell', root).forEach(btn => {
        const r = Number(btn.dataset.r);
        const c = Number(btn.dataset.c);
        btn.addEventListener('click', () => {
          const opts = getOpts();
          const next = opts[(opts.indexOf(grid[r][c]) + 1) % opts.length];
          grid[r][c] = next;
          btn.textContent = next === ' ' ? ' ' : next;
          btn.classList.toggle('filled', next !== ' ');
          syncBadges();
        });
        btn.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          grid[r][c] = ' ';
          btn.textContent = ' ';
          btn.classList.remove('filled');
          syncBadges();
        });
      });

      $('#sh-clear').addEventListener('click', () => {
        for (let r=0;r<3;r++) for (let c=0;c<3;c++) grid[r][c] = ' ';
        $$('.grid-cell', root).forEach(btn => { btn.textContent = ' '; btn.classList.remove('filled'); });
        syncBadges();
      });

      const typeSelect = $('#sh-type');
      const shapelessList = $('#sl-list');
      function addShapelessIng(value = '', isTag = false) {
        const row = document.createElement('div');
        row.className = 'ing-row';
        row.dataset.rowId = uid();
        row.innerHTML = `
          <label class="check" title="${escAttr(t('common.tagTitle'))}">
            <input type="checkbox" class="sl-tag" ${isTag ? 'checked' : ''}>
            <span class="tag-pill">#</span>
          </label>
          <input type="text" class="input mono sl-val" placeholder="${escAttr(t('common.itemOrTag'))}" data-v="id" data-ids="item" value="${escAttr(value)}" spellcheck="false" autocomplete="off">
          <button type="button" class="btn-icon sl-del" title="${escAttr(t('common.remove'))}" aria-label="${escAttr(t('common.delIngredient'))}">&times;</button>
        `;
        row.insertBefore(moveControls(shapelessList, row), row.querySelector('.sl-del'));
        row.querySelector('.sl-del').addEventListener('click', () => {
          row.remove();
          if (!shapelessList.children.length) addShapelessIng();
        });
        shapelessList.appendChild(row);
      }
      addShapelessIng();
      addShapelessIng();
      $('#sl-add').addEventListener('click', () => addShapelessIng());

      function syncCraftingType() {
        const shapedMode = typeSelect.value !== 'shapeless';
        $('#sh-shaped-section').hidden = !shapedMode;
        $('#sh-shapeless-section').hidden = shapedMode;
      }
      typeSelect.addEventListener('change', syncCraftingType);
      syncCraftingType();

      $('#sh-generate').addEventListener('click', () => {
        const out = $('#sh-out').value.trim();
        const qtyRaw = $('#sh-qty').value.trim();
        const qty = qtyRaw === '' ? '1' : qtyRaw;
        if (!out) { showToast(t('shaped.errOut'), 'error'); $('#sh-out').focus(); return; }

        if (typeSelect.value === 'shapeless') {
          const items = [];
          $$('.ing-row', shapelessList).forEach(row => {
            const val = row.querySelector('.sl-val').value.trim().replace(/^#/, '');
            const isTag = row.querySelector('.sl-tag').checked;
            if (val) items.push(`      '${isTag ? '#' : ''}${esc(val)}'`);
          });
          if (!items.length) { showToast(t('common.errIngredients'), 'error'); return; }
          generateAndCopy(`  event.shapeless(\n    Item.of('${esc(out)}', ${qty}),\n    [\n${items.join(',\n')}\n    ]\n  )`);
          return;
        }

        const rows = [0,1,2].map(r => `'${grid[r][0]}${grid[r][1]}${grid[r][2]}'`);
        const pairs = [];
        const missing = [];
        for (const k of keys) {
          const used = grid.some(row => row.includes(k));
          const val = ($(`#sh-key-${k}`)?.value || '').trim().replace(/^#/, '');
          const tag = $(`#sh-tag-${k}`)?.checked ? '#' : '';
          if (used) {
            if (val) pairs.push(`${k}: '${tag}${esc(val)}'`);
            else missing.push(k);
          }
        }
        if (missing.length) {
          showToast(t('shaped.errKeys', { keys: missing.join(', ') }), 'error');
          $(`#sh-key-${missing[0]}`).focus();
          return;
        }
        const keyPart = pairs.length
          ? `{\n${pairs.map(p => `      ${p}`).join(',\n')}\n    }`
          : '{}';
        const code = `  event.shaped(\n    Item.of('${esc(out)}', ${qty}),\n    [${rows.join(', ')}],\n    ${keyPart}\n  )`;
        generateAndCopy(code);
      });

      bindExample('sh-example', 'sh-generate', () => {
        if (typeSelect.value === 'shapeless') {
          $('#sh-out').value = 'minecraft:crafting_table';
          $('#sh-qty').value = '1';
          while (shapelessList.children.length < 2) addShapelessIng();
          const rows = $$('.ing-row', shapelessList);
          rows[0].querySelector('.sl-val').value = 'minecraft:oak_planks';
          rows[0].querySelector('.sl-tag').checked = false;
          rows[1].querySelector('.sl-val').value = 'minecraft:stick';
          rows[1].querySelector('.sl-tag').checked = false;
          return;
        }
        $('#sh-out').value = 'minecraft:chest';
        $('#sh-qty').value = '1';
        $('#sh-key-A').value = 'minecraft:stick';
        $('#sh-tag-A').checked = false;
        for (let r=0;r<3;r++) for (let c=0;c<3;c++) grid[r][c] = ' ';
        [0,1,2,3,5,6,7,8].forEach(i => { grid[Math.floor(i/3)][i%3] = 'A'; });
        $$('.grid-cell', root).forEach(btn => {
          const v = grid[Number(btn.dataset.r)][Number(btn.dataset.c)];
          btn.textContent = v === ' ' ? ' ' : v;
          btn.classList.toggle('filled', v !== ' ');
        });
        syncBadges();
      });
    }
  },
  shapeless: {
    label: 'shapeless.label',
    title: 'shapeless.title',
    accentWord: 'shapeless.accent',
    desc: 'shapeless.desc',
    badge: 'common.vanilla',
    accent: 'green',
    render(root) {
      root.innerHTML = `
        <div class="field-row">
          ${field(t('common.output'), textInput('sl-out', 'minecraft:crafting_table'))}
          <div class="field narrow">
            <label class="field">
              <span class="field-label">${t('common.qty')}</span>
              <input type="number" id="sl-qty" class="input mono" min="1" data-v="qty" value="1">
            </label>
          </div>
        </div>

        <div class="section-divider"></div>
        <div class="subsection-title">${t('common.ingredients')}</div>
        <div class="ing-list" id="sl-list"></div>
        <div class="list-toolbar">
          <button type="button" class="btn btn-secondary" id="sl-add">${t('common.addIngredient')}</button>
        </div>

        <div class="actions">
          <button type="button" class="btn btn-primary btn-green" id="sl-generate">${t('shapeless.generate')}</button>
          ${exampleButton('sl-example')}
          ${clearButton()}
        </div>
      `;

      const list = $('#sl-list');
      function addIng(value = '', isTag = false) {
        const row = document.createElement('div');
        row.className = 'ing-row';
        row.dataset.rowId = uid();
        row.innerHTML = `
          <label class="check" title="${escAttr(t('common.tagTitle'))}">
            <input type="checkbox" class="sl-tag" ${isTag ? 'checked' : ''}>
            <span class="tag-pill">#</span>
          </label>
          <input type="text" class="input mono sl-val" placeholder="${escAttr(t('common.itemOrTag'))}" data-v="id" data-ids="item" value="${escAttr(value)}" spellcheck="false" autocomplete="off">
          <button type="button" class="btn-icon sl-del" title="${escAttr(t('common.remove'))}" aria-label="${escAttr(t('common.delIngredient'))}">&times;</button>
        `;
        row.insertBefore(moveControls(list, row), row.querySelector('.sl-del'));
        row.querySelector('.sl-del').addEventListener('click', () => {
          row.remove();
          if (!list.children.length) addIng();
        });
        list.appendChild(row);
      }

      addIng();
      addIng();
      $('#sl-add').addEventListener('click', () => addIng());

      $('#sl-generate').addEventListener('click', () => {
        const out = $('#sl-out').value.trim();
        if (!out) { showToast(t('common.errOutput'), 'error'); $('#sl-out').focus(); return; }
        const qty = $('#sl-qty').value.trim() || '1';
        const items = [];
        $$('.ing-row', list).forEach(row => {
          const val = row.querySelector('.sl-val').value.trim();
          const isTag = row.querySelector('.sl-tag').checked;
          if (val) items.push(`      '${isTag ? '#' : ''}${esc(val)}'`);
        });
        if (!items.length) { showToast(t('common.errIngredients'), 'error'); return; }
        generateAndCopy(`  event.shapeless(\n    Item.of('${esc(out)}', ${qty}),\n    [\n${items.join(',\n')}\n    ]\n  )`);
      });

      bindExample('sl-example', 'sl-generate', () => {
        $('#sl-out').value = 'minecraft:crafting_table';
        $('#sl-qty').value = '1';
        while (list.children.length < 2) addIng();
        const rows = $$('.ing-row', list);
        rows[0].querySelector('.sl-val').value = 'minecraft:oak_planks';
        rows[0].querySelector('.sl-tag').checked = false;
        rows[1].querySelector('.sl-val').value = 'minecraft:stick';
        rows[1].querySelector('.sl-tag').checked = false;
      });
    }
  },
  furnace: {
    label: 'furnace.label',
    title: 'furnace.title',
    accentWord: '',
    desc: 'furnace.desc',
    badge: 'common.vanilla',
    accent: 'orange',
    render(root) {
      root.innerHTML = `
        ${field(t('furnace.in'), textInput('fu-in', 'minecraft:raw_iron', { ids: 'item|tag' }))}
        ${field(t('furnace.out'), textInput('fu-out', 'minecraft:iron_ingot'))}
        <div class="actions">
          <button type="button" class="btn btn-primary btn-orange" id="fu-generate">${t('furnace.generate')}</button>
          ${exampleButton('fu-example')}
          ${clearButton()}
        </div>
      `;
      $('#fu-generate').addEventListener('click', () => {
        const inp = $('#fu-in').value.trim();
        const out = $('#fu-out').value.trim();
        if (!inp || !out) { showToast(t('common.inout'), 'error'); (!inp ? $('#fu-in') : $('#fu-out')).focus(); return; }
        generateAndCopy(`  event.smelting('${esc(out)}', '${esc(inp)}')`);
      });
      bindExample('fu-example', 'fu-generate', () => {
        $('#fu-in').value = 'minecraft:raw_iron';
        $('#fu-out').value = 'minecraft:iron_ingot';
      });
    }
  },

  blasting: {
    label: 'blasting.label',
    title: 'blasting.title',
    accentWord: '',
    desc: 'blasting.desc',
    badge: 'common.vanilla',
    accent: 'orange',
    render(root) {
      root.innerHTML = `
        <div class="field" style="max-width: 280px;">
          <span class="field-label">${t('blasting.type')}</span>
          <select id="bl-type" class="select">
            <option value="blasting" selected>Blasting</option>
            <option value="smoking">Smoking</option>
            <option value="campfireCooking">Campfire</option>
          </select>
        </div>
        <div class="field">
          <span class="field-label">${t('common.input')}</span>
          <div style="display:flex; align-items:center; gap:10px;">
            <label class="check" title="${escAttr(t('common.inputTagTitle'))}">
              <input type="checkbox" id="bl-tag">
              <span class="tag-pill">#</span>
            </label>
            <input type="text" id="bl-in" class="input mono" placeholder="minecraft:raw_iron" data-v="id" data-ids="item" spellcheck="false" autocomplete="off" style="flex:1;">
          </div>
          <span class="field-hint">${t('common.inputTagHint')}</span>
        </div>
        <div class="field-row">
          ${field(t('common.output'), textInput('bl-out', 'minecraft:iron_ingot'))}
          <div class="field narrow">
            <label class="field">
              <span class="field-label">${t('common.qty')}</span>
              <input type="number" id="bl-qty" class="input mono" min="1" data-v="qty" value="1">
            </label>
          </div>
        </div>

        <div class="actions">
          <button type="button" class="btn btn-primary btn-orange" id="bl-generate">${t('blasting.generate')}</button>
          ${exampleButton('bl-example')}
          ${clearButton()}
        </div>
      `;
      $('#bl-generate').addEventListener('click', () => {
        const inp = $('#bl-in').value.trim();
        const out = $('#bl-out').value.trim();
        const qty = $('#bl-qty').value.trim() || '1';
        if (!inp || !out) { showToast(t('common.inout'), 'error'); (!inp ? $('#bl-in') : $('#bl-out')).focus(); return; }
        const tag = $('#bl-tag').checked ? '#' : '';
        generateAndCopy(`  event.${$('#bl-type').value}(Item.of('${esc(out)}', ${qty}), '${tag}${esc(inp)}')`);
      });
      bindExample('bl-example', 'bl-generate', () => {
        $('#bl-type').value = 'blasting';
        $('#bl-in').value = 'minecraft:raw_iron';
        $('#bl-out').value = 'minecraft:iron_ingot';
        $('#bl-qty').value = '1';
        $('#bl-tag').checked = false;
      });
    }
  },
  stonecutting: {
    label: 'stonecutting.label',
    title: 'stonecutting.title',
    accentWord: '',
    desc: 'stonecutting.desc',
    badge: 'common.vanilla',
    accent: 'orange',
    render(root) {
      root.innerHTML = `
        <div class="field">
          <span class="field-label">${t('common.input')}</span>
          <div style="display:flex; align-items:center; gap:10px;">
            <label class="check" title="${escAttr(t('common.inputTagTitle'))}">
              <input type="checkbox" id="st-tag">
              <span class="tag-pill">#</span>
            </label>
            <input type="text" id="st-in" class="input mono" placeholder="minecraft:stone_bricks" data-v="id" data-ids="item" spellcheck="false" autocomplete="off" style="flex:1;">
          </div>
          <span class="field-hint">${t('common.inputTagHint')}</span>
        </div>
        <div class="field-row">
          ${field(t('common.output'), textInput('st-out', 'minecraft:stone_brick_slab'))}
          <div class="field narrow">
            <label class="field">
              <span class="field-label">${t('common.qty')}</span>
              <input type="number" id="st-qty" class="input mono" min="1" data-v="qty" value="1">
            </label>
          </div>
        </div>

        <div class="actions">
          <button type="button" class="btn btn-primary btn-orange" id="st-generate">${t('stonecutting.generate')}</button>
          ${exampleButton('st-example')}
          ${clearButton()}
        </div>
      `;
      $('#st-generate').addEventListener('click', () => {
        const inp = $('#st-in').value.trim();
        const out = $('#st-out').value.trim();
        const qty = $('#st-qty').value.trim() || '1';
        if (!inp || !out) { showToast(t('common.inout'), 'error'); (!inp ? $('#st-in') : $('#st-out')).focus(); return; }
        const tag = $('#st-tag').checked ? '#' : '';
        generateAndCopy(`  event.stonecutting(Item.of('${esc(out)}', ${qty}), '${tag}${esc(inp)}')`);
      });
      bindExample('st-example', 'st-generate', () => {
        $('#st-in').value = 'minecraft:stone_bricks';
        $('#st-out').value = 'minecraft:stone_brick_slab';
        $('#st-qty').value = '2';
        $('#st-tag').checked = false;
      });
    }
  },
  smithing: {
    label: 'smithing.label',
    title: 'smithing.title',
    accentWord: '',
    desc: 'smithing.desc',
    badge: 'common.vanilla',
    accent: 'orange',
    render(root) {
      root.innerHTML = `
        ${field(t('smithing.out'), textInput('sm-out', 'minecraft:netherite_pickaxe'))}
        ${field(t('smithing.template'), textInput('sm-template', 'minecraft:netherite_upgrade_smithing_template', { ids: 'item|tag' }))}
        ${field(t('smithing.base'), textInput('sm-base', 'minecraft:diamond_pickaxe', { ids: 'item|tag' }))}
        ${field(t('smithing.addition'), textInput('sm-addition', 'minecraft:netherite_ingot', { ids: 'item|tag' }))}

        <div class="actions">
          <button type="button" class="btn btn-primary btn-orange" id="sm-generate">${t('smithing.generate')}</button>
          ${exampleButton('sm-example')}
          ${clearButton()}
        </div>
      `;
      $('#sm-generate').addEventListener('click', () => {
        const out = $('#sm-out').value.trim();
        const template = $('#sm-template').value.trim();
        const base = $('#sm-base').value.trim();
        const addition = $('#sm-addition').value.trim();
        if (!out || !template || !base || !addition) { showToast(t('smithing.err'), 'error'); return; }
        generateAndCopy(`  event.smithing(\n    '${esc(out)}',\n    '${esc(template)}',\n    '${esc(base)}',\n    '${esc(addition)}'\n  )`);
      });
      bindExample('sm-example', 'sm-generate', () => {
        $('#sm-out').value = 'minecraft:netherite_pickaxe';
        $('#sm-template').value = 'minecraft:netherite_upgrade_smithing_template';
        $('#sm-base').value = 'minecraft:diamond_pickaxe';
        $('#sm-addition').value = 'minecraft:netherite_ingot';
      });
    }
  },
  mechanicalCrafting: addonScreen('mechanicalCrafting', 'mechanicalCrafting', 'mechanicalCrafting.accent', 'common.create', 'green', (root, preserved) => {
    const sizeSelect = id => `<select id="${id}" class="select">${Array.from({ length: MC_MAX }, (_, i) => `<option value="${i + 1}"${i === 4 ? ' selected' : ''}>${i + 1}</option>`).join('')}</select>`;
    root.innerHTML = `
      ${itemOutputField('mc', 'create:crushing_wheel', t('shaped.out'))}
      <div class="field-row mech-size">
        ${field(t('mechanicalCrafting.width'), sizeSelect('mc-width'))}
        ${field(t('mechanicalCrafting.height'), sizeSelect('mc-height'))}
      </div>

      <div class="section-divider"></div>

      <div class="mech-layout" id="mc-layout">
        <div class="grid-wrap">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:10px;">
            <span class="grid-label" style="margin-bottom:0;">${t('mechanicalCrafting.grid')}</span>
            <button type="button" class="btn-ghost btn-sm" id="mc-clear">${t('shaped.clear')}</button>
          </div>
          <div class="craft-grid mech-grid" id="mc-grid"></div>
          <span class="field-hint">${t('mechanicalCrafting.gridHint')}</span>
          <p class="mech-outside" id="mc-outside" role="status" hidden></p>
          <input type="hidden" id="mc-cells" class="js-sync-visibility">
          <input type="hidden" id="mc-key-count">
        </div>
        <div class="keys-wrap">
          <span class="grid-label">${t('shaped.keys')}</span>
          <div class="key-list" id="mc-keys"></div>
          <div class="list-toolbar">
            <button type="button" class="btn btn-secondary" id="mc-add-key">${t('common.addIngredient')}</button>
          </div>
        </div>
      </div>

      <div class="field" style="margin-top:18px;">
        <label class="check">
          <input type="checkbox" id="mc-mirrored" checked>
          <span class="check-label">${t('mechanicalCrafting.mirrored')}</span>
        </label>
        <span class="field-hint">${t('mechanicalCrafting.mirroredHint')}</span>
      </div>
      ${addonActions('mc', 'mechanicalCrafting.generate', 'btn-green')}
    `;

    // The full 9x9 grid lives in #mc-cells, so shrinking only hides slots and drafts/history keep them.
    const cellsInput = $('#mc-cells');
    const countInput = $('#mc-key-count');
    const gridEl = $('#mc-grid');
    const keysEl = $('#mc-keys');
    let activeKey = 0;

    const readCells = () => cellsInput.value.padEnd(MC_MAX * MC_MAX).split('');
    const writeCells = cells => { cellsInput.value = cells.join(''); };
    const packRows = rows => rows.map(row => row.padEnd(MC_MAX)).join('');
    const visibleRows = () => {
      const all = readCells().join('');
      const width = Number($('#mc-width').value);
      return Array.from({ length: Number($('#mc-height').value) }, (_, r) => all.slice(r * MC_MAX, r * MC_MAX + width));
    };

    function setActiveKey(index) {
      activeKey = index;
      $$('.key-badge', keysEl).forEach((badge, i) => {
        badge.classList.toggle('active', i === index);
        badge.setAttribute('aria-pressed', String(i === index));
      });
    }

    function addKeyRow() {
      const index = keysEl.children.length;
      if (index >= MC_SYMBOLS.length) return;
      const symbol = escAttr(MC_SYMBOLS[index]);
      const pick = escAttr(t('mechanicalCrafting.pick', { key: MC_SYMBOLS[index] }));
      const row = document.createElement('div');
      row.className = 'key-row';
      row.innerHTML = `
        <button type="button" class="key-badge dim" title="${pick}" aria-label="${pick}" aria-pressed="false">${symbol}</button>
        <label class="check" title="${escAttr(t('common.tagTitle'))}">
          <input type="checkbox" id="mc-tag-${index}">
          <span class="tag-pill">#</span>
        </label>
        ${textInput(`mc-key-${index}`, 'mod:item_id')}`;
      row.querySelector('.key-badge').addEventListener('click', () => setActiveKey(index));
      row.querySelector(`#mc-key-${index}`).addEventListener('focus', () => setActiveKey(index));
      keysEl.appendChild(row);
      countInput.value = String(index + 1);
      $('#mc-add-key').hidden = index + 1 >= MC_SYMBOLS.length;
    }

    function paintCell(btn, symbol) {
      const slot = t('shaped.slot', { r: Number(btn.dataset.r) + 1, c: Number(btn.dataset.c) + 1 });
      btn.textContent = symbol;
      btn.classList.toggle('filled', symbol !== ' ');
      btn.setAttribute('aria-label', symbol === ' ' ? slot : `${slot}: ${symbol}`);
    }

    function syncUsage() {
      const visible = visibleRows().join('').replace(/ /g, '');
      const outside = readCells().join('').replace(/ /g, '').length - visible.length;
      $$('.key-badge', keysEl).forEach((badge, i) => badge.classList.toggle('dim', !visible.includes(MC_SYMBOLS[i])));
      $('#mc-outside').textContent = outside ? t('mechanicalCrafting.outside', { n: outside }) : '';
      $('#mc-outside').hidden = !outside;
    }

    function syncGrid() {
      const rows = visibleRows();
      $('#mc-layout').setAttribute('style', `--mc-cols:${rows[0].length}`);
      gridEl.innerHTML = rows.map((row, r) => row.split('').map((_, c) => `<button type="button" class="grid-cell" data-r="${r}" data-c="${c}"></button>`).join('')).join('');
      $$('.grid-cell', gridEl).forEach(btn => paintCell(btn, rows[btn.dataset.r][btn.dataset.c]));
      syncUsage();
    }

    function setCell(btn, pickSymbol) {
      const cells = readCells();
      const index = Number(btn.dataset.r) * MC_MAX + Number(btn.dataset.c);
      cells[index] = pickSymbol(cells[index]);
      writeCells(cells);
      paintCell(btn, cells[index]);
      syncUsage();
    }

    const savedKeys = Math.min(Number(preserved?.fields?.['#mc-key-count']) || 4, MC_SYMBOLS.length);
    for (let i = 0; i < savedKeys; i++) addKeyRow();
    setActiveKey(0);
    syncGrid();

    $('#mc-width').addEventListener('change', syncGrid);
    $('#mc-height').addEventListener('change', syncGrid);
    cellsInput.addEventListener('change', syncGrid);
    $('#mc-add-key').addEventListener('click', () => {
      addKeyRow();
      setActiveKey(keysEl.children.length - 1);
      syncUsage();
    });
    $('#mc-clear').addEventListener('click', () => {
      cellsInput.value = '';
      syncGrid();
    });
    gridEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.grid-cell');
      const symbol = MC_SYMBOLS[activeKey];
      if (btn) setCell(btn, current => (current === symbol ? ' ' : symbol));
    });
    gridEl.addEventListener('contextmenu', (e) => {
      const btn = e.target.closest('.grid-cell');
      if (!btn) return;
      e.preventDefault();
      setCell(btn, () => ' ');
    });

    $('#mc-generate').addEventListener('click', () => {
      const out = $('#mc-out').value.trim();
      const qty = $('#mc-out-qty').value.trim() || '1';
      if (!out) { showToast(t('shaped.errOut'), 'error'); $('#mc-out').focus(); return; }
      const rows = visibleRows();
      const used = MC_SYMBOLS.split('').filter(symbol => rows.some(row => row.includes(symbol)));
      if (!used.length) { showToast(t('mechanicalCrafting.errGrid'), 'error'); return; }
      const pairs = [];
      const missing = [];
      used.forEach(symbol => {
        const index = MC_SYMBOLS.indexOf(symbol);
        const raw = ($(`#mc-key-${index}`)?.value || '').trim();
        const id = raw.replace(/^#/, '');
        const tag = raw.startsWith('#') || $(`#mc-tag-${index}`)?.checked ? '#' : '';
        if (id) pairs.push(`      ${jsKey(symbol)}: '${tag}${esc(id)}'`);
        else missing.push(symbol);
      });
      if (missing.length) {
        showToast(t('shaped.errKeys', { keys: missing.join(', ') }), 'error');
        $(`#mc-key-${MC_SYMBOLS.indexOf(missing[0])}`)?.focus();
        return;
      }
      const pattern = rows.map(row => `      '${esc(row)}'`).join(',\n');
      const mirrored = $('#mc-mirrored').checked ? '' : '.acceptMirrored(false)';
      generateAndCopy(`  event.recipes.create.mechanical_crafting(\n    Item.of('${esc(out)}', ${qty}),\n    [\n${pattern}\n    ],\n    {\n${pairs.join(',\n')}\n    }\n  )${mirrored}`);
    });
    bindExample('mc-example', 'mc-generate', () => {
      $('#mc-out').value = 'create:crushing_wheel';
      $('#mc-out-qty').value = '2';
      $('#mc-width').value = '5';
      $('#mc-height').value = '5';
      $('#mc-mirrored').checked = false;
      [['create:andesite_alloy', false], ['minecraft:planks', true], ['c:stones', true]].forEach(([id, tag], i) => {
        $(`#mc-key-${i}`).value = id;
        $(`#mc-tag-${i}`).checked = tag;
      });
      cellsInput.value = packRows([' AAA ', 'AABAA', 'ABCBA', 'AABAA', ' AAA ']);
      syncGrid();
    });
  }),
  mixer: {
    label: 'mixer.label',
    title: 'mixer.title',
    accentWord: 'mixer.accent',
    desc: 'mixer.desc',
    badge: 'common.create',
    accent: 'purple',
    render(root) {
      root.innerHTML = `
        ${field(t('common.output'), textInput('mx-out', 'create:brass_ingot'))}

        <div class="section-divider"></div>
        <div class="subsection-title">${t('mixer.ingredients')}</div>
        <div class="ing-list" id="mx-list"></div>
        <div class="list-toolbar">
          <button type="button" class="btn btn-secondary" id="mx-add">${t('mixer.add')}</button>
        </div>

        <div class="section-divider"></div>
        <div class="field" style="max-width: 280px;">
          <span class="field-label">${t('mixer.heat')}</span>
          <select id="mx-heat" class="select">
            <option value="none" selected>${t('mixer.heatNone')}</option>
            <option value="heated">${t('mixer.heatHeated')}</option>
            <option value="superheated">${t('mixer.heatSuperheated')}</option>
          </select>
          <span class="field-hint">${t('mixer.heatHint')}</span>
        </div>

        <div class="actions">
          <button type="button" class="btn btn-primary btn-purple" id="mx-generate">${t('mixer.generate')}</button>
          ${exampleButton('mx-example')}
          ${clearButton()}
        </div>
      `;

      const list = $('#mx-list');
      function addIng(value = '', isTag = false) {
        const row = document.createElement('div');
        row.className = 'ing-row';
        row.dataset.rowId = uid();
        row.innerHTML = `
          <label class="check" title="${escAttr(t('mixer.tagTitle'))}">
            <input type="checkbox" class="mx-tag" ${isTag ? 'checked' : ''}>
            <span class="tag-pill">#</span>
          </label>
          <input type="text" class="input mono mx-val" placeholder="${escAttr(t('mixer.placeholder'))}" data-v="id" data-ids="item" value="${escAttr(value)}" spellcheck="false" autocomplete="off">
          <button type="button" class="btn-icon mx-del" title="${escAttr(t('common.remove'))}" aria-label="${escAttr(t('mixer.delAria'))}">&times;</button>
        `;
        row.insertBefore(moveControls(list, row), row.querySelector('.mx-del'));
        row.querySelector('.mx-del').addEventListener('click', () => {
          row.remove();
          if (!list.children.length) addIng();
        });
        list.appendChild(row);
      }

      addIng();
      addIng();
      $('#mx-add').addEventListener('click', () => addIng());

      $('#mx-generate').addEventListener('click', () => {
        const out = $('#mx-out').value.trim();
        if (!out) { showToast(t('mixer.errOut'), 'error'); $('#mx-out').focus(); return; }
        const items = [];
        $$('.ing-row', list).forEach(row => {
          const val = row.querySelector('.mx-val').value.trim();
          const isTag = row.querySelector('.mx-tag').checked;
          if (val) items.push(`'${isTag ? '#' : ''}${esc(val)}'`);
        });
        if (!items.length) { showToast(t('mixer.errIng'), 'error'); return; }
        const heat = $('#mx-heat').value;
        const heatCode = heat === 'heated' ? '.heated()' : heat === 'superheated' ? '.superheated()' : '';
        const itemsBlock = items.map(i => `      ${i}`).join(',\n');
        generateAndCopy(`  event.recipes.create.mixing(\n    '${esc(out)}',\n    [\n${itemsBlock}\n    ]\n  )${heatCode}`);
      });
      bindExample('mx-example', 'mx-generate', () => {
        $('#mx-out').value = 'create:andesite_alloy';
        $('#mx-heat').value = 'none';
        while (list.children.length < 2) addIng();
        const rows = $$('.ing-row', list);
        rows[0].querySelector('.mx-val').value = 'minecraft:andesite';
        rows[0].querySelector('.mx-tag').checked = false;
        rows[1].querySelector('.mx-val').value = 'minecraft:iron_ingot';
        rows[1].querySelector('.mx-tag').checked = false;
      });
    }
  },
  compacting: {
    label: 'compacting.label',
    title: 'compacting.title',
    accentWord: 'compacting.accent',
    desc: 'compacting.desc',
    badge: 'common.create',
    accent: 'green',
    render(root) {
      root.innerHTML = `
        <div class="field-row">
          ${field(t('common.output'), textInput('cp-out', 'create:brass_ingot'))}
          <div class="field narrow">
            <label class="field">
              <span class="field-label">${t('common.qty')}</span>
              <input type="number" id="cp-qty" class="input mono" min="1" data-v="qty" value="1">
            </label>
          </div>
        </div>

        <div class="section-divider"></div>
        <div class="subsection-title">${t('common.ingredients')}</div>
        <div class="ing-list" id="cp-list"></div>
        <div class="list-toolbar">
          <button type="button" class="btn btn-secondary" id="cp-add">${t('common.addIngredient')}</button>
        </div>

        <div class="section-divider"></div>
        <div class="field" style="max-width: 280px;">
          <span class="field-label">${t('common.heat')}</span>
          <select id="cp-heat" class="select">
            <option value="none" selected>${t('common.heatNone')}</option>
            <option value="heated">${t('common.heatHeated')}</option>
            <option value="superheated">${t('common.heatSuperheated')}</option>
          </select>
          <span class="field-hint">${t('common.heatHint')}</span>
        </div>

        <div class="actions">
          <button type="button" class="btn btn-primary btn-green" id="cp-generate">${t('compacting.generate')}</button>
          ${exampleButton('cp-example')}
          ${clearButton()}
        </div>
      `;

      const list = $('#cp-list');
      function addIng(value = '', isTag = false) {
        const row = document.createElement('div');
        row.className = 'ing-row';
        row.dataset.rowId = uid();
        row.innerHTML = `
          <label class="check" title="${escAttr(t('common.tagTitle'))}">
            <input type="checkbox" class="cp-tag" ${isTag ? 'checked' : ''}>
            <span class="tag-pill">#</span>
          </label>
          <input type="text" class="input mono cp-val" placeholder="${escAttr(t('common.itemOrTag'))}" data-v="id" data-ids="item" value="${escAttr(value)}" spellcheck="false" autocomplete="off">
          <button type="button" class="btn-icon cp-del" title="${escAttr(t('common.remove'))}" aria-label="${escAttr(t('common.delIngredient'))}">&times;</button>
        `;
        row.insertBefore(moveControls(list, row), row.querySelector('.cp-del'));
        row.querySelector('.cp-del').addEventListener('click', () => {
          row.remove();
          if (!list.children.length) addIng();
        });
        list.appendChild(row);
      }

      addIng();
      addIng();
      $('#cp-add').addEventListener('click', () => addIng());

      $('#cp-generate').addEventListener('click', () => {
        const out = $('#cp-out').value.trim();
        if (!out) { showToast(t('common.errOutput'), 'error'); $('#cp-out').focus(); return; }
        const qty = $('#cp-qty').value.trim() || '1';
        const items = [];
        $$('.ing-row', list).forEach(row => {
          const val = row.querySelector('.cp-val').value.trim();
          const isTag = row.querySelector('.cp-tag').checked;
          if (val) items.push(`      '${isTag ? '#' : ''}${esc(val)}'`);
        });
        if (!items.length) { showToast(t('common.errIngredients'), 'error'); return; }
        const heat = $('#cp-heat').value;
        const heatCode = heat === 'heated' ? '.heated()' : heat === 'superheated' ? '.superheated()' : '';
        generateAndCopy(`  event.recipes.create.compacting(\n    Item.of('${esc(out)}', ${qty}),\n    [\n${items.join(',\n')}\n    ]\n  )${heatCode}`);
      });

      bindExample('cp-example', 'cp-generate', () => {
        $('#cp-out').value = 'create:brass_ingot';
        $('#cp-qty').value = '1';
        $('#cp-heat').value = 'heated';
        while (list.children.length < 2) addIng();
        const rows = $$('.ing-row', list);
        rows[0].querySelector('.cp-val').value = 'minecraft:copper_ingot';
        rows[0].querySelector('.cp-tag').checked = false;
        rows[1].querySelector('.cp-val').value = 'create:zinc_ingot';
        rows[1].querySelector('.cp-tag').checked = false;
      });
    }
  },
  crusher: {
    label: 'crusher.label',
    title: 'crusher.title',
    accentWord: 'crusher.accent',
    desc: 'crusher.desc',
    badge: 'common.create',
    accent: 'blue',
    render(root) {
      root.innerHTML = `
        <div class="field">
          <span class="field-label">${t('common.input')}</span>
          <div style="display:flex; align-items:center; gap:10px;">
            <label class="check" title="${escAttr(t('crusher.tagTitle'))}">
              <input type="checkbox" id="cr-tag">
              <span class="tag-pill">#</span>
            </label>
            <input type="text" id="cr-in" class="input mono" placeholder="minecraft:raw_iron" data-v="id" data-ids="item" spellcheck="false" autocomplete="off" style="flex:1;">
          </div>
          <span class="field-hint">${t('crusher.tagHint')}</span>
        </div>

        <div class="section-divider"></div>
        <div class="subsection-title">${t('crusher.primary')}</div>
        <div id="cr-primary-list"></div>
        <div class="list-toolbar">
          <button type="button" class="btn btn-secondary" id="cr-add-primary">${t('crusher.addPrimary')}</button>
        </div>

        <div class="section-divider"></div>
        <div class="subsection-title">${t('crusher.secondary')} <span style="color:#6f7b76;font-weight:500;">${t('crusher.optional')}</span></div>
        <div id="cr-secondary-list"></div>
        <div class="list-toolbar">
          <button type="button" class="btn btn-secondary" id="cr-add-secondary">${t('crusher.addSecondary')}</button>
        </div>

        <div class="actions">
          <button type="button" class="btn btn-primary btn-blue" id="cr-generate">${t('crusher.generate')}</button>
          ${exampleButton('cr-example')}
          ${clearButton()}
        </div>
      `;

      const primaryList = $('#cr-primary-list');
      const secondaryList = $('#cr-secondary-list');

      function makeResultRow(kind, defaults = {}) {
        const row = document.createElement('div');
        row.className = 'output-card';
        row.dataset.rowId = uid();
        const isPrimary = kind === 'primary';
        row.innerHTML = `
          <div class="output-card-head">
            <span class="output-card-title">${isPrimary ? t('crusher.cardPrimary') : t('crusher.cardSecondary')} <span class="tag">(${isPrimary ? t('crusher.required') : t('crusher.optional')})</span></span>
            <div style="display:flex; align-items:center; gap:10px;">
              <span class="chance-note">${t('crusher.chanceNote')}</span>
              <button type="button" class="btn-icon cr-del" title="${escAttr(t('common.remove'))}" aria-label="${escAttr(t('common.remove'))}">&times;</button>
            </div>
          </div>
          <div class="field-row">
            <label class="field" style="flex:1; min-width:140px; margin-bottom:0;">
              <span class="field-label">${t('common.item')}</span>
              <input type="text" class="input mono cr-item" placeholder="${isPrimary ? 'create:crushed_raw_iron' : 'minecraft:cobblestone'}" data-v="id" data-ids="item" spellcheck="false" autocomplete="off" value="${escAttr(defaults.item || '')}">
            </label>
            <div class="field narrow" style="margin-bottom:0;">
              <label class="field" style="margin-bottom:0;"><span class="field-label">${t('common.qty')}</span><input type="number" class="input mono cr-qty" min="1" data-v="qty" value="${escAttr(defaults.qty || '1')}"></label>
            </div>
            <div class="field narrow" style="margin-bottom:0;">
              <label class="field" style="margin-bottom:0;"><span class="field-label">${t('common.chance')}</span><input type="text" class="input mono cr-chance" data-v="chance" value="${escAttr(defaults.chance || (isPrimary ? '1.0' : '0.5'))}"></label>
            </div>
          </div>
        `;
        const headActions = row.querySelector('.cr-del').parentElement;
        headActions.insertBefore(moveControls(isPrimary ? primaryList : secondaryList, row, refreshPrimaryLabels), row.querySelector('.cr-del'));
        row.querySelector('.cr-del').addEventListener('click', () => {
          const list = isPrimary ? primaryList : secondaryList;
          if (isPrimary && list.children.length <= 1) {
            showToast(t('crusher.errKeep'), 'error');
            return;
          }
          row.remove();
          refreshPrimaryLabels();
        });
        return row;
      }

      function refreshPrimaryLabels() {
        $$('.output-card', primaryList).forEach((card, idx) => {
          const title = card.querySelector('.output-card-title');
          if (title) title.innerHTML = `${t('crusher.cardPrimary')} ${primaryList.children.length > 1 ? '#' + (idx + 1) : ''} <span class="tag">(${t('crusher.required')})</span>`;
        });
        $$('.output-card', secondaryList).forEach((card, idx) => {
          const title = card.querySelector('.output-card-title');
          if (title) title.innerHTML = `${t('crusher.cardSecondary')} ${secondaryList.children.length > 1 ? '#' + (idx + 1) : ''} <span class="tag">(${t('crusher.optional')})</span>`;
        });
      }

      function addPrimary(defaults) {
        primaryList.appendChild(makeResultRow('primary', defaults));
        refreshPrimaryLabels();
      }
      function addSecondary(defaults) {
        secondaryList.appendChild(makeResultRow('secondary', defaults));
        refreshPrimaryLabels();
      }

      addPrimary({ item: '', qty: '1', chance: '1.0' });
      $('#cr-add-primary').addEventListener('click', () => addPrimary());
      $('#cr-add-secondary').addEventListener('click', () => addSecondary());

      $('#cr-generate').addEventListener('click', () => {
        const inp = $('#cr-in').value.trim();
        if (!inp) { showToast(t('crusher.errIn'), 'error'); $('#cr-in').focus(); return; }
        const tag = $('#cr-tag').checked ? '#' : '';
        const results = [];

        const primaryRows = $$('.output-card', primaryList);
        let hasPrimary = false;
        for (const row of primaryRows) {
          const item = row.querySelector('.cr-item').value.trim();
          const qty = row.querySelector('.cr-qty').value.trim() || '1';
          const chance = row.querySelector('.cr-chance').value.trim() || '1.0';
          if (item) { results.push(`Item.of('${esc(item)}', ${qty}).withChance(${chance})`); hasPrimary = true; }
        }
        if (!hasPrimary) { showToast(t('crusher.errPrimary'), 'error'); return; }

        for (const row of $$('.output-card', secondaryList)) {
          const item = row.querySelector('.cr-item').value.trim();
          const qty = row.querySelector('.cr-qty').value.trim() || '1';
          const chance = row.querySelector('.cr-chance').value.trim() || '0.5';
          if (item) results.push(`Item.of('${esc(item)}', ${qty}).withChance(${chance})`);
        }

        const resultsBlock = results.map(r => `      ${r}`).join(',\n');
        generateAndCopy(`  event.recipes.create.crushing(\n    [\n${resultsBlock}\n    ],\n    '${tag}${esc(inp)}'\n  )`);
      });
      bindExample('cr-example', 'cr-generate', () => {
        $('#cr-in').value = 'minecraft:raw_iron';
        $('#cr-tag').checked = false;
        primaryList.innerHTML = '';
        secondaryList.innerHTML = '';
        addPrimary({ item: 'create:crushed_raw_iron', qty: '1', chance: '1.0' });
        addSecondary({ item: 'create:experience_nugget', qty: '1', chance: '0.75' });
        addSecondary({ item: 'minecraft:cobblestone', qty: '1', chance: '0.12' });
        addSecondary({ item: 'minecraft:gravel', qty: '1', chance: '0.05' });
      });
    }
  },
  splashing: createFanScreen('splashing'),
  haunting: createFanScreen('haunting'),
  milling: createFanScreen('milling'),
  cutting: {
    label: 'cutting.label',
    title: 'cutting.title',
    accentWord: 'cutting.accent',
    desc: 'cutting.desc',
    badge: 'common.create',
    accent: 'blue',
    render(root) {
      root.innerHTML = `
        <div class="field">
          <span class="field-label">${t('common.input')}</span>
          <div style="display:flex; align-items:center; gap:10px;">
            <label class="check" title="${escAttr(t('common.inputTagTitle'))}">
              <input type="checkbox" id="ct-tag">
              <span class="tag-pill">#</span>
            </label>
            <input type="text" id="ct-in" class="input mono" placeholder="minecraft:iron_block" data-v="id" data-ids="item" spellcheck="false" autocomplete="off" style="flex:1;">
          </div>
          <span class="field-hint">${t('common.inputTagHint')}</span>
        </div>
        <div class="field-row">
          ${field(t('common.output'), textInput('ct-out', 'create:iron_sheet'))}
          <div class="field narrow">
            <label class="field">
              <span class="field-label">${t('common.qty')}</span>
              <input type="number" id="ct-qty" class="input mono" min="1" data-v="qty" value="1">
            </label>
          </div>
        </div>

        <div class="actions">
          <button type="button" class="btn btn-primary btn-blue" id="ct-generate">${t('cutting.generate')}</button>
          ${exampleButton('ct-example')}
          ${clearButton()}
        </div>
      `;
      $('#ct-generate').addEventListener('click', () => {
        const inp = $('#ct-in').value.trim();
        const out = $('#ct-out').value.trim();
        const qty = $('#ct-qty').value.trim() || '1';
        if (!inp || !out) { showToast(t('common.inout'), 'error'); (!inp ? $('#ct-in') : $('#ct-out')).focus(); return; }
        const tag = $('#ct-tag').checked ? '#' : '';
        generateAndCopy(`  event.recipes.create.cutting(Item.of('${esc(out)}', ${qty}), '${tag}${esc(inp)}')`);
      });
      bindExample('ct-example', 'ct-generate', () => {
        $('#ct-in').value = 'minecraft:iron_block';
        $('#ct-out').value = 'create:iron_sheet';
        $('#ct-qty').value = '9';
        $('#ct-tag').checked = false;
      });
    }
  },
  filling: {
    label: 'filling.label',
    title: 'filling.title',
    accentWord: 'filling.accent',
    desc: 'filling.desc',
    badge: 'common.create',
    accent: 'blue',
    render(root) {
      root.innerHTML = `
        <div class="field-row">
          ${field(t('common.output'), textInput('fl-out', 'minecraft:water_bucket'))}
          <div class="field narrow">
            <label class="field">
              <span class="field-label">${t('common.qty')}</span>
              <input type="number" id="fl-qty" class="input mono" min="1" data-v="qty" value="1">
            </label>
          </div>
        </div>
        ${field(t('common.input'), textInput('fl-in', 'minecraft:bucket', { ids: 'item|tag' }))}
        <div class="field-row">
          ${field(t('filling.fluid'), textInput('fl-fluid', 'minecraft:water', { ids: 'fluid' }))}
          <div class="field narrow">
            <label class="field">
              <span class="field-label">${t('filling.mb')}</span>
              <input type="number" id="fl-mb" class="input mono" min="1" data-v="amount" data-needs="#fl-fluid" value="1000">
            </label>
          </div>
        </div>

        <div class="actions">
          <button type="button" class="btn btn-primary btn-blue" id="fl-generate">${t('filling.generate')}</button>
          ${exampleButton('fl-example')}
          ${clearButton()}
        </div>
      `;
      $('#fl-generate').addEventListener('click', () => {
        const out = $('#fl-out').value.trim();
        const inp = $('#fl-in').value.trim();
        const fluid = $('#fl-fluid').value.trim();
        const qty = $('#fl-qty').value.trim() || '1';
        const mb = $('#fl-mb').value.trim() || '1000';
        if (!out || !inp || !fluid) { showToast(t('filling.err'), 'error'); return; }
        generateAndCopy(`  event.recipes.create.filling(\n    Item.of('${esc(out)}', ${qty}),\n    [\n      '${esc(inp)}',\n      Fluid.of('${esc(fluid)}', ${mb})\n    ]\n  )`);
      });
      bindExample('fl-example', 'fl-generate', () => {
        $('#fl-out').value = 'minecraft:water_bucket';
        $('#fl-qty').value = '1';
        $('#fl-in').value = 'minecraft:bucket';
        $('#fl-fluid').value = 'minecraft:water';
        $('#fl-mb').value = '1000';
      });
    }
  },
  emptying: addonScreen('emptying', 'emptying', 'emptying.accent', 'common.create', 'blue', (root) => {
    root.innerHTML = `
      ${tagInputField('em-tag', 'em-in', t('emptying.in'), 'minecraft:honey_bottle')}
      <div class="field-row">
        ${field(t('emptying.fluid'), textInput('em-fluid', 'create:honey', { ids: 'fluid' }))}
        <div class="field narrow">
          <label class="field">
            <span class="field-label">${t('filling.mb')}</span>
            <input type="number" id="em-mb" class="input mono" min="1" data-v="qty" data-needs="#em-fluid" value="250">
          </label>
        </div>
      </div>
      <span class="field-hint" style="margin-bottom:18px;">${t('emptying.mbHint')}</span>
      ${itemOutputField('em', 'minecraft:glass_bottle', t('emptying.out'))}
      ${addonActions('em', 'emptying.generate', 'btn-blue')}
    `;
    bindExample('em-example', 'em-generate', () => {
      $('#em-in').value = 'minecraft:honey_bottle';
      $('#em-tag').checked = false;
      $('#em-fluid').value = 'create:honey';
      $('#em-mb').value = '250';
      $('#em-out').value = 'minecraft:glass_bottle';
      $('#em-out-qty').value = '1';
    });
    $('#em-generate').addEventListener('click', () => {
      const input = $('#em-in').value.trim();
      const fluid = $('#em-fluid').value.trim();
      const amount = $('#em-mb').value.trim();
      const out = $('#em-out').value.trim();
      const qty = Number($('#em-out-qty').value.trim() || '1');
      if (!input || !fluid || !amount) { showToast(t('emptying.err'), 'error'); return; }
      const results = [{ id: fluid, amount: Number(amount) }];
      if (out) results.unshift(qty > 1 ? { id: out, count: qty } : { id: out });
      customRecipeGenerate({
        type: 'create:emptying',
        ingredients: [jsonIngredient(input, input.startsWith('#') || $('#em-tag').checked)],
        results
      });
    });
  }),
  sandpaper: {
    label: 'sandpaper.label',
    title: 'sandpaper.title',
    accentWord: 'sandpaper.accent',
    desc: 'sandpaper.desc',
    badge: 'common.create',
    accent: 'purple',
    render(root) {
      root.innerHTML = `
        ${field(t('common.input'), textInput('sd-in', 'create:rose_quartz', { ids: 'item|tag' }))}
        ${field(t('common.output'), textInput('sd-out', 'create:polished_rose_quartz'))}

        <div class="actions">
          <button type="button" class="btn btn-primary btn-purple" id="sd-generate">${t('sandpaper.generate')}</button>
          ${exampleButton('sd-example')}
          ${clearButton()}
        </div>
      `;
      $('#sd-generate').addEventListener('click', () => {
        const inp = $('#sd-in').value.trim();
        const out = $('#sd-out').value.trim();
        if (!inp || !out) { showToast(t('common.inout'), 'error'); (!inp ? $('#sd-in') : $('#sd-out')).focus(); return; }
        generateAndCopy(`  event.recipes.create.sandpaper_polishing('${esc(out)}', '${esc(inp)}')`);
      });
      bindExample('sd-example', 'sd-generate', () => {
        $('#sd-in').value = 'create:rose_quartz';
        $('#sd-out').value = 'create:polished_rose_quartz';
      });
    }
  },
  itemApplication: {
    label: 'itemApplication.label',
    title: 'itemApplication.title',
    accentWord: 'itemApplication.accent',
    desc: 'itemApplication.desc',
    badge: 'common.create',
    accent: 'green',
    render(root) {
      root.innerHTML = `
        ${field(t('itemApplication.base'), textInput('ia-in', 'minecraft:stripped_oak_log', { ids: 'item|tag' }))}
        ${field(t('itemApplication.tool'), textInput('ia-tool', 'create:andesite_alloy', { ids: 'item|tag' }))}
        ${field(t('itemApplication.out'), textInput('ia-out', 'create:andesite_casing'))}

        <div class="actions">
          <button type="button" class="btn btn-primary btn-green" id="ia-generate">${t('itemApplication.generate')}</button>
          ${exampleButton('ia-example')}
          ${clearButton()}
        </div>
      `;
      $('#ia-generate').addEventListener('click', () => {
        const inp = $('#ia-in').value.trim();
        const tool = $('#ia-tool').value.trim();
        const out = $('#ia-out').value.trim();
        if (!inp || !tool || !out) { showToast(t('itemApplication.err'), 'error'); return; }
        generateAndCopy(`  event.recipes.create.item_application('${esc(out)}', ['${esc(inp)}', '${esc(tool)}'])`);
      });
      bindExample('ia-example', 'ia-generate', () => {
        $('#ia-in').value = 'minecraft:stripped_oak_log';
        $('#ia-tool').value = 'create:andesite_alloy';
        $('#ia-out').value = 'create:andesite_casing';
      });
    }
  },
  deployer: {
    label: 'deployer.label',
    title: 'deployer.title',
    accentWord: 'deployer.accent',
    desc: 'deployer.desc',
    badge: 'common.create',
    accent: 'orange',
    render(root) {
      root.innerHTML = `
        ${field(t('deployer.in'), textInput('dp-in', 'minecraft:iron_ingot', { ids: 'item|tag' }))}
        ${field(t('deployer.tool'), textInput('dp-tool', 'create:sand_paper', { ids: 'item|tag' }))}
        ${field(t('deployer.out'), textInput('dp-out', 'create:polished_rose_quartz'))}

        <div class="field" style="margin-top: 6px;">
          <label class="check">
            <input type="checkbox" id="dp-keep">
            <span class="check-label">${t('deployer.keep')}</span>
          </label>
        </div>

        <div class="actions">
          <button type="button" class="btn btn-primary btn-orange" id="dp-generate">${t('deployer.generate')}</button>
          ${exampleButton('dp-example')}
          ${clearButton()}
        </div>
      `;
      $('#dp-generate').addEventListener('click', () => {
        const inp = $('#dp-in').value.trim();
        const tool = $('#dp-tool').value.trim();
        const out = $('#dp-out').value.trim();
        if (!inp || !tool || !out) { showToast(t('deployer.err'), 'error'); return; }
        let code = `  event.recipes.create.deploying('${esc(out)}', ['${esc(inp)}', '${esc(tool)}'])`;
        if ($('#dp-keep').checked) code += '.keepHeldItem()';
        generateAndCopy(code);
      });
      bindExample('dp-example', 'dp-generate', () => {
        $('#dp-in').value = 'create:rose_quartz';
        $('#dp-tool').value = 'create:sand_paper';
        $('#dp-out').value = 'create:polished_rose_quartz';
        $('#dp-keep').checked = false;
      });
    }
  },

  pressing: {
    label: 'pressing.label',
    title: 'pressing.title',
    accentWord: 'pressing.accent',
    desc: 'pressing.desc',
    badge: 'common.create',
    accent: 'blue',
    render(root) {
      root.innerHTML = `
        <div class="field">
          <span class="field-label">${t('common.input')}</span>
          <div style="display:flex; align-items:center; gap:10px;">
            <label class="check" title="${escAttr(t('pressing.tagTitle'))}">
              <input type="checkbox" id="pr-tag">
              <span class="tag-pill">#</span>
            </label>
            <input type="text" id="pr-in" class="input mono" placeholder="minecraft:iron_ingot" data-v="id" data-ids="item" spellcheck="false" autocomplete="off" style="flex:1;">
          </div>
          <span class="field-hint">${t('pressing.tagHint')}</span>
        </div>
        ${field(t('common.output'), textInput('pr-out', 'create:iron_sheet'))}

        <div class="actions">
          <button type="button" class="btn btn-primary btn-blue" id="pr-generate">${t('pressing.generate')}</button>
          ${exampleButton('pr-example')}
          ${clearButton()}
        </div>
      `;
      $('#pr-generate').addEventListener('click', () => {
        const inp = $('#pr-in').value.trim();
        const out = $('#pr-out').value.trim();
        if (!inp || !out) { showToast(t('common.inout'), 'error'); (!inp ? $('#pr-in') : $('#pr-out')).focus(); return; }
        const tag = $('#pr-tag').checked ? '#' : '';
        generateAndCopy(`  event.recipes.create.pressing('${esc(out)}', '${tag}${esc(inp)}')`);
      });
      bindExample('pr-example', 'pr-generate', () => {
        $('#pr-in').value = 'minecraft:iron_ingot';
        $('#pr-out').value = 'create:iron_sheet';
        $('#pr-tag').checked = false;
      });
    }
  },
  sequenced: {
    label: 'sequenced.label',
    title: 'sequenced.title',
    accentWord: 'sequenced.accent',
    desc: 'sequenced.desc',
    badge: 'common.create',
    accent: 'orange',
    render(root) {
      root.innerHTML = `
        ${field(t('sequenced.out'), textInput('sq-out', 'create:precision_mechanism'))}
        ${field(t('sequenced.trans'), textInput('sq-trans', 'create:incomplete_precision_mechanism'))}
        <div class="field-row">
          ${field(t('sequenced.in'), textInput('sq-in', 'create:golden_sheet', { ids: 'item|tag' }))}
          <div class="field narrow">
            <label class="field">
              <span class="field-label">${t('sequenced.loops')}</span>
              <input type="number" id="sq-loops" class="input mono" min="1" data-v="qty" value="5">
            </label>
          </div>
        </div>

        <div class="section-divider"></div>
        <div class="field">
          <label class="check">
            <input type="checkbox" id="sq-fail-toggle">
            <span class="check-label">${t('sequenced.failToggle')}</span>
          </label>
        </div>
        <div class="fail-panel" id="sq-fail-panel" hidden>
          <div class="fail-panel-title">${t('sequenced.failTitle')}</div>
          <div class="field-row">
            <div class="field narrow">
              <label class="field">
                <span class="field-label">${t('sequenced.successChance')}</span>
                <input type="text" id="sq-chance" class="input mono" data-v="chance" value="0.8" placeholder="0.8">
              </label>
            </div>
            ${field(t('sequenced.junk'), textInput('sq-junk', 'create:incomplete_precision_mechanism'))}
          </div>
          <p class="field-hint" style="margin-top:8px;">${t('sequenced.failHint')}</p>
        </div>

        <div class="section-divider"></div>
        <div class="subsection-title">${t('sequenced.steps')}</div>
        <div class="steps-list" id="sq-steps"></div>
        <div class="list-toolbar">
          <button type="button" class="btn btn-secondary" id="sq-add-step">${t('sequenced.addStep')}</button>
        </div>
        <div class="inline-note" style="margin-top:16px;">
          ${t('sequenced.fieldsTitle')}
          ${t('sequenced.fields')}
        </div>

        <div class="actions">
          <button type="button" class="btn btn-primary btn-orange" id="sq-generate">${t('sequenced.generate')}</button>
          ${exampleButton('sq-example')}
          ${clearButton()}
        </div>
      `;

      const stepsList = $('#sq-steps');
      const failToggle = $('#sq-fail-toggle');
      const failPanel = $('#sq-fail-panel');
      failToggle.addEventListener('change', () => { failPanel.hidden = !failToggle.checked; });

      function renumber() {
        $$('.step-row', stepsList).forEach((row, i) => {
          row.querySelector('.step-num').textContent = String(i + 1);
        });
      }

      function addStep(type = 'Deploying', value = '') {
        const row = document.createElement('div');
        row.className = 'step-row';
        row.dataset.rowId = uid();
        row.innerHTML = `
          <span class="step-num"></span>
          <select class="select sq-type">
            <option value="Deploying"${type==='Deploying'?' selected':''}>Deploying</option>
            <option value="Pressing"${type==='Pressing'?' selected':''}>Pressing</option>
            <option value="Filling"${type==='Filling'?' selected':''}>Filling</option>
            <option value="Cutting (Saw)"${type==='Cutting (Saw)'?' selected':''}>Cutting (Saw)</option>
            <option value="Energizing"${type==='Energizing'?' selected':''}>Energizing</option>
          </select>
          <div class="step-value-wrap">
            <input type="text" class="input mono sq-val" placeholder="${escAttr(t('sequenced.stepPlaceholder'))}" data-v="id" data-ids="item|tag" value="${escAttr(value)}" spellcheck="false" autocomplete="off">
            <label class="sq-amount"${type === 'Filling' ? '' : ' hidden'}>
              <input type="number" class="input mono sq-mb" min="1" data-v="amount" data-needs=".sq-val" value="250" aria-label="mB">
              <span>mB</span>
            </label>
          </div>
          <div class="step-actions">
            <button type="button" class="btn-icon sq-del" title="${escAttr(t('sequenced.delStepTitle'))}" aria-label="${escAttr(t('common.remove'))}">&times;</button>
          </div>
        `;
        const typeSelect = row.querySelector('.sq-type');
        const amount = row.querySelector('.sq-amount');
        const valInput = row.querySelector('.sq-val');
        function syncStepValidation() {
          const kind = typeSelect.value;
          if (kind === 'Filling' || kind === 'Deploying') valInput.dataset.v = 'id';
          else if (kind === 'Energizing') valInput.dataset.v = 'amount';
          else delete valInput.dataset.v;
          if (kind === 'Filling') valInput.dataset.ids = 'fluid';
          else if (kind === 'Deploying') valInput.dataset.ids = 'item|tag';
          else delete valInput.dataset.ids;
        }
        typeSelect.addEventListener('change', () => { amount.hidden = typeSelect.value !== 'Filling'; syncStepValidation(); });
        syncStepValidation();
        row.querySelector('.step-actions').insertBefore(moveControls(stepsList, row, renumber), row.querySelector('.sq-del'));
        row.querySelector('.sq-del').addEventListener('click', () => {
          row.remove();
          if (!stepsList.children.length) addStep();
          renumber();
        });
        stepsList.appendChild(row);
        renumber();
      }

      addStep('Deploying');
      addStep('Pressing');
      $('#sq-add-step').addEventListener('click', () => addStep('Deploying'));

      $('#sq-generate').addEventListener('click', () => {
        const out = $('#sq-out').value.trim();
        const trans = $('#sq-trans').value.trim();
        const inp = $('#sq-in').value.trim();
        const loops = $('#sq-loops').value.trim() || '1';
        if (!out || !trans || !inp) { showToast(t('sequenced.err'), 'error'); return; }

        let outStr;
        if (failToggle.checked) {
          const chance = $('#sq-chance').value.trim() || '1.0';
          const junk = $('#sq-junk').value.trim() || trans;
          outStr = `Item.of('${esc(out)}').withChance(${chance}), '${esc(junk)}'`;
        } else {
          outStr = `'${esc(out)}'`;
        }

        const stepCode = [];
        $$('.step-row', stepsList).forEach(row => {
          const type = row.querySelector('.sq-type').value;
          const val = row.querySelector('.sq-val').value.trim();
          const tr = esc(trans);
          if (type === 'Deploying') {
            stepCode.push(`event.recipes.create.deploying('${tr}', ['${tr}', '${esc(val)}'])`);
          } else if (type === 'Pressing') {
            stepCode.push(`event.recipes.create.pressing('${tr}', '${tr}')`);
          } else if (type === 'Filling') {
            const mb = row.querySelector('.sq-mb').value.trim() || '250';
            stepCode.push(`event.recipes.create.filling('${tr}', ['${tr}', Fluid.of('${esc(val)}', ${mb})])`);
          } else if (type === 'Cutting (Saw)') {
            stepCode.push(`event.recipes.create.cutting('${tr}', '${tr}')`);
          } else if (type === 'Energizing') {
            const n = val || '1000';
            stepCode.push(`event.recipes.create_new_age.energizing('${tr}', '${tr}', ${n})`);
          }
        });

        if (!stepCode.length) { showToast(t('sequenced.errStep'), 'error'); return; }
        const stepsBlock = stepCode.map(s => `      ${s}`).join(',\n');
        const code = `  event.recipes.create.sequenced_assembly(\n    [${outStr}],\n    '${esc(inp)}',\n    [\n${stepsBlock}\n    ]\n  )\n    .transitionalItem('${esc(trans)}')\n    .loops(${loops})`;
        generateAndCopy(code);
      });
      bindExample('sq-example', 'sq-generate', () => {
        $('#sq-out').value = 'create:precision_mechanism';
        $('#sq-trans').value = 'create:incomplete_precision_mechanism';
        $('#sq-in').value = 'create:golden_sheet';
        $('#sq-loops').value = '2';
        failToggle.checked = false;
        failPanel.hidden = true;
        stepsList.innerHTML = '';
        addStep('Filling', 'minecraft:water');
        addStep('Energizing', '1000');
        addStep('Deploying', 'minecraft:iron_ingot');
        addStep('Pressing');
      });
    }
  },

  remove: {
    label: 'remove.label',
    title: 'remove.title',
    accentWord: '',
    desc: 'remove.desc',
    badge: 'remove.badge',
    accent: 'red',
    render(root) {
      root.innerHTML = `
        ${recipeFilterFields('rm')}
        <div class="inline-note" style="margin-top:4px;">
          ${t('remove.note')}
        </div>
        <div class="actions">
          <button type="button" class="btn btn-primary btn-red" id="rm-generate">${t('remove.generate')}</button>
          ${exampleButton('rm-example')}
          ${clearButton()}
        </div>
      `;
      $('#rm-generate').addEventListener('click', () => {
        const filter = readRecipeFilter('rm');
        if (!Object.keys(filter).length) { showToast(t('remove.err'), 'error'); $('#rm-id').focus(); return; }
        generateAndCopy(`  event.remove(${jsLiteral(filter, 1)})`);
      });
      bindExample('rm-example', 'rm-generate', () => {
        setRecipeFilter('rm', { id: 'minecraft:iron_ingot_from_blasting' });
      });
    }
  },

  replace: {
    label: 'nav.replace.label',
    title: 'replace.title',
    accentWord: '',
    desc: 'replace.desc',
    badge: 'remove.badge',
    accent: 'blue',
    render(root) {
      root.innerHTML = `
        <div class="field">${field(t('replace.mode'), addonSelect('rp-mode', [
          ['input', 'replace.modeInput'],
          ['output', 'replace.modeOutput']
        ]))}</div>
        ${tagInputField('rp-find-tag', 'rp-find', t('replace.find'), 'minecraft:stick', '<span id="rp-find-hint"></span>')}
        ${tagInputField('rp-with-tag', 'rp-with', t('replace.with'), 'c:rods/wooden', '<span id="rp-with-hint"></span>')}
        <div class="section-divider"></div>
        <div class="subsection-title">${t('replace.filters')}</div>
        <div class="inline-note warning" id="rp-warning" role="status" style="margin-bottom:18px;">${t('replace.warning')}</div>
        ${recipeFilterFields('rp')}
        <div class="inline-note" style="margin-top:4px;">
          ${t('replace.note')}
        </div>
        ${addonActions('rp', 'replace.generate', 'btn-blue')}
      `;
      const mode = $('#rp-mode');
      mode.classList.add('js-sync-visibility');
      function sync() {
        const isOutput = mode.value === 'output';
        $('#rp-with-tag').closest('.check').hidden = isOutput;
        $('#rp-find-hint').innerHTML = t(isOutput ? 'replace.findOutputHint' : 'replace.findInputHint');
        $('#rp-with-hint').innerHTML = t(isOutput ? 'replace.withOutputHint' : 'filter.tagHint');
        $('#rp-warning').hidden = Object.keys(readRecipeFilter('rp')).length > 0;
      }
      mode.addEventListener('change', sync);
      RECIPE_FILTER_FIELDS.forEach(name => {
        ['input', 'change'].forEach(evt => $(`#rp-${name}`).addEventListener(evt, sync));
      });
      sync();
      $('#rp-generate').addEventListener('click', () => {
        sync();
        const isOutput = mode.value === 'output';
        const find = itemOrTag($('#rp-find').value, $('#rp-find-tag').checked);
        const replacement = itemOrTag($('#rp-with').value, !isOutput && $('#rp-with-tag').checked);
        if (!find || !replacement) { showToast(t('replace.err'), 'error'); (!find ? $('#rp-find') : $('#rp-with')).focus(); return; }
        if (isOutput && replacement.startsWith('#')) { showToast(t('replace.errOutputTag'), 'error'); $('#rp-with').focus(); return; }
        generateAndCopy(`  event.${isOutput ? 'replaceOutput' : 'replaceInput'}(${jsLiteral(readRecipeFilter('rp'), 1)}, '${esc(find)}', '${esc(replacement)}')`);
      });
      bindExample('rp-example', 'rp-generate', () => {
        const isOutput = mode.value === 'output';
        $('#rp-find').value = isOutput ? 'minecraft:charcoal' : 'minecraft:stick';
        $('#rp-find-tag').checked = false;
        $('#rp-with').value = isOutput ? 'minecraft:coal' : 'c:rods/wooden';
        $('#rp-with-tag').checked = !isOutput;
        setRecipeFilter('rp', { type: isOutput ? 'minecraft:smelting' : 'minecraft:crafting_shaped' });
      });
    }
  }
};

/* ------------------------------------------------------------------ */
/* Per-screen drafts                                                  */
/* ------------------------------------------------------------------ */
function loadDrafts() { return Projects.load('drafts'); }

function loadDraft(key) { return loadDrafts()[key] || null; }

function saveDrafts(drafts) { return Projects.save('drafts', drafts); }

/* After an edit is cancelled the form still shows the script entry, which is not the user's draft. */
let discardForm = false;

function saveDraft(screen) {
  if (!screen || !SCREENS[screen] || discardForm) return;
  if (!$('#screen-root').children.length) return;
  const drafts = loadDrafts();
  drafts[screen] = captureFormState();
  saveDrafts(drafts);
}

let draftTimer = null;
function scheduleDraftSave() {
  discardForm = false;
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => saveDraft(currentScreen), 300);
}

/* What a project switch needs from the open form; projects.js calls these in order. */
function leaveProject({ discard }) {
  cancelScriptEdit();
  if (discard) discardForm = true;
  saveDraft(currentScreen);
  clearTimeout(draftTimer);
}

function enterProject() {
  renderScreen(currentScreen);
  renderScript();
  ProjectPanel.render();
}

/* ------------------------------------------------------------------ */
/* App shell                                                          */
/* ------------------------------------------------------------------ */
let currentScreen = 'shaped';

function setAccent(accentName) {
  const map = {
    green: 'var(--green)',
    orange: 'var(--orange)',
    blue: 'var(--blue)',
    purple: 'var(--purple)',
    red: 'var(--red)'
  };
  const val = map[accentName] || map.green;
  document.documentElement.style.setProperty('--accent', val);
}

/*
 * Lists the user can grow and shrink. Controls in a row have no id, so snapshots name them
 * "<list>/<row>/<field>", e.g. "#mx-list/0/mx-val".
 * Snapshots written before that used the position in the page instead ("div[2]>div[0]>input[0]"):
 * `old` holds where each list was, and `fields` where each field was inside its row, to keep reading them.
 */
const TAG_FIELD = 'label[0]>input[0]';
const FAN_FIELDS = { 'out-item': 'input[0]', 'out-qty': 'input[1]', 'out-chance': 'input[2]' };
const CRUSHER_FIELDS = { 'cr-item': 'div[1]>label[0]>input[0]', 'cr-qty': 'div[1]>div[0]>label[0]>input[0]', 'cr-chance': 'div[1]>div[1]>label[0]>input[0]' };
const DYNAMIC_LISTS = [
  { list: '#sl-list', item: '.ing-row', add: '#sl-add', old: ['div[4]>div[1]', 'div[3]'], fields: { 'sl-tag': TAG_FIELD, 'sl-val': 'input[0]' } },
  { list: '#mx-list', item: '.ing-row', add: '#mx-add', old: ['div[2]'], fields: { 'mx-tag': TAG_FIELD, 'mx-val': 'input[0]' } },
  { list: '#cp-list', item: '.ing-row', add: '#cp-add', old: ['div[3]'], fields: { 'cp-tag': TAG_FIELD, 'cp-val': 'input[0]' } },
  { list: '#cr-primary-list', item: '.output-card', add: '#cr-add-primary', old: ['div[3]'], fields: CRUSHER_FIELDS },
  { list: '#cr-secondary-list', item: '.output-card', add: '#cr-add-secondary', old: ['div[7]'], fields: CRUSHER_FIELDS, min: 0 },
  { list: '#sp-list', item: '.output-row', add: '#sp-add', old: ['div[3]'], fields: FAN_FIELDS },
  { list: '#ha-list', item: '.output-row', add: '#ha-add', old: ['div[3]'], fields: FAN_FIELDS },
  { list: '#ml-list', item: '.output-row', add: '#ml-add', old: ['div[3]'], fields: FAN_FIELDS },
  { list: '#sq-steps', item: '.step-row', add: '#sq-add-step', old: ['div[6]'], fields: { 'sq-type': 'select[0]', 'sq-val': 'div[0]>input[0]', 'sq-mb': 'div[0]>label[0]>input[0]' } },
  { list: '#ae-transform-list', item: '.ing-row', add: '#ae-transform-add', old: ['div[3]'], fields: { 'ae-tr-tag': TAG_FIELD, 'ae-tr-val': 'input[0]' } },
  { list: '#fwa-inputs', item: '.fw-fluid-row', add: '#fwa-add', old: ['div[2]'], fields: { 'fw-in-fluid': 'input[0]', 'fw-in-amount': 'input[1]' } },
  { list: '#fwmd-reagents', item: '.fw-reagent-row', add: '#fwmd-add', old: ['div[3]'], fields: { 'fw-re-tag': TAG_FIELD, 'fw-re-ing': 'input[0]', 'fw-re-units': 'input[1]' } },
  { list: '#fwem-reagents', item: '.fw-ing-row', add: '#fwem-add', old: ['div[2]'], fields: { 'fw-em-tag': TAG_FIELD, 'fw-em-ing': 'input[0]' } },
  { list: '#fwwt-leftovers', item: '.fw-item-row', add: '#fwwt-add', old: ['div[3]'], fields: { 'fw-lo-item': 'input[0]' } }
];
const MAX_ROWS = 100;

/* Every value of the open form as [key, control, keys older snapshots used for it]. */
function formControls(root) {
  const out = $$('input, select', root).filter(el => el.id).map(el => [`#${el.id}`, el, []]);
  DYNAMIC_LISTS.forEach(({ list, item, old, fields }) => {
    const container = $(list, root);
    if (!container) return;
    $$(item, container).forEach((row, i) => Object.entries(fields).forEach(([name, path]) => {
      out.push([`${list}/${i}/${name}`, $(`.${name}`, row), old.map(at => `${at}>div[${i}]>${path}`)]);
    }));
  });
  return out;
}

function captureFormState() {
  const root = $('#screen-root');
  const fields = Object.fromEntries(formControls(root).map(([key, el]) => [key, el.type === 'checkbox' ? el.checked : el.value]));
  const lists = {};
  DYNAMIC_LISTS.forEach(({ list, item }) => {
    const container = $(list, root);
    if (container) lists[list] = $$(item, container).length;
  });
  return { fields, lists, shaped: currentScreen === 'shaped' ? captureShapedState() : null };
}

/* How many rows a snapshot had, or null when it says nothing about the list. */
function savedRowCount(snapshot, { list, old, min = 1 }) {
  const saved = snapshot.lists?.[list];
  if (Number.isInteger(saved)) return Math.min(Math.max(saved, min), MAX_ROWS);
  // Milling lost its count for a while, but the values were there.
  const rows = Object.keys(snapshot.fields || {}).map((key) => {
    const at = old.find(prefix => key.startsWith(`${prefix}>div[`));
    return at ? parseInt(key.slice(at.length + 5), 10) + 1 : 0;
  }).filter(Boolean);
  return rows.length ? Math.min(Math.max(...rows), MAX_ROWS) : null;
}

function captureShapedState() {
  const keys = $('#sh-more').checked ? ['A','B','C','D','E','F','G','H'] : ['A','B','C','D'];
  const keyValues = {};
  keys.forEach(k => {
    keyValues[k] = {
      value: ($(`#sh-key-${k}`)?.value || '').replace(/^#/, ''),
      tag: Boolean($(`#sh-tag-${k}`)?.checked)
    };
  });
  const grid = [0,1,2].map(r => [0,1,2].map(c => $$('.grid-cell', $('#sh-grid'))[r * 3 + c].textContent.trim() || ' '));
  return { keys, keyValues, grid };
}

function restoreFormState(snapshot) {
  const root = $('#screen-root');
  DYNAMIC_LISTS.forEach((def) => {
    const container = $(def.list, root);
    const wanted = container ? savedRowCount(snapshot, def) : null;
    if (wanted === null) return;
    for (let i = $$(def.item, container).length; i < wanted; i++) $(def.add, root).click();
    $$(def.item, container).slice(wanted).forEach(row => row.remove());
  });
  const fields = snapshot.fields || {};
  formControls(root).forEach(([key, el, oldKeys]) => {
    const found = [key, ...oldKeys].find(k => k in fields);
    if (found === undefined) return;
    if (el.type === 'checkbox') el.checked = Boolean(fields[found]);
    else el.value = fields[found];
  });
  const failToggle = $('#sq-fail-toggle');
  if (failToggle) failToggle.dispatchEvent(new Event('change'));
  $$('.sq-type', root).forEach(sel => sel.dispatchEvent(new Event('change')));
  $$('.js-sync-visibility', root).forEach(el => el.dispatchEvent(new Event('change')));
}

function clearCurrentScreen() {
  cancelScriptEdit();
  const drafts = loadDrafts();
  delete drafts[currentScreen];
  saveDrafts(drafts);
  renderScreen(currentScreen, {});
}

function revealActiveNav(active) {
  const nav = $('#nav');
  if (!nav || !active || nav.scrollWidth <= nav.clientWidth) return;
  if (typeof active.getBoundingClientRect !== 'function' || typeof nav.getBoundingClientRect !== 'function') return;
  const left = active.getBoundingClientRect().left - nav.getBoundingClientRect().left + nav.scrollLeft;
  nav.scrollLeft = Math.max(0, left - (nav.clientWidth - active.offsetWidth) / 2);
}

function renderScreen(key, preserved = null) {
  const def = SCREENS[key];
  if (!def) return;
  if (key !== currentScreen && $('#screen-root').children.length) saveDraft(currentScreen);
  discardForm = false;
  currentScreen = key;

  // Nav active state
  let activeNav = null;
  $$('.nav-item').forEach(btn => {
    const active = btn.dataset.screen === key;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-current', active ? 'page' : 'false');
    if (active) activeNav = btn;
  });
  revealActiveNav(activeNav);

  // Header
  $('#screen-title').innerHTML = `${t(def.title)} ${def.accentWord ? `<span class="title-accent">${t(def.accentWord)}</span>` : ''}`;
  $('#screen-desc').innerHTML = t(def.desc);
  $('#screen-badge-text').textContent = t(def.badge);
  setAccent(def.accent);

  // Content
  const root = $('#screen-root');
  root.innerHTML = '';
  const snapshot = preserved || loadDraft(key);
  def.render(root, snapshot);
  if (snapshot) restoreFormState(snapshot);
  RecipeForm.start(root);

  // Reset output
  setOutput(t('output.placeholder'));
  window.IdSuggest?.close();
  window.IdSuggest?.refresh();
}

/* ------------------------------------------------------------------ */
/* Sidebar search and favorites                                       */
/* ------------------------------------------------------------------ */
const NAV_FAVORITES_KEY = 'kubejs-master-tool-favorites';
const NAV_COLLAPSED_KEY = 'kubejs-master-tool-collapsed';
const NAV_CATEGORIES = new Set($$('.nav-section').map(section => section.dataset.category));
let navFavorites = (() => {
  try {
    const values = JSON.parse(localStorage.getItem(NAV_FAVORITES_KEY) || '[]');
    return new Set(Array.isArray(values) ? values.filter(key => typeof key === 'string' && SCREENS[key]) : []);
  } catch (_) { return new Set(); }
})();
let navCollapsed = (() => {
  try {
    const values = JSON.parse(localStorage.getItem(NAV_COLLAPSED_KEY) || '[]');
    return new Set(Array.isArray(values) ? values.filter(key => NAV_CATEGORIES.has(key)) : []);
  } catch (_) { return new Set(); }
})();
let navFavoritesOnly = false;

function normalizeNavText(value) {
  return String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function saveNavFavorites() {
  storeSet(NAV_FAVORITES_KEY, [...navFavorites]);
}

function saveNavCollapsed() {
  storeSet(NAV_COLLAPSED_KEY, [...navCollapsed]);
}

function syncNavFavoriteButtons() {
  $$('.nav-fav').forEach(btn => {
    const screen = btn.dataset.screen;
    const active = navFavorites.has(screen);
    const def = SCREENS[screen];
    const label = def ? t(def.label) : screen;
    const title = `${t(active ? 'nav.unfavorite' : 'nav.favorite')}: ${label}`;
    btn.textContent = active ? '★' : '☆';
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
    btn.setAttribute('aria-label', title);
    btn.title = title;
  });
  const filter = $('#nav-favorites-filter');
  if (filter) {
    filter.classList.toggle('active', navFavoritesOnly);
    filter.setAttribute('aria-pressed', String(navFavoritesOnly));
  }
  if ($('#nav-favorites-count')) $('#nav-favorites-count').textContent = String(navFavorites.size);
}

function filterNav() {
  const nav = $('#nav');
  if (!nav) return;
  const query = normalizeNavText($('#nav-search-input')?.value);
  const filtering = Boolean(query || navFavoritesOnly);
  let visible = 0;
  $$('.nav-section', nav).forEach(section => {
    const collapsed = !filtering && navCollapsed.has(section.dataset.category);
    section.setAttribute('aria-expanded', String(!collapsed));
    const label = section.querySelector('[data-i18n]')?.textContent || section.textContent.trim();
    const action = t(collapsed ? 'nav.expand' : 'nav.collapse');
    section.title = `${action}: ${label}`;
    section.setAttribute('aria-label', `${action}: ${label}`);
    let hasMatches = false;
    for (let node = section.nextElementSibling; node && !node.classList.contains('nav-section'); node = node.nextElementSibling) {
      if (!node.classList.contains('nav-entry')) continue;
      const btn = node.querySelector('.nav-item');
      const screen = btn.dataset.screen;
      const def = SCREENS[screen];
      const searchText = `${btn.textContent} ${screen} ${def ? `${t(def.title)} ${t(def.badge)}` : ''}`;
      const matches = (!query || normalizeNavText(searchText).includes(query)) && (!navFavoritesOnly || navFavorites.has(screen));
      if (matches) hasMatches = true;
      node.hidden = !(matches && !collapsed);
      if (!node.hidden) visible++;
    }
    section.hidden = !hasMatches;
  });
  const empty = $('#nav-empty');
  if (empty) {
    const hasSections = $$('.nav-section', nav).some(section => !section.hidden);
    empty.hidden = visible > 0 || hasSections;
    empty.textContent = t(navFavoritesOnly && !navFavorites.size ? 'nav.emptyFavorites' : 'nav.emptySearch');
  }
  const clear = $('#nav-search-clear');
  if (clear) clear.hidden = !query;
}

function setNavFavorites(values) {
  navFavorites = new Set((Array.isArray(values) ? values : []).filter(key => typeof key === 'string' && SCREENS[key]));
  saveNavFavorites();
  syncNavFavoriteButtons();
  filterNav();
}

function setNavCollapsed(values) {
  navCollapsed = new Set((Array.isArray(values) ? values : []).filter(key => NAV_CATEGORIES.has(key)));
  saveNavCollapsed();
  filterNav();
}

function initNavTools() {
  const nav = $('#nav');
  $$('.nav-item', nav).forEach(btn => {
    const entry = document.createElement('div');
    entry.className = 'nav-entry';
    entry.setAttribute('data-screen', btn.dataset.screen);
    btn.parentElement.insertBefore(entry, btn);
    entry.appendChild(btn);
    const fav = document.createElement('button');
    fav.type = 'button';
    fav.className = 'nav-fav';
    fav.setAttribute('data-screen', btn.dataset.screen);
    entry.appendChild(fav);
    fav.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      const next = new Set(navFavorites);
      if (next.has(btn.dataset.screen)) next.delete(btn.dataset.screen);
      else next.add(btn.dataset.screen);
      setNavFavorites([...next]);
    });
  });
  $('#nav-search-input').addEventListener('input', filterNav);
  $('#nav-search-clear').addEventListener('click', () => {
    $('#nav-search-input').value = '';
    filterNav();
    $('#nav-search-input').focus();
  });
  $('#nav-favorites-filter').addEventListener('click', () => {
    navFavoritesOnly = !navFavoritesOnly;
    syncNavFavoriteButtons();
    filterNav();
  });
  $$('.nav-section', nav).forEach(section => {
    section.addEventListener('click', () => {
      const input = $('#nav-search-input');
      if (input.value || navFavoritesOnly) {
        input.value = '';
        navFavoritesOnly = false;
        syncNavFavoriteButtons();
      }
      const category = section.dataset.category;
      const next = new Set(navCollapsed);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      setNavCollapsed([...next]);
    });
  });
  syncNavFavoriteButtons();
  filterNav();
}

function applyStaticI18n() {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
  $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  $$('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
  if (!showToast._shown) $('#toast-msg').textContent = t('toast.copied');
  syncScriptEditUI();
  renderHistory();
  renderScript();
  syncNavFavoriteButtons();
  filterNav();
  window.PackPanel?.render();
  ProjectPanel.render();
}

function setLanguage(next) {
  if (next !== 'pt' && next !== 'en') return;
  if (next === lang) return;
  const snapshot = captureFormState();
  const edited = formControls($('#screen-root')).filter(([, el]) => RecipeForm.isEdited(el)).map(([key]) => key);
  lang = next;
  storeSet(LANG_KEY, lang);
  applyStaticI18n();
  renderScreen(currentScreen, snapshot);
  formControls($('#screen-root')).forEach(([key, el]) => { if (edited.includes(key)) RecipeForm.markEdited(el); });
}

function init() {
  Projects.init({ leave: leaveProject, enter: enterProject, refresh: ProjectPanel.refresh });
  initNavTools();
  applyStaticI18n();
  ProjectPanel.init();

  // Nav clicks
  $$('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.screen;
      if (key && key !== currentScreen) {
        cancelScriptEdit();
        renderScreen(key);
      }
    });
  });

  // Language buttons
  $$('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  // History popover
  $('#btn-history').addEventListener('click', () => {
    const popover = $('#history-popover');
    const open = !popover.hidden;
    if (open) closeHistory();
    else {
      renderHistory();
      popover.hidden = false;
      $('#btn-history').setAttribute('aria-expanded', 'true');
    }
  });
  $('#btn-history-clear').addEventListener('click', () => {
    if (!loadHistory().length) { showToast(t('toast.historyEmpty'), 'error'); return; }
    saveHistory([]);
    historyFilter = 'all';
    renderHistory();
    showToast(t('toast.historyCleared'));
  });
  $('#history-filter').addEventListener('change', (e) => {
    historyFilter = e.target.value;
    renderHistory();
  });
  // Script popover
  $('#btn-script').addEventListener('click', () => {
    const popover = $('#script-popover');
    const open = !popover.hidden;
    if (open) closeScript();
    else {
      renderScript();
      popover.hidden = false;
      $('#btn-script').setAttribute('aria-expanded', 'true');
    }
  });
  $('#btn-script-clear').addEventListener('click', clearScript);
  $('#btn-script-copy').addEventListener('click', () => copyText(buildScript()));
  $('#btn-script-download').addEventListener('click', ProjectPanel.saveScriptFile);

  document.addEventListener('click', (e) => {
    if (!$('#history-popover').hidden && !e.target.closest('.history-wrap')) closeHistory();
    if (!$('#script-popover').hidden && !e.target.closest('.script-wrap')) closeScript();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeHistory(); closeScript(); cancelScriptEdit(); }
  });

  // Clear current screen
  $('#screen-root').addEventListener('click', (e) => {
    if (e.target.closest('.js-clear-screen')) clearCurrentScreen();
  });

  // Validate fields before generating (capture phase, before generate handlers)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('#screen-root .btn-primary');
    if (btn && !validateForm()) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
  ['input', 'change'].forEach(evt => document.addEventListener(evt, (e) => {
    if (e.target.closest('#screen-root')) RecipeForm.change(e.target, evt);
  }));
  document.addEventListener('focusout', (e) => RecipeForm.blur(e.target));
  // Runs after the buttons' own handlers, so it sees the rows and slots they changed.
  $('#screen-root').addEventListener('click', RecipeForm.click);

  // Draft autosave (typing, selects, checkboxes, grid clicks, add/remove/reorder, examples)
  ['input', 'change', 'click'].forEach(evt => {
    document.addEventListener(evt, (e) => {
      if (e.target.closest('#screen-root')) scheduleDraftSave();
    });
  });
  window.addEventListener('pagehide', () => saveDraft(currentScreen));
  window.addEventListener('beforeunload', () => saveDraft(currentScreen));

  // Copy / add to script buttons
  $('#btn-copy-output').addEventListener('click', () => {
    const code = window.__lastCode || '';
    if (!code || code.startsWith('//')) {
      showToast(t('toast.generateFirst'), 'error');
      return;
    }
    copyText(code);
  });
  $('#btn-add-script').addEventListener('click', addToScript);
  $('#btn-cancel-edit').addEventListener('click', cancelScriptEdit);

  // Keyboard shortcut: Ctrl/Cmd+Enter to click primary generate button
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      const btn = $('.screen-root .btn-primary');
      if (btn) { e.preventDefault(); btn.click(); }
    }
  });

  renderScreen('shaped');
  window.PackPanel?.init();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
