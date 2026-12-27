# Códigos de retorno do instalador / Installer return codes

**Pulo Régio Demo 1.7.2** (Windows x64)

[Português](#português) | [English](#english)

---

## Português

O instalador devolve um número quando termina. **O código `0` significa sucesso.** Qualquer outro código desta página significa que a instalação não foi concluída.

Arquivo documentado: `Pulo-Regio-Demo-1.7.2-Windows-x64-Instalador.exe`

SHA-256: `b4c9ab167da222a1dbab256eb7fd71d5c474c1746773d1085f836fc0b7637455`

Instalação silenciosa: `/S` (com S maiúsculo).

### Resumo

| Código | Significado | Onde foi confirmado |
|---|---|---|
| 0 | Instalação concluída com sucesso | Windows real e ambiente simulado |
| 1 | Instalação cancelada pelo usuário | Só ambiente simulado |
| 2 | Falha geral ou instalador corrompido | Só ambiente simulado |
| 5 | Sem permissão para gravar na pasta | Só ambiente simulado |
| 32 | O jogo está aberto (arquivo em uso) | Windows real |
| 112 | Espaço em disco insuficiente | Só ambiente simulado |
| 1618 | O instalador do jogo já está aberto | Só ambiente simulado |
| 1633 | Windows incompatível | Só ambiente simulado |

### Código 0

**Instalação concluída com sucesso.** Também é o resultado quando o jogo já estava instalado: o instalador grava de novo por cima e mantém o progresso salvo.

O que fazer: nada. Abra o **Pulo Régio Demo** pelo menu Iniciar.

### Código 1

**Instalação cancelada pelo usuário.** A janela do instalador foi fechada, ou o botão Cancelar foi usado, antes do fim.

O que fazer: abra o instalador de novo e siga até a última tela.

### Código 2

**Falha geral ou instalador corrompido.** O arquivo baixado está incompleto ou danificado, ou um arquivo do jogo não pôde ser gravado.

O que fazer: baixe o instalador de novo e tente outra vez. Se continuar, reinicie o computador e repita.

### Código 5

**Sem permissão para gravar.** O Windows não deixou o instalador gravar na pasta escolhida.

O que fazer: use a pasta que o instalador sugere ou escolha outra pasta sua. A instalação normal não precisa de senha de administrador.

### Código 32

**O jogo está aberto.** O Windows não deixa trocar um arquivo em uso.

O que fazer: feche o jogo, espere alguns segundos e instale de novo.

### Código 112

**Espaço em disco insuficiente.**

O que fazer: deixe pelo menos 350 MB livres no disco e instale de novo.

### Código 1618

**Outra instalação em andamento.** O instalador do Pulo Régio Demo já está aberto. Este código não se refere a instalações de outros programas.

O que fazer: termine ou feche a instalação que já está aberta e tente de novo.

### Código 1633

**Windows incompatível.** O jogo precisa do Windows 10 ou 11 de 64 bits. Em computadores ARM, precisa do Windows 11.

O que fazer: instale em um computador com uma dessas versões do Windows.

### Situações sem código próprio

- **Jogo já instalado:** ele é instalado de novo por cima, com código 0.
- **Reinício necessário:** o instalador não pede para reiniciar o Windows.
- **Falha de rede:** o instalador não usa a internet.
- **Bloqueio por segurança do Windows:** o instalador não tem código para isso.

### Como os códigos foram confirmados

- **Windows real:** teste automático da versão 1.7.1, que usa o mesmo programa de instalação, no Windows Server 2022, no Windows Server 2025 e no Windows 11 para ARM, em 27/12/2026. [Ver o teste](https://github.com/marcelidograu/pulo-regio-releases/actions/runs/52057664119).
- **Ambiente simulado:** o instalador da 1.7.1 rodou no Wine, um programa que imita o Windows no Linux, e cada situação foi provocada de propósito. Esses códigos ainda não foram vistos em um Windows real.
- **Sem registro de teste:** Windows 10 e Windows 11 em computador comum (x64).

---

## English

The installer returns a number when it finishes. **Code `0` means success.** Any other code on this page means the installation was not completed.

Documented file: `Pulo-Regio-Demo-1.7.2-Windows-x64-Instalador.exe`

SHA-256: `b4c9ab167da222a1dbab256eb7fd71d5c474c1746773d1085f836fc0b7637455`

Silent install: `/S` (capital S).

### Summary

| Code | Meaning | Where it was confirmed |
|---|---|---|
| 0 | Installation successful | Real Windows and simulated environment |
| 1 | Installation cancelled by user | Simulated environment only |
| 2 | General failure or corrupted installer | Simulated environment only |
| 5 | No permission to write to the folder | Simulated environment only |
| 32 | The game is open (file in use) | Real Windows |
| 112 | Not enough disk space | Simulated environment only |
| 1618 | The game's installer is already open | Simulated environment only |
| 1633 | Unsupported Windows version | Simulated environment only |

### Code 0

**Installation successful.** This is also the result when the game was already installed: the installer writes over it and keeps the saved progress.

What to do: nothing. Open **Pulo Régio Demo** from the Start menu.

### Code 1

**Installation cancelled by user.** The installer window was closed, or the Cancel button was used, before the end.

What to do: open the installer again and continue to the last screen.

### Code 2

**General failure or corrupted installer.** The downloaded file is incomplete or damaged, or a game file could not be written.

What to do: download the installer again and retry. If it still fails, restart the computer and repeat.

### Code 5

**No permission to write.** Windows did not let the installer write to the chosen folder.

What to do: use the folder suggested by the installer or choose another folder of your own. A normal installation does not need an administrator password.

### Code 32

**The game is open.** Windows does not allow a file in use to be replaced.

What to do: close the game, wait a few seconds and install again.

### Code 112

**Not enough disk space.**

What to do: free at least 350 MB on the disk and install again.

### Code 1618

**Another installation is in progress.** The Pulo Régio Demo installer is already open. This code does not refer to other programs being installed.

What to do: finish or close the installation that is already open and try again.

### Code 1633

**Unsupported Windows version.** The game needs 64-bit Windows 10 or Windows 11. ARM computers need Windows 11.

What to do: install it on a computer with one of these Windows versions.

### Situations with no code of their own

- **Game already installed:** it is installed again over the existing copy, with code 0.
- **Restart required:** the installer does not ask to restart Windows.
- **Network failure:** the installer does not use the internet.
- **Blocked by Windows security:** the installer has no code for this.

### How the codes were confirmed

- **Real Windows:** automated test of version 1.7.1, which uses the same installer program, on Windows Server 2022, Windows Server 2025 and Windows 11 on ARM, on December 27, 2026. [See the test](https://github.com/marcelidograu/pulo-regio-releases/actions/runs/52057664119).
- **Simulated environment:** the 1.7.1 installer ran on Wine, a program that imitates Windows on Linux, and each situation was caused on purpose. These codes have not yet been seen on real Windows.
- **No test on record:** Windows 10, and Windows 11 on a regular (x64) computer.
