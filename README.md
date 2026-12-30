# Palco 3.1 • Instalação e áudio

## Atualizar a publicação

1. No Palco atual, use Biblioteca → Exportar backup para guardar uma cópia das faixas locais.
2. Extraia o ZIP. Envie o conteúdo da pasta ao mesmo repositório GitHub, na raiz do projeto da Vercel. Mantenha api/busca.js dentro de api. Substitua as versões antigas. O palco-config.json já contém a configuração pública enviada. Se a configuração da produção mudou, mantenha a de produção.
3. Confirme a alteração e aguarde a publicação da Vercel. Não é necessário alterar o SQL nem instalar dependências. Use o mesmo domínio HTTPS. Abra a página inicial do palco, sem o link de convidado ou do controle.
4. Procure a versão 3.1 e toque em Instalar. O botão também mostra instruções quando o navegador não oferece a janela de instalação.
   - Android • Chrome → menu → Adicionar à tela inicial ou Instalar aplicativo.
   - iPhone ou iPad • Safari → Compartilhar → Adicionar à Tela de Início. Ative Abrir como App se disponível.
   - PC • Chrome ou Edge → ícone de instalação na barra de endereço ou opção de instalação no menu.

Para validar, abra pelo ícone, confira a biblioteca e teste um playback. Se necessário, entre na nuvem ou importe o backup uma única vez. O armazenamento pode ser separado entre navegadores e entre o site e o aplicativo instalado. Após o primeiro acesso online e o carregamento do cache, a interface e os arquivos disponíveis no armazenamento local podem funcionar offline. Busca, nuvem e sala online precisam de conexão. Em uma atualização, feche as janelas antigas e abra novamente com internet.

## Testar o som

- Escolha uma música com áudio no aparelho. O visor entre − e + mostra o tom estimado e o deslocamento. C significa Dó maior e Am significa Lá menor. Se aparecer D♭ após subir meio tom de C, o ajuste está funcionando. Toque no centro para voltar ao original.
- O analisador usa amostras do arquivo decodificado, até 80 MB, e estima uma tonalidade predominante. Não lê o som de links externos. Modulações, percussão, afinações alternativas e tons relativos podem confundir a estimativa. Um ponto de interrogação indica incerteza ou falta de informação. Para corrigir, use Ajustes → Tom original do arquivo. O ajuste manual é salvo com a faixa. A detecção não altera a reprodução.
- Playback permite arrastar de 0 a 100% ou tocar em − e + para mudar 5 pontos percentuais. O nível é salvo neste navegador. O volume das reações continua sendo uma porcentagem do nível do playback. O botão de som silencia o conjunto.
- A abertura pelo arquivo index.html no gerenciador de arquivos não instala o app. Abra pela URL HTTPS da Vercel.
