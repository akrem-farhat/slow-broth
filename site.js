{
  const C = window.CONTENT;
  const $ = (id) => document.getElementById(id);
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const TAGS = { v: 'Vegetarian', s: 'Spicy', g: 'Gluten free' };
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const mins = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  const clock = (t) => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''} ${h < 12 ? 'am' : 'pm'}`; };

  // The restaurant's own local time, wherever the visitor is.
  const localNow = (when = new Date()) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: C.timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(when).map((x) => [x.type, x.value]));
    const date = `${p.year}-${p.month}-${p.day}`;
    return { date, day: weekday(date), minute: Number(p.hour) * 60 + Number(p.minute) };
  };
  function weekday(date) { return new Date(`${date}T12:00:00Z`).getUTCDay(); }

  const status = ({ day, minute }, hours = C.hours) => {
    const today = hours[day];
    if (today && minute >= mins(today[0]) && minute < mins(today[1])) return { open: true, text: `Open now, until ${clock(today[1])}` };
    if (today && minute < mins(today[0])) return { open: false, text: `Opens today at ${clock(today[0])}` };
    for (let i = 1; i < 8; i++) { const d = (day + i) % 7; if (hours[d]) return { open: false, text: `Closed now, opens ${i === 1 ? 'tomorrow' : DAYS[d]} at ${clock(hours[d][0])}` }; }
    return { open: false, text: 'Closed for now' };
  };

  // Tables every half hour, the last one an hour before closing.
  const slots = (date, now = localNow(), hours = C.hours) => {
    const h = date && hours[weekday(date)];
    if (!h || date < now.date) return [];
    const list = [];
    for (let m = mins(h[0]); m <= mins(h[1]) - 60; m += 30) if (date > now.date || m > now.minute + 30) list.push(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`);
    return list;
  };
  window.SITE = { status, slots, localNow, weekday };

  const bowl = (c) => `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="#1E2A78"/><circle cx="24" cy="24" r="19.5" fill="#fff"/><circle cx="24" cy="24" r="17" fill="${esc(c)}"/><path d="M11 27c5-7 9 5 14-1s8 2 12-2M13 32c5-5 8 4 13-1s6 1 9-1" fill="none" stroke="#FFE7A8" stroke-width="2.6" stroke-linecap="round"/><circle cx="30" cy="16" r="5" fill="#fff"/><circle cx="30" cy="16" r="2.7" fill="#FFB21E"/></svg>`;
  const draw = (tag) => {
    $('dishes').innerHTML = C.menu.map((g) => {
      const list = g.dishes.filter((d) => !tag || (d.tags || '').includes(tag));
      return list.length ? `<section><h3>${esc(g.title)}</h3><ul>${list.map((d) => `<li class="${d.broth ? 'with' : ''}">${d.broth ? bowl(d.broth) : ''}<div><h4>${esc(d.name)}</h4><p>${esc(d.text)}</p>${d.tags ? `<p class="tags">${[...d.tags].map((t) => TAGS[t]).join(', ')}</p>` : ''}</div><b>${esc(C.currency)}${d.price}</b></li>`).join('')}</ul></section>` : '';
    }).join('');
  };
  draw('');
  $('filters').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    for (const x of $('filters').children) x.setAttribute('aria-pressed', x === b);
    draw(b.dataset.tag);
  });

  const now = localNow();
  const s = status(now);
  $('status').textContent = s.text; $('status').dataset.open = s.open;
  $('hours').innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => `<tr${d === now.day ? ' aria-current="date"' : ''}><th scope="row">${DAYS[d]}</th><td>${C.hours[d] ? `${clock(C.hours[d][0])} to ${clock(C.hours[d][1])}` : 'Closed'}</td></tr>`).join('');

  const f = $('book-form');
  const shift = (date, n) => new Date(Date.parse(`${date}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
  f.date.min = now.date; f.date.max = shift(now.date, 60);
  let first = now.date; while (!slots(first).length && first < f.date.max) first = shift(first, 1);
  f.date.value = first;
  const times = () => {
    const list = slots(f.date.value);
    f.time.innerHTML = list.map((t) => `<option value="${t}">${clock(t)}</option>`).join('') || '<option value="">No tables</option>';
    const want = list.includes('19:00') ? '19:00' : list[0]; if (want) f.time.value = want;
    f.date.setCustomValidity(list.length ? '' : C.hours[weekday(f.date.value || now.date)] ? 'No tables left on this day.' : `We are closed on ${DAYS[weekday(f.date.value || now.date)]}s.`);
    $('date-note').textContent = f.date.validationMessage;
  };
  f.date.addEventListener('change', times); times();
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    const day = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${f.date.value}T12:00:00Z`));
    $('done').hidden = false;
    $('done-text').textContent = `Table for ${f.guests.value}, ${day} at ${clock(f.time.value)}, under ${f.guest.value.trim()}.`;
    f.hidden = true; $('done').focus();
  });
  $('again').addEventListener('click', () => { $('done').hidden = true; f.hidden = false; f.guest.focus(); });
}
