// Testa os arquivos de uma release em um Windows de verdade. Uso: node testes/windows.mjs <pasta dos arquivos> <pasta das fotos>
// Fora do Windows, "node testes/windows.mjs --pasta <programa> <fotos>" roda só a parte de jogar.
import fs from 'fs'; import os from 'os'; import path from 'path'; import { spawn, spawnSync } from 'child_process'; import { createHash } from 'crypto'; import { _electron } from 'playwright-core';

const WIN = process.platform === 'win32', args = process.argv.slice(2), solta = args[0] === '--pasta', [pasta, FOTOS] = solta ? args.slice(1) : args, linhas = [];
let mal = 0, grupo = '';
const ok = (nome, v, x = '') => { if (!v) mal++; console.log(`${v ? 'ok    ' : 'FALHOU'} ${grupo}: ${nome}${x === '' ? '' : ' [' + x + ']'}`); linhas.push(`| ${v ? '✅' : '❌'} | ${grupo} | ${nome} | ${String(x).replace(/[|\r\n]+/g, ' ').slice(0, 200)} |`); return v; };
const dorme = ms => new Promise(r => setTimeout(r, ms)), espera = async (f, ms = 30000) => { for (const fim = Date.now() + ms; Date.now() < fim; await dorme(300)) if (await f()) return true; return false; };
const ps = c => spawnSync('powershell', ['-NoProfile', '-Command', '[Console]::OutputEncoding=[Text.Encoding]::UTF8; ' + c], { encoding: 'utf8', timeout: 120000 }).stdout?.trim() ?? '';
const roda = (exe, ...a) => spawnSync(exe, a, { timeout: 300000 }).status, conta = d => fs.existsSync(d) ? fs.readdirSync(d, { recursive: true }).length : 0;
const sha = f => new Promise((s, n) => { const h = createHash('sha256'); fs.createReadStream(f).on('data', d => h.update(d)).on('end', () => s(h.digest('hex'))).on('error', n); });
fs.mkdirSync(FOTOS, { recursive: true });

// abre o programa pelo Playwright. dados: pasta separada de progresso; vazio usa a pasta normal da pessoa
async function abre(exe, erros, dados) {
  const a = await _electron.launch({ executablePath: exe, args: [...(WIN ? [] : ['--no-sandbox']), '--teste', '--lang=pt-BR', ...(dados ? ['--user-data-dir=' + dados] : [])], timeout: 90000 }); let j;
  await espera(() => (j = a.windows().find(w => w.url().includes('jogo/index.html'))), 60000); if (!j) throw new Error('a janela do jogo não apareceu');
  j.setDefaultTimeout(60000); j.on('pageerror', e => erros.push(e.message)); await j.waitForSelector('[data-a=vagas]'); await espera(() => a.evaluate(({ BrowserWindow: B }) => B.getAllWindows().length === 1 && B.getAllWindows()[0].isVisible())); return [a, j];
}
const clica = (j, s) => j.evaluate(s => document.querySelector(s).click(), s), foto = (j, n) => j.screenshot({ path: path.join(FOTOS, n + '.png') }).catch(() => {}), lume = j => j.evaluate(() => av().reino.G.vagas[0]?.lume);

async function joga(exe, nome, completo, dados) {
  const erros = []; let [a, j] = await abre(exe, erros, dados); ok('abre e mostra o menu', true); await foto(j, nome + '-1-menu');
  await clica(j, '[data-a=vagas]'); await clica(j, '[data-vaga="0"]'); await j.waitForSelector('[data-novo="0:1"]', { state: 'attached' }); await clica(j, '[data-novo="0:1"]');
  ok('começa um jogo novo', await espera(() => j.evaluate(() => { const d = av().reino; if (d.modo === 'cena') { document.getElementById('r-cena').hidden = true; d.aoJogo(); } return d.modo === 'jogo'; }))); await dorme(1500);
  const x = () => j.evaluate(() => av().reino.s.sapos[0].x), x0 = await x(); await j.keyboard.down('KeyD'); await dorme(900); await j.keyboard.up('KeyD'); const x1 = await x(); ok('o sapo anda', x1 > x0 + 20, `${Math.round(x0)} → ${Math.round(x1)}`); await foto(j, nome + '-2-jogo');
  await j.evaluate(() => { av().reino.R.lume = 321; });
  if (completo) {
    await j.keyboard.press('Escape'); await clica(j, '#r-pan [data-a=configurar]'); await clica(j, '#r-pan [data-a=linguas]'); await clica(j, '#r-pan [data-lingua="es"]');
    ok('troca de língua na hora', await espera(() => j.evaluate(() => Lingua.atual === 'es' && !!document.querySelector('[data-a=vagas]')).catch(() => false))); ok('trocar de língua não perde progresso', await lume(j) === 321, await lume(j)); await foto(j, nome + '-3-espanhol');
  }
  await dorme(1000); await a.close(); [a, j] = await abre(exe, erros, dados); ok('progresso continua depois de fechar e abrir', await lume(j) === 321, await lume(j)); await a.close(); ok('sem erros de código', !erros.length, erros.slice(0, 2).join(' ; '));
}

// dois programas no mesmo computador: prova que o modo funciona, não que duas casas se alcançam
async function amigos(exe, nome) {
  const erros = [], d = () => fs.mkdtempSync(path.join(os.tmpdir(), 'pr-')), [A, a] = await abre(exe, erros, d()), [B, b] = await abre(exe, erros, d()), vem = (p, f) => p.waitForFunction(f, null, { timeout: 60000 }).then(() => true, () => false);
  await a.click('[data-a=amigo]'); await a.click('[data-a=amigovagas]'); await a.click('[data-amigo="0"]'); await a.waitForSelector('#r-meucod'); await a.click('[data-a=copia]'); const c = await a.inputValue('#r-meucod');
  await b.click('[data-a=amigo]'); await b.click('[data-a=amigoentra]'); ok('o convite copiado aparece sozinho', await vem(b, () => /^REGIO-/.test(document.querySelector('#r-cod')?.value || '')) && await b.inputValue('#r-cod') === c);
  await b.click('[data-a=responde]'); await b.waitForSelector('#r-meucod'); await b.click('[data-a=copia]'); const junto = ok('os dois programas se ligam', await vem(a, () => !!av().reino.linha) && await vem(b, () => av().reino.modo === 'jogo' && av().reino.s.sapos.length === 2));
  if (junto) { await dorme(2000); const x = () => a.evaluate(() => av().reino.s.sapos.map(s => s.x)), x0 = await x(); await b.keyboard.down('KeyD'); await dorme(900); await b.keyboard.up('KeyD'); await dorme(500); const x1 = await x(); ok('o amigo anda na tela de quem convidou', x1[1] > x0[1] + 20, `${Math.round(x0[1])} → ${Math.round(x1[1])}`); await foto(a, nome + '-4-amigo'); }
  await B.close(); ok('o amigo sai e o outro continua', await vem(a, () => !av().reino.linha && av().reino.s.sapos.length === 1)); await A.close(); ok('sem erros de código com amigo', !erros.length, erros.slice(0, 2).join(' ; '));
}

async function instalador(arq) {
  const demo = /Demo/.test(arq), N = demo ? 'Pulo Regio Demo' : 'Pulo Regio', T = demo ? 'Pulo Régio Demo' : 'Pulo Régio', id = demo ? 'demo' : 'jogo', inst = path.resolve(pasta, arq), P = path.join(process.env.LOCALAPPDATA, 'Programs', N), exe = path.join(P, N + '.exe'), dados = path.join(process.env.APPDATA, T), menu = path.join(process.env.APPDATA, 'Microsoft/Windows/Start Menu/Programs', T + '.lnk');
  const reg = () => ps(`(Get-ItemProperty 'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\PuloRegio${demo ? 'Demo' : ''}' -ErrorAction SilentlyContinue).DisplayVersion`); grupo = demo ? 'Demo' : 'Jogo completo';
  const somas = path.join(pasta, 'SHA256SUMS.txt'), certo = fs.existsSync(somas) && fs.readFileSync(somas, 'utf8').split(/\r?\n/).find(l => l.endsWith(arq))?.split(/\s+/)[0], h = await sha(inst); ok('arquivo igual ao SHA256SUMS.txt', h === certo, h);
  console.log('assinatura:', ps(`(Get-AuthenticodeSignature '${inst}').Status`));
  const r = roda(inst, '/S'); if (!ok('instala em modo silencioso (código 0)', r === 0 && fs.existsSync(exe), r)) return;
  const n = conta(P), v = reg(); ok('versão no Windows igual à do arquivo', !!v && arq.includes(v), v); ok('atalho no menu Iniciar', fs.existsSync(menu));
  // abre como a pessoa abriria, sem o Playwright
  const p = spawn(exe, [], { stdio: 'ignore' }), janela = () => ps(`Get-Process -Name '${N}' -ErrorAction SilentlyContinue | Where-Object MainWindowTitle | ForEach-Object MainWindowTitle`); await espera(() => janela().includes(T), 60000); await dorme(6000); ok('abre com dois cliques e a janela aparece', p.exitCode === null && janela().includes(T), janela());
  const c32 = roda(inst, '/S'); ok('com o jogo aberto, recusa instalar (código 32)', c32 === 32, c32); spawnSync('taskkill', ['/IM', N + '.exe', '/T', '/F']); await dorme(3000);
  await joga(exe, id, true); await amigos(exe, id);
  const r2 = roda(inst, '/S'); ok('instala de novo por cima', r2 === 0 && conta(P) === n, r2); const e = [], [a, j] = await abre(exe, e); ok('progresso continua depois de reinstalar', await lume(j) === 321, await lume(j)); await a.close(); await dorme(2000);
  roda(path.join(P, 'Desinstalar.exe'), '/S'); ok('desinstala tudo', await espera(() => !fs.existsSync(P) && !fs.existsSync(menu), 60000) && !reg(), conta(P)); ok('desinstalar em silêncio guarda o progresso', conta(dados) > 0);
}

try {
  if (solta) { grupo = 'Pasta'; const f = fs.readdirSync(pasta).find(x => /^Pulo Regio( Demo)?(\.exe)?$/.test(x)), exe = path.resolve(pasta, f); await joga(exe, 'pasta', true, fs.mkdtempSync(path.join(os.tmpdir(), 'pr-'))); await amigos(exe, 'pasta'); }
  else {
    const arqs = fs.readdirSync(pasta), inst = arqs.filter(f => /Instalador\.exe$/.test(f)).sort(), zip = arqs.find(f => f.endsWith('.zip'));
    for (const f of inst) try { await instalador(f); } catch (e) { ok('terminou o teste', false, e.message); }
    if (!inst.length && zip) { grupo = 'Programa em zip'; ps(`Expand-Archive -LiteralPath '${path.resolve(pasta, zip)}' -DestinationPath solto -Force`); const f = fs.readdirSync('solto', { recursive: true }).find(x => /Pulo Regio\.exe$/.test(x)); await joga(path.resolve('solto', f), 'zip', false, fs.mkdtempSync(path.join(os.tmpdir(), 'pr-'))); }
    if (!inst.length) { grupo = 'Release'; const m = 'esta release não tem nenhum arquivo terminado em Instalador.exe'; if (process.env.GITHUB_EVENT_NAME === 'push') console.log('::notice::' + m + ', então a instalação não foi testada'); else ok('tem instalador', false, m); }
  }
} catch (e) { ok('terminou o teste', false, e.message); }
const so = WIN ? ps('$o = Get-CimInstance Win32_OperatingSystem; "$($o.Caption) $($o.Version) $($o.OSArchitecture)"') : os.release(), txt = `## ${process.env.VERSAO_TESTADA || 'teste'} em ${so}\n\n${linhas.length - mal} de ${linhas.length} conferências passaram.\n\n| | Parte | Conferência | Detalhe |\n|---|---|---|---|\n${linhas.join('\n')}\n`;
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, txt); console.log(`${so}: ${linhas.length - mal} de ${linhas.length}`); process.exit(mal ? 1 : 0);
