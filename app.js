/* Game logic: screens, questions, rewards, saved progress. Lessons live in lessons-html.js and lessons-c.js. */
{
'use strict';
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ================= words on the screen ================= */
const U = {
sndOn:['Turn sound on','শব্দ চালু করো'], sndOff:['Turn sound off','শব্দ বন্ধ করো'],
how:['How to play','কীভাবে খেলবে'], how1:['Pick any topic. Read the lesson and change the example code, or go straight to the game.','যেকোনো টপিক বেছে নাও। পাঠ পড়ে উদাহরণের কোড বদলে দেখো, অথবা সরাসরি খেলো।'], how2:['Answer the questions to drive to the next stop. Stuck? Press Hint.','প্রশ্নের উত্তর দিয়ে পরের স্টপে যাও। আটকে গেলে "সংকেত" চাপো।'], how3:['A wrong answer is fine. The game shows the right one and why. Press Try again, or go on.','ভুল হলে সমস্যা নেই। গেম সঠিক উত্তর ও কারণ দেখাবে। "আবার চেষ্টা করো" চাপো, অথবা এগিয়ে যাও।'], how4:['Earn coins, decorate your rickshaw in the garage, and race the bus.','কয়েন জিতে গ্যারেজে রিকশা সাজাও, আর বাসের সাথে রেস করো।'], gotit:['Got it','বুঝেছি'],
garage:['Garage','গ্যারেজ'], garaget:['Spend your coins here. Your rickshaw and CNG look like this on every ride.','এখানে কয়েন খরচ করো। প্রতিটি যাত্রায় তোমার রিকশা ও CNG এমনই দেখাবে।'], garaged:['Decorate your rickshaw and CNG with the coins you earn.','জেতা কয়েন দিয়ে রিকশা ও CNG সাজাও।'], paint:['Paint','রং'], decor:['Decorations','সাজসজ্জা'], buy:['Buy','কেনো'], use:['Use','লাগাও'], using:['In use','লাগানো আছে'], off:['Take off','খুলে রাখো'], needc:['more needed','আরও লাগবে'], bought:['Bought','কেনা হয়েছে'], visit:['Visit the garage','গ্যারেজে যাও'],
race:['Race the bus','বাসের সাথে রেস'], raceq:['Get 8 right answers before the bus reaches the end. The bus waits while you read an explanation.','বাস শেষ মাথায় পৌঁছানোর আগে ৮টি সঠিক উত্তর দাও। ব্যাখ্যা পড়ার সময় বাস থেমে থাকবে।'], racego:['Start the race','রেস শুরু'], you:['You','তুমি'], bus:['Bus','বাস'], won:['You won the race!','তুমি রেস জিতেছ!'], lost:['The bus was faster this time','এবার বাস এগিয়ে গেল'], losttip:['You answered these right. One more try and you will have it.','এতগুলো ঠিক পেরেছ। আরেকবার চেষ্টা করলেই হবে।'], raceagain:['Race again','আবার রেস'], raced:['Today\'s 3 race rewards are done. You can still race for fun.','আজকের ৩টি রেসের পুরস্কার শেষ। মজার জন্য আরও খেলতে পারো।'],
row:['in a row!','টি পরপর সঠিক!'], auto:['You tried 3 times, so here is the solution. Compare it with your code.','তুমি ৩ বার চেষ্টা করেছ, তাই সমাধান দেওয়া হলো। নিজের কোডের সাথে মিলিয়ে দেখো।'], left:['Tries before the solution is shown','সমাধান দেখানোর আগে বাকি চেষ্টা'], mine:['Your code','তোমার কোড'],
other:['বাংলা','English'], back:['Back','ফিরে যাও'], leave:['Leave','বের হও'],
pw:['Password','পাসওয়ার্ড'], open:['Unlock','আনলক করো'], eye:['Show','দেখাও'], hide:['Hide','লুকাও'], wrongpw:['Wrong password. Try again.','পাসওয়ার্ড ভুল। আবার চেষ্টা করো।'], askt:['Wrong password. Ask your teacher how to write it.','পাসওয়ার্ড ভুল। কীভাবে লিখতে হয় শিক্ষককে জিজ্ঞেস করো।'],
hi:['Hi','স্বাগতম'], xp:['XP','XP'], coins:['Coins','কয়েন'], streak:['Streak','টানা দিন'], overall:['Complete','সম্পন্ন'],
chapters:['topics','টপিক'], start:['Start learning','শেখা শুরু করো'], cont:['Continue','চালিয়ে যাও'], all:['Pick a topic','টপিক বেছে নাও'], again:['Play again','আবার খেলো'],
badges:['Badges','ব্যাজ'], lab:['Free practice','মুক্ত অনুশীলন'], teacher:['Teacher page','শিক্ষকের পাতা'], report:['Copy my report','আমার রিপোর্ট কপি করো'], out:['Change student','অন্য স্টুডেন্ট'],
mix:['Mixed revision, 10 questions','মিশ্র রিভিশন, ১০ প্রশ্ন'], mixn:['Revision','রিভিশন'], notes:['Quick notes','সংক্ষিপ্ত নোট'], questions:['questions','প্রশ্ন'], best:['best','সেরা'],
pick:['Pick any topic you want. There is no fixed order.','যে টপিক ইচ্ছা বেছে নাও। কোনো নির্দিষ্ট ক্রম নেই।'], again1:['Try again','আবার চেষ্টা করো'],
learn:['Lesson','পাঠ'], syntax:['Syntax','সিনট্যাক্স'], example:['Example','উদাহরণ'], tryit:['Try it: change the code and see what happens.','চেষ্টা করো: কোড বদলে দেখো কী হয়।'], oops:['Common mistakes','সাধারণ ভুল'], notx:['Wrong','ভুল'], isok:['Right','সঠিক'], why:['Why','কারণ'],
prev:['Previous','আগেরটি'], next:['Next','পরেরটি'], prac:['Start practice','অনুশীলন শুরু করো'], resume:['Continue practice','অনুশীলন চালিয়ে যাও'], restart:['Start again','নতুন করে শুরু'], skip:['Go straight to the game','সরাসরি খেলো'],
yours:['Your output','তোমার আউটপুট'], goal:['Expected output','যেমন হওয়ার কথা'], code:['Your code','তোমার কোড'], input:['Input','ইনপুট'], inputHelp:['What the user types. scanf() reads it from here.','ব্যবহারকারী যা লিখবে। scanf() এখান থেকে পড়ে।'],
run:['Run','চালাও'], step:['Step','ধাপে চালাও'], reset:['Reset code','কোড রিসেট'], check:['Check','যাচাই করো'], hint:['Hint','সংকেত'], show:['Show solution','সমাধান দেখাও'], clear:['Clear','মুছে ফেলো'],
running:['Running…','চলছে…'], nooutput:['No output','কোনো আউটপুট নেই'], line:['Line','লাইন'], warn:['Note','খেয়াল করো'], console:['Output','আউটপুট'], engine:['Runs in this browser','এই ব্রাউজারেই চলে'],
slow:['The program took too long, so it was stopped. Check the loop condition and the change.','প্রোগ্রামটি অনেক সময় নিচ্ছিল, তাই থামানো হয়েছে। লুপের শর্ত ও পরিবর্তন দেখো।'], noworker:['This browser could not start the C runner. Open the game in an updated Chrome, Edge, Firefox or Safari.','এই ব্রাউজারে C রানার চালু করা যায়নি। আপডেট করা Chrome, Edge, Firefox বা Safari-তে খোলো।'],
stepOf:['Step','ধাপ'], stepEnd:['The program has ended.','প্রোগ্রাম শেষ হয়েছে।'], stepLine:['About to run line','এবার চলবে লাইন'], condT:['The condition is true.','শর্তটি সত্য।'], condF:['The condition is false.','শর্তটি মিথ্যা।'], sofar:['Output so far','এ পর্যন্ত আউটপুট'], empty:['empty','ফাঁকা'], stepCut:['Only the first 400 steps are shown.','শুধু প্রথম ৪০০ ধাপ দেখানো হচ্ছে।'],
aboutC:['About the C runner','C রানার সম্পর্কে'], aboutCt:['Your code really runs, in a small C interpreter made for this game and kept apart from the page. It covers everything in these lessons. It is not a full compiler such as GCC: arrays, pointers, strings and files are not included.','তোমার কোড সত্যিই চলে, এই গেমের জন্য তৈরি একটি ছোট C ইন্টারপ্রেটারে, পেজ থেকে আলাদা জায়গায়। এই পাঠগুলোর সবকিছু এতে আছে। এটি GCC-এর মতো পূর্ণ কম্পাইলার নয়: অ্যারে, পয়েন্টার, স্ট্রিং ও ফাইল এতে নেই।'],
mcq:['Pick one','সঠিকটি বেছে নাও'], predict:['Predict the output','আউটপুট অনুমান করো'], order:['Arrange the code','কোড সাজাও'], fill:['Fill the blanks','শূন্যস্থান পূরণ করো'], bug:['Tap the line with the mistake','ভুল লাইনটিতে চাপ দাও'], write:['Write the code','কোড লেখো'], complete:['Complete the code','কোড সম্পূর্ণ করো'], debug:['Fix the program','প্রোগ্রাম ঠিক করো'], logic:['Logic challenge','লজিক চ্যালেঞ্জ'],
challenge:['Final challenge','শেষ চ্যালেঞ্জ'], ofq:['Question','প্রশ্ন'], tap:['Tap the blocks below in order','নিচের ব্লকগুলোতে ক্রমানুসারে চাপ দাও'],
ok:['Correct','সঠিক'], ok1:['Well done!','দারুণ!'], ok2:['Excellent!','চমৎকার!'], ok3:['That is right!','একদম ঠিক!'], ok4:['Great work!','অসাধারণ!'], bad:['Not quite, here is why','হয়নি, কারণটা দেখো'], nearly:['Not yet','এখনো হয়নি'], back1:['Try it again now, or press Next and it will come back later.','এখনই আবার চেষ্টা করো, অথবা "পরেরটি" চাপো, পরে প্রশ্নটি আবার আসবে।'], answer:['Solution','সমাধান'], seen:['Read the solution. Try it again now, or press Next and it will come back later.','সমাধানটি পড়ো। এখনই আবার চেষ্টা করো, অথবা "পরেরটি" চাপো, পরে প্রশ্নটি আবার আসবে।'],
tests:['Tests','পরীক্ষা'], tin:['Input','ইনপুট'], texp:['Expected','হওয়ার কথা'], tgot:['Yours','তোমারটি'], passed:['passed','পাস'],
extra:['Your program prints something extra. Print only the answer, with no message such as "Enter a number".','তোমার প্রোগ্রাম বাড়তি কিছু প্রিন্ট করছে। শুধু উত্তর প্রিন্ট করো, "Enter a number"-এর মতো বার্তা নয়।'], caps:['Almost. Check capital and small letters.','প্রায় হয়ে গেছে। ছোট-বড় হাতের অক্ষর দেখো।'], linesx:['The words are right. Check where each new line starts.','লেখা ঠিক আছে। কোথায় নতুন লাইন শুরু হবে দেখো।'], differs:['Your output is different from the expected output.','তোমার আউটপুট প্রত্যাশিত আউটপুটের সাথে মিলছে না।'], cerr:['The program has an error. Fix it and check again. This does not count as a wrong answer.','প্রোগ্রামে এরর আছে। ঠিক করে আবার যাচাই করো। এটি ভুল উত্তর হিসেবে ধরা হয়নি।'],
arrived:["You've arrived",'পৌঁছে গেছ'], first:['Right first time','প্রথমবারেই সঠিক'], earned:['Earned','অর্জন'], already:['You already earned the rewards here. Practice still counts.','এখানকার পুরস্কার আগেই পেয়েছ। তবু অনুশীলন কাজে লাগবে।'], nextstop:['Next stop','পরের স্টপ'], map:['All topics','সব টপিক'], newbadge:['New badge','নতুন ব্যাজ'], doneAll:['You have finished this whole module.','তুমি পুরো মডিউলটি শেষ করেছ।'],
tHead:['Students on this device','এই ডিভাইসের স্টুডেন্ট'], tNote:['Progress is saved only in this browser on this device. A student who plays on another phone will not appear here. Ask them to press "Copy my report" on their dashboard and send it to you.','অগ্রগতি শুধু এই ডিভাইসের এই ব্রাউজারে জমা থাকে। অন্য ফোনে খেলা স্টুডেন্ট এখানে দেখা যাবে না। তাদের ড্যাশবোর্ডের "আমার রিপোর্ট কপি করো" চেপে তোমাকে পাঠাতে বলো।'], tNone:['No student has played on this device yet.','এই ডিভাইসে এখনো কেউ খেলেনি।'], detail:['Topic by topic','টপিক অনুযায়ী'], resetp:['Reset progress','অগ্রগতি মুছো'], resetAsk:['This deletes all progress of this student on this device. It cannot be undone. Type the name to confirm:','এতে এই ডিভাইসে এই স্টুডেন্টের সব অগ্রগতি মুছে যাবে। আর ফেরানো যাবে না। নিশ্চিত করতে নামটি লেখো:'], del:['Delete progress','মুছে ফেলো'], cancel:['Cancel','বাতিল'], copyr:['Copy report','রিপোর্ট কপি করো'], copied:['Report copied. Paste it in a message.','রিপোর্ট কপি হয়েছে। মেসেজে পেস্ট করো।'], nocopy:['Copying is blocked here. Select the text below and copy it.','এখানে কপি করা যাচ্ছে না। নিচের লেখাটি সিলেক্ট করে কপি করো।'], lastday:['Last played','শেষ খেলেছে'], never:['not yet','এখনো নয়'],
nosave:['This browser is not saving data, so progress will be lost when you close the page.','এই ব্রাউজার তথ্য জমা রাখছে না, তাই পেজ বন্ধ করলে অগ্রগতি হারিয়ে যাবে।'], labh:['Write any HTML and see the page at once.','যেকোনো HTML লেখো, সাথে সাথে পেজ দেখো।'], labc:['Write any C program that uses what you have learned, then run it.','যা শিখেছ তা দিয়ে যেকোনো C প্রোগ্রাম লিখে চালাও।'],
broke:['Something went wrong on this screen. Your progress is safe.','এই স্ক্রিনে একটি সমস্যা হয়েছে। তোমার অগ্রগতি ঠিক আছে।'], home:['Go to the dashboard','ড্যাশবোর্ডে যাও']
};
const T = x => Array.isArray(x) ? x[DB.lang] : x, u = k => T(U[k]);
const num = n => DB.lang ? String(n).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]) : String(n);

/* ================= content index ================= */
const Q = {}, CH = {};
for (const m of MODULES) for (const c of m.chapters) { c.key = m.id + '/' + c.id; c.mod = m; CH[c.key] = c; c.q.forEach(q => { q.key = c.key + '/' + q.id; q.ch = c; Q[q.key] = q; }); }
const mod = id => MODULES.find(m => m.id === id);
const kindOf = q => q.kind || q.t;
const worth = q => q.t === 'write' || q.t === 'code' ? 20 : 10;

/* ================= saved progress: this browser only ================= */
const KEY = 'ict-rickshaw';
let DB = {v:1, lang:1, mute:false, students:{}}, canSave = true;
function read() { try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (d && d.v === 1 && d.students) DB = {...DB, ...d}; } catch { canSave = false; } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); canSave = true; } catch { canSave = false; } }
read();
try { const old = JSON.parse(localStorage.getItem('html-rickshaw') || 'null'); if (old && !localStorage.getItem(KEY)) DB.lang = old.lang ? 1 : 0; } catch {}
const fresh = name => ({name, xp:0, coins:0, stars:{}, best:{}, solved:{}, badges:{}, streak:{last:'', n:0, best:0}, ride:null, lab:{}, seen:'', own:[], wear:{}, race:{day:'', n:0, wins:0}});
let who = ''; try { who = sessionStorage.getItem('html-rickshaw-name') || ''; } catch {}
const me = () => { const k = who.toLowerCase(), s = DB.students[k] || (DB.students[k] = adopt(fresh(who))); if (!s.own) { s.own = []; s.wear = {}; s.race = {day:'', n:0, wins:0}; } return s; };
/* the first student to come back keeps the stars and coins from the earlier version of the game */
function adopt(s) {
  if (DB.moved) return s; DB.moved = true;
  try {
    const old = JSON.parse(localStorage.getItem('html-rickshaw') || 'null');
    if (old && old.done) { s.coins = +old.taka || 0; for (const [id, n] of Object.entries(old.done)) { const c = CH['html/' + id]; if (!c || !n) continue; s.stars[c.key] = Math.min(3, n); for (const q of c.q) { s.solved[q.key] = worth(q); s.xp += worth(q); } } }
  } catch {}
  return s;
}
const day = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return day(d); };
const streakNow = s => s.streak.last === day() || s.streak.last === yesterday() ? s.streak.n : 0;
function played(s) { const t = day(); s.seen = t; if (s.streak.last === t) return; s.streak.n = s.streak.last === yesterday() ? s.streak.n + 1 : 1; s.streak.last = t; s.streak.best = Math.max(s.streak.best, s.streak.n); }

/* password = student's name + the current hour on a 12-hour clock, e.g. rafi5 between 5:00 and 5:59 */
function unlock(v) {
  const m = v.normalize('NFC').replace(/[০-৯]/g, d => '০১২৩৪৫৬৭৮৯'.indexOf(d)).trim().match(/^(\p{L}[\p{L}\p{M}\s.'\u200c\u200d-]+?)\s*(\d{1,2})$/u);
  return m && +m[2] === (new Date().getHours() % 12 || 12) ? m[1].trim().replace(/\s+/g, ' ') : '';
}

const doneIn = (s, m) => m.chapters.filter(c => s.stars[c.key]).length;
/* what to suggest next: the first unfinished topic after the one played last */
const nextCh = (s, m) => { const L = m.chapters, i = L.findIndex(c => c.key === (s.last || {})[m.id]) + 1; return [...L.slice(i), ...L.slice(0, i)].find(c => !s.stars[c.key]); };
const solvedKind = (s, ks) => Object.keys(s.solved).filter(k => Q[k] && ks.includes(kindOf(Q[k]))).length;
const has = (s, k) => !!s.stars[k];
const BADGES = [
['first', '1', ['First Step','প্রথম পদক্ষেপ'], ['Complete your first topic','প্রথম টপিক শেষ করো'], s => Object.keys(s.stars).length > 0],
['table', '<td>', ['Table Master','টেবিল মাস্টার'], ['Complete colspan, rowspan and combined tables','colspan, rowspan ও মিশ্র টেবিল শেষ করো'], s => ['colspan','rowspan','mix'].every(x => has(s, 'html/' + x))],
['html', '</>', ['HTML Hero','HTML হিরো'], ['Complete the whole HTML module','পুরো HTML মডিউল শেষ করো'], s => mod('html') && doneIn(s, mod('html')) === mod('html').chapters.length],
['cbeg', 'C', ['C Beginner','C বিগিনার'], ['Complete the C introduction','C-এর পরিচয় টপিক শেষ করো'], s => has(s, 'c/intro')],
['loop', 'for', ['Loop Master','লুপ মাস্টার'], ['Complete for, while and do-while','for, while ও do-while শেষ করো'], s => ['for','while','dowhile'].every(x => has(s, 'c/' + x))],
['chero', '{ }', ['C Explorer','C এক্সপ্লোরার'], ['Complete every C topic','C-এর সব টপিক শেষ করো'], s => mod('c') && doneIn(s, mod('c')) === mod('c').chapters.length],
['bug', 'fix', ['Bug Hunter','বাগ হান্টার'], ['Fix 10 programming errors','১০টি ভুল ঠিক করো'], s => solvedKind(s, ['bug','debug']) >= 10],
['logic', 'if', ['Logic Master','লজিক মাস্টার'], ['Solve 10 logic challenges','১০টি লজিক চ্যালেঞ্জ সমাধান করো'], s => solvedKind(s, ['logic']) >= 10],
['gold', '***', ['Golden Ride','সোনালি যাত্রা'], ['Get 3 stars in 5 topics','৫টি টপিকে ৩ তারা পাও'], s => Object.values(s.stars).filter(n => n === 3).length >= 5],
['days', '3d', ['Regular Rider','নিয়মিত যাত্রী'], ['Learn 3 days in a row','টানা ৩ দিন শেখো'], s => s.streak.best >= 3],
['race', '>>', ['Bus Beater','বাস-হারানো চালক'], ['Win 3 races against the bus','বাসের সাথে ৩টি রেস জেতো'], s => s.race && s.race.wins >= 3]];
function giveBadges(s) { const got = []; for (const b of BADGES) if (!s.badges[b[0]] && b[4](s)) { s.badges[b[0]] = day(); got.push(b); } return got; }
const medal = b => `<svg viewBox="0 0 60 60" aria-hidden="true">${[0,30,60,90,120,150].map(a => `<ellipse cx="30" cy="30" rx="29" ry="11" fill="${a % 60 ? '#d9146a' : '#ff7a1a'}" transform="rotate(${a} 30 30)"/>`).join('')}<circle cx="30" cy="30" r="20" fill="#ffd21f" stroke="#23102e" stroke-width="2.5"/><text x="30" y="35" text-anchor="middle" font-family="JetBrains Mono,monospace" font-weight="700" font-size="${b[1].length > 3 ? 11 : 14}" fill="#23102e">${esc(b[1])}</text></svg>`;
const badgeRow = (b, on) => `<li class="${on ? 'on' : 'off'}">${medal(b)}<span><b>${T(b[2])}</b><small>${T(b[3])}</small></span></li>`;
/* the teacher pops up over the right answer. Change his name and his lines here. */
const TEACHER = ['Hisham Bhaiya', 'হিশাম ভাইয়া'];
const SAYS = [["No problem! Let's look at it together.",'সমস্যা নেই! চলো একসাথে দেখি।'], ['Everyone gets this wrong at first. Read the answer below.','প্রথমে সবারই ভুল হয়। নিচের উত্তরটা পড়ো।'], ['So close! See where it went wrong.','একটুর জন্য! কোথায় ভুল হলো দেখো।'], ['Mistakes are how we learn. Try it once more.','ভুল থেকেই শেখা হয়। আরেকবার চেষ্টা করো।'], ['Look carefully. You will get it next time.','মন দিয়ে দেখো। পরের বার ঠিক পারবে।']];
const teacher = n => `<div class="sir"><svg class="him" viewBox="0 0 240 220" aria-hidden="true"><use href="#sir"/></svg><svg class="hands" viewBox="0 0 240 34" aria-hidden="true"><use href="#sirh"/></svg><p><b>${T(TEACHER)}</b>${T(SAYS[n % SAYS.length])}</p></div>`;
const praise = () => 'ok' + (1 + ((S ? S.i : R ? R.me : 0) % 4));
const stars = n => `<span class="stars" role="img" aria-label="${n}/3">${[1,2,3].map(i => `<svg class="${i <= n ? 'on' : ''}"><use href="#star"/></svg>`).join('')}</span>`;
function toast(t) { const p = document.createElement('p'); p.textContent = t; $('toast').append(p); while ($('toast').children.length > 2) $('toast').firstChild.remove(); setTimeout(() => p.remove(), 4500); }

/* ================= sound, confetti, garage ================= */
let AC;
function sound(kind) {
  if (DB.mute) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    const play = (f, at, len, type, vol) => { const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + at; o.type = type || 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol || .12, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + len + .02); };
    if (kind === 'ok') { play(660, 0, .16); play(990, .1, .28); }
    else if (kind === 'bell') { [0, .13, .26].forEach(t => { play(1870, t, .3, 'sine', .1); play(2800, t, .2, 'sine', .04); }); }  /* the rickshaw's bell */
    else if (kind === 'no') { play(260, 0, .2, 'sine', .1); play(208, .14, .28, 'sine', .1); }
    else if (kind === 'coin') { play(1200, 0, .08, 'square', .04); play(1600, .07, .25, 'square', .04); }
    else if (kind === 'win') [523, 659, 784, 1047, 784, 1047].forEach((f, i) => play(f, i * .12, .32));
  } catch {}
}
function confetti() {
  if (calm()) return; const b = document.createElement('div'); b.className = 'conf'; b.setAttribute('aria-hidden', 'true');
  b.innerHTML = Array.from({length:36}, (_, i) => `<i style="left:${Math.random() * 100}%;background:${['#ffd21f','#d9146a','#00a59b','#ff7a1a','#3b6fd6'][i % 5]};animation-delay:${(Math.random() * .7).toFixed(2)}s;animation-duration:${(1.8 + Math.random() * 1.4).toFixed(2)}s"></i>`).join('');
  document.body.append(b); setTimeout(() => b.remove(), 4200);
}
/* paint: rickshaw hood, its light side, CNG body, its light side */
const PAINT = [['classic', 0, ['Classic','আদি রং'], '#d9146a','#ff5fa0','#1fa055','#5fd48c'], ['sky', 100, ['Sky blue','আকাশি'], '#1b6fd0','#6fb2ff','#1b6fd0','#6fb2ff'], ['orange', 100, ['Orange','কমলা'], '#e2570b','#ff9a4d','#e2570b','#ff9a4d'], ['violet', 200, ['Violet','বেগুনি'], '#6b2fb3','#a873ea','#6b2fb3','#a873ea'], ['red', 200, ['Red','লাল'], '#c4161c','#ff6a62','#c4161c','#ff6a62'], ['gold', 1000, ['Gold','সোনালি'], '#c98a00','#ffe27a','#c98a00','#ffe27a']];
const DECOR = [['flag', 150, ['Bangladesh flag','বাংলাদেশের পতাকা']], ['flowers', 250, ['Flower garland','ফুলের মালা']], ['lights', 400, ['Coloured lights','রঙিন বাতি']], ['art', 600, ['Rickshaw painting','রিকশা পেইন্ট']]];
function dress() {
  const w = who ? me().wear : {}, p = PAINT.find(x => x[0] === w.paint) || PAINT[0], b = document.body.style;
  ['--hood','--hood2','--cng','--cng2'].forEach((v, i) => b.setProperty(v, p[3 + i])); DECOR.forEach(d => b.setProperty('--' + d[0], w[d[0]] ? 1 : 0));
}
const ride2 = id => `<svg viewBox="0 0 170 124" aria-hidden="true"><use href="#${id}"/></svg>`;
function garageScreen() {
  const s = me(); scene('big', {name:u('garage'), pos:.45}); topBar('back', '');
  const card = (id, cost, name, type, sw) => {
    const own = !cost || s.own.includes(id), on = type === 'paint' ? (s.wear.paint || 'classic') === id : !!s.wear[id], short = cost - s.coins;
    return `<li class="${on ? 'on' : ''}">${sw}<b>${T(name)}</b>${own ? `<button class="alt" data-wear="${id}" data-type="${type}" ${on && type === 'paint' ? 'disabled' : ''} aria-label="${T(name)}: ${u(on ? (type === 'paint' ? 'using' : 'off') : 'use')}">${u(on ? (type === 'paint' ? 'using' : 'off') : 'use')}</button>` : short > 0 ? `<span>৳${num(cost)}<small>৳${num(short)} ${u('needc')}</small></span>` : `<button data-buy="${id}" data-type="${type}" aria-label="${u('buy')} ${T(name)}, ৳${num(cost)}">${u('buy')} ৳${num(cost)}</button>`}</li>`;
  };
  const mini = (v, d) => `<svg class="sw" viewBox="0 0 170 124" aria-hidden="true" style="${v}">${`<use href="#${d}"/>`}</svg>`;
  $('view').innerHTML = `<section class="sheet"><p>${u('garaget')}</p><div class="show">${ride2('rick')}${ride2('cng')}</div><h3>${u('paint')}</h3><ul class="shop">${PAINT.map(p => card(p[0], p[1], p[2], 'paint', mini(`--hood:${p[3]};--hood2:${p[4]};--flag:0;--flowers:0;--lights:0;--art:0`, 'rick'))).join('')}</ul><h3>${u('decor')}</h3><ul class="shop">${DECOR.map(d => card(d[0], d[1], d[2], 'decor', mini(`${DECOR.map(x => `--${x[0]}:${x[0] === d[0] ? 1 : 0}`).join(';')}`, 'rick'))).join('')}</ul></section>`;
}

/* ================= race against the bus ================= */
let R = null, clock; const GOAL = 8;
const racePool = (s, m) => { const pick = L => L.flatMap(c => c.q.filter(q => q.o || q.t === 'bug').map(q => q.key)), own = pick(m.chapters.filter(c => s.stars[c.key])); return own.length >= GOAL ? own : pick(m.chapters); }; /* topics you have finished, if they give enough questions */
function raceScreen(m) {
  const s = me();
  if (R && R.mod !== m.id) R = null;
  scene('small', {mod:m.id, stop:u('race'), pos:R ? R.me / GOAL : 0}); topBar('back', m.id);
  if (!R) { $('view').innerHTML = `<section class="sheet"><h2>${u('race')}</h2><p>${u('raceq')}</p>${s.race.day === day() && s.race.n >= 3 ? `<p>${u('raced')}</p>` : ''}<div class="do"><button data-race="${m.id}">${u('racego')}</button></div></section>`; return; }
  const track = `<div class="track"><div class="lane"><b>${u('you')}</b><span id="rme" style="left:calc((100% - 82px)*${R.me / GOAL})">${ride2(m.id === 'c' ? 'cng' : 'rick')}</span></div><div class="lane"><b>${u('bus')}</b><span id="rbus" style="left:calc((100% - 82px)*${R.bus})">${ride2('busv')}</span></div></div>`;
  if (R.over) { $('view').innerHTML = `<section class="sheet end">${track}<h2>${u(R.over)}</h2>${R.over === 'won' ? (R.pay ? `<p class="big">+৳${num(R.pay)}</p>` : `<p>${u('raced')}</p>`) : `<p class="big">${num(R.me)}/${num(GOAL)}</p><p>${u('losttip')}</p>`}<div class="do"><button data-race="${m.id}">${u('raceagain')}</button><button class="alt" data-go="garage">${u('visit')}</button><button class="alt" data-go="${m.id}">${u('map')}</button></div></section>`; return; }
  const q = Q[R.q], done = R.sel !== null, ok = R.sel === (q.o ? 0 : q.a), dis = done ? 'disabled' : '';
  const b = q.o ? `${q.c ? `<pre class="code">${esc(q.c)}</pre>` : ''}<div class="opts">${R.perm.map(i => { const t = T(q.o[i]); return `<button data-ra="${i}" ${dis} class="${isMono(q, t) ? 'mono' : ''} ${done && i === 0 ? 'right' : done && i === R.sel ? 'wrong' : ''}">${esc(t)}</button>`; }).join('')}</div>` : `<div class="code lines">${q.l.map((l, i) => `<button class="mono ${done && i === q.a ? 'right' : done && i === R.sel ? 'wrong' : ''}" data-ra="${i}" ${dis}>${esc(l)}</button>`).join('')}</div>`;
  $('view').innerHTML = `<section class="sheet">${track}<p class="kind"><span>${u(kindOf(q))}</span><span>${num(R.me)}/${num(GOAL)}</span></p><h2>${esc(T(q.q))}</h2>${b}${done ? `${ok ? '' : teacher(R.n = (R.n || 0) + 1)}<div id="fb" class="${ok ? '' : 'no'}" role="status"><h3>${u(ok ? praise() : 'bad')}</h3>${!ok && q.t === 'bug' ? `<pre>${esc(q.f)}</pre>` : ''}<p>${esc(T(q.e))}</p><button id="rnext">${u('next')}</button></div>` : ''}</section>`;
}
function raceQ() { if (!R.deck.length) R.deck = shuf(racePool(me(), mod(R.mod))); let k = R.deck.pop(); if (k === R.q && R.deck.length) k = R.deck.pop(); R.q = k; R.sel = null; R.perm = Q[k].o ? shuf(Q[k].o.map((_, i) => i)) : []; }
function startRace(m) {
  R = {mod:m, me:0, bus:0, over:'', pay:0, deck:[], q:'', sel:null}; raceQ(); sound('bell'); render(true);
  clearInterval(clock); let last = Date.now();
  clock = setInterval(() => { /* the bus moves only while a question is waiting and the page is in view */
    const now = Date.now(), dt = now - last; last = now;
    if (!R || route() !== m + '-race') { clearInterval(clock); R = null; return; }
    if (R.over || R.sel !== null || document.hidden) return;
    R.bus = Math.min(1, R.bus + Math.min(dt, 1000) / (m === 'c' ? 200000 : 160000)); const b = $('rbus'); if (b) b.style.left = `calc((100% - 82px)*${R.bus})`;
    if (R.bus >= 1) endRace('lost');
  }, 250);
}
function endRace(how) {
  clearInterval(clock); R.over = how; const s = me();
  if (how === 'won') { if (s.race.day !== day()) { s.race.day = day(); s.race.n = 0; } s.race.wins++; if (s.race.n < 3) { s.race.n++; R.pay = 40; s.coins += 40; } played(s); const k = S; S = null; celebrate(); S = k; sound('win'); confetti(); } else sound('no');
  save(); render(true);
}

/* ================= running C, inside a worker that is thrown away after every run ================= */
let runnerURL;
function runC(src, inputs, opt) {
  return new Promise(done => {
    let w, t; const end = x => { clearTimeout(t); if (w) w.terminate(); done(x); };
    try {
      runnerURL = runnerURL || URL.createObjectURL(new Blob([`const R=(${CRuntime})();onmessage=e=>{const o=[];for(const i of e.data.inputs){const r=R.run(e.data.src,i,e.data.opt);o.push(r);if(r.error&&(r.error.stage==='compile'||r.error.stage==='limit'))break}postMessage(o)}`], {type:'text/javascript'}));
      w = new Worker(runnerURL);
    } catch { return end({fail:u('noworker')}); }
    t = setTimeout(() => end({fail:u('slow')}), 8000);
    w.onmessage = e => end({runs:e.data}); w.onerror = () => end({fail:u('noworker')});
    w.postMessage({src, inputs, opt:{maxSteps:1e6, ...opt}});
  });
}
const visible = s => s.replace(/\x07/g, '').replace(/\0/g, '');
function consoleHTML(R) {
  if (!R) return '';
  if (R.fail) return `<div class="con"><p class="er">${esc(R.fail)}</p></div>`;
  const r = R.runs[0], e = r.error, at = l => l ? `${u('line')} ${num(l)}: ` : '';
  const bare = e && e.stage === 'compile';
  return `<div class="con" role="status"><b class="hd"><span>${u('console')}</span><span>${u('engine')}</span></b>${bare ? '' : r.out ? `<pre>${esc(visible(r.out.length > 3000 ? r.out.slice(0, 3000) + '…' : r.out))}</pre>` : e ? '' : `<pre class="no">${u('nooutput')}</pre>`}${e ? `<p class="er">${at(e.line)}${esc(T(e.msg))}</p>` : ''}${r.warnings.map(w => `<p class="wa">${u('warn')}: ${at(w.line)}${esc(T(w.msg))}</p>`).join('')}</div>`;
}
const errLine = R => R && R.runs && R.runs[0].error ? R.runs[0].error.line : 0;
/* step-by-step view */
function stepsHTML(st) {
  if (!st) return '';
  const {src, r, i} = st, t = r.trace, x = t[i], before = i ? new Map(t[i-1].vars) : new Map();
  return `<div class="steps"><pre class="src">${src.split('\n').map((l, n) => `<span class="${n + 1 === x.line ? 'on' : ''}">${esc(l) || ' '}</span>`).join('')}</pre>
<p aria-live="polite"><b>${u('stepOf')} ${num(i + 1)}/${num(t.length)}.</b> ${x.line ? `${u('stepLine')} ${num(x.line)}. ${x.cond === undefined ? '' : u(x.cond ? 'condT' : 'condF')}` : u('stepEnd')}</p>
${x.vars.length ? `<ul class="vars">${x.vars.map(([n, v]) => `<li class="${i && before.get(n) !== v ? 'ch' : ''}"><b>${esc(n)}</b><code>${v === null ? u('empty') : esc(v)}</code></li>`).join('')}</ul>` : ''}
<div class="con"><b class="hd">${u('sofar')}</b><pre>${esc(visible(r.out.slice(0, x.out)))}</pre></div>
${t.length >= 400 && i === t.length - 1 ? `<p>${u('stepCut')}</p>` : ''}
<div class="do"><button class="alt" data-step="-1" ${i ? '' : 'disabled'}>${u('prev')}</button><button data-step="1" ${i < t.length - 1 ? '' : 'disabled'}>${u('next')}</button></div></div>`;
}

/* ================= HTML preview and checking ================= */
const pic = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" preserveAspectRatio="none" width="160" height="90"><path fill="#ffc02e" d="M0 0h160v90H0z"/><circle cx="115" cy="28" r="13" fill="#fff0a8"/><path fill="#0a6b5f" d="M0 45q40-18 80 0t80-4v14H0z"/><path fill="#1696b8" d="M0 52h160v38H0z"/><path fill="#23102e" d="M45 66q25 12 50 0l-8 11H54z"/><path fill="#d9146a" d="M69 34v32h20z"/></svg>');
const parse = h => new DOMParser().parseFromString(h, 'text/html');
const page = h => '<style>body{font:17px/1.4 Georgia,serif;margin:12px;color:#111;overflow-wrap:anywhere}td,th{padding:3px 8px}p,h1,h2,h3,ol,ul{margin-block:6px}a{pointer-events:none}</style>' + h.replace(/(<img\b[^>]*?\bsrc\s*=\s*)("[^"]*"|'[^']*'|[^\s>]+)/gi, (m, a) => a + '"' + pic + '"');
/* no scripts can run in this frame; same-origin only lets the game measure its height */
const box = (id, label) => `<div class="br"><b id="${id}t">${esc(label)}</b><iframe id="${id}" sandbox="allow-same-origin" title="${esc(label)}"></iframe></div>`;
function paint(id, label, h) {
  const f = $(id); if (!f) return;
  f.onload = () => { try { const b = f.contentDocument.body; f.style.height = Math.min(520, Math.max(64, Math.ceil(b.getBoundingClientRect().height + 26))) + 'px'; } catch { f.style.height = '200px'; } };
  f.srcdoc = page(h); const t = parse(h).title; $(id + 't').textContent = label + (t ? ': ' + t : '');
}
const VOID = /^(br|hr|img|meta|input|link)$/, SAME = {strong:'b', em:'i', del:'s', strike:'s'};
const KNOWN = 'html head title body h1 h2 h3 h4 h5 h6 p br hr b i u s strong em del strike sub sup font ol ul li a img table thead tbody tr th td center div span small big meta style link pre caption'.split(' ');
function lint(src) {
  const st = [];
  for (const m of src.replace(/<!--[\s\S]*?-->|<!doctype[^>]*>/gi, '').matchAll(/<(\/?)\s*([a-z][a-z0-9]*)\b([^<>]*)(>?)/gi)) {
    const n = m[2].toLowerCase();
    if (!m[4]) return [`The tag <${m[1]}${n} is missing its >.`, `<${m[1]}${n} ট্যাগে > নেই।`];
    if (!KNOWN.includes(n)) return [`There is no <${n}> tag. Check the spelling.`, `<${n}> নামে কোনো ট্যাগ নেই। বানান দেখো।`];
    if (/[“”„]/.test(m[3])) return ['Curly quotes found. Use the straight quote ".', 'বাঁকানো কোট পাওয়া গেছে। সোজা কোট " ব্যবহার করো।'];
    if ((m[3].match(/"/g) || []).length % 2) return [`A quote " is missing in the <${n}> tag.`, `<${n}> ট্যাগে একটি কোট " নেই।`];
    if (VOID.test(n)) { if (m[1]) return [`<${n}> has no closing tag. Remove </${n}>.`, `<${n}>-এর শেষ ট্যাগ নেই। </${n}> মুছে দাও।`]; continue; }
    if (!m[1]) { st.push(n); continue; }
    const o = st.pop();
    if (o !== n) return o ? [`</${n}> came where </${o}> was needed.`, `যেখানে </${o}> দরকার ছিল, সেখানে </${n}> এসেছে।`] : [`</${n}> has no opening tag.`, `</${n}>-এর শুরুর ট্যাগ নেই।`];
  }
  return st.length ? [`<${st.at(-1)}> is not closed.`, `<${st.at(-1)}> বন্ধ করা হয়নি।`] : null;
}
const kids = n => [...n.childNodes].filter(c => c.nodeType === 1 || c.nodeType === 3 && c.data.trim()).flatMap(c => /^(TBODY|THEAD)$/.test(c.nodeName) ? kids(c) : [c]);
const flat = s => s.replace(/\s+/g, '').toLowerCase(), tag = n => { const t = n.nodeName.toLowerCase(); return SAME[t] || t; };
const nm = n => n.nodeType === 3 ? `"${n.data.trim()}"` : `<${tag(n)}>`;
const attr = (n, k) => { const v = (n.getAttribute(k) || '').trim(); return k === 'type' ? v : flat(k === 'width' || k === 'height' ? v.replace(/px$/i, '') : v); };
function diff(g, w) {
  const G = kids(g), W = kids(w);
  for (let i = 0; i < Math.max(G.length, W.length); i++) {
    const a = G[i], b = W[i];
    if (!a) return [`${nm(b)} is extra.`, `${nm(b)} অতিরিক্ত।`];
    if (!b) return [`${nm(a)} is missing.`, `${nm(a)} নেই।`];
    if (tag(a) !== tag(b) || a.nodeType === 3 && flat(a.data) !== flat(b.data)) return [`Expected ${nm(a)} but found ${nm(b)}.`, `${nm(a)} দরকার ছিল, পাওয়া গেছে ${nm(b)}।`];
    if (a.nodeType === 1) {
      for (const x of a.attributes) if (attr(b, x.name) !== attr(a, x.name)) return [`${nm(a)} needs ${x.name}="${x.value}".`, `${nm(a)} ট্যাগে ${x.name}="${x.value}" লাগবে।`];
      for (const x of ['rowspan','colspan']) if (b.hasAttribute(x) && !a.hasAttribute(x) && b.getAttribute(x) !== '1') return [`${nm(a)} should not have ${x} here.`, `এখানে ${nm(a)} ট্যাগে ${x} লাগবে না।`];
      const d = diff(a, b); if (d) return d;
    }
  }
  return null;
}
function judge(src, goal) {
  if (!src.trim()) return ['Write some code first.', 'আগে কিছু কোড লেখো।'];
  const e = lint(src); if (e) return e;
  const a = parse(goal), b = parse(src);
  if (a.title && flat(a.title) !== flat(b.title)) return [`The title should be ${a.title}.`, `title হবে ${a.title}।`];
  return diff(a.body, b.body);
}

/* ================= code editor: coloured text sits under a see-through textarea ================= */
const span = (c, s) => `<span class="t${c}">${esc(s)}</span>`;
function paintHTML(l) {
  return l.replace(/(<!--.*?-->)|(<\/?[a-zA-Z][\w]*)|([\w-]+(?=\s*=\s*["']))|("[^"]*"|'[^']*')|([<>&]|\/>)|([^<>&"'\w]+|[\w-]+|["'])/g, (m, c, t, a, s, p) => c ? span(4, m) : t ? span(1, m) : a ? span(5, m) : s ? span(2, m) : p ? span(1, m) : esc(m));
}
const CKW = CRuntime().KEYWORDS;
function paintC(l, inC) {
  let o = '', s = l;
  if (inC.on) { const e = s.indexOf('*/'); if (e < 0) return span(4, s); o = span(4, s.slice(0, e + 2)); s = s.slice(e + 2); inC.on = false; }
  return o + s.replace(/(\/\/.*|\/\*.*?\*\/|\/\*.*$)|(^\s*#.*)|("(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?)|(\d[\w.]*)|([A-Za-z_]\w*)|([\s\S])/g, (m, c, d, q, n, w) => { if (c) { if (/^\/\*/.test(m) && !/\*\/$/.test(m)) inC.on = true; return span(4, m); } return d ? span(5, m) : q ? span(2, m) : n ? span(3, m) : w ? (CKW.has(m) ? span(1, m) : esc(m)) : esc(m); });
}
const EDS = {};
const hue = (v, lang, er) => { const st = {on:false}; return v.split('\n').map((l, i) => `<span class="ln${i + 1 === er ? ' er' : ''}">${lang === 'c' ? paintC(l, st) : paintHTML(l)}</span>`).join(''); };
function editor(id, val, lang, onEdit, o = {}) {
  EDS[id] = {lang, onEdit, er:o.er || 0, go:o.go};
  return `<div class="ed"><pre aria-hidden="true" id="${id}-p">${hue(val, lang, o.er)}</pre><textarea id="${id}" ${o.ro ? 'readonly' : ''} aria-label="${u('code')}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false">${esc(val)}</textarea></div>`;
}
const refresh = t => { const e = EDS[t.id]; if (e) { $(t.id + '-p').innerHTML = hue(t.value, e.lang, e.er); } };
function insert(t, s) { t.focus(); let ok = false; try { ok = document.execCommand('insertText', false, s); } catch {} if (!ok) { t.setRangeText(s, t.selectionStart, t.selectionEnd, 'end'); t.dispatchEvent(new Event('input', {bubbles:true})); } }
const indentAt = t => { const a = t.value.lastIndexOf('\n', t.selectionStart - 1) + 1; return t.value.slice(a, t.selectionStart).match(/^[ \t]*/)[0]; };
function snippet(t, s) {
  if (s === '||') return insert(t, s);
  s = s.replace(/\n/g, '\n' + indentAt(t)); let at = s.indexOf('|'); /* | marks where the cursor goes */
  if (at < 0) at = /^<[^>]+><\//.test(s) && !/""/.test(s) ? s.indexOf('</') : /""/.test(s) ? s.indexOf('""') + 1 : s.length; else s = s.replace('|', '');
  const p = t.selectionStart; insert(t, s); t.setSelectionRange(p + at, p + at);
}
const BASIC = {html:['<','>','/','"','='], c:['{','}','(',')',';','"',"'",'&','%']};
function keyLabel(k) {
  if (k === '||') return k; const s = k.replace('|', '');
  if (!k.includes('\n')) return s.trim();
  const m = s.match(/^\s*(#include <stdio\.h>|int main\(\)|else if|else|for|while|do|if)/); return m ? m[1] + (m[1] === 'do' ? ' while' : '') + (/^(for|while|if|else if)$/.test(m[1]) ? ' ( )' : '') : s.trim();
}
const keysHTML = (lang, list) => `<div class="keys" role="group">${[...new Set([...BASIC[lang], ...(list || [])])].map(k => `<button data-k="${esc(k)}">${esc(keyLabel(k))}</button>`).join('')}</div>`;

/* ================= screens ================= */
let S = null;          /* the ride: which questions, where you are */
let P = 0;             /* page of the lesson */
let X = {};            /* the example or practice editor on screen: code, input, result, steps */
let seq = 0;           /* so that an old run cannot write over a new screen */
const go = h => { if (location.hash.slice(1) === h) render(true); else location.hash = h; };
const route = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; } };
const btn = (id, k, c = '', x = '') => `<button id="${id}" class="${c}" ${x}>${u(k)}</button>`;

function scene(kind, o = {}) {
  const c = o.mod === 'c'; document.body.dataset.mod = c ? 'c' : 'html';
  $('bg').setAttribute('href', c ? '#dark' : '#day'); $('car').setAttribute('href', c ? '#cng' : '#rick');
  $('scene').classList.toggle('play', kind === 'small');
  $('name').textContent = o.name || ''; $('stop').hidden = !o.stop; $('stopn').textContent = o.stop || '';
  const w = kind === 'small' ? 108 : 138, room = o.stop ? w + 100 : w + 24, r = $('ride'), left = `calc(12px + (100% - ${room}px)*${Math.min(1, o.pos || 0).toFixed(3)})`;
  if (r.style.left !== left) { r.style.left = left; $('scene').classList.add('go'); clearTimeout(r.t); r.t = setTimeout(() => $('scene').classList.remove('go'), 1100); }
}
function topBar(label, target) { topBar.last = () => topBar(label, target); const b = $('back'); b.style.visibility = label ? '' : 'hidden'; b.textContent = label ? u(label) : ''; b.dataset.go = target || ''; $('lang').textContent = DB.lang ? 'EN' : 'বাং'; $('lang').setAttribute('aria-label', u('other')); $('snd').setAttribute('aria-label', u(DB.mute ? 'sndOn' : 'sndOff')); $('snd').classList.toggle('mute', DB.mute); $('fare').hidden = !who; if (who) $('fare').textContent = '৳ ' + num(me().coins); }

function render(top) {
  seq++;
  document.documentElement.lang = DB.lang ? 'bn' : 'en';
  try { dress(); draw(); } catch (e) { console.error(e); $('view').innerHTML = `<section class="sheet"><h2>${u('broke')}</h2><div class="do"><button data-go="">${u('home')}</button></div></section>`; S = null; if (who) { me().ride = null; save(); } }
  if (top) scrollTo(0, 0);
}
function draw() {
  if (!who) return lockScreen();
  const h = route(), s = me();
  if (h === 'play') { if (!S && s.ride) S = revive(s.ride); if (S) return S.view === 'end' ? endScreen() : playScreen(); }
  if (h === 'teacher') return teacherScreen();
  if (h === 'garage') return garageScreen();
  const m = mod(h); if (m) return routeScreen(m);
  const i = h.indexOf('-'), m2 = i > 0 && mod(h.slice(0, i)), rest = h.slice(i + 1);
  if (m2 && rest === 'lab') return labScreen(m2);
  if (m2 && rest === 'race') return raceScreen(m2);
  const c = m2 && CH[m2.id + '/' + rest];
  if (c) return learnScreen(c);
  dashScreen();
}
function lockScreen() {
  scene('big', {name:'HTML Rickshaw'}); topBar();
  $('view').innerHTML = `<form id="lf" class="sheet"><label for="pw">${u('pw')}</label><input id="pw" class="box dots" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go"><p id="lerr" class="bad" role="alert" hidden>${u('wrongpw')}</p><div class="do"><button id="open" type="submit">${u('open')}</button><button id="eye" type="button" class="alt">${u('eye')}</button></div></form>`;
}
const bar = p => `<div class="bar" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const rideCh = s => s.ride && s.ride.view === 'play' ? s.ride : null;
function contBtn(s, m) {
  const r = rideCh(s);
  if (r && r.mod === m.id) return `<button data-go="play">${u('cont')}: ${r.ch ? T(CH[r.ch].name) : u('mixn')}</button>`;
  const n = nextCh(s, m), d = doneIn(s, m);
  return n ? `<button data-go="${m.id}-${n.id}">${d ? `${u('cont')}: ${T(n.name)}` : u('start')}</button>` : `<button data-mix="${m.id}">${u('mix')}</button>`;
}
const howHTML = () => `<section class="sheet how"><h2>${u('how')}</h2><ol><li>${u('how1')}</li><li>${u('how2')}</li><li>${u('how3')}</li><li>${u('how4')}</li></ol><button id="gotit">${u('gotit')}</button></section>`;
function dashScreen() {
  const s = me(), all = MODULES.reduce((n, m) => n + m.chapters.length, 0), dn = MODULES.reduce((n, m) => n + doneIn(s, m), 0);
  scene('big', {name:`${u('hi')}, ${s.name}`, pos:dn / all}); topBar();
  $('view').innerHTML = `${canSave ? '' : `<p>${u('nosave')}</p>`}
<dl class="nums"><div><dt>${u('xp')}</dt><dd>${num(s.xp)}</dd></div><div><dt>${u('coins')}</dt><dd>৳${num(s.coins)}</dd></div><div><dt>${u('streak')}</dt><dd>${num(streakNow(s))}</dd></div><div><dt>${u('overall')}</dt><dd>${num(pct(dn, all))}%</dd></div></dl>
${s.guide ? '' : howHTML()}<div class="mods">${MODULES.map(m => { const d = doneIn(s, m), c = m.id === 'c'; return `<article class="mod" data-m="${m.id}"><div class="art" aria-hidden="true"><svg class="bg"><use href="${c ? '#dark' : '#day'}"/></svg><svg class="v"><use href="${c ? '#cng' : '#rick'}"/></svg></div><div class="in"><h2>${T(m.name)}</h2><p>${T(m.about)}</p><div class="cap"><span>${num(d)}/${num(m.chapters.length)} ${u('chapters')}</span><span>${num(pct(d, m.chapters.length))}%</span></div>${bar(pct(d, m.chapters.length))}<div class="do">${contBtn(s, m)}<button class="alt" data-go="${m.id}">${u('all')}</button></div></div></article>`; }).join('')}</div>
<section class="gar"><div class="show">${ride2('rick')}${ride2('cng')}</div><div><h2>${u('garage')}</h2><p>${u('garaged')}</p><button data-go="garage">${u('visit')}</button></div></section>
<h2 class="h">${u('badges')} ${num(Object.keys(s.badges).length)}/${num(BADGES.length)}</h2><ul class="badges">${BADGES.map(b => badgeRow(b, s.badges[b[0]])).join('')}</ul>
<div class="foot"><button class="ghost" id="how">${u('how')}</button><button class="ghost" data-report="${esc(who.toLowerCase())}">${u('report')}</button><button class="ghost" data-go="teacher">${u('teacher')}</button><button class="ghost" id="out">${u('out')}</button></div><div id="rep"></div>`;
}
function routeScreen(m) {
  const s = me(), n = nextCh(s, m);
  scene('big', {mod:m.id, name:T(m.name), pos:doneIn(s, m) / m.chapters.length, stop:T(m.chapters.at(-1).place)}); topBar('back', '');
  $('view').innerHTML = `<p id="lead">${T(m.about)}</p><div class="do">${contBtn(s, m)}${n ? `<button class="alt" data-mix="${m.id}">${u('mix')}</button>` : ''}<button class="alt" data-go="${m.id}-race">${u('race')}</button><button class="alt" data-go="${m.id}-lab">${u('lab')}</button></div><h2 class="h">${u('all')}</h2><p>${u('pick')}</p>
<ol id="route">${m.chapters.map((c, i) => { const st = s.stars[c.key] || 0, b = s.best[c.key]; return `<li class="${st ? 'done' : c === n ? 'next' : ''}"><button data-go="${m.id}-${c.id}"><span class="n">${num(i + 1)}</span><span>${T(c.name)}<small>${T(c.place)}, ${num(c.q.length)} ${u('questions')}${b ? `, ${u('best')} ${num(b)}%` : ''}</small></span>${stars(st)}</button></li>`; }).join('')}</ol>
<details><summary>${u('notes')}</summary><dl class="notes">${m.notes.map(x => `<div><dt><code>${esc(x[0])}</code></dt><dd>${esc(T(x[1]))}</dd></div>`).join('')}</dl></details>${m.kind === 'c' ? `<details><summary>${u('aboutC')}</summary><p>${u('aboutCt')}</p></details>` : ''}`;
}

/* ---- a small workbench used by lessons, free practice and coding questions ---- */
function bench(id, o) { /* o: lang, code, input, keys, reset */
  if (X.id !== id) X = {id, lang:o.lang, code:o.code, base:o.base === undefined ? o.code : o.base, input:o.input || '', keep:o.keep};
  const c = o.lang === 'c';
  const edit = v => { X.code = v; if (o.keep) o.keep(X); if (!c) paint('py', u('yours'), v); };
  return (c ? '' : box('py', u('yours'))) + keysHTML(o.lang, o.keys) + editor('ta', X.code, o.lang, edit, {er:errLine(X.res), go:c ? 'run' : ''}) +
    (c && (o.input !== undefined) ? `<p class="lab"><label for="inp">${u('input')}</label></p><textarea id="inp" class="box" rows="2" spellcheck="false" aria-describedby="inph">${esc(X.input)}</textarea><p class="note" id="inph">${u('inputHelp')}</p>` : '') +
    `<div class="do">${c ? btn('run', 'run') + btn('step', 'step', 'alt') : ''}${btn('reset', 'reset', 'alt')}</div><div id="res">${c ? resHTML() : ''}</div>`;
}
const resHTML = () => X.busy ? `<div class="con"><pre class="no">${u('running')}</pre></div>` : X.steps ? stepsHTML(X.steps) : consoleHTML(X.res);
function showRes() { const r = $('res'); if (!r) return; r.innerHTML = resHTML(); const t = $('ta'); if (t && EDS.ta) { EDS.ta.er = X.busy ? 0 : errLine(X.res); refresh(t); } }
async function run(trace) {
  const x = X, my = seq; x.steps = null; x.busy = true; showRes();
  const src = x.code, R = await runC(src, [x.input], {trace});
  if (X !== x) return; x.busy = false; x.res = R;
  if (trace && R.runs && R.runs[0].ok && R.runs[0].trace.length) x.steps = {src, r:R.runs[0], i:0};
  if (my === seq || $('res')) showRes();
}
function learnScreen(c) {
  const s = me(), m = c.mod, n = c.teach.length + 1, r = rideCh(s);
  if (X.ch !== c.key) { P = 0; X = {}; } P = Math.min(P, n - 1);
  scene('small', {mod:m.id, stop:T(c.place), pos:0}); topBar('back', m.id);
  const pager = `<nav class="pager"><button class="alt" data-p="${P - 1}" ${P ? '' : 'disabled'}>${u('prev')}</button><span>${num(P + 1)}/${num(n)}</span>${P < n - 1 ? `<button data-p="${P + 1}">${u('next')}</button>` : '<span></span>'}</nav>`;
  let body;
  if (P < n - 1) {
    const t = c.teach[P];
    body = `<h2>${esc(T(t.h))}</h2><p>${esc(T(t.p))}</p>${t.syn ? `<h3>${u('syntax')}</h3><pre class="code">${esc(t.syn)}</pre>` : ''}${t.eg ? `<h3>${u('example')}</h3><p>${u('tryit')}</p>${bench(c.key + P, {lang:m.kind, code:t.eg, input:t.in, keys:c.tags || c.keys})}` : ''}`;
  } else {
    const same = r && r.ch === c.key;
    body = `<h2>${u('oops')}</h2><ul class="oops">${c.wrong.map(([a, b, y]) => `<li><p class="lab">${u('notx')}</p><pre class="w">${esc(a)}</pre><p class="lab">${u('isok')}</p><pre class="g">${esc(b)}</pre><p>${esc(T(y))}</p></li>`).join('')}</ul><div class="do">${same ? `<button data-go="play">${u('resume')}</button><button class="alt" data-ride="${c.key}">${u('restart')}</button>` : `<button data-ride="${c.key}">${u('prac')}</button>`}</div>`;
  }
  $('view').innerHTML = `<section class="sheet"><p class="kind"><span>${u('learn')}: ${T(c.name)}</span></p>${P < n - 1 ? `<button class="skip" data-ride="${c.key}">${u('skip')}</button>` : ''}${body}${pager}</section>`;
  X.ch = c.key;
  if (P < n - 1 && c.teach[P].eg) { if (m.kind === 'c') { if (!X.res && !X.busy) run(); } else paint('py', u('yours'), X.code); }
}
const LAB = {html:'<h1>My page</h1>\n<p>Write here</p>', c:'#include <stdio.h>\n\nint main() {\n    int a;\n    scanf("%d", &a);\n    printf("You typed %d", a);\n    return 0;\n}'};
function labScreen(m) {
  const s = me(), L = s.lab[m.id] || {code:LAB[m.kind], input:'5'}, c = m.kind === 'c';
  scene('small', {mod:m.id, stop:u('lab'), pos:.4}); topBar('back', m.id);
  const keep = x => { s.lab[m.id] = {code:x.code, input:x.input}; save(); };
  const keys = c ? ['#include <stdio.h>\n','int main() {\n    |\n    return 0;\n}','int |;','printf("|");','scanf("%d", &|);','if (|) {\n    \n}','else {\n    |\n}','for (i = 1; i <= |; i++) {\n    \n}','while (|) {\n    \n}','do {\n    |\n} while ();'] : ['<h1></h1>','<p></p>','<b></b>','<br>','<ul></ul>','<ol></ol>','<li></li>','<a href=""></a>','<img src="">','<table border="1"></table>','<tr></tr>','<th></th>','<td></td>'];
  $('view').innerHTML = `<section class="sheet"><h2>${u('lab')}: ${T(m.name)}</h2><p>${u(c ? 'labc' : 'labh')}</p>${bench('lab-' + m.id, {lang:m.kind, code:L.code, base:LAB[m.kind], input:c ? L.input : undefined, keys, keep})}${c ? `<details><summary>${u('aboutC')}</summary><p>${u('aboutCt')}</p></details>` : ''}</section>`;
  if (!c) paint('py', u('yours'), X.code);
}

/* ================= the ride ================= */
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cur = () => Q[S.queue[S.i]];
function begin(ch, m) {
  const list = ch ? CH[ch].q.map(q => q.key) : shuf(mod(m).chapters.flatMap(c => c.q.map(q => q.key))).slice(0, 10);
  if (ch) { const s = me(), c = CH[ch]; s.last = {...s.last, [c.mod.id]:ch}; }
  S = {v:1, view:'play', mod:ch ? CH[ch].mod.id : m, ch:ch || '', queue:list, n:list.length, i:0, right:0, miss:0, run:0, xp:0, coins:0, shown:{}}; setup(); keepRide(); go('play');
}
function revive(r) { /* a saved ride may point at questions that were edited since */
  if (!r || r.v !== 1 || !r.queue.every(k => Q[k]) || r.ch && !CH[r.ch]) { me().ride = null; return null; }
  return JSON.parse(JSON.stringify(r));
}
function keepRide() { if (!who || !S) return; me().ride = S.view === 'play' ? S : null; save(); }
const blocks = q => [...q.b, ...(q.x || [])];
function setup() {
  const q = cur(); X = {};
  Object.assign(S, {st:'ask', retry:S.i >= S.n, missed:false, tries:0, fails:0, auto:false, tip:null, help:false, sel:null, pick:[], gone:[], results:null, gain:null,
    in:q.t === 'write' || q.t === 'code' ? q.s : q.a && q.a.map ? q.a.map(() => '') : '',
    perm:q.o ? shuf(q.o.map((_, i) => i)) : q.t === 'order' ? shuf(blocks(q).map((_, i) => i)) : []});
}
/* each question pays once. A better answer later pays only the difference. */
function award(q) {
  const s = me(), full = worth(q), now = S.missed || S.retry || S.help ? full / 2 : full, had = s.solved[q.key] || 0, more = Math.max(0, now - had), bonus = !had && now === full ? 2 * Math.min(S.run - 1, 5) : 0;
  if (more) { s.solved[q.key] = now; s.xp += more; s.coins += more + bonus; S.xp += more; S.coins += more + bonus; }
  played(s); S.gain = [more, more ? more + bonus : 0];
}
function celebrate() { const g = giveBadges(me()); for (const b of g) toast(`${u('newbadge')}: ${T(b[2])}`); if (S) S.badges = [...(S.badges || []), ...g.map(b => b[0])]; }
function miss() { if (!S.missed && !S.retry) S.miss++; S.missed = true; S.run = 0; }
function settle(ok) {
  const q = cur(); S.st = ok ? 'ok' : 'bad'; S.tip = null; sound(ok ? (S.run >= 2 && !S.missed && !S.retry ? 'bell' : 'ok') : 'no');
  if (ok) { S.right++; if (!S.missed && !S.retry && !S.help) S.run++; award(q); celebrate(); }
  else {
    miss(); const hard = q.t === 'write' || q.t === 'code';
    if (hard && S.shown[q.key]) S.right++;                 /* after two looks at the solution, move on without a reward */
    else { S.shown[q.key] = 1; S.queue.push(q.key); }
  }
  S.back = !ok && S.queue.lastIndexOf(q.key) > S.i;
  keepRide(); render(); (document.querySelector('.sir') || $('fb'))?.scrollIntoView({block:ok ? 'nearest' : 'start', behavior:calm() ? 'auto' : 'smooth'}); (($('again') || $('next')))?.focus({preventScroll:true});
}
/* try the same question again right away: its later copy is taken out of the queue */
function again() {
  const k = cur().key, mine = S.in, hard = /^(write|code)$/.test(cur().t), j = S.queue.lastIndexOf(k), queued = S.back;
  if (queued && j > S.i) { S.queue.splice(j, 1); delete S.shown[k]; } else S.right--;
  setup(); S.missed = true; S.back = false; if (hard) S.in = mine; keepRide(); render(true);
  (document.querySelector('.opts button, .lines button, #f0, .tray button') || $('ta'))?.focus({preventScroll:true});
}
function next() {
  S.i++;
  if (S.i < S.queue.length) { setup(); keepRide(); return render(true); }
  const s = me(); S.view = 'end'; S.score = pct(S.n - S.miss, S.n); S.got = S.miss === 0 ? 3 : S.miss <= Math.max(2, Math.round(S.n * .2)) ? 2 : 1;
  if (S.ch) {
    const old = s.stars[S.ch] || 0, c = old ? 0 : 50, x = old ? 0 : 30, up = Math.max(0, S.got - old) * 10;
    s.stars[S.ch] = Math.max(old, S.got); s.best[S.ch] = Math.max(s.best[S.ch] || 0, S.score); s.coins += c + up; s.xp += x; S.coins += c + up; S.xp += x;
  }
  played(s); celebrate(); keepRide(); sound('win'); render(true); confetti();
}
const fine = (q, i) => { const v = S.in[i].trim(), a = [].concat(q.a[i]); return q.ch.mod.kind === 'c' ? a.some(x => x.replace(/\s/g, '') === v.replace(/\s/g, '')) : a.includes(v.toLowerCase()); };
const solution = q => q.o ? T(q.o[0]) : q.t === 'fill' ? q.a.reduce((c, a) => c.replace('___', () => [].concat(a)[0]), q.c) : q.t === 'order' ? q.b.map(T).join('\n') : q.t === 'bug' ? q.f : q.g;
const isMono = (q, s) => q.t === 'predict' || /[<>="._%\\/;{}()&|+]/.test(s) && !/[\u0980-\u09ff]/.test(s) && !/\s\w+\s\w+\s/.test(s);

function playScreen() {
  const q = cur(), m = q.ch.mod, done = S.st !== 'ask', ok = S.st === 'ok', dis = done ? 'disabled' : '';
  scene('small', {mod:m.id, stop:S.ch ? T(CH[S.ch].place) : u('mixn'), pos:S.right / S.n}); topBar('leave', S.mod);
  let b = '';
  if (q.o) b = `${q.c ? `<pre class="code">${esc(q.c)}</pre>` : ''}<div class="opts">${S.perm.map(i => { const t = T(q.o[i]), g = S.gone.includes(i); return `<button data-o="${i}" ${dis || (g ? 'disabled' : '')} class="${isMono(q, t) ? 'mono' : ''} ${g ? 'gone' : ''} ${done && i === 0 ? 'right' : done && i === S.sel ? 'wrong' : ''}">${esc(t)}</button>`; }).join('')}</div>`;
  else if (q.t === 'fill') { let k = 0; b = `<div class="code">${esc(q.c).replace(/___/g, () => { const i = k++, w = Math.max(...[].concat(q.a[i]).map(x => x.length)); return `<input id="f${i}" data-f="${i}" ${dis} value="${esc(S.in[i])}" style="width:${w + 4}ch" aria-label="${u('fill')} ${num(i + 1)}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" class="${done ? (fine(q, i) ? 'right' : 'wrong') : ''}">`; })}</div>`; }
  else if (q.t === 'order') { const A = blocks(q); b = `<div class="code build">${S.pick.length ? S.pick.map((i, p) => `<button class="mono" data-r="${p}" ${dis}>${esc(T(A[i]))}</button>`).join('') : `<span>${u('tap')}</span>`}</div>${done ? '' : `<div class="tray">${S.perm.map(i => `<button class="mono ${S.pick.includes(i) ? 'used' : ''}" data-b="${i}">${esc(T(A[i]))}</button>`).join('')}</div>`}`; }
  else if (q.t === 'bug') b = `<div class="code lines">${q.l.map((l, i) => { const g = S.gone.includes(i); return `<button class="mono ${g ? 'gone' : ''} ${done && i === q.a ? 'right' : done && i === S.sel ? 'wrong' : ''}" data-l="${i}" ${dis || (g ? 'disabled' : '')}>${esc(l)}</button>`; }).join('')}</div>`;
  else if (q.t === 'write') b = `<div class="duo">${box('pg', u('goal'))}${box('py', u('yours'))}</div>${done ? '' : keysHTML('html', q.ch.tags)}${editor('ta', S.in, 'html', v => { S.in = v; paint('py', u('yours'), v); }, {ro:done})}`;
  else if (q.t === 'code') b = codeTask(q, done);
  const last = S.ch && q === CH[S.ch].q.at(-1), hard = q.t === 'write' || q.t === 'code';
  const acts = done ? '' : `<div class="do">${q.t === 'code' ? btn('check', 'check') + btn('run', 'run', 'alt') : q.o || q.t === 'bug' ? '' : btn('check', 'check')}${q.t === 'order' ? btn('clear', 'clear', 'alt') : ''}${btn('hint', 'hint', 'alt')}${hard ? btn('reset', 'reset', 'alt') : ''}${hard && S.tries ? btn('show', 'show', 'alt') : ''}</div>`;
  let fb = '';
  if (done) {
    const code = !(ok && q.t !== 'bug') && !(q.o);
    fb = `${ok ? '' : teacher(S.i + S.queue.length)}<div id="fb" class="${ok ? '' : 'no'}" role="status"><h3>${u(ok ? praise() : hard ? 'answer' : 'bad')}</h3>${ok && S.run >= 3 && !S.missed && !S.retry ? `<p class="combo">${num(S.run)}${DB.lang ? '' : ' '}${u('row')}</p>` : ''}${S.auto && !ok ? `<p>${u('auto')}</p>` : ''}${code ? `<pre>${esc(solution(q))}</pre>` : ''}<p>${esc(T(q.e))}</p>${ok ? (S.gain[0] ? `<p class="gain">+${num(S.gain[0])} XP, +৳${num(S.gain[1])}</p>` : '') : S.back ? `<p>${u(hard ? 'seen' : 'back1')}</p>` : ''}<div class="do">${ok ? '' : btn('again', 'again1')}${btn('next', 'next', ok ? '' : 'alt')}</div></div>`;
  } else if (S.tip) fb = `<div id="fb" class="${S.tip.hint ? 'tip' : 'no'}" role="status"><h3>${u(S.tip.hint ? 'hint' : 'nearly')}</h3><p>${esc(T(S.tip.msg))}</p>${S.tip.more ? `<p>${u('hint')}: ${esc(T(S.tip.more))}</p>` : ''}${!S.tip.hint && !S.tip.soft ? `<p>${u('left')}: ${num(3 - S.fails)}</p>` : ''}</div>`;
  $('view').innerHTML = `<section class="sheet"><div class="prog"><i style="width:${pct(S.right, S.n)}%"></i></div><p class="kind"><span>${u(kindOf(q))}</span><span>${last ? u('challenge') + ', ' : ''}${u('ofq')} ${num(S.i + 1)}/${num(S.queue.length)}</span></p><h2>${esc(T(q.q))}</h2>${b}${q.t === 'code' ? '' : acts}${fb}${q.t === 'code' ? '' : ''}</section>`;
  if (q.t === 'write') { paint('pg', u('goal'), q.g); paint('py', u('yours'), S.in); }
  function codeTask(q, done) {
    const [i, o] = q.tests[0], reads = q.tests.some(t => t[0]);
    if (X.id !== q.key) X = {id:q.key, lang:'c', code:S.in, base:q.s, input:i};
    const rs = S.results;
    return `<div class="duo">${reads ? `<div class="con"><b class="hd">${u('tin')}</b><pre>${esc(i)}</pre></div>` : ''}<div class="con"><b class="hd">${u('goal')}</b><pre>${esc(o)}</pre></div></div>
${done ? '' : keysHTML('c', q.ch.keys)}${editor('ta', S.in, 'c', v => { S.in = X.code = v; }, {ro:done, er:rs && rs.err ? rs.err : errLine(X.res), go:'check'})}
${reads && !done ? `<p class="lab"><label for="inp">${u('input')}</label></p><textarea id="inp" class="box" rows="1" spellcheck="false">${esc(X.input)}</textarea>` : ''}
<div class="do">${done ? '' : btn('check', 'check') + btn('run', 'run', 'alt') + btn('step', 'step', 'alt') + btn('hint', 'hint', 'alt') + btn('reset', 'reset', 'alt') + (S.tries ? btn('show', 'show', 'alt') : '')}</div>
<div id="res">${resHTML()}</div>${rs && rs.list ? testsHTML(rs.list) : ''}`;
  }
}
const testsHTML = L => `<p class="lab">${u('tests')}: ${num(L.filter(x => x.ok).length)}/${num(L.length)} ${u('passed')}</p><ul class="tests">${L.map(x => `<li class="${x.ok ? 'y' : 'x'}"><b>${x.ok ? '✓' : '✗'}</b>${x.in ? `<span>${u('tin')} <pre>${esc(x.in)}</pre></span>` : ''}<span>${u('texp')} <pre>${esc(x.want)}</pre></span>${x.ok ? '' : `<span>${u('tgot')} <pre>${esc(x.got || u('nooutput'))}</pre></span>`}</li>`).join('')}</ul>`;
const words = s => s.trim().split(/\s+/).join(' ');
const trimLines = s => s.split('\n').map(l => l.trimEnd()).join('\n').trim();
async function checkCode(q) {
  const x = X, my = seq; x.steps = null; x.res = null; x.busy = true; S.results = null; showRes();
  const R = await runC(S.in, q.tests.map(t => t[0]));
  if (X !== x || my !== seq) return; x.busy = false; S.tries++;
  if (R.fail) { x.res = R; S.tip = null; return render(); }
  const bad = R.runs.find(r => r.error);
  if (bad && bad.error.stage === 'compile') { x.res = {runs:[bad]}; S.tip = {msg:U.cerr, soft:1}; if (S.tries >= 6) { S.auto = true; miss(); return settle(false); } keepRide(); render(); return $('res').scrollIntoView({block:'nearest'}); }
  const list = q.tests.map(([i, o], n) => { const r = R.runs[n]; return r ? {in:i, want:o, got:visible(r.out).slice(0, 400), ok:!r.error && (q.lines ? trimLines(r.out) === trimLines(o) : words(r.out) === words(o)), err:r.error} : {in:i, want:o, got:'', ok:false}; });
  const f = list.find(t => !t.ok);
  const clean = S.in.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, ''), nd = (q.need || []).find(([p]) => !p.test(clean));
  if (!f && !nd) { S.results = {list}; return settle(true); }
  S.results = {list, err:f && f.err ? f.err.line : 0};
  if (f && f.err) x.res = {runs:[R.runs[list.indexOf(f)]]};
  const g = f ? words(f.got) : '', w = f ? words(f.want) : '';
  S.tip = {msg:!f ? nd[1] : f.err ? f.err.msg : g.toLowerCase() === w.toLowerCase() ? (g === w ? U.linesx : U.caps) : g !== w && g.includes(w) && w.length ? U.extra : U.differs};
  S.fails++; miss(); if (S.fails >= 3) { S.auto = true; return settle(false); } if (S.fails === 2) S.tip.more = q.h; sound('no');
  keepRide(); render(); $('fb').scrollIntoView({block:'nearest', behavior:calm() ? 'auto' : 'smooth'});
}
function check() {
  const q = cur();
  if (q.t === 'code') { if (!X.busy) checkCode(q); return; }
  if (q.t === 'fill') { const e = S.in.findIndex(x => !x.trim()); if (e >= 0) return $('f' + e).focus(); return settle(q.a.every((_, i) => fine(q, i))); }
  if (q.t === 'order') { if (!S.pick.length) return; const A = blocks(q), t = S.pick.map(i => A[i]).join(''); return settle([q.b.join(''), ...(q.alt || [])].includes(t)); }
  if (q.t === 'write') { const d = judge(S.in, q.g); if (!d) return settle(true); S.tries++; S.fails++; miss(); if (S.fails >= 3) { S.auto = true; return settle(false); } S.tip = {msg:d}; sound('no'); keepRide(); render(); $('fb').scrollIntoView({block:'nearest'}); }
}
function hint() {
  const q = cur(); S.help = true; let msg;
  if (q.o) { if (S.gone.length < 2) S.gone = shuf(q.o.map((_, i) => i).filter(i => i)).slice(0, Math.max(1, q.o.length - 2)); msg = ['Two wrong answers are crossed out.', 'দুটি ভুল উত্তর কেটে দেওয়া হলো।']; }
  else if (q.t === 'bug') { if (!S.gone.length) S.gone = shuf(q.l.map((_, i) => i).filter(i => i !== q.a)).slice(0, Math.floor(q.l.length / 2)); msg = ['The crossed lines are correct. Look at the others.', 'কাটা লাইনগুলো ঠিক আছে। বাকিগুলো দেখো।']; }
  else if (q.t === 'fill') { const L = q.a.map((a, i) => { const x = [].concat(a)[0]; return x.length > 1 ? x[0] + '_'.repeat(x.length - 1) : x; }).join('   '); msg = [`The blanks start like this: ${L}`, `শূন্যস্থানগুলো শুরু হয় এভাবে: ${L}`]; }
  else if (q.t === 'order') { const A = blocks(q); let k = 0; while (k < S.pick.length && A[S.pick[k]] === q.b[k]) k++; S.pick = S.pick.slice(0, k); if (k < q.b.length) S.pick.push(A.findIndex((x, i) => x === q.b[k] && !S.pick.includes(i))); msg = ['The next right block has been placed for you.', 'পরের সঠিক ব্লকটি বসিয়ে দেওয়া হলো।']; }
  else if (q.t === 'write') { const d = judge(S.in, q.g); msg = d || ['It looks right. Press Check.', 'ঠিকই মনে হচ্ছে। যাচাই করো চাপো।']; }
  else msg = q.h;
  S.tip = {hint:1, msg}; keepRide(); render(); $('fb').scrollIntoView({block:'nearest'});
}
function endScreen() {
  const m = mod(S.mod), c = S.ch && CH[S.ch], i = c ? m.chapters.indexOf(c) : -1, n = c && m.chapters[i + 1], s = me(), nb = BADGES.filter(b => (S.badges || []).includes(b[0]));
  scene('small', {mod:m.id, stop:c ? T(c.place) : u('mixn'), pos:1}); topBar('back', S.mod);
  $('view').innerHTML = `<section class="sheet end">${stars(S.got)}<h2>${u('arrived')}: ${c ? T(c.name) : u('mixn')}</h2><p class="big">+${num(S.xp)} XP &nbsp; +৳${num(S.coins)}</p>${S.xp || S.coins ? '' : `<p>${u('already')}</p>`}<p>${u('first')}: ${num(S.n - S.miss)}/${num(S.n)}</p>${nb.length ? `<ul class="badges">${nb.map(b => badgeRow(b, 1)).join('')}</ul>` : ''}${doneIn(s, m) === m.chapters.length ? `<p>${u('doneAll')}</p>` : ''}<div class="do">${n ? `<button data-go="${m.id}-${n.id}">${u('nextstop')}: ${T(n.place)}</button>` : ''}<button class="alt" ${c ? `data-ride="${c.key}"` : `data-mix="${m.id}"`}>${u('again')}</button><button class="alt" data-go="garage">${u('visit')}</button><button class="alt" data-go="${m.id}">${u('map')}</button></div></section>`;
}

/* ================= teacher page and report ================= */
function reportText(s) {
  const L = ['ICT progress report', `Student: ${s.name}`, `Date: ${day()}`, `XP ${s.xp}, coins ${s.coins}, day streak ${streakNow(s)}, badges ${Object.keys(s.badges).length}/${BADGES.length}`];
  for (const m of MODULES) { L.push('', `${m.name[0]}: ${doneIn(s, m)}/${m.chapters.length} (${pct(doneIn(s, m), m.chapters.length)}%)`); m.chapters.forEach((c, i) => { if (s.stars[c.key]) L.push(`${i + 1}. ${c.name[0]}: ${s.stars[c.key]}/3 stars${s.best[c.key] ? `, best ${s.best[c.key]}%` : ''}`); }); }
  return L.join('\n');
}
async function copyReport(k) {
  const s = DB.students[k]; if (!s) return; const t = reportText(s);
  try { await navigator.clipboard.writeText(t); toast(u('copied')); }
  catch { const r = $('rep') || $('view'); r.innerHTML = `<p>${u('nocopy')}</p><textarea class="box" rows="10" readonly>${esc(t)}</textarea>`; const a = r.querySelector('textarea'); a.focus(); a.select(); }
}
let asking = '', bads = 0;
function teacherScreen() {
  scene('small', {stop:u('teacher'), pos:.3}); topBar('back', '');
  const all = Object.entries(DB.students);
  $('view').innerHTML = `<section class="sheet"><h2>${u('tHead')}</h2><p>${u('tNote')}</p>${all.length ? '' : `<p>${u('tNone')}</p>`}</section><div id="rep"></div>
${all.map(([k, s]) => `<section class="sheet"><h2>${esc(s.name)}</h2><p>${num(s.xp)} XP, ৳${num(s.coins)}, ${u('streak').toLowerCase()} ${num(streakNow(s))}, ${u('badges').toLowerCase()} ${num(Object.keys(s.badges).length)}/${num(BADGES.length)}. ${u('lastday')}: ${s.seen ? num(s.seen) : u('never')}</p>
${MODULES.map(m => `<div class="cap" style="margin-top:10px"><span>${T(m.name)}</span><span>${num(doneIn(s, m))}/${num(m.chapters.length)}</span></div>${bar(pct(doneIn(s, m), m.chapters.length))}`).join('')}
<details><summary>${u('detail')}</summary>${MODULES.map(m => `<h3>${T(m.name)}</h3><ul class="cells">${m.chapters.map(c => `<li><span>${T(c.name)}${s.best[c.key] ? `, ${num(s.best[c.key])}%` : ''}</span>${stars(s.stars[c.key] || 0)}</li>`).join('')}</ul>`).join('')}</details>
${asking === k ? `<p>${u('resetAsk')} <b>${esc(s.name)}</b></p><input class="box" id="rname" autocomplete="off" aria-label="${u('resetAsk')}"><div class="do"><button data-del="${esc(k)}">${u('del')}</button><button class="alt" data-ask="">${u('cancel')}</button></div>` : `<div class="do"><button class="alt" data-report="${esc(k)}">${u('copyr')}</button><button class="alt" data-ask="${esc(k)}">${u('resetp')}</button></div>`}</section>`).join('')}`;
}

/* ================= buttons and keys ================= */
document.addEventListener('submit', e => {
  if (e.target.id !== 'lf') return; e.preventDefault();
  const n = unlock($('pw').value); if (!n) { bads++; $('lerr').textContent = u(bads > 2 ? 'askt' : 'wrongpw'); $('lerr').hidden = false; $('pw').select(); return; } bads = 0;
  who = n; try { sessionStorage.setItem('html-rickshaw-name', n); } catch {} me(); giveBadges(me()); save(); S = null; go('');
});
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset, id = b.id;
  if (id === 'lang') { DB.lang = 1 - DB.lang; save(); return render(); }
  if (id === 'snd') { DB.mute = !DB.mute; save(); topBar.last(); return sound('bell'); }
  if (id === 'eye') { const on = $('pw').classList.toggle('dots'); b.textContent = u(on ? 'eye' : 'hide'); return $('pw').focus(); }
  if (!who) return;
  if (d.ride !== undefined) return begin(d.ride);
  if (d.mix !== undefined) return begin('', d.mix);
  if (d.go !== undefined) return go(d.go);
  if (id === 'out') { who = ''; S = null; try { sessionStorage.removeItem('html-rickshaw-name'); } catch {} return go(''); }
  if (id === 'gotit') { me().guide = 1; save(); return render(true); }
  if (id === 'how') { me().guide = 0; save(); return render(true); }
  if (d.buy !== undefined) { const s = me(), it = [...PAINT, ...DECOR].find(x => x[0] === d.buy); if (!it || s.own.includes(d.buy) || s.coins < it[1]) return; s.coins -= it[1]; s.own.push(d.buy); if (d.type === 'paint') s.wear.paint = d.buy; else s.wear[d.buy] = 1; save(); sound('coin'); toast(`${u('bought')}: ${T(it[2])}`); return render(); }
  if (d.wear !== undefined) { const s = me(); if (d.type === 'paint') s.wear.paint = d.wear; else s.wear[d.wear] = s.wear[d.wear] ? 0 : 1; save(); sound('coin'); return render(); }
  if (d.race !== undefined) return startRace(d.race);
  if (d.ra !== undefined) { if (!R || R.over || R.sel !== null) return; const q = Q[R.q]; R.sel = +d.ra; const ok = R.sel === (q.o ? 0 : q.a); if (ok) R.me++; sound(ok ? 'ok' : 'no'); if (R.me >= GOAL) return endRace('won'); render(); (document.querySelector('.sir') || $('fb'))?.scrollIntoView({block:ok ? 'nearest' : 'start'}); return $('rnext')?.focus({preventScroll:true}); }
  if (id === 'rnext' && R) { raceQ(); return render(true); }
  if (d.p !== undefined) { P = +d.p; const c = X.ch; X = {ch:c}; return render(true); }
  if (d.report !== undefined) return copyReport(d.report);
  if (d.ask !== undefined) { asking = d.ask; render(); return $('rname')?.focus(); }
  if (d.del !== undefined) { const s = DB.students[d.del]; if (!s || $('rname').value.trim().toLowerCase() !== s.name.toLowerCase()) return $('rname').focus(); DB.students[d.del] = fresh(s.name); if (d.del === who.toLowerCase()) S = null; asking = ''; save(); return render(); }
  if (d.k !== undefined) { const t = $('ta'); if (t && !t.readOnly) snippet(t, d.k); return; }
  if (d.step) { X.steps.i = Math.max(0, Math.min(X.steps.r.trace.length - 1, X.steps.i + +d.step)); showRes(); const f = document.querySelector(`[data-step="${d.step}"]`); return f && !f.disabled ? f.focus({preventScroll:true}) : null; }
  if (id === 'run') return run(false);
  if (id === 'step') return run(true);
  if (id === 'reset') { const t = $('ta'), v = route() === 'play' && S ? cur().s : X.base; X.res = X.steps = null; if (S && route() === 'play') { S.results = null; S.tip = null; S.in = v; X.code = v; keepRide(); return render(); } t.value = v; t.dispatchEvent(new Event('input', {bubbles:true})); return showRes(); }
  if (!S || S.view !== 'play' || route() !== 'play') return;
  if (id === 'next' && S.st !== 'ask') return next();
  if (id === 'again' && S.st === 'bad') return again();
  if (S.st !== 'ask') return;
  if (d.o !== undefined) { S.sel = +d.o; settle(S.sel === 0); }
  else if (d.l !== undefined) { S.sel = +d.l; settle(S.sel === cur().a); }
  else if (d.b !== undefined) { if (!S.pick.includes(+d.b)) S.pick.push(+d.b); render(); }
  else if (d.r !== undefined) { S.pick.splice(+d.r, 1); render(); }
  else if (id === 'clear') { S.pick = []; render(); }
  else if (id === 'check') check();
  else if (id === 'hint') hint();
  else if (id === 'show') settle(false);
});
/* keep the cursor in the editor when a helper key is tapped */
for (const ev of ['pointerdown','mousedown']) document.addEventListener(ev, e => { if (e.target.closest('[data-k]')) e.preventDefault(); });
let later;
document.addEventListener('input', e => {
  const t = e.target;
  if (EDS[t.id] && t.id === 'ta') { EDS.ta.er = 0; refresh(t); EDS.ta.onEdit(t.value); if (S && route() === 'play') { clearTimeout(later); later = setTimeout(keepRide, 600); } }
  else if (t.id === 'inp') { X.input = t.value; if (X.keep) X.keep(X); }
  else if (t.id === 'pw') $('lerr').hidden = true;
  else if (t.dataset.f) { S.in[+t.dataset.f] = t.value; clearTimeout(later); later = setTimeout(keepRide, 600); }
});
let freeTab = false; /* Esc, then Tab, leaves the editor */
document.addEventListener('keydown', e => {
  const t = e.target;
  if (t.dataset?.f && e.key === 'Enter') { e.preventDefault(); const n = $('f' + (+t.dataset.f + 1)); return n && !n.value ? n.focus() : check(); }
  if (t.id !== 'ta' || t.readOnly) return;
  if (e.key === 'Escape') { freeTab = true; return; }
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); const b = $(EDS.ta.go === 'run' ? 'run' : 'check'); return b && b.click(); }
  if (e.key === 'Tab' && !freeTab) {
    e.preventDefault(); const w = EDS.ta.lang === 'c' ? 4 : 2;
    if (!e.shiftKey) return insert(t, ' '.repeat(w));
    const a = t.value.lastIndexOf('\n', t.selectionStart - 1) + 1, n = Math.min(w, t.value.slice(a).match(/^ */)[0].length), p = t.selectionStart;
    if (n) { t.setSelectionRange(a, a + n); let ok; try { ok = document.execCommand('delete'); } catch {} if (!ok) { t.setRangeText('', a, a + n, 'end'); t.dispatchEvent(new Event('input', {bubbles:true})); } t.setSelectionRange(Math.max(a, p - n), Math.max(a, p - n)); }
    return;
  }
  if (!['Shift','Control','Alt'].includes(e.key)) freeTab = false;
});
document.addEventListener('beforeinput', e => { /* a new line starts under the last one */
  const t = e.target; if (t.id !== 'ta' || !e.cancelable || e.inputType !== 'insertLineBreak' && e.inputType !== 'insertParagraph') return;
  const c = EDS.ta.lang === 'c', ch = t.value[t.selectionStart - 1], nx = t.value[t.selectionEnd], ind = indentAt(t);
  if (!ind && !(c && ch === '{')) return; e.preventDefault();
  if (c && ch === '{') { const p = t.selectionStart; insert(t, '\n' + ind + '    ' + (nx === '}' ? '\n' + ind : '')); if (nx === '}') t.setSelectionRange(p + ind.length + 5, p + ind.length + 5); }
  else insert(t, '\n' + ind);
});
addEventListener('hashchange', () => { asking = ''; render(true); });
addEventListener('storage', e => { if (e.key === KEY) { read(); if (route() !== 'play') render(); } });
addEventListener('pagehide', () => { if (S) keepRide(); });

/* ================= start ================= */
if (!MODULES.length) $('view').innerHTML = '<section class="sheet"><h2>Lesson files are missing</h2><p>Upload lessons-html.js and lessons-c.js next to index.html.</p></section>';
else {
  let up = false; const H = window.claude?.hot;
  const start = d => { if (up) return; up = true; if (d && d.who && !who) who = d.who; if (who) { me(); save(); } render(); };
  H?.snapshot?.(() => ({who}));
  if (H?.ready) H.ready(start); else start(H?.data);
}
}
