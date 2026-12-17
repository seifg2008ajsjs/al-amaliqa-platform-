'use strict';
/* QuizGiant games core — XO + full chess rules, shared by server (authority
   for friend games) and browser (computer opponent). No points/betting.
   Board: 64-array, index 0=a8 .. 63=h1. Pieces: 'P','N','B','R','Q','K'
   white uppercase, black lowercase, '' empty.
   State: { board, turn:'w'|'b', castling:'KQkq' subset, ep: square|null,
            half: halfmove clock, full: fullmove number } */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.QBankGames = api;
})(typeof self !== 'undefined' ? self : this, function () {

  /* ---------------- XO ---------------- */
  const XO_LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function xoWinner(b) {
    for (const l of XO_LINES) if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[1]] === b[l[2]])
      return { winner: b[l[0]], line: l.slice() };
    return b.every(x => x) ? { winner: 'draw', line: null } : null;
  }
  function xoBest(b, me) {
    const opp = me === 'X' ? 'O' : 'X';
    const score = (bd, turn, depth) => {
      const w = xoWinner(bd);
      if (w) return w.winner === me ? 10 - depth : w.winner === 'draw' ? 0 : depth - 10;
      let best = turn === me ? -Infinity : Infinity;
      for (let i = 0; i < 9; i++) if (!bd[i]) {
        bd[i] = turn;
        const s = score(bd, turn === 'X' ? 'O' : 'X', depth + 1);
        bd[i] = '';
        best = turn === me ? Math.max(best, s) : Math.min(best, s);
      }
      return best;
    };
    let bestI = -1, bestS = -Infinity;
    const order = [4, 0, 2, 6, 8, 1, 3, 5, 7];
    for (const i of order) if (!b[i]) {
      b[i] = me; const s = score(b, opp, 0); b[i] = '';
      if (s > bestS) { bestS = s; bestI = i; }
    }
    return bestI;
  }

  /* ---------------- Chess ---------------- */
  const START = 'rnbqkbnrpppppppp................................PPPPPPPPRNBQKBNR';
  function chessInit() {
    return { board: START.split('').map(c => c === '.' ? '' : c),
      turn: 'w', castling: 'KQkq', ep: null, half: 0, full: 1 };
  }
  const fileOf = i => i % 8, rankOf = i => Math.floor(i / 8); // rank 0 = 8th
  const colorOf = p => !p ? null : (p === p.toUpperCase() ? 'w' : 'b');
  const opp = c => c === 'w' ? 'b' : 'w';
  const sqName = i => 'abcdefgh'[fileOf(i)] + (8 - rankOf(i));

  function attacked(board, sq, by) {
    const f = fileOf(sq), r = rankOf(sq);
    // pawns: a white pawn attacks from rank+1 (below), black from rank-1
    const pr = by === 'w' ? r + 1 : r - 1;
    if (pr >= 0 && pr < 8) for (const df of [-1, 1]) {
      const pf = f + df;
      if (pf >= 0 && pf < 8 && board[pr * 8 + pf] === (by === 'w' ? 'P' : 'p')) return true;
    }
    for (const [df, dr] of [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]) {
      const nf = f + df, nr = r + dr;
      if (nf >= 0 && nf < 8 && nr >= 0 && nr < 8 &&
          board[nr * 8 + nf] === (by === 'w' ? 'N' : 'n')) return true;
    }
    for (let df = -1; df <= 1; df++) for (let dr = -1; dr <= 1; dr++) {
      if (!df && !dr) continue;
      const nf = f + df, nr = r + dr;
      if (nf >= 0 && nf < 8 && nr >= 0 && nr < 8 &&
          board[nr * 8 + nf] === (by === 'w' ? 'K' : 'k')) return true;
    }
    const slide = (dirs, kinds) => {
      for (const [df, dr] of dirs) {
        let nf = f + df, nr = r + dr;
        while (nf >= 0 && nf < 8 && nr >= 0 && nr < 8) {
          const p = board[nr * 8 + nf];
          if (p) { if (colorOf(p) === by && kinds.includes(p.toUpperCase())) return true; break; }
          nf += df; nr += dr;
        }
      }
      return false;
    };
    return slide([[1,0],[-1,0],[0,1],[0,-1]], 'RQ') ||
           slide([[1,1],[1,-1],[-1,1],[-1,-1]], 'BQ');
  }
  function kingSq(board, c) { return board.indexOf(c === 'w' ? 'K' : 'k'); }
  const inCheck = (st, c) => attacked(st.board, kingSq(st.board, c || st.turn), opp(c || st.turn));

  function pseudoMoves(st, onlyFrom) {
    const moves = [], board = st.board, turn = st.turn;
    const push = (from, to, extra) => moves.push(Object.assign({ from, to }, extra || {}));
    for (let i = 0; i < 64; i++) {
      if (onlyFrom !== undefined && onlyFrom !== null && i !== onlyFrom) continue;
      const p = board[i];
      if (!p || colorOf(p) !== turn) continue;
      const f = fileOf(i), r = rankOf(i), kind = p.toUpperCase();
      if (kind === 'P') {
        const dir = turn === 'w' ? -1 : 1;
        const startRank = turn === 'w' ? 6 : 1;
        const promoRank = turn === 'w' ? 0 : 7;
        const one = (r + dir) * 8 + f;
        const addPawn = (to, extra) => {
          if (rankOf(to) === promoRank)
            for (const pr of ['Q', 'R', 'B', 'N']) push(i, to, Object.assign({ promo: pr }, extra || {}));
          else push(i, to, extra);
        };
        if (r + dir >= 0 && r + dir < 8 && !board[one]) {
          addPawn(one);
          const two = (r + 2 * dir) * 8 + f;
          if (r === startRank && !board[two]) push(i, two, { dbl: true });
        }
        for (const df of [-1, 1]) {
          const nf = f + df, nr = r + dir;
          if (nf < 0 || nf > 7 || nr < 0 || nr > 7) continue;
          const to = nr * 8 + nf;
          if (board[to] && colorOf(board[to]) !== turn) addPawn(to, { capture: true });
          else if (st.ep === to) push(i, to, { capture: true, epCapture: true });
        }
      } else if (kind === 'N' || kind === 'K') {
        const deltas = kind === 'N'
          ? [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]
          : [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
        for (const [df, dr] of deltas) {
          const nf = f + df, nr = r + dr;
          if (nf < 0 || nf > 7 || nr < 0 || nr > 7) continue;
          const to = nr * 8 + nf;
          if (!board[to] || colorOf(board[to]) !== turn)
            push(i, to, board[to] ? { capture: true } : null);
        }
        if (kind === 'K' && !inCheck(st, turn)) {
          const home = turn === 'w' ? 60 : 4;
          if (i === home) {
            const rights = turn === 'w' ? ['K', 'Q'] : ['k', 'q'];
            // king side: f,g empty; f,g not attacked
            if (st.castling.includes(rights[0]) && !board[home + 1] && !board[home + 2] &&
                board[home + 3] === (turn === 'w' ? 'R' : 'r') &&
                !attacked(board, home + 1, opp(turn)) && !attacked(board, home + 2, opp(turn)))
              push(i, home + 2, { castle: 'K' });
            if (st.castling.includes(rights[1]) && !board[home - 1] && !board[home - 2] && !board[home - 3] &&
                board[home - 4] === (turn === 'w' ? 'R' : 'r') &&
                !attacked(board, home - 1, opp(turn)) && !attacked(board, home - 2, opp(turn)))
              push(i, home - 2, { castle: 'Q' });
          }
        }
      } else {
        const dirs = kind === 'B' ? [[1,1],[1,-1],[-1,1],[-1,-1]]
          : kind === 'R' ? [[1,0],[-1,0],[0,1],[0,-1]]
          : [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
        for (const [df, dr] of dirs) {
          let nf = f + df, nr = r + dr;
          while (nf >= 0 && nf < 8 && nr >= 0 && nr < 8) {
            const to = nr * 8 + nf;
            if (!board[to]) push(i, to);
            else { if (colorOf(board[to]) !== turn) push(i, to, { capture: true }); break; }
            nf += df; nr += dr;
          }
        }
      }
    }
    return moves;
  }
  function applyMove(st, m) {
    const board = st.board.slice();
    const piece = board[m.from];
    const captured = m.epCapture ? board[m.to + (st.turn === 'w' ? 8 : -8)] : board[m.to];
    board[m.from] = '';
    if (m.epCapture) board[m.to + (st.turn === 'w' ? 8 : -8)] = '';
    board[m.to] = m.promo ? (st.turn === 'w' ? m.promo : m.promo.toLowerCase()) : piece;
    if (m.castle === 'K') { const h = st.turn === 'w' ? 60 : 4; board[h + 1] = board[h + 3]; board[h + 3] = ''; }
    if (m.castle === 'Q') { const h = st.turn === 'w' ? 60 : 4; board[h - 1] = board[h - 4]; board[h - 4] = ''; }
    let castling = st.castling;
    const drop = ch => { castling = castling.replace(ch, ''); };
    if (piece === 'K') { drop('K'); drop('Q'); }
    if (piece === 'k') { drop('k'); drop('q'); }
    const rookHome = { 63: 'K', 56: 'Q', 7: 'k', 0: 'q' };
    if (rookHome[m.from]) drop(rookHome[m.from]);
    if (rookHome[m.to] && captured) drop(rookHome[m.to]);
    return { board, turn: opp(st.turn), castling,
      ep: m.dbl ? (m.from + m.to) / 2 : null,
      half: (piece.toUpperCase() === 'P' || captured) ? 0 : st.half + 1,
      full: st.full + (st.turn === 'b' ? 1 : 0) };
  }
  function legalMoves(st, onlyFrom) {
    return pseudoMoves(st, onlyFrom).filter(m => {
      const ns = applyMove(st, m);
      return !attacked(ns.board, kingSq(ns.board, st.turn), opp(st.turn));
    });
  }
  function chessStatus(st) {
    const moves = legalMoves(st);
    const check = inCheck(st, st.turn);
    if (!moves.length)
      return check ? { over: true, winner: opp(st.turn), reason: 'checkmate' }
                   : { over: true, winner: 'draw', reason: 'stalemate' };
    if (st.half >= 100) return { over: true, winner: 'draw', reason: 'fifty' };
    // insufficient material: K vs K, K+minor vs K
    const rest = st.board.filter(p => p && p.toUpperCase() !== 'K');
    if (!rest.length || (rest.length === 1 && 'BN'.includes(rest[0].toUpperCase())))
      return { over: true, winner: 'draw', reason: 'material' };
    return { over: false, check };
  }
  function findMove(st, from, to, promo) {
    const cands = legalMoves(st, from).filter(m => m.to === to);
    if (!cands.length) return null;
    if (cands[0].promo) return cands.find(m => m.promo === (promo || 'Q')) || cands[0];
    return cands[0];
  }
  const VAL = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };
  const PST = {
    P: [0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
    N: [-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
    B: [-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
    R: [0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
    Q: [-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
    K: [-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20],
  };
  function evaluate(st) { // from white perspective
    let s = 0;
    for (let i = 0; i < 64; i++) {
      const p = st.board[i]; if (!p) continue;
      const k = p.toUpperCase();
      const pst = colorOf(p) === 'w' ? PST[k][i] : PST[k][(7 - rankOf(i)) * 8 + fileOf(i)];
      s += (colorOf(p) === 'w' ? 1 : -1) * (VAL[k] + pst);
    }
    return s;
  }
  function chessBest(st, depth) {
    depth = depth || 2;
    const sign = st.turn === 'w' ? 1 : -1;
    const search = (s, d, alpha, beta) => {
      const status = chessStatus(s);
      if (status.over) return status.winner === 'draw' ? 0
        : (status.winner === 'w' ? 1 : -1) * (100000 + d);
      if (d === 0) return evaluate(s);
      const moves = legalMoves(s).sort((a, b) =>
        ((b.capture ? VAL[(s.board[b.to] || 'P').toUpperCase()] : 0) -
         (a.capture ? VAL[(s.board[a.to] || 'P').toUpperCase()] : 0)));
      if (s.turn === 'w') {
        let best = -Infinity;
        for (const m of moves) { best = Math.max(best, search(applyMove(s, m), d - 1, alpha, beta));
          alpha = Math.max(alpha, best); if (beta <= alpha) break; }
        return best;
      }
      let best = Infinity;
      for (const m of moves) { best = Math.min(best, search(applyMove(s, m), d - 1, alpha, beta));
        beta = Math.min(beta, best); if (beta <= alpha) break; }
      return best;
    };
    let bestM = null, bestS = -Infinity;
    for (const m of legalMoves(st)) {
      const s = sign * search(applyMove(st, m), depth - 1, -Infinity, Infinity) +
        (m.capture ? 1 : 0) + Math.random() * 4;
      if (s > bestS) { bestS = s; bestM = m; }
    }
    return bestM;
  }
  function moveLabel(st, m) {
    const p = st.board[m.from];
    if (m.castle) return m.castle === 'K' ? 'تبييت قصير' : 'تبييت طويل';
    const names = { P: '', N: 'حصان', B: 'فيل', R: 'رخ', Q: 'وزير', K: 'ملك' };
    return (names[p.toUpperCase()] ? names[p.toUpperCase()] + ' ' : '') +
      sqName(m.from) + (m.capture ? ' ياكل ' : ' إلى ') + sqName(m.to) +
      (m.promo ? ' ويترقى' : '');
  }

  return { xoWinner, xoBest, chessInit, legalMoves, applyMove, findMove,
    chessStatus, chessBest, inCheck, colorOf, sqName, moveLabel, kingSq };
});
