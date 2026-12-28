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
    'nav.shaped.label': 'Shaped', 'nav.shaped.hint': 'Bancada',
    'nav.furnace.label': 'Fornalha', 'nav.furnace.hint': 'Smelting',
    'nav.mixer.label': 'Mixer', 'nav.mixer.hint': 'Create',
    'nav.crusher.label': 'Crusher', 'nav.crusher.hint': 'Create',
    'nav.deployer.label': 'Deployer', 'nav.deployer.hint': 'Create',
    'nav.pressing.label': 'Pressing', 'nav.pressing.hint': 'Create',
    'nav.sequenced.label': 'Sequenced', 'nav.sequenced.hint': 'Assembly',
    'nav.remove.label': 'Remover', 'nav.remove.hint': 'Receita',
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
    'script.export': 'Exportar backup',
    'script.import': 'Importar backup',
    'script.exported': 'Backup exportado.',
    'script.imported': 'Backup importado.',
    'script.importError': 'Não foi possível importar o backup.',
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
    'nav.blasting.label': 'Blasting/Smoking/Campfire', 'nav.blasting.hint': 'Vanilla',
    'nav.smithing.label': 'Smithing', 'nav.smithing.hint': 'Vanilla',
    'nav.milling.label': 'Milling', 'nav.milling.hint': 'Create',
    'nav.cutting.label': 'Cutting', 'nav.cutting.hint': 'Create',
    'nav.filling.label': 'Filling', 'nav.filling.hint': 'Create',
    'nav.sandpaper.label': 'Sandpaper', 'nav.sandpaper.hint': 'Create',
    'common.qty': 'Qtd',
    'common.input': 'Input',
    'common.output': 'Output',
    'common.remove': 'Remover',
    'common.chance': 'Chance',
    'common.item': 'Item',
    'common.vanilla': 'Vanilla',
    'common.create': 'Create',
    'common.inout': 'Preencha input e output.',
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
    'shaped.title': 'Receita Shaped',
    'shaped.accent': '(Bancada)',
    'shaped.desc': 'Monte a grade 3x3 e gere o código <code>event.shaped</code>.',
    'shaped.out': 'Output (item)',
    'shaped.grid': 'Grade de crafting',
    'shaped.keys': 'Chaves (itens)',
    'shaped.moreTitle': 'Expandir para A-H',
    'shaped.more': 'Mais opções (A-H)',
    'shaped.generate': 'Gerar Shaped',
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
    'remove.desc': 'Gera o código para remover uma receita pelo ID.',
    'remove.badge': 'Utilitário',
    'remove.id': 'ID da receita',
    'remove.example': 'Exemplo: <code style="font-family:var(--mono);font-size:11px;">minecraft:iron_ingot_from_blasting</code>',
    'remove.note': 'Isso gera <code>event.remove({ id: \'...\' })</code>. Você pode colar dentro do bloco <code>ServerEvents.recipes</code>.',
    'remove.generate': 'Gerar Remoção',
    'remove.err': 'Informe o ID da receita.'
  },
  en: {
    'brand.sub': 'Recipe generator',
    'nav.aria': 'Recipe types',
    'nav.shaped.label': 'Shaped', 'nav.shaped.hint': 'Crafting',
    'nav.furnace.label': 'Furnace', 'nav.furnace.hint': 'Smelting',
    'nav.mixer.label': 'Mixer', 'nav.mixer.hint': 'Create',
    'nav.crusher.label': 'Crusher', 'nav.crusher.hint': 'Create',
    'nav.deployer.label': 'Deployer', 'nav.deployer.hint': 'Create',
    'nav.pressing.label': 'Pressing', 'nav.pressing.hint': 'Create',
    'nav.sequenced.label': 'Sequenced', 'nav.sequenced.hint': 'Assembly',
    'nav.remove.label': 'Remove', 'nav.remove.hint': 'Recipe',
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
    'script.export': 'Export backup',
    'script.import': 'Import backup',
    'script.exported': 'Backup exported.',
    'script.imported': 'Backup imported.',
    'script.importError': 'Could not import backup.',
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
    'nav.blasting.label': 'Blasting/Smoking/Campfire', 'nav.blasting.hint': 'Vanilla',
    'nav.smithing.label': 'Smithing', 'nav.smithing.hint': 'Vanilla',
    'nav.milling.label': 'Milling', 'nav.milling.hint': 'Create',
    'nav.cutting.label': 'Cutting', 'nav.cutting.hint': 'Create',
    'nav.filling.label': 'Filling', 'nav.filling.hint': 'Create',
    'nav.sandpaper.label': 'Sandpaper', 'nav.sandpaper.hint': 'Create',
    'common.qty': 'Qty',
    'common.input': 'Input',
    'common.output': 'Output',
    'common.remove': 'Remove',
    'common.chance': 'Chance',
    'common.item': 'Item',
    'common.vanilla': 'Vanilla',
    'common.create': 'Create',
    'common.inout': 'Fill in input and output.',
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
    'shaped.title': 'Shaped Recipe',
    'shaped.accent': '(Crafting)',
    'shaped.desc': 'Fill the 3x3 grid and generate <code>event.shaped</code> code.',
    'shaped.out': 'Output (item)',
    'shaped.grid': 'Crafting grid',
    'shaped.keys': 'Keys (items)',
    'shaped.moreTitle': 'Expand to A-H',
    'shaped.more': 'More options (A-H)',
    'shaped.generate': 'Generate Shaped',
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
    'remove.desc': 'Generates code to remove a recipe by ID.',
    'remove.badge': 'Utility',
    'remove.id': 'Recipe ID',
    'remove.example': 'Example: <code style="font-family:var(--mono);font-size:11px;">minecraft:iron_ingot_from_blasting</code>',
    'remove.note': 'This generates <code>event.remove({ id: \'...\' })</code>. You can paste it inside the <code>ServerEvents.recipes</code> block.',
    'remove.generate': 'Generate Removal',
    'remove.err': 'Enter the recipe ID.'
  }
};

let lang = (() => {
  try {
    const saved = localStorage.getItem('kubejs-master-tool-lang');
    if (saved === 'pt' || saved === 'en') return saved;
  } catch (_) {}
  return 'pt';
})();

function t(key, vars) {
  let s = I18N[lang]?.[key] ?? I18N.pt[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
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

function saveHistory(list) {
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list)); } catch (_) {}
}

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
const SCRIPT_KEY = 'kubejs-master-tool-script';

function loadScript() {
  try {
    const raw = localStorage.getItem(SCRIPT_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (_) { return []; }
}

function saveScript(list) {
  try { localStorage.setItem(SCRIPT_KEY, JSON.stringify(list)); } catch (_) {}
}

function buildScript() {
  const items = loadScript();
  if (!items.length) return '';
  const body = items.map(entry => entry.code.trimEnd()).join('\n\n');
  return `ServerEvents.recipes(event => {\n${body}\n})\n`;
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
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(drafts)); } catch (_) {}
  }
  editingScriptId = null;
  editPrevDraft = null;
  syncScriptEditUI();
}

function addToScript() {
  const code = window.__lastCode || '';
  if (!code || code.startsWith('//')) { showToast(t('toast.generateFirst'), 'error'); return; }
  const snapshot = captureFormState();
  if (editingScriptId) {
    const list = loadScript();
    const entry = list.find(item => item.id === editingScriptId);
    if (!entry) { cancelScriptEdit(); showToast(t('script.editUnavailable'), 'error'); return; }
    if (list.some(item => item.id !== editingScriptId && item.code === code)) {
      showToast(t('script.duplicate'), 'error');
      return;
    }
    entry.code = code;
    entry.snapshot = snapshot;
    saveScript(list);
    editingScriptId = null;
    editPrevDraft = null;
    syncScriptEditUI();
    renderScript();
    showToast(t('script.updated'));
    return;
  }
  const list = loadScript();
  if (list.some(entry => entry.code === code)) { showToast(t('script.duplicate'), 'error'); return; }
  list.push({ id: uid(), screen: currentScreen, code, snapshot });
  saveScript(list);
  renderScript();
  showToast(t('script.added'));
}

function startEditScriptItem(id) {
  const entry = loadScript().find(item => item.id === id);
  if (!entry) return;
  const snapshot = entry.snapshot || loadHistory().find(item => item.code === entry.code)?.snapshot;
  if (!snapshot || !SCREENS[entry.screen]) {
    showToast(t('script.editUnavailable'), 'error');
    return;
  }
  if (!$('#script-popover').hidden) closeScript();
  editPrevDraft = {
    current: { screen: currentScreen, snapshot: loadDraft(currentScreen) },
    target: { screen: entry.screen, snapshot: loadDraft(entry.screen) }
  };
  editingScriptId = id;
  renderScreen(entry.screen, snapshot);
  setOutput(entry.code);
  saveDraft(entry.screen);
  syncScriptEditUI();
}

function removeScriptItem(id) {
  if (editingScriptId === id) cancelScriptEdit();
  saveScript(loadScript().filter(entry => entry.id !== id));
  renderScript();
}

function moveScriptItem(id, dir) {
  const list = loadScript();
  const idx = list.findIndex(entry => entry.id === id);
  const j = idx + dir;
  if (idx < 0 || j < 0 || j >= list.length) return;
  const [item] = list.splice(idx, 1);
  list.splice(j, 0, item);
  saveScript(list);
  renderScript();
}

function clearScript() {
  if (!loadScript().length) { showToast(t('script.empty'), 'error'); return; }
  cancelScriptEdit();
  saveScript([]);
  renderScript();
  showToast(t('script.cleared'));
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
    const preview = escAttr(entry.code.replace(/\s+/g, ' ').trim().slice(0, 140));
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

function downloadScript() {
  const content = buildScript();
  if (!content) { showToast(t('script.empty'), 'error'); return; }
  const blob = new Blob([content], { type: 'text/javascript;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'recipes.js';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportBackup() {
  const data = {
    version: 1,
    exportedAt: new Date().toISOString(),
    lang,
    drafts: loadDrafts(),
    history: loadHistory(),
    script: loadScript()
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'kubejs-master-tool-backup.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(t('script.exported'));
}

function importBackupFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result || ''));
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('bad');
      if (Array.isArray(data.script)) saveScript(data.script.filter(e => e && typeof e.code === 'string' && typeof e.id === 'string'));
      if (Array.isArray(data.history)) { try { localStorage.setItem(HISTORY_KEY, JSON.stringify(data.history)); } catch (_) {} }
      if (data.drafts && typeof data.drafts === 'object' && !Array.isArray(data.drafts)) { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(data.drafts)); } catch (_) {} }
      if (data.lang === 'pt' || data.lang === 'en') { lang = data.lang; try { localStorage.setItem(LANG_KEY, lang); } catch (_) {} }
      cancelScriptEdit();
      applyStaticI18n();
      renderScript();
      renderHistory();
      renderScreen(currentScreen, loadDraft(currentScreen));
      showToast(t('script.imported'));
    } catch (_) {
      showToast(t('script.importError'), 'error');
    }
  };
  reader.readAsText(file);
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
  qty: el => /^\d+$/.test(el.value.trim()) && Number(el.value.trim()) >= 1,
  chance: el => {
    const n = Number(el.value.trim());
    return Number.isFinite(n) && n >= 0 && n <= 1;
  },
  amount: el => {
    const n = Number(el.value.trim());
    return Number.isFinite(n) && n > 0;
  }
};

const VALIDATION_MSG = {
  id: 'validation.id',
  qty: 'validation.qty',
  chance: 'validation.chance',
  amount: 'validation.amount'
};

function validateForm(root) {
  let first = null;
  let msgKey = null;
  $$('[data-v]', root).forEach(el => {
    el.classList.remove('input-error');
    if (!el.value.trim() || first) return;
    const kind = el.dataset.v;
    if (VALIDATORS[kind] && !VALIDATORS[kind](el)) {
      first = el;
      msgKey = VALIDATION_MSG[kind];
    }
  });
  if (first) {
    showToast(t(msgKey), 'error');
    first.classList.add('input-error');
    first.focus();
    return false;
  }
  return true;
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

function textInput(id, placeholder = '', { mono = true, value = '', small = false, v = 'id' } = {}) {
  const cls = ['input', mono ? 'mono' : '', small ? 'input-sm' : ''].filter(Boolean).join(' ');
  return `<input type="text" id="${id}" class="${cls}" placeholder="${escAttr(placeholder)}" value="${escAttr(value)}" ${v ? `data-v="${v}"` : ''} spellcheck="false" autocomplete="off">`;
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
            <input type="text" id="${id}-in" class="input mono" placeholder="mod:item_id" data-v="id" spellcheck="false" autocomplete="off" style="flex:1;">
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
          <input type="text" class="input mono out-item" placeholder="mod:item_id" data-v="id" spellcheck="false" autocomplete="off" value="${escAttr(defaults.item || '')}" aria-label="${escAttr(t('common.item'))}">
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
const SCREENS = {
  shaped: {
    label: 'shaped.label',
    title: 'shaped.title',
    accentWord: 'shaped.accent',
    desc: 'shaped.desc',
    badge: 'common.vanilla',
    accent: 'green',
    render(root, preserved) {
      root.innerHTML = `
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
            <input type="text" id="sh-key-${k}" class="input mono" placeholder="mod:item_id" data-v="id" spellcheck="false" autocomplete="off" value="${escAttr(entry.value)}">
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

      $('#sh-generate').addEventListener('click', () => {
        const out = $('#sh-out').value.trim();
        const qtyRaw = $('#sh-qty').value.trim();
        const qty = qtyRaw === '' ? '1' : qtyRaw;
        if (!out) { showToast(t('shaped.errOut'), 'error'); $('#sh-out').focus(); return; }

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
          <input type="text" class="input mono sl-val" placeholder="${escAttr(t('common.itemOrTag'))}" data-v="id" value="${escAttr(value)}" spellcheck="false" autocomplete="off">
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
        ${field(t('furnace.in'), textInput('fu-in', 'minecraft:raw_iron'))}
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
            <input type="text" id="bl-in" class="input mono" placeholder="minecraft:raw_iron" data-v="id" spellcheck="false" autocomplete="off" style="flex:1;">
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
            <input type="text" id="st-in" class="input mono" placeholder="minecraft:stone_bricks" data-v="id" spellcheck="false" autocomplete="off" style="flex:1;">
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
        ${field(t('smithing.template'), textInput('sm-template', 'minecraft:netherite_upgrade_smithing_template'))}
        ${field(t('smithing.base'), textInput('sm-base', 'minecraft:diamond_pickaxe'))}
        ${field(t('smithing.addition'), textInput('sm-addition', 'minecraft:netherite_ingot'))}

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
          <input type="text" class="input mono mx-val" placeholder="${escAttr(t('mixer.placeholder'))}" data-v="id" value="${escAttr(value)}" spellcheck="false" autocomplete="off">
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
          <input type="text" class="input mono cp-val" placeholder="${escAttr(t('common.itemOrTag'))}" data-v="id" value="${escAttr(value)}" spellcheck="false" autocomplete="off">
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
            <input type="text" id="cr-in" class="input mono" placeholder="minecraft:raw_iron" data-v="id" spellcheck="false" autocomplete="off" style="flex:1;">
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
              <input type="text" class="input mono cr-item" placeholder="${isPrimary ? 'create:crushed_raw_iron' : 'minecraft:cobblestone'}" data-v="id" spellcheck="false" autocomplete="off" value="${escAttr(defaults.item || '')}">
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
            <input type="text" id="ct-in" class="input mono" placeholder="minecraft:iron_block" data-v="id" spellcheck="false" autocomplete="off" style="flex:1;">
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
        ${field(t('common.input'), textInput('fl-in', 'minecraft:bucket'))}
        <div class="field-row">
          ${field(t('filling.fluid'), textInput('fl-fluid', 'minecraft:water'))}
          <div class="field narrow">
            <label class="field">
              <span class="field-label">${t('filling.mb')}</span>
              <input type="number" id="fl-mb" class="input mono" min="1" data-v="amount" value="1000">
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
  sandpaper: {
    label: 'sandpaper.label',
    title: 'sandpaper.title',
    accentWord: 'sandpaper.accent',
    desc: 'sandpaper.desc',
    badge: 'common.create',
    accent: 'purple',
    render(root) {
      root.innerHTML = `
        ${field(t('common.input'), textInput('sd-in', 'create:rose_quartz'))}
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
        ${field(t('itemApplication.base'), textInput('ia-in', 'minecraft:stripped_oak_log'))}
        ${field(t('itemApplication.tool'), textInput('ia-tool', 'create:andesite_alloy'))}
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
        ${field(t('deployer.in'), textInput('dp-in', 'minecraft:iron_ingot'))}
        ${field(t('deployer.tool'), textInput('dp-tool', 'create:sand_paper'))}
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
            <input type="text" id="pr-in" class="input mono" placeholder="minecraft:iron_ingot" data-v="id" spellcheck="false" autocomplete="off" style="flex:1;">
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
          ${field(t('sequenced.in'), textInput('sq-in', 'create:golden_sheet'))}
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
            <input type="text" class="input mono sq-val" placeholder="${escAttr(t('sequenced.stepPlaceholder'))}" data-v="id" value="${escAttr(value)}" spellcheck="false" autocomplete="off">
            <label class="sq-amount"${type === 'Filling' ? '' : ' hidden'}>
              <input type="number" class="input mono sq-mb" min="1" data-v="amount" value="250" aria-label="mB">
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
          valInput.classList.remove('input-error');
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
        ${field(t('remove.id'), textInput('rm-id', 'mod:recipe_id', { mono: true }), t('remove.example'))}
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
        const id = $('#rm-id').value.trim();
        if (!id) { showToast(t('remove.err'), 'error'); $('#rm-id').focus(); return; }
        generateAndCopy(`  event.remove({ id: '${esc(id)}' })`);
      });
      bindExample('rm-example', 'rm-generate', () => {
        $('#rm-id').value = 'minecraft:iron_ingot_from_blasting';
      });
    }
  }
};

/* ------------------------------------------------------------------ */
/* Per-screen drafts                                                  */
/* ------------------------------------------------------------------ */
const DRAFT_KEY = 'kubejs-master-tool-drafts';

function loadDrafts() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    const obj = raw ? JSON.parse(raw) : {};
    return obj && typeof obj === 'object' ? obj : {};
  } catch (_) { return {}; }
}

function loadDraft(key) { return loadDrafts()[key] || null; }

function saveDraft(screen) {
  if (!screen || !SCREENS[screen]) return;
  if (!$('#screen-root').children.length) return;
  const drafts = loadDrafts();
  drafts[screen] = captureFormState();
  try { localStorage.setItem(DRAFT_KEY, JSON.stringify(drafts)); } catch (_) {}
}

let draftTimer = null;
function scheduleDraftSave() {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => saveDraft(currentScreen), 300);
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

function fieldPath(el, root) {
  const parts = [];
  let node = el;
  while (node && node !== root) {
    const parent = node.parentElement;
    if (!parent) break;
    const siblings = Array.from(parent.children).filter(c => c.tagName === node.tagName);
    const idx = siblings.indexOf(node);
    parts.unshift(`${node.tagName.toLowerCase()}[${idx}]`);
    node = parent;
  }
  return parts.join('>');
}

const DYNAMIC_LISTS = [
  { list: '#mx-list', item: '.ing-row', add: '#mx-add' },
  { list: '#cp-list', item: '.ing-row', add: '#cp-add' },
  { list: '#cr-primary-list', item: '.output-card', add: '#cr-add-primary' },
  { list: '#cr-secondary-list', item: '.output-card', add: '#cr-add-secondary' },
  { list: '#sp-list', item: '.output-row', add: '#sp-add' },
  { list: '#ha-list', item: '.output-row', add: '#ha-add' },
  { list: '#sq-steps', item: '.step-row', add: '#sq-add-step' }
];

function captureFormState() {
  const root = $('#screen-root');
  const fields = {};
  $$('input, select', root).forEach(el => {
    const key = el.id ? `#${el.id}` : fieldPath(el, root);
    fields[key] = el.type === 'checkbox' ? el.checked : el.value;
  });
  const lists = {};
  const order = {};
  DYNAMIC_LISTS.forEach(({ list, item }) => {
    const container = $(list, root);
    if (!container) return;
    const rows = $$(item, container);
    if (rows.length) {
      lists[list] = rows.length;
      order[list] = rows.map(row => row.dataset.rowId);
    }
  });
  return { fields, lists, order, shaped: currentScreen === 'shaped' ? captureShapedState() : null };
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
  DYNAMIC_LISTS.forEach(({ list, item, add }) => {
    const container = $(list, root);
    const btn = $(add);
    if (!container || !btn) return;
    const wanted = snapshot.lists?.[list] || 0;
    for (let i = $$(item, container).length; i < wanted; i++) btn.click();
    const wantedOrder = snapshot.order?.[list];
    if (wantedOrder?.length) {
      const byId = new Map($$(item, container).map(row => [row.dataset.rowId, row]));
      const sorted = wantedOrder.map(id => byId.get(id)).filter(Boolean);
      $$(item, container).forEach(row => { if (!sorted.includes(row)) sorted.push(row); });
      sorted.forEach(row => container.appendChild(row));
    }
  });
  $$('.step-row', $('#sq-steps') || document.createElement('div')).forEach((row, i) => {
    row.querySelector('.step-num').textContent = String(i + 1);
  });
  const fields = snapshot.fields || {};
  $$('input, select', root).forEach(el => {
    const key = el.id ? `#${el.id}` : fieldPath(el, root);
    if (!(key in fields)) return;
    const val = fields[key];
    if (el.type === 'checkbox') el.checked = Boolean(val);
    else el.value = val;
  });
  const failToggle = $('#sq-fail-toggle');
  if (failToggle) failToggle.dispatchEvent(new Event('change'));
  $$('.sq-type', root).forEach(sel => sel.dispatchEvent(new Event('change')));
}

function clearCurrentScreen() {
  cancelScriptEdit();
  const drafts = loadDrafts();
  delete drafts[currentScreen];
  try { localStorage.setItem(DRAFT_KEY, JSON.stringify(drafts)); } catch (_) {}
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

  // Reset output
  setOutput(t('output.placeholder'));
}

function applyStaticI18n() {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
  $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  $$('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
  if (!showToast._shown) $('#toast-msg').textContent = t('toast.copied');
  syncScriptEditUI();
  renderHistory();
  renderScript();
}

function setLanguage(next) {
  if (next !== 'pt' && next !== 'en') return;
  if (next === lang) return;
  const snapshot = captureFormState();
  lang = next;
  try { localStorage.setItem('kubejs-master-tool-lang', lang); } catch (_) {}
  applyStaticI18n();
  renderScreen(currentScreen, snapshot);
}

function init() {
  applyStaticI18n();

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
  $('#btn-script-download').addEventListener('click', downloadScript);
  $('#btn-script-export').addEventListener('click', exportBackup);
  $('#btn-script-import').addEventListener('click', () => $('#script-import-file').click());
  $('#script-import-file').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (file) importBackupFile(file);
  });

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
    if (btn && !validateForm($('#screen-root'))) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
  document.addEventListener('input', (e) => {
    if (e.target.dataset?.v) e.target.classList.remove('input-error');
  });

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
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
