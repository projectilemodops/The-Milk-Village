/**
 * The Milk Village: website forms to Google Sheet, with confirmation emails.
 *
 * Each form gets its own tab: meeting, omugwo, market-mums, market-business.
 * If the person gave an email address, they get a thank-you email straight away.
 *
 * Paste this into Extensions > Apps Script in your Google Sheet, then deploy it as a web app.
 * After any change, use Deploy > Manage deployments > Edit > New version so the URL stays the same.
 */

// ---- settings: change these to suit ----
const SITE = 'https://milkvillage.ng';
const WHATSAPP = 'https://chat.whatsapp.com/H68yjnPQzK174qCr5yNC2F';
const INSTAGRAM = 'https://instagram.com/themilkvillage.ng';
const REPLY_TO = 'hello@milkvillage.ng';   // where replies to the emails go
const FROM_NAME = 'The Milk Village';
const MEETING_TITLE = "Your baby's first two weeks: what's normal, what's not, and when to worry";
const MEETING_WHEN = 'Friday, 8pm (Nigeria time). We will send the exact date and the joining link before the day.';
const SEND_EMAILS = true;                  // set to false to stop all emails
// ----------------------------------------

const COLUMNS = {
  'meeting':         ['name','whatsapp','email','stage','want','source','sister','consent'],
  'omugwo':          ['name','whatsapp','email','area','role','svc','duration','consent'],
  'market-mums':     ['name','whatsapp','email','area','need','consent'],
  'market-business': ['business','name','whatsapp','email','category','area','consent']
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  let d, form, sh, rowNum;
  try {
    d = JSON.parse(e.postData.contents);
    if (d.website) return ContentService.createTextOutput('ok'); // spam trap
    form = COLUMNS[d.form] ? d.form : 'other';
    const cols = COLUMNS[form] || Object.keys(d).filter(k => k !== 'form');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    sh = ss.getSheetByName(form);
    if (!sh) {
      sh = ss.insertSheet(form);
      sh.appendRow(['submitted at'].concat(cols, ['email sent']));
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, cols.length + 2).setFontWeight('bold');
    }
    // keep phone numbers as text so the leading 0 stays
    const row = [new Date()].concat(cols.map(c => d[c] ? "'" + String(d[c]).slice(0, 500) : ''), ['']);
    sh.appendRow(row);
    rowNum = sh.getLastRow();
  } finally {
    lock.releaseLock();
  }

  // confirmation email, outside the lock so a slow send doesn't hold up other forms
  let status = 'no email given';
  const to = String(d.email || '').trim();
  if (SEND_EMAILS && to && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to) && form !== 'other') {
    try {
      const m = buildEmail(form, d);
      MailApp.sendEmail({ to: to, subject: m.subject, body: m.text, htmlBody: m.html, name: FROM_NAME, replyTo: REPLY_TO });
      status = 'sent';
    } catch (err) {
      status = 'failed: ' + String(err).slice(0, 120);
    }
  }
  sh.getRange(rowNum, sh.getLastColumn()).setValue(status);
  return ContentService.createTextOutput('ok');
}

function doGet() {
  return ContentService.createTextOutput('The Milk Village form receiver is running.');
}

/* ---------- the emails ---------- */

function firstName(d) {
  const n = String(d.name || '').trim().split(/\s+/)[0];
  return n ? n.charAt(0).toUpperCase() + n.slice(1) : 'there';
}

function slug(v) {
  return String(v || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30);
}

// Each email is a list of blocks: ['p', text], ['list', [items]], ['button', label, url], ['small', text]
function buildEmail(form, d) {
  const name = firstName(d);
  const join = ['button', 'Join the village on WhatsApp', WHATSAPP];
  let subject, blocks;

  if (form === 'meeting') {
    const invite = SITE + '/meeting.html' + (slug(d.name) ? '#from-' + slug(d.name) : '');
    subject = "You're registered for the Milk Village Meeting";
    blocks = [
      ['p', 'Hi ' + name + ','],
      ['p', 'Thank you for registering for the first Milk Village Meeting. We are glad you are coming.'],
      ['p', 'Topic: ' + MEETING_TITLE + '\nWhen: ' + MEETING_WHEN + '\nWhere: online, free. The link is shared in our WhatsApp village.'],
      ['p', 'Three things to do before the meeting:'],
      ['list', [
        'Join the WhatsApp village, so you get the joining link and our daily tips.',
        'Reply to this email with any question you want the doctors to answer on the day.',
        'Bring a sister. Send this link to a friend who is pregnant or has a new baby: ' + invite
      ]],
      join,
      ['p', 'If you are worried about your baby right now, please do not wait for the meeting. Check the danger signs and go to the hospital or clinic today: ' + SITE + '/danger.html'],
      ['p', 'See you there,\nDr Fikayo and the Milk Village team']
    ];
  } else if (form === 'omugwo') {
    const role = String(d.role || '');
    let middle;
    if (/become/i.test(role)) {
      subject = 'Thank you for offering to be a Village Sister';
      middle = [
        ['p', 'Thank you for offering to be a Village Sister. Mums who have been through the early months are exactly who a new mum needs.'],
        ['p', 'Omugwo is still being shaped. When we are ready, we will contact you about the short training with our doctors and how pairing will work.']
      ];
    } else if (/book/i.test(role)) {
      subject = "You're on the Omugwo waitlist";
      const what = (d.svc ? d.svc : 'help at home') + (d.duration ? ', for ' + String(d.duration).toLowerCase() : '');
      middle = [
        ['p', "You're on the Omugwo waitlist to book a Village Sister to help at home."],
        ['p', 'You asked for: ' + what + '. We will use this to set prices, and we will send you yours before Omugwo opens.']
      ];
    } else {
      subject = "You're on the Omugwo waitlist";
      middle = [
        ['p', "You're on the Omugwo waitlist for a free Village Sister pairing: a mum a few months ahead of you who checks in every week for your first three months."],
        ['p', 'We will message you on WhatsApp when pairing opens.']
      ];
    }
    blocks = [['p', 'Hi ' + name + ',']].concat(middle, [
      ['p', 'Omugwo is still a plan, and what you tell us helps shape it. If there is anything else you need in the first months, reply to this email and tell us.'],
      join,
      ['p', 'With love,\nThe Milk Village team']
    ]);
  } else if (form === 'market-mums') {
    subject = "You're on the Village Market waitlist";
    blocks = [
      ['p', 'Hi ' + name + ','],
      ['p', "Thank you for joining the Village Market waitlist." + (d.need ? ' You told us you would look for: ' + d.need + '.' : '')],
      ['p', 'Every business in the Market will be checked by our team before it is listed, and members will get a discount. Your answers help us decide which businesses to bring in first.'],
      ['p', 'Know a good cleaner, cook or nanny you trust? Reply to this email and tell us about them.'],
      join,
      ['p', 'Warmly,\nThe Milk Village team']
    ];
  } else if (form === 'market-business') {
    subject = 'Thank you for your interest in the Village Market';
    blocks = [
      ['p', 'Hi ' + name + ','],
      ['p', 'Thank you for telling us about ' + (d.business || 'your business') + '. You are on the Village Market business waitlist.'],
      ['p', 'What happens next:'],
      ['list', [
        'Before the Market opens, we will contact you to start our checks: registration, address and phone number, two past customers, and a trial of your service.',
        'Businesses that pass get the Village approved badge and a place on the Market page.',
        'Prices for Listing, Featured and Sponsor places will be shared at launch.'
      ]],
      ['p', 'We do not list formula, feeding bottles or teats, herbal mixtures that claim to boost milk, or anything that promises to treat a baby or a mum.'],
      ['p', 'Questions? Reply to this email.'],
      ['p', 'Best wishes,\nThe Milk Village team']
    ];
  }

  blocks.push(['small', "You're getting this email because you filled in a form on milkvillage.ng. The Milk Village shares general health education. It is not a diagnosis and doesn't replace your own doctor, nurse or midwife."]);
  return { subject: subject, text: toText(blocks), html: toHtml(subject, blocks) };
}

function toText(blocks) {
  return blocks.map(b => {
    if (b[0] === 'list') return b[1].map((x, i) => (i + 1) + '. ' + x).join('\n');
    if (b[0] === 'button') return b[1] + ': ' + b[2];
    return b[1];
  }).join('\n\n') + '\n\nInstagram: @themilkvillage.ng';
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function linkify(s) {
  return esc(s).replace(/(https?:\/\/[^\s<]+[^\s<.,)])/g, '<a href="$1" style="color:#C2412A;font-weight:bold">$1</a>').replace(/\n/g, '<br>');
}

function toHtml(subject, blocks) {
  const body = blocks.map(b => {
    if (b[0] === 'p') return '<p style="margin:0 0 16px">' + linkify(b[1]) + '</p>';
    if (b[0] === 'list') return '<ol style="margin:0 0 16px;padding-left:20px">' + b[1].map(x => '<li style="margin-bottom:8px">' + linkify(x) + '</li>').join('') + '</ol>';
    if (b[0] === 'button') return '<p style="margin:8px 0 24px"><a href="' + esc(b[2]) + '" style="display:inline-block;background:#FF6B4A;color:#1F1A17;font-weight:bold;text-decoration:none;padding:14px 26px;border-radius:999px">' + esc(b[1]) + '</a></p>';
    if (b[0] === 'small') return '<p style="margin:24px 0 0;font-size:12px;color:#4A5A59">' + esc(b[1]) + '</p>';
    return '';
  }).join('');
  return '<!DOCTYPE html><html><body style="margin:0;background:#FFF6EA">' +
    '<div style="max-width:560px;margin:0 auto;padding:24px 16px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.55;color:#1F1A17">' +
    '<div style="background:#0F5C5A;color:#FFF6EA;border-radius:16px 16px 0 0;padding:20px 24px;font-family:Georgia,serif;font-size:22px;font-weight:bold">The Milk Village</div>' +
    '<div style="background:#FFFFFF;border:1px solid #EADBC6;border-top:0;border-radius:0 0 16px 16px;padding:24px">' +
    '<h1 style="font-family:Georgia,serif;font-size:24px;line-height:1.2;color:#0F5C5A;margin:0 0 18px">' + esc(subject) + '</h1>' + body +
    '</div><p style="text-align:center;font-size:13px;color:#4A5A59;margin:16px 0 0">' +
    '<a href="' + SITE + '" style="color:#0F5C5A">milkvillage.ng</a> &middot; <a href="' + INSTAGRAM + '" style="color:#0F5C5A">@themilkvillage.ng</a></p>' +
    '</div></body></html>';
}

/* Run this once from the editor (select testEmail, click Run) to see a sample in your own inbox. */
function testEmail() {
  const me = Session.getActiveUser().getEmail();
  const m = buildEmail('meeting', { name: 'Test', email: me });
  MailApp.sendEmail({ to: me, subject: '[TEST] ' + m.subject, body: m.text, htmlBody: m.html, name: FROM_NAME, replyTo: REPLY_TO });
}
