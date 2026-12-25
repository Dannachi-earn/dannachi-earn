// Dannachi Earn - admin panel logic (loaded by admin.html)
// Security: the real protection is in firestore.rules. This file only draws the screen.
// Every piece of user text is added with textContent, never as HTML, so a customer
// cannot attack the admin with a special name or note.
(function () {
  'use strict';

  // Must match the list in firestore.rules (isAdmin)
  var ADMIN_EMAILS = ['nnamdidanielchidera@gmail.com'];
  var IDLE_MS = 10 * 60 * 1000;      // sign out after 10 minutes of no activity
  var MAX_ROWS = 200;

  var $ = function (id) { return document.getElementById(id); };
  var api = null, me = null;
  var users = [], wds = [], audit = [], polls = [];
  var tab = 'withdrawals', wdFilter = 'pending', wdSearch = '', userSearch = '';
  var idleTimer = null, busy = false;

  // ---------- tiny safe DOM helper ----------
  function h(tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') e.className = attrs[k];
      else if (k === 'text') e.textContent = attrs[k];
      else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null || c === false) continue;
      e.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    }
    return e;
  }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }

  function usd(n) { return '$' + (Number(n) || 0).toLocaleString('en', {minimumFractionDigits: 2, maximumFractionDigits: 2}); }
  function pts(n) { return (Number(n) || 0).toLocaleString('en') + ' pts'; }
  function when(ms) { return ms ? new Date(ms).toLocaleString() : '-'; }

  var toastTimer;
  function toast(text, bad) {
    var t = $('toast');
    t.textContent = text;
    t.className = 'toast show' + (bad ? ' bad' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.className = 'toast'; }, 5000);
  }
  function errText(e) {
    var code = (e && e.code) || '';
    if (code === 'permission-denied') return 'Permission denied. Check that the latest rules are published and that you are signed in as admin.';
    return (e && e.message) || 'Something went wrong.';
  }

  // ---------- access ----------
  function isAdmin(u) {
    return !!u && !!u.email && u.verified === true && u.provider === 'google.com' &&
           ADMIN_EMAILS.indexOf(u.email.toLowerCase()) >= 0;
  }

  function showGate(kind, email) {
    $('app').style.display = 'none';
    $('gate').style.display = '';
    $('gateSignin').style.display = kind === 'signin' ? '' : 'none';
    $('gateDenied').style.display = kind === 'denied' ? '' : 'none';
    $('gateIdle').style.display = kind === 'idle' ? '' : 'none';
    if (email) $('deniedEmail').textContent = email;
    stopIdle();
  }

  function handleAuth(u) {
    me = u;
    if (!u) { showGate('signin'); return; }
    if (!isAdmin(u)) { showGate('denied', u.email); return; }
    $('gate').style.display = 'none';
    $('app').style.display = '';
    $('adminEmail').textContent = u.email;
    startIdle();
    loadAll();
  }

  // ---------- idle sign-out ----------
  function bump() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      api.signOut();
      showGate('idle');
    }, IDLE_MS);
  }
  function startIdle() {
    ['click', 'keydown', 'mousemove', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, bump, {passive: true}); });
    bump();
  }
  function stopIdle() { clearTimeout(idleTimer); }

  // ---------- data ----------
  async function loadAll() {
    $('loadMsg').textContent = 'Loading...';
    try {
      var r = await Promise.all([api.listUsers(), api.listWithdrawals(), api.listAudit(), api.listPolls()]);
      users = r[0]; wds = r[1]; audit = r[2]; polls = r[3];
      $('loadMsg').textContent = 'Updated ' + new Date().toLocaleTimeString();
      renderAll();
    } catch (e) {
      $('loadMsg').textContent = '';
      toast(errText(e), true);
    }
  }

  function renderAll() { renderStats(); renderTabs(); renderTab(); }

  function renderStats() {
    var pend = wds.filter(function (w) { return w.status === 'pending'; });
    var paid = wds.filter(function (w) { return w.status === 'paid'; });
    var held = users.reduce(function (s, u) { return s + (Number(u.points) || 0); }, 0);
    var banned = users.filter(function (u) { return u.banned; }).length;
    var cards = [
      ['Users', users.length, banned ? banned + ' banned' : ''],
      ['Points held', pts(held), usd(held / 7000) + ' value'],
      ['Pending requests', pend.length, ''],
      ['Pending amount', usd(pend.reduce(function (s, w) { return s + (Number(w.amountUsd) || 0); }, 0)), 'to pay'],
      ['Paid out', usd(paid.reduce(function (s, w) { return s + (Number(w.amountUsd) || 0); }, 0)), paid.length + ' payments'],
      ['Rejected', wds.filter(function (w) { return w.status === 'rejected'; }).length, '']
    ];
    var box = $('stats');
    clear(box);
    cards.forEach(function (c) {
      box.appendChild(h('div', {class: 'stat'}, h('div', {class: 'k', text: c[0]}), h('div', {class: 'v', text: c[1]}), h('div', {class: 's', text: c[2]})));
    });
  }

  function renderTabs() {
    var pend = wds.filter(function (w) { return w.status === 'pending'; }).length;
    var defs = [['withdrawals', 'Withdrawals' + (pend ? ' (' + pend + ')' : '')], ['users', 'Users'], ['polls', 'Polls'], ['audit', 'Activity log']];
    var box = $('tabs');
    clear(box);
    defs.forEach(function (d) {
      box.appendChild(h('button', {class: 'tab' + (tab === d[0] ? ' on' : ''), 'data-tab': d[0], onclick: function () { tab = d[0]; renderTabs(); renderTab(); }}, d[1]));
    });
  }

  function renderTab() {
    ['withdrawals', 'users', 'polls', 'audit'].forEach(function (t) { $('pane-' + t).style.display = tab === t ? '' : 'none'; });
    if (tab === 'withdrawals') renderWithdrawals();
    if (tab === 'users') renderUsers();
    if (tab === 'polls') renderPolls();
    if (tab === 'audit') renderAudit();
  }

  // ---------- withdrawals ----------
  function filteredWds() {
    var q = wdSearch.trim().toLowerCase();
    return wds.filter(function (w) {
      if (wdFilter !== 'all' && w.status !== wdFilter) return false;
      if (!q) return true;
      return [w.name, w.email, w.account, w.method, w.country].join(' ').toLowerCase().indexOf(q) >= 0;
    }).sort(function (a, b) { return wdFilter === 'pending' ? a.createdAt - b.createdAt : b.createdAt - a.createdAt; });
  }

  function renderWithdrawals() {
    var f = $('wdFilters');
    clear(f);
    ['pending', 'paid', 'rejected', 'all'].forEach(function (k) {
      var n = k === 'all' ? wds.length : wds.filter(function (w) { return w.status === k; }).length;
      f.appendChild(h('button', {class: 'chip' + (wdFilter === k ? ' on' : ''), 'data-filter': k, onclick: function () { wdFilter = k; renderWithdrawals(); }}, k.charAt(0).toUpperCase() + k.slice(1) + ' (' + n + ')'));
    });
    var list = filteredWds();
    var box = $('wdList');
    clear(box);
    if (!list.length) { box.appendChild(h('div', {class: 'empty', text: 'Nothing here.'})); return; }
    list.slice(0, MAX_ROWS).forEach(function (w) {
      var acct = w.account + (w.bank ? ' / ' + w.bank : '');
      var actions = h('div', {class: 'actions'});
      actions.appendChild(h('button', {class: 'btn ghost', onclick: function () { copy(w.account); }}, 'Copy account'));
      if (w.status === 'pending') {
        actions.appendChild(h('button', {class: 'btn ok', 'data-act': 'paid', onclick: function () { askPaid(w); }}, 'Mark paid'));
        actions.appendChild(h('button', {class: 'btn bad', 'data-act': 'reject', onclick: function () { askReject(w); }}, 'Reject'));
      }
      box.appendChild(h('div', {class: 'row wd'},
        h('div', {class: 'c1'}, h('b', {text: w.name || '(no name)'}), h('div', {class: 'm', text: w.email + ' - ' + (w.country || '')})),
        h('div', {class: 'c2'}, h('b', {text: usd(w.amountUsd)}), h('div', {class: 'm', text: pts(w.amountPts)})),
        h('div', {class: 'c3'}, h('div', {text: w.method}), h('div', {class: 'm acct', text: acct})),
        h('div', {class: 'c4'}, h('span', {class: 'badge ' + w.status, text: w.status}), h('div', {class: 'm', text: when(w.createdAt)}),
          w.status !== 'pending' ? h('div', {class: 'm', text: (w.processedBy || '') + (w.note ? ' - ' + w.note : '')}) : null),
        actions));
    });
    if (list.length > MAX_ROWS) box.appendChild(h('div', {class: 'empty', text: 'Showing the first ' + MAX_ROWS + ' of ' + list.length + '. Use search to narrow down.'}));
  }

  function copy(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { toast('Copied.'); }, function () { toast('Could not copy.', true); });
    else toast('Copy is not available here.', true);
  }

  function askPaid(w) {
    modal({
      title: 'Mark as paid',
      lines: ['Send ' + usd(w.amountUsd) + ' to ' + w.name + ' first:', w.method + ' - ' + w.account + (w.bank ? ' (' + w.bank + ')' : ''), 'Only click Confirm after the money has left your account.'],
      field: {label: 'Payment reference (optional)', required: false},
      confirm: 'Confirm paid', kind: 'ok'
    }).then(function (r) {
      if (r) run(function () { return api.processWithdrawal(w.id, 'paid', r.text, me.email); }, 'Marked as paid.');
    });
  }
  function askReject(w) {
    modal({
      title: 'Reject request',
      lines: ['The ' + pts(w.amountPts) + ' will be given back to ' + w.name + '.'],
      field: {label: 'Reason (the user will see it)', required: true},
      confirm: 'Reject and refund', kind: 'bad'
    }).then(function (r) {
      if (r) run(function () { return api.processWithdrawal(w.id, 'rejected', r.text, me.email); }, 'Rejected and points refunded.');
    });
  }

  function csvCell(v) {
    var s = String(v == null ? '' : v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;          // stops spreadsheet formula tricks
    return '"' + s.replace(/"/g, '""') + '"';
  }
  function exportCsv() {
    var list = filteredWds();
    var rows = [['name', 'email', 'country', 'amount_usd', 'amount_pts', 'method', 'bank', 'account', 'status', 'requested', 'request_id']];
    list.forEach(function (w) { rows.push([w.name, w.email, w.country, w.amountUsd, w.amountPts, w.method, w.bank, w.account, w.status, when(w.createdAt), w.id]); });
    var csv = rows.map(function (r) { return r.map(csvCell).join(','); }).join('\n');
    var a = h('a', {href: URL.createObjectURL(new Blob([csv], {type: 'text/csv'})), download: 'withdrawals-' + wdFilter + '.csv'});
    document.body.appendChild(a); a.click(); a.remove();
  }

  // ---------- users ----------
  function renderUsers() {
    var q = userSearch.trim().toLowerCase();
    var list = users.filter(function (u) {
      return !q || [u.name, u.email, u.country, u.referral].join(' ').toLowerCase().indexOf(q) >= 0;
    }).sort(function (a, b) { return (Number(b.points) || 0) - (Number(a.points) || 0); });
    var box = $('userList');
    clear(box);
    if (!list.length) { box.appendChild(h('div', {class: 'empty', text: 'No users found.'})); return; }
    list.slice(0, MAX_ROWS).forEach(function (u) {
      box.appendChild(h('div', {class: 'row usr'},
        h('div', {class: 'c1'}, h('b', {text: u.name || '(no name)'}), h('div', {class: 'm', text: u.email})),
        h('div', {class: 'c2'}, h('b', {text: pts(u.points)}), h('div', {class: 'm', text: usd((Number(u.points) || 0) / 7000)})),
        h('div', {class: 'c3'}, h('div', {text: u.country || ''}), h('div', {class: 'm', text: 'Age ' + (u.age || '?')})),
        h('div', {class: 'c4'}, u.banned ? h('span', {class: 'badge rejected', text: 'banned'}) : h('span', {class: 'badge paid', text: 'active'})),
        h('div', {class: 'actions'}, h('button', {class: 'btn', 'data-act': 'manage', onclick: function () { manageUser(u); }}, 'Manage'))));
    });
    if (list.length > MAX_ROWS) box.appendChild(h('div', {class: 'empty', text: 'Showing the first ' + MAX_ROWS + ' of ' + list.length + '. Use search to narrow down.'}));
  }

  function manageUser(u) {
    var delta = h('input', {type: 'number', placeholder: 'Points to add (negative to remove)', step: '1'});
    var reason = h('input', {type: 'text', placeholder: 'Reason (required)', maxlength: '200'});
    var note = h('textarea', {rows: '3', maxlength: '500', placeholder: 'Private admin note'});
    note.value = u.adminNote || '';
    var body = h('div', {},
      h('div', {class: 'kv'}, h('span', {text: 'Email'}), h('b', {text: u.email})),
      h('div', {class: 'kv'}, h('span', {text: 'Points'}), h('b', {text: pts(u.points) + ' (' + usd((Number(u.points) || 0) / 7000) + ')'})),
      h('div', {class: 'kv'}, h('span', {text: 'Country / age'}), h('b', {text: (u.country || '') + ' / ' + (u.age || '?')})),
      h('div', {class: 'kv'}, h('span', {text: 'Referral code'}), h('b', {text: u.referral || ''})),
      h('div', {class: 'kv'}, h('span', {text: 'Referred by'}), h('b', {text: u.referredBy || '-'})),
      h('div', {class: 'kv'}, h('span', {text: 'Payout'}), h('b', {text: u.account ? ((u.payout || '') + ' ' + u.account + ' ' + (u.bank && u.bank !== 'Select Your Bank' ? u.bank : '')) : 'Not set yet'})),
      h('div', {class: 'kv'}, h('span', {text: 'User ID'}), h('b', {class: 'mono', text: u.id})),
      h('hr'),
      h('label', {text: 'Adjust points'}), delta, reason,
      h('button', {class: 'btn', 'data-act': 'adjust', onclick: function () {
        var d = Math.trunc(Number(delta.value));
        if (!d) { toast('Enter a number of points.', true); return; }
        if (!reason.value.trim()) { toast('A reason is required.', true); return; }
        if ((Number(u.points) || 0) + d < 0) { toast('That would make the balance negative.', true); return; }
        closeModal();
        run(function () { return api.adjustPoints(u.id, d, reason.value.trim(), me.email); }, 'Points updated.');
      }}, 'Apply adjustment'),
      h('hr'),
      h('label', {text: 'Admin note'}), note,
      h('button', {class: 'btn ghost', 'data-act': 'note', onclick: function () {
        closeModal();
        run(function () { return api.setNote(u.id, note.value.trim(), me.email); }, 'Note saved.');
      }}, 'Save note'),
      h('hr'),
      h('button', {class: 'btn ' + (u.banned ? 'ok' : 'bad'), 'data-act': 'ban', onclick: function () {
        var why = reason.value.trim();
        if (!why) { toast('Type a reason in the reason box first.', true); return; }
        closeModal();
        run(function () { return api.setBan(u.id, !u.banned, why, me.email); }, u.banned ? 'User unbanned.' : 'User banned.');
      }}, u.banned ? 'Unban user' : 'Ban user (uses the reason above)'));
    modal({title: u.name || 'User', body: body, noConfirm: true});
  }

  // ---------- polls ----------
  function renderPolls() {
    var box = $('pollList');
    clear(box);
    if (!polls.length) { box.appendChild(h('div', {class: 'empty', text: 'No polls yet. Publish your first one above.'})); return; }
    polls.forEach(function (p) {
      var res = h('div', {class: 'm', id: 'res-' + p.id});
      var actions = h('div', {class: 'actions'});
      actions.appendChild(h('button', {class: 'btn ghost', onclick: function () { showResults(p, res); }}, 'Results'));
      if (p.active) actions.appendChild(h('button', {class: 'btn bad', onclick: function () { closeOne(p); }}, 'Close poll'));
      box.appendChild(h('div', {class: 'row', style: 'grid-template-columns:1fr'},
        h('div', null, h('b', {text: p.question}), ' ', h('span', {class: 'badge ' + (p.active ? 'paid' : 'rejected'), text: p.active ? 'open' : 'closed'})),
        h('div', {class: 'm', text: p.options.length + ' answers | +' + p.reward + ' pts | ' + when(p.createdAt)}),
        actions, res));
    });
  }
  async function showResults(p, el) {
    el.textContent = 'Loading...';
    try {
      var votes = await api.pollResults(p.id);
      var counts = p.options.map(function () { return 0; });
      votes.forEach(function (c) { if (counts[c] !== undefined) counts[c]++; });
      el.textContent = votes.length + ' answers: ' + p.options.map(function (o, i) { return o + ' = ' + counts[i]; }).join(' | ');
    } catch (e) { el.textContent = ''; toast(errText(e), true); }
  }
  async function closeOne(p) {
    if (busy) return;
    busy = true;
    try { await api.closePoll(p.id, me.email); toast('Poll closed.'); await loadAll(); }
    catch (e) { toast(errText(e), true); }
    busy = false;
  }
  async function publishNew() {
    if (busy) return;
    var q = $('pollQ').value.trim();
    var opts = Array.prototype.map.call(document.querySelectorAll('.pollOpt'), function (i) { return i.value.trim(); }).filter(Boolean);
    var reward = parseInt($('pollReward').value, 10);
    if (q.length < 5) { toast('Write the question (at least 5 characters).', true); return; }
    if (opts.length < 2) { toast('Give at least 2 answers.', true); return; }
    if (!(reward >= 0 && reward <= 50)) { toast('Reward must be between 0 and 50 points.', true); return; }
    busy = true;
    try {
      var open = polls.filter(function (p) { return p.active; }).map(function (p) { return p.id; });
      await api.publishPoll(q, opts, reward, open, me.email);
      $('pollQ').value = '';
      document.querySelectorAll('.pollOpt').forEach(function (i) { i.value = ''; });
      toast('Poll published.');
      await loadAll();
    } catch (e) { toast(errText(e), true); }
    busy = false;
  }

  // ---------- audit ----------
  function renderAudit() {
    var box = $('auditList');
    clear(box);
    if (!audit.length) { box.appendChild(h('div', {class: 'empty', text: 'No admin actions yet.'})); return; }
    audit.forEach(function (a) {
      box.appendChild(h('div', {class: 'row aud'},
        h('div', {class: 'c1'}, h('b', {text: String(a.action).replace(/_/g, ' ')}), h('div', {class: 'm', text: when(a.at)})),
        h('div', {class: 'c2'}, h('div', {text: a.target}), h('div', {class: 'm', text: a.admin})),
        h('div', {class: 'c3 wide', text: a.detail})));
    });
  }

  // ---------- running an action ----------
  async function run(fn, okText) {
    if (busy) return;
    busy = true;
    try { await fn(); toast(okText); await loadAll(); }
    catch (e) { toast(errText(e), true); }
    busy = false;
  }

  // ---------- modal ----------
  var modalResolve = null;
  function closeModal() {
    $('modal').className = 'modal';
    clear($('modalBody'));
    if (modalResolve) { var r = modalResolve; modalResolve = null; r(null); }
  }
  function modal(o) {
    return new Promise(function (resolve) {
      modalResolve = resolve;
      $('modalTitle').textContent = o.title;
      var body = $('modalBody');
      clear(body);
      var input = null;
      if (o.lines) o.lines.forEach(function (l) { body.appendChild(h('p', {text: l})); });
      if (o.body) body.appendChild(o.body);
      if (o.field) {
        body.appendChild(h('label', {text: o.field.label}));
        input = h('input', {type: 'text', maxlength: '200', id: 'modalInput'});
        body.appendChild(input);
      }
      if (!o.noConfirm) {
        var row = h('div', {class: 'actions end'});
        row.appendChild(h('button', {class: 'btn ghost', onclick: closeModal}, 'Cancel'));
        row.appendChild(h('button', {class: 'btn ' + (o.kind || ''), id: 'modalOk', onclick: function () {
          var text = input ? input.value.trim() : '';
          if (o.field && o.field.required && !text) { toast('Please fill in the reason.', true); return; }
          modalResolve = null;
          $('modal').className = 'modal';
          clear(body);
          resolve({text: text});
        }}, o.confirm || 'OK'));
        body.appendChild(row);
      }
      $('modal').className = 'modal show';
    });
  }

  // ---------- start ----------
  function init() {
    api = window.adminApi;
    $('btnSignin').addEventListener('click', function () { api.signIn().catch(function (e) { toast(errText(e), true); }); });
    ['btnSignout', 'btnDeniedOut', 'btnIdleIn'].forEach(function (id) {
      $(id).addEventListener('click', function () { if (id === 'btnIdleIn') { showGate('signin'); return; } api.signOut(); });
    });
    $('btnRefresh').addEventListener('click', loadAll);
    $('btnCsv').addEventListener('click', exportCsv);
    $('btnPublishPoll').addEventListener('click', publishNew);
    $('wdSearch').addEventListener('input', function (e) { wdSearch = e.target.value; renderWithdrawals(); });
    $('userSearch').addEventListener('input', function (e) { userSearch = e.target.value; renderUsers(); });
    $('modalClose').addEventListener('click', closeModal);
    $('modal').addEventListener('click', function (e) { if (e.target === $('modal')) closeModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
    api.onAuth(handleAuth);
  }

  if (window.adminApi) init();
  else window.addEventListener('adminApiReady', init, {once: true});
})();
