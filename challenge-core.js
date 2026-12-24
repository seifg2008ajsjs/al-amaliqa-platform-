'use strict';
/* QBank challenge — pure room state machine prototype (no I/O, no deps).
   NO points/entry-fee/betting anywhere in the challenge, per Seif 2026-12-13.
   Platform points (leaderboard/profile/pomodoro) live outside this module
   and are untouched by it.
   All functions take an explicit `now` (ms) so the server clock is the
   single authority and tests are deterministic. Rooms are plain objects
   shaped exactly like the proposed runtime.challenges[code] records,
   minus the questions themselves (server keeps fullQ list server-side;
   this module only needs correctIndex per question to grade). */

const INVITE_TTL_MS = 15 * 60 * 1000;      // invite/open room lifetime
const REVEAL_MS = 1600;                    // correct-answer reveal between questions
const PAUSE_ABSENT_MS = 10 * 1000;         // jp: 10s no-poll => pause (was 6s; poll gaps flipped pause on/off)
const RESUME_GRACE_MS = 120 * 1000;        // kd: away >2min ends match (was 15min; repeated pauses stretched a question to ~1h)
const FORFEIT_ABSENT_MS = RESUME_GRACE_MS; // legacy export name
const COUNTS = [5, 10, 15, 20];
const PER_QUESTION_SEC = [10, 15, 20, 30, 45, 60];

const err = (code, message) => ({ ok: false, code, message });
const ok = (extra) => Object.assign({ ok: true }, extra || {});

function validSettings(s) {
  s = s || {};
  if (!COUNTS.includes(s.count)) return err('bad-count', 'عدد الأسئلة لازم يكون 5 أو 10 أو 15 أو 20');
  if (!PER_QUESTION_SEC.includes(s.perQuestionSec)) return err('bad-time', 'وقت السؤال غير صالح');
  if (!/^[a-z0-9_]{1,40}$/.test(String(s.subject || ''))) return err('bad-subject', 'مادة غير معروفة');
  /* multi-lesson challenge (2026-12-17), same as «اختبر نفسك»:
     paths = selected lessons, empty = «كل الدروس» (exclusive).
     Legacy single `path` still accepted for old rooms/clients. */
  let paths = Array.isArray(s.paths) ? s.paths : (s.path ? [s.path] : []);
  paths = [...new Set(paths.map(x => String(x || '').trim()).filter(Boolean))];
  if (paths.length > 30 || paths.some(x => !/^[\w.]{1,16}$/.test(x)))
    return err('bad-path', 'درس غير صالح');
  return ok({ settings: { subject: s.subject, path: paths[0] || null, paths,
    count: s.count, perQuestionSec: s.perQuestionSec } });
}

/* player: { id (tg id, server-only), pubId (opaque public handle),
             name, photo (url or ''), username (server-only) } */
function mkPlayer(p) {
  return { id: String(p.id), pubId: String(p.pubId), name: String(p.name || 'طالب').slice(0, 60),
    photo: String(p.photo || ''), username: String(p.username || ''),
    ready: false, answers: [], pendingAnswers: [], score: 0, answerMs: 0, lastSeenAt: 0, leftAt: null, awaySince: null };
}

/* opts: { code, host, settings, targetPubId|null, isPublic, now }
   targetPubId set  => direct challenge to one online player (private).
   isPublic         => listed in «تحديات مفتوحة» + eligible for channel post. */
function createRoom(opts) {
  const v = validSettings(opts.settings);
  if (!v.ok) return v;
  const now = opts.now;
  const room = {
    code: opts.code, status: 'open', // open -> ready -> playing -> finished | cancelled | expired | declined
    settings: v.settings,
    hostId: String(opts.host.id),
    targetPubId: opts.targetPubId || null,
    isPublic: !!opts.isPublic && !opts.targetPubId,
    players: [mkPlayer(opts.host)],
    createdAt: now, expiresAt: now + INVITE_TTL_MS,
    startedAt: null, finishedAt: null, finishReason: null, // completed|forfeit|abandoned|cancelled|expired|declined
    forfeitedByPubId: null, // jm: explicit withdrawer (public handle); winner is always the OTHER player
    qIndex: 0, questionStartedAt: null, revealUntil: null, pausedAt: null,
    channelMessageId: null,
  };
  room.players[0].lastSeenAt = now;
  return ok({ room });
}

const isPlayer = (room, id) => room.players.some(p => p.id === String(id));
const playerOf = (room, id) => room.players.find(p => p.id === String(id)) || null;

function joinRoom(room, guest, now) {
  /* Idempotent rejoin FIRST: the host tapping «العب التحدي» on their own
     channel post, a guest re-opening the link after joining (status is
     already 'ready'), or a double-tap/retry must land back in the room —
     checking status first made all of those fail «الغرفة مش متاحة». */
  if (isPlayer(room, guest.id) &&
      ['open', 'ready', 'playing'].includes(room.status)) {
    touchPlayer(room, guest.id, now);
    return ok({ room, already: true });
  }
  /* jm: a player reopening a finished match (result notification link)
     lands on the result screen, not «الغرفة مش متاحة» */
  if (isPlayer(room, guest.id) &&
      ['finished', 'cancelled', 'expired'].includes(room.status))
    return ok({ room, already: true, done: true });
  if (room.status === 'ready' || room.status === 'playing')
    return err('full', 'التحدي اكتمل وبدأ خلاص — تقدر تتفرج عليه');
  if (room.status !== 'open') return err('not-open', 'الغرفة مش متاحة للانضمام');
  if (now > room.expiresAt) { expireRoom(room, now); return err('expired', 'انتهت صلاحية الدعوة (15 دقيقة)'); }
  if (room.targetPubId && room.targetPubId !== String(guest.pubId))
    return err('targeted', 'التحدي ده موجه لطالب تاني');
  if (room.players.length >= 2) return err('full', 'الغرفة مكتملة');
  const p = mkPlayer(guest); p.lastSeenAt = now;
  room.players.push(p);
  room.status = 'ready';
  return ok({ room });
}

function declineRoom(room, byId, now) {
  if (room.status !== 'open') return err('not-open', 'التحدي مش مفتوح');
  if (!room.targetPubId) return err('not-targeted', 'مفيش دعوة موجهة تترفض');
  if (isPlayer(room, byId)) return err('host', 'صاحب التحدي يلغي مش يرفض');
  room.status = 'cancelled'; room.finishReason = 'declined'; room.finishedAt = now;
  return ok({ room });
}

/* Host may edit subject/lesson/count/per-question time while open or ready
   (before start). Editing in ready resets both ready flags. Questions are
   (re)picked by the server at start, so no stale question set. */
function editSettings(room, byId, settings, now) {
  if (!['open', 'ready'].includes(room.status)) return err('locked', 'مينفعش تعدل بعد ما التحدي بدأ');
  if (room.hostId !== String(byId)) return err('not-host', 'صاحب الغرفة بس اللي يعدل');
  const v = validSettings(settings);
  if (!v.ok) return v;
  room.settings = v.settings;
  room.players.forEach(p => { p.ready = false; });
  return ok({ room });
}

function setReady(room, byId, ready, now) {
  if (room.status !== 'ready') return err('not-ready-state', 'الغرفة مش في مرحلة الاستعداد');
  const p = playerOf(room, byId);
  if (!p) return err('not-player', 'أنت مش في الغرفة دي');
  p.ready = !!ready; p.lastSeenAt = now;
  return ok({ room, bothReady: room.players.length === 2 && room.players.every(x => x.ready) });
}

/* Server calls this when bothReady (or host presses ابدأ after guest ready).
   correctIndexes: number[] length === settings.count, kept server-side. */
function startRoom(room, correctIndexes, now) {
  if (room.status !== 'ready' || room.players.length !== 2)
    return err('not-ready-state', 'لازم الطرفين يكونوا موجودين');
  if (!Array.isArray(correctIndexes) || correctIndexes.length !== room.settings.count)
    return err('bad-questions', 'عدد الأسئلة مش مطابق للإعدادات');
  room.status = 'playing';
  room.startedAt = now;
  room.qIndex = 0;
  room.questionStartedAt = now;
  room.revealUntil = null;
  room.pausedAt = null;
  room._correct = correctIndexes.slice(); // server-only, stripped by every view
  room.players.forEach(p => { p.answers = new Array(room.settings.count).fill(null); p.pendingAnswers = new Array(room.settings.count).fill(null);
    p.score = 0; p.answerMs = 0; p.lastSeenAt = now; p.awaySince = null; p.leftAt = null; });
  return ok({ room });
}

const questionDeadline = (room) =>
  room.questionStartedAt + room.settings.perQuestionSec * 1000;

/* Answer encoding MUST survive JSON persistence (runtime file / redeploy):
   null = not answered yet, -1 = timed out, 0..3 = chosen option.
   The old fill(undefined) became null after a JSON round-trip, so a
   restarted server treated every unanswered slot as already answered
   and the match froze (Beba, 2026-12-14). */
const isAnswered = (v) => typeof v === 'number'; // -1 (timeout) or 0..3
const choiceOf = (v) => (typeof v === 'number' && v >= 0 ? v : null);
function normalizeRoom(room, now, opts) {
  if (!room || !Array.isArray(room.players)) return room;
  const count = room.settings && room.settings.count || 0;
  for (const p of room.players) {
    if (!Array.isArray(p.answers)) p.answers = [];
    if (!Array.isArray(p.pendingAnswers)) p.pendingAnswers = [];
    for (let i = 0; i < count; i++) {
      if (p.answers[i] === undefined) p.answers[i] = null;
      if (p.pendingAnswers[i] === undefined) p.pendingAnswers[i] = null;
    }
    p.answers.length = Math.max(p.answers.length, count);
    p.pendingAnswers.length = Math.max(p.pendingAnswers.length, count);
  }
  /* legacy rooms saved before this fix: a null inside a reveal window
     was a timeout, not an unanswered slot */
  if (room.status === 'playing' && room.revealUntil)
    for (const p of room.players)
      if (p.answers[room.qIndex] === null) p.answers[room.qIndex] = -1;
  /* resume after a server restart/deploy: both players get presence
     grace and at least 10s on the current question, so a deploy in
     the middle of a match never forfeits or freezes it */
  if (opts && opts.resume && room.status === 'playing' && now) {
    room.players.forEach(p => { p.lastSeenAt = now; p.awaySince = null; }); room.pausedAt = null;
    if (room.revealUntil) {
      if (room.revealUntil < now + 1000) room.revealUntil = now + REVEAL_MS;
    } else if (room.questionStartedAt) {
      const left = questionDeadline(room) - now;
      if (left < 10000) {
        const shift = 10000 - left;
        room.questionStartedAt += shift;
        if (room.startedAt) room.startedAt += shift;
      }
    }
  }
  return room;
}

/* Select/change a provisional answer. It is NOT scored or revealed until
   the player presses confirm/next, or the question clock runs out; then
   only the LAST selection is locked. This lets a misclick be corrected
   without leaking whether any provisional pick was right or wrong. */
function answer(room, byId, qIndex, choice, now) {
  normalizeRoom(room, now);
  if (room.status !== 'playing') return err('not-playing', 'التحدي مش شغال');
  const p = playerOf(room, byId);
  if (!p) return err('not-player', 'أنت مش في الغرفة دي');
  touchPlayer(room, byId, now);
  if (room.pausedAt) return err('paused', 'التحدي متوقف مؤقتًا — مستنيين الطرف التاني يرجع يكمل');
  if (room.revealUntil && now < room.revealUntil) return err('revealing', 'استنى السؤال اللي جاي');
  if (qIndex !== room.qIndex) return err('stale-question', 'السؤال ده خلص');
  if (isAnswered(p.answers[qIndex])) return err('already-answered', 'إجابتك اتقفلت خلاص');
  if (now > questionDeadline(room)) return err('too-late', 'الوقت خلص');
  if (!Number.isInteger(choice) || choice < 0 || choice > 3) return err('bad-choice', 'اختيار غير صالح');
  p.pendingAnswers[qIndex] = choice;
  return ok({ room, selected: choice });
}

function lockAnswer(room, p, qIndex, now, timedOut) {
  if (isAnswered(p.answers[qIndex])) return false;
  const pending = choiceOf(p.pendingAnswers[qIndex]);
  p.answers[qIndex] = pending === null ? -1 : pending;
  p.answerMs += timedOut ? room.settings.perQuestionSec * 1000
    : Math.max(0, now - room.questionStartedAt);
  if (pending !== null && pending === room._correct[qIndex]) p.score++;
  return true;
}

/* Confirm/next locks the last provisional selection for this player.
   The opponent may keep changing theirs until they confirm or time out;
   reveal starts only when both are locked (or the clock locks both). */
function confirmAnswer(room, byId, qIndex, now) {
  normalizeRoom(room, now);
  if (room.status !== 'playing') return err('not-playing', 'التحدي مش شغال');
  const p = playerOf(room, byId);
  if (!p) return err('not-player', 'أنت مش في الغرفة دي');
  touchPlayer(room, byId, now);
  if (room.pausedAt) return err('paused', 'التحدي متوقف مؤقتًا — مستنيين الطرف التاني يرجع يكمل');
  if (room.revealUntil && now < room.revealUntil) return err('revealing', 'استنى السؤال اللي جاي');
  if (qIndex !== room.qIndex) return err('stale-question', 'السؤال ده خلص');
  if (isAnswered(p.answers[qIndex])) return ok({ room, already: true });
  if (now > questionDeadline(room)) return err('too-late', 'الوقت خلص');
  if (choiceOf(p.pendingAnswers[qIndex]) === null)
    return err('no-selection', 'اختار إجابة الأول');
  lockAnswer(room, p, qIndex, now, false);
  maybeReveal(room, now);
  return ok({ room, locked: p.answers[qIndex] });
}

function maybeReveal(room, now) {
  if (room.status !== 'playing' || room.revealUntil) return;
  if (room.players.every(p => isAnswered(p.answers[room.qIndex])))
    room.revealUntil = now + REVEAL_MS;
}


/* ---------- leave / pause / resume (Seif 2026-12-17) ----------
   Leaving the challenge (navigation, closing the platform, disconnect)
   PAUSES the match at the exact question with the exact time left.
   Returning within RESUME_GRACE_MS resumes from the same point.
   Only the explicit «انسحاب» button (cancelRoom) forfeits at once. */
function markAway(room, p, since) {
  if (!p.awaySince) p.awaySince = since || p.lastSeenAt || Date.now();
  p.leftAt = p.awaySince;
  if (room.status === 'playing' && !room.pausedAt)
    room.pausedAt = Math.min(p.awaySince, Date.now());
}
function leaveRoom(room, byId, now) {
  if (['finished', 'cancelled', 'expired'].includes(room.status))
    return err('done', 'التحدي خلص خلاص');
  const p = playerOf(room, byId);
  if (!p) return err('not-player', 'أنت مش في الغرفة دي');
  markAway(room, p, now);
  return ok({ room, paused: !!room.pausedAt });
}
function resumeIfBothPresent(room, now) {
  if (room.status !== 'playing' || !room.pausedAt) return false;
  if (room.players.some(p => p.awaySince)) return false;
  const shift = Math.max(0, now - room.pausedAt);
  if (room.questionStartedAt) room.questionStartedAt += shift;
  if (room.revealUntil) room.revealUntil += shift;
  if (room.startedAt) room.startedAt += shift;
  room.pausedAt = null;
  return true;
}
function touchPlayer(room, byId, now) {
  const p = playerOf(room, byId);
  if (!p) return null;
  p.lastSeenAt = now; p.awaySince = null; p.leftAt = null;
  resumeIfBothPresent(room, now);
  return p;
}
function detectAway(room, now) {
  if (room.status !== 'playing') return false;
  let changed = false;
  for (const p of room.players)
    if (!p.awaySince && p.lastSeenAt && now - p.lastSeenAt > PAUSE_ABSENT_MS) {
      markAway(room, p, p.lastSeenAt); changed = true;
    }
  return changed;
}

/* Server tick (called on every state poll / answer / list request — no
   background timer needed): timeouts, reveal advance, expiry, forfeit. */
function tick(room, now) {
  normalizeRoom(room, now);
  if (room.status === 'open' && now > room.expiresAt) return expireRoom(room, now);
  if (room.status === 'ready' && now > room.expiresAt + INVITE_TTL_MS) {
    // both present but never started: give a second 15 min, then cancel
    room.status = 'cancelled'; room.finishReason = 'expired'; room.finishedAt = now;
    return ok({ room, changed: true });
  }
  if (room.status !== 'playing') return ok({ room, changed: false });

  // leaving/disconnect pauses at the exact question + time left;
  // the away player has RESUME_GRACE_MS to come back and continue
  detectAway(room, now);
  if (room.pausedAt) {
    const expiredAway = room.players.filter(p =>
      p.awaySince && now - p.awaySince > RESUME_GRACE_MS);
    if (expiredAway.length >= 2) {
      /* jm: both sides vanished — no fake winner from lastSeenAt */
      room.forfeitedByPubId = null;
      finish(room, now, 'abandoned'); return ok({ room, changed: true });
    }
    if (expiredAway.length === 1) {
      room.forfeitedByPubId = expiredAway[0].pubId;
      finish(room, now, 'forfeit'); return ok({ room, changed: true });
    }
    return ok({ room, changed: false, paused: true });
  }
  // max-duration sweep: a match can never outlive its questions + grace
  // (paused time is shifted out of startedAt on resume, so it never counts)
  if (room.startedAt && now > room.startedAt +
      room.settings.count * (room.settings.perQuestionSec * 1000 + REVEAL_MS) + 120000) {
    finish(room, now, 'completed');
    return ok({ room, changed: true });
  }
  if (room.revealUntil) {
    if (now < room.revealUntil) return ok({ room, changed: false });
    room.revealUntil = null;
    room.qIndex++;
    if (room.qIndex >= room.settings.count) { finish(room, now, 'completed'); }
    else room.questionStartedAt = now;
    return ok({ room, changed: true });
  }
  if (now > questionDeadline(room)) {
    for (const p of room.players)
      lockAnswer(room, p, room.qIndex, now, true); // last pick, or -1 if none
    room.revealUntil = now + REVEAL_MS;
    return ok({ room, changed: true });
  }
  return ok({ room, changed: false });
}

function expireRoom(room, now) {
  if (room.status === 'open') {
    room.status = 'expired'; room.finishReason = 'expired'; room.finishedAt = now;
  }
  return ok({ room, changed: true });
}

/* Cancel: host anytime before start; either player leaving `ready` sends
   the room back to open (guest slot freed) if the invite is still valid,
   otherwise cancels. Leaving during play = forfeit (handled by tick via
   lastSeenAt, or immediately here). */
function cancelRoom(room, byId, now) {
  if (['finished', 'cancelled', 'expired'].includes(room.status))
    return err('done', 'التحدي خلص خلاص');
  if (room.status === 'playing') {
    const p = playerOf(room, byId);
    if (!p) return err('not-player', 'أنت مش في الغرفة دي');
    /* jm: explicit انسحاب — record WHO withdrew; the other player wins
       immediately whatever the score. Never infer this from lastSeenAt. */
    room.forfeitedByPubId = p.pubId;
    p.leftAt = now;
    finish(room, now, 'forfeit');
    return ok({ room });
  }
  if (room.hostId === String(byId)) {
    room.status = 'cancelled'; room.finishReason = 'cancelled'; room.finishedAt = now;
    return ok({ room });
  }
  const p = playerOf(room, byId);
  if (!p) return err('not-player', 'أنت مش في الغرفة دي');
  room.players = room.players.filter(x => x.id !== String(byId));
  room.players.forEach(x => { x.ready = false; });
  if (now > room.expiresAt) { room.status = 'expired'; room.finishReason = 'expired'; room.finishedAt = now; }
  else room.status = 'open';
  return ok({ room });
}

function finish(room, now, reason) {
  room.status = 'finished'; room.finishReason = reason; room.finishedAt = now;
  room.revealUntil = null; room.pausedAt = null;
  return room;
}

const isAbqarino = (p) => p && (p.id === 'abqarino-ai' || p.pubId === 'abqarino');
/* Winner: higher score; tie broken by lower total answer time; else draw.
   kp (Seif 2026-12-24): vs Abqarino a points tie ALWAYS goes to the
   student, even if Abqarino answered faster — speed never decides a
   tie against Abqarino. Student-vs-student ties keep the speed rule.
   Forfeit (jm): the player who did NOT withdraw wins regardless of
   score — decided only by the explicit forfeitedByPubId recorded at
   withdraw/expire time, never by lastSeenAt polling recency.
   Abandoned (both vanished): no winner at all. */
function result(room) {
  if (room.status !== 'finished' || room.players.length !== 2) return null;
  const [a, b] = room.players;
  let winner = null;
  if (room.finishReason === 'abandoned') {
    winner = null;
  } else if (room.finishReason === 'forfeit') {
    if (room.forfeitedByPubId === a.pubId) winner = b.pubId;
    else if (room.forfeitedByPubId === b.pubId) winner = a.pubId;
    /* legacy rooms finished before jm have no recorded withdrawer;
       keep the old presence fallback only for those already-finished
       rooms so their recorded history does not flip on redeploy */
    else winner = (a.lastSeenAt > b.lastSeenAt ? a : b).pubId;
  } else if (a.score !== b.score) winner = (a.score > b.score ? a : b).pubId;
  else if (isAbqarino(a) !== isAbqarino(b)) winner = (isAbqarino(a) ? b : a).pubId;
  else if (a.answerMs !== b.answerMs) winner = (a.answerMs < b.answerMs ? a : b).pubId;
  return { winnerPubId: winner, draw: !winner,
    finishReason: room.finishReason || null,
    forfeitedByPubId: room.forfeitedByPubId || null,
    scores: room.players.map(p => ({ pubId: p.pubId, name: p.name, photo: p.photo,
      score: p.score, answerMs: p.answerMs })) };
}

/* ---------- public views: name + photo ONLY. Never id/username. ---------- */
function roomView(room, now, viewerId) {
  normalizeRoom(room, now);
  const mine = viewerId ? playerOf(room, viewerId) : null;
  const view = {
    code: room.code, status: room.status, isPublic: room.isPublic,
    targeted: !!room.targetPubId,
    settings: Object.assign({}, room.settings),
    players: room.players.map(p => ({ pubId: p.pubId, name: p.name, photo: p.photo,
      ready: !!p.ready, score: room.status === 'playing' || room.status === 'finished' ? p.score : null,
      isHost: p.id === room.hostId, isMe: !!mine && p.id === mine.id,
      answeredCurrent: room.status === 'playing' ? isAnswered(p.answers[room.qIndex]) : false,
      selectedCurrent: room.status === 'playing' &&
        (isAnswered(p.answers[room.qIndex]) || choiceOf(p.pendingAnswers[room.qIndex]) !== null),
      currentChoice: room.status === 'playing' && mine && p.id === mine.id
        ? (choiceOf(p.answers[room.qIndex]) !== null
          ? choiceOf(p.answers[room.qIndex]) : choiceOf(p.pendingAnswers[room.qIndex]))
        : null,
      away: !!p.awaySince })),
    createdAt: room.createdAt, expiresAt: room.expiresAt,
    expiresInSec: Math.max(0, Math.round((room.expiresAt - now) / 1000)),
    qIndex: room.status === 'playing' ? room.qIndex : null,
    paused: !!(room.status === 'playing' && room.pausedAt),
    pausedAt: room.status === 'playing' ? (room.pausedAt || null) : null,
    pausedEndsAt: room.status === 'playing' && room.pausedAt ? Math.min(...room.players.filter(p=>p.awaySince).map(p=>p.awaySince+RESUME_GRACE_MS), room.pausedAt+RESUME_GRACE_MS) : null,
    resumeGraceSec: Math.round(RESUME_GRACE_MS / 1000),
    questionDeadline: room.status === 'playing' && !room.revealUntil
      ? (room.pausedAt ? questionDeadline(room) + (now - room.pausedAt) : questionDeadline(room)) : null,
    revealing: !!(room.status === 'playing' && !room.pausedAt && room.revealUntil && now < room.revealUntil),
    serverNow: now,
  };
  // correct answer + choices revealed only during reveal window / after finish
  if (view.revealing || (view.paused && room.revealUntil) || room.status === 'finished') {
    const qi = room.status === 'finished' ? null : room.qIndex;
    if (qi !== null) {
      view.reveal = { qIndex: qi, correctIndex: room._correct[qi],
        choices: room.players.map(p => ({ pubId: p.pubId, choice: choiceOf(p.answers[qi]) })) };
    }
  }
  if (room.status === 'finished') {
    view.result = result(room);
    view.finishReason = room.finishReason;
    view.forfeitedByPubId = room.forfeitedByPubId || null;
    view.answers = room.players.map(p => ({ pubId: p.pubId, answers: p.answers.map(choiceOf) }));
    view.correctIndexes = room._correct ? room._correct.slice() : [];
  }
  return view;
}

/* Spectator view: live scoreboard + progress. The CURRENT question text is
   deliberately withheld (server sends only the previous, already-revealed
   question) so a spectator cannot relay answers to a player. */
function spectateView(room, now) {
  const v = roomView(room, now, null);
  v.spectating = true;
  v.revealedUpTo = room.status === 'finished' ? room.settings.count
    : (v.revealing ? room.qIndex + 1 : room.qIndex);
  return v;
}

/* History summary persisted per finished/cancelled/expired room.
   playerIds kept server-side for per-user history queries; the API strips
   them and serves the opponent's name/photo + outcome only. */
function historyEntry(room) {
  const r = result(room);
  return {
    code: room.code, at: room.finishedAt || room.createdAt,
    status: room.status, finishReason: room.finishReason,
    settings: Object.assign({}, room.settings),
    playerIds: room.players.map(p => p.id),
    players: room.players.map(p => ({ pubId: p.pubId, name: p.name, photo: p.photo, score: p.score })),
    winnerPubId: r ? r.winnerPubId : null,
    forfeitedByPubId: room.forfeitedByPubId || null,
  };
}

function outcomeFor(entry, myId, myPubId) {
  if (entry.status === 'cancelled') return entry.finishReason === 'declined' ? 'declined' : 'cancelled';
  if (entry.status === 'expired') return 'expired';
  /* kp: stored completed ties vs Abqarino count as student wins too,
     even if speed recorded Abqarino as winner before this rule */
  const ps = entry.players || [];
  if (ps.length === 2 && entry.finishReason !== 'forfeit' &&
      entry.finishReason !== 'abandoned' &&
      isAbqarino(ps[0]) !== isAbqarino(ps[1]) &&
      Number(ps[0].score) === Number(ps[1].score)) {
    const student = isAbqarino(ps[0]) ? ps[1] : ps[0];
    return student.pubId === myPubId ? 'win' : 'loss';
  }
  if (!entry.winnerPubId) return 'draw';
  return entry.winnerPubId === myPubId ? 'win' : 'loss';
}

/* Rematch = brand-new room, same settings, targeted at the opponent. */
function rematchSettings(entry) { return Object.assign({}, entry.settings); }

module.exports = { INVITE_TTL_MS, REVEAL_MS, FORFEIT_ABSENT_MS, PAUSE_ABSENT_MS, RESUME_GRACE_MS, COUNTS, PER_QUESTION_SEC,
  validSettings, createRoom, joinRoom, declineRoom, editSettings, setReady,
  startRoom, answer, confirmAnswer, tick, cancelRoom, leaveRoom, touchPlayer, result, roomView, spectateView,
  historyEntry, outcomeFor, rematchSettings, questionDeadline, normalizeRoom, isAnswered };
