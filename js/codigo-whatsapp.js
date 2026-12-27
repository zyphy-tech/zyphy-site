// Código na mensagem do WhatsApp: "(ref. #K7Q2MZ)". Arquivo padrão da Zyphy, igual em todo site.
// Não tem nada de uma empresa dentro. O original fica no repositório do painel; mudou lá, copia aqui.
//
// Para que serve: o WhatsApp não conta ao site se a pessoa apertou enviar. Com o código no fim da
// mensagem, quando ela chega no WhatsApp da empresa o código é reconhecido e casa com o clique: é a
// prova de que a conversa começou, e de onde a pessoa veio.
//
// O que faz sozinho: todo link de conversa (wa.me/<número> ou api.whatsapp.com/send?phone=<número>)
// ganha o código no fim da mensagem na hora do clique. Link de compartilhar, sem número, não muda.
// O link volta ao que era logo depois de o WhatsApp abrir, para o Tag Manager e o Google Analytics
// continuarem vendo o endereço de sempre, sem um código diferente por visita.
//
// O que oferece para os outros scripts do site (window.codigoWhatsapp):
//   codigo            -> "K7Q2MZ", para mandar junto do clique (campo "codigo" da função contato-site)
//   naMensagem(texto) -> o texto com o código no fim, para formulário que monta a própria mensagem
//   noLink(endereço)  -> o mesmo para um endereço pronto
//
// Um código por visita: sorteado, guardado só nesta aba (sessionStorage) e apagado ao fechar. Sem
// cookie. O formato (6 letras e números, sem 0, 1, I, L e O) é o que o leitor das mensagens procura.
(function(){
  var CHAVE = 'codigo_whatsapp', LETRAS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ', FORMATO = /^[2-9A-HJKMNP-Z]{6}$/;
  if (window.codigoWhatsapp) return;

  function sorteio(){
    var n = [], t = '', i;
    try { n = crypto.getRandomValues(new Uint8Array(6)); } catch (e) { for (i = 0; i < 6; i++) n[i] = Math.floor(Math.random() * 256); }
    for (i = 0; i < 6; i++) t += LETRAS.charAt(n[i] % LETRAS.length);
    return t;
  }
  var codigo = null;
  try { codigo = sessionStorage.getItem(CHAVE); } catch (e) {}
  if (!codigo || !FORMATO.test(codigo)) {
    codigo = sorteio();
    try { sessionStorage.setItem(CHAVE, codigo); } catch (e) {}
  }

  function naMensagem(texto){
    var t = String(texto || '').replace(/\s+$/, ''), ref = '(ref. #' + codigo + ')';
    if (!t) return ref;
    // mensagem de várias linhas (formulário): o código vai numa linha só dele
    return t + (t.indexOf('\n') >= 0 ? '\n\n' : ' ') + ref;
  }
  function noLink(endereco){
    var u;
    try { u = new URL(endereco); } catch (e) { return endereco; }
    var conversa = (u.hostname === 'wa.me' && /^\/\d+\/?$/.test(u.pathname)) ||
      (u.hostname === 'api.whatsapp.com' && /^\/send\/?$/.test(u.pathname) && /\d/.test(u.searchParams.get('phone') || ''));
    if (!conversa) return endereco;
    var partes = [], texto = naMensagem(u.searchParams.get('text'));
    u.searchParams.forEach(function(valor, nome){ if (nome !== 'text') partes.push(encodeURIComponent(nome) + '=' + encodeURIComponent(valor)); });
    partes.push('text=' + encodeURIComponent(texto));
    return u.origin + u.pathname + '?' + partes.join('&');
  }

  // último a ouvir o clique (janela, depois do documento): o Tag Manager já leu o endereço
  window.addEventListener('click', function(ev){
    if (ev.defaultPrevented || !ev.target || !ev.target.closest) return;
    var link = ev.target.closest('a[href]');
    if (!link) return;
    var original = link.getAttribute('href'), novo = noLink(original);
    if (novo === original) return;
    link.setAttribute('href', novo);
    setTimeout(function(){ link.setAttribute('href', original); }, 0);
  });

  window.codigoWhatsapp = { codigo: codigo, naMensagem: naMensagem, noLink: noLink };
})();
