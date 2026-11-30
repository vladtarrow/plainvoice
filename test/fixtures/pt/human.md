# Como faço o backup do servidor de casa

Tenho um servidor pequeno no armário do corredor, um computador velho com dois discos, onde ficam as fotos da família e os documentos do escritório. Durante anos confiei num único disco externo. Funcionou até o dia em que não funcionou.

Hoje o esquema é simples. Toda noite, às duas da manhã, o rsync copia a pasta de documentos para o segundo disco:

```sh
rsync -a --delete /srv/docs/ /mnt/espelho/docs/
```

Uma vez por semana, levo uma cópia para a casa da minha irmã. Parece exagero, mas um incêndio ou um assalto levaria o servidor e o disco de uma vez, e a cópia guardada longe daqui é a única que sobreviveria.

O `--delete` merece cuidado. Ele apaga do espelho o que sumiu da origem, então um arquivo apagado por engano desaparece também da cópia na noite seguinte. Por isso guardo, além do espelho, sete cópias diárias feitas com links fixos, que ocupam pouco espaço porque só os arquivos alterados são gravados de novo.

Testei a restauração duas vezes neste ano. Na primeira descobri que as permissões não voltavam como eu esperava e perdi uma tarde mexendo no script. Na segunda deu tudo certo em vinte minutos.

Não é um sistema sofisticado, e nem precisa ser. O que importa é que ele roda sozinho e que, de tempos em tempos, alguém confere se a cópia abre.
