P = (1080, 1350); S = (1080, 1920)

s1 = page(*P, f'''<div class="mid"><div class="lab">Levantamento patrimonial</div>
<h1>Ganhou a causa, mas o devedor “não tem nada”?</h1>
<div class="sub">Como a investigação patrimonial ajuda a encontrar o que foi escondido para não pagar.</div></div>{FOOT_SWIPE}''', hs=108, pg='1/4')

s2 = page(*P, f'''<div class="mid"><div class="lab">Sinais de ocultação</div>
<h1>Vive bem, mas no papel não tem nada.</h1>
<ul><li>Carro e imóvel em nome de parentes ou “laranjas”</li>
<li>Contratos de gaveta para disfarçar a posse</li>
<li>Empresa passada a terceiros logo antes da cobrança</li>
<li>Padrão de vida que não bate com o que declara</li></ul></div>{FOOT_SWIPE}''', hs=88, pg='2/4')

s3 = page(*P, f'''<div class="mid"><div class="lab">Como a Vértex ajuda</div>
<h1>Investigação séria, com fontes legais.</h1>
<ul><li>Levantamento de bens do devedor e de pessoas ligadas a ele</li>
<li>Identificação de transferências e contratos suspeitos</li>
<li>Apuração de vínculos empresariais e do padrão de vida</li>
<li>Relatório completo para o seu advogado agir na Justiça</li></ul></div>{FOOT_SWIPE}''', hs=88, pg='3/4')

s4 = page(*P, f'''<div class="mid"><div class="lab">Atendimento sigiloso</div>
<h1>Não deixe a dívida ficar só no papel.</h1>
<div class="sub">Para credores, advogados e empresas que precisam localizar bens do devedor.</div>
{contact()}</div>{FOOT_LAW}''', hs=96, pg='4/4')

st1 = page(*S, f'''<div class="mid"><div class="lab">Você sabia?</div>
<h1>Bem escondido em nome de “laranja” deixa rastro.</h1>
<div class="sub">Registros públicos, vínculos e padrão de vida mostram o que o devedor tenta ocultar. A investigação patrimonial reúne isso num relatório para o seu advogado.</div>
<div class="note">Atendimento sigiloso, trabalho sério e relatório completo ao final.</div>
{contact()}</div>{FOOT_LAW}''', hs=100, top=200, bot=230)

st2 = page(*S, f'''<div class="mid"><div class="lab">Isso já aconteceu com você?</div>
<h1>Ameaças ou ofensas vindas de um perfil anônimo?</h1>
<div class="sub">Não apague nada e não responda. Números e perfis usados para ameaçar, difamar ou aplicar golpes podem ser investigados, com métodos legais.</div>
<div class="note">Sigilo total, trabalho sério e relatório completo ao final.</div>
{contact()}</div>{FOOT_LAW}''', hs=100, top=200, bot=230)

ITEMS = [('post-1.jpg', *P, s1), ('post-2.jpg', *P, s2), ('post-3.jpg', *P, s3), ('post-4.jpg', *P, s4),
         ('story-1.jpg', *S, st1), ('story-2.jpg', *S, st2)]
