/**
 * Os dois e-mails do formulário de contato, desenhados para caixa de entrada.
 *
 * Sem biblioteca: e-mail é HTML de 2003 — tabela, estilo inline, nada de
 * flex/grid, nada de folha de estilo externa (Gmail remove `<style>` em alguns
 * clientes). Os estilos vão em atributos e o `<style>` existe só para quem
 * respeita `prefers-color-scheme`.
 *
 * O mundo é o mesmo do site: papel claro `#faf8f4`, tinta `#191714`, fio
 * `rgba(25,23,20,.13)`, um acento vermelho `#c2351f` (a margem de registro),
 * o monograma AM desenhado em SVG inline e a tipografia de sistema (não dá
 * para garantir webfont em e-mail — `-apple-system`, `Segoe UI`, Helvetica).
 *
 * O cliente não recebe a própria mensagem de volta: a confirmação diz que
 * chegou, cita nome e assunto, e para por aí.
 */

const SITE = "https://abel.dev.br";
const MONO_MARK = `<svg width="32" height="32" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Abel Magnago"><g fill="none" stroke-width="7" stroke-linecap="butt" stroke-linejoin="miter"><path class="mark-stroke" stroke="#191714" d="M10 78 L36 12 L62 78"/><path class="mark-stroke" stroke="#191714" d="M21 56 L51 56" stroke-width="6"/><path class="mark-stroke" stroke="#191714" d="M62 78 L62 30 L71 54 L80 30 L80 78"/></g><path class="mark-rule" stroke="#c2351f" stroke-width="2" d="M8 88 L88 88"/></svg>`;

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function firstWords(name) {
  return String(name).trim().split(/\s+/)[0] || String(name);
}

/** Casca comum: papel, monograma, fio, corpo, rodapé. */
function shell({ lang, preheader, content, footer, role }) {
  return `<!doctype html>
<html lang="${lang}" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<meta name="x-apple-disable-message-reformatting"/>
<meta name="color-scheme" content="light dark"/>
<meta name="supported-color-schemes" content="light dark"/>
<title>Abel Magnago</title>
<style>
  @media (prefers-color-scheme: dark) {
    .bg { background-color: #14120f !important; }
    .card { background-color: #1b1814 !important; border-color: #3a342b !important; }
    .ink { color: #f0ece4 !important; }
    .ink-soft { color: #b5ada0 !important; }
    .ink-faint { color: #a0978a !important; }
    .rule { border-color: #3a342b !important; }
    .accent { color: #ff6b4a !important; }
    .mark-stroke { stroke: #f0ece4 !important; }
    .mark-rule { stroke: #ff6b4a !important; }
    .sig { background-color: #f0ece4 !important; }
    .sig-ink { color: #14120f !important; }
    .sig-faint { color: #4e4a43 !important; }
    .sig-link { color: #b5341f !important; }
  }
  @media (max-width: 520px) {
    .wrap { width: 100% !important; }
    .pad { padding-left: 20px !important; padding-right: 20px !important; }
  }
</style>
</head>
<body class="bg" style="margin:0;padding:0;background-color:#faf8f4;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#faf8f4;font-size:1px;line-height:1px;">${esc(preheader)}</div>
<table role="presentation" class="bg" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#faf8f4;padding:32px 12px;">
  <tr><td align="center">
    <table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;">
      <tr><td class="pad" style="padding:0 28px 16px 28px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td style="vertical-align:middle;padding-right:10px;">${MONO_MARK}</td>
          <td style="vertical-align:middle;">
            <div class="ink" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:13px;font-weight:700;letter-spacing:-0.2px;color:#191714;">Abel Magnago</div>
            <div class="ink-faint" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#716c63;padding-top:2px;">${esc(role)}</div>
          </td>
        </tr></table>
      </td></tr>
      <tr><td class="pad" style="padding:0 28px;"><div class="rule" style="border-top:1px solid #dcd7cb;"></div></td></tr>
      <tr><td class="pad" style="padding:18px 28px 0 28px;">
        <table role="presentation" class="card" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff;border:1px solid #dcd7cb;">
          <tr><td style="padding:32px 30px 30px 30px;">
${content}
          </td></tr>
        </table>
      </td></tr>
      <tr><td class="pad" style="padding:18px 28px 0 28px;">
        <div class="ink-faint" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;line-height:1.7;letter-spacing:.08em;text-transform:uppercase;color:#716c63;">${footer}</div>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

/**
 * Notificação para o dono do site: quem escreveu, para onde responder, o que
 * escreveu. O botão de responder é um `mailto:` com o assunto já montado — a
 * resposta sai daqui sem copiar endereço.
 */
export function ownerEmail(lead, geo) {
  const lang = lead.lang === "en" ? "en" : "pt-BR";
  const en = lang === "en";
  const name = esc(lead.name);
  const subject = esc(lead.subject);
  const place = geo.city ? `${geo.city}, ${geo.countryName}` : geo.countryName || "";
  const replyHref =
    "mailto:" +
    encodeURIComponent(lead.email) +
    "?subject=" +
    encodeURIComponent((en ? "Re: " : "Re: ") + lead.subject);
  const langLabel = en ? "English" : "Português (BR)";
  const row = (label, value) =>
    `<tr><td style="padding:10px 0;border-bottom:1px solid #ece8dd;vertical-align:top;width:120px;"><span class="ink-faint" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#716c63;">${esc(label)}</span></td><td style="padding:10px 0;border-bottom:1px solid #ece8dd;vertical-align:top;" class="ink"><span style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5;color:#191714;">${value}</span></td></tr>`;

  const content = `            <div class="accent" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#c2351f;padding-bottom:10px;">${en ? "New message" : "Novo contato"}</div>
            <div class="ink" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:26px;line-height:1.15;font-weight:700;letter-spacing:-0.7px;color:#191714;padding-bottom:22px;">${subject}</div>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${row(en ? "From" : "De", name)}
${row(en ? "Email" : "E-mail", `<a href="mailto:${esc(lead.email)}" class="accent" style="color:#c2351f;text-decoration:underline;">${esc(lead.email)}</a>`)}
${place ? row(en ? "Where" : "Origem", esc(place)) : ""}
${row(en ? "Language" : "Idioma", esc(langLabel))}
            </table>
            <div style="padding-top:26px;">
              <div class="accent" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#c2351f;padding-bottom:10px;">${en ? "Message" : "Mensagem"}</div>
              <div class="ink-soft" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:16px;line-height:1.6;color:#4e4a43;white-space:pre-wrap;">${esc(lead.message)}</div>
            </div>
            <div style="padding-top:28px;">
              <a href="${replyHref}" style="display:inline-block;background-color:#c2351f;color:#ffffff;text-decoration:none;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:14px;font-weight:600;padding:13px 22px;">${en ? "Reply to" : "Responder para"} ${name}</a>
            </div>`;

  return {
    subject: `${en ? "[Portfolio]" : "[Portfólio]"} ${lead.subject} — ${lead.name}`,
    text: [
      en ? "New message from the portfolio form" : "Novo contato pelo formulário do portfólio",
      "",
      `${en ? "Name" : "Nome"}: ${lead.name}`,
      `${en ? "Email" : "E-mail"}: ${lead.email}`,
      `${en ? "Subject" : "Assunto"}: ${lead.subject}`,
      `${en ? "Language" : "Idioma"}: ${lead.lang}`,
      place ? `${en ? "Where" : "Origem"}: ${place}` : null,
      "",
      en ? "Message:" : "Mensagem:",
      lead.message,
    ]
      .filter((line) => line !== null)
      .join("\n"),
    html: shell({
      lang,
      preheader: `${lead.name} — ${lead.subject}`,
      content,
      role: en ? "Full Stack Engineer · Rio de Janeiro" : "Engenheiro de Software · Rio de Janeiro",
      footer: en
        ? `Sent from the portfolio contact form · ${SITE}`
        : `Enviada pelo formulário de contato do portfólio · ${SITE}`,
    }),
  };
}

/**
 * Confirmação para quem escreveu: recibo. Cita o primeiro nome e o assunto,
 * promete a resposta em até um dia útil, e não repete a mensagem.
 */
export function confirmationEmail(lead) {
  const lang = lead.lang === "en" ? "en" : "pt-BR";
  const en = lang === "en";
  const first = esc(firstWords(lead.name));
  const subject = esc(lead.subject);
  const hello = en ? `Hi, ${first}` : `Olá, ${first}`;
  const body = en
    ? `Thank you for getting in touch about <strong style="color:#191714;font-weight:600;">${subject}</strong>. Your message arrived and I will reply to this address within one business day.`
    : `Obrigado pelo contato sobre <strong style="color:#191714;font-weight:600;">${subject}</strong>. Sua mensagem chegou e eu vou responder neste endereço em até um dia útil.`;
  const content = `            <div class="accent" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#c2351f;padding-bottom:14px;">${en ? "Message received" : "Mensagem recebida"}</div>
            <div class="ink" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:26px;line-height:1.15;font-weight:700;letter-spacing:-0.7px;color:#191714;padding-bottom:16px;">${hello}</div>
            <div class="ink-soft" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:16px;line-height:1.65;color:#4e4a43;">${body}</div>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:26px;"><tr>
              <td class="sig" style="background-color:#191714;padding:18px 20px;">
                <div class="sig-ink" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:15px;font-weight:600;color:#faf8f4;">Abel Magnago</div>
                <div class="sig-faint" style="font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#b5ada0;padding-top:4px;">${en ? "Full Stack Engineer · Rio de Janeiro" : "Engenheiro de Software · Rio de Janeiro"}</div>
                <div style="padding-top:8px;"><a href="${SITE}" class="sig-link" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:13px;color:#ff9b83;text-decoration:underline;">abel.dev.br</a></div>
              </td>
            </tr></table>
            <div class="ink-faint" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:12px;line-height:1.6;color:#716c63;padding-top:16px;">${en ? "No need to resend it — this is just a receipt that your message went through." : "Não precisa reenviar — este é só o recibo de que sua mensagem chegou."}</div>`;

  return {
    subject: en ? "Message received — Abel Magnago" : "Mensagem recebida — Abel Magnago",
    text: [
      en ? `Hi ${firstWords(lead.name)},` : `Olá, ${firstWords(lead.name)}.`,
      "",
      en
        ? `Thank you for getting in touch about "${lead.subject}". Your message arrived and I will reply to this address within one business day.`
        : `Obrigado pelo contato sobre "${lead.subject}". Sua mensagem chegou e eu vou responder neste endereço em até um dia útil.`,
      "",
      en ? "No need to resend it." : "Não precisa reenviar.",
      "",
      "— Abel Magnago",
      SITE,
    ].join("\n"),
    html: shell({
      lang,
      preheader: en
        ? `Your message to Abel Magnago arrived — reply within one business day.`
        : `Sua mensagem para Abel Magnago chegou — resposta em até um dia útil.`,
      content,
      role: en ? "Full Stack Engineer · Rio de Janeiro" : "Engenheiro de Software · Rio de Janeiro",
      footer: en
        ? `You received this because you used the contact form on ${SITE}`
        : `Você recebeu este e-mail porque usou o formulário de contato em ${SITE}`,
    }),
  };
}
