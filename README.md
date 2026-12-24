# Palco 2.3

## Publicar no GitHub e na Vercel

1. Extraia o ZIP. No [GitHub](https://github.com/new), crie um repositório privado, por exemplo palco-karaoke. Use “uploading an existing file” ou “Add file” → “Upload files”.
2. Envie o conteúdo extraído, preservando a pasta api. Na raiz devem aparecer index.html, api/busca.js (dentro de api), palco-config.json e vercel.json. Não envie o arquivo ZIP, seus playbacks, fotos ou backups. Confirme em “Commit changes”.
3. Na [Vercel](https://vercel.com/new), importe o repositório. Selecione Other, diretório raiz ./ e deixe os comandos de build e instalação sem personalização. Clique em Deploy.
4. Abra o endereço HTTPS definitivo no celular ou no PC. Autorize o microfone. Use sempre o mesmo domínio para preservar a biblioteca local. Um repositório privado não torna automaticamente privado o site publicado.
5. Para atualizar, substitua os arquivos no mesmo repositório. Confira o resultado do deploy antes do evento.

A interface não exige pacotes npm. A função api/busca.js consulta metadados do YouTube e textos do LRCLIB. O player usa arquivos locais autorizados. O servidor da rede local fica separado da publicação.

## Biblioteca

As faixas são adicionadas à biblioteca automaticamente. Salve as alterações feitas no editor de letras e aplique os ajustes. As marcações e os botões de tom salvam automaticamente. Aguarde “Salvo neste navegador”. O X da fila não apaga a música da biblioteca. Para removê-la definitivamente, retire da fila e escolha Biblioteca → Excluir.

Áudios, fotos, letras, guias analisadas e ajustes ficam no navegador. Para migrar do PC para o celular ou do HTML para a Vercel, abra Biblioteca → Exportar backup, transfira o arquivo .palco e use Biblioteca → Importar backup no destino. Importe somente backups próprios. Cada importação adiciona cópias. O backup não inclui o ranking. Os arquivos podem ser grandes. A limpeza dos dados do navegador pode apagar a biblioteca. Faça backup antes de mudanças.

Se já usava o servidor anterior, execute a nova versão local com o mesmo endereço e perfil para recuperar a fila antiga e então exportar. Um HTML aberto diretamente pode ter armazenamento isolado por arquivo. Mantenha a versão anterior até conferir a migração.

## QR Code pela internet (opcional)

Preencha url e publicKey no arquivo palco-config.json com a URL do projeto e chave publicável do Supabase. Nunca use chaves secretas. Habilite Realtime com canais públicos para este protótipo. O sistema usa Broadcast para reações, votos e controle, sem sincronizar arquivos. Mantenha o QR de controle em privado. A sala muda ao recarregar a página.

## Microfone e tom

O processamento de afinação tenta usar um Web Worker, com alternativa no próprio navegador. Deixe a aba visível. Se o áudio for suspenso, toque na tela. Para perda física da entrada, reconecte e reative o microfone. O indicador retém a nota por até 140 ms para reduzir oscilações visuais. A avaliação usa a leitura original.

Os botões − e + alteram meio tom por toque em playback local. Toque no valor para retornar ao original. O indicador mostra tons e o controle de Ajustes mostra semitons. Faixa de −3 a +3 tons. O processamento pode produzir artefatos.
