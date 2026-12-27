# Pulo Régio: demonstração

Aventura 2D do sapo Régio pelo reino das raízes, para Windows. Por enquanto, só a **demonstração** está disponível. Este repositório guarda o instalador; o código do jogo não fica aqui.

**[Baixar a demonstração](https://github.com/marcelidograu/pulo-regio-releases/releases/latest)**

## O que tem na demonstração
- O treino e as 10 primeiras salas, nas regiões Raiz Velha e Casca Funda e na entrada das Teias
- O primeiro chefe, o Guarda-Casca, e o poder que ele libera
- Um jogador, dois na mesma tela ou com um amigo de longe
- Português, inglês, espanhol, francês e alemão

O jogo completo tem 87 salas e 19 chefes. O progresso da demonstração não passa para ele.

## O que precisa
- Windows 10 ou 11 de 64 bits
- Cerca de 350 MB livres no disco
- Teclado ou controle (PS4, PS5, Xbox ou USB comum)

Não precisa de senha de administrador nem de internet, a não ser para jogar com um amigo de longe.

## Como instalar
1. Na [página da versão mais nova](https://github.com/marcelidograu/pulo-regio-releases/releases/latest), clique no arquivo que termina em `Instalador.exe`.
2. Abra o arquivo baixado e siga as telas.
3. Abra o **Pulo Régio Demo** pelo menu Iniciar.

**O Windows pode mostrar "O Windows protegeu o computador".** Isso acontece porque o instalador ainda não tem assinatura digital. Confira o arquivo como está abaixo e, se estiver certo, clique em **Mais informações** e **Executar assim mesmo**.

## Como conferir o arquivo
Abra o PowerShell na pasta do download e rode:

```powershell
Get-FileHash .\Pulo-Regio-Demo-1.7.2-Windows-x64-Instalador.exe -Algorithm SHA256
```

O código precisa ser igual ao do arquivo [SHA256SUMS.txt](SHA256SUMS.txt). Se for diferente, apague o arquivo e baixe de novo.

## Atualizar
Feche o jogo e abra o instalador novo. O progresso continua guardado. O jogo não se atualiza sozinho.

## Desinstalar
Em **Configurações do Windows > Aplicativos > Pulo Régio Demo > Desinstalar**. Ele pergunta se você quer apagar também o progresso, que fica em `%APPDATA%\Pulo Régio Demo`.

## Jogar com um amigo
Os dois precisam ter a demonstração instalada. No menu, escolha **Jogar com um amigo** e siga os passos na tela.

O convite leva o endereço de internet do seu computador, então mande só para quem você conhece. Os dois computadores se ligam direto, sem servidor do jogo. Algumas redes de empresa, escola ou celular podem impedir a ligação.

## Instalação silenciosa
```
Pulo-Regio-Demo-1.7.2-Windows-x64-Instalador.exe /S
```
`/D=C:\Pasta` escolhe a pasta e precisa ser o último parâmetro, sem aspas.

| Código de saída | Significado |
|---|---|
| 0 | Instalou |
| 1 | A pessoa cancelou |
| 2 | Falha geral |
| 5 | Sem permissão para gravar na pasta |
| 32 | O jogo está aberto |
| 112 | Disco cheio |
| 1618 | Outra instalação do jogo em andamento |
| 1633 | Windows incompatível |

## Teste automático
A cada versão publicada, o [Teste no Windows](https://github.com/marcelidograu/pulo-regio-releases/actions/workflows/teste-windows.yml) baixa o instalador, instala, joga um pouco, liga dois jogos no modo com amigo e desinstala. Ele roda no Windows Server 2022, no Windows Server 2025 e no Windows 11 para ARM.

## Privacidade
O jogo não tem conta, anúncios nem medição de uso. Veja a [política de privacidade](PRIVACIDADE.md).

## Programas de outras pessoas
O jogo usa o [Electron](https://www.electronjs.org/) (licença MIT) e o Chromium. As licenças ficam na pasta do jogo, nos arquivos `LICENSE` e `LICENSES.chromium.html`. As letras Nunito e Titan One usam a SIL Open Font License.
