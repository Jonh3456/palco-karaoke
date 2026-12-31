# Palco • Jogos

## Publicar a atualização

1. Faça um backup das faixas locais no menu Biblioteca.
2. Extraia o ZIP e copie seu conteúdo para a raiz do repositório atual. Preserve o manifest.webmanifest, os ícones 180.png, 192.png, 512.png e maskable.png e os demais arquivos do projeto existente. Mantenha a configuração da produção se ela tiver mudado. O arquivo palco-jogos.mp3 deve ficar ao lado do index.html.
3. Publique na Vercel pelo fluxo habitual. A busca de vídeos mantém a variável YOUTUBE_API_KEY no servidor. Os jogos usam o Supabase já configurado e dispensam alterações de tabelas.
4. Feche as abas antigas no computador e nos celulares e reabra o mesmo domínio HTTPS. Na primeira vez, abra com internet.

## Jogar

**Solo.** Na página inicial, abra Jogos → Quiz do Milhão. Escreva seu nome, selecione o banco e toque em Jogar sozinho. Cada toque em uma opção confirma a resposta. Você pode pular, sortear uma carta ou parar com o valor acumulado.

**Grupo.** No computador, abra Jogos → QR plateia. Cada pessoa lê o QR em seu celular e toca em Entrar no jogo. Use um navegador por participante. Aguarde os nomes aparecerem. Para jogar com vários aparelhos, é necessário que o indicador do PC mostre sala online. O modo de teste local comunica apenas abas do mesmo navegador.

**Quiz.** Selecione Show do Milhão · 106 para jogar com as perguntas adaptadas da TV. Elas já estão incluídas. O banco misto mantém as perguntas do app e as importadas em Meu conteúdo. No grupo, inicie com os celulares. O apresentador pode travar as respostas, revelar o gabarito e avançar. O pulo troca a pergunta para todos. As placas precisam dos votos de pelo menos outros dois jogadores.

**Placar.** Ao concluir a última rodada ou quando ninguém puder continuar, use Resultado final. A ordem considera o prêmio fictício, depois os acertos e, por último, o menor tempo total nas respostas certas. O PC exibe o pódio e a classificação. Cada celular vê a própria colocação e o Top 10 da partida. O histórico local reúne as dez melhores partidas individuais, podendo repetir nomes. Limpar jogadores preserva os recordes. Limpar recordes apaga o histórico no navegador atual.

**Jogo da Velha.** Selecione X e O. Podem jogar dois celulares ou um celular e o PC. Na revanche, a outra pessoa começa.

**Memória.** Escolha de duas a quatro pessoas, com o PC opcional. São oito pares. Acertar mantém a vez. Se alguém se desconectar, o apresentador pode passar a vez. Ao retornar, use o mesmo navegador e link.

**Forca.** O celular da plateia envia letras e palpites. O painel do administrador permite dar dicas.

## Som

A barra ao lado de Som ajusta os jogos independentemente do karaokê. Por padrão, o som sai no aparelho principal. Nos celulares da plateia, ative o áudio se desejar. As vinhetas são originais. Se houver silêncio em uma instalação antiga, confirme que /palco-jogos.mp3 está publicado, feche o aplicativo e abra novamente.

## Limites

As rodadas ficam em memória no aparelho principal. Recarregar a página interrompe a partida. Use a sala entre convidados de confiança. O canal da plateia usa identificadores de navegador, sem autenticação competitiva. Os prêmios são simbólicos.
