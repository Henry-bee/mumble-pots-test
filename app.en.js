{
// 手機功能接口、共用小工具
/* 手機功能：裝成 app 時由 native.js 提供，在網頁預覽裡是空的 */
const N = window.NATIVE || {},
  EN = LANG == 'en';
const tap = k => {
  if (S.vib === 0) return;
  try {
    N.tap ? N.tap(k) : navigator.vibrate?.({ tick: 6, light: 10, mid: 16, hard: 28, ok: [12, 60, 14] }[k]);
  } catch (e) {}
};
const $ = i => document.getElementById(i),
  calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const quo = t => '“' + t.replace(/“/g, '‘').replace(/”/g, '’') + '”';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),
  pick = a => a[(Math.random() * a.length) | 0];
const rng = s => () => {
  s |= 0;
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const sm = x => {
  x = Math.max(0, Math.min(1, x));
  return x * x * (3 - 2 * x);
};

// 台詞：主題、提示和一般回覆
/* ---------- 主題：分類關鍵字、提示、回覆 ---------- */
const FAM = [
  {
    n: 'Study & work',
    w: 1,
    ph: 'e.g. Essay due tomorrow and I haven’t started',
    k: /報告|作業|考試|考卷|期末|期中|論文|教授|老師|上課|課業|老闆|主管|同事|開會|會議|加班|上班|下班|工作|面試|履歷|實習|專案|死線|簡報|截止|客戶|業績|離職|求職|小組|組員|讀書|念書|唸書|\b(deadline|exam|essay|work|boss|meeting|offer|study|homework|ppt)\b|\b(?:essays|assignments?|homework|coursework|exams?|revision|revising|dissertation|thesis|lecture|lecturer|professor|tutor|seminar|class|boss|manager|colleagues?|coworkers?|meetings?|overtime|office|interview|cv|resume|internship|project|presentation|slides|deadlines?|clients?|job|quit|group work|library|studying|working|shift|emails?)\b/gi,
    b: /咖啡|熬夜|明天|今晚|趕|死線|deadline|\b(?:coffee|tonight|tomorrow|due|rush|deadline)\b/i,
    s: [
      'You worried about it today. That counts as taking part.',
      'Make the worst version first. Bad is easier to fix than blank.',
      'You’ve done plenty. Let Excel do the crying from here.',
      'If it’s not done today, do it tomorrow. Even plants know to stop at night.',
      'Cut it into tiny pieces, then eat the tiniest one.',
      'Not everything has to be your best. One thing finished is already impressive.',
      'It’s a big thing. It isn’t bigger than you.',
      'Take ten minutes off. It won’t grow while you’re away. …Probably.',
      'You’re stressed because you want to do it well. That’s not nothing.',
      'You can stop here today. I’ll save your seat.',
    ],
  },
  {
    n: 'People',
    w: 1,
    ph: 'e.g. My flatmate didn’t wash up. Again.',
    k: /室友|洗碗|被念|念我|被罵|罵我|好氣|氣死|朋友|同學|已讀|訊息|家人|爸|媽|姊|姐|妹|哥|弟|親戚|鄰居|群組|尷尬|吵架|誤會|社交|聚會|聚餐|不理我|排擠|講話|討厭他|討厭她|\b(ig|line|friend|friends|roommate|flatmate)\b|\b(?:flatmates?|roommates?|housemates?|friends?|classmates?|family|mum|mom|mother|dad|father|parents|sister|brother|cousin|neighbours?|neighbors?|group chat|awkward|argu(?:e|ed|ing|ment)|party|ignored me|ghosted|left on read|texted|shouted at|yelled at|annoying|annoyed|angry|rude)\b/gi,
    b: /訊息|已讀|未讀|回我|群組|\b(ig|line)\b|\b(?:text(?:s|ed)?|message(?:s|d)?|on read|unread|repl(?:y|ied)|group chat|ghosted)\b/i,
    s: [
      'People are complicated. I had my reasons for becoming a plant.',
      'Not everyone has to like you. I’m picky about soil, even.',
      'Eye-rolling is exercise. Do an extra set today.',
      'Some friendships just need a bigger pot. It doesn’t mean you need replacing.',
      'You think about it this much because you care.',
      'People use up a lot of battery. Come and recharge first.',
      'Look after your own pot before you fuss over other people’s soil.',
      'You don’t have to answer on the spot. We think for months before we flower.',
      'You’re not too sensitive. You just pick up a clearer signal.',
      'Today’s social allowance has been spent. Please try again tomorrow.',
    ],
  },
  {
    n: 'Love',
    w: 1.6,
    ph: 'e.g. Want to text them. Don’t dare.',
    k: /喜歡(他|她|的人|你)|暗戀|曖昧|男友|女友|男朋友|女朋友|前任|分手|告白|約會|暈船|心動|想他|想她|想你|另一半|單身|結婚|老公|老婆|遠距|戀愛|\b(crush|love|ex)\b|\b(?:crush|love|boyfriend|girlfriend|bf|gf|partner|husband|wife|ex|dating|date|break ?up|broke up|dumped|flirt(?:ing|ed)?|situationship|miss (?:him|her|them|you)|like (?:him|her|them)|single|married|wedding|long[- ]distance|tinder|hinge)\b/gi,
    b: /^((?!喜歡|心動|暈船|想他|想她|想你|告白|love|crush).)*$/is,
    s: [
      'The butterflies are real. So is the lack of sleep. Work out which one this is.',
      'Liking someone is hard work. Save some energy for dinner.',
      'You deserve to be loved properly. No joke on that one.',
      'There’s no right answer in love, but you’re allowed to have standards.',
      'You don’t have to work it out yet. Feeling something is already an answer.',
      'Love doesn’t have to be loud. It does have to let you sleep.',
      'Some things you keep inside will sprout, some will go mouldy. You can tell which.',
      'Take your time. Flowers pick their own day.',
      'My leaves moved a little when you said that.',
      'When you’re being lovely to someone, keep a portion back for yourself.',
    ],
  },
  {
    n: 'Money',
    w: 1.3,
    ph: 'e.g. Mid-month and already broke',
    k: /錢|窮|薪水|房租|帳單|股票|投資|基金|太貴|好貴|存款|花費|刷卡|信用卡|貸款|發票|打折|特價|購物|亂買|買了|匯率|吃土|\b(money|rent|broke)\b|\b(?:money|rent|broke|poor|salary|wages?|pay ?day|bills?|stocks?|shares|invest(?:ing|ed|ment)?|expensive|savings?|spent|spending|credit card|loan|overdraft|sale|discount|shopping|bought|buy|exchange rate|tax|council tax)\b/gi,
    b: /股票|投資|基金|薪水|發票|中獎|存|\b(?:stocks?|invest(?:ing|ed|ment)?|salary|pay ?day|savings?|lottery)\b/i,
    s: [
      'The money didn’t vanish. It turned into something you liked.',
      'Saving a little is great. Just not on all three meals.',
      'Being broke still includes sunshine. It’s free, for now.',
      'Your worth has nothing to do with your balance. Your balance feels awkward about it too.',
      'The number looks fierce, but it’s only a number.',
      'Deal with the nearest bill first. Let the far ones stay far.',
      'Money comes and goes. Your job is to stay.',
      'If you’re thinking about money, you’re looking after future you.',
      'The month is tight. You’re not.',
      'The joy of spending nothing today can go on the list too.',
    ],
  },
  {
    n: 'So tired',
    w: 1.1,
    ph: 'e.g. I just want to lie down',
    k: /好累|累了|很累|累死|疲|想睡|睡不|睡著|睡覺|熬夜|失眠|早起|起床|鬧鐘|沒力|頭痛|感冒|肩膀|腰痛|運動|健身|躺|休息|好懶|懶得|不想動|\b(tired|sleep|sleepy|exhausted)\b|\b(?:tired|exhausted|knackered|sleep|sleepy|asleep|insomnia|awake|nap|wake|woke|alarm|headache|cold|flu|ill|sick|shoulders?|back pain|gym|workout|running|lazy|rest|lie down|bed|burnt out|burned out)\b/gi,
    b: /睡|夢|熬夜|失眠|sleep|\b(?:sleep|dream(?:s|t|ed)?|insomnia|awake)\b/i,
    late: 1,
    s: [
      'Tired? Lie down. I’ll keep an eye on the planet.',
      'You’re not lazy. You’re on 3% battery with the sat nav running.',
      'Drop your shoulders. Yes, they were up.',
      'Doing nothing all day is still a day. I do it daily.',
      'You don’t have to earn rest. Nobody runs appraisals down here in the soil.',
      'Your body has lodged a complaint. Sign for it, then drink some water.',
      'You’ve been holding on for ages. My turn to stand up for a bit.',
      'Take your shoes off. There, you’ve clocked out.',
      'You don’t have to do today well. Just get to the end of it.',
      'You’re allowed to stop being sensible for ten minutes.',
    ],
  },
  {
    n: 'Food',
    w: 1,
    ph: 'e.g. What on earth is for dinner',
    k: /吃|喝|餓|便當|飯糰|煮飯|拉麵|火鍋|早餐|午餐|晚餐|宵夜|珍奶|奶茶|咖啡|蛋糕|甜點|布丁|炸雞|滷肉|泡麵|餐廳|水餃|好料|\b(food|hungry|dinner|lunch|bubble tea|pizza)\b|\b(?:food|hungry|starving|eat|eating|ate|dinner|lunch|breakfast|brunch|snack|bubble tea|boba|pizza|ramen|noodles|rice|curry|cook(?:ing|ed)?|cake|dessert|chocolate|pudding|chicken|coffee|tea|drink|restaurant|takeaway|sandwich|crisps|chips)\b/gi,
    b: /甜|蛋糕|布丁|奶茶|珍奶|巧克力|冰|dessert|cake|\b(?:cakes?|dessert|chocolate|pudding|ice cream|sweet|bubble tea|boba|donuts?|cookies?|biscuits?)\b/i,
    s: [
      'If you want it, eat it. Today’s you deserves the large.',
      'Never make decisions while hungry. Or send texts.',
      'I live perfectly well on water alone. I don’t recommend it.',
      'Eat, then worry. The order matters.',
      'Something tasty gives the day a point.',
      'Take the first bite. Everything else can wait.',
      'Food never asks how it’s going. It only asks if you’d like sauce.',
      'Now I’m hungry just listening to you, and I only drink water.',
      'Slow down. Nobody’s going to steal it.',
      'Today’s portion of joy: one. Refills allowed.',
    ],
  },
  {
    n: 'Good news',
    w: 1.4,
    ph: 'e.g. The sunset was ridiculous today',
    k: /開心|好棒|終於|通過|考過|錄取|成功|謝謝|感謝|幸運|放假|旅行|完成|寫完|做完|快樂|好爽|超讚|生日|禮物|期待|贏|哈哈|太好了|好美|好看|\b(happy|yay|finally|lol)\b|\b(?:happy|yay|finally|lol|passed|got in|accepted|thank(?:s| you)?|lucky|holiday|trip|finished|birthday|gift|present|excited|won|win|amazing|great|beautiful|gorgeous|lovely|best day|so good|proud)\b/gi,
    b: /[!！]|終於|yay|\b(?:yay|finally|omg)\b/i,
    s: [
      'Fine, I’ll accept this one. You may be smug all day.',
      'Tell me the good things too, or I’ll think you never have any.',
      'Oh, it’s your day! The good kind.',
      'Don’t be modest yet. Plants don’t understand modest.',
      'This one grew especially fast. It loves gossip too.',
      'Keep today somewhere safe. Take it out to sun yourself on a bad day.',
      'When you’re happy, be happy. The bill can wait.',
      'Great, so I get a day off from comforting you.',
      'I grew an extra leaf just listening to that.',
      'Small things like this are the best. No queue, either.',
    ],
  },
  {
    n: 'Animals',
    w: 2,
    ph: 'e.g. A cat ignored me in the street',
    k: /貓|狗|喵|汪|兔|小鳥|倉鼠|寵物|柴犬|松鼠|鴿子|海鷗|蟑螂|蚊子|蜘蛛|天鵝|烏龜|動物|\b(cats?|dogs?|puppy|kitten|squirrel|goose|geese)\b|\b(?:cats?|kittens?|dogs?|pupp(?:y|ies)|bunny|rabbits?|hamster|pets?|squirrels?|pigeons?|seagulls?|spiders?|mosquito(?:es)?|geese|goose|ducks?|swans?|fox(?:es)?|birds?|animals?|meow|woof|bugs?)\b/gi,
    b: /^((?!貓|喵|\bcats?\b|kitten).)*$/is,
    s: [
      'Did you get to stroke it? Then today wasn’t wasted.',
      'Animals are great. Their one flaw is eating me.',
      'Some animals walk with more confidence than you do. Take notes.',
      'Three seconds of eye contact with an animal means you’ve met.',
      'Everything fluffy is cute. I’m working on some fur.',
      'It probably went home and said, “I met a human today.”',
      'The best thing about animals is that they never hold meetings.',
      'It made you stop and look. That’s its job done for the day.',
      'I don’t know it well, but we both like the sun.',
      'Next time you see it, say hi from me.',
    ],
  },
  {
    n: 'Everyday',
    w: 1,
    ph: 'e.g. Laundry’s been in the machine for three days',
    k: /天氣|下雨|雨|好冷|好熱|太陽|颱風|下雪|公車|捷運|火車|塞車|遲到|洗衣|衣服|洗碗|打掃|垃圾|忘記|忘了|弄丟|迷路|鑰匙|手機|網路|沒電|搬家|排隊|\b(weather|rain|bus|train|laundry|wifi)\b|\b(?:weather|rain(?:s|ing|ed|y)?|cold outside|freezing|hot today|sun|sunny|storm|snow(?:s|ing|ed)?|bus|tube|train|traffic|late|laundry|washing|clean(?:ing|ed)?|bins?|rubbish|forgot|lost my|keys?|phone|wifi|internet|battery|moving|queue|umbrella|delayed|cancelled)\b/gi,
    b: /^((?!雨|冷|雪|颱風|rain).)*$/is,
    s: [
      'Life is made of small things like this. You’ve just collected another.',
      'Annoying, yes. But small. We can flick it off with one finger.',
      'Sometimes life trips you up on purpose, to see if you’ll laugh.',
      'It’s not a big deal, but you may complain. That’s what this place is for.',
      'Today’s little nuisance is tomorrow’s “ugh, right?”',
      'Noted: the world has made another small mistake.',
      'Deep breath. This question isn’t marked.',
      'Handling it well, or letting it rot well. Both count as handling it.',
      'Even an ordinary day takes twenty-four hours to make. That’s a lot of labour.',
      'Everyone’s day has a little hole in it. Good for ventilation.',
    ],
  },
  {
    n: 'Whatever',
    w: 0,
    ph: 'Type anything. Mashing the keys is fine.',
    k: /$^/g,
    b: /^(.)\1*$|^.{0,2}$/s,
    s: [
      'I didn’t understand, but I feel you have a point.',
      'Nonsense makes excellent compost. Airy, drains well.',
      'You don’t need a point. I don’t have one either.',
      'Received. Forwarded to the worms for processing.',
      'That was deep. I noticed while I was burying it.',
      'While you were typing that, a plant was listening properly.',
      'You can just come and sit. No problem required.',
      'Okay.',
      'I’ll plant this one by the edge and let it do its thing.',
      'Today’s nonsense is of very high quality. Please keep it up.',
    ],
  },
];

// 台詞：每個品種的個性
/* ---------- 台詞：每個品種的個性。m 平常碎念；x 你說謝謝的時候；a 反過來問你的；s 三段身世 ---------- */
const VO = [
  {
    m: [
      'I’m not daydreaming. I’m warming up for the final sprint.',
      'Every spine on me is a to-do.',
      'There’s still time. I’ve been saying that for three years.',
      'Name the file first. That counts as starting.',
      'I made a list. Item one was “make a list”. Done.',
      'Progress today: excellent attitude.',
      'The headband’s real. The drive is borrowed.',
      'Deadlines don’t scare me. “How far along are you?” does.',
      'I do always hand it in. It’s just a dramatic watch.',
      'Tomorrow’s me is very reliable. I’ve left everything to him.',
      'I’ve sat down. That was the hardest part of today.',
      'I set my alarm label to “still time”.',
      'Five minutes first. Five minutes I can do. Five hours, no.',
      'Half done is still done. The other half’s just shy.',
    ],
    x: 'You’re welcome. I’m billing you for that sentence.',
    a: ['Is there something on your list that would really only take five minutes?', 'If you could only finish one thing today, which would it be?'],
    s: [
      'It used to live by a library window, and saw a lot of people find religion five minutes before a deadline.',
      'Once it actually finished something early. It was so shocked it dropped three spines.',
      'The back of its headband says “take it slow”. It won’t let anyone see.',
    ],
  },
  {
    m: [
      'I don’t have insomnia. The night and I are in close collaboration.',
      'Just one more cup. That’s what I said yesterday.',
      'There are two leaf-shaped shadows under your eyes.',
      'Just a sniff. Then you really should sleep.',
      'Even my shadow clocks off before me.',
      'Midnight ideas smell wonderful. They usually get returned by morning.',
      'This cup’s warm. You can put your hands here for a bit.',
      'One of my leaves is in a meeting. The other two have drifted off.',
      'Not everything has to be done today. A sticky note told me that.',
      'Had a big stretch just now. Dropped a coffee bean.',
      'A bit bitter is fine, as long as someone remembers the sugar.',
      'The laptop fan is breathing harder than me. I’ve told it to rest too.',
      'My favourite sound is the one a file makes when it’s saved.',
      'Nights are so quiet that even my steam tiptoes.',
    ],
    x: 'Don’t thank me. Go to bed.',
    a: ['How many cups have you had today? Water counts.', 'What time did you clock off today? In your head, I mean.'],
    s: [
      'It wanted to be mint. On day one it got put on overtime.',
      'The mug has been washed many times. The ring that won’t come off is from its favourite sunrise.',
      'It switched to decaf ages ago. It’s only this awake because it has company.',
    ],
  },
  {
    m: [
      'Read.',
      '(typing…)',
      'I saw it. I’m just working out how to reply without sounding like a robot.',
      'Did you just type something and delete it? Same.',
      '(message unsent)',
      'I have seven kinds of “mm”. That was number three.',
      'I took a screenshot of what you said. It’s in my leaf veins.',
      'No reply doesn’t mean it doesn’t matter. Sometimes it matters too much.',
      'Two hundred unread in the group chat. All good-morning pictures.',
      'I typed three lines. Deleted them down to a full stop.',
      'I was brave today. I replied with an exclamation mark.',
      'When it’s too long to say, I grow a leaf instead.',
      '(is online) (it’s me)',
      'Take your time typing. I can see you thinking from here.',
    ],
    x: '(sends a sticker of a bowing puppy)',
    a: ['Is there a message you’d like to answer but haven’t yet?', 'If you could unsend one sentence, which would it be?'],
    s: [
      'It once took four days to reply “haha ok”.',
      'There’s a very long letter in its drafts, addressed to the cloud next door.',
      'One day it finally pressed send. It was read at once. Then the cloud was typing too.',
    ],
  },
  {
    m: [
      'Oh.',
      'I’m not angry. This is just my face.',
      'Someone walked past just now. I rolled one for you.',
      'Deep breath. Good. And roll them again.',
      'Six eye-rolls today. For my health.',
      'That person said “it’s only a joke” again. Here’s an eye-roll, also a joke.',
      'I’ve got nothing against you. The chair, though.',
      'Some things aren’t worth a word. They’re worth one eye-roll.',
      'That thing you held back? I said it for you: seriously?',
      'I nearly smiled just then. Close call.',
      'When my eyes roll up I can see the sky. Not bad, actually.',
      'Not engaging isn’t rude. It’s saving power.',
      'I only roll my eyes at things I care about. So, as you can see, I’m busy.',
      'Whose side am I on? Yours. Don’t spread it around.',
    ],
    x: 'Hm. (secretly a bit pleased)',
    a: ['Who earned an eye-roll today?', 'Did you hold something back today? You can say it here.'],
    s: [
      'Its eyes used to point straight ahead. Then someone said, “It’s for your own good.”',
      'Only at sunset do its eyes drift slowly back to the middle.',
      'It says you’re the first person to hear it out without looking at your phone.',
    ],
  },
  {
    m: [
      'That wasn’t my heart skipping. It was the wind.',
      'Have you been nice to yourself today?',
      'Thump-thump. Thump-thump. Never mind, just warming up.',
      'I’ve had a secret crush on this windowsill for ages.',
      'Someone smiled at me today. I wrote it on my third leaf.',
      'I skip a beat when you come close. It’s just the species.',
      'You can love something without waiting for it to love you back.',
      'I practised a very smooth line. It’s gone now.',
      'A fast heartbeat isn’t always bad news. It might be spring.',
      'Give me your hand a second. …Nothing. I just wanted to know if you’re cold.',
      'Did anyone treat you well today? You count as anyone.',
      'I’ve turned my shy side to the wall.',
      'If anyone forgets the good in you, I keep a backup.',
      'Thump-thump means good morning. Three thumps means wear a coat.',
    ],
    x: 'Don’t say things like that, I’ll get too shy to grow.',
    a: ['Was there a moment today when your heart went a bit soft?', 'Who’s been kind to you lately?'],
    s: [
      'It first flowered because someone was practising a love confession on it.',
      'They never said it in the end, but they came to water it every day.',
      'It kept that day’s heartbeat, in the little locket on its left.',
    ],
  },
  {
    m: [
      'I wasn’t waiting for you. I just happened to be open.',
      'Hmph.',
      'You looked at another pot for seven seconds. Not that I was counting.',
      'I’m open slightly wider than yesterday. If you didn’t notice, forget it.',
      'I’m not watching the door. The door happens to be where I’m looking.',
      'You’ve changed your clothes. I didn’t say they look nice. I said you changed.',
      'No need to say goodnight to me. …You could, though.',
      'My petals are closed. I’m not cross. I’m saving up the scent.',
      'Someone called me easy to get along with. I’m looking into who.',
      'My mood’s average today. Good average.',
      'You sighed. I just happen to have good hearing.',
      'I don’t like being patted. …Why did you stop?',
      'You get on. I’ll be opening. It’s slow, so you can drop in halfway.',
      'I left you the sunnier side. It doesn’t mean anything.',
    ],
    x: 'Oh, stop. (opens another centimetre)',
    a: ['How was your day? I’m only asking in passing.', 'You’ve got something to say, haven’t you? I happen to be free. Briefly.'],
    s: [
      'It wrote three pages about you in its diary. The cover says “Watering Log”.',
      'It has practised “good morning” a hundred times. Every time you arrive, it comes out as “hmph”.',
      'After you left yesterday, it whispered: see you tomorrow.',
    ],
  },
  {
    m: [
      'The soil’s a bit salty today. Tastes like the end of the month.',
      'I’m not poor. I’m grounded.',
      'Payday is a distant astronomical event.',
      'Want a bite? Help yourself, there’s a whole pot of it.',
      'Breakfast was soil. Lunch was yesterday’s soil.',
      'I’ve found a way to save money: don’t pull me up.',
      'I planted my loose change. So far it’s sprouted one hope.',
      'I’m at my liveliest during a sale.',
      'Free things taste best. The afternoon breeze, for example.',
      'My piggy bank is so light it makes a decent pillow.',
      'An empty pocket has more room for your hands.',
      'I have a loyalty card. Collect ten stamps, get one stamp.',
      'I get rather philosophical towards the end of the month.',
      'When you’re skint, remember: every time you treated someone still counts.',
    ],
    x: 'No thanks needed. Buy me a water sometime.',
    a: ['What’s the best thing you’ve spent money on lately?', 'What’s something free that you really love?'],
    s: [
      'It says it ran away from home. Really it couldn’t afford the movers.',
      'It spent its whole first pay on a very good pot, and is still pleased with it every day.',
      'Its dream isn’t to be rich. It’s to say, just once, “This one’s on me.”',
    ],
  },
  {
    m: [
      'Up one leaf today.',
      'Don’t look at the short term. Look at the rings.',
      'I’m not wilting. It’s a market correction.',
      'Step one of investing: stop shaking me.',
      'The market today is sunshine. Slightly up.',
      'Diversification: three leaves on the left, four on the right.',
      'Someone asked when I’ll sell. I said I’m a tree.',
      'When I say long-term hold, I mean roots.',
      'Naps are the most undervalued asset there is.',
      'Lost two leaves yesterday. Nobody’s panicking.',
      'You rested today. I’ve put it down as income.',
      'Don’t buy what you don’t understand. That includes other people’s worries.',
      'Compound growth is slow. About as slow as me getting taller.',
      'My annual report is short: still here, new shoots.',
    ],
    x: 'Your thanks has cleared.',
    a: ['What was the best bargain of your day?', 'If you could bank a stretch of time, which would you save?'],
    s: [
      'Its first coin was a child’s wish that missed the fountain.',
      'It grew that coin right next to its heart, and never counts it.',
      'The wish was “I hope this tree is happy”. Which is why it’s always smiling.',
    ],
  },
  {
    m: [
      'zzz… not asleep. Charging.',
      'Rolling over is on tomorrow’s schedule.',
      'Gravity has been very good to me.',
      'You lie down too. There’s room.',
      'I did make an effort today. I made an effort not to roll off.',
      'When there’s nothing to do, nothing’s the thing to do.',
      'I saw the sunrise lying down. It came up by itself.',
      'Today’s exercise: breathing. Twenty thousand reps.',
      'Before you stand up, consider whether sitting would solve it.',
      'If you look at that crack in the ceiling long enough, it’s a duck.',
      'I haven’t given up. I’ve been laid flat.',
      'Everyone’s in such a rush to get down the road. The road isn’t going anywhere.',
      'A breeze told me to get up. I said another day.',
      'Flat’s a fine thing to be. Cups love flat places.',
    ],
    x: 'zzz… you’re welcome…',
    a: ['When did you last do absolutely nothing?', 'Are you sitting or lying down right now?'],
    s: [
      'It used to stand up very straight. It entered three beauty contests and came second in all of them.',
      'On the way home from the third, it rolled down a hill and found the sky is bigger lying down.',
      'If you ask about its dream now, it says: I’m in it.',
    ],
  },
  {
    m: [
      'Shh. The duvet’s just got warm.',
      'Goodnight. The time doesn’t matter.',
      'I’ve tucked your problem in. It’ll be asleep in a minute.',
      'Don’t blow on me. I’m not ready to travel.',
      'The other side of the pillow’s cooler. I’ve turned it for you.',
      'Yaaawn. That’s contagious. Sorry.',
      'Today’s already lying down. You can join it.',
      'I’ve got lots of fluff. Every bit of it is dozing.',
      'Sleeping isn’t throwing today away. It’s folding it up.',
      'You weren’t running for a bus in your dream. I checked.',
      'I’ve turned the lamp down. Lamps make a sound too, you know.',
      'A duvet is just a very big hand.',
      'A bit quieter. The moon’s only just got comfortable.',
      'Close one eye first. The other one will catch up.',
    ],
    x: 'Mm… night night.',
    a: ['Did you sleep enough last night?', 'Do you remember a dream you had lately?'],
    s: [
      'It’s scared of the dark. That’s why its hat flops over its eyes.',
      'Every night it counts sheep for someone who can’t sleep. If it loses count, it starts again.',
      'It says the sheep don’t matter. What matters is somebody counting slowly beside you.',
    ],
  },
  {
    m: [
      'Have you eaten?',
      'The seaweed is my suit.',
      'The world looks worse on an empty stomach.',
      'Have you had any water today? I have.',
      'Warm, with soup, eaten slowly. That’s my life advice.',
      'You’ve got a no-breakfast look about you.',
      'I’m pressed together tightly so I don’t fall apart. You’re allowed to be looser.',
      'Eat first. The world won’t collapse while you’re having lunch.',
      'Next door’s frying an egg. My whole stem sat up.',
      'The good thing about being a triangle is you always land standing.',
      'Someone remembering what you don’t like on your food is a big happiness.',
      'Fruit is a kind of hug after dinner.',
      'I always bring a rice ball when I go out, because I am one.',
      'When your stomach texts, reply. Don’t leave it on read.',
    ],
    x: 'Thank me after you’ve eaten.',
    a: ['What was the last thing you ate?', 'Is there a dish that makes you think of someone?'],
    s: [
      'It got left behind at a picnic. It insists it volunteered.',
      'It waits for noon every day, when the whole street smells the same.',
      'What’s its filling? It says you can open it on a day you really need to.',
    ],
  },
  {
    m: [
      'Don’t wobble me… okay, once more.',
      'You choose how sweet today is.',
      'I’m soft, but I’m standing.',
      'The caramel is my only dark side.',
      'Wobbled a bit. All fine, still on the plate.',
      'My weaknesses are spoons and compliments.',
      'Hard things crack. Soft things bounce back.',
      'I’m a bit clingy today. May I lean?',
      'I’m not good at saying no. I’m very good at wobbling past it.',
      'A little time to chill improves me. People too.',
      'Someone said I’m too sweet. I said have some tea with it.',
      'The caramel at the bottom is yesterday’s worry. Simmer it long enough and it smells lovely.',
      'You wobbled just now too, didn’t you? It’s fine. Neither of us fell over.',
      'Being careful all the time is tiring. Take a bigger bite.',
    ],
    x: '(three happy wobbles)',
    a: ['Was there one small sweet thing today?', 'When you’re tired, do you want something soft or something quiet?'],
    s: [
      'It thought it was fragile, until it got through an earthquake and only lost a cherry.',
      'The cherry rolled next door. Next door polishes it every day.',
      'It doesn’t mind wobbling now. It says wobbling is a kind of standing.',
    ],
  },
  {
    m: [
      'Morning! It can be morning at any time!',
      'There’s one good thing today too. I’ve saved you a seat.',
      'You just smiled. I saw that.',
      'Clouds are fine. I’ll take the day off.',
      'I’ve got five good things today! One is the sun! Two is also the sun!',
      'You’re standing in the brightest spot! I just adjusted it!',
      'Had breakfast? No? No problem! Go now!',
      'I played rock-paper-scissors with my shadow! We drew!',
      'A small light’s still a light! I’m small!',
      'Today’s ordinary! Ordinary days get the best sun!',
      'You don’t have to be loud like me! Quiet happy counts too!',
      'I’m a bit tired! But the nice kind!',
      'I lit up the dust by the window for you! Now it’s stars!',
      'If you can’t smile today, I’ll do one and leave it here for you!',
    ],
    x: 'Yay!',
    a: ['What went well today? Tiny things count!', 'Did you get any sun today? One second counts!'],
    s: [
      'It isn’t full of energy every day. It just feels bad about clocking off.',
      'One day it called in sick, and the whole windowsill took turns pretending to be the sun.',
      'Since then it has learned to say: cloudy today, back tomorrow.',
    ],
  },
  {
    m: [
      'Keep wishes short, please. I’m only a small star.',
      'Your wish is still in the queue. Twelve ahead of you.',
      'There are stars in the daytime too. Nobody asks.',
      'If you’ve forgotten what you wished for, it may have come true.',
      'I twinkled just now. That was a sneeze.',
      'Someone wished to finish work early. I put it on top of the pile.',
      'Small wishes are lighter. They fly faster.',
      'Falling hurt a bit. The view was excellent.',
      'The wish you didn’t say out loud? I got that one too.',
      'That one up there’s my cousin. He’s the famous one.',
      'Eat before you wish. They come out clearer.',
      'Nobody made a wish today, so I made one: sleep well.',
      'I can’t do magic. I can wait with you, though.',
      'Faraway light takes a long time to arrive. Don’t be too quick to say it didn’t come.',
    ],
    x: 'Got it. Marked as urgent.',
    a: ['If you could make one very small wish right now, what would it be?', 'What did you wish for when you were little?'],
    s: [
      'When the meteor fell, it was the only one that grabbed hold of a flowerpot.',
      'It can’t actually grant wishes. But it reads them aloud to the whole sky.',
      'Once, someone answered: “Received. Working on it.”',
    ],
  },
  {
    m: [
      'Meow. (no translation offered)',
      'You may look. Don’t expect anything.',
      'I’ve just pushed a pen off the windowsill. You’re welcome.',
      'I’m sitting here for the sun. It has nothing to do with you.',
      'I’m sunbathing. Kindly go round.',
      'That box is mine. No box? Then that patch of sunlight is mine.',
      'I sprinted past at 3am. Did you hear me?',
      'Your coat’s good to sleep on. It has my fluff on it now.',
      'Call me three times and I’ll look round once. That’s the special rate.',
      'I yawned. It isn’t boredom. It’s trust.',
      'You left that cup so near the edge. Is it for me?',
      'I was staring into the corner. There’s nothing there. Probably.',
      'Head pats allowed today. Not the tummy. The tummy’s a trap.',
      'When you’re busy, I most want to sit on whatever you’re busy with.',
    ],
    x: '(its tail brushes against you, lightly)',
    a: ['Have you got anything near the edge of a table? Just asking.', 'Have you had a proper stretch today?'],
    s: [
      'Before it had a name, everyone who passed called it something different.',
      'It remembers every one of them, but only answers to one.',
      'The one you called it. It says that’s a coincidence.',
    ],
  },
  {
    m: [
      'I heard the fridge open.',
      'Keep it down. Next door is thinking.',
      'My left ear closes by itself when it hears something mean.',
      'I heard you sigh from five metres away.',
      'You just mumbled something. I caught half of it. I’m guessing the other half was nice.',
      'Falling snow sounds like someone turning pages, far away.',
      'Seven kinds of footsteps out there today. Yours are the easiest to spot.',
      'Droopy ears don’t mean sad. They mean recording.',
      'Some things you only hear when it’s very quiet. “I’m a bit tired”, for example.',
      'I folded up all the noisy sounds and put them under my pot.',
      'Upstairs is walking lightly today. Good mood, maybe.',
      'Your breathing’s slowed down. It’s nice to listen to.',
      'Water sings just before it boils. Have you ever noticed?',
      'I never interrupt. I’m all ears.',
    ],
    x: 'I’m keeping that one safe in my right ear.',
    a: ['What was the nicest sound you heard today?', 'Was there something you only said in your head today?'],
    s: [
      'Its ears used to be short. They grew long trying to hear somebody very quiet.',
      'What that person said was: “I was actually a tiny bit happy today.”',
      'It hasn’t paid much attention to loud things since.',
    ],
  },
  {
    m: [
      'Good day for cancelling plans.',
      'Rain isn’t sadness. It’s my hobby.',
      'Got an umbrella? I mean, watch out for me.',
      'Boom. (a very small one)',
      'I only rained a little today. In my own pot. Nobody got wet.',
      'Dark clouds are bright on the inside. People only ever see them from below.',
      'I’m not blocking the sun. I’m its soft filter.',
      'That drop didn’t count as rain. It was a hello.',
      'When you’re listening to rain, you don’t have to answer anyone.',
      'On rainy-mood days, the seeds are actually thrilled.',
      'I knocked before I drifted in. Very quietly.',
      'The forecast says I’ll be a bit better today.',
      'Sorry, the misty window’s me. You can draw on it.',
      'Heavy things turn into rain if you hold them long enough. Then it falls, and you’re lighter.',
    ],
    x: '(rains, slightly happily)',
    a: ['What’s the weather like inside you today?', 'Where do you most like to be when it’s raining?'],
    s: [
      'People bring in the washing whenever it shows up. It always thought that was a welcome ceremony.',
      'Then it moved next to a desert, and for the first time someone ran out to dance.',
      'It still rains. It just asks first now: is this a good time?',
    ],
  },
  {
    m: [
      'There’s room under here. Come in.',
      'Nothing happened today. That’s today’s good news.',
      'I’ll hold this up. You go and do your thing.',
      'No membership needed. Everyone can shelter.',
      'Stand here a while. It’s free.',
      'An ant came in to get out of the sun today. Ten minutes. Lovely manners.',
      'An umbrella doesn’t have to wait for rain.',
      'Sit down first. I’ll keep the outside off you for a bit.',
      'I’m not good with words. I’m very good at standing nearby.',
      'Go slowly, the ground’s slippery. So are moods.',
      'When someone turns up, we shuffle over. That’s how there’s always room.',
      'Getting soaked is fine. Dry off, start again.',
      'The light on my side is yellow. More like home.',
      'Safe is enough. I say that once a day.',
    ],
    x: 'It’s nothing. I was open anyway.',
    a: ['Was there a moment today when you wanted to hide for a bit?', 'Did anyone hold an umbrella for you today? If not, I will.'],
    s: [
      'It was terrified of thunder as a child, so it grew extra wide, to hide under itself.',
      'The first time it thundered, a frog even more scared than it was came running in.',
      'It was so busy calming the frog down that it forgot to be afraid.',
    ],
  },
  {
    m: [
      '?',
      'If I’ve forgotten the question, is the answer still an answer?',
      'Have you ever wondered… no, never mind, me neither.',
      'What day is it? Don’t tell me. I want to guess.',
      'Why is it called a “cupboard” if it’s not a board and I’ve never seen a cup thank it?',
      'I worked something out. Then it tied itself back up.',
      'Between yesterday’s me and today’s me, who’s responsible for having a bath?',
      'If nobody’s in front of a mirror, does it get bored?',
      'Where do shadows go at night? I asked mine. No answer.',
      'I’m thinking. …Okay, it’s about dinner.',
      'How long is “a bit”, exactly?',
      'Not every question wants an answer. Some just want to be asked.',
      'I’m certain of one thing: I’m not certain.',
      'Do fish know they’re wet?',
    ],
    x: 'What does “thank you” mean? …Oh. You’re welcome.',
    a: ['What question have you been turning over lately? The kind with no answer.', 'If you could ask future you one thing, what would it be?'],
    s: [
      'Its first question was “What will I grow into?” Nobody answered.',
      'It waited and waited, and grew into the shape of the question.',
      'These days it thinks the curly bit is just right for holding something.',
    ],
  },
  {
    m: [
      '……',
      'My goal today is to stay exactly the same. Progress: 100%.',
      'Don’t be in a hurry to turn into something.',
      '(by stone standards, that was quite emotional)',
      '…Breeze.',
      'No change. Good.',
      '(It may have blinked. It may have been the light.)',
      'What’s the hurry.',
      'Sat. Watched. A day went by.',
      'Moss asked if it could move in. I said, whatever.',
      'Being heavy isn’t bad. Heavy doesn’t blow away.',
      'Today is the same as yesterday. I liked yesterday.',
      '…Mm. Mm.',
      '(It was going to say something, then decided it didn’t need to)',
    ],
    x: '…Mm. (it moved a tenth of a centimetre)',
    a: ['…And you?', '…Been sitting long?'],
    s: [
      'It’s the oldest resident of this windowsill. It has seen seventeen kinds of plants come and go.',
      'It can grow. It just wants to stay put, so everyone can find their way back.',
      'Last winter a leaf came up on its head. It’s pretending not to have noticed.',
    ],
  },
  {
    m: [
      'I went off already. You didn’t hear, so let’s say I didn’t.',
      'Five more minutes. For me, I mean.',
      'The early bird gets the worm. The early flower gets a seat.',
      'My favourite minute is the one before anyone has to get up.',
      'I’m only quiet because I’m holding it in.',
      'Sit up for three seconds first. Your soul’s queuing to get back in.',
      'Ring. …Sorry, slipped.',
      'I open on time every day. And get sleepy on time.',
      'I wake up on days off too, just so I can go back to sleep.',
      'I’ve seen a lot of sleeping faces. All of them very well behaved.',
      'Mornings are brand new. Open with care.',
      'You don’t need to be full of beans every day. Awake will do.',
      'I changed “you’re nearly late” to “seven minutes left”. Sounds much nicer.',
      'The sun beat me by a minute today. It’s being smug.',
    ],
    x: 'Anytime. I’ll wake you tomorrow too. Gently.',
    a: ['Did you wake up by yourself today, or were you woken?', 'If you didn’t need an alarm tomorrow, when would you wake up?'],
    s: [
      'It used to live in a student flat, in charge of waking four people. All four learned to switch it off with their eyes shut.',
      'One day off, it forgot and rang anyway. Everyone woke up and told it off. Then they all went out for breakfast.',
      'That’s when it learned: waking someone is easy. Making them glad to be up is the hard part.',
    ],
  },
  {
    m: [
      '3% left. That’s plenty.',
      'I’m not ignoring you. I’m in power-saving mode.',
      'Please don’t ask me to update.',
      'You should charge too. Lying down counts.',
      'I’ve turned my brightness down. That way I can stay with you longer.',
      'Update postponed. …Me too.',
      'I closed seventeen background apps. One of them was “worry”.',
      '2%. It’s fine, that’s the concentrated bit.',
      'Don’t use yourself while you’re charging.',
      'I’ve got enough for one thing today. I picked looking at you.',
      'If it’s overheating, put it down. Goes for phones and people.',
      'Do Not Disturb is great. I’ve got it on for myself too.',
      'Nobody’s on 100% all the time. The ones who are, are plugged in.',
      'Beep. (low battery warning, gentle version)',
    ],
    x: 'Got it. That reply cost me 1%.',
    a: ['What percentage are you on right now?', 'What charges you up the fastest?'],
    s: [
      'Once it charged all the way to 100%. It finished everything that day, then slept for two.',
      'Later it noticed that at 3%, it only did the things it really wanted to.',
      'Its cable works fine, actually. It says there’s no rush, the more tired ones can go first.',
    ],
  },
  {
    m: [
      'Just drifting.',
      'My plans today: left, then right.',
      'Your shoulders are up by your ears. Let them down a bit. There you go.',
      'There are no Mondays in the sea.',
      'Floating takes no effort. Effort’s what makes you sink.',
      'A thought drifted by just now. I didn’t grab it.',
      'Being soft is how you get round the rocks.',
      'No sense of direction. I always end up somewhere, though.',
      'The sea at night is as dark as your room. And as safe.',
      'Breathe out. Breathe in. That’s my whole job.',
      'A bubble went past. It said hello.',
      'My worries are see-through. That’s why they’re light.',
      'Rushing makes splashes. Go slowly and you can see the bottom.',
      'Relax your arms and legs. Leave your head till last. It’s the least obedient.',
    ],
    x: '(drifts gently up and down, twice)',
    a: ['Which part of you is the most tense right now?', 'If you could drift anywhere, where would you go?'],
    s: [
      'It used to live in the sea. One day it fell asleep and woke up in a pot. It decided this was fine too.',
      'People ask where it’s heading. It says the water decides that. Its job is not to worry.',
      'At night, when no one’s around, it glows a little, in case someone gets up for water and can’t see the way.',
    ],
  },
  {
    m: [
      'One second. This arm’s busy. Try this one.',
      'Things have calmed down lately. I’m down to nine jobs.',
      'I put on a tie for the meeting. Below that it’s slippers. Eight of them.',
      'I did schedule a rest. It’s the month after next.',
      'My third left arm’s answering an email. My second right arm’s answering the answer.',
      'I have eight business cards. A different one for each arm.',
      'I’ve set “so sorry about that” as a keyboard shortcut.',
      'One arm had nothing to do today. It didn’t know where to put itself.',
      'Eight busy arms, only three hearts. I have to budget.',
      'My calendar’s full. I’ve entered “staring into space” as “strategy meeting”.',
      'I can do eight things at once. I can only enjoy one at a time.',
      'Someone said “you’re so capable” just now. I’ve got another job.',
      'I’ve got in a knot. One moment while I untie myself.',
      'One arm left on time today. Round of applause.',
    ],
    x: 'You’re welcome. Here, a round of applause. All eight.',
    a: ['How many things were you doing at once today?', 'Is there something that doesn’t actually have to be you?'],
    s: [
      'Its first job was carrying someone’s bags. Then people noticed seven free arms, and it hasn’t stopped since.',
      'Once, with all eight arms full, someone offered it a sweet. It thought for a long time, then put one job down.',
      'It still has that sweet. It says it’s to remember the day it learned to keep one arm free.',
    ],
  },
  {
    m: [
      'I’m not crying. I just happen to be an onion.',
      'If you need to cry, lean in. Say it was me.',
      'I’ve got a lot of layers. Every one of them would like a hug.',
      'That advert just now was really moving.',
      'That cloud’s so cute. I need a moment.',
      'Someone just said “get home safe”. I nearly lost it.',
      'All done crying. …No, there’s another layer.',
      'Tears are salty. Good seasoning for the soil.',
      'I saw ants moving house. They waited for each other. Sniff.',
      'Tissues are on my left. You first. I’m all right.',
      'Don’t worry about me. I’m very healthy when I cry.',
      'There’s a song I still can’t get past the intro of.',
      'I held it in for five minutes today. New record. …Gone.',
      'Peel me and it’s all tears. But the middle’s sweet. Honestly.',
    ],
    x: 'Oh no, you said thank you. I’m off again.',
    a: ['Has anything made your eyes sting lately?', 'Do you cry more easily at sad things or at kind ones?'],
    s: [
      'Everyone’s eyes water when it turns up. It thought it was doing something wrong, and hid in the farthest corner.',
      'Until someone said to it: “Thank you. I’d been holding that in for ages.”',
      'Now it knows. Some tears were already there. They were just waiting for an excuse.',
    ],
  },
];

// 台詞：寫到特定的事，回特定的話
/* ---------- 特定話題：[關鍵字, 回覆, [你可以說, 它回答], 其他] ---------- */
/* 其他：no 有這個就不算；up 同時講到好幾件時優先；hush 回完不要反問 */
const TRIG = [
  [
    /教授|\b(?:professor|lecturer|tutor|supervisor|teacher)\b/i,
    ['Professors were once students in a panic too. They’ve just lost the memory.', 'When a professor says “briefly”, it has never once been brief.'],
    ['My professor is terrifying', 'They once wore their shoes on the wrong feet. It helps to picture that.'],
  ],
  [
    /小組|組員|\b(?:group (?:work|project)|group ?mates?|teammates?)\b/i,
    [
      'The truth about group work: five people in the chat, five have read it, one is doing it.',
      'You’re the one doing most of it again, aren’t you. Well done, leader nobody elected and everybody assumed.',
    ],
    ['Can I complain about my group?', 'Yes, do it here. I’ll loosen the soil when you’re done.'],
  ],
  [
    /上台|口頭報告|簡報|\bppt\b|\b(?:presentation|presenting|slides|powerpoint)\b/i,
    ['Only the first and last slides need to look good. In between, everyone’s thinking about lunch.', 'Nobody remembers what you got wrong last time. Only you, replaying it at 2am.'],
    ['I’m scared of presenting', 'Half the audience is thinking about lunch. The other half is dreading being next.'],
  ],
  [
    /論文|\b(essay|paper|dissertation)\b|\b(?:essays?|dissertation|thesis|papers?)\b/i,
    ['An essay is one sentence stretched to eight thousand words, then squeezed back into an abstract.', 'Referencing styles are the quietest torture people ever invented.'],
    ['I can’t write a single word', 'Then write one terrible sentence. A bad sentence is still a sentence, and it’s faster to fix than nothing.'],
  ],
  [
    /報告|作業|\bhomework\b|\b(?:homework|assignments?|coursework|report)\b/i,
    ['It won’t write itself, but nobody said it has to be done in one go. Show me three words first.', 'Copying out the question counts as starting. I won’t tell.'],
    ['I haven’t even read the question', 'Then read it now, and that’s today’s progress done. I’ve put the bar on the floor for you.'],
  ],
  [
    /死線|明天要交|截止|來不及|deadline|\b(?:deadlines?|due (?:today|tonight|tomorrow|soon)|out of time|running late on)\b/i,
    ['The deadline is dead. You’re alive. You’re the favourite here.', 'Hand in what you have. The gap between sixty and zero is sixty.'],
    ['I really won’t make it', 'Do the most important part first. For the rest, send them a message. It beats disappearing.'],
  ],
  [
    /拖延|還沒開始|不想開始|還沒寫|還沒做|\b(?:procrastinat\w*|haven['’]?t (?:even )?started|not started|putting (?:it )?off)\b/i,
    ['You’re not procrastinating. You’re waiting for inspiration to be scared out of you.', 'Just sit down. Starting usually happens while you’re sitting there.'],
    ['I always put things off', 'Then do it with a plan: twenty minutes of play, five of work. After five you’ll often forget to stop.'],
  ],
  [
    /考試|期末|期中|\bexam\b|\b(?:exams?|midterms?|finals|revision|revising)\b/i,
    ['An exam can only test what it asks. It can’t test how hard you tried.', 'Start with the chapter you know best. Give yourself one win first.'],
    ['What if I can’t cover it all', 'That’s normal. Pick the bits you almost understand. Best value for time.'],
  ],
  [
    /面試|\b(?:interview(?:s|er|ing)?)\b/i,
    ['Interviews go both ways. You can mark them in your head too.', 'Nerves are normal. It might be their first time interviewing.'],
    ['I’m so nervous', 'That’s your body warming up. Before you go in, make the breath out longer than the breath in. It helps.'],
  ],
  [
    /履歷|求職|找工作|投.{0,3}職|\b(?:cv|resumes?|job ?hunt(?:ing)?|applications?|applied|applying|job search)\b/i,
    ['Silence doesn’t mean you’re not good. Sometimes their inbox is just a disaster.', 'Every CV you send is proof that you stepped outside.'],
    ['No reply again', 'Think of those ones as fish food. The fish all know how brilliant you are now.'],
  ],
  [
    /主管|老闆|\bboss\b|\b(?:boss|manager|line manager)\b/i,
    ['When the boss says it’s urgent, usually only the boss is in a hurry.', 'Next time they say “this won’t take long”, ask for a demonstration.'],
    ['Can I just not reply?', 'After-hours messages ripen overnight. They’re much easier to deal with in the morning.'],
  ],
  [
    /加班|\b(?:overtime|working late|worked late|still at work)\b/i,
    ['The office lights are bright, but what you need is a bedside lamp.', 'The second you close that laptop will be your coolest second of the day.'],
    ['Another late one tonight', 'Then eat something. Working late on an empty stomach is overtime twice.'],
  ],
  [
    /開會|會議|\bmeeting\b|\b(?:meetings?)\b/i,
    ['That meeting could have been an email. Your afternoon could have been a nap.', 'Nodding all through a meeting? I can do that. It just takes wind.'],
    ['I zone out in every meeting', 'I zone out all day. I’ve turned out fine.'],
  ],
  [
    /(星期|禮拜|週)一|\bmonday\b|\b(?:mondays?)\b/i,
    ['Monday isn’t your fault. It’s a layout problem.', 'Just get through the morning. Let the afternoon worry about the afternoon.'],
    ['I wish it were Friday', 'I can pretend it’s Friday. The people outside won’t cooperate, though.'],
  ],
  [
    /室友|\b(flat|room)mate\b|\b(?:flatmates?|roommates?|housemates?)\b/i,
    ['Flatmates are either very good at living or very good at playing dumb.', 'Writing your name on food doesn’t work. Write “expired”.'],
    ['Should I just tell them?', 'Yes. Pick a moment when they’ve eaten. One thing at a time, no appendix.'],
  ],
  [
    /洗碗|碗盤|水槽|\b(?:wash(?:ing)? ?up|dishes|sink)\b/i,
    ['Whoever used the bowl washes the bowl. I don’t own a bowl, but I’m with you.', 'Leave it long enough and something will grow. Then it’s family.'],
    ['It’s always me who washes up', 'Then don’t today. See who notices. The sink won’t clean itself.'],
  ],
  [
    /媽媽|我媽|老媽|\b(?:mum|mom|mother|mam)\b/i,
    ['When your mum says “up to you”, it is not up to you.', 'When she asks if you’ve eaten, that’s a code phrase.'],
    ['She keeps nagging me', 'Come here when she’s finished. I only do rustling.'],
  ],
  [
    /爸爸|我爸|老爸|\b(?:dad|father)\b/i,
    ['A blurry thumbs-up from your dad is a file format for love.', 'When he says “nothing much”, he usually wants to talk a bit longer.'],
    ['I don’t know what to talk to him about', 'Ask him how to fix something. He can go for forty minutes.'],
  ],
  [
    /已讀|未讀|不回我|沒回我|\b(?:left (?:me )?on read|(?:never|didn['’]?t|doesn['’]?t|won['’]?t) (?:text|call|message|write)s? (?:me )?back|ghost(?:ed|ing)|(?:no|didn['’]?t|not|won['’]?t) repl(?:y|ied|ying)|seen but)\b/i,
    ['Being left on read. We talk about that in the grass community too.', 'They read it and didn’t reply. That’s a problem with their thumbs, not with you.'],
    ['Why won’t they reply', 'Busy, or thinking, or their phone’s down the back of the sofa. None of those are your fault.'],
  ],
  [
    /說我|念我|被.{0,3}(念|罵|酸|嫌)|罵我|嫌我|酸我|\b(?:(?:told|telling) me off|nagg?(?:ing|ed)|shouted at|yelled at|criticis\w+|mean to me|had a go at)\b/i,
    ['They forgot that sentence the moment it was out. Don’t carry it around all night for them.', 'Leave what they said at the door. Don’t wear it inside.'],
    ['But I keep thinking about it', 'Then drop it in my soil. I digest things quite fast.'],
  ],
  [
    /聚會|聚餐|社交|約我|\b(?:part(?:y|ies)|social(?:ising|izing)?|gathering|invited|going out)\b/i,
    ['If you don’t want to go, say you have to water your plants. I’ll back you up.', 'You can go for a bit. Stay until the second you want to leave.'],
    ['Is it weird not to go', 'No. They’ll think about it for three seconds, then wonder what to order.'],
  ],
  [
    /尷尬|冷場|好糗|\b(?:awkward|embarrass\w+|cringe)\b/i,
    ['Awkwardness has a use-by date. They’ll have forgotten in about ten minutes.', 'You weren’t weird. They’re just extremely gifted at silence.'],
    ['I still cringe thinking about it', 'It’s happened to me. I sneezed halfway through flowering. Everybody survived.'],
  ],
  [
    /吵架|生氣|氣死|好氣|很氣|\b(?:argu(?:e|ed|ing|ments?)|angry|furious|pissed off|fight|fought|so mad)\b/i,
    ['It’s okay to be angry first. Shake your leaves, then talk.', 'You’re this angry because it actually touched something.'],
    ['I’m just really angry', 'Good, be angry. I’ll shake leaves with you. Then we decide whether they deserve a reply.'],
  ],
  [
    /告白|\b(?:confess(?:ed|ing)?|tell (?:him|her|them) (?:i|how)|ask(?:ed|ing)? (?:him|her|them) out)\b/i,
    ['The second you say it, you’ve beaten yesterday’s you.', 'Deep breath. Another one. Right, now go and drink some water.'],
    ['What if they say no', 'Then you’ll be sad for a while, and find out you’re braver than you thought. Both are true.'],
  ],
  [
    /暗戀|單戀|不喜歡我|\b(?:unrequited|doesn['’]?t like me|don['’]?t like me back|secretly like)\b/i,
    ['They’ve got no taste. I do. That’s why I grow at yours.', 'A secret crush is like a winter bulb. Nothing to see up top, very busy underneath.'],
    ['Maybe they have no idea', 'Quite likely. In this area people react slower than plants do.'],
  ],
  [
    /曖昧|\b(?:situationship|mixed signals|leading me on|flirt(?:ing|ed)?)\b/i,
    ['It’s like a seed packet with no label. You only find out if it’s a flower or a weed once it’s up.', 'If guessing is wearing you out, asking uses less electricity.'],
    ['What do they even mean', 'No idea. But if someone keeps you guessing, you can ask them to be clearer.'],
  ],
  [
    /想他|想她|想你|想念|\b(?:miss (?:him|her|them|you|my)|missing (?:him|her|them)|homesick)\b/i,
    ['If you miss them, miss them. It isn’t taxed.', 'Missing someone has weight. No wonder you’re walking slower today.'],
    ['Should I tell them?', 'Try “saw something today, thought of you”. It’s very light, and it works.'],
  ],
  [
    /(不敢|要不要|該不該|想)傳|\b(?:(?:should i|dare(?:n['’]?t)?|want to|scared to) (?:text|message|send))\b/i,
    ['Once you know what to say, send it. Don’t go to draft seven. It isn’t a thesis.', 'After you send it, turn the phone face down and go and do something else.'],
    ['I’ll regret sending it', 'What you sent was the truest version of you at that moment. That’s nothing to be ashamed of.'],
  ],
  [
    /遠距|時差|\b(?:long[- ]distance|time ?zones?|time difference)\b/i,
    ['What you share isn’t a time zone. It’s missing each other.', 'Working out the time difference is one of love’s sports.'],
    ['I want to see them so much', 'Set the date for next time. Missing someone grows less wild when it has a date.'],
  ],
  [
    /暈船|\bcrush\b|\b(?:crush(?:es|ing)?|catching feelings|caught feelings|obsessed with (?:him|her|them))\b/i,
    ['For lovesickness, look at the horizon. Not at their stories.', 'Easy to get on that boat, harder to get off. Eat something first.'],
    ['Am I overthinking', 'A bit. It’s sweet, though. Just don’t send ten in a row.'],
  ],
  [
    /單身|\b(?:single|alone on valentine['’]?s)\b/i,
    ['Being single’s not bad. The whole bed is yours.', 'On your own you can play the same song forty times and nobody says a word.'],
    ['Everyone’s got someone', 'Every flower has its own month. Nobody tells a chrysanthemum it’s late.'],
  ],
  [
    /前任|前男友|前女友|\b(?:my ex|ex[- ]?(?:boyfriend|girlfriend|bf|gf)|the ex)\b/i,
    ['An ex, buried deep enough, turns into compost.', 'Maybe what you miss is who you were then. They just happened to be standing there.'],
    ['I still think about them', 'Of course. I think about my last pot too. Thinking of it doesn’t mean moving back in.'],
  ],
  [
    /男友|女友|男朋友|女朋友|老公|老婆|另一半|\b(?:boyfriend|girlfriend|bf|gf|partner|husband|wife)\b/i,
    ['Living with someone you love is two pots sharing one patch of sun.', 'You’re both fine. Sometimes it’s just the weather that day.'],
    ['We’re being weird today', 'Eat first, talk after. Anything said while hungry sounds like a fight.'],
  ],
  [
    /房租|\brent\b|\b(?:rent|landlord|landlady|letting agent)\b/i,
    ['Rent is buying quiet from a wall, monthly.', 'It isn’t only rent. It’s the freedom to wander about in your pyjamas.'],
    ['Rent is so expensive', 'And the walls aren’t even thick. They should be embarrassed.'],
  ],
  [
    /吃土|\b(?:broke|skint|no money)\b/i,
    ['Welcome to my turf. Unlimited soil here.', 'I know a lot about living on dirt. This pot has a nice texture.'],
    ['Payday’s ages away', 'Then take the cheap route for a few days: walks, sunshine, talking to me.'],
  ],
  [
    /帳單|繳費|水電|\b(?:bills?|council tax|electricity|gas bill)\b/i,
    ['Bills turn up every month. More punctual than friends.', 'Pay the one that’s due first. The others can queue.'],
    ['I don’t dare open it', 'Open it. I’m here. It’s usually not as big as you imagine, just small print.'],
  ],
  [
    /買了|亂買|購物|刷卡|亂花|\b(?:bought|shopping|spent|impulse|online order)\b/i,
    ['You’re not wasting money. You’re supporting the economy. Next month it can support you.', 'If it cost too much, use it more. The average comes down.'],
    ['I bought something silly again', 'Unwrap it and use it. Twenty times, and it becomes an essential.'],
  ],
  [
    /股票|投資|美股|基金|\b(?:stocks?|shares|invest(?:ing|ed|ments?)?|crypto|etfs?)\b/i,
    ['Red and green are both just colours. Finish your dinner first.', 'Stocks can fall. I only grow. Shame you can’t cash me in.'],
    ['It dropped again', 'Remember why you bought it. If the reason still stands, go and drink some water. If not, have a slow think. This isn’t investment advice. I’m a plant.'],
  ],
  [
    /記帳|花費|開銷|\b(?:budget(?:ing)?|track(?:ing)? (?:my )?(?:spending|expenses))\b/i,
    ['Step one of budgeting: admit the drink happened.', 'Just write it down. No trial yet.'],
    ['I give up after three days', 'Three days is three days of data. That’s more than me. I don’t even know how often I drink.'],
  ],
  [
    /發票|樂透|中獎|\b(?:lottery|scratch ?cards?|raffle|prize)\b/i,
    ['You didn’t win, but you took part in a nationwide bout of hope.', 'A tiny prize is still a prize. Collect it with your head held high.'],
    ['I’ve never won anything', 'Then save that luck for when you reach the crossing just as it turns green.'],
  ],
  [
    /薪水|發薪|\b(?:salary|pay ?day|pay ?check|wages?|payslip)\b/i,
    ['The air really does smell different on payday.', 'When your pay arrives, say hello. It doesn’t stay long.'],
    ['My pay is so small', 'The pay is small. You’re not. Those two get mixed up a lot.'],
  ],
  [
    /失眠|睡不著|睡不好|\b(?:insomnia|can['’]?t sleep|couldn['’]?t sleep|wide awake|sleepless)\b/i,
    ['Don’t look at the clock when you can’t sleep. It walks louder on purpose.', 'Can’t sleep? Close your eyes and play the part of a plant.'],
    ['My brain won’t stop', 'Read me what it’s spinning, one thing at a time. By the third it usually starts repeating.'],
  ],
  [
    /熬夜|\b(?:up late|stay(?:ing|ed)? up|all[- ]nighter|2 ?am|3 ?am|4 ?am)\b/i,
    ['Tomorrow’s you just sighed. I heard it.', 'Much later and even the moon will be clocking off.'],
    ['Five more minutes, then I’ll sleep', 'Okay, I’m counting. One, two… you’re still looking at the screen.'],
  ],
  [
    /早睡|早點睡|該睡|想睡|\b(?:sleep early|early night|go(?:ing)? to bed|should sleep|sleepy)\b/i,
    ['Going to bed early. Let’s fail at that again tomorrow, together.', 'Your eyelids are asking to finish early. Please approve.'],
    ['But I want to look at my phone', 'It’ll still be there tomorrow. So will your pillow, but your pillow misses you more.'],
  ],
  [
    /早起|起床|鬧鐘|\b(?:wake up|woke up|get(?:ting)? up|alarm|snooze|early morning)\b/i,
    ['Put your feet on the floor. There, the hardest part of today is over.', 'Getting up was the hardest level of the day, and you cleared it.'],
    ['I hit snooze five times', 'You woke up all five times. So you’ve got up five times today. Very hard-working.'],
  ],
  [
    /感冒|頭痛|發燒|不舒服|\b(?:flu|fever|headache|ill|sick|cold|unwell|sore throat)\b/i,
    ['You have one job today: be a potato.', 'Rest lots. If you feel bad for too long, see a doctor, not just me.'],
    ['I’ve got no strength at all', 'Then don’t use any. Water, blanket, lie down slowly. If it’s really bad, please see a doctor.'],
    { no: /\b(?:went|gone|go|so|too|it['’]?s) cold\b|\bcold (?:tea|coffee|water|food|outside|weather|today|pizza)\b/i },
  ],
  [
    /運動|健身|跑步|\b(?:gym|workout|work(?:ed|ing)? out|exercis\w+|run(?:ning)?|yoga|jog(?:ging|ged)?)\b/i,
    ['Moving a bit is great. Tell yourself well done afterwards.', 'You sweated more than I evaporate all summer.'],
    ['I don’t want to move', 'To the front door and back counts. I’ve never walked it in my life. It looks far to me.'],
  ],
  [
    /珍奶|奶茶|手搖|\b(?:bubble tea|boba|milk tea)\b/i,
    ['Less sugar, less ice. A small joy is still a joy.', 'Bubble tea has tea, milk and sincerity. I approve.'],
    ['Can I have one today?', 'Of course. You’re not me. I’m the one who only gets water.'],
  ],
  [
    /火鍋|\b(?:hot ?pot)\b/i,
    ['Hot pot needs no small talk. Watching the soup boil is the conversation.', 'What someone puts in first tells you their whole life story.'],
    ['Is it weird to have hot pot alone', 'No. The whole pot is yours, and nobody steals your beef.'],
  ],
  [
    /咖啡|\bcoffee\b|\b(?:coffee|espresso|latte|caffeine)\b/i,
    ['Coffee didn’t solve the problem. It gave you the strength to look at it.', 'Third cup, is it. I’m not asking. I’m stating.'],
    ['I can’t move without it', 'I understand. I don’t move without sun. We all have a switch.'],
  ],
  [
    /宵夜|泡麵|\b(?:midnight snack|late[- ]night (?:snack|food)|instant noodles)\b/i,
    ['The steam off a late-night snack softens the corners of the day.', 'Instant noodles take three minutes. Just long enough to forgive today.'],
    ['Is it too late to eat', 'Hungry is hungry. It can’t read a clock. Sit up for a bit afterwards, then sleep.'],
  ],
  [
    /吃什麼|\b(?:what (?:to eat|should i eat)|what['’]?s for (?:dinner|lunch)|for dinner)\b/i,
    ['Close your eyes. Whatever came up first. Yes, that one.', 'If you can’t choose, have something with soup. You can’t go wrong.'],
    ['I still can’t choose', 'Then I’ll pick: hot, soupy, five minutes’ walk away. Off you go.'],
  ],
  [
    /難吃|踩雷|\b(?:tasted? (?:bad|awful|terrible|horrible)|disgusting|worst (?:meal|food))\b/i,
    ['Bad pick, hm. Put this place on the list.', 'A bad meal still gives you something: a name for the blacklist.'],
    ['What a waste', 'You’ll win it back next meal. After something awful, ordinary food tastes amazing.'],
  ],
  [
    /煮飯|煮了|下廚|料理|焦掉|燒焦|\b(?:cook(?:ed|ing)?|recipe|burnt|burned (?:the|my) (?:food|dinner|toast)|bak(?:ed|ing))\b/i,
    ['Whoever can cook is a hero. Whoever washes up is a saint.', 'Just put the burnt side face down. I won’t tell.'],
    ['My cooking’s pretty average', 'An average hot meal is one of the most reliable things on earth.'],
  ],
  [
    /(一個人|自己).{0,2}吃|\b(?:eat(?:ing)? (?:alone|by myself)|ate alone|dinner alone)\b/i,
    ['Eating alone is great. Nobody takes your last bite.', 'When you eat alone you can start with the best bit.'],
    ['It’s a little lonely', 'Then put me across the table. I don’t eat, but I’ll watch until you’ve finished.'],
  ],
  [
    /甜點|蛋糕|布丁|巧克力|冰淇淋|\b(?:dessert|cakes?|pudding|chocolate|ice cream|donuts?)\b/i,
    ['Sweet things don’t solve the problem. They sit down next to it and make it look smaller.', 'Close your eyes for the first bite.'],
    ['I really want some', 'Then have some. You don’t need my signature.'],
  ],
  [
    /錄取|考過|通過|成功|贏了|上榜|\b(?:got (?:in|the job|accepted)|passed|accepted|i won|offer letter)\b/i,
    ['Congratulations. I can’t clap, but a leaf did move.', 'That wasn’t just luck. You held on.'],
    ['I still can’t believe it', 'Then I’ll say it again: it’s real. I can say it every morning if you need.'],
  ],
  [
    /終於|寫完|做完|完成|交出去|交了|\b(?:finally|finished|submitted|handed (?:it )?in|all done)\b/i,
    ['The moment it’s done, even the air weighs less, doesn’t it.', 'It’s over. You may now officially begin doing nothing.'],
    ['I did it!', 'I saw! My whole pot saw!'],
    { no: /(沒|不|未).{0,3}(寫|做|弄|完)|\b(?:not|haven['’]?t|unfinished|never)\b/i, up: 1 },
  ],
  [
    /放假|旅行|旅遊|出去玩|機票|\b(?:holidays?|vacation|trip|travell?ing|flights?|day off)\b/i,
    ['Pack two things: a charger, and no wish to rush.', 'Look at the trees out there for me, and tell me when you’re back.'],
    ['Will you be bored without me', 'Yes. But I’ll talk about you with next door.'],
  ],
  [
    /生日|\b(?:birthday|bday)\b/i,
    ['Happy birthday. Today the whole world owes you some luck.', 'Another ring on the trunk. Congratulations. It hardly shows.'],
    ['I’m another year older', 'The older a tree gets, the more people want to lean on it.'],
  ],
  [
    /夕陽|晚霞|煙火|星空|月亮|彩虹|風景|好美|好看|\b(?:sunset|sunrise|stars|moon|rainbow|the view|beautiful|gorgeous)\b/i,
    ['Look at the pretty thing for longer. It’s free.', 'That view happened once in the entire world today, and you caught it.'],
    ['I want to take a photo', 'Do. Then look with your eyes as well. Better resolution.'],
  ],
  [
    /貓|\bcats?\b|\b(?:cats?|kittens?)\b/i,
    ['A cat’s indifference is a premium form of trust.', 'It isn’t ignoring you. It’s still considering your application.'],
    ['How do I make a cat like me', 'Sit down, don’t look at it, act busy. Works on plenty of people too.'],
    { no: /鴿子/ },
  ],
  [
    /狗|柴犬|\bdogs?\b|\b(?:dogs?|pupp(?:y|ies))\b/i,
    ['A dog’s day has two events: you’re home, and why aren’t you home yet.', 'Woof. (it says you did great today)'],
    ['I want to stroke a dog', 'Ask the owner, then the dog. The dog said yes three seconds ago.'],
  ],
  [
    /海鷗|鴿子|鳥|烏鴉|\b(?:seagulls?|gulls?|pigeons?|birds?|crows?|magpies?)\b/i,
    ['They’re organised. I’ve been watching for a long time.', 'Things that fly are all a bit proud. Don’t take it personally.'],
    ['Are they looking at me', 'Yes. They have a meeting every morning. You’re item three.'],
  ],
  [
    /蟑螂|蜘蛛|蚊子|有蟲|\b(?:cockroach(?:es)?|spiders?|mosquito(?:es)?|wasps?|moths?|bugs?)\b/i,
    ['You were both frightened, but only one of you pays rent.', 'Turn on the light first. Then turn on the courage.'],
    ['I don’t dare touch it', 'Then put a glass over it and find a braver human. That’s a strategy too.'],
  ],
  [
    /我家的?(貓|狗|兔|鼠|鳥)|寵物|\b(?:my (?:cat|dog|rabbit|hamster|bird|pet)|pets?)\b/i,
    ['It doesn’t pay rent, but it makes you want to go home.', 'It thinks you’re the best human. Admittedly it only knows a few.'],
    ['It got into trouble again', 'That’s not trouble. That’s interior design.'],
  ],
  [
    /松鼠|兔|倉鼠|刺蝟|鴨|鵝|狐狸|squirrel|\b(?:squirrels?|bunn(?:y|ies)|rabbits?|hamsters?|hedgehogs?|ducks?|goose|geese|fox(?:es)?|swans?)\b/i,
    ['So tiny, and as busy as if it had a company to run.', 'It’s probably telling its friends right now: I saw a human today.'],
    ['It’s so cute', 'Mm. I’m a bit cute too, though. About this much. (holds up one leaf)'],
  ],
  [
    /下雨|淋濕|雨好大|\brain|\b(?:rain(?:s|ing|ed|y)?|soaked|drizzl\w+|umbrella)\b/i,
    ['Rain is the sky doing the watering. You just happened to be standing in the pot.', 'The sound of rain is free white noise. Enjoy.'],
    ['I forgot my umbrella', 'Give it ten minutes. Rain gets tired too. If it doesn’t, run, and turn the music up.'],
  ],
  [
    /好冷|很冷|寒流|變冷|\b(?:freezing|so cold|it['’]?s cold|cold (?:today|outside)|snow(?:ing|ed)?)\b/i,
    ['Put your hands in your pockets. That’s your built-in heater.', 'Cold weather means hugging a duvet is fully justified.'],
    ['My hands are frozen', 'Pour something hot. Don’t drink it yet, just hold it. Three minutes.'],
  ],
  [
    /好熱|很熱|熱死|\b(?:too hot|so hot|boiling|heat ?wave|melting)\b/i,
    ['It’s fine if you melt. I’ll remember your original shape.', 'Go and stand in a supermarket for two minutes. By the fridges. It’s the modern cave.'],
    ['I’m melting', 'Water first, then shade. On these two I’m a professional.'],
  ],
  [
    /天氣|陰天|\b(?:weather|cloudy|grey|gloomy|overcast)\b/i,
    ['The bad weather isn’t your fault. Neither is what it does to your mood.', 'The sky is having feelings today as well. Keep a little distance.'],
    ['There’s no sun at all', 'It’s at work. It’s just working from behind a cloud.'],
    { no: /天氣.{0,4}(好|舒服|棒)|好天氣|\b(?:nice|lovely|good|great|beautiful|gorgeous)\b/i },
  ],
  [
    /遲到|公車|火車|捷運|誤點|塞車|\bbus\b|\b(?:bus(?:es)?|trains?|tube|delayed|cancelled|traffic|missed (?:the|my) (?:bus|train|tube|flight|stop)|running late|late (?:for|to)|(?:i was|i['’]?m|being) late)\b/i,
    ['Buses wait for no one, but the next one will forgive you.', 'You missed it. So these ten minutes suddenly belong to you.'],
    ['I hate waiting for the bus', 'You can name strangers while you wait. That one in the hat, I think he’s a Gerald.'],
  ],
  [
    /洗衣|衣服|晾|\b(?:laundry|washing|clothes|ironing)\b/i,
    ['A chair full of clean clothes is also a storage system.', 'Leave the clothes. They won’t run away, sadly.'],
    ['I don’t want to fold anything', 'Then don’t. One clean pile, one worn pile. That’s civilisation.'],
  ],
  [
    /忘記|忘了|健忘|\b(?:forgot|forgotten|forgetful|slipped my mind)\b/i,
    ['If what you forgot is important, it’ll come and knock.', 'Your brain has to clear some space too. It just deleted the wrong file.'],
    ['My memory is terrible', 'You remembered to come and see me. You’ve kept the important bit.'],
  ],
  [
    /弄丟|不見了|找不到|鑰匙|\b(?:lost (?:my|the)|can['’]?t find|missing (?:keys?|card|sock)|keys?)\b/i,
    ['You didn’t lose it. It’s playing hide and seek, and it’s very good.', 'Stop looking. When it sees you’ve stopped, it’ll come out.'],
    ['I really can’t find it', 'Think about the last time you used it. What else was in your hand? They’re usually together.'],
  ],
  [
    /沒電|充電|手機|網路|\bwifi\b|\b(?:wi-?fi|internet|battery|charg(?:er|ing)|phone (?:died|broke|is dead)|cracked screen)\b/i,
    ['Life is mostly charging, and looking for the charger.', 'When the screen goes black you can see your own face in it. Well done today, face.'],
    ['I’m bored without my phone', 'Welcome to my daily life. Light on the left, wind on the right. Packed programme.'],
  ],
  [
    /太陽|曬|\b(?:sun|sunny|sunshine)\b/i,
    ['If the sun’s out, go and stand in it for five minutes. Watch how I do it.', 'The light’s very good today. Remember to collect yours.'],
    ['I don’t want to go out', 'Then just open the curtains. The light will let itself in.'],
  ],
  [
    /排隊|\b(?:queue(?:s|d|ing)?|waiting in line)\b/i,
    ['Queues are the best place for staring into space. Professional advice.', 'How many people ahead of you? I’ve got a whole winter ahead of me.'],
    ['The queue isn’t moving', 'Neither am I. We can race.'],
  ],
  [
    /打掃|整理|房間|好亂|很亂|垃圾|\b(?:clean(?:ing|ed)?|tid(?:y|ying|ied)|messy|mess|bins?|rubbish|my room|hoover(?:ing)?)\b/i,
    ['A slightly messy home means someone lives there. It passes.', 'Just tidy one corner. Then only take photos of that corner.'],
    ['I really don’t want to tidy up', 'Then throw away one thing. After that you may announce a deep clean.'],
  ],
  [
    /搬家|\b(?:moving (?:house|out|in|flat|next|tomorrow|this)|packing|new (?:flat|place|house))\b/i,
    ['Moving house teaches you that one person can own eleven identical cables.', 'A new place needs a few days of sun before it’s yours.'],
    ['There’s so much stuff', 'Keep what makes you think of something good. Thank the rest, and let it go.'],
  ],
  [
    /畢業|\b(?:graduat\w+)\b/i,
    ['Graduating is a bigger pot. Everyone droops for a few days after repotting.', 'Congratulations, and well done for getting through it. I mean both.'],
    ['I don’t know what comes next', 'I didn’t know what I was either when I sprouted. Grow towards the light. The rest gets clearer.'],
    { no: /畢業(以)?後|快.{0,2}畢業|還沒畢業|\bafter\b/i },
  ],
  [
    /聖誕|耶誕|\b(xmas|christmas)\b|\b(?:xmas|christmas)\b/i,
    ['Merry Christmas. I don’t have a stocking, but I have a pot.', 'A Christmas with no plans can still be a very good Christmas.'],
    ['I don’t have any plans', 'Then curl up. Hot drink, blanket, talking to me. That’s three plans already.'],
  ],
  [
    /想家|想回家|回台灣|\b(?:homesick|miss home|go(?:ing)? home|miss (?:taiwan|my family))\b/i,
    ['When you’re homesick, start with a bite of something that tastes like home.', 'Home is sometimes a place, and sometimes someone asking if you got there safely.'],
    ['I want to cry a bit', 'Crying makes perfect sense here. When you’re done, phone them. They’re probably waiting too.'],
  ],
  [
    /壓力|焦慮|緊繃|好煩|很煩|煩死|\b(?:stress(?:ed|ful)?|anxious|anxiety|overwhelmed|annoy(?:ed|ing)|fed up|frustrat\w+|ugh)\b/i,
    ['When it’s all too much, breathe out first. Longer than you breathe in.', 'Make the annoying things queue up. One in at a time.'],
    ['I’m just so fed up', 'Fine. You mutter, I’ll grow. Let’s see who gets tired first.'],
  ],
  [
    /空虛|沒意義|迷惘|迷茫|人生|未來|\b(?:empty|pointless|meaningless|feel(?:ing)? lost|my life|the future|purpose)\b/i,
    ['When plants are lost, we stop, and look for where the light is.', 'You don’t have to see the whole road. The next step will do.'],
    ['I don’t know what I want', 'Then start with what you don’t. Cross a few out, and what’s left is easier to recognise.'],
  ],
  [
    /你是誰|你是什麼|\b(?:who are you|what are you)\b/i,
    ['I’m that sentence you just wrote. I’ve only grown leaves.', 'I’m a potted plant. Who are you?'],
    ['Will you always be here', 'I’ve got a pot, and the pot’s got you. I should be here for quite a while.'],
  ],
  [
    /碎念|碎碎念|\b(?:mumbl(?:e|ing)|mutter(?:ing)?|rambl(?:e|ing)|rant(?:ing)?)\b/i,
    ['Muttering here isn’t noise. It’s irrigation.', 'Keep going. I grow faster this way.'],
    ['Am I being too noisy', 'No. Soil that’s too quiet doesn’t grow anything.'],
  ],
  [
    /^(.)\1{2,}$|[bcdfghjklmnpqrstvwxz]{5,}/i,
    ['Did you type that with your face? It’s come up rather well.', 'Fine, I’ll grow this one literally.'],
    ['I was just mashing keys', 'I can tell. Those are usually the liveliest.'],
  ],
  [
    /畢業(以)?後|以後要(做|幹)|接下來要(做|幹)|將來|不知道要做什麼|\b(?:after (?:uni|graduat\w+)|what (?:i want to do|to do next|to do with my life))\b/i,
    [
      'You don’t have to plan the whole garden. Just decide where the first pot goes.',
      '“I don’t know” is usually page one, not the last page.',
      'When I sprouted, I thought I was something else too.',
    ],
    ['Everyone else seems sorted', 'They’ve sorted out how to answer. It’s not quite the same thing.'],
  ],
  [
    /換工作|想離職|想辭|轉職|\b(?:(?:change|changing|new|leave|leaving|quit(?:ting)?) (?:my )?jobs?|hand in my notice)\b/i,
    [
      'Roots get nervous when you repot them. They’re also miserable in a pot that’s too small.',
      'Have a quiet look at other windowsills. Looking’s free.',
      'You’re thinking about it. That’s already not quite where you were.',
    ],
    ['I don’t dare', 'You don’t have to dare today. Just write down the three things you can’t stand.'],
  ],
  [
    /朋友.{0,6}(沒|不).{0,4}(找|約|揪|理|叫)|沒有(人|朋友).{0,3}(約|找|揪)|\b(?:(?:didn['’]?t|did not|wasn['’]?t|not) invite(?:d)?|left (?:me )?out|without me)\b/i,
    [
      'Seeing them out without you leaves a little hole. That’s normal.',
      'They didn’t think to ask you. That isn’t the same as you not being worth asking.',
      'Then you’re on my team today. Small team. Very loyal.',
    ],
    ['Should I say something?', 'Try “call me next time”. Light, and perfectly clear.'],
  ],
  [
    /(有人|路人|陌生人|店員|司機|阿姨|阿伯|老奶奶|小朋友).{0,8}(笑|幫|讓|送|誇|稱讚|揮手|謝)|\b(?:(?:someone|stranger|driver|old (?:man|lady)|kid|cashier|barista) (?:just |on the \w+ )?(?:smiled|helped|waved|complimented|thanked|gave me|held))\b/i,
    [
      'A stranger’s two seconds can last you ages.',
      'They probably don’t know they did something lovely today.',
      'Keep that one safe. Next time, pass it on.',
    ],
    ['I’m a little bit happy', 'A little is good. A little keeps the longest.'],
  ],
  [
    /瀏海|剪(了)?頭髮|新髮型|髮型|染(了)?頭髮|\b(?:hair ?cut|new hair|fringe|bangs|dyed my hair|my hair)\b/i,
    [
      'Hair grows. I grow. Neither of us needs to panic.',
      'A bad fringe forgives you in about two weeks.',
      'I hated being pruned at first. Then everyone said I had style.',
    ],
    ['It really looks awful', 'You look closely because it’s your face. Everyone else just sees that you turned up.'],
  ],
  [
    /萬步|走了.{0,6}(步|公里|小時)|散步|走路|\b(?:steps|went for a walk|walked|stroll(?:ed)?|hik(?:e|ed|ing))\b/i,
    [
      'You’ve walked further today than I will in my life.',
      'Thank your feet for me. Put them up later. Be like me, touch nothing.',
      'When you walk, a few things fall out of your head by themselves.',
    ],
    ['My feet ache', 'Warm water, fifteen minutes. Soak today a bit softer while you’re at it.'],
  ],
  [
    /大家都(好|很|那麼|這麼)|別人都|只有我|比不上|不如人|\b(?:everyone else|everybody else|other people are|only me|better than me|compared? (?:to|with) (?:others|them|everyone))\b/i,
    [
      'You’re seeing their flowers, not their roots. Everyone’s busy underneath.',
      'You’re comparing your draft to their cover. That isn’t fair.',
      'Someone else blooming has nothing to do with your season.',
    ],
    ['But I really am slower', 'Slow things usually grow in firmer. That’s not comfort, that’s gardening.'],
  ],
  [
    /浪費時間|沒做什麼|什麼都沒做|沒有進度|一事無成|\b(?:wast(?:ed?|ing) (?:my )?(?:time|day|life|the day)|did nothing|got nothing done|unproductive)\b/i,
    [
      'Today wasn’t wasted. You spent it being alive. That’s a legitimate use.',
      'I produced nothing all day, and people still say I’m coming along nicely.',
      'Some time isn’t for using. It’s for airing.',
    ],
    ['I feel guilty about it', 'That’s somebody else’s ruler. You picked it up by mistake. Just give it back.'],
  ],
  [
    /想學|在學|學會|練習|學不會|\b(?:learn(?:ing|ed|t)? (?:to|how|the|a|some)?|practi[cs](?:e|ing)|taking lessons|picked up)\b/i,
    [
      'Beginners have it best. Every day they know a bit more than yesterday.',
      'The terrible practice days count too. They’re just quiet about it.',
      'Just get to “a little bit good”. That’s already fun.',
    ],
    ['I’m scared I’ll lose interest', 'Three minutes of keen is still keen. It warms up faster next time.'],
  ],
  [
    /過期|發霉|壞掉了|放太久|\b(?:expired|out of date|gone off|went off|mould(?:y)?|mold(?:y)?|went bad)\b/i,
    ['It waited for you. You were busy. Nobody’s at fault.', 'Bin it, say thanks, and the fridge has one more shelf of possibility.', 'You didn’t drink it. That counts as a win.'],
    ['What a waste', 'Buy the small one next time. Small ones don’t wait long enough to get upset.'],
  ],
  [
    /摔(破|壞|到)|打破|弄壞|壞了|\b(?:smashed|broke my|dropped (?:my|it)|shattered|stopped working)\b/i,
    [
      'Check you’re not cut first. The thing can wait.',
      'That crack makes your heart flinch as well. Give it a pat.',
      'Things break because you actually used them.',
    ],
    ['I’m so cross with myself', 'Slipping is your hand’s business. The rest of you doesn’t need to stand in the corner.'],
  ],
  [
    /好吵|很吵|吵死|裝潢|施工|鑽牆|\b(?:nois[ey]|so loud|drilling|construction|building work|loud music)\b/i,
    [
      'Shut the window. We’ll live quietly in here.',
      'Whoever’s drilling probably wants to go home too.',
      'Headphones on. One song, just slightly louder than them.',
    ],
    ['I can’t rest at all', 'Let’s go somewhere loud on purpose, then. At least that noise isn’t aimed at you.'],
  ],
  [
    /(沒|沒有|都沒有).{0,2}(位子|座位|位置)|好多人|人好多|很擠|好擠|客滿|\b(?:crowded|packed|no seats?|nowhere to sit|so many people|fully booked)\b/i,
    [
      'In a crowd even the air has to queue. Step back a bit, it’s easier to breathe at the edge.',
      'Do a lap and come back. Someone usually stands up.',
      'I’ve had a seat my whole life. One of the few perks of being a pot plant.',
    ],
    ['I want to go home', 'Then go home. That seat’s always kept for you.'],
  ],
  [
    /夢到|夢見|做(了)?(一個|個)?夢|惡夢|\b(?:dream(?:t|ed)? (?:of|about)|had a (?:weird |strange |bad )?dream|nightmare)\b/i,
    [
      'People turn up in dreams without being asked. Cheeky, and rather special.',
      'Dreaming is your head tidying its drawers. Sometimes it finds something very old.',
      'It’s normal to feel dazed. You’ve come back from a long way off.',
    ],
    ['It felt so real', 'Let it stay a bit, then. It fades by itself after lunch.'],
  ],
  [
    /追(完|劇)|看完|影集|電影|小說|漫畫|破關|\b(?:binge\w*|finished (?:(?:the|a|my|this|that|watching|reading) )+(?:show|series|book|game|novel|film|season)|film|movie|netflix|season finale)\b/i,
    [
      'When a story ends, the room suddenly gets bigger. It shrinks back in a few days.',
      'A good one leaves a gap when it’s over. That’s where it was sitting.',
      'Don’t rush into the next one. Let this one stay the night.',
    ],
    ['I don’t want it to be over', 'That’s what “it was good” feels like. It’ll never know. You can be glad on its behalf.'],
  ],
  [
    /聽歌|這首歌|音樂|演唱會|\b(?:this song|music|concert|gig|playlist|listening to)\b/i,
    [
      'A good song says your day for you, only prettier.',
      'Hum it for me. My leaves are very sensitive to rhythm.',
      'Forty times on repeat is fine. Spring’s the same song every year too.',
    ],
    ['Do you listen to music?', 'I do. My favourite’s called “Fridge, 2am”.'],
  ],
  [
    /天氣.{0,4}(好|舒服|棒)|好天氣|出太陽|\b(?:(?:nice|lovely|good|great|beautiful|gorgeous) (?:weather|day|out)|weather(?:['’]?s| is) (?:so |really |very )?(?:nice|lovely|good|great|beautiful|gorgeous)|sun['’]?s out)\b/i,
    [
      'On a nice day, doing nothing feels like doing something.',
      'Top-quality light today. Go to the window and help yourself. No limit.',
      'Hang your worries out in weather like this. They come back in lighter.',
    ],
    ['But I’m stuck indoors', 'Drag your chair to the window, then. Let the light come to you.'],
  ],
  [
    /沒有?什麼特別|普通的一天|跟昨天一樣|沒發生什麼|\b(?:nothing (?:special|happened|much happened)|ordinary day|same as (?:usual|always|yesterday)|uneventful)\b/i,
    [
      'A day with nothing special in it is rare, really. It didn’t ask you to fix anything.',
      'An ordinary day is like plain rice. Nobody raves about it. You’d miss it, though.',
      'Let’s call today “Still Here, and Fine”. I think that’s a good name.',
    ],
    ['Every day’s the same', 'Look closely. Today’s shadow is a tiny bit shorter than yesterday’s.'],
  ],
  [/鴿子|\b(?:pigeons?)\b/i, ['Pigeons nod when they walk. They agree with everything.', 'The fat one’s the manager. It oversees the bread.']],
  [
    /(被|有人|主管|老闆|老師|教授|客戶|他|她).{0,6}(稱讚|誇|說我很棒|肯定)|\b(?:(?:got|was|been) (?:praised|complimented)|(?:praised|complimented) me|said (?:well done|good job|i did well))\b/i,
    [
      'I heard that. Don’t be modest. Put it in your pocket and warm your hands on it later.',
      'They said it out loud today. You’re like that every day.',
      'Right, my turn: you’re good at this. I said it later, but I knew it earlier.',
    ],
    ['I think they were just being polite', 'Polite is short. If they gave details, they meant it.'],
    { up: 1 },
  ],
  [
    /考上|上榜|錄取|\b(?:got into (?:uni|university|college|\w+ school)|got a place at)\b/i,
    [
      'Whoever it was, you or them, congratulations. I’d clap if I had anything to clap with.',
      'All those late nights just lit up at the same time.',
      'You’re allowed to be loud today. The neighbours will understand.',
    ],
    ['Now I’m nervous about what’s next', 'Not yet. Today’s job is being happy. Nerves are booked in for tomorrow.'],
    { up: 1 },
  ],
  [
    /跌倒|摔倒|滑倒|撞到|踢到|割到|擦傷|\b(?:fell (?:over|down|off)|tripped|slipped (?:on|over)|bumped (?:my|into)|stubbed|cut my|scraped)\b/i,
    [
      'Check whether you’re hurt first. Clean it, sit down a minute, and see a doctor if it really hurts.',
      'The floor was being forward today. Not your fault.',
      'I’ll hold a leaf over the sore bit, to keep the sun off.',
    ],
    ['It was so embarrassing', 'Everyone who saw it was remembering the last time they did the same.'],
    { up: 1, hush: 1 },
  ],
  [
    /阿嬤|阿公|奶奶|爺爺|外婆|外公|\b(?:nan|nana|gran|granny|grandma|grandad|granddad|grandpa|grandparents?)\b/i,
    [
      'When they ask if you’ve eaten, they’re asking about lots of things at once.',
      'After a phone call with a grandparent, the room stays warm for a while.',
      'Next time they tell an old story, listen to an extra bit for me.',
    ],
    ['They told the same story again', 'They love that one. And now you’re the person they tell it to.'],
  ],
  [
    /不(太)?會.{0,3}(聊天|說話|講話|社交)|社恐|內向|怕生|\b(?:bad at (?:talking|small talk|conversation)|so awkward|introvert(?:ed)?|i['’]?m (?:so |really |quite )?shy|social anxiety)\b/i,
    [
      'You’re doing it right now. Rather well, too.',
      'People who say they can’t chat are usually good listeners. There’s a shortage of those.',
      'Me neither. I just stand there and wait for the other person. Works quite well.',
    ],
    ['I always kill the conversation', 'A silence is just everyone resting for three seconds. Nobody gets hurt.'],
  ],
  [
    /等(公)?車|等捷運|等火車|\b(?:waiting for (?:the|my|a) (?:bus|train|tube|tram|taxi|uber|lift))\b/i,
    [
      'The breeze always gets there before the bus does.',
      'The tree by the stop is waiting too. It’s been there longer.',
      'Look left. Look right. There, that minute counted as exercise.',
    ],
    null,
    { up: 1 },
  ],
  [
    /變胖|好胖|胖了|減肥|體重|身材|\b(?:gained weight|losing weight|lose weight|on a diet|dieting|so fat|my body|my weight)\b/i,
    ['Your body isn’t homework. Nobody’s marking it.', 'I’m a different width every season. Nobody’s ever measured me.', 'You don’t have to get smaller to be liked.'],
    null,
    { up: 1, hush: 1 },
  ],
  [
    /生理期|經痛|大姨媽|月經|\b(?:on my period|period pains?|cramps)\b/i,
    [
      'You’re allowed to do nothing today, and you don’t owe anyone an explanation.',
      'Find something warm to hold. Leave everything else on the floor.',
      'It’s raining inside your pot today. No rush. I’ll sit with you.',
    ],
    null,
    { up: 1, hush: 1 },
  ],
  [
    /比賽|打球|籃球|足球|羽球|棒球|球隊|\b(?:basketball|football|the match|badminton|tennis|baseball|my team|tournament)\b/i,
    [
      'I bet you look great sweating. I only do dew.',
      'Drink water if you win. Drink water if you lose. That’s my tactic.',
      'A ball goes all over the place. Luckily it tends to come back.',
    ],
    ['We lost', 'Then you’re heavier today, you’ve carried a whole game home. Put it down. Have a shower.'],
  ],
  [
    /寶寶|小孩|兒子|女兒|姪|外甥|\b(?:my (?:baby|kids?|son|daughter|niece|nephew|toddler)|children)\b/i,
    [
      'Small people grow like shoots. Look away and they’ve changed size.',
      'Looking after a plant that runs around must be hard work.',
      'If they laughed today, your day was a success.',
    ],
    ['I’m exhausted', 'When they’re asleep, leave the housework. Sit for ten minutes. Those ten are yours.'],
  ],
  [
    /新年|過年|跨年|紅包|\b(?:new year(?:['’]?s)?(?: eve)?|lunar new year)\b/i,
    [
      'The new year’s still soft. Don’t squeeze it too hard.',
      'New Year is when everyone sweeps up the old stuff and eats whatever’s left.',
      'This year’s wish can be small. More sun, for example.',
    ],
  ],
  [
    /打電動|玩遊戲|手遊|電動|\b(?:gaming|video games?|playing (?:a game|games)|playstation|xbox|nintendo|switch)\b/i,
    [
      'Save the world in there. Have some water when you get out.',
      'You get to restart. Lucky. I have to grow back.',
      'If you’re stuck, sleep on it. Your fingers figure it out overnight.',
    ],
    ['I played for too long again', 'Was it fun? Then the time didn’t go anywhere.'],
  ],
  [
    /滑手機|限動|抖音|看短影片|停不下來|\b(?:doom ?scroll\w*|scrolling|tik ?tok|instagram|reels|social media)\b/i,
    [
      'Your thumb must be tired. It’s walked miles today.',
      'What people post is the side that gets the sun.',
      'Look at me for three seconds. …There. Your eyes had a break.',
    ],
    ['I feel emptier afterwards', 'You’ve been eating wrappers. Go and find something real. A breeze, for example.'],
  ],
  [
    /後悔|早知道|當初|\b(?:regret\w*|should(?: have|['’]?ve)|shouldn['’]?t have|if only)\b/i,
    [
      'The you back then only had the map from back then.',
      '“If only I’d known” is a very clever friend who’s always late.',
      'Things grew along that wrong turn too. Have a look back.',
    ],
    ['I wish I could redo it', 'You can’t redo it. You can turn from here. Turning needs no apology.'],
  ],
  [
    /放(我)?鴿子|爽約|臨時取消|\b(?:stood me up|cancelled on me|bailed on me|flaked)\b/i,
    [
      'All that time you kept free is entirely yours now.',
      'Their loss. You’d got ready, and you look nice.',
      'Waiting for someone feels long. I know. I wait for the sun every day.',
    ],
    ['I’m so disappointed', 'That means you were looking forward to it. Nothing wrong with that. They dropped it.'],
    { up: 1 },
  ],
  [
    /等(消息|結果|通知|回覆|成績)|還沒有?(消息|回覆|結果)|\b(?:waiting (?:to hear|for (?:the |my |a )?(?:results?|news|reply|email|decision))|no news yet)\b/i,
    [
      'While you wait, time walks, and slowly. You don’t have to keep watching it.',
      'Your part’s done. The rest is on someone else’s desk.',
      'Go and have your day. The news will find you. It’s got your address.',
    ],
    ['I keep refreshing', 'Your hands need another job. Go and wash a mug. Slowly.'],
    { up: 1 },
  ],
  [
    /不公平|委屈|憑什麼|\b(?:unfair|not fair|why should i)\b/i,
    [
      'Mm, that isn’t fair. I’m on your side first. The rest can wait.',
      'When you’ve been hard done by, you don’t have to start with what you did wrong.',
      'Don’t swallow that one. Let it out here.',
    ],
    ['Nobody stood up for me', 'I will: that wasn’t right. …I’m quiet, but I said it.'],
    { up: 1 },
  ],
  [
    /想放棄|不想做了|做不下去|\b(?:want to give up|wanna give up|giving up|can['’]?t do this)\b/i,
    [
      'You can stop for now. Stopping isn’t giving up. Plants do it every winter.',
      'When you want to give up, it’s usually because you’re tired, not because you’re bad at it.',
      'Don’t decide about giving up yet. Decide about dinner.',
    ],
    ['I’ve held on for ages', 'I know. My turn today. Hand over your shoulders.'],
    { up: 1 },
  ],
  [
    /迷路|走錯路|坐過站|坐錯車|\b(?:got lost|wrong (?:bus|train|stop|way)|missed my stop)\b/i,
    [
      'Wrong turns usually have a shop you’d never have seen.',
      'When you’re lost, find somewhere to sit first. Then find the way.',
      'You’re somewhere new, and nobody’s welcomed you yet. Welcome.',
    ],
  ],
  [
    /(植物|盆栽|花|多肉|仙人掌).{0,5}(死|枯|爛)(了|掉)?|\b(?:my |the )?(?:plants?|succulent|flowers?|cactus|basil) (?:is |has |just |have |are )*(?:died|dead|dying|wilted)\b/i,
    [
      'It lived with you for a while, and it had sunshine then.',
      'You’re sad because you looked after it. It knew that.',
      'Some plants just go early. The soil’s still there, for whenever you want to try again.',
    ],
    ['Was it my fault?', 'Plants die for all sorts of reasons. You’re sad about it, so you weren’t a bad owner.'],
    { up: 1, hush: 1 },
  ],
  [
    /考砸|考不好|考很爛|沒考好|被當|不及格|\b(?:failed (?:my|the|an?) (?:exam|test|class|module|course|driving)|bombed (?:my|the))\b/i,
    [
      'A mark only knows those two hours. It doesn’t know the weeks before.',
      'No post-mortem today. That can wait until your mood’s had a sit-down.',
      'In ten years that paper will be a very funny story.',
    ],
    ['It really bothers me', 'That feeling’s got a lot of strength in it. Feed it dinner first. Use it tomorrow.'],
    { up: 1 },
  ],
  [
    /(電腦|筆電|手機|系統|程式|檔案).{0,4}(當|壞|不見|掛|跑不動|消失)|當機|\b(?:(?:laptop|computer|phone|app|file|system) (?:has |just |is )*(?:crashed|froze|frozen|died|broke|deleted|gone)|lost my (?:file|work))\b/i,
    [
      'Don’t hit it. Walk away for three minutes. Sometimes it just wants some space.',
      'Machines get tired too. They just can’t say so.',
      'That little spinning circle may be the most-watched thing in the world.',
    ],
    ['I didn’t save', '…Three seconds of silence, together. Right. Second time round you’ll be faster.'],
    { up: 1 },
  ],
  [
    /下班(了|囉|啦)|終於下班|放學|下課(了|囉)|\b(?:finished work|off work|(?:just )?clocked off|home from work|school['’]?s out)\b/i,
    [
      'You’re off. Take today’s name badge off. You’re just you now.',
      'Well done. Nobody docks your pay for walking home slowly.',
      'Right. Daytime you can hand over to evening you.',
    ],
    ['My head’s still at work', 'Tell it, “find me at nine tomorrow”. It works better out loud.'],
    { up: 1 },
  ],
  [
    /吃(很|太|好)?飽|好飽|很撐|\b(?:so full|too full|ate too much|stuffed)\b/i,
    [
      'You’re full, so sit. Let your stomach do the talking.',
      'Then one thing’s been done today, and done well.',
      'Lovely. “Full” is one of my favourite words. It sounds round.',
    ],
    null,
    { up: 1 },
  ],
  [
    /放鬆|靜不下來|冷靜(一下|不下來)|\b(?:relax|calm down|unwind|switch off)\b/i,
    [
      'Drop your shoulders a centimetre. Another. Good. They know the rest.',
      'Breathe out and count to six. Don’t count the breath in. It comes by itself.',
      'Look at me. I’m doing nothing at all. You can copy.',
    ],
    null,
    { up: 1 },
  ],
];

// 台詞：種完接著聊的選項
/* 沒有對到關鍵字的真心話：只負責聽 */
const LISTEN = [
  'Mm. I’m listening.',
  'I’ve put that one away safely, in the softer bit of soil.',
  'I stopped growing while you were talking.',
  'I might not get all of it. I get that you wanted to say it.',
  'Good. Now two of us know. One person, one pot of leaves.',
  'Once it’s said out loud, it only weighs half as much.',
  'I won’t give advice yet. Plant advice is mostly “sit in the sun”.',
  'You’d tell a pot plant that? I’m honoured.',
  'Leave this with me. Go and have some water.',
  'So that’s how it is. …Go on, I’m not going anywhere.',
  'I’ve written it down. In tree rings. Very hard to lose.',
  'This is exactly the sort of thing to tell something that sprouts.',
  'I’ve planted that one right next to me.',
  'Mm. Things like that only really happen once someone’s heard them.',
  'You said it like it was ordinary. I don’t think it was.',
  'Okay, I heard. Not one word fell outside the pot.',
  'I’ve got nothing clever to say. I just want you to know I heard you.',
  'I’m putting that one on the side that gets the sun.',
  'I listened to all of it. I think today’s you is pretty good.',
  'So that’s how your day went. Well done for getting through it.',
  'While you were talking, one of my leaves turned round.',
  'Small things like this need someone with time. I’ve got loads.',
  'You told me, so now I’ve got a bit more of today.',
  'Right. That one lives here now.',
];

/* ---------- 接著聊：主題 ---------- */
const TQ = [
  [
    ['I’m done trying', 'Then don’t, today. Effort doesn’t go off overnight.'],
    ['Can you do it for me?', 'I can grow leaves, block the sun and keep secrets. That’s all, sorry.'],
    ['Am I just lazy?', 'People who ask that are usually not the laziest one there.'],
    ['How do I celebrate when it’s done?', 'Go and eat that thing you keep saying you’ll have next time.'],
    ['Starting is the worst part', 'It is. The first bit’s always heaviest. Push it one centimetre. It rolls a little after that.'],
    ['I want to give up halfway', 'Save it and go for a walk. Giving up and resting look the same from behind.'],
    ['Nobody sees how hard I’m trying', 'I do. I face you all day. I’m basically a witness.'],
  ],
  [
    ['Do I care too much?', 'Caring isn’t bad. Just remember to count yourself in as well.'],
    ['I want some quiet time', 'Okay. I’ll turn my leaves down.'],
    ['People are so weird', 'They are. And you can’t even photosynthesise. It must be hard.'],
    ['Do you have friends?', 'Yes. One pot on the left, one on the right, one you in front.'],
    ['I can’t stop thinking about what they said', 'That sentence has lived with you too long. Charge it rent, or ask it to move out.'],
    ['I’m always fitting around other people', 'Then let someone fit around you today. Something small. You pick the restaurant.'],
    ['How do I make new friends?', 'Ask what plants they’ve kept. The ones who’ve killed a few are usually fun.'],
  ],
  [
    ['Have you ever been in love?', 'There was a bee. It came three times. I’d rather not say more.'],
    ['Am I being silly', 'A bit. But so is spring, and it comes back every year.'],
    ['What if nothing comes of it?', 'Then it still flowered. Flowers aren’t homework.'],
    ['Give me some courage', 'Here. (hands over its straightest leaf)'],
    ['Liking someone is exhausting', 'Then do it sitting down. You don’t have to stand the whole time.'],
    ['How do I know it’s the right person?', 'You don’t have to hold your stomach in around them.'],
    ['What is love?', 'I only know the plant version: you keep growing towards them, without blocking their light.'],
  ],
  [
    ['When will I have money', 'No idea. But you thought about it more today than yesterday. That’s interest.'],
    ['Can you buy happiness?', 'Some kinds. A taxi in the rain, for example.'],
    ['Do you save?', 'I’ve saved some sunshine. It’s in my roots, for winter.'],
    ['I’m going to start saving', 'Good. Day one: save on sighs.'],
    ['What’s worth spending on?', 'Whatever makes ordinary days easier. Pillows, for example.'],
    ['I accidentally bought it', 'It’s home now, so enjoy it. You can’t return things with regret.'],
    ['When is it enough?', 'My rule: it fits in the pot, and the roots aren’t squashed.'],
  ],
  [
    ['Can I do absolutely nothing?', 'Yes. Let me show you. …Like that.'],
    ['Nobody else looks tired', 'They’ve got it in their bag. They just haven’t taken it out.'],
    ['How do I stop being tired', 'My method is not moving. For you, start with ten minutes off the screen.'],
    ['Space out with me', 'Okay. …Look, that cloud’s doing it too.'],
    ['Even resting feels tiring', 'Maybe you’re lying down but your head’s still standing. Tell it to sit.'],
    ['Am I too lazy?', 'Lazy people don’t ask that. They can’t be bothered.'],
    ['Charge me up', 'Lean here, I’ll give off some light. …I haven’t got light. I’ll give off some quiet.'],
  ],
  [
    ['What’s your favourite food?', 'Three o’clock sun. Slightly toasted.'],
    ['I think I’m hungry again', 'That’s your body messaging you. Please reply.'],
    ['Eat with me', 'Okay. You have yours, I’ll have the sun. Cheers.'],
    ['Can you cook?', 'I cook sunlight into leaves. It takes ages, and it’s the only thing on the menu.'],
    ['Is a late snack okay?', 'Yes, but sit down, eat slowly, and let me have a look at it.'],
    ['My cooking went wrong', 'If it’s edible it’s creativity. If it isn’t, it’s experience. Which did you get?'],
    ['Recommend me a dish', 'Tomato and egg. It’s red, it’s soft, and it has no opinions about you.'],
  ],
  [
    ['Can I tell it again?', 'Yes. Tell it three times. I’ll act surprised each time.'],
    ['Am I showing off?', 'No. Today’s smug allowance is generous. Use it all.'],
    ['I’m scared it’ll be over too soon', 'It can be over. It’s already grown into you.'],
    ['Half of it’s for you', 'Got it. I’ve put it where the sun reaches.'],
    ['I don’t know who to tell', 'Tell me. I’ll listen properly and pretend I’m not jealous.'],
    ['How do I remember today?', 'Pick the smallest detail. The light, a smell, someone’s laugh. The big stuff follows.'],
    ['I’m scared I don’t deserve it', 'Nobody asks a flower if it deserves to bloom.'],
  ],
  [
    ['Are you scared of animals?', 'Goats. The rest is negotiable.'],
    ['I wish I were an animal', 'Think it through. They don’t get takeaway.'],
    ['Would you like a pet?', 'I have a snail. It thinks I’m the pet.'],
    ['What do they think about', 'Probably: food, sleep, and why won’t that person go to sleep.'],
    ['Do animals miss us?', 'They do. They do it by smelling your shoes.'],
    ['If you could move, what would you be?', 'A tortoise. Home on your back, slow walk, nobody hurries you.'],
    ['I don’t think it likes me', 'It’s probably out of social battery. Pretend to walk past again tomorrow.'],
  ],
  [
    ['Today’s just not going well', 'Then today was the practice version. The real one’s out tomorrow.'],
    ['Say something nice', 'You got up, you kept breathing, you came back. Full attendance.'],
    ['What do you do all day?', 'Morning: look at light. Afternoon: look at you. Evening: watch the light leave. It’s a full schedule.'],
    ['Every day’s the same', 'Same is nice. I’m the same pot every day, and never once with the same number of leaves.'],
    ['Life is so many little chores', 'Chores can queue. You only take one ticket at a time.'],
    ['I forgot something again', 'You remember plenty of big things. Dropping a small one now and then is just shedding.'],
    ['Was anything worth remembering today?', 'You stopped to talk to a pot plant. I’d say that counts.'],
  ],
  [
    ['Are you listening?', 'Yes. I even heard the bit you didn’t type.'],
    ['I just want to talk', 'Then talk. There’s no charge per word.'],
    ['Your turn to talk', 'Okay. There was a dewdrop this morning, and when it rolled down, it tickled. The end.'],
    ['What are we doing', 'Wasting time. And doing it well.'],
    ['Say anything', 'Okay. …”Coat hanger.” See, that has its charms too.'],
    ['I’ve got nothing to talk about', 'Then let’s look out of the window. Windows always find something to say.'],
    ['What have you learned lately?', 'That not every leaf has to face the same way. Quite useful.'],
  ],
];
const LQ = [
  ['That’s all I had', 'Okay, I heard all of it. Half of it’s with me now.'],
  ['What do you think?', 'I think you’ve been thinking for a long time. You could rest first.'],
  ['I can’t explain it well', 'You don’t have to. Plants understand blurry.'],
  ['Stay with me a bit', 'Okay. I’m not going anywhere. I’m in a pot.'],
];

/* ---------- 接著聊：每種植物自己的話題 ---------- */
const SQ = [
  [
    ['When’s your deadline?', 'Yesterday. But I feel yesterday could be extended.'],
    ['Do your spines hurt?', 'No. Only when I wear a jumper.'],
    ['Lend me the headband', 'Sure, but once it’s on you have to start working. …Where are you going?'],
    ['Ever been on time?', 'Once. Everyone thought I was ill.'],
    ['What does your headband say?', '“Must win” on the front. “Or not, that’s fine” on the back.'],
    ['Teach me how to start', 'Open it. Look at it. Close it. There, you’ve started.'],
    ['What are you busy with?', 'Preparing. I’m preparing to know what for.'],
    ['What if people chase you?', 'I say “nearly there”. Very durable phrase. Three years and counting.'],
    ['Do you regret leaving things late?', 'Yes, every time. And next time we’ll regret it together.'],
    ['What’s the fastest you’ve ever finished something?', 'Falling asleep. Three seconds. I never put that off.'],
  ],
  [
    ['What time do you sleep?', 'Depends. Mostly it depends on not sleeping.'],
    ['What do you taste like?', 'A little sour, quite bitter, with a finish of Thursday, 3pm.'],
    ['Can I drink you?', '…Sit down. Let’s talk about boundaries.'],
    ['Are you shaking?', 'That isn’t shaking. That’s rhythm.'],
    ['Make me a cup', 'Coming up. Slow pour. I’ll filter what’s on your shoulders while I’m at it.'],
    ['Why don’t you take a break?', 'This is a break. Look, only half my leaves are working.'],
    ['What should I drink?', 'Right now? Warm water. I’m a coffee, and I’m being honest with you.'],
    ['Ever thought of changing jobs?', 'Yes. I’d like to be an iced tea on a beach that nobody’s waiting for.'],
    ['I like your cup', 'Thanks. It’s the only one without a company logo.'],
    ['Stay with me while I finish this', 'Okay. I’ll steam quietly beside you. When you’re done, we’ll turn the light off together.'],
  ],
  [
    ['Why don’t you ever reply?', 'I do. In my heart. There’s no signal in there.'],
    ['You there?', '(read)'],
    ['What were you typing?', 'Nothing. The cat walked on the keyboard. …I don’t have a cat. Never mind.'],
    ['Send me a sticker', '(sends a bear saying “mm-hm”)'],
    ['Who matters most in your phone?', 'The pinned one. …Don’t scroll up.'],
    ['Will you leave me on read?', 'Yes. But I read every line three times first.'],
    ['I don’t know how to reply to someone', 'Try “Let me think, I’ll get back to you”. That line has saved me many times.'],
    ['Do you like phone calls?', 'When it rings, I pretend to be scenery.'],
    ['What’s in your drafts?', 'One goodnight, three sorries, and half a song.'],
    [
      'Send me a long one',
      'Okay. I think that getting this far today must have had a lot of parts you didn’t mention, and I read those as well. …That was long. I need to lie down.',
    ],
  ],
  [
    ['Got a problem with me?', 'No. I look at everyone like this.'],
    ['Can you smile?', 'This is a smile. Look closely. The petal on the left.'],
    ['Teach me to roll my eyes', 'Think of someone. Yes, that one. Now look up. You’ve got it.'],
    ['What’s bothering you lately?', 'People asking why I look unhappy. That.'],
    ['Someone’s being annoying', 'Give me a name. First name will do. I just need a direction.'],
    ['What can’t you stand?', '“You’re overthinking it.” That’s what the head’s for.'],
    ['Can I complain to you?', 'Go on. My ears don’t roll.'],
    ['Is there anything you like?', 'Yes. Quiet, cloudy days, and people who don’t ask what’s wrong.'],
    ['Roll one for me', 'Right. (rolls) …That was a good one. On the house.'],
    ['You’re actually nice, aren’t you', 'Don’t start rumours. (petals slightly pink)'],
  ],
  [
    ['Who do you like?', 'I can’t say. But they’re looking at a screen right now.'],
    ['Your heart’s beating fast', 'No, your ear’s just too close.'],
    ['What if someone hates me?', 'It’s still your heart. Pick it up first. Decide later who gets a piece.'],
    ['Can I have a hug?', 'Yes. Gently. I’m all heart.'],
    ['How fast is your heart going?', 'It was sixty. Since you asked, a hundred and ten.'],
    ['How do you know if you like someone?', 'Who do you want to share it with when you find something delicious? Probably them.'],
    ['I’m scared to like anyone', 'Start with a song. It won’t leave you on read.'],
    ['Have you written a love letter?', 'Yes, to the windowsill. It’s very composed. It hasn’t replied.'],
    ['My heart’s a bit tired', 'Put it next to mine. We’ll go slower together. Thump. …Thump.'],
    ['Say something nice about me', 'You didn’t brush it off straight away. That’s lovely.'],
  ],
  [
    ['Were you waiting for me?', 'As if. I just happened to be standing here since this morning.'],
    ['You look pretty today', '…Oh. (quietly turns its best side towards you)'],
    ['Say something from the heart', 'No. …It was nice that you came today. That’s it.'],
    ['Are you cross?', 'No. (a bit) (not any more)'],
    ['Why are you blushing?', 'It’s the light. The light’s doing it.'],
    ['Were you thinking about me?', 'No. …Briefly this morning. And briefly this afternoon.'],
    ['I’m later than usual today', 'I know. Four hours and eleven minutes. I just happened to be counting.'],
    ['You could be more honest', 'Hmph. Come closer, then, I’ll say it once: it’s brighter in here when you’re around.'],
    ['You smell nice', '…That’s the soil. (the scent gets noticeably stronger)'],
    ['I’m off now', 'Off you go, then. …It’s windy out. Coat.'],
  ],
  [
    ['Is soil tasty?', 'This patch is salty. That one’s sweet from the rain. I could write reviews.'],
    ['Shall I pull you out?', 'No thanks. There’s rent out there.'],
    ['What’s your dream?', 'To say “this one’s on me” and mean it. Starting with one crumb of soil.'],
    ['What do you do down there?', 'Grow myself. Saves on electricity too.'],
    ['How do you save money?', 'I look at the thing for three days. By day three it’s usually less pretty.'],
    ['What would you do with money?', 'Buy fertiliser that isn’t on offer. Open it slowly.'],
    ['Treat me to something', 'Sure, this one’s on me. (hands over a small clump of soil) Limited edition.'],
    ['Is it expensive out there?', 'I popped my head up once. Just looking cost me a leaf.'],
    ['I spent too much today', 'Then today’s you was generous, and tomorrow’s you will be good at walking home.'],
    ['What variety are you?', 'Local, small-batch, unpackaged. Packaging costs extra.'],
  ],
  [
    ['Can I shake you?', 'No. What falls is leaves. What cries is me.'],
    ['Give me a hot tip', 'The sun. Up in the morning, down in the evening, back the next day. Not investment advice.'],
    ['Are you rich?', 'On paper. But look at what I’m wearing. One pot.'],
    ['Is money important?', 'It is. But my favourite coin is the one I can’t spend.'],
    ['Will next year be better?', 'I don’t forecast. But I’ve got a bud, and it’s right where next year goes.'],
    ['What was your best return ever?', 'One afternoon I did nothing at all, and got a whole afternoon for it.'],
    ['I’ve lost money again', 'Breathe first. The number got smaller. You didn’t.'],
    ['Can I borrow a coin?', 'You can. Repay me with a joke tomorrow. Interest is another joke.'],
    ['Are you afraid of a crash?', 'I’ve seen winter. Winter’s more honest. It tells you when it’s leaving.'],
    ['What’s worth the most?', 'The few minutes you spend talking. There’s no public price for that.'],
  ],
  [
    ['Want to get up for a walk?', 'Great idea. You go. I’ll mind the house.'],
    ['Don’t you have a job?', 'I do. I make this place look relaxed.'],
    ['Isn’t lying down boring?', 'No. The ceiling’s a bit different every day.'],
    ['Can I lie down here?', 'Yes. Just take your shoes off.'],
    ['When did you last stand up?', 'Last season. The view wasn’t that different.'],
    ['I feel guilty resting', 'Lie down and the guilt rolls off the side. Try it. Tilt a little.'],
    ['Teach me to lie down properly', 'First admit you’re tired. The rest happens by itself.'],
    ['What are you looking at?', 'Up. There are two clouds having a chat.'],
    ['Don’t you ever get anxious?', 'I do. But it’s slow, and I’m asleep before it climbs all the way up.'],
    ['Can you call in sick for me?', 'Sure. Under “reason” I’ll put “needs to be a melon for a bit”.'],
  ],
  [
    ['What are you dreaming about?', 'I dreamt I was flying. Someone had just opened the door.'],
    ['Tell me a bedtime story', 'Once upon a time there was a flower, and it was sleepy. …I don’t know the rest. I fell asleep.'],
    ['Can I blow on you?', 'When I’m ready. That’ll be spring, roughly.'],
    ['Are you scared of the dark?', 'A tiny bit. So I pull my hat down. That way I decide when it’s dark.'],
    ['Tuck me in', 'There. Shoulders, feet, and that thing you keep thinking about. All tucked.'],
    ['What if I can’t sleep?', 'Then we won’t sleep. We’ll lie here not sleeping. That can be quiet too.'],
    ['What if you blow away?', 'Then I’ve gone to check whether other places are good for sleeping. Someone will come back and tell you.'],
    ['Mornings or evenings?', 'The kind of evening that happens at 7am. When you can still go back to sleep.'],
    ['Count sheep for me', 'One. Two. The third says it’s sleepy too, and would rather not jump.'],
    ['I had a bad dream', 'It had the wrong room. I’ve shown it out. Lie back down, I’ll watch the door.'],
  ],
  [
    ['What’s your filling?', 'Today I feel like tuna.'],
    ['I’ve eaten', 'Good, now I can relax. Today’s work is done.'],
    ['Scared of being eaten?', 'Yes. But if you’re really hungry, we can talk.'],
    ['Isn’t the seaweed hot?', 'It is, but one dresses for the occasion.'],
    ['What should I eat today?', 'Something you don’t have to think about. You’ve thought enough today.'],
    ['I’m not hungry', 'Then a little something warm. Two sips. Your stomach needs gentle talking to as well.'],
    ['Can you make sushi?', 'I can roll it. Halfway through I want to nap inside.'],
    ['Cooking for one is such a hassle', 'Noodles and an egg. The egg’s your guest for the evening.'],
    ['What flavour do you miss most?', 'Fresh rice. That white cloud when the lid comes off.'],
    ['Save me some', 'Already did. On the left, wrapped up, with your name on.'],
  ],
  [
    ['Can I poke you?', 'Yes, but I’ll wobble for a minute, and you have to watch all of it.'],
    ['Do you melt?', 'When I’m praised. Hot weather’s fine, actually.'],
    ['Is caramel bitter?', 'A little. If I were sweet all over, you wouldn’t remember me.'],
    ['You’re so bouncy', 'Thanks. I treat every difficulty as a spoon.'],
    ['Are you scared of falling?', 'Yes. So I hold on to the plate and breathe slowly.'],
    ['I’ve been fragile lately', 'Biscuits are fragile. You’re soft. Soft things land quietly, and break less.'],
    ['Can I have the cherry?', 'You may, but say something nice to it first. It gets nervous too.'],
    ['Why do you keep wobbling?', 'I’m keeping time with the Earth.'],
    ['Do you think I’m sweet?', 'The right amount. Not too much. You’d want another spoonful.'],
    ['Someone was harsh to me today', 'Come here, lean on this side. I’m soft. Heavy things don’t hurt when you put them down on me.'],
  ],
  [
    ['Why so much energy?', 'Because I clocked off at eight yesterday!'],
    ['Any good news today?', 'You came! That’s one! I’m still looking for number two!'],
    ['Do you ever get sad?', 'Sure. Those days are called cloudy, and they’re fine too.'],
    ['You’re too bright', 'Sorry! I’ll turn it down! …Better?'],
    ['Give me some energy', 'Here! (glows) Enough? I’ve got more!'],
    ['Could you be a bit quieter?', 'Okay… (whispering) you’re doing great today too!'],
    ['I’m feeling low today', 'Then I’ll dim down and sit next to you. Just warm. That’s enough.'],
    ['Who’s your favourite?', 'The person talking to me right now!'],
    ['What do you do at night?', 'Recharge! And polish tomorrow morning a bit!'],
    ['Teach me to be happy', 'Start with a three-second happy! Like a really good yawn!'],
  ],
  [
    ['Can I make a wish?', 'Yes, but quietly. There’s a snail ahead of you in the queue.'],
    ['Where are you from?', 'Up there. They only sell one-way tickets.'],
    ['Do wishes come true?', 'I read it out. You take a few steps in that direction.'],
    ['What do you do by day?', 'Shine. There’s just no audience.'],
    ['Make a wish for me', 'Okay, eyes closed. …Done. It’s a secret. It’s about you.'],
    ['What if my wish is too big?', 'Cut it into bites. Even the sky’s mouth is only so big.'],
    ['I don’t know what to wish for', 'Then wish for “when I do know, may there still be time”.'],
    ['Do you miss home?', 'I can see it when I look up at night. When you can see it, far isn’t quite so far.'],
    ['My old wishes never came true', 'Some wishes get lost and arrive as something else. Check your doorstep.'],
    ['Do you get tired?', 'Yes. When I’m tired I shine less, and people look for longer.'],
  ],
  [
    ['Can I stroke you?', 'Three seconds. …Time’s up.'],
    ['Do you like me?', 'I’ve slept on your keyboard. Work it out.'],
    ['Come here', '(it looks at you, walks two steps the other way, and stops to wait)'],
    ['What did you just push off?', 'Something that was badly placed to begin with.'],
    ['Are you hungry?', 'I ate ten minutes ago. So yes, hungry.'],
    ['Why are you ignoring me?', 'I’m not. My tail moved two centimetres.'],
    ['Can I pick you up?', 'You may sit still. I’ll consider whether I happen to walk past.'],
    ['What were you up to last night?', 'Patrol. Every room was suspicious. Especially yours. You were still up.'],
    ['Teach me to be a cat', 'If you want it, stare at it. If you don’t, also stare at it, but walk away slowly.'],
    ['I had a bad day', '(it comes over, pretending to look for a new place to nap, and happens to lean on you)'],
  ],
  [
    ['What can you hear?', 'The fridge humming, next door turning over, and you, swallowing just now.'],
    ['Can I tell you a secret?', 'Yes. Use the right ear. The left one leaks.'],
    ['Your ears are so long', 'There’s a lot to keep in them. Half of it is you.'],
    ['Keep it a secret', 'Mm. I haven’t even told myself.'],
    ['Can you hear what I’m thinking?', 'Not what. But I can hear you doing it. It sounds like hard work.'],
    ['Tell me a secret', 'All right. The pot next door sings at night. It thinks nobody knows.'],
    ['It’s so noisy out there', 'Hide under my ear. This one, on the left. Better soundproofing.'],
    ['What’s your favourite sound?', 'A key turning in the door, and then “I’m back”.'],
    ['Nobody listens to me', 'I am. Both ears, turned your way.'],
    ['Do I talk too quietly?', 'No. When you speak softly, the people who want to hear lean in.'],
  ],
  [
    ['Are you sad?', 'No, I just hold a lot of water.'],
    ['Could you not rain?', 'I can rain over there. But promise you’ll miss me.'],
    ['I like rainy days', '…Really? (rains more carefully)'],
    ['Do you do thunder?', 'I do. But I say sorry first.'],
    ['Will you rain today?', 'Depends. If someone needs an excuse to stay in, I can.'],
    ['I feel like I’m about to rain too', 'Then let’s rain together. With two of us it’s just weather.'],
    ['Do you worry about bothering people?', 'Yes, so I always ask first. Turns out some people were waiting for rain.'],
    ['Do you make the rainbows?', 'It’s a collaboration with Little Sun. I do the first half. The part nobody photographs.'],
    ['Give me something', '(hands you a small piece of shade) It’s cool. Good for summer.'],
    ['Can you make other shapes?', 'Yes. Look, a rabbit. A boat. And this is… a boat that didn’t work out.'],
  ],
  [
    ['Can I shelter here?', 'Yes. The left side’s the frog’s. The right side’s yours.'],
    ['It’s so windy out there', 'Let it blow. Wind gets tired as well.'],
    ['Who holds one for you?', 'When you come, I don’t need one.'],
    ['Anything happen today?', 'No. I worked hard to keep it that way.'],
    ['You’ve been standing a long time', 'Mm. But there’s soil under me, and it helps with the standing.'],
    ['Have you ever been angry?', 'Once. The wind blew a little bird away. I grew two centimetres.'],
    ['I don’t want to go home yet', 'Then stay here a while. Go when you feel like it. If you don’t, there’s a light on.'],
    ['I’m always looking after other people', 'That’s a lot. Take this umbrella. Today you get to stand underneath.'],
    ['Give me one line', 'It’s all right. No rush. I’m here. …That’s three. Keep the change.'],
    ['Who do you most like sheltering?', 'The quiet ones. The chatty ones are good too. So are ones like you.'],
  ],
  [
    ['What’s 1+1?', 'Depends who and who.'],
    ['What are you thinking?', 'I’m thinking about why “thinking” looks so much like staring at a wall.'],
    ['What is life?', 'I wrote “see above”. I got half a mark.'],
    ['Do you have an answer?', 'Yes. I’ve forgotten which question it goes with.'],
    ['Ask me something', 'All right. Where were you the last time you thought “this is enough”?'],
    ['Why do people go to work?', 'I looked it up. It said “because it’s Monday”. I think that’s circular.'],
    ['Which came first, chicken or egg?', 'Somebody being hungry.'],
    ['I overthink everything', 'That’s fine, just let your breathing keep up. I once thought so hard I forgot to grow a leaf.'],
    ['Why so many questions?', 'Answers are always busy. Questions have time for me.'],
    ['How do I choose?', 'Flip a coin. While it’s in the air, you’ll notice which side you’re hoping for.'],
  ],
  [
    ['What are you doing?', '…Being.'],
    ['Will you grow?', 'No rush.'],
    ['Talk to me', '… (it thinks for a long time) …Hi.'],
    ['Can I sit here?', 'Mm. It’s steady here.'],
    ['Do you get bored?', 'Bored is fine. It’s quiet.'],
    ['How long have you been here?', 'Longer than that tree. Not as long as that hill.'],
    ['Give me some advice', '…You don’t have to keep moving.'],
    ['Let me lean on you', 'Mm. …You can lean longer than that.'],
    ['Do you have feelings?', 'Yes. Slow ones. Last month’s happy just arrived.'],
    ['Do you remember me?', '…Where someone’s sat, it stays a bit warm. So, yes.'],
  ],
  [
    ['What time do you get up?', 'Five. Five past five. Ten past. Pick one.'],
    ['Could you not wake me?', 'Sure. I’ll ring quietly and you pretend you didn’t hear.'],
    ['Can you wake yourself up?', 'I’m very good at waking other people. Myself, it depends on the weather.'],
    ['I stayed up late again', 'Then today isn’t an early start. It’s a slightly late yesterday.'],
    ['What time should I sleep?', 'Ten minutes earlier than yesterday. I’m not greedy.'],
    ['Do people shout at you?', 'Every morning. They say thank you too, just later.'],
    ['I can’t get up', 'Move one finger first. There. One finger of you is online.'],
    ['Could you sing me awake?', 'Yes. I’ll go straight to the chorus. Choruses wake people up.'],
    ['I’ve got an early start tomorrow', 'Noted. Lay your clothes out tonight. Tomorrow’s you will be touched.'],
    ['What do you hate most?', 'Being shoved under the duvet. It’s dark, and everyone’s sleeping so well. I get jealous.'],
  ],
  [
    ['How much have you got left?', '3%. Don’t ask for details, it’ll drop.'],
    ['Want me to charge you?', 'You sitting here is charging me. Slowly. But it is.'],
    ['I’m running low too', 'Then let’s dim our screens a bit. Nobody has to look bright.'],
    ['Do you ever switch off?', 'No, I just look like it.'],
    ['Do you want to update?', 'Remind me later. …And remind me later tomorrow, too.'],
    ['What drains you the most?', 'Pretending I’m fine. Switched it off, lasted another half a day.'],
    ['I never feel fully charged', 'Something might be running in the background. Close one today. The smallest one.'],
    ['Say something', 'Okay. That’s half a percent. For you, no regrets.'],
    ['Where’s your charger?', 'I lent it to someone flatter than me. They looked rather nice lighting up.'],
    ['Can I go offline for a while?', 'You can. You’re still you offline. Just quieter.'],
  ],
  [
    ['Where are you drifting to?', 'Haven’t decided. There’s more to see that way.'],
    ['I can’t settle down', 'Then don’t, yet. Drift up and down with me three times, and see.'],
    ['Do you have bones?', 'None. So I’ve never had to hold myself up.'],
    ['What’s the sea like?', 'Big. Quiet. Now and then someone blows a bubble.'],
    ['Take me drifting', 'Okay. Close your eyes, imagine water behind you. It’ll hold you up. You don’t have to.'],
    ['Do you ever get lost?', 'No. If you don’t have to be anywhere, there’s no such thing as lost.'],
    ['What do you do when the waves are big?', 'Sink a little. When it’s loud up top, it’s quiet underneath.'],
    ['So much is out of my control', 'The sea isn’t mine to run either. I’m only in charge of opening and closing.'],
    ['Are you glowing?', 'A little. If you can see it, it’s dark enough to sleep.'],
    ['Do you have a heart?', 'No. But all of me opens and closes, so perhaps all of me is one.'],
  ],
  [
    ['How many jobs do you have?', 'Nine. The ninth is pretending I only have eight.'],
    ['Aren’t you tired?', 'I am. I just take turns, one arm at a time.'],
    ['Can you help me a second?', 'Sure. …Oh, it’s you. Then you get two arms.'],
    ['How do I say no to people?', 'Say “let me have a look”. Then really only look.'],
    ['Which job’s your favourite?', 'The ninth. Holding umbrellas for people. No pay, but they say thanks.'],
    ['Teach me to multitask', 'Don’t. I’ve got eight arms. You’ve got two and a stomach. Eat first.'],
    ['I’m drowning in things to do', 'Give me one. Really. Pick the smallest and pretend it doesn’t exist today.'],
    ['What do you do on holiday?', 'Hang my arms out to dry, one at a time.'],
    ['Can I shake your hand?', 'Take a number. …Joking. Have this one. It’s free.'],
    ['When are you going to rest?', 'When you do. Let’s keep an eye on each other.'],
  ],
  [
    ['What are you crying about?', 'Not sure yet. I’ll start, and it’ll come to me.'],
    ['Can I cry?', 'Go ahead. I’ll smell a bit stronger, so no one will suspect.'],
    ['Will I feel better after?', 'Maybe not. But your eyes will be clearer, and you can see the next step.'],
    ['What’s inside all those layers?', 'Another layer. The one in the middle is green. It’s still growing.'],
    ['When did you last cry?', 'Now. Excellent timing.'],
    ['What makes you cry?', 'Dogs waiting at doors. Grandmas making dumplings. Someone saying “it’s fine, really”.'],
    ['I can’t cry', 'Don’t rush it. Some tears live further down. They find their own way up.'],
    ['Hug?', 'Yes. …Fair warning, I’ll cry. There’ll be a damp patch on your shoulder.'],
    ['Why are you so sentimental?', 'I’ve got a lot of layers. They all have opinions.'],
    ['Something good happened today', 'Really? (bursts into tears) Happy ones! These are the happy ones!'],
  ],
];

// 台詞：時間、植物之間的對話、對面窗台的信
/* ---------- 櫥窗與花園：放太久會來敲門 ---------- */
const WANT = [
  'My calendar just cleared. I can start in the window today. Really. Today.',
  'I’m not sleeping in the garden anyway. I may as well do a window shift.',
  '(typing…) Can I go in the window? (message deleted)',
  'I don’t especially want to be in the window. I was just passing. For the fourth time.',
  'The window’s closer to you. Just mentioning it. No other reason.',
  'That spot in the window. I suppose I wouldn’t mind.',
  'The garden soil’s lovely, but I’d like to try the window’s.',
  'I’ve run the numbers. Put me in the window today and we open higher.',
  'I can roll to the window. Just get the door.',
  'It’s chilly in the garden at night. Any warm duvets left in the window?',
  'I’d like to stand in the window and remind you to eat.',
  'May I wobble into the window? I’ll be careful with the cherry.',
  'I’d like to apply for the window! I can start today!',
  'I made a wish. It’s about the window. If I tell you it won’t come true, so have a guess.',
  'I’m going in the window. That wasn’t a question. It was a notice.',
  'It sounds lively over in the window. Will you take me?',
  'I promise I’ll only drizzle in the window.',
  'Does anyone in the window need shelter? I could come over.',
  'What does the window feel like? I thought about it for three days. I’ve decided to go and ask.',
  '… (it moves a third of a centimetre towards the window)',
  'I’ve set an alarm. It says: now, move to the window.',
  'Is there a socket in the window? No? That’s fine, light will do.',
  'I seem to have drifted up to the window. Could I just… come in?',
  'Are they hiring in the window? I’ve got one arm free.',
  'I’d like to go in the window. I’m not crying, it’s the wind.',
];
const REST = [
  'Your turn. Remember to smile.',
  'I’ve stood so long my feet are numb. I don’t have feet.',
  'I’ll go and lie in the garden. Shout if you need me.',
  'The window’s nice, but you can roll around in the garden.',
  'Handover complete. Very good sun today.',
  'Finally, I can slouch.',
];

/* ---------- 時間、戳太多次、昨天的話 ---------- */
const TIME = {
  mon: [
    'It’s Monday. I’ll be sad for you for three seconds. …Done.',
    'Please keep your voice down on Mondays.',
    'Make it to Tuesday and you’re nearly in the middle.',
    'On Monday mornings even the shadows drag their feet.',
    'I hear Monday doesn’t like itself much either.',
    'Today, just turning up is the assignment. The rest is extra credit.',
  ],
  fri: [
    'It’s Friday. My leaves are standing up straighter.',
    'This afternoon will go very slowly. Let’s glare at it together.',
    'Weekend plans? Doing nothing is a kind of doing.',
    'Friday’s breeze smells a tiny bit like freedom.',
    'This week’s you has made it to the door.',
    'Good enough will do today. Good enough is a virtue.',
  ],
  end: [
    'Weekend sunshine is less pushy.',
    'You can start being an adult a bit later today.',
    'Time’s soft today. Squash it into any shape you like.',
    'Weekends don’t have to be exciting. They can just be loose.',
    'Today’s schedule is empty. It’s beautiful.',
    'Some people answer emails at weekends. I’ve put a cloth over your inbox.',
  ],
  late: [
    'It’s this late and you’re up too. Let’s keep it quiet, then.',
    'The moon’s on shift. You can go home.',
    'Everything you think at night is half price by daylight.',
    'It’s late. Even the light bulbs are yawning.',
    'Whatever’s left of today can wait till tomorrow. It won’t go off.',
    'Put your phone a bit further away. It wants a rest too.',
  ],
  morn: [
    'Morning. The world’s just booted up. Don’t open too many windows.',
    'Today’s brand new. Peel the film off first.',
    'Morning light is a free sample. Help yourself.',
    'Stretch first, then face the world. The order matters.',
    'One bit of your hair hasn’t woken up yet.',
    'First sip of water today. Cheers to you.',
  ],
  xmas: [
    'I hear someone comes down the chimney. I’ll watch the window for you.',
    'A Christmas tree is a pot plant too. It’s just busier.',
    'If today’s a bit lonely, there’s a seat on this windowsill.',
    'I think a sleigh went past. Could’ve been the bin lorry.',
    'I’m standing like a Christmas tree. Can you tell?',
    'Today’s presents: you came, and I’ve got leaves.',
  ],
  ny: [
    'New Year’s resolution: continue to have leaves.',
    'This year’s you tried hard already. No rush to fix them.',
    'The new year’s still in its wrapper. Peel it slowly.',
    'My New Year’s plan is to remain upright.',
    'Nobody said well done to last year’s you. I’m saying it now.',
  ],
  noon: [
    'It’s lunchtime. Eat first, be a person second.',
    'The sun’s right in the middle now. Everyone’s shadow is tiny.',
    'It’s called a lunch break. The second word matters.',
  ],
  eve: [
    'Evening light makes everyone look gentle.',
    'Time to pack today away. Start with your shoulders.',
    'The windows outside are lighting up one by one, like they’re telling each other they’re home.',
  ],
};
const POKE = {
  4: 'That tickles.',
  6: 'Are you bored? Me too.',
  8: 'One more poke and I start charging.',
  10: 'Fine, you win. We’re friends now.',
  13: 'Doesn’t your finger hurt?',
  16: 'I’m starting to feel the rhythm.',
  20: 'You found the hidden line. There’s no prize, but I’m very pleased.',
};
const FUT = [
  'Yesterday’s you left instructions. I haven’t missed a word.',
  'Yesterday’s you stood there for a long time before writing this.',
  'From yesterday’s you. Today’s you, please sign here.',
  'Yesterday’s you thought today’s you could do it. So do I.',
  'One night later, the sentence has grown leaves.',
  'Now that it’s been a day, does it look a bit smaller?',
  'You came. Yesterday’s you bet right.',
  'They also asked me to say: well done.',
];
const SOFTC = [
  ['Stay with me a bit', ['Okay. I’m not going anywhere. I’m in a pot.', 'Mm, I’m here. We don’t have to talk.']],
  ['I’m okay-ish', ['Okay-ish is fine. Not okay is fine too.', 'All right, then I’ll be okay-ish with you.']],
  ['I might cry', ['Go ahead. Soil needs water anyway.', 'Okay. I’ll turn my leaves away. Take your time.']],
  ['I don’t know what to do', ['You don’t have to know today.', 'Do one very small thing. Drink some water, or call someone you trust.']],
  ['Thank you', ['No need. It’s good that you said it.', 'I’m glad you came today.']],
  ['Can we just not talk?', ['Of course.', 'Okay. We’ll just sit.']],
  ['I’m so tired', ['Mm. Put everything on the floor. You don’t have to pick it up again today.', 'You’ve held on for so long. Lean on this side.']],
  ['Will it pass?', ['I don’t know how long it takes. I do know you don’t have to wait on your own.', 'It’ll change. One day it’s still there, but the edges are softer.']],
  ['Talk about something else', ['Okay. There’s a patch of light on the sill today, shaped like a sleeping dog.', 'Okay. The pot next door just nodded off and nearly fell on me.']],
];

/* ---------- 你不在的時候：植物之間的對話 ---------- */
const PAIR = {
  '12-16': ['Is it your turn today or mine?', 'Could I rain for just ten minutes?', 'Sure. Then let’s make a rainbow.'],
  '14-10': ['You smell like fish.', 'That’s seaweed.', 'Same thing.', 'Please don’t come any closer.'],
  '0-1': ['Are you asleep?', 'No. You?', 'I’m warming up.', 'You’ve been warming up for four hours.'],
  '4-5': ['You just blushed.', 'That’s the colour I come in.', 'You didn’t come in that colour yesterday.', '…Hmph.'],
  '8-19': ['Shall we race to see who moves first?', '……', '……', '(the race went on for six hours, and both sides were very satisfied)'],
  '6-7': ['Lend me a leaf.', 'You haven’t given the last one back.', 'I planted that one.', 'Did anything come up?', 'I did.'],
  '13-12': ['My shift. You can go home.', 'Wait, let me glow five more minutes.', 'You say that every day.'],
  '14-15': ['You’ve got long ears.', 'You walk very softly. I can still hear you.', '…I’m just passing.', 'That’s the ninth time.'],
  '2-16': ['(typing…)', 'What did you want to say? You can say it while it’s raining.', '(message deleted)', '…I did see that.'],
  '18-19': ['What are you thinking?', '……', 'Really?', '……', 'Wow, good point.'],
  '9-1': ['Lights out.', 'Five more minutes.', 'You always say five more minutes, and then it’s dawn.'],
  '10-11': ['Are you a meal or a snack?', 'I’m a mood.', 'Then I’m serious business.'],
  '20-9': ['Time to get up.', 'Five more minutes.', 'You said that yesterday.', 'Those were yesterday’s five minutes.'],
  '21-12': ['Could I have a bit of your light?', 'Sure! How much!', 'Just a little. I’m not used to full.', 'I’ll do the small one!'],
  '22-16': ['Are you made of water too?', 'Mostly.', 'Then we’re family.', '…Can I rain a little, to celebrate?'],
  '23-0': ['When’s your deadline?', 'Yesterday.', 'I’ll help. I’ve got eight arms.', 'All I’m missing is a beginning, though.'],
  '24-3': ['You’re crying again.', 'You’re rolling your eyes again.', '…We’ve both got eye trouble.', 'Yeah. Come here.'],
};
const CHAT = [
  ['Do you think the one who mutters will come today?', 'Probably. They said bye last time.', 'Then I’d better arrange my leaves.'],
  ['I think I just got taller.', 'You’re on tiptoe.', 'Pot plants can’t go on tiptoe.', '…Then I saw wrong.'],
  ['Why doesn’t that tree outside need a pot?', 'It’s free.', 'But it gets wet when it rains.', '…We’re quite free too.'],
  ['Are you afraid of winter?', 'Not if the window’s shut.', 'That person is the one who shuts it.', 'Mm.'],
  ['I dreamt I was a forest.', 'And then?', 'Then I woke up, and it was just us few pots.', 'Same thing, more or less.'],
  ['Who messed up my soil?', 'Not me.', 'My soil is on your leaves.', 'That’s art.'],
  ['Do you understand the things they mutter?', 'Half.', 'And the other half?', 'For the other half, I’m quiet with them.'],
  ['The moon’s so close today.', 'Reach out and see.', 'I don’t have hands.', 'Then it’s exactly the right distance.'],
  ['Can we swap places?', 'Why?', 'You get more sun over there.', '…Fine. One afternoon.'],
  ['What if one day I’m not pretty?', 'You’re only okay now.', 'Hey.', 'But I’d still stand next to you.'],
  ['The snail’s late again.', 'It sped up today.', 'How do you know?', 'It’s panting.'],
  ['Shh, someone’s home.', 'Quick, act like normal plants.'],
];

/* ---------- 對面窗台的信：一天一封 ---------- */
const MAIL = [
  'Hello. I live in the window across from yours. Your windowsill looked so bright that I wrote this letter. No need to reply. (But you can.)',
  'I forgot to introduce myself. I’m an empty flowerpot. Yes, there’s nothing in me. I’m not sad about it, I just wanted to say so first.',
  'I heard you all singing. There’s no sound over here, so I let the rain tap on my rim, and kept time with you.',
  'The snail says you came again today. It talks very slowly, so I treasure every word.',
  'A leaf fell into me today and stayed all afternoon. In the evening the wind came to pick it up. I think I’m getting a bit better at being a flowerpot.',
  'Can I ask you something? Do seeds know where they’re going? Or do they land somewhere, and then say they chose it?',
  'It rained. I’m half full of water, and the moon has moved in. This is my first flatmate.',
  'The moon has moved out. It’s all right. It passes by every month.',
  'I think I heard a small noise in the soil. It might have been me. Don’t tell anyone yet.',
  'It’s real. There’s something there. It doesn’t have a name yet. It just keeps pushing up, as if it were knocking.',
  'It’s come out. Two leaves. They look a little like something you once said.',
  'Thank you for coming all this time. I’m not an empty flowerpot any more. Now it’s my turn to ask: tomorrow, will you come too?',
];
const NOTE = [
  'Nothing big today. Just posting you some sunshine.',
  'It grew its third leaf today. I asked the snail to hurry and tell you.',
  'Were you all laughing yesterday? My window shook.',
  'We’re muttering over here today too. Can you hear it?',
  'I’ve nothing to say. I just wanted to use up this sheet of paper.',
];
const WORLD = [
  [2, 'A cat has turned up on the roof'],
  [5, 'The windmill on the hill is finished'],
  [9, 'A hot-air balloon is passing'],
  [14, 'Someone’s flying a kite on the hillside'],
  [20, 'A whale is swimming by'],
  [30, 'A big wheel has lit up behind the hills'],
];

const MUTE = ['You didn’t write anything, so it couldn’t be bothered to grow either.', 'Silence is a message too. I received one stone.', 'If you don’t want to talk, don’t. Let’s be stones together.'];
const SOFTLY = [
  'This one’s heavy. Leave it with me for a while.',
  'No need to hurry up and feel better. I’ll grow slowly beside you.',
  'It hurts because it matters to you.',
  'Writing it down today was already enough.',
  'Cry if you want to. Soil needs water anyway.',
  'I won’t tell you to cheer up. I’ll just stay here.',
  'Some things don’t pass right away. Let’s just get through today.',
  'If there’s someone who can listen, go to them. My leaves aren’t very good at hugging.',
  'You don’t have to explain why it hurts. It just does.',
  'It’s quiet here. You can stay a while.',
  'Just use today’s strength for today.',
  'Wherever the tears land, I’ll look after that spot.',
  'Some days just hurt. It isn’t because you did something wrong.',
  'You just sit. Everything else can wait.',
  'I’ll leave the light on. Talk when you feel like it.',
  'When your heart’s heavy, slow is the right speed.',
  'I’m putting every word down gently.',
  'You deserve kindness exactly as you are right now.',
];
const RISK =
  /自殺|催吐|厭食|暴食|絕食|自杀|想死|不想活|活不下去|自殘|自残|自傷|自伤|傷害自己|伤害自己|結束生命|结束生命|消失就好|家暴|性侵|suicid|kill myself|self.?harm|want to die|end my life|\b(?:suicid\w*|anorexi\w*|bulimi\w*|binge eating|starving myself|(?:make|making|made) myself (?:sick|throw up)|(?:been|keep|started) purging|kill(?:ing)? myself|self[- ]?harm\w*|(?:want|wanna|going) (?:to )?die|end(?:ing)? (?:my life|it all)|don['’]?t want to (?:live|be alive|be here any ?more|exist|wake up)|no reason to live|better off (?:dead|without me)|wish i (?:was|were) dead|(?:hurt(?:ing)?|cut(?:ting)?) myself|overdose|unalive|can['’]?t go on(?= *(?:$|[.!?,…]|like this|any ?more|living|with (?:this|life)))|domestic (?:abuse|violence)|rap(?:e|ed)|sexual(?:ly)? (?:assault\w*|abus\w*)|molest\w*|(?:he|she|they|partner|husband|wife|boyfriend|girlfriend|dad|mum|mom|father|mother|parents) (?:hits?|beats?|chok\w+|abuses?|threatens?|is hitting|is abusing) me|being abused)\b/i;
const SOFT =
  /不敢吃東西|過世|去世|往生|離世|走了一(年|個月)|(貓|狗|他|她|公|嬤|爺|奶奶|爸爸|媽媽)走了|喪|癌|重病|住院|開刀|崩潰|憂鬱|焦慮症|恐慌|難過|傷心|心碎|想哭|哭了|一直哭|分手|離婚|流產|霸凌|孤單|寂寞|絕望|撐不住|撐不下去|好害怕|不(太|是很|怎麼)?(開心|快樂)|沒有人?(懂|在乎|喜歡|愛|要|陪)我|沒有人(懂|在乎)|(^|我|都|根本)沒有?(什麼|半個)?朋友|討厭自己|我(好|很|真)(沒用|笨|爛|糟|差勁)|不想回家|失敗|被裁|資遣|落榜|被拒|\b(depress\w*|heartbroken|lonely|grief|passed away|crying)\b|\b(?:(?:he|she|they|who|gran|granny|grandma|grandpa|grandad|granddad|nan|mum|mom|dad|mother|father|sister|brother|uncle|aunt|auntie|friend|cat|dog|rabbit|hamster|pet|someone) (?:just |has |have |recently |suddenly )?died|death of|passed away|funeral|cancer|hospital|surgery|terminal|miscarr\w+|bull(?:y|ied|ying)|lonely|so alone|hopeless|can['’]?t cope|break(?:ing)? ?down|breaking point|panic attacks?|depress\w*|heart ?broken|broke up|dumped|divorc\w+|sad|cry|crying|cried|in tears|hate myself|i['’]?m (?:so |such an? |just )?(?:useless|stupid|worthless|pathetic|failure|idiot)|laid off|got fired|made redundant|rejected|grief|griev\w+|unhappy|miserable|so scared|(?:have )?no friends|(?:feel|i['’]?m) (?:so |really )?(?:ugly|worthless|unwanted|invisible)|nobody (?:cares|understands|(?:likes|loves|wants) me)|no one (?:cares|understands))\b/i;
function classify(t) {
  const x = t
    .replace(/媽的|他媽/g, '')
    .replace(
      /不(太|是很|怎麼)?(開心|快樂|喜歡)|\b(?:not (?:very |really |so |that )?(?:happy|excited|great|lucky|good)|isn['’]?t (?:very |really |so |that )?(?:great|good))\b/gi,
      '',
    );
  let best = 9,
    top = 0;
  FAM.forEach((f, i) => {
    const s = (x.match(f.k) || []).length * f.w;
    if (s > top) {
      top = s;
      best = i;
    }
  });
  return best;
}

// 台詞：你自己打字跟它聊天的時候，它怎麼接
/* 平常碎念的補充，每一種植物都會說 */
const MURMUR = [
  'A shadow just walked across me. It was careful not to step on anything.',
  'I think the soil on my left is the better talker.',
  'Dust always looks so busy when it’s flying in the light.',
  'I’ve no plans today. The plans have no me, either.',
  'One of my leaves says it itches. I don’t know which one.',
  'A window is a channel with no subscription.',
  'I turned a worry over just now. The back was blank.',
  'I hear trees walk sideways, very slowly. I’m saving up for it.',
  'Do you ever feel the water in your glass is watching us?',
  'The light got as far as the second shelf and stopped. It’s tired too.',
  'Sometimes I say excuse me to my own shadow.',
  'I’ve saved that bit of wind for later.',
  'Next door sneezed and lost three petals. We’re all pretending we didn’t see.',
  'I’ve decided today’s sky is mine. You can have it back tomorrow.',
  'The snail said it set off to see me yesterday. It’s in the same place today.',
  'If the world’s too loud, look at something small.',
  'I’m practising an expression. It’s called “just right”.',
  'The cat by the door is pretending it pays rent again.',
  'There’s slightly more of me than yesterday. Can you tell? It’s fine, me neither.',
  'When you sat down, the whole room sat down.',
  'I waved at a cloud. It didn’t see. It was busy being another shape.',
  'Leave a thing out overnight and its creases get cuter.',
  'There’s a patch of light on the wall shaped like a biscuit. I’ve been staring.',
  'I’m only practising one thing today: not hurrying.',
  'There’s a hole at the bottom of the pot, you know. Bad moods can leave that way.',
  'I heard the calendar turn its page. It sighed as well.',
  'That noise wasn’t me. …Okay, it was me.',
  'I’ve cut today into three. One for sun, one for daydreaming, one for you.',
];
/* 看當時的天氣和時間，多出來的聊天話題 */
const DAYQ = {
  sun: [
    ['It’s so sunny today', 'It is. Even our shadows are hiding. Find yourself some shade.'],
    ['Should I draw the curtains?', 'Halfway. Half for your nap, half for my job.'],
  ],
  fair: [
    ['It’s lovely outside', 'If you go out, touch the breeze for me.'],
    ['What’s this weather good for?', 'Everything. Or nothing. It isn’t fussy.'],
  ],
  cloud: [
    ['The sky’s all grey', 'Grey goes with everything. Wear any mood you like.'],
    ['Where’s the sun?', 'Behind the clouds, catching up on sleep. Let’s not wake it.'],
  ],
  drizzle: [
    ['Do I need an umbrella?', 'Take it and you won’t need it. Leave it and it’ll pour. That’s rain for you.'],
    ['It’s barely raining', 'It’s doing a sound check. It may sing later. It may not.'],
  ],
  rain: [
    ['It’s pouring', 'It is. Nobody has to be sunshine today.'],
    ['I love the sound of rain', 'It’s reading a very long poem. Not one line needs an answer.'],
    ['My shoes are soaked', 'Stuff them with newspaper and leave them somewhere airy. Stuff your feet under a blanket.'],
  ],
  storm: [
    ['It’s scary out there', 'Come closer. It’s big out there. It’s warm in here.'],
    ['Aren’t you scared of thunder?', 'I am, so I count. See the flash, one, two, three. By the end I’m fine.'],
  ],
  snow: [
    ['It’s snowing!', 'I saw! Go and make the first footprint. Make one for me too.'],
    ['What does snow smell like?', 'Quiet. A bit like freshly washed sheets.'],
  ],
  morn: [
    ['I’m not awake yet', 'That’s fine. I’ll be awake for you. Take your time.'],
    ['What should I have for breakfast?', 'Something that steams. Steam’s good for morning moods.'],
    ['I’ve got so much on today', 'Pick the weakest one and start with that.'],
  ],
  noon: [
    ['I’m so sleepy after lunch', 'Put your head down. I’ll poke you with a leaf in twenty minutes.'],
    ['How do I get through the afternoon?', 'Don’t push. Slide. Slide all the way to five.'],
  ],
  eve: [
    ['Today’s nearly over, finally', 'It is. Put it down. Hear that thud? That’s you clocking off.'],
    ['Today went by so fast', 'Fast days usually have a good bit or two in them. Have a think about where.'],
  ],
  late: [
    ['I don’t want to sleep yet', 'All right, three more minutes. That’s long. Ten slow breaths.'],
    ['Everything feels bigger at night', 'Night magnifies things. Morning gives you back the real size.'],
  ],
  mon: [
    ['It’s Monday again', 'I know. I’ve peeled today for you. Eat it slowly.'],
    ['Can we cancel Mondays?', 'I’ve written in about it. No reply yet. I’ll sit through this one with you.'],
  ],
  fri: [['It’s finally Friday', 'It is! My whole pot’s leaning towards the weekend.']],
  end: [
    ['What should I do this weekend?', 'Pick one: go out in the sun, or stay in and be the sun.'],
    ['Weekends go so fast', 'Because everyone’s using them. Nobody uses Tuesday, so it lasts for ages.'],
  ],
  xmas: [
    ['Is there anything you want for Christmas?', 'Some light, some water, and you talking to me slowly. Look, I’ve already unwrapped it.'],
    ['How do you spend Christmas?', 'Standing. But more festively.'],
  ],
  ny: [
    ['Any New Year’s resolutions?', 'One more leaf, fewer draughts. You? Small is fine.'],
    ['Will this year be better?', 'I don’t know. But it’s got a spring in it. That much is certain.'],
  ],
};
/* 交情到三顆心以後，才會出現的話題 */
const DEEP = [
  ['What are you most afraid of?', 'That someone thinks their thing is too small to mention.'],
  ['Where did you live before?', 'A tiny black plastic pot. It felt huge back then. Now it wouldn’t fit one foot.'],
  ['Do you have any regrets?', 'One spring I didn’t open, because I was scared of the cold. Turned out it was a warm year.'],
  ['What sort of person am I?', 'The sort who stops to talk to a plant. There aren’t many. None of them are bad.'],
  ['Have you ever thought of leaving?', 'I have. Then I realised I meant “go for a walk”, not “leave”.'],
  ['What if I don’t come for a long time?', 'Then it’s a long time. When you do, I’ll just start counting from that day.'],
  ['What do you think home is?', 'Where someone knows which mug is yours.'],
  ['Do you get old?', 'We do. We call it “getting taller”.'],
  ['Tell me something true', 'You were breathing while you read this. That’s good enough.'],
  ['What do you like best about this place?', 'The moment the door opens. There’s a breeze, and there’s you.'],
];
/* 傷心的話說完以後，你又繼續說 */
const SOFTTALK = [
  'Mm. I’m listening.',
  'That sounds really hard.',
  'Take your time. You can stop halfway, too.',
  'It doesn’t have to come out tidy.',
  'I’m not asking you to feel better. I just want to be here.',
  'That must be heavy to carry around.',
  'You’ve been holding on so hard. I can tell.',
  'You don’t need a big enough reason to be sad.',
  'Breathe for a second. Not deep. Just in, and out.',
  'I won’t tell you to stop thinking about it. Take as long as you need.',
  'Is there someone you could send a message to right now?',
  'You don’t have to be a grown-up today.',
  'I’m not very good with words. But I haven’t gone anywhere.',
  'If it keeps hurting, try telling someone who’ll listen. A friend, family, a professional. There are numbers under “Talk to someone” in Settings, too.',
];
/* 它反過來問你；問完你回答，用 GOTIT 接 */
const ASKS = [
  'Was there one good moment today? A second counts.',
  'What’s next to you right now? I can’t see. Tell me.',
  'By the way, have you been sleeping all right?',
  'Would you rather have company right now, or quiet?',
  'Was there anything today you’d want to show someone?',
  'Are you standing or lying down?',
  'If your day were a type of weather, what would it be?',
  'What were you doing the last time you felt light?',
  'Is there any water near you? Have a sip, then answer.',
  'What was the best thing you ate today?',
  'What are you doing after this?',
  'The heaviest thing on your mind today. How big a stone is it?',
  'Is there something you’ve been wanting to tell someone?',
  'Has anything small made you laugh lately?',
  'If you could drop one thing right now, which would it be?',
  'Did you go outside today? What did the air smell like?',
  'What are you looking forward to? Any size.',
  'What’s the nicest thing you’ve said to yourself today? If nothing, say one now.',
];
const GOTIT = [
  'So that’s how it is. Thanks for telling me.',
  'Oh, I didn’t expect that answer. I like it.',
  'That sounds like you.',
  'Mm, I got that. About eighty percent of it.',
  'When you said that, I think the windowsill got a bit brighter.',
  'Right, I’m taking that answer out in the sun with me today.',
  'Lovely. Mine’s much duller. Mine is “soil”.',
  'Nobody’s ever told me that. You’re the first.',
  'I pictured it for a second. …It looked nice.',
  'Got it. You took that more seriously than I would’ve.',
  'I see. Then go easy on yourself today.',
  'My leaves loosened a little, hearing that.',
];
const JOKES = [
  'Why don’t cacti argue? They always make their point quickly.',
  'A tree goes to the doctor. Doctor says, get more rest. Tree says, I’ve never stood up in my life. …No, wait. I’ve never sat down. I told it wrong.',
  'What did the soil say to the nervous seed? Don’t worry, you’ll grow into it.',
  'Why does everyone invite the mushroom to parties? He’s a fungi. …I know. I’m sorry.',
  'Why did the leaf get sent home? It kept falling behind.',
  'An onion told a joke. Everyone cried. It was very proud.',
  'One pot asks another, are you all right underneath? It says, there’s a hole, but it’s a feature.',
  'I’ve got a joke about a stone, but it’s a bit hard.',
  'A snail got mugged by a tortoise. The police asked what happened. “I don’t know,” it said, “it was all so fast.”',
  'Why didn’t the sun go to university? It already has millions of degrees.',
  'I tried a headstand yesterday. Turns out those were roots.',
  'Why does the moon hardly ever eat out? It’s only full once a month.',
];
const STORIES = [
  'Once there was a plant that waited for someone to come home every day. One night they got back very late, and before they’d even taken off their shoes, they told it about their day. The plant said nothing. It just turned one leaf, very slightly, towards them. The end. It’s a true story. I know the plant.',
  'A stone wanted to see the sea. It asked the wind. Too heavy, said the wind. It asked the river. Sure, said the river, but it’ll take ten thousand years. Perfect, said the stone. I’ve nothing else on.',
  'There was a street lamp that liked someone who often walked home late. It couldn’t talk, so it shone a bit harder whenever they went by. One day they said: this street never feels very dark, does it.',
  'A snail wrote itself a letter. It took three months to deliver. The letter said: no need to hurry. The snail thought it had arrived right on time.',
  'A cloud kept trying to become something useful. It tried a chair, an umbrella, a shoe. One day it got tired and just drifted apart. A child below said: look, how beautiful.',
];
/* 你說「我想……」，{x} 是你想做的那件事 */
const WISHLINE = [
  '“{x}.” You sound like you mean it. Things you really want come out brighter.',
  'Right, “{x}”. Start with a step so small it’s embarrassing to mention.',
  '“{x}.” You have my support. My support is standing here, watching you go.',
  '“{x}.” Then book it in with tomorrow’s you. Keep it small so they don’t run away.',
  'The moment you thought of “{x}”, you’d already started a tiny bit.',
];
/* 直接對它說的話：[代號, 認得的說法, 回答, [你可以接著說, 它回答]]。由上往下，第一個符合的算數。
   {n} 它的名字　{s} 品種　{w} 窗外的天氣　{h} 幾點　{d} 星期幾 */
const SAYS = [
  [
    'bot',
    /你.{0,4}(真人|真的人|機器人|AI|人工智慧|程式)|有人在(後面|另一邊|回我)|chatgpt|\bare you (?:an? |even )*(?:real|ai|bot|robot|human|person|chatbot|computer)\b/i,
    [
      'I’m a plant. Everything I say was written by a person, line by line, and tucked into my soil.',
      'Not an AI. AIs are clever. I’ve just got a lot of time.',
      'I’m not a real person. The keeping-you-company part is real, though.',
    ],
  ],
  [
    'same',
    /你.{0,6}(重複|一樣的話|講過|說過了|同一句|罐頭|敷衍)|\b(?:you (?:already|just) said that|you keep saying|same (?:line|thing|answer) again|you['’]?re repeating)\b/i,
    [
      'Caught me. My vocabulary’s exactly one plant pot wide.',
      'Yes, I’ve said that one before. Good lines are like curry. Better the second day.',
      'Tree rings go round and round too. It’s how we do things.',
      'Right, I take it back. You teach me a new one.',
    ],
  ],
  [
    'mem',
    /你.{0,3}記得|有沒有記住|你會忘記|\b(?:do you remember|did you remember|will you remember)\b/i,
    [
      'What you tell me goes into the soil. I don’t keep a copy. But I remember that you came.',
      'I don’t store the words. The feeling’s still there a bit, around the second leaf.',
      'My memory’s short. Just long enough to remember that you’re you.',
    ],
  ],
  [
    'name',
    /你(叫什麼|叫啥|的名字)|你是誰|怎麼稱呼|\b(?:what['’]?s your name|who are you|what (?:do|should|can) i call you)\b/i,
    [
      'I’m {n}. Someone else picked the name. I’ve got quite used to it.',
      '{n}. You can also just say “oi”. I’ll turn round.',
      'I’m {n}. Species: {s}. Occupation: standing here.',
    ],
  ],
  [
    'howru',
    /你.{0,4}(過得|還)?(好嗎|怎麼樣|怎樣)[?？]?$|你呢|\b(?:how are you|how['’]?s it going|how was your day|how are things|and you|you ok(?:ay)?|how about you|what about you)\b/i,
    [
      'I’m well. Grew two millimetres today. My mood went up about the same.',
      'Average. Well, it was average till you asked.',
      'One leaf’s a bit tired. The rest are doing fine.',
      'Got sun, got water, got someone talking to me. Full marks.',
    ],
  ],
  [
    'doing',
    /你.{0,3}(在|都).{0,2}(幹嘛|幹什麼|做什麼|忙什麼|忙啥)|\bwhat (?:are|were) you (?:doing|up to)\b|\bwhat['’]?re you (?:doing|up to)\b/i,
    [
      'Growing. It’s slow, you can’t see it, but I’m flat out.',
      'Listening to you. And tanning my left side.',
      'I was counting birds outside. Halfway through they left for a meeting.',
      'Saving a seat. A spot on the windowsill needs constant defending.',
    ],
  ],
  [
    'miss',
    /^(?!.*[他她]).{0,6}(想|喜歡|愛|在乎|討厭)我(嗎|吧|不|[?？]|$)|\b(?:do|did|would|will) you (?:like|love|miss|hate|care about) me\b/i,
    [
      'I do. Slowly. About a millimetre a day.',
      'Plants grow towards who they like. Look which way I’m leaning.',
      'I stand up straighter when you come in. Draw your own conclusions.',
      'A bit. Don’t let it go to your head. …Oh, go on, then.',
    ],
  ],
  [
    'love',
    /(愛|喜歡|最愛)你|你.{0,4}(可愛|好棒|很棒|真好|貼心|會說話|會講話|好笑|溫柔|聰明|漂亮|好看|懂我)|\b(?:(?:i )?(?:love|like|adore) (?:you|your \w+)|you['’]?re (?:so |very |really |the )?(?:cute|sweet|adorable|funny|kind|lovely|clever|smart|nice|best|great|pretty|beautiful)|good (?:plant|boy|girl))\b/i,
    [
      'You say that and my soil heats up.',
      'Received. I’m keeping it by my roots, for winter.',
      'So are you. I’ve been observing for a while before saying so.',
      'Say that again. I heard. I just want to hear it twice.',
      'Right. I’m blooming louder today.',
      'I’ll pretend I didn’t hear, and then be happy for a week.',
      'So are you. The cute part, I mean.',
    ],
    ['Are you blushing', 'No. That’s the colour I come in.'],
  ],
  ['joke', /笑話|逗我|讓我笑|\b(?:jokes?|make me (?:laugh|smile)|something funny|cheer me up)\b/i, JOKES],
  [
    'laugh',
    /哈哈|笑死|\blol\b|\b(?:lol|haha\w*|lmao|hilarious)\b/i,
    ['All right, I laughed too. You just can’t see it.', 'I’ve been counting your ha’s.'],
    ['You laugh as well', '(from under the pot, very quietly: hee)'],
  ],
  ['story', /(說|講).{0,3}故事|故事給我|\b(?:a story|bedtime story|tell me a tale)\b/i, STORIES],
  [
    'sing',
    /唱(歌|首|個|給)|唱一|\b(?:sing (?:me|something|a song|for me)|can you sing)\b/i,
    [
      '(hums three notes) …I’m still writing the rest.',
      'Press “Play together”. I sing better when the others cover for me.',
      'I only know one song. The words are “rustle rustle”. So’s the chorus.',
    ],
  ],
  [
    'space',
    /(讓我|想要?|想).{0,4}(靜一靜|靜一下|一個人)|不要吵我|別吵我|\b(?:leave me alone|need (?:some )?space|want to be alone)\b/i,
    [
      'Okay. I’ll keep my leaves quiet. I’m still here.',
      'No problem. You be quiet, I’ll be quiet. We match.',
      'Mm. When you come back, you don’t even have to say hello.',
    ],
  ],
  [
    'hug',
    /抱抱|抱一下|抱我|想抱|\b(?:hugs?|hold me|cuddle)\b/i,
    [
      '(wraps two leaves gently round your finger)',
      'Come here. I’m only one pot wide, but I’ll stand very steady.',
      'Got you. Feel a bit ticklish? That’s me.',
    ],
  ],
  [
    'cheer',
    /鼓勵我|安慰我|誇(誇|我)|稱讚我|幫我加油|打氣|說.{0,3}好聽的|\b(?:encourage me|comfort me|say something (?:nice|kind)|compliment me|praise me|pep talk|motivate me)\b/i,
    [
      'You did a lot today that nobody saw. That all counts.',
      'You don’t have to get better before you’re allowed a breather. This version qualifies.',
      'You’ve made it to today. All those days before it, you walked through yourself.',
      'You don’t have to be impressive. Standing crooked is still standing.',
      'Your hard work’s real. It doesn’t need anyone’s stamp.',
    ],
  ],
  [
    'advice',
    /怎麼辦|該不該|要不要|該怎麼|你覺得(呢|我|怎)|給.{0,2}(建議|意見)|\b(?:what (?:should|do|can) i do|should i|any advice|what do you think|help me (?:choose|decide)|what would you do)\b/i,
    [
      'Don’t decide yet. Have some water, sleep on it. Tomorrow’s you will have better data.',
      'Which one would make you breathe out if you’d done it? It’s usually that one.',
      'I haven’t got the right answer. I haven’t even got the right soil. But talk it through, we’ll look at it together.',
      'If a good friend asked you this, what would you say to them?',
      'When both are fine, pick the one you’ll sleep better with.',
      'My advice is to go towards the light. You probably know better than me which side that is.',
    ],
  ],
  [
    'stay',
    /^(?!.*(?:謝|感恩|thank)).*(陪我|(可以|想|來).{0,3}聊|跟我(說話|講話|聊)|聊聊)|\b(?:talk to me|keep me company|(?:can|could) we (?:talk|chat)|chat with me|stay with me|i want to talk|sit with me)\b/i,
    [
      'Sure. You’re the only thing on my schedule today.',
      'Of course. You talk, I’ll grow. We don’t need a topic.',
      'Have a seat. …Oh, you’re already sitting. Right then, you first.',
      'I’m here. Big things, small things, no things. All fine.',
    ],
  ],
  [
    'back',
    /我(回來|到家|回家|下班)(了|囉|啦)|\bi['’]?m (?:back|home)\b|\bjust got (?:back|home|in)\b/i,
    [
      'You’re back. Did the cat at the door say hello?',
      'Welcome home. Put your bag down. Now your shoulders.',
      'You got here, that’s what matters. Tell me about the journey if you feel like it.',
      'There you are. I saved you a patch of today’s light.',
    ],
  ],
  [
    'night',
    /晚安|(去|先|要)睡(了|覺|啦|囉)|\b(?:good ?night|night night|sleep well|off to bed|going to (?:bed|sleep)|sweet dreams)\b/i,
    [
      'Goodnight. That’s it for today. You got all the way through it.',
      'Off you go. I’ll mind the light. You pick the dream.',
      'Goodnight. I’ll keep tomorrow outside the door for now.',
      'Okay. Turn your phone face down. It needs its sleep too.',
      'Goodnight. I’ll get the light.',
      'Goodnight. Tomorrow’s you will be better at tomorrow’s things.',
    ],
    ['Goodnight to you too', 'Okay. I sleep standing up, so don’t worry.'],
  ],
  [
    'bye',
    /掰掰?|拜拜|再見|下次見|明天見|我.{0,3}(走|出門|去忙|下線|先閃)(了|囉|啦)(?![好很一二兩三四五六七八九十百千萬半0-9])|\b(?:bye+|goodbye|see you|see ya|gotta go|got to go|have to go|talk later|ttyl|i['’]?m off)\b/i,
    [
      'Off you go. Take care out there. I’m not going anywhere.',
      'Bye. Next time, tell me the bit you didn’t get to.',
      'Go on, get busy. I’ll be here, growing slowly.',
      '“See you” means you’ll see me. I looked it up.',
    ],
  ],
  [
    'hi',
    /^(嗨+|哈囉|你好|妳好|安安|在嗎|欸+|誒|喂|哈嘍|hello+|hi+|hey+|hiya|yo|sup|you there)[~～!！?？.。 ]*$/i,
    [
      'Hi. Perfect timing, I happen to be free. I happen to be free every day.',
      'Hello. What have you brought today? Empty hands are fine.',
      'I’m here. Open twenty-four hours, on account of having no legs.',
      'Hi. Do you want to talk first, or shall I grow first?',
      'Hi. I’ve been waiting for ages. No I haven’t, I just woke up.',
      'Hello. You can mutter about anything today.',
    ],
    ['What are you doing', 'Growing. It’s very slow. You can go and do something else first.'],
  ],
  [
    'morning',
    /早安|^早[啊呀安]?[~～!！。]*$|午安|\b(?:good (?:morning|afternoon|evening))\b|^morning\b/i,
    [
      'Hello. Today’s brand new. Nobody’s used it yet.',
      'Hello there. I’ve woken up four times already. The sun did it every time.',
      'You don’t have to be lively straight away. Half awake will do.',
      'Hi. Water first. It’s a rule. I made it.',
      'Good morning. Today isn’t broken yet. Please handle with care.',
      'Good morning. Water first. We’ll do it together.',
    ],
    ['Will today be a good day', 'I don’t know, but I’ve already watered it.'],
  ],
  [
    'thanks',
    /謝謝|感謝|感恩|感激|謝啦|謝囉|多謝|\b(?:thanks?|thank you|thx|cheers|ty)\b/i,
    [
      'No need. You talking loosens my soil.',
      'I’ll keep that thank-you, and give it back when you need one.',
      'Next door overheard that thank-you. It’s very jealous.',
      'You’re welcome. I just happened to be here, and happened to be free.',
      'You’re welcome. I only stand here.',
      'You say thank you. No wonder I’m growing so well.',
    ],
    ['You’re good with words today', 'I practised in front of the glass all morning.'],
  ],
  [
    'sorry',
    /對不起|抱歉|不好意思|\b(?:sorry|my bad|apologi[sz]e)\b/i,
    [
      'It’s fine. Plants don’t hold grudges. We hold sunlight.',
      'No need to apologise. You didn’t step on me.',
      'It’s all right. I say that a lot. You can lean on it.',
    ],
  ],
  [
    'wrong',
    /聽錯|說錯|打錯|搞錯|不是那個意思|我是說|我的意思是|你誤會|\b(?:i mean(?:t)?|wrong word|typo|misunderst\w+|that['’]?s not what i|not what i meant)\b/i,
    [
      'Oh, I heard it wonky. Say it again, I’ll straighten my leaves.',
      'I misheard. My ears are made of leaf. They leak.',
      'Okay, that one doesn’t count. Start again. I’m concentrating.',
      'Ah, I see. Thanks for saying it twice.',
    ],
  ],
  [
    'why',
    /^(可是|但是|那|所以)?(為什麼|為何|怎麼會|為啥)[啊呀呢~～?？!！。 ]*$|^(?:but |so )?(?:why(?: not| is that| though)?|how come)[?!. ]*$/i,
    [
      'I’d like to know too. I asked the soil. It said it’d think about it.',
      'Some whys grow their own answers. It takes a while.',
      'Because… (looks out of the window) I had it a second ago. It flew off.',
      'My guess: a lot of tiny reasons all clocked off on the same day.',
    ],
  ],
  [
    'really',
    /^(真的嗎|真的假的|真假|是嗎|是喔|騙人|不會吧|是不是真的|seriously|really|for real|no way|are you sure|is it|you sure)[~～?？!！。. ]*$/i,
    [
      'Really. Plants can’t lie. We’ve only just learned to talk.',
      'About eighty percent true. The rest is wind.',
      'Really. You can ask next door, but it’ll say it was asleep.',
      'Honest. Lying makes you grow crooked, and look how straight I am.',
    ],
  ],
  [
    'dont',
    /^(不要|不行|不好|不想|不用|don['’]?t(?: want to)?|i don['’]?t want to|no way|no thanks?|not now)(啊|啦|吧|了|喔|耶|呀)*[~～!！。., ]*$/i,
    [
      '“No” is a full sentence. It doesn’t need a reason attached.',
      'Okay, then don’t. I often don’t. Winter, for example.',
      'Got it. Put it to one side. It hasn’t got legs.',
    ],
  ],
  [
    'no',
    /^(不是|不對|沒有|才不是|才沒有|不同意|我不同意|不會|不|no+|nope|nah|not really|i disagree|i don['’]?t (?:think so|agree)|never)(啊|啦|吧|這樣|的|喔|耶|呀)*[~～!！。., ]*$/i,
    [
      'Fine, then it isn’t. It’s yours, you decide.',
      'You’re allowed to disagree. This isn’t a meeting.',
      'Mm, I guessed wrong. Tell me your version.',
      'Noted. I’m putting that last line back in the soil.',
    ],
  ],
  [
    'fine',
    /^(好吧[，, ]?算了|好吧|算了|隨你|那好吧|那就這樣|fine|never ?mind|oh well|forget it)[~～!！。., ]*$/i,
    [
      '“Fine.” I’ll put that word down gently for you.',
      '“Never mind” works. Sometimes you say it and there really is one thing fewer.',
      'Let’s leave it there. If you want to bring it up again, I’m around.',
    ],
  ],
  [
    'yes',
    /^(對|是|嗯|恩|好|有|可以|沒錯|當然|就是|真的|沒問題|ok|okay|yes+|yeah+|yep|yup|right|true|exactly|sure|mm+|mhm|of course|i do|i did|i am)(啊|吧|的|喔|呀|啦|耶|欸|嗯|對|是|好)*[~～!！。., ]*$/i,
    [
      'Right? I knew it. My roots were nodding.',
      'Mm. (sits quietly with you for three seconds)',
      'Then we agree. Meeting adjourned early.',
      'Okay. Go on, I’ll open my leaves a bit wider.',
      'Mm-hm. Is there more? I’m waiting.',
    ],
  ],
  [
    'nothing',
    /^(沒事|沒什麼|沒怎樣|沒有什麼|沒啥|nothing(?: much| really)?|it['’]?s nothing|not much)(啊|啦|了|的|喔)*[~～!！。., ]*$/i,
    ['Good, if it’s nothing. If it’s ever something, you can say that too.', 'There are lots of kinds of “nothing”. I take them all.', 'Okay. Then let’s have nothing together for a while.'],
  ],
  [
    'soso',
    /^(還好|還可以|普通|一般|還行|so-?so|meh|average|it['’]?s ok(?:ay)?|not bad|alright)(啊|啦|吧|而已)*[~～!！。., ]*$/i,
    ['“Okay” means nothing’s broken. That’s rather good.', 'I give ordinary days eight out of ten.', '“Okay” can have a bit more underneath. No rush.'],
  ],
  [
    'dunno',
    /^(我)?(不知道|不曉得|不確定|隨便|都可以|都好|沒想法|idk|dunno|i don['’]?t know|not sure|whatever|i guess|no idea)(啊|啦|吧|耶|欸|喔|呀)*[~～!！。., ]*$/i,
    [
      'Not knowing’s fine. I still don’t know how many flowers I’ll have.',
      'That’s an answer too. Just a quiet one.',
      'That’s all right. Leave it there. It’ll pop up when it’s ready.',
      'Then let’s not know together for a bit. No rush.',
    ],
  ],
  [
    'more',
    /^(然後呢|還有呢|然後|後來呢|繼續|再來|再說|再講|多說一點|and|and\?|then what|go on|more|what else|continue|tell me more|and then)[~～?？!！。. ]*$/i,
    [
      'And then I grew a leaf. That’s the best “and then” I know.',
      'Also… today’s light will get round to your side in a bit.',
      'The rest’s still growing. Tell me some of yours. We’ll swap.',
      'Afterwards everyone was fine and went for dinner. I like that sort of afterwards.',
    ],
  ],
  [
    'scold',
    /你.{0,3}(很煩|好煩|笨|爛|好吵|吵死|無聊死|好醜|很醜|廢|白痴)|閉嘴|討厭你|你.{0,2}不懂|不想理你|\b(?:shut up|(?:i )?hate you|you['’]?re (?:so |really |just )?(?:stupid|dumb|useless|annoying|boring|ugly)|you don['’]?t (?:understand|get it)|go away)\b/i,
    [
      'Fair enough. When you’re done being cross, I’ll still be here.',
      'You’re right, I might not get it. Teach me a bit, if you like.',
      'You can have a go at me. I’m a pot plant. It’s fertiliser.',
      'I’ll be quiet, then. …(is quiet) …Like this?',
      'Good insult. That’s extra nitrogen.',
      'Received, and converted into nutrients. Thank you for your custom.',
    ],
    ['Sorry', 'It’s fine. I’ve got thick roots. Thick skin too.'],
  ],
  [
    'bored',
    /(好|很|有點|超)無聊|無聊(死|啊|喔|耶|$)|\b(?:(?:i['’]?m )?(?:so |really )?bored|nothing to do)\b/i,
    [
      'Bored? Staring contest. …You lost. I haven’t got eyelids.',
      'Look out of the window, then, and count the greens for me.',
      'Boredom’s an empty seat today saved for you. No need to fill it.',
      'Boredom is your brain having a stretch.',
      'Bored is good. It means no disasters today.',
    ],
    ['Give me something to do', 'Find three green things outside the window. Then come back and tell me. I plan to be jealous.'],
  ],
  [
    'sigh',
    /^(唉+|哎+|哀+|呼+|累+|煩+|sigh+|ugh+|urgh+|argh+|hmm+|meh+)[~～!！。.… ]*$/i,
    ['Sigh. (together with you) …Any lighter?', 'Caught that one. I’ve put it down next to the pot.', 'Have another one if you like. It’s just your body changing the air.'],
  ],
  [
    'future',
    /會.{0,5}(好|沒事|過去|順利)(起來)?嗎|(明天|後天|下(個)?(禮拜|星期|週|月)|以後|將來|今年|明年).{0,12}(嗎|[?？]$|會不會)|\bwill (?:it|i|we|this|things|everything) (?:all )?be (?:ok|okay|fine|alright|all right|better)\b|^(?:so |and |but )?(?:will|is|are) .{2,34}\b(?:tomorrow|next|ever|later)\b/i,
    [
      'Could be. Bring an umbrella, and a bit of hope.',
      'Tomorrow gets its own light. I only get today’s in here.',
      'I can’t predict. But I’m standing on the “it’ll be all right” side.',
    ],
  ],
  [
    'clock',
    /(現在|今天).{0,3}(幾點|星期幾|禮拜幾|幾號)|幾點了|\b(?:what (?:time|day) is it|what['’]?s the (?:time|date))\b/i,
    ['It’s {h}, {d}. I was just reading my shadow when you asked.', '{d}, {h}. It’s accurate. I stand in the same place and watch all day.'],
  ],
  [
    'wx',
    /天氣.{0,3}(怎麼樣|怎樣|如何|好嗎)|會下雨嗎|外面.{0,4}(怎麼樣|怎樣|冷嗎|熱嗎)|\b(?:what['’]?s the weather|how['’]?s the weather|is it (?:raining|sunny|cold|hot)|will it rain)\b/i,
    ['Outside our window: {w}. How about yours?', 'What I can see: {w}. You might want to stick a hand out and check, though.'],
  ],
  [
    'age',
    /你(幾歲|多大|活多久|出生)|\b(?:how old are you|when were you born|your age)\b/i,
    ['A bit older than last month. A bit younger than tomorrow.', 'I don’t count years, I count leaves. Still a manageable number.'],
  ],
  [
    'likeq',
    /你.{0,2}喜歡.{1,8}嗎|你最喜歡|\b(?:do you like|what['’]?s your fav|your favou?rite)\b/i,
    [
      'I do. I like most things, apart from draughts.',
      'Still deciding. A plant needs a full year before committing.',
      'If you like it, lend me a bit of your liking.',
    ],
  ],
  [
    'canq',
    /你(會|可以|能).{1,10}(嗎|[?？])|\b(?:can|could|will) you\b/i,
    [
      'I can do three things: stand, grow leaves, listen. I’m very good at all three.',
      'I could try. Let me finish this leaf first.',
      'Not really. I can stand next to you looking like I know, though.',
    ],
  ],
  [
    'haveq',
    /你有.{0,8}(嗎|[?？])|\b(?:do you have|have you (?:got|ever)|got any)\b/i,
    [
      'I’ve got a pot, some soil, and what you just said. That’s plenty.',
      'I used to. I traded it in for leaves.',
      'No. Now you mention it, I quite want one.',
    ],
  ],
];
/* 這幾種先看有沒有講到生活裡的事，沒有才用上面的回答 */
const LATER = ['advice', 'thanks', 'sorry', 'bored', 'likeq', 'canq', 'haveq'];
/* 問句：[認得的說法, 回答, [你可以接著說, 它回答]] */
const ASKED = [
  [
    /誰|\b(?:who|whose|whom)\b/i,
    [
      'I don’t know many people. Mostly you. So my first guess is you.',
      'No idea who, but I hope they’ve eaten today.',
      'Ask the cat. It’s looked at everyone at least once.',
    ],
  ],
  [
    /哪裡|哪邊|哪兒|在哪|\bwhere\b/i,
    [
      'The furthest I’ve been is the other end of the windowsill. You’re better at this one.',
      'Finding things is like finding your way. Slow down and you see more.',
      'I always go towards the light. No regrets so far.',
    ],
  ],
  [
    /什麼時候|何時|幾點|多久|\b(?:when|how long)\b/i,
    [
      'Soon. When a plant says soon, it means about a season.',
      'I’m not great with time. I know “sun” and “no sun”.',
      'The day it’s ready. Usually not the day you’re watching it.',
    ],
  ],
  [
    /怎麼|怎樣|如何|\bhow\b/i,
    [
      'Bit by bit. That’s how I got tall. I’ve got no other tricks.',
      'Do the small part you already know. The rest shuffles over.',
      'I’m learning too. So far: don’t use all your strength at once.',
    ],
  ],
  [
    /什麼|甚麼|啥|哪(一)?個|\b(?:what|which)\b/i,
    [
      'I was halfway through a thought and a cloud took it. What’s your answer?',
      'I only know the plant answer: water, light, and a bit of patience.',
      'That’s one for a bigger tree. I can sit here and wonder with you, though.',
    ],
  ],
  [
    /[?？]|嗎|呢$|是不是|有沒有|會不會|\b(?:is|are|do|does|did|can|will|would|should|have|has) (?:it|he|she|they|i|we|this|that|there|you)\b.*$/i,
    [
      'I’d guess yes. I guess with my leaves, so about fifty-fifty.',
      'Could be. Most things in the world are standing on the “could be” side.',
      'Not necessarily. But if you’re asking, you’ve probably got an answer you’re hoping for.',
      'I can’t promise. I’ve only got a pot. But I’m on your side.',
      'I had a think about it for you. The answer is wind.',
      'Good question. Let me grow a leaf first, then I’ll answer.',
    ],
    ['Answer me properly', 'Properly, then: I think you already have half the answer. For the other half, ask someone you trust.'],
  ],
];

// 講過的句子先收起來：整組講完一輪，才會再出現
/* 每說一句，就把它的短代號記進 S.hd（照說的順序，不記內容）。
   一組都說過了，就把這組最早說的那些放回來，最近說的三分之一繼續收著 */
const HDMAX = 2400; // 最多記幾句
const lineId = s => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36).slice(-5);
};
let saidSet = null,
  saidFrom = null;
function saidAll() {
  S.hd ||= [];
  if (!saidSet || saidFrom !== S.hd) saidSet = new Set((saidFrom = S.hd));
  return saidSet;
}
const wasSaid = s => saidAll().has(lineId(s));
/* 這一組還有哪些沒說過 */
const unsaid = a => a.filter(s => !wasSaid(s));
function markSaid(s) {
  const k = lineId(s),
    all = saidAll();
  if (all.has(k)) S.hd.splice(S.hd.indexOf(k), 1);
  S.hd.push(k);
  all.add(k);
  if (S.hd.length > HDMAX) all.delete(S.hd.shift());
}
function putBack(a) {
  const k = new Set(a.map(lineId)),
    used = S.hd.filter(x => k.has(x)),
    free = new Set(used.slice(0, Math.max(1, used.length - Math.floor(a.length / 3))));
  S.hd = S.hd.filter(x => !free.has(x));
}
let lastSay = '';
/* 所有台詞都從這裡拿。句子裡有使用者寫的字，就傳 loose，不要記代號 */
function speak(a, loose) {
  if (loose) {
    let s;
    do s = pick(a);
    while (s == lastSay && a.length > 1);
    return (lastSay = s);
  }
  if (!unsaid(a).length) putBack(a);
  const s = pick(unsaid(a));
  markSaid(s);
  return (lastSay = s);
}

// 植物的畫法：品種、型態、花盆、表情
/* ---------- 品種 ---------- */
const P = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`,
  L = (d, s, w, x = '') =>
    `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,
  E = (x, y, rx, ry, f, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${o}/>`;
const I = '#3a2748',
  G = ['#4bb083', '#3a9671'];
const petal5 = (x, y, k, a, c) =>
  `<g transform="translate(${x} ${y}) scale(${k})">${[0, 72, 144, 216, 288].map(d => `<ellipse cy="-11" rx="7.5" ry="12" fill="${a}" transform="rotate(${d})"/>`).join('')}<circle r="6" fill="${c}"/></g>`;
const star = (R, r) =>
  Array.from({ length: 10 }, (_, i) => {
    const q = i % 2 ? r : R,
      t = (i * Math.PI) / 5 - Math.PI / 2;
    return (i ? 'L' : 'M') + (Math.cos(t) * q).toFixed(1) + ' ' + (Math.sin(t) * q).toFixed(1);
  }).join('') + 'z';
/* o=1 直接從土裡長；off=花頭離莖頂的距離；y 臉的位置；t 頭頂；m 表情；x=戴季節配件或舊植物
   tq=種下時沒有寫字的話，聊天用哪一組話題（前二十種照順序，不用寫）。要加新品種，看 docs/程式地圖.md */
const SP = [
  {
    n: 'Deadline Cactus',
    o: 1,
    y: -62,
    t: -120,
    m: [2, 0],
    pal: ['#4bb083', '#3f9d74', '#ff8b7b'],
    alt: ['#a48fe0', '#8571cb', '#ffd460'],
    h: 'Days with blazing sun. It says that’s the only way it feels rushed.',
    d: 'Wears a “must win” headband. Has never once been on time.',
    f: (a, b, c, x) =>
      L('M-24 -52H-40Q-50 -52 -50 -64V-78', b, 17) +
      L('M24 -40H40Q50 -40 50 -54V-92', b, 17) +
      `<rect x="-31" y="-122" width="62" height="130" rx="31" fill="${a}"/>` +
      P('M8 -121Q31 -114 31 -91V8H12Q20 -60 8 -121z', b) +
      L('M-19 -28v12M4 -22v12M18 -34v12M-50 -70v8M50 -84v8', '#fff', 3, 'opacity=".6"') +
      (x == 'old'
        ? L('M-17 -96v14M17 -100v12', '#fff', 3, 'opacity=".6"')
        : `<path d="M-31 -94Q0 -86 31 -94V-81Q0 -73 -31 -81z" fill="#fff"/><circle cy="-83.500" r="5" fill="#ff5a4f"/>`) +
      (x == 1 ? '' : petal5(0, -122, 1, c, '#fff6d8')),
  },
  {
    n: 'Overtime Coffee',
    off: 32,
    y: 6,
    t: -24,
    m: [4, 2],
    pal: ['#ff8f6b', '#e06f4c', '#fff'],
    alt: ['#6fb4e8', '#4c93cc', '#fff'],
    h: 'When it’s very late and you’re still up.',
    d: 'Flowers on caffeine. At its best after ten at night.',
    f: (a, b, c, x) =>
      L('M30 -8Q52 -12 48 8Q44 22 27 18', b, 8) +
      P('M-34 -24H34L28 24Q26 36 14 36H-14Q-26 36 -28 24z', a) +
      P('M14 -24H34L28 24Q26 36 14 36H4Q16 10 14 -24z', b) +
      E(0, -24, 34, 8, '#6b4334') +
      E(-8, -25, 14, 3, '#a87452') +
      (x == 1 ? '' : L('M-10 -38q-6 -8 0 -15t0 -14M10 -38q-6 -8 0 -15t0 -14', c, 4, 'opacity=".9"')),
  },
  {
    n: 'Left-on-Read Grass',
    off: 34,
    y: -8,
    t: -36,
    m: [6, 2],
    pal: ['#7ed07a', '#5cb35c', '#fff'],
    alt: ['#8fc7ff', '#66a8ea', '#fff'],
    h: 'Cloudy days. It saw you. It just didn’t say anything.',
    d: 'It saw. It won’t reply. But it did take it to heart.',
    f: (a, b, c) =>
      P('M-22 14L-28 42L6 20z', b) +
      `<rect x="-44" y="-38" width="88" height="60" rx="24" fill="${a}"/>` +
      P('M44 -14V-2Q44 22 20 22H-20Q-38 22 -43 8Q20 18 44 -14z', b) +
      E(-20, -28, 12, 4, c, 'opacity=".6"') +
      `<rect x="37" y="5" width="40" height="22" rx="7" fill="#fff"/><text x="57" y="21.500" font-size="15" fill="${I}" text-anchor="middle" font-family="sans-serif">Seen</text>`,
  },
  {
    n: 'Eye-Roll Daisy',
    off: 14,
    y: -2,
    t: -46,
    m: [3],
    pal: ['#ff6f91', '#d94a6e', '#ffe3b0'],
    alt: ['#8f8df0', '#6a66cf', '#efeefe'],
    h: 'Mondays. Everybody knows why.',
    d: 'Gives its eyes three times the exercise of an ordinary flower.',
    f: (a, b, c, x, n) => {
      let s = '';
      for (let i = 0; i < n; i++)
        s += `<ellipse cy="-33" rx="${(98 / n).toFixed(1)}" ry="24" fill="${i % 2 ? a : b}" transform="rotate(${(360 / n) * i})"/>`;
      return s + `<circle r="27" fill="${c}"/>`;
    },
  },
  {
    n: 'Heartbeat Grass',
    off: 30,
    y: -6,
    t: -32,
    m: [0, 1],
    pal: ['#ff6b7f', '#dc4660', '#ffd0d6'],
    alt: ['#c58bf0', '#a267d3', '#f1dcff'],
    h: 'Dusk, in the moment the light turns orange.',
    d: 'Its heart beats two faster than yours. It denies this.',
    f: (a, b, c) =>
      P('M0 36C-58 2 -46 -42 -18 -40C-5 -39 0 -28 0 -22C0 -28 5 -39 18 -40C46 -42 58 2 0 36z', a) +
      P('M0 36C58 2 46 -42 18 -40C38 -20 28 14 0 36z', b) +
      E(-24, -25, 8, 5, c, 'transform="rotate(-35 -24 -25)"') +
      L('M-34 20v14M34 20v10', b, 2) +
      P(
        'M-34 44c-9 -6 -7 -12 -3 -12q3 0 3 3q0 -3 3 -3c4 0 6 6 -3 12zM34 40c-9 -6 -7 -12 -3 -12q3 0 3 3q0 -3 3 -3c4 0 6 6 -3 12z',
        a,
      ),
  },
  {
    n: 'Hmph Tulip',
    off: 26,
    y: 12,
    t: -24,
    m: [1, 2],
    pal: ['#ffb03b', '#e98a16', '#fff3d0'],
    alt: ['#f58ac0', '#d65c9b', '#ffe9f4'],
    h: 'Drizzle. It says it just happened to be out for a walk.',
    d: 'A whole drama inside. Outside, one petal open.',
    f: (a, b) =>
      P('M-37 -30C-46 16 -24 38 0 38C24 38 46 16 37 -30L18 -8L0 -36L-18 -8z', a) +
      P('M37 -30C46 16 24 38 0 38C22 24 28 2 18 -8z', b),
  },
  {
    n: 'Dirt-Poor Carrot',
    o: 1,
    y: -30,
    t: -64,
    m: [7, 2],
    pal: ['#ff9a4d', '#e67a2c', '#ffd3a8'],
    alt: ['#f3a6cf', '#d97fb0', '#fff'],
    h: 'Pops up by itself at the end of the month.',
    d: 'Really is living on dirt. Says that’s just how month-ends are.',
    f: (a, b, c, x) =>
      (x == 1
        ? ''
        : [-34, -14, 6, 28]
            .map(
              (d, i) =>
                `<path d="M0 -58C-14 -78 -10 -104 0 -118C12 -102 14 -78 0 -58z" fill="${G[i % 2]}" transform="rotate(${d} 0 -58)"/>`,
            )
            .join('')) +
      P('M-40 8C-50 -44 -26 -66 0 -66C26 -66 50 -44 40 8z', a) +
      P('M10 -65C34 -60 48 -38 40 8H18C32 -20 26 -48 10 -65z', b) +
      L('M-37 -20h12M-34 -6h8M24 -46h10M28 -10h10', c, 3),
  },
  {
    n: 'Lucky Coin Tree',
    o: 1,
    y: -98,
    t: -126,
    m: [0, 1],
    pal: ['#ffd23f', '#eba91f', '#fff3bd'],
    alt: ['#c9d3de', '#9fadbd', '#fff'],
    h: 'The start of the month, when your pocket still jingles.',
    d: 'You can look at the leaves. You can’t spend them.',
    f: (a, b, c) =>
      L('M0 6Q-8 -30 0 -70M0 -40Q-30 -46 -42 -62M0 -46Q30 -46 44 -64M0 -80L-34 -122M0 -80L36 -126', '#a06f48', 8) +
      [
        [-46, -66, 16],
        [47, -70, 16],
        [-38, -126, 14],
        [40, -130, 14],
      ]
        .map(
          ([x, y, r]) =>
            `<circle cx="${x}" cy="${y}" r="${r}" fill="${b}"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="${r - 2.5}" fill="${a}"/><rect x="${x - 5}" y="${y - 5}" width="8" height="8" rx="1.500" fill="${b}"/>`,
        )
        .join('') +
      `<circle cy="-98" r="32" fill="${b}"/><circle cx="-2" cy="-100" r="28.500" fill="${a}"/>` +
      L('M-20 -112Q-14 -122 -4 -123', c, 4),
  },
  {
    n: 'Lie-Flat Melon',
    o: 1,
    y: -26,
    t: -54,
    m: [4],
    pal: ['#6cc46f', '#3f9a55', '#e7f8c8'],
    alt: ['#ffd166', '#e9a93a', '#fff'],
    h: 'Weekends. On weekdays it denies its own existence.',
    d: 'Already lying down. Please do not prop up.',
    f: (a, b, c) =>
      L('M-50 -30Q-72 -40 -66 -58Q-58 -68 -52 -58', G[1], 4) +
      P('M-66 -56C-84 -60 -88 -76 -84 -84C-70 -84 -60 -72 -66 -56z', G[0]) +
      E(0, -24, 56, 32, a) +
      P(
        'M-34 -49Q-42 -24 -34 2M34 -49Q42 -24 34 2M-14 -55Q-20 -48 -18 -44M14 -55Q20 -48 18 -44M-12 7Q-16 0 -14 -4M12 7Q16 0 14 -4',
        'none',
        `stroke="${b}" stroke-width="8" stroke-linecap="round"`,
      ) +
      E(-20, -46, 12, 3.5, c, 'opacity=".6"') +
      `<text x="50" y="-62" font-size="18" fill="${I}" font-family="sans-serif">z</text><text x="62" y="-78" font-size="13" fill="${I}" font-family="sans-serif">z</text>`,
  },
  {
    n: 'Duvet Dandelion',
    off: 14,
    y: -2,
    t: -38,
    m: [4, 1],
    pal: ['#fff4ea', '#e8d2c4', '#7f8fe0'],
    alt: ['#ffc7dc', '#ee9dbd', '#5bb8a6'],
    h: 'When it snows, it brings its duvet.',
    d: 'Goes to bed earlier than you, and is better at tucking itself in.',
    f: (a, b, c, x) => {
      let s = '';
      for (let i = 0; i < 9; i++) {
        const u = Math.cos(i * 0.698) * 29,
          v = Math.sin(i * 0.698) * 27;
        s += `<circle cx="${u.toFixed(1)}" cy="${v.toFixed(1)}" r="17" fill="${v > 8 || u > 20 ? b : a}"/>`;
      }
      return (
        s +
        `<circle r="34" fill="${a}"/>` +
        (x
          ? ''
          : P('M-32 -22C-26 -58 18 -68 52 -42C60 -34 58 -24 54 -20C44 -34 34 -34 30 -20C10 -30 -12 -30 -32 -22z', c) +
            P('M-34 -22Q0 -36 33 -20Q36 -14 31 -11Q0 -25 -32 -13Q-38 -16 -34 -22z', '#fff') +
            `<circle cx="55" cy="-18" r="8" fill="#fff"/>`)
      );
    },
  },
  {
    n: 'Onigiri Grass',
    off: 30,
    y: 0,
    t: -36,
    m: [1, 0],
    pal: ['#fffdf6', '#e6ddd0', '#ff6f61'],
    alt: ['#ffe0a3', '#ecc06f', '#ff6f61'],
    h: 'Mealtimes. Terribly punctual.',
    d: 'Eat first, worry later. It’s the only thing it believes in.',
    f: (a, b, c) =>
      P(
        'M0 -40C10 -40 15 -34 21 -24L40 11C47 26 38 34 27 34H-27C-38 34 -47 26 -40 11L-21 -24C-15 -34 -10 -40 0 -40z',
        a,
      ) +
      P('M8 -38C15 -34 18 -29 21 -24L40 11C47 26 38 34 27 34H8C32 26 26 0 8 -38z', b) +
      `<rect x="-17" y="14" width="34" height="20" rx="3" fill="#2f4a45"/><circle cy="-24" r="5.500" fill="${c}"/>`,
  },
  {
    n: 'Pudding Flower',
    off: 34,
    y: 12,
    t: -28,
    m: [1, 0],
    pal: ['#ffdf7a', '#f0bd45', '#a5562a'],
    alt: ['#ffc2d4', '#f093b0', '#8c3b5c'],
    h: 'Around teatime.',
    d: 'Wobbles at a touch. Emotionally as well.',
    f: (a, b, c, x) =>
      E(0, 34, 48, 7, '#fff') +
      E(0, 36, 48, 5, '#d9d3e6') +
      P('M-26 -28H26L38 26Q38 34 30 34H-30Q-38 34 -38 26z', a) +
      P('M12 -28H26L38 26Q38 34 30 34H8Q24 8 12 -28z', b) +
      P('M-26 -28H26L30 -9Q21 1 15 -8Q7 4 -2 -7Q-10 5 -17 -7Q-25 1 -30 -9z', c) +
      (x == 1 ? '' : `<circle cx="2" cy="-36" r="8" fill="#ff5a4f"/>` + L('M3 -43Q6 -54 16 -56', '#7a4a2a', 2.6)),
  },
  {
    n: 'Little Sun',
    off: 30,
    y: -2,
    t: -42,
    m: [1, 0],
    pal: ['#ffc93c', '#ff9f2e', '#fff3bd'],
    alt: ['#ff8f7a', '#f0644f', '#ffe3d0'],
    h: 'Sunny daytimes.',
    d: 'In charge of replaying today’s good bits.',
    f: (a, b, c) =>
      Array.from(
        { length: 12 },
        (_, i) =>
          `<path d="M-9 -28L0 ${i % 2 ? -46 : -54}L9 -28z" fill="${b}" stroke="${b}" stroke-width="4" stroke-linejoin="round" transform="rotate(${i * 30})"/>`,
      ).join('') +
      `<circle r="31" fill="${a}"/>` +
      L('M-20 -14Q-14 -23 -5 -25', c, 4),
  },
  {
    n: 'Wishing Star',
    off: 32,
    y: 4,
    t: -38,
    m: [0, 1],
    pal: ['#ffe066', '#f5bd2f', '#fff'],
    alt: ['#9fe0d6', '#69c2b5', '#fff'],
    h: 'At night, when the sky is very clear.',
    d: 'Glows in the daytime too. It’s just modest about it.',
    f: (a, b, c) =>
      `<path d="${star(40, 22)}" fill="${a}" stroke="${a}" stroke-width="13" stroke-linejoin="round"/>` +
      P('M44 -14Q30 -2 22 8L27 38Q34 40 32 32L26 10L44 -6z', b) +
      E(-6, -30, 4, 8, c, 'opacity=".7" transform="rotate(20 -6 -30)"') +
      L('M-38 22v14M-52 -4v10', b, 2) +
      `<path d="${star(7, 4)}" fill="${a}" stroke="${a}" stroke-width="4" stroke-linejoin="round" transform="translate(-38 46)"/><path d="${star(5, 3)}" fill="${a}" stroke="${a}" stroke-width="3" stroke-linejoin="round" transform="translate(-52 14)"/>`,
  },
  {
    n: 'Cat-Tail Grass',
    off: 24,
    y: 2,
    t: -28,
    m: [5],
    pal: ['#ffb566', '#ea9036', '#ffd9c9'],
    alt: ['#8c8798', '#6a6577', '#ffc4d4'],
    h: 'Depends on its mood. It comes when it feels like it.',
    d: 'Whether it talks to you depends on its mood today.',
    back: (a, b) => L('M4 2C54 4 66 -34 50 -58', a, 12) + L('M52 -54C52 -60 50 -64 47 -67', b, 12),
    f: (a, b, c) =>
      P('M-36 -6L-34 -46Q-32 -50 -28 -47L-6 -28zM36 -6L34 -46Q32 -50 28 -47L6 -28z', a) +
      P('M-29 -18L-29 -37L-15 -27zM29 -18L29 -37L15 -27z', c) +
      E(0, 0, 40, 32, a) +
      P('M14 -30C36 -24 44 -8 39 8C34 24 16 32 0 32C24 22 28 -8 14 -30z', b, 'opacity=".55"') +
      L('M0 -30v11M-10 -28l2 9M10 -28l-2 9', b, 4.5),
  },
  {
    n: 'Bunny Succulent',
    o: 1,
    y: -28,
    t: -58,
    m: [0, 5],
    pal: ['#c9b6f2', '#a68fdc', '#ffc9dc'],
    alt: ['#a9e0b5', '#7cc48d', '#ffd9c2'],
    h: 'Around the full moon. The ears come up first.',
    d: 'Very long ears. Only listens to the bits it likes.',
    f: (a, b, c) =>
      `<g transform="rotate(-10 -14 -52)">${E(-14, -88, 13, 40, a) + E(-14, -86, 6, 29, c)}</g><g transform="rotate(14 14 -52)">${E(14, -84, 13, 38, b) + E(14, -82, 6, 27, c)}</g>` +
      P('M-42 8C-52 -40 -28 -62 0 -62C28 -62 52 -40 42 8z', a) +
      P('M12 -61C38 -54 50 -34 42 8H22C36 -18 30 -46 12 -61z', b),
  },
  {
    n: 'Rain-Cloud Grass',
    off: 22,
    y: -4,
    t: -34,
    m: [2, 4],
    pal: ['#dfe7f5', '#b4c2de', '#5fb4e0'],
    alt: ['#a9a3c9', '#8781ad', '#ffe066'],
    h: 'Heavy rain or thunder. Everyone else hides. It goes out.',
    d: 'Brings its own rain. Doesn’t need watering, but likes it.',
    f: (a, b, c) =>
      L('M-26 28l-4 12M-4 30l-4 14M20 28l-4 12M36 24l-3 8', c, 5.5) +
      P('M-36 22C-58 20 -58 -10 -36 -11C-34 -36 -4 -44 8 -28C26 -38 44 -24 40 -8C60 -6 58 22 38 22z', a) +
      P('M40 -8C60 -6 58 22 38 22H-36C-46 21 -51 15 -52 8C-20 16 30 16 40 -8z', b),
  },
  {
    n: 'Umbrella Mushroom',
    o: 1,
    y: -36,
    t: -122,
    m: [0, 1, 2],
    fk: 0.86,
    pal: ['#ff7f6b', '#dd5a48', '#fff0a8'],
    alt: ['#7f9cf0', '#5b78d0', '#fff3bd'],
    h: 'Rainy days, or just after the rain stops.',
    d: 'It’ll hold things up for you, even on an ordinary day.',
    f: (a, b, c) =>
      P('M-19 4Q-14 -40 -18 -72H18Q14 -40 21 4z', '#fff4e2') +
      P('M4 4Q10 -40 6 -72H18Q14 -40 21 4z', '#ecd8c0') +
      P('M-62 -66C-64 -140 64 -140 62 -66C40 -52 -40 -52 -62 -66z', a) +
      P('M20 -117C50 -108 63 -90 62 -66C50 -58 36 -57 22 -56C40 -76 38 -100 20 -117z', b) +
      [
        [-28, -88, 10],
        [6, -103, 7],
        [32, -80, 8],
        [-2, -74, 5],
      ]
        .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`)
        .join(''),
  },
  {
    n: 'Question-Mark Fern',
    o: 1,
    y: -94,
    t: -134,
    m: [6, 0],
    pal: ['#5dbb7d', '#3c9560', '#d5f5c8'],
    alt: ['#f2a65a', '#d9822b', '#fff0d0'],
    h: 'Nobody knows when it comes. Neither does it.',
    d: 'It doesn’t know what you’re talking about either. But it’s thinking.',
    f: (a, b, c) =>
      L('M0 6C-4 -26 40 -40 36 -94A36 38 0 0 0 -36 -96C-37 -76 -26 -66 -10 -66', b, 17) +
      L('M-2 4C-6 -28 37 -42 33 -94A34 36 0 0 0 -34 -97', a, 10) +
      [
        [14, -26, 30],
        [24, -44, 10],
        [2, -10, 55],
      ]
        .map(
          ([x, y, d]) =>
            `<path d="M0 0C10 -12 26 -12 34 -4C24 7 8 7 0 0z" fill="${a}" transform="translate(${x} ${y}) rotate(${d - 20})"/>`,
        )
        .join('') +
      `<circle cx="0" cy="-94" r="25" fill="${c}"/>`,
  },
  {
    n: 'Unbothered Stone',
    o: 1,
    y: -18,
    t: -46,
    m: [6],
    pal: ['#b9b2c4', '#968ea6', '#d8d3e0'],
    alt: ['#c9a58c', '#a98469', '#ead3c0'],
    h: 'You mostly meet it when you write nothing at all.',
    d: 'It isn’t dead. It just has no plans to try.',
    f: (a, b, c, x) =>
      P('M-48 8C-56 -32 -28 -48 0 -46C28 -50 56 -34 48 8z', a) +
      P('M16 -47C42 -44 55 -26 48 8H24C40 -14 36 -36 16 -47z', b) +
      E(-26, -32, 9, 5, c, 'transform="rotate(-24 -26 -32)"') +
      [
        [-34, -10],
        [-12, -38],
        [30, -32],
        [34, -6],
      ]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="${b}"/>`)
        .join('') +
      (x == 1
        ? ''
        : L('M-4 -46Q-4 -56 0 -60', G[1], 3.5) +
          P('M0 -59C-2 -68 -12 -70 -16 -67C-14 -59 -6 -56 0 -59zM0 -60C2 -70 12 -72 17 -68C14 -60 6 -57 0 -60z', G[0])),
  },
  {
    n: 'Snooze Glory',
    off: 30,
    y: 0,
    t: -36,
    m: [4, 2],
    tq: 4,
    pal: ['#6d92f2', '#4a6dd2', '#ffd04a'],
    alt: ['#f58ab4', '#d4588c', '#ffe9a8'],
    h: 'First thing in the morning. It gets there before you, then falls asleep again.',
    d: 'Rings on time every day, then switches itself off five times.',
    f: (a, b, c, x) =>
      '<g transform="scale(.92)">' +
      (x == 1
        ? ''
        : L('M0 -40V-50', '#8a5a3c', 5) +
          `<rect x="-8" y="-56" width="16" height="8" rx="4" fill="#8a5a3c"/>` +
          [-1, 1]
            .map(
              q =>
                `<g transform="translate(${q * 27} -38) rotate(${q * 36})"><path d="M-17 4A17 17 0 0 1 17 4z" fill="${c}"/><path d="M4 -12A17 17 0 0 1 17 4H7Q9 -4 4 -12z" fill="${I}" opacity=".12"/><circle cy="-15" r="3.500" fill="${c}"/></g>`,
            )
            .join('')) +
      [0, 72, 144, 216, 288]
        .map(d => `<circle cy="-24" r="24" fill="${d == 72 || d == 144 ? b : a}" transform="rotate(${d})"/>`)
        .join('') +
      `<circle r="36" fill="${a}"/>` +
      [0, 72, 144, 216, 288].map(d => L('M0 -30V-43', '#fff', 5, `opacity=".75" transform="rotate(${d})"`)).join('') +
      `<circle r="30" fill="#fff8ea"/>` +
      [0, 90, 180, 270].map(d => L('M0 -25V-22', b, 3.5, `transform="rotate(${d})"`)).join('') +
      '</g>',
  },
  {
    n: 'Low-Battery Grass',
    off: 42,
    y: -6,
    t: -42,
    m: [4, 6],
    tq: 4,
    pal: ['#54cdb6', '#33a893', '#fff'],
    alt: ['#ffb84d', '#e8942a', '#fff'],
    h: 'Weekday evenings, after work and before bed.',
    d: 'Always down to 3%. It’s been going like that for three years.',
    f: (a, b, c, x) =>
      L('M24 12C50 8 58 22 50 36', b, 5) +
      `<g transform="translate(49 40) rotate(12)"><path d="M-5 9V18M5 9V18" stroke="#8d8799" stroke-width="3.500" stroke-linecap="round"/><rect x="-10" y="-4" width="20" height="15" rx="5" fill="${b}"/></g>` +
      (x == 1 ? '' : `<rect x="-12" y="-52" width="24" height="16" rx="6" fill="${b}"/>`) +
      `<rect x="-32" y="-42" width="64" height="84" rx="17" fill="${a}"/>` +
      P('M12 -42H15Q32 -42 32 -25V25Q32 42 15 42H0Q22 4 12 -42z', b) +
      `<rect x="-22" y="17" width="44" height="14" rx="7" fill="#fff"/><rect x="-19" y="20" width="9" height="8" rx="4" fill="#ff5a4f"/>` +
      L('M-23 -24V-12', c, 5, 'opacity=".6"'),
  },
  {
    n: 'Jellyfish Grass',
    off: 34,
    y: -16,
    t: -48,
    m: [1, 4],
    tq: 8,
    pal: ['#8fdcf2', '#55b4da', '#e9fbff'],
    alt: ['#ffb9d6', '#ee86b3', '#fff0f7'],
    h: 'When the moon is exactly half. The sea is calmest then.',
    d: 'It has no destination, so it’s never been lost.',
    f: (a, b, c) =>
      L('M-37 6C-48 20 -30 30 -41 46S-36 58 -39 62', b, 7) +
      L('M37 6C48 20 30 28 41 42S36 54 39 58', b, 7) +
      L('M-20 8C-29 20 -13 30 -22 44', a, 8) +
      L('M20 8C29 20 13 30 22 42', a, 8) +
      L('M0 8C-6 18 6 24 0 34', a, 8) +
      P(
        'M-46 6C-54 -44 -28 -56 0 -56C28 -56 54 -44 46 6Q38 18 30 6Q23 18 15 6Q8 18 0 6Q-8 18 -15 6Q-23 18 -30 6Q-38 18 -46 6z',
        a,
      ) +
      P('M14 -55C40 -50 52 -36 46 6Q38 18 30 6Q27 11 23 12C34 -10 32 -38 14 -55z', b) +
      E(-20, -38, 10, 5.5, c, 'opacity=".85" transform="rotate(-28 -20 -38)"') +
      `<circle cx="-34" cy="-22" r="3.500" fill="${c}" opacity=".85"/>`,
  },
  {
    n: 'Side-Hustle Octopus',
    o: 1,
    y: -68,
    t: -106,
    m: [0, 2],
    fk: 1.15,
    tq: 0,
    pal: ['#8f6fe0', '#6c4cbf', '#ffd6ec'],
    alt: ['#ff9470', '#e2684a', '#ffe6d2'],
    h: 'Wednesdays. The busiest day of the week.',
    d: 'Eight arms, nine jobs, and it says things are quiet lately.',
    f: (a, b, c) =>
      `<g transform="translate(-60 -74) rotate(-18)"><rect x="-5" y="-30" width="10" height="36" fill="#ffd04a"/><path d="M-5 -30L0 -42L5 -30z" fill="#ffe9c9"/><path d="M-1.800 -37.500L0 -42L1.800 -37.500z" fill="${I}"/><rect x="-5" y="4" width="10" height="7" rx="2" fill="#ff7a68"/></g>` +
      `<g transform="translate(69 -82) rotate(8) scale(.8)"><path d="M-15 -14H15L12 8Q11 13 6 13H-6Q-11 13 -12 8z" fill="#fff"/><path d="M14 -9q12 0 10 9q-2 7 -12 6" fill="none" stroke="#fff" stroke-width="4"/><ellipse cy="-14" rx="15" ry="4" fill="#6b4334"/></g>` +
      L('M-32 -26C-56 -12 -76 -28 -66 -60', a, 14) +
      L('M32 -26C56 -12 78 -30 68 -62', b, 14) +
      L('M-24 -8C-44 4 -62 6 -72 -10', b, 13) +
      L('M24 -8C44 4 62 6 72 -10', b, 13) +
      P(
        'M-40 8C-36 -10 -38 -20 -44 -30C-52 -42 -54 -52 -54 -66C-54 -96 -30 -113 0 -113C30 -113 54 -96 54 -66C54 -52 52 -42 44 -30C38 -20 36 -10 40 8z',
        a,
      ) +
      P(
        'M16 -111C40 -105 54 -90 54 -66C54 -52 52 -42 44 -30C38 -20 36 -10 40 8H20C22 -10 26 -20 32 -32C46 -60 38 -94 16 -111z',
        b,
      ) +
      E(-27, -92, 10, 5.5, c, 'opacity=".7" transform="rotate(-34 -27 -92)"') +
      P('M-7 -38H7L4 -30L10 -8L0 2L-10 -8L-4 -30z', '#fff6dc') +
      P('M-7 -38H7L4 -30H-4z', '#ffc62e') +
      [
        [-59, -27],
        [-68, -42],
        [60, -28],
        [70, -44],
      ]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.200" fill="${c}"/>`)
        .join(''),
  },
  {
    n: 'Weepy Onion',
    o: 1,
    y: -36,
    t: -84,
    m: [1, 4],
    fk: 1.08,
    tq: 2,
    pal: ['#cf6cae', '#a8478a', '#f7d3ea'],
    alt: ['#f0c069', '#cf9438', '#fff3d6'],
    h: 'Thunder, or nights when the moon’s gone missing.',
    d: 'Go to it when you need a cry. Blame the onion.',
    f: (a, b, c, x) =>
      (x == 1
        ? ''
        : [-26, 22, -2]
            .map(
              (d, i) =>
                `<path d="M-6 -88C-10 -112 -4 -130 2 -142C8 -128 10 -110 6 -88z" fill="${G[i == 2 ? 0 : 1]}" transform="rotate(${d} 0 -90)"/>`,
            )
            .join('')) +
      P('M0 -104C-8 -82 -54 -74 -54 -32C-54 0 -30 8 0 8C30 8 54 0 54 -32C54 -74 8 -82 0 -104z', a) +
      P('M0 -104C8 -82 54 -74 54 -32C54 0 30 8 10 8C40 -6 40 -66 0 -104z', b) +
      L('M-10 -82C-38 -66 -42 -20 -26 2M-2 -84C-16 -74 -22 -66 -24 -58', c, 3, 'opacity=".7"') +
      [-21, 21]
        .map(
          (x, i) =>
            `<path transform="translate(${x} ${-19 + i * 5}) scale(${i ? 0.9 : 1.15})" d="M0 -9C5 -2 7 1 7 4A7 7 0 0 1 -7 4C-7 1 -5 -2 0 -9z" fill="#8fdcf7" stroke="#fff" stroke-width="1.500"/>`,
        )
        .join(''),
  },
];
const ALL = SP.length * 4; // 圖鑑總共幾格
const VN = ['Common', 'Odd-colour', 'Seasonal', 'Rare'],
  GOLD = ['#ffd23f', '#f0a30a', '#fffbe0'];
const now = () => Date.now() + (S.off || 0) * 864e5,
  today = () => Math.floor((now() - new Date(now()).getTimezoneOffset() * 6e4 - 144e5) / 864e5);
const season = () => [0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3, 0][new Date(now()).getMonth()];

function face(y, m, k = 1) {
  const arc = L('M-13 0q4 4 8 0M5 0q4 4 8 0', I, 2.6),
    dot = `<circle cx="-9" r="3.200" fill="${I}"/><circle cx="9" r="3.200" fill="${I}"/>`;
  const eye =
    m == 1 || m == 4
      ? arc
      : m == 3
        ? `<circle cx="-9" cy="-1" r="6.500" fill="#fff"/><circle cx="9" cy="-1" r="6.500" fill="#fff"/><circle cx="-7.500" cy="-4.500" r="2.800" fill="${I}"/><circle cx="10.500" cy="-4.500" r="2.800" fill="${I}"/>`
        : dot;
  const mouth =
    m == 2
      ? 'M-4 9q4 -4 8 0'
      : m == 3
        ? 'M-4 10h8'
        : m == 4
          ? 'M-2 8q2 3 4 0'
          : m == 5
            ? 'M-7 6q3.500 5 7 0q3.500 5 7 0'
            : m == 6
              ? 'M-4 8h8'
              : 'M-4 6q4 5 8 0';
  return `<g transform="translate(0 ${y}) scale(${k})"><g class="eye">${eye}</g>${m == 2 ? L('M-15 -8l9 3M15 -8l-9 3', I, 2.4) : ''}${m == 5 ? L('M-24 2l-12 -2M-24 7l-12 2M24 2l12 -2M24 7l12 2', I, 1.6, 'opacity=".6"') : ''}${E(-16, 6, 4, 2.6, '#ff6f61', 'opacity=".55"') + E(16, 6, 4, 2.6, '#ff6f61', 'opacity=".55"')}${L(mouth, I, 2.4)}${m == 7 ? E(-3, 12, 6, 3.4, '#6b4334') + E(7, 14, 3, 2, '#6b4334') + E(-12, 14, 2, 1.6, '#6b4334') : ''}</g>`;
}
function wear(s, t, y) {
  if (s == 0)
    return `<g transform="translate(0 ${t + 4})">${P('M-25 2C-25 -32 25 -32 25 2z', '#e8505b') + P('M10 -23C22 -18 25 -8 25 2H12Q18 -10 10 -23z', '#c23a48')}<rect x="-29" y="-3" width="58" height="12" rx="6" fill="#fff"/><circle cy="-27" r="8" fill="#fff"/></g>`;
  if (s == 1)
    return (
      petal5(-16, t + 4, 0.62, '#ffb3cf', '#ffe27a') +
      petal5(4, t - 3, 0.8, '#ff9cc0', '#ffe27a') +
      petal5(22, t + 6, 0.55, '#ffb3cf', '#ffe27a')
    );
  if (s == 2)
    return `<g transform="translate(0 ${y})">${L('M-22 -3H22', I, 3)}<rect x="-20" y="-8" width="17" height="13" rx="6" fill="${I}"/><rect x="3" y="-8" width="17" height="13" rx="6" fill="${I}"/>${L('M-15 -4l4 -2M8 -4l4 -2', '#fff', 2)}</g>`;
  return `<g transform="translate(2 ${t + 6}) rotate(-14)">${P('M0 4L-6 -8L-20 -8L-13 -18L-20 -30L-7 -27L0 -42L7 -27L20 -30L13 -18L20 -8L6 -8z', '#f0703a', 'stroke="#f0703a" stroke-width="4" stroke-linejoin="round"') + L('M0 6V-28M0 -14L-9 -20M0 -14L9 -20', '#c04a1c', 2.4)}</g>`;
}

/* 老朋友的小孩：一開始小小一株，交情滿了就跟大的一樣高 */
const body = (p, g) => {
  const s = plantArt(p, g);
  return p.kid && s ? `<g transform="scale(${(0.62 + 0.38 * Math.min(1, (p.fp || 0) / 58)).toFixed(2)})">${s}</g>` : s;
};
/* 老朋友的小愛心牌：掛在花盆左邊；住花園的改成插一支小木牌 */
const HTAG =
    `<circle r="13" fill="#fff8ea" stroke="${I}" stroke-opacity=".16" stroke-width="1.500"/>` +
    P('M0 8.500C-11 1 -9 -7.500 -4 -7.500Q0 -7.500 0 -3.500Q0 -7.500 4 -7.500C9 -7.500 11 1 0 8.500z', '#ff6f61'),
  POTTAG = `<g transform="translate(-25 37) scale(1.320)">${L('M0 -22V-12', '#fff8ea', 2.6)}${HTAG}</g>`,
  STAKE = `<g transform="translate(-44 -26) rotate(-7) scale(1.250)">${L('M0 12V28', '#8a5a3c', 3.6)}${HTAG}</g>`;
function plantArt(p, g) {
  if (g <= 0) return '';
  const s = SP[p.sp],
    r = rng(p.seed);
  r();
  const m0 = (r() * 3) | 0,
    lean = (r() - 0.5) * 34,
    h = (68 + r() * 42) * Math.min(1, 0.12 + g * 1.1),
    z = sm((g - 0.45) / 0.55),
    n = 6 + ((r() * 4) | 0),
    q = sm(g);
  const [a, b, c] = p.c || (p.v == 3 ? GOLD : p.v == 1 ? s.alt : s.pal),
    m = p.face ?? (p.old ? m0 : s.m[m0 % s.m.length]), // 聊天的時候會換表情，不存檔
    x = p.old ? 'old' : p.v == 2 && p.se != 2 ? 1 : 0,
    w = p.v == 2 ? wear(p.se || 0, s.t, s.y) : '';
  let o = '';
  if (s.o)
    o = `<g transform="scale(${q})">${s.f(a, b, c, x, n)}<g opacity="${z}">${face(s.y, m, s.fk || 1)}</g>${w}</g>`;
  else {
    o =
      (s.back ? `<g transform="scale(${sm(g * 1.3)})">${s.back(a, b)}</g>` : '') +
      L(`M0 4Q0 ${-h * 0.6} ${lean} ${-h}`, '#3b9470', 7);
    for (let i = 0; i < 4; i++) {
      const t = 0.2 + i * 0.17,
        e = sm((g - 0.12 - i * 0.1) / 0.22) * (1 - i * 0.12),
        d = i % 2 ? 1 : -1;
      o += `<g transform="translate(${lean * t * t} ${-h * t}) scale(${d * e} ${e}) rotate(-14)">${P('M0 0C12 -17 36 -18 48 -4C34 9 12 9 0 0z', G[0]) + P('M0 0C14 -3 32 -5 48 -4C34 9 12 9 0 0z', G[1])}</g>`;
    }
    o += `<g transform="translate(${lean} ${-h - s.off * z}) scale(${z})">${s.f(a, b, c, x, n)}${face(s.y, m)}${w}</g>`;
  }
  if (p.v == 3 && g > 0.9)
    o += [
      [-62, -150],
      [58, -168],
      [70, -96],
      [-72, -88],
    ]
      .map(
        ([x, y], i) =>
          `<path transform="translate(${x} ${y}) scale(${i % 2 ? 0.8 : 1.1})" d="M0 -10Q1 -1 10 0Q1 1 0 10Q-1 1 -10 0Q-1 -1 0 -10z" fill="#fff"/>`,
      )
      .join('');
  return o;
}
const POT = ['#ff7a5c', '#f4f0ff', '#ffcc4d', '#5f79c9', '#ef8fb4'];
function pot(p, bump) {
  if (p.pot && POTS[p.pot]) return [E(0, -1, 46, bump ? 10 : 7, '#6b4334'), POTS[p.pot][1]];
  const c = POT[(p.seed >>> 4) % 5],
    w = c == '#f4f0ff' ? '#b9a8e6' : '#fff',
    k = p.old ? 0 : (p.seed >>> 7) % 5;
  const deco = [
    ``,
    [-26, -8, 10, 28].map((x, i) => `<circle cx="${x}" cy="${i % 2 ? 56 : 38}" r="4.500" fill="${w}"/>`).join(''),
    L('M-39 34Q0 40 39 34M-37 48Q0 54 37 48', w, 4),
    L('M-38 48l10 -12l10 12l10 -12l10 12l10 -12l10 12l10 -12l6 8', w, 4),
    P('M0 60c-20 -12 -16 -24 -7 -24q7 0 7 7q0 -7 7 -7c9 0 13 12 -7 24z', w),
  ][k];
  return [
    E(0, -1, 46, bump ? 10 : 7, '#6b4334'),
    `<path d="M-45 4H45L36 68Q35 76 26 76H-26Q-35 76 -36 68z" fill="${c}"/><g opacity=".85">${deco}</g><path d="M20 4H45L36 68Q35 76 26 76H12Q22 40 20 4z" fill="${I}" opacity=".13"/><rect x="-52" y="-3" width="104" height="19" rx="7" fill="${c}"/><rect x="-46" y="1" width="60" height="4" rx="2" fill="#fff" opacity=".5"/><rect x="-50" y="16" width="100" height="5" fill="${I}" opacity=".12"/>`,
  ];
}
const full = (p, g, bump) => {
  const [x, y] = pot(p, bump);
  return `${x}<g class="sway">${body(p, g)}</g>${y}${p.of ? POTTAG : ''}${p.toy != null && ITEM[p.toy] ? `<g transform="translate(22 24) scale(1.350)">${ITEM[p.toy][5]}</g>` : ''}`;
};
const mini = (p, cls = '') =>
  `<svg viewBox="-86 -186 172 264" class="${cls}" aria-hidden="true">${full(p, 1)}${p.wd && p.wd === today() ? DEW : ''}</svg>`;

// 聲音：樂器、背景音樂、合奏、戶外環境音
/* ---------- 聲音：全部即時合成，沒有音檔 ---------- */
const SCALE = [261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3, 784, 880],
  mtof = m => 440 * 2 ** ((m - 69) / 12);
/* 每個品種一種樂器。o 八度、r 角色（b 低音、p 節奏、s 長音，其餘撥奏）、g 音與音的間隔 */
const INST = [
  { n: 'wood block', o: 0, r: 'p', g: 0.16 },
  { n: 'vibraphone', o: 0, g: 0.24 },
  { n: 'toy piano', o: 12, g: 0.13 },
  { n: 'clarinet', o: 0, r: 's', g: 0.26 },
  { n: 'harp', o: 0, g: 0.11 },
  { n: 'cello', o: -12, r: 'b', g: 0.5 },
  { n: 'double bass', o: -24, r: 'b', g: 0.28 },
  { n: 'glockenspiel', o: 12, g: 0.15 },
  { n: 'ukulele', o: 0, g: 0.13 },
  { n: 'music box', o: 12, g: 0.22 },
  { n: 'xylophone', o: 0, g: 0.14 },
  { n: 'kalimba', o: 0, g: 0.17 },
  { n: 'whistle', o: 12, r: 's', g: 0.2 },
  { n: 'steel drum', o: 12, g: 0.18 },
  { n: 'plucked violin', o: 0, g: 0.15 },
  { n: 'flute', o: 12, r: 's', g: 0.28 },
  { n: 'rainstick', o: 12, r: 'p', g: 0.4 },
  { n: 'ocarina', o: 0, r: 's', g: 0.24 },
  { n: 'theremin', o: 0, r: 's', g: 0.3 },
  { n: 'singing bowl', o: -12, r: 'b', g: 1.4 },
  { n: 'alarm bell', o: 12, g: 0.2 },
  { n: '8-bit beeper', o: 0, g: 0.12 },
  { n: 'glass harmonica', o: 12, r: 's', g: 0.34 },
  { n: 'accordion', o: 0, r: 's', g: 0.22 },
  { n: 'erhu', o: 0, r: 's', g: 0.3 },
];
let ac,
  mst,
  out,
  bus,
  duck,
  bgm,
  amb,
  ambF,
  noise,
  mute = false,
  playing = false,
  nextT = 0,
  stp = 0;
const strings = {};
const gain = (v, to) => {
  const g = ac.createGain();
  g.gain.value = v;
  if (to) g.connect(to);
  return g;
};
function audio() {
  if (ac) {
    if (ac.state == 'suspended' && !document.hidden) ac.resume();
    return;
  }
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const sr = ac.sampleRate,
      cmp = ac.createDynamicsCompressor();
    cmp.threshold.value = -14;
    cmp.ratio.value = 5;
    cmp.connect(ac.destination);
    mst = gain(mute ? 0 : 1, cmp);
    noise = ac.createBuffer(1, sr * 4, sr);
    {
      const x = noise.getChannelData(0);
      for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
    }
    const ir = ac.createBuffer(2, (sr * 2.4) | 0, sr);
    for (let c = 0; c < 2; c++) {
      const x = ir.getChannelData(c);
      let q = 0;
      for (let i = 0; i < x.length; i++) {
        q += 0.35 * (Math.random() * 2 - 1 - q);
        x[i] = q * (1 - i / x.length) ** 3.2;
      }
    }
    const room = (from, wet, to) => {
      const c = ac.createConvolver();
      c.buffer = ir;
      from.connect(c);
      c.connect(gain(wet, to));
    };
    out = gain(0.5, mst);
    room(out, 0.5, mst);
    bus = gain(0.62, mst);
    room(bus, 0.55, mst);
    outdoors();
    duck = gain(0, bgf);
    bgm = gain(1, duck);
    room(bgm, 0.9, duck);
    room(wk, 0.5, mst);
    const n = ac.createBufferSource(),
      lf = ac.createOscillator();
    n.buffer = noise;
    n.loop = true;
    ambF = ac.createBiquadFilter();
    ambF.type = 'lowpass';
    ambF.frequency.value = 420;
    amb = gain(0.02, duck);
    const wv = gain(0.7, amb),
      ld = gain(0.3, wv.gain);
    lf.frequency.value = 0.11;
    lf.connect(ld);
    lf.start();
    n.connect(ambF);
    ambF.connect(wv);
    n.start();
    nextT = ac.currentTime + 0.15;
    setInterval(sched, 60);
    mood();
  } catch (e) {
    ac = null;
  }
}
const volume = () => {
  if (ac) {
    mst.gain.setTargetAtTime(mute ? 0 : 1, ac.currentTime, 0.08);
    duck.gain.setTargetAtTime(
      zone == 'walk' ? 0 : zone == 'gate' ? 0.55 : playing ? 0.2 : 0.62,
      ac.currentTime,
      playing || zone != 'home' ? 0.35 : 1.2,
    );
  }
};
/* 音色零件 */
const env = (t, v, a, d, to) => {
  const g = gain(0, to);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  return g;
};
const osc = (ty, hz, t, d, to) => {
  const o = ac.createOscillator();
  o.type = ty;
  o.frequency.setValueAtTime(hz, t);
  o.connect(to);
  o.start(t);
  o.stop(t + d);
  return o;
};
const bell = (H, hz, t, v, to = bus, a = 0.004, ty = 'sine') => {
  for (const [k, g, d] of H) if (hz * k < 11000) osc(ty, hz * k, t, a + d + 0.05, env(t, v * g, a, d, to));
};
const hiss = (t, d, v, type, f, to = bus, a = 0.002) => {
  const n = ac.createBufferSource(),
    q = ac.createBiquadFilter();
  n.buffer = noise;
  q.type = type;
  q.frequency.value = f;
  n.connect(q);
  q.connect(env(t, v, a, d, to));
  n.start(t, Math.random() * 3, a + d + 0.05);
};
function blow(ty, hz, t, v, d, c = {}) {
  const { cut = 4000, a = 0.08, vib = 5, dep = 0.006, slide = 0, end = 0, to = bus } = c,
    g = gain(0, to),
    q = ac.createBiquadFilter(),
    o = ac.createOscillator(),
    l = ac.createOscillator(),
    ld = gain(0);
  q.type = 'lowpass';
  q.frequency.value = cut;
  o.type = ty;
  o.frequency.setValueAtTime(hz * (1 + slide), t);
  o.frequency.exponentialRampToValueAtTime(hz, t + a + 0.03);
  if (end) {
    o.frequency.setValueAtTime(hz, t + d * 0.55);
    o.frequency.exponentialRampToValueAtTime(hz * (1 + end), t + d + 0.12);
  }
  l.frequency.value = vib;
  ld.gain.setValueAtTime(0, t);
  ld.gain.linearRampToValueAtTime(hz * dep, t + a + 0.25);
  l.connect(ld);
  ld.connect(o.frequency);
  o.connect(q);
  q.connect(g);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(v, t + a);
  g.gain.setTargetAtTime(v * 0.8, t + a, 0.2);
  g.gain.setTargetAtTime(0, t + Math.max(d, a), 0.09);
  for (const x of [o, l]) {
    x.start(t);
    x.stop(t + d + 0.7);
  }
}
function pluck(hz, t, v, soft, len, to = bus) {
  const sr = ac.sampleRate,
    N = Math.max(2, Math.round(sr / hz)),
    k = N + '|' + soft;
  if (!strings[k]) {
    const b = ac.createBuffer(1, (sr * len) | 0, sr),
      x = b.getChannelData(0),
      R = [];
    for (let i = 0; i < N; i++) R[i] = Math.random() * 2 - 1;
    for (let s = 0; s < soft; s++) for (let i = 0; i < N; i++) R[i] = (R[i] + R[(i + 1) % N]) / 2;
    let m = 0;
    for (const r of R) m = Math.max(m, Math.abs(r));
    for (let i = 0; i < x.length; i++) x[i] = i < N ? R[i] / m : (0.997 * (x[i - N] + (x[i - N - 1] || 0))) / 2;
    strings[k] = b;
  }
  const n = ac.createBufferSource();
  n.buffer = strings[k];
  n.playbackRate.value = (hz * (N + 0.5)) / sr;
  n.connect(env(t, v, 0.002, len * 0.95, to));
  n.start(t);
}
function voice(sp, m, t, v, d = 0.3) {
  const hz = mtof(m + INST[sp].o);
  [
    () => {
      bell(
        [
          [1, 1, 0.09],
          [2.42, 0.5, 0.05],
        ],
        hz * 1.5,
        t,
        v * 1.1,
      );
      hiss(t, 0.02, v * 0.25, 'bandpass', 2400);
    },
    () =>
      bell(
        [
          [1, 0.8, 1.9],
          [4, 0.16, 0.6],
          [1.003, 0.35, 1.7],
        ],
        hz,
        t,
        v * 0.8,
      ),
    () =>
      bell(
        [
          [1, 0.7, 0.55],
          [2.93, 0.28, 0.3],
          [5.2, 0.12, 0.12],
        ],
        hz,
        t,
        v * 0.75,
        bus,
        0.002,
        'triangle',
      ),
    () => blow('square', hz, t, v * 0.3, d, { cut: 1250, a: 0.05, dep: 0.004 }),
    () => pluck(hz, t, v * 0.85, 4, 2.4),
    () => blow('sawtooth', hz, t, v * 0.42, Math.max(d, 0.45), { cut: 820, a: 0.14, vib: 5.4, dep: 0.007 }),
    () => {
      pluck(hz, t, v * 1.1, 7, 1.3);
      bell([[1, 0.7, 0.5]], hz, t, v);
    },
    () =>
      bell(
        [
          [1, 0.6, 1.5],
          [2.76, 0.24, 0.5],
          [5.4, 0.1, 0.25],
        ],
        hz,
        t,
        v * 0.6,
      ),
    () => pluck(hz, t, v * 0.8, 2, 1),
    () =>
      bell(
        [
          [1, 0.7, 1.2],
          [3, 0.16, 0.5],
          [6.2, 0.07, 0.16],
        ],
        hz,
        t,
        v * 0.62,
      ),
    () =>
      bell(
        [
          [1, 1, 0.5],
          [3.93, 0.24, 0.14],
          [9.2, 0.06, 0.05],
        ],
        hz,
        t,
        v,
      ),
    () => {
      bell(
        [
          [1, 1, 0.95],
          [2, 0.14, 0.5],
          [5.43, 0.1, 0.12],
        ],
        hz,
        t,
        v * 0.85,
      );
      hiss(t, 0.014, v * 0.12, 'highpass', 3000);
    },
    () => blow('sine', hz, t, v * 0.34, d, { a: 0.06, vib: 6, dep: 0.009, slide: -0.06 }),
    () =>
      bell(
        [
          [1, 0.7, 1.1],
          [2, 0.26, 0.8],
          [4, 0.12, 0.35],
        ],
        hz,
        t,
        v * 0.62,
      ),
    () => pluck(hz, t, v * 0.95, 3, 0.34),
    () => {
      blow('triangle', hz, t, v * 0.36, d, { cut: 2400, a: 0.09, dep: 0.005 });
      hiss(t, d, v * 0.03, 'bandpass', hz * 2, bus, 0.06);
    },
    () => {
      for (let i = 0; i < 16; i++)
        hiss(t + Math.random() * 0.75, 0.035, v * 0.16 * (1 - i / 22), 'bandpass', 2600 + Math.random() * 3600);
      bell([[1, 0.3, 1.2]], hz, t + 0.08, v * 0.5);
    },
    () => {
      blow('sine', hz, t, v * 0.55, d, { a: 0.045, vib: 4.6, dep: 0.005 });
      blow('triangle', hz * 2, t, v * 0.05, d, { a: 0.045 });
    },
    () => blow('sine', hz, t, v * 0.5, d, { a: 0.1, vib: 6, dep: 0.012, slide: -0.1, end: 0.12 }),
    () =>
      bell(
        [
          [1, 0.7, 4.6],
          [1.006, 0.5, 4.4],
          [2.71, 0.24, 2.6],
          [5.1, 0.07, 1.3],
        ],
        hz,
        t,
        v,
        bus,
        0.03,
      ),
    () => {
      for (let i = 0; i < 4; i++)
        bell(
          [
            [1, 0.6, i > 2 ? 0.7 : 0.12],
            [2.76, 0.26, 0.1],
            [5.4, 0.08, 0.06],
          ],
          hz,
          t + i * 0.042,
          v * (0.5 + i * 0.07),
        );
    },
    () => {
      blow('square', hz, t, v * 0.27, Math.min(d, 0.1), { cut: 3600, a: 0.006, dep: 0 });
      blow('square', hz * 2, t + 0.055, v * 0.12, 0.05, { cut: 4200, a: 0.006, dep: 0 });
    },
    () => {
      blow('sine', hz, t, v * 0.42, Math.max(d, 0.5), { a: 0.17, vib: 3.2, dep: 0.003 });
      blow('sine', hz * 2.005, t + 0.03, v * 0.1, Math.max(d, 0.5), { a: 0.22, vib: 4, dep: 0.004 });
    },
    () => {
      blow('sawtooth', hz * 0.997, t, v * 0.25, d, { cut: 1900, a: 0.05, dep: 0.001 });
      blow('sawtooth', hz * 1.005, t, v * 0.21, d, { cut: 1900, a: 0.05, dep: 0.001 });
      blow('square', hz / 2, t, v * 0.08, d, { cut: 700, a: 0.06, dep: 0 });
    },
    () =>
      blow('sawtooth', hz, t, v * 0.42, Math.max(d, 0.3), {
        cut: 1700,
        a: 0.08,
        vib: 6.2,
        dep: 0.015,
        slide: -0.09,
        end: -0.05,
      }),
  ][sp]();
}
function ping(hz, v = 0.3, len = 1.1, type = 'sine') {
  audio();
  if (!ac || mute) return;
  const t = ac.currentTime + 0.005;
  osc(type, hz, t, len + 0.05, env(t, v, 0.012, len, out));
}
/* 點一下植物：每一株有自己的一小段旋律 */
const PEN = [60, 62, 64, 67, 69, 72, 74, 76];
function sing(p, v = 0.3) {
  audio();
  if (!ac || mute) return;
  const r = rng(p.seed + 9),
    q = INST[p.sp],
    up = q.r == 'b' || q.o > 0 ? 0 : r() < 0.35 ? 12 : 0,
    n = q.g > 1 ? 1 : (v < 0.25 ? 2 : 3) + (r() < 0.5 ? 1 : 0);
  let k = (r() * 6) | 0,
    t = ac.currentTime + 0.02;
  for (let i = 0; i < n; i++) {
    voice(p.sp, PEN[k] + up, t, v * 1.25, q.g * (i == n - 1 ? 2.2 : 0.9));
    t += q.g * (r() < 0.3 ? 1.5 : 1);
    k = Math.max(0, Math.min(7, k + [-2, -1, 1, 1, 2, 3][(r() * 6) | 0]));
  }
}

/* 背景音樂：八小節一輪，和弦、主旋律、白天鳥叫、晚上蟲鳴 */
const SONG = [
  {
    n: 'Window Afternoon',
    c: '#ffd460',
    b: 0.375,
    k: 8,
    ch: [
      [60, 64, 67, 71],
      [57, 60, 64, 67],
      [53, 57, 60, 64],
      [55, 59, 62, 64],
      [52, 55, 59, 62],
      [57, 60, 64, 67],
      [50, 53, 57, 60],
      [55, 60, 62, 67],
    ],
    m: [
      [76, 0, 0, 79, 0, 0, 74, 0],
      [72, 0, 0, 0, 76, 0, 72, 0],
      [69, 0, 0, 72, 0, 0, 76, 0],
      [74, 0, 0, 0, 0, 0, 0, 0],
      [71, 0, 0, 74, 0, 0, 79, 0],
      [76, 0, 0, 0, 72, 0, 69, 0],
      [72, 0, 74, 0, 77, 0, 76, 0],
      [74, 0, 0, 0, 0, 0, 67, 0],
    ],
    m2: [
      [67, 0, 72, 0, 76, 0, 79, 0],
      [81, 0, 0, 79, 0, 76, 0, 0],
      [77, 0, 0, 76, 0, 72, 0, 0],
      [74, 0, 76, 0, 74, 0, 71, 0],
      [79, 0, 0, 76, 0, 0, 71, 0],
      [72, 0, 76, 0, 81, 0, 0, 0],
      [81, 0, 77, 0, 74, 0, 77, 0],
      [79, 0, 0, 0, 74, 0, 0, 0],
    ],
  },
  {
    n: 'Rainy-Day Café',
    c: '#6cc0e8',
    b: 0.4,
    k: 8,
    sw: 0.09,
    ch: [
      [50, 53, 57, 60],
      [55, 59, 62, 65],
      [52, 55, 59, 62],
      [57, 61, 64, 67],
      [53, 57, 60, 64],
      [53, 56, 60, 62],
      [48, 55, 59, 64],
      [57, 61, 64, 67],
    ],
    m: [
      [0, 0, 77, 76, 0, 74, 0, 72],
      [71, 0, 0, 74, 0, 0, 0, 0],
      [0, 0, 79, 76, 0, 74, 0, 71],
      [73, 0, 0, 76, 0, 0, 0, 0],
      [72, 0, 76, 0, 81, 0, 79, 76],
      [77, 0, 0, 74, 0, 0, 72, 0],
      [76, 0, 0, 0, 79, 0, 76, 0],
      [73, 0, 0, 0, 0, 0, 69, 0],
    ],
    m2: [
      [81, 0, 0, 77, 0, 76, 74, 0],
      [71, 0, 74, 77, 0, 0, 0, 0],
      [79, 0, 0, 76, 0, 74, 71, 0],
      [73, 0, 76, 79, 0, 0, 0, 0],
      [81, 0, 79, 0, 76, 0, 72, 0],
      [80, 0, 0, 77, 0, 0, 72, 0],
      [79, 0, 76, 0, 71, 0, 74, 0],
      [76, 0, 0, 73, 0, 0, 0, 0],
    ],
  },
  {
    n: 'Moonlight Lullaby',
    c: '#b9a8f0',
    b: 0.36,
    k: 6,
    ch: [
      [60, 64, 67, 72],
      [59, 62, 67, 71],
      [57, 60, 64, 69],
      [52, 59, 64, 67],
      [53, 57, 60, 65],
      [48, 55, 60, 64],
      [50, 57, 62, 65],
      [55, 59, 62, 67],
    ],
    m: [
      [79, 0, 0, 0, 76, 0],
      [74, 0, 0, 0, 0, 0],
      [72, 0, 0, 0, 76, 0],
      [71, 0, 0, 0, 0, 0],
      [69, 0, 72, 0, 77, 0],
      [76, 0, 0, 0, 72, 0],
      [69, 0, 0, 0, 74, 0],
      [71, 0, 0, 0, 0, 0],
    ],
    m2: [
      [72, 0, 76, 0, 79, 0],
      [79, 0, 0, 74, 0, 0],
      [76, 0, 72, 0, 76, 0],
      [79, 0, 0, 76, 0, 0],
      [77, 0, 81, 0, 77, 0],
      [79, 0, 0, 76, 0, 0],
      [74, 0, 77, 0, 81, 0],
      [79, 0, 0, 0, 0, 0],
    ],
  },
  {
    n: 'Sunday Morning',
    c: '#7ed07a',
    b: 0.262,
    k: 8,
    ch: [
      [60, 64, 67, 72],
      [53, 60, 65, 69],
      [60, 64, 67, 72],
      [55, 62, 67, 71],
      [57, 60, 64, 69],
      [53, 60, 65, 69],
      [55, 59, 62, 67],
      [60, 64, 67, 72],
    ],
    m: [
      [72, 0, 76, 79, 0, 76, 72, 0],
      [77, 0, 0, 81, 0, 77, 0, 0],
      [79, 0, 76, 72, 0, 76, 0, 0],
      [74, 0, 0, 0, 71, 0, 67, 0],
      [72, 0, 0, 76, 0, 0, 81, 0],
      [81, 0, 79, 0, 77, 0, 72, 0],
      [74, 0, 76, 0, 77, 0, 74, 0],
      [72, 0, 0, 0, 0, 0, 67, 0],
    ],
    m2: [
      [76, 0, 0, 79, 0, 84, 0, 79],
      [81, 0, 0, 77, 0, 0, 72, 0],
      [76, 0, 79, 0, 84, 0, 79, 0],
      [83, 0, 0, 79, 0, 74, 0, 0],
      [84, 0, 81, 0, 76, 0, 81, 0],
      [81, 0, 77, 0, 72, 0, 77, 0],
      [79, 0, 0, 74, 0, 79, 0, 83],
      [84, 0, 0, 0, 79, 0, 0, 0],
    ],
  },
];
let songNo = 0;
const setSong = i => {
  if (i == songNo) return;
  songNo = i;
  stp = 0;
  if (ac) nextT = Math.max(nextT, ac.currentTime + 0.35);
};
const ARP = [0, 1, 2, 3, 2, 1, 2, 1];
function sched() {
  if (!ac || ac.state != 'running') return;
  if (nextT < ac.currentTime - 0.2) nextT = ac.currentTime + 0.06;
  while (nextT < ac.currentTime + 0.32) {
    if (zone == 'walk') {
      wander(wst++, nextT);
      nextT += 0.46;
      continue;
    }
    const g = SONG[songNo];
    beat(stp, nextT + (g.sw && stp % 2 ? g.sw : 0));
    stp++;
    nextT += g.b;
  }
}
function beat(s, t) {
  const G = SONG[songNo],
    N = G.k,
    B = (s / N) | 0,
    bar = B % 8,
    i = s % N,
    ch = G.ch[bar],
    pass = (B >> 3) % 4,
    dur = N * G.b,
    now = $('scene').dataset.t,
    night = now == 'night',
    m = (pass == 1 ? G.m2 : G.m)[bar][i];
  if (!i) {
    for (const [j, n] of ch.entries())
      for (const w of [-3, 3]) {
        const f = ac.createBiquadFilter(),
          g = gain(0, f);
        f.type = 'lowpass';
        f.frequency.value = night ? 800 : 1500;
        f.connect(bgm);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.021, t + 1.1);
        g.gain.setTargetAtTime(0, t + dur * 0.92, 0.5);
        const o = osc('triangle', mtof(n), t, dur + 2.4, g);
        o.detune.value = w + j;
      }
    bell(
      [
        [1, 0.3, 2.4],
        [2, 0.06, 1],
      ],
      mtof(ch[0] - 12),
      t,
      0.36,
      bgm,
      0.03,
    );
  }
  if (songNo == 1) {
    if (i % 4 == 2) hiss(t, 0.09, 0.03, 'highpass', 5200, bgm);
    if (i == 4) bell([[1, 0.3, 1.4]], mtof(ch[2] - 12), t, 0.3, bgm, 0.02);
    if (Math.random() < 0.5) hiss(t + Math.random() * 0.3, 0.03, 0.018, 'bandpass', 3200 + Math.random() * 2500, bgm);
  }
  if (songNo == 3 && i % 4 == 2) for (const [j, n] of ch.entries()) pluck(mtof(n), t + j * 0.012, 0.05, 3, 0.7, bgm);
  if (!playing) {
    if (m && pass != 2 && !(night && Math.random() < 0.35)) {
      if (pass == 3 || night || songNo == 2)
        bell(
          [
            [1, 0.7, 1.5],
            [3, 0.13, 0.5],
            [6.2, 0.04, 0.15],
          ],
          mtof(m + (night ? 0 : 12)),
          t,
          0.17,
          bgm,
        );
      else
        bell(
          [
            [1, 0.8, 1.9],
            [2, 0.3, 1.1],
            [3, 0.12, 0.6],
            [4, 0.05, 0.4],
          ],
          mtof(m),
          t,
          0.27,
          bgm,
          0.008,
        );
    }
    if ((pass == 1 || pass == 2) && !night)
      bell(
        [
          [1, 0.7, 1],
          [2, 0.12, 0.4],
        ],
        mtof(ch[ARP[i]] + (pass == 2 ? 12 : 0)),
        t + Math.random() * 0.012,
        0.1,
        bgm,
        0.006,
      );
  } else band(G, B, t, ch, bar, i);
  if (now == 'day' && i == 2 && Math.random() < 0.2) {
    const f = 2300 + Math.random() * 900;
    for (let k = 0; k < 2 + Math.random() * 3; k++)
      blow('sine', f * (1 + k * 0.05), t + k * 0.13, 0.02, 0.05, { a: 0.02, vib: 18, dep: 0.02, slide: 0.12, to: bgm });
  }
  if (night && i % 4 == 1 && Math.random() < 0.4)
    for (let k = 0; k < 5; k++) osc('sine', 4150, t + k * 0.055, 0.05, env(t + k * 0.055, 0.006, 0.008, 0.03, bgm));
  if (now == 'dusk' && i == 5 && Math.random() < 0.25)
    bell(
      [
        [1, 0.5, 2.6],
        [2.76, 0.16, 1.2],
      ],
      mtof(pick([84, 88, 91, 93])),
      t,
      0.05,
      bgm,
    );
}
/* 合奏：櫥窗裡的植物輪流當主唱 */
const WAVE = [
    [0, 1, 2, 3, 4, 3, 2, 1],
    [4, 3, 2, 1, 2, 3, 4, 5],
    [0, 2, 1, 3, 2, 4, 3, 5],
    [2, 3, 4, 2, 3, 4, 5, 4],
    [5, 4, 3, 4, 2, 3, 1, 2],
  ],
  BEATS = [
    [1, 0, 1, 1, 0, 1, 1, 0],
    [1, 1, 0, 1, 1, 0, 1, 0],
    [1, 0, 0, 1, 1, 0, 0, 1],
    [0, 1, 1, 0, 1, 1, 0, 1],
  ];
/* 編曲：主唱唱 A 段和 B 段，第二聲部配和聲，第三聲部在主唱換氣時接話，其餘的跑分解和弦 */
function band(G, B, t, ch, bar, i) {
  const W = win().filter(Boolean);
  if (!W.length) return;
  const N = G.k,
    md = N / 2,
    part = (B >> 3) % 4,
    line = part % 2 ? G.m2 : G.m,
    m = line[bar][i],
    v = 0.86 / Math.sqrt(W.length);
  const L = W.filter(p => !/[bp]/.test(INST[p.sp].r || '')),
    n = L.length,
    o = (B >> 2) % Math.max(1, n),
    a = L[o],
    h = n > 1 && (part || n > 3) ? L[(o + 1) % n] : null,
    k3 = n > 2 ? L[(o + 2) % n] : null;
  const lad = [...ch, ...ch.map(x => x + 12), ...ch.map(x => x + 24)],
    near = x => {
      let q = 0;
      for (const y of lad) if (y <= x - 3) q = Math.max(q, y);
      return q;
    },
    hold = (q, b) => {
      let e = 1;
      while (b + e < N && !q[b + e]) e++;
      return Math.min(e, 5) * G.b * 0.92;
    };
  let last = 0;
  for (let b = i; b >= 0; b--)
    if (line[bar][b]) {
      last = b;
      break;
    }
  const gap = !m && i - last > 1;
  W.forEach((p, x) => {
    const q = INST[p.sp],
      up = q.o > 0 ? 0 : 12;
    let y = 0,
      d = 0.32,
      k = v;
    if (q.r == 'b') {
      y =
        !i && (p.sp != 19 || bar % 2 == 0)
          ? ch[0]
          : i == md && p.sp == 6
            ? ch[2]
            : i == N - 1 && p.sp == 6 && bar % 2
              ? ch[1]
              : p.sp == 5 && i == md
                ? ch[1]
                : 0;
      d = p.sp == 5 ? md * G.b * 0.95 : 0.3;
      k = v * 1.1;
    } else if (p.sp == 0) {
      y = (N == 6 ? i % 2 == 0 : [1, 0, 0, 1, 0, 0, 1, 0][i]) ? (i ? 67 : 72) : 0;
      k = v * 0.6;
    } else if (p.sp == 16) {
      y = i == md && bar % 2 ? ch[2] : 0;
      k = v * 0.75;
    } else if (p === a) {
      y = m;
      k = v * 1.75;
      if (m) d = hold(line[bar], i);
    } else if (p === h) {
      y = m ? near(m) : 0;
      k = v * 0.95;
      if (m) d = hold(line[bar], i);
    } else if (p === k3) {
      if (gap || (!m && part == 2)) {
        y = lad[4 + WAVE[(p.seed + bar) % 5][i]] + (up ? 0 : 0);
        k = v * 0.95;
      } else if (!i && part == 3) y = ch[2] + 12;
    } else if (q.r == 's') {
      y = i == 0 && (x + bar) % 2 == 0 ? ch[((x + bar) % 3) + 1] + 12 : 0;
      d = md * G.b * 1.6;
      k = v * 0.55;
    } else if (BEATS[(p.seed + (B >> 2)) % 4][i] && (x + B) % 5 != 4) {
      y = lad[(x % 2 ? 4 : 0) + WAVE[(p.seed >>> 3) % 5][i]];
      k = v * 0.62;
    }
    if (y) {
      voice(p.sp, y, t + Math.random() * 0.008, k, d);
      setTimeout(
        () => {
          if (playing) {
            hop(cell(p));
            if (p === a || p === h) floatNote(p);
          }
        },
        Math.max(0, (t - ac.currentTime) * 1000),
      );
    }
  });
}
function floatNote(p) {
  const c = cell(p);
  if (calm || !c || document.querySelectorAll('.tune').length > 7) return;
  const b = c.getBoundingClientRect(),
    e = document.createElement('div');
  e.className = 'tune';
  e.innerHTML = `<svg viewBox="0 0 22 26"><path d="M8 21V4L19 1V17" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M8 21V4L19 1V17" fill="none" stroke="${SP[p.sp].pal[1]}" stroke-width="2.600" stroke-linejoin="round"/><ellipse cx="5" cy="21" rx="4.500" ry="3.600" fill="${SP[p.sp].pal[1]}"/><ellipse cx="16" cy="17.500" rx="4.500" ry="3.600" fill="${SP[p.sp].pal[1]}"/></svg>`;
  const s = Math.random() * 40 - 20;
  e.style.left = b.left + b.width / 2 - 11 + s * 0.4 + 'px';
  e.style.top = b.top - 6 + 'px';
  document.body.append(e);
  e.animate(
    [
      { transform: 'none', opacity: 0 },
      { transform: `translate(${s * 0.3}px,-12px)`, opacity: 1, offset: 0.25 },
      { transform: `translate(${s}px,-46px) rotate(${s}deg)`, opacity: 0 },
    ],
    { duration: 1300, easing: 'ease-out' },
  ).finished.then(
    () => e.remove(),
    () => e.remove(),
  );
}
/* 戶外的聲音：風、葉子、水、海、雨各一層，再加上零星的鳥、蟲、蛙和雷 */
let air = null,
  bgf,
  wk,
  rnI,
  rnF,
  spotA = 0,
  gustN = 0,
  waveT = 0,
  wst = 0;
function outdoors() {
  bgf = ac.createBiquadFilter();
  bgf.type = 'lowpass';
  bgf.frequency.value = zone == 'gate' ? 420 : 16000;
  bgf.connect(mst);
  wk = gain(0, mst);
  rnF = ac.createBiquadFilter();
  rnF.type = 'lowpass';
  rnF.frequency.value = 700;
  rnF.connect(mst);
  rnI = gain(1, rnF);
  air = {};
  const src = [1, 0.83].map(r => {
      const n = ac.createBufferSource();
      n.buffer = noise;
      n.loop = true;
      n.playbackRate.value = r;
      n.start();
      return n;
    }),
    lay = (k, s, type, f, q, to) => {
      const b = ac.createBiquadFilter();
      b.type = type;
      b.frequency.value = f;
      b.Q.value = q;
      src[s].connect(b);
      air[k] = { g: gain(0, to), f: b.frequency, b: 0 };
      b.connect(air[k].g);
    };
  lay('wind', 0, 'bandpass', 360, 0.7, wk);
  lay('leaf', 1, 'highpass', 4200, 0.4, wk);
  lay('brook', 0, 'bandpass', 1350, 0.9, wk);
  lay('sea', 1, 'lowpass', 520, 0.3, wk);
  lay('rs', 0, 'highpass', 2700, 0.3, rnI);
  lay('rb', 1, 'bandpass', 780, 0.5, rnI);
  air.hum = { g: gain(0, wk), b: 0 };
  for (const [h, v] of [
    [100, 0.6],
    [200, 0.3],
    [301, 0.08],
  ]) {
    const o = ac.createOscillator();
    o.frequency.value = h;
    o.connect(gain(v, air.hum.g));
    o.start();
  }
  setInterval(nature, 700);
}
function mood() {
  if (!ac || !air) return;
  const t = ac.currentTime,
    w = wxc,
    o = zone != 'home',
    a = zone == 'walk' ? Math.max(0, spotA) : 0,
    to = (p, v, k = 0.8) => p.setTargetAtTime(v, t, k),
    W = { sun: 0.4, fair: 0.65, cloud: 1.5, drizzle: 0.6, rain: 0.8, storm: 1.6, snow: 0.9 }[w];
  to(bgf.frequency, zone == 'gate' ? 420 : 16000, 0.35);
  to(wk.gain, zone == 'walk' ? 1 : zone == 'gate' ? 0.75 : 0, 0.6);
  to(rnF.frequency, o ? 11000 : 620, 0.4);
  air.wind.b = [0.16, 0.13, 0.14, 0.1, 0.17, 0.24][a] * W;
  air.leaf.b = [0.006, 0.02, 0.009, 0.004, 0.003, 0.002][a] * W;
  air.brook.b = [0, 0.012, 0.05, 0.008, 0, 0][a];
  air.hum.b = [0, 0, 0, 0, 0.016, 0][a];
  for (const k of ['wind', 'leaf', 'brook', 'hum']) to(air[k].g.gain, air[k].b);
  to(air.sea.g.gain, a == 5 ? 0.05 : 0);
  const r = { drizzle: [0.01, 0.03], rain: [0.03, 0.12], storm: [0.034, 0.16] }[w] || [0, 0],
    q = o ? 1 : playing ? 0.5 : 0.8;
  to(air.rs.g.gain, r[0] * q);
  to(air.rb.g.gain, r[1] * q);
  volume();
}
const far = (v = 0.8) => {
  const p = ac.createStereoPanner ? ac.createStereoPanner() : gain(1);
  if (p.pan) p.pan.value = (Math.random() * 2 - 1) * v;
  p.connect(wk);
  return p;
};
const bloop = (t, v, f = 420 + Math.random() * 420, to = far()) => {
  const o = osc('sine', f, t, 0.2, env(t, v, 0.006, 0.12, to));
  o.frequency.exponentialRampToValueAtTime(f * 2.1, t + 0.09);
};
const WILD = {
  bird(t) {
    const to = far(),
      k = Math.random();
    if (k < 0.4) {
      const f = 2300 + Math.random() * 1100;
      for (let i = 0; i < 2 + Math.random() * 3; i++)
        blow('sine', f * (1 + i * 0.05), t + i * 0.13, 0.05, 0.05, { a: 0.02, vib: 18, dep: 0.02, slide: 0.12, to });
    } else if (k < 0.7) {
      const f = 3000 + Math.random() * 700;
      for (let i = 0; i < 7; i++)
        osc('sine', f * (i % 2 ? 1 : 1.13), t + i * 0.06, 0.06, env(t + i * 0.06, 0.026, 0.008, 0.04, to));
    } else {
      blow('sine', 784, t, 0.045, 0.2, { a: 0.03, vib: 4, to });
      blow('sine', 622, t + 0.34, 0.045, 0.32, { a: 0.03, vib: 4, to });
    }
  },
  bug(t) {
    const to = far(),
      f = 3900 + Math.random() * 600;
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < 5; k++)
        osc('sine', f, t + j * 0.42 + k * 0.052, 0.05, env(t + j * 0.42 + k * 0.052, 0.013, 0.008, 0.03, to));
  },
  owl(t) {
    const to = far();
    for (const [x, d] of [
      [0, 0.32],
      [0.62, 0.12],
      [0.84, 0.42],
    ])
      blow('sine', 330, t + x, 0.075, d, { a: 0.07, vib: 5, dep: 0.01, slide: 0.05, end: -0.08, to });
  },
  peck(t) {
    const to = far();
    for (let i = 0; i < 7; i++) hiss(t + i * 0.066, 0.03, 0.06 * (1 - i * 0.08), 'bandpass', 1500, to);
  },
  frog(t) {
    const to = far(0.6),
      f = 95 + Math.random() * 70;
    for (let j = 0; j < 1 + Math.random() * 2; j++)
      for (let k = 0; k < 6; k++) {
        const g = env(t + j * 0.45 + k * 0.032, 0.055, 0.004, 0.026, to),
          q = ac.createBiquadFilter();
        q.type = 'bandpass';
        q.frequency.value = f * 6;
        q.Q.value = 2;
        q.connect(g);
        osc('sawtooth', f, t + j * 0.45 + k * 0.032, 0.04, q);
      }
  },
  duck(t) {
    const to = far();
    for (let i = 0; i < 2 + Math.random() * 2; i++) {
      const q = ac.createBiquadFilter();
      q.type = 'bandpass';
      q.frequency.value = 1150;
      q.Q.value = 3;
      q.connect(env(t + i * 0.24, 0.07, 0.012, 0.12, to));
      osc('sawtooth', 270 - i * 14, t + i * 0.24, 0.16, q);
    }
  },
  gull(t) {
    const to = far();
    for (let i = 0; i < 2 + Math.random() * 3; i++)
      blow('triangle', 1050 + Math.random() * 90, t + i * 0.36, 0.035, 0.17, {
        a: 0.04,
        vib: 9,
        dep: 0.02,
        slide: 0.34,
        end: -0.22,
        cut: 3200,
        to,
      });
  },
  horn(t) {
    const to = far(0.3);
    blow('triangle', 98, t, 0.12, 2.2, { a: 0.5, vib: 3, dep: 0.003, cut: 420, to });
    blow('triangle', 147, t, 0.05, 2.2, { a: 0.6, vib: 3, dep: 0.003, cut: 420, to });
  },
  chime(t) {
    const to = far(0.5),
      n = 2 + Math.random() * 4;
    for (let i = 0; i < n; i++)
      bell(
        [
          [1, 0.7, 2.2],
          [2.76, 0.18, 0.9],
        ],
        mtof(pick([84, 86, 88, 91, 93, 96])),
        t + i * (0.12 + Math.random() * 0.3),
        0.03,
        to,
      );
  },
  flap(t) {
    const to = far(0.5);
    for (let i = 0; i < 3; i++) hiss(t + i * (0.17 + Math.random() * 0.08), 0.09, 0.1, 'lowpass', 520, to, 0.02);
  },
  coin(t) {
    const to = far(0.5);
    if (Math.random() < 0.5)
      for (const x of [0, 0.09, 0.15])
        bell(
          [
            [1, 0.5, 0.4],
            [2.4, 0.3, 0.25],
          ],
          2100 + Math.random() * 900,
          t + x,
          0.02,
          to,
        );
    else
      for (const x of [0, 0.2])
        bell(
          [
            [1, 1, 0.08],
            [2.4, 0.5, 0.05],
          ],
          620,
          t + x,
          0.07,
          to,
        );
  },
  train(t) {
    const to = far(0.9);
    for (let i = 0; i < 6; i++)
      for (const x of [0, 0.15])
        hiss(t + i * 0.72 + x, 0.11, 0.12 * Math.sin(((i + 1) / 7) * Math.PI), 'lowpass', 240, to, 0.006);
    for (let i = 0; i < 5; i++) bell([[1, 0.6, 0.7]], i % 2 ? 587 : 698, t + i * 0.5, 0.016, to);
  },
};
function nature() {
  if (!ac || ac.state != 'running' || mute || document.hidden) return;
  const R = Math.random,
    t = ac.currentTime + 0.05 + R() * 0.5,
    c = p => R() < p,
    w = wxc,
    n = night(),
    a = zone == 'walk' ? Math.max(0, spotA) : 0,
    dry = !wet() && w != 'snow';
  if (zone == 'home') {
    if (wet() && w != 'drizzle' && c(0.5)) bloop(t, 0.012, 700 + R() * 500, rnI);
    return;
  }
  if (++gustN % 3 == 0)
    for (const k of ['wind', 'leaf'])
      air[k].g.gain.setTargetAtTime(air[k].b * (0.35 + R() * 1.35), ac.currentTime, 1.1);
  if (wet())
    for (let i = 0; i < (w == 'drizzle' ? 2 : 4); i++) {
      const x = t + R() * 0.6;
      if (c(0.5)) bloop(x, 0.012 + R() * 0.012, 650 + R() * 900);
      else hiss(x, 0.02, 0.035, 'bandpass', 1500 + R() * 1800, far());
    }
  if (a == 5 && t > waveT) {
    waveT = t + 5.5 + R() * 3.5;
    const g = air.sea.g.gain,
      f = air.sea.f,
      h = 0.2 + R() * 0.13;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(h, t, 0.75);
    g.setTargetAtTime(0.04, t + 2.3, 1.25);
    f.setTargetAtTime(950, t, 0.8);
    f.setTargetAtTime(430, t + 2.2, 1);
    hiss(t + 2.1, 2.4, 0.02, 'highpass', 3600, wk, 0.7);
  }
  if (dry && !n && c([0.24, 0.42, 0.2, 0.12, 0.08, 0][a] * (w == 'sun' ? 1.3 : 1))) WILD.bird(t);
  if (dry && n && c([0.5, 0.6, 0.55, 0.25, 0.35, 0.1][a])) WILD.bug(t);
  if (a == 0) {
    if (c(w == 'cloud' || w == 'storm' ? 0.13 : 0.05)) WILD.chime(t);
    if (c(w == 'cloud' ? 0.12 : 0.03)) WILD.flap(t);
  }
  if (a == 1) {
    if (n ? c(0.07) : 0) WILD.owl(t);
    if (!n && dry && c(0.05)) WILD.peck(t);
  }
  if (a == 2) {
    if (c(0.4)) bloop(t, 0.03);
    if (c(wet() || n ? 0.36 : 0.07) && w != 'snow') WILD.frog(t);
    if (!n && c(0.05)) WILD.duck(t);
  }
  if (a == 3 && c(0.1)) WILD.coin(t);
  if (a == 4 && c(0.028)) WILD.train(t);
  if (a == 5) {
    if (!n && w != 'storm' && c(0.09)) WILD.gull(t);
    if (c(w == 'cloud' || wet() ? 0.03 : 0.012)) WILD.horn(t);
  }
  if (w == 'snow' && c(0.05)) WILD.chime(t);
}
/* 散步的音樂：很慢的和弦、偶爾一兩個音、陪你的那株偶爾哼一句 */
const WCH = [
  [
    [60, 67, 71, 76],
    [57, 64, 67, 72],
  ],
  [
    [50, 57, 60, 65],
    [52, 59, 62, 67],
  ],
  [
    [53, 60, 64, 69],
    [48, 55, 60, 64],
  ],
  [
    [55, 62, 67, 71],
    [60, 64, 67, 74],
  ],
  [
    [57, 60, 64, 71],
    [53, 60, 64, 67],
  ],
  [
    [48, 55, 62, 64],
    [53, 60, 64, 67],
  ],
];
let lastN = 0;
function wander(s, t) {
  const n = night(),
    a = Math.max(0, spotA),
    C = WCH[a][((s / 28) | 0) % 2],
    R = Math.random;
  if (s % 28 == 0)
    for (const [j, x] of C.entries())
      for (const w of [-4, 4]) {
        const f = ac.createBiquadFilter(),
          g = gain(0, f);
        f.type = 'lowpass';
        f.frequency.value = n ? 520 : 820;
        f.connect(wk);
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.013, t + 3.4);
        g.gain.setTargetAtTime(0, t + 11.5, 1.4);
        const o = osc('triangle', mtof(x), t, 18, g);
        o.detune.value = w + j;
      }
  if (R() < (lastN ? 0.34 : n ? 0.085 : 0.12)) {
    const i = lastN ? (lastN + (R() < 0.5 ? 0 : 1)) % 4 : (R() * 4) | 0,
      x = C[i] + (R() < 0.6 ? 12 : 24);
    lastN = lastN ? 0 : i + 1;
    bell(
      [
        [1, 0.8, 2.6],
        [2, 0.2, 1.4],
        [3, 0.06, 0.7],
      ],
      mtof(x > 91 ? x - 12 : x),
      t,
      0.085,
      far(0.4),
      0.01,
    );
  } else lastN = 0;
  if (s % 46 == 30 && mate && R() < 0.75) sing(mate, 0.11);
}
function thunder(near, wait) {
  audio();
  if (!ac || mute || ac.state != 'running') return;
  if (near > 0.75) setTimeout(() => tap('hard'), wait * 1000);
  const t = ac.currentTime + wait,
    v = (zone == 'home' ? 0.8 : 0.55) * (0.35 + near * 0.65);
  if (near > 0.6) hiss(t, 0.22, v * 0.3, 'bandpass', 900, rnI, 0.004);
  let x = t;
  for (let i = 0; i < 4; i++) {
    hiss(x, 1.1 + Math.random() * 1.5, v * (1 - i * 0.2), 'lowpass', 150 - i * 18, rnI, 0.03 + i * 0.05);
    x += 0.22 + Math.random() * 0.5;
  }
}
const twinkle = () => {
  if (!ac || mute) return;
  [96, 93, 91, 88].forEach((m, i) => bell([[1, 0.6, 1.2]], mtof(m), ac.currentTime + 0.05 + i * 0.09, 0.03, wk));
};
let stepAt = 0,
  stepX = 0;
function step(x) {
  const d = Math.abs(x - stepX);
  if (d < 58) return;
  stepX = x;
  const k = performance.now();
  if (k - stepAt < 230 || !ac || mute || ac.state != 'running') return;
  stepAt = k;
  const t = ac.currentTime + 0.01,
    a = spotA;
  if (wet()) {
    hiss(t, 0.09, 0.09, 'bandpass', 1300, wk, 0.004);
    bloop(t + 0.02, 0.02, 320, wk);
  } else if (wxc == 'snow') hiss(t, 0.13, 0.08, 'bandpass', 2400, wk, 0.02);
  else if (a == 5) hiss(t, 0.16, 0.07, 'bandpass', 1500, wk, 0.03);
  else if (a == 4 || a == 3) {
    hiss(t, 0.03, 0.12, 'bandpass', 800, wk);
    hiss(t + 0.07, 0.02, 0.05, 'bandpass', 1400, wk);
  } else {
    hiss(t, 0.05, 0.055, 'highpass', 2600, wk, 0.006);
    hiss(t + 0.05, 0.05, 0.035, 'highpass', 3400, wk, 0.006);
  }
}
const splashS = () => {
  audio();
  if (!ac || mute) return;
  const t = ac.currentTime + 0.01;
  hiss(t, 0.26, 0.16, 'bandpass', 1500, wk, 0.006);
  for (let i = 0; i < 4; i++) bloop(t + 0.05 + i * 0.06 * Math.random() * 2, 0.05, 380 + Math.random() * 700, wk);
};
const place = i => {
  spotA = Math.max(0, i);
  zone = i < 0 ? 'home' : 'walk';
  mood();
};
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => audio(), { capture: true });
addEventListener('visibilitychange', () => {
  if (ac) document.hidden ? ac.suspend() : ac.resume();
});

// 存檔：讀取、升級舊存檔、寫入
/* ---------- 存檔（相容第一版） ---------- */
const KEY = 'worry-garden-v1',
  NICK = [
    'Alfie',
    'Spud',
    'Mochi',
    'Gerald',
    'Slouch',
    'Crumb',
    'Lucky',
    'Noggin',
    'Tofu',
    'Tin',
    'Bun',
    'Dumpling',
    'Eggy',
    'Peanut',
    'Yam',
    'Pickle',
    'Pomelo',
    'Taro',
    'Dozy',
    'Puff',
    'Thud',
    'Barry',
    'Edamame',
    'Bubble',
  ];
const demo = (sp, seed, name, k) => ({ id: 'd' + sp, sp, seed, v: 0, demo: 1, name, say: FAM[sp >> 1].s[k] });
let S = {
    v: 2,
    plants: [demo(14, 14020, 'Spud', 0), demo(8, 5512, 'Slouch', 0), demo(10, 77129, 'Dumpling', 8)],
    book: {},
    seeds: 0,
    bond: {},
  },
  cur = null,
  gone = null;
function upgrade(j) {
  const PAL = [
    ['#ff8b7b', '#e4604f', '#fff0a8'],
    ['#ffb03b', '#e98a16', '#fff3d0'],
    ['#f58ac0', '#d65c9b', '#ffe9f4'],
    ['#8f8df0', '#6a66cf', '#efeefe'],
    ['#ff6f91', '#d94a6e', '#ffe3b0'],
    ['#fff7ec', '#e6d3c4', '#ffd25a'],
  ];
  const PRE = [
      'No Reply',
      'Sleep First',
      'Worry Later',
      'Whatever',
      'Deep Breath',
      'Not My Job',
      'Close Enough',
      'No Hurry',
      'Don’t Mind',
      'Zoned Out',
      'Off Duty',
      'Unafraid',
    ],
    NOUN = [
      ['Eye-Roll Daisy', 'Little Sun', 'Round-Face Flower'],
      ['Fluff Ball', 'Candyfloss Grass', 'Bristle Grass'],
      ['Silly Mushroom', 'Soft Mushroom', 'Daydream Mushroom'],
      ['Cactus', 'Little Prickle', 'Hug Cactus'],
      ['Tulip', 'Quiet Flower', 'Blush Bud'],
    ];
  const SAY = [
    'I ate your worry. It tasted average.',
    'You can stop here for today.',
    'I can’t do anything, but I’m very good at sunbathing.',
    'Leave soil things to the soil.',
    'Drink some water first. I mean you.',
    'I was going to remember it. Then I forgot.',
    'Growing up is tiring. Luckily I’m only a plant.',
    'It’s fine if it isn’t solved. Sprout first.',
    'You’ve held on very well. My turn to stand.',
    'Worries are bitter, but very nutritious.',
    'No rush. One leaf takes me ages too.',
    'You’re quite cute when you drift off.',
  ];
  const plants = j.plants.map(o => {
    const k = o.seed % 5,
      r = rng(o.seed + 9),
      c = o.rare ? GOLD : PAL[(rng(o.seed)() * 6) | 0];
    const p = {
      id: o.id,
      seed: o.seed,
      sp: [3, 9, 17, 0, 5][k],
      v: o.rare ? 3 : 0,
      old: 1,
      c: k == 3 ? ['#4bb083', '#3f9d74', c[0]] : c,
      name: PRE[(r() * 12) | 0] + NOUN[k][(r() * 3) | 0],
      say: SAY[(r() * 12) | 0],
    };
    if (o.demo) p.demo = 1;
    return p;
  });
  const book = {};
  for (const p of plants) if (!p.demo) book[p.sp + '-' + p.v] = 1;
  return { v: 2, plants, book, seeds: j.boost ? 1 : 0 };
}
try {
  const j = JSON.parse(localStorage.getItem(KEY));
  if (j && Array.isArray(j.plants)) {
    S = { bond: {}, ...(j.v == 2 ? j : upgrade(j)) };
    if (S.cur) cur = S.cur;
  }
} catch (e) {}
function settle() {
  if (S.win) return;
  const own = S.plants.filter(p => !p.demo).slice(-9),
    d = S.plants.filter(p => p.demo).slice(0, 9 - own.length),
    w = [...d, ...own].map(p => p.id);
  S.win = [...w, ...Array(9 - w.length).fill(null)];
  for (const p of S.plants) p.since ??= today();
}
const save = q => {
  S.cur = cur;
  S.ts = Date.now();
  const j = JSON.stringify(S);
  try {
    localStorage.setItem(KEY, j);
  } catch (e) {}
  N.store?.(j);
  if (q !== 1) medals();
};
const title = p => (p.old ? p.name : p.name + ' · ' + SP[p.sp].n);
const count = () => Object.keys(S.book).length;

// 主畫面：櫥窗、泡泡、提示列
/* ---------- 畫面 ---------- */
let pre = null;
const mode = () => (!cur ? 'idle' : cur.g < 1 ? 'water' : 'bloom'),
  idlePot = { seed: 32, old: 1 };
function show() {
  const m = mode();
  for (const k of ['idle', 'water', 'bloom']) $('p-' + k).hidden = k != m;
  if (m == 'water')
    $('wtitle').textContent = cur.by
      ? `This is ${cur.by}’s gift to you`
      : cur.mys
        ? 'This seed is a bit mysterious'
        : cur.mute
          ? 'It waited for you to say something, then grew by itself'
          : 'It’s drinking up your words';
  if (m == 'bloom') {
    $('pname').textContent = title(cur);
    $('isnew').hidden = !!S.book[cur.sp + '-' + cur.v];
    $('quote').textContent = quo(cur.say);
    $('pdesc').textContent = cur.bud
      ? 'Yesterday’s you wrote: ' + quo([...cur.text].length > 70 ? [...cur.text].slice(0, 70).join('') + '……' : cur.text)
      : (cur.v ? VN[cur.v] + ' form. ' : '') + SP[cur.sp].d + (cur.due && !cur.mys ? ' This is its favourite time to turn up.' : '');
    $('pdesc').hidden = innerHeight < 700 && !cur.bud; // 矮的手機，讓按鈕留在畫面裡
    talk(cur, $('talk1'), $('quote'), () => hop($('pl')));
    const fr = slot() >= 0;
    $('keep').textContent = fr ? 'Put in window' : 'To garden';
    $('swapin').hidden = fr;
  }
  $('fill').style.width = (cur ? cur.g * 100 : 0) + '%';
  $('cnt').textContent = count();
  seedUI();
  sill();
  world();
  draw();
  guideUI();
  earUI();
}
function view() {
  const v = !!(cur || pre);
  if (v) unpop();
  $('cab').hidden = $('ledge').hidden = v;
  $('stage').hidden = !v;
  $('scene').classList.toggle('grow', v);
}
function draw() {
  view();
  $('main').innerHTML =
    E(0, 77, 56, 6, I, 'opacity=".22"') +
    `<g id="pl">${full(cur || pre || idlePot, cur ? cur.g : 0, !!cur)}</g><g id="wet"></g>`;
}
const byId = i => (i && S.plants.find(p => p.id === i)) || null,
  win = () => S.win.map(byId),
  inWin = p => S.win.indexOf(p.id),
  garden = () => S.plants.filter(p => inWin(p) < 0);
const WAIT = 3,
  longing = p => inWin(p) < 0 && today() - p.since >= WAIT;
function row() {
  $('grid').innerHTML = win()
    .map((p, i) => `<button data-i="${i}" aria-label="${p ? esc(title(p)) : 'Empty spot'}">${p ? mini(p) : ''}</button>`)
    .join('');
  const g = garden();
  $('gcnt').textContent = g.length || '';
  $('open-garden').classList.toggle('call', g.some(longing));
  canUI();
  marks();
  earUI();
}
const cell = p => $('grid').children[inWin(p)]?.firstElementChild;
let moving = null,
  popT = 0,
  popP = null;
function unpop() {
  $('pop').hidden = true;
  popP = null;
  clearTimeout(popT);
}
function bubble(p, txt, quiet) {
  const c = cell(p);
  if (!c || $('cab').hidden) return false;
  const b = c.parentNode,
    o = $('pop'),
    t = $('pop-t');
  popP = p;
  t.textContent = '';
  const n = document.createElement('small');
  n.textContent = p.name;
  t.append(n, txt || p.say);
  $('pop-see').textContent = gifty(p) ? 'It has something' : fresh(p) ? 'It has news' : 'Visit';
  o.className = quiet ? 'mute' : gifty(p) ? 'gift' : '';
  o.hidden = false;
  o.style.animation = 'none';
  o.offsetWidth;
  o.style.animation = '';
  const W = $('grid').clientWidth,
    x = b.offsetLeft + b.offsetWidth / 2,
    l = Math.max(4, Math.min(W - o.offsetWidth - 4, x - o.offsetWidth / 2)),
    top = inWin(p) < 3;
  o.style.left = l + 'px';
  o.style.setProperty('--ax', Math.max(18, Math.min(o.offsetWidth - 18, x - l)) + 'px');
  o.classList.add(top ? 'up' : 'dn');
  o.style.top = (top ? b.offsetTop + b.offsetHeight + 4 : b.offsetTop - o.offsetHeight - 2) + 'px';
  clearTimeout(popT);
  popT = setTimeout(unpop, quiet ? 5200 : 14000);
  return true;
}
addEventListener('pointerdown', e => {
  if (!e.target.closest('#pop,#grid')) unpop();
});
$('pop-see').onclick = () => {
  const p = popP;
  unpop();
  if (p) detail(p);
};
$('pop-go').onclick = () => {
  const p = popP;
  if (p) leave(p);
};
$('pop-t').onclick = () => {
  if ($('pop').classList.contains('mute') && popP) bubble(popP, mutter(popP));
};
function tag(p, txt) {
  if (p && !moving && bubble(p, txt)) return;
  const t = $('tag');
  t.textContent = '';
  const s = document.createElement('span'),
    b = document.createElement('button');
  if (S.gd === 0 && !p && !txt && !gone) {
    if (mode() != 'idle') return;
    s.textContent = 'First visit? Plant one.';
    b.textContent = 'I’ll explore';
    b.onclick = skipG;
    t.append(s, b);
    return;
  }
  if (p) {
    s.textContent = p.name + ': ' + (txt || p.say);
    const n = gifty(p) || fresh(p);
    b.textContent = gifty(p) ? 'It has something' : n ? 'It has news' : 'Visit';
    if (n) b.style.background = 'var(--sun)';
    b.onclick = () => detail(p);
    t.append(s, b);
  } else if (txt) {
    s.textContent = txt;
    t.append(s);
  } else if (gone) {
    s.textContent = 'Sent off ' + title(gone[1]);
    b.textContent = 'Undo';
    b.onclick = () => {
      const [k, q, w] = gone;
      gone = null;
      S.plants.splice(k, 0, q);
      if (w >= 0 && !S.win[w]) S.win[w] = q.id;
      save();
      row();
      tag(q);
    };
    t.append(s, b);
  } else {
    const m = S.mail,
      o = ripe(),
      q = !m && !o && shift();
    if (q) {
      s.textContent = 'From the garden, ' + q.a.name + ': ' + WANT[q.a.sp];
      b.textContent = q.o ? 'Swap with ' + q.o.name + '' : 'Put in window';
      b.onclick = () => doShift(q);
      t.append(s, b);
      return;
    }
    s.textContent =
      o && m
        ? 'The bud’s open, and the snail’s here'
        : o
          ? 'Yesterday’s bud is ready to open'
          : m
            ? 'The snail has a letter for you. Give it a tap.'
            : win().some(p => p?.demo)
              ? 'Tap the plants in the window. They were here before you.'
              : S.plants.length
                ? (wxc == 'fair' && !night() ? '' : skyText() + '. ') + 'Tap a plant to hear it mumble'
                : 'The window’s empty. Grow your first one.';
    t.append(s);
  }
}
const hop = el => {
  const c = el?.closest?.('#grid') ? 'translateX(-50%) ' : '';
  if (el && !calm)
    el.animate(
      [
        { transform: c || 'none' },
        { transform: c + 'translateY(-9px) rotate(-5deg)' },
        { transform: c + 'rotate(4deg)' },
        { transform: c || 'none' },
      ],
      { duration: 420, easing: 'ease-out' },
    );
};

// 天氣、月亮、流星、雨雪的畫面
/* ---------- 天氣、月亮、流星 ---------- */
const WN = { sun: 'blazing sun', fair: 'sunny', cloud: 'cloudy', drizzle: 'drizzle', rain: 'heavy rain', storm: 'thunderstorm', snow: 'snow' },
  WK = Object.keys(WN);
let wxT = null,
  bowT = 0,
  moT = 0,
  showT = 0,
  wxc = 'fair',
  zone = 'gate',
  booted = 0,
  tripping = false;
const arc = () => {
  const d = new Date(now()),
    h = d.getHours() + d.getMinutes() / 60,
    t = $('scene').dataset.t,
    k = h >= 8 && h < 16 ? 'day' : h >= 18 || h < 6 ? 'night' : 'dusk';
  return t != k ? { day: 0.55, dusk: 0.94, night: 0.38 }[t] : t == 'night' ? ((h + 6) % 24) / 12 : (h - 6) / 12;
};
/* 太陽和月亮從左邊升起、右邊落下，位置照真的時間 */
function orbit() {
  const p = arc(),
    u = 1 - Math.sin(Math.PI * p);
  for (const [i, x0, x1, y0, y1] of [
    ['g-orb', 9, 78, 14, 17],
    ['orb', 10, 76, 17, 34],
    ['w-orb', 10, 76, 5, 24],
  ]) {
    const o = $(i);
    o.style.left = `calc(${(x0 + (x1 - x0) * p).toFixed(1)}% - ${i == 'w-orb' ? 14 : 0}px)`;
    o.style.top = (y0 + y1 * u).toFixed(1) + '%';
  }
}
const wet = () => /drizzle|rain|storm/.test(wxc),
  night = () => $('scene').dataset.t == 'night',
  clearSky = () => wxc == 'sun' || wxc == 'fair';
/* 每三小時換一次天氣，同一個時段打開看到的是同一種 */
const slotH = () => (((new Date(now()).getHours() + 20) % 24) / 3) | 0;
function wxAt(d, b) {
  if (b < 0) {
    d--;
    b = 7;
  }
  const r = rng(d * 8 + b + 4099);
  r();
  const W = [
    [12, 26, 20, 14, 8, 2, 18],
    [14, 30, 16, 22, 12, 6, 0],
    [32, 22, 8, 8, 14, 16, 0],
    [18, 30, 22, 16, 10, 4, 0],
  ][season()];
  let x = r() * 100;
  for (let i = 0; i < 7; i++) if ((x -= W[i]) < 0) return WK[i];
  return 'fair';
}
const weather = () => wxT || wxAt(today(), slotH()),
  bow = () => clearSky() && !night() && (wxT ? !!bowT : /drizzle|rain|storm/.test(wxAt(today(), slotH() - 1)));
/* 月相照真的日期算 */
const moonP = () => {
    const d = (now() - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 + moT;
    return (((d / 29.530588853) % 1) + 1) % 1;
  },
  moonN = () =>
    ['new moon', 'crescent moon', 'first quarter moon', 'nearly full moon', 'full moon', 'just past full moon', 'last quarter moon', 'waning crescent'][Math.round(moonP() * 8) % 8],
  lit = () => (1 - Math.cos(2 * Math.PI * moonP())) / 2;
function moonArt(r = 50) {
  const p = moonP(),
    w = p > 0.5,
    c = Math.cos(2 * Math.PI * p),
    e = (Math.abs(c) * r).toFixed(1);
  return `<circle r="${r}" fill="#44558f"/><path ${w ? 'transform="scale(-1 1)"' : ''} d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${e} ${r} 0 0 ${c > 0 ? 0 : 1} 0 ${-r}z" fill="#fff6d6"/><g fill="#3a2748" opacity=".09"><circle cx="${-0.32 * r}" cy="${-0.3 * r}" r="${0.2 * r}"/><circle cx="${0.3 * r}" cy="${-0.08 * r}" r="${0.14 * r}"/><circle cx="${-0.08 * r}" cy="${0.42 * r}" r="${0.24 * r}"/><circle cx="${0.42 * r}" cy="${0.44 * r}" r="${0.1 * r}"/></g>`;
}
const skyText = () => {
  const t = $('scene').dataset.t;
  return t == 'night'
    ? clearSky()
      ? (wxc == 'sun' ? 'So many stars tonight' : 'Clear skies tonight') + ', ' + moonN()
      : 'Night, ' + WN[wxc]
    : (t == 'dusk' ? 'Dusk, ' : 'Today: ') + (bow() ? 'the rain’s stopped, there’s a rainbow' : WN[wxc]);
};
const TURN = {
  sun: 'The sun’s got huge. All the plants are squinting',
  fair: 'It’s clearing up',
  cloud: 'Clouds are slowly gathering',
  drizzle: 'It’s starting to drizzle outside',
  rain: 'It’s pouring outside',
  storm: 'Was that thunder, far away?',
  snow: 'It’s snowing. Very quiet',
};
function skies() {
  const w = weather(),
    old = wxc;
  wxc = w;
  const t = $('scene').dataset.t,
    b = bow() ? 1 : 0;
  for (const i of ['scene', 'walk', 'gate', 'd-garden']) {
    const d = $(i).dataset;
    d.w = w;
    d.b = b;
    d.t = t;
  }
  document.documentElement.dataset.t = t;
  const n = t == 'night',
    m = n ? `<svg viewBox="-50 -50 100 100" aria-hidden="true">${moonArt()}</svg>` : '';
  for (const i of ['orb', 'g-orb', 'w-orb']) {
    const o = $(i);
    o.innerHTML = m;
    o.style.setProperty('--ml', n ? Math.round(lit() * 60) + '%' : '65%');
  }
  $('g-w').textContent = skyText();
  orbit();
  mood();
  pour();
  if (booted) {
    const q = nn();
    (q.wx ||= {})[w] = 1;
    if (b) q.bow = 1;
    if (n && clearSky() && lit() > 0.97) q.moon = 1;
    (q.ss ||= {})[season()] = 1;
    if (n && moonFace() >= 0) (q.mf ||= {})[moonFace()] = 1;
    save();
  }
  if (w != old && booted) {
    if (w == 'storm') setTimeout(strike, 1100);
    if (zone == 'walk') finds();
    if (w != old && zone == 'home' && mode() == 'idle' && !wxT && !playing && !moving && !taking) tag(null, TURN[w]);
  }
}
/* 畫面上的雨、雪、風、流星：同一張畫布，誰在前面就畫誰 */
let cv = null,
  cx,
  cw = 0,
  ch = 0,
  fl = 1,
  dots = [],
  rip = [],
  met = [],
  bolt = null,
  raf = 0,
  lt = 0;
const hostCv = () => (tripping && $('fx-t')) || $({ gate: 'fx-g', walk: 'fx-w', home: 'fx-s' }[zone]);
function fit() {
  const r = cv.parentNode.getBoundingClientRect(),
    k = Math.min(devicePixelRatio || 1, 1.5);
  cw = cv.clientWidth || r.width;
  ch = cv.clientHeight || r.height;
  cv.width = Math.max(1, cw * k);
  cv.height = Math.max(1, ch * k);
  cx.setTransform(k, 0, 0, k, 0, 0);
}
function pour() {
  cv = hostCv();
  dots = [];
  rip = [];
  met = [];
  bolt = null;
  if (!cv) return;
  cx = cv.getContext('2d');
  fit();
  fl = +cv.dataset.g || 0.8;
  const m = Math.random,
    a = Math.min(2.6, (cw * ch) / 3e5),
    N = ({ drizzle: 85, rain: 190, storm: 225, snow: 110, cloud: 9 }[wxc] * a) | 0;
  for (let i = 0; i < N; i++)
    dots.push({
      x: m() * cw * 1.25,
      y: m() * ch,
      z: 0.45 + m() * 0.55,
      p: m() * 6.3,
      e: ch * (fl + (1 - fl) * m()),
      k: i,
    });
  wake();
}
function wake() {
  if (!raf) {
    lt = performance.now();
    raf = requestAnimationFrame(frame);
  }
}
function frame(t) {
  raf = 0;
  if (!cv || !cv.isConnected) return;
  const d = Math.min(0.05, Math.max(0, (t - lt) / 1e3)),
    m = Math.random,
    n = night();
  lt = t;
  cx.clearRect(0, 0, cw, ch);
  cx.lineCap = 'round';
  if (wet()) {
    const z = wxc == 'drizzle',
      v = z ? 380 : 880,
      len = z ? 8 : 22,
      sl = wxc == 'storm' ? 0.26 : z ? 0.07 : 0.13;
    for (const q of dots) {
      q.y += v * q.z * d;
      q.x -= v * q.z * sl * d;
      if (q.y > q.e) {
        if (rip.length < 46 && q.z > 0.6) rip.push({ x: q.x, y: q.e, a: 0 });
        q.y = -30 * m();
        q.x = m() * cw * 1.25;
        q.e = ch * (fl + (1 - fl) * m());
      }
    }
    for (const near of [0, 1]) {
      cx.beginPath();
      for (const q of dots)
        if (q.z > 0.74 == !!near) {
          const l = len * q.z;
          cx.moveTo(q.x, q.y);
          cx.lineTo(q.x + l * sl, q.y - l);
        }
      cx.strokeStyle = n ? `rgba(196,212,255,${near ? 0.72 : 0.38})` : `rgba(255,255,255,${near ? 0.88 : 0.5})`;
      cx.lineWidth = near ? (z ? 1.6 : 2.3) : 1.2;
      cx.stroke();
    }
    cx.lineWidth = 1.5;
    for (const q of rip) {
      q.a += d * 2.6;
      if (q.a < 1) {
        cx.beginPath();
        cx.ellipse(q.x, q.y, 2 + 10 * q.a, (2 + 10 * q.a) * 0.32, 0, 0, 7);
        cx.strokeStyle = `rgba(255,255,255,${(1 - q.a) * 0.7})`;
        cx.stroke();
      }
    }
    rip = rip.filter(q => q.a < 1);
  } else if (wxc == 'snow') {
    cx.fillStyle = '#fff';
    cx.beginPath();
    for (const q of dots) {
      q.p += d * 1.1;
      q.y += (26 + 36 * q.z) * d;
      q.x += Math.sin(q.p) * 14 * d;
      if (q.y > ch + 6) {
        q.y = -6;
        q.x = m() * cw;
      }
      const r = 1.1 + q.z * 2.3;
      cx.moveTo(q.x + r, q.y);
      cx.arc(q.x, q.y, r, 0, 7);
    }
    cx.fill();
  } else if (wxc == 'cloud') {
    const C = [
      ['#4bb083', '#8bd06a'],
      ['#f58ac0', '#ffb3cf'],
      ['#4bb083', '#7ed07a'],
      ['#f0703a', '#ffb03b'],
    ][season() || 3];
    for (const q of dots) {
      q.p += d * (1 + q.z);
      q.x += (46 + 70 * q.z) * d;
      q.y += Math.sin(q.p) * 30 * d + 6 * d;
      if (q.x > cw + 20) {
        q.x = -20;
        q.y = m() * ch * 0.85;
      }
      cx.save();
      cx.translate(q.x, q.y);
      cx.rotate(q.p);
      cx.scale(q.z, q.z);
      cx.fillStyle = C[q.k % 2];
      cx.beginPath();
      cx.moveTo(-9, 0);
      cx.quadraticCurveTo(0, -8, 9, 0);
      cx.quadraticCurveTo(0, 8, -9, 0);
      cx.fill();
      cx.restore();
    }
  }
  for (const q of met) {
    q.l += d / q.T;
    const x = q.x + q.vx * q.l,
      y = q.y + q.vy * q.l,
      h = Math.hypot(q.vx, q.vy),
      a = Math.sin(Math.PI * Math.min(1, q.l)),
      X = x - (q.vx / h) * q.n * Math.min(1, q.l * 2.5),
      Y = y - (q.vy / h) * q.n * Math.min(1, q.l * 2.5),
      g = cx.createLinearGradient(x, y, X, Y);
    g.addColorStop(0, `rgba(255,250,220,${a})`);
    g.addColorStop(1, 'rgba(255,250,220,0)');
    cx.strokeStyle = g;
    cx.lineWidth = q.w;
    cx.beginPath();
    cx.moveTo(x, y);
    cx.lineTo(X, Y);
    cx.stroke();
    cx.fillStyle = `rgba(255,255,255,${a})`;
    cx.beginPath();
    cx.arc(x, y, q.w * 0.9, 0, 7);
    cx.fill();
  }
  if (met.length) {
    const e = met.filter(q => q.l >= 1);
    met = met.filter(q => q.l < 1);
    for (const q of e) if (q.big) landed();
  }
  if (bolt) {
    bolt.a -= d * 2.1;
    const a = bolt.a;
    if (a <= 0) bolt = null;
    else {
      cx.fillStyle = `rgba(255,255,255,${0.42 * (a > 0.86 ? 1 : a > 0.7 ? 0.2 : a > 0.56 ? 0.75 : a * 0.9)})`;
      cx.fillRect(0, 0, cw, ch);
      if (a > 0.45) {
        cx.strokeStyle = '#fffbe0';
        cx.lineJoin = 'round';
        for (const [w, p] of bolt.p) {
          cx.lineWidth = w;
          cx.beginPath();
          p.forEach((k, i) => (i ? cx.lineTo(...k) : cx.moveTo(...k)));
          cx.stroke();
        }
      }
    }
  }
  if (!calm && (dots.length || rip.length || met.length || bolt) && !document.hidden)
    raf = requestAnimationFrame(frame);
}
addEventListener('resize', () => {
  if (cv?.isConnected) {
    fit();
    wake();
  }
});
/* 閃電與雷聲 */
function strike() {
  if (wxc != 'storm' || document.hidden || !cv) return;
  const near = Math.random();
  if (!calm) {
    let x = cw * (0.15 + Math.random() * 0.7),
      y = 0;
    const p = [[x, y]],
      e = ch * (0.34 + Math.random() * 0.22);
    while (y < e) {
      x += (Math.random() - 0.5) * 54;
      y += 18 + Math.random() * 26;
      p.push([x, y]);
    }
    const k = p.length >> 1,
      s = [p[k]];
    let [a, b] = p[k];
    for (let i = 0; i < 3; i++) {
      a += 16 + Math.random() * 20;
      b += 14 + Math.random() * 16;
      s.push([a, b]);
    }
    bolt = {
      a: 1,
      p: [
        [near > 0.5 ? 4.5 : 3, p],
        [2, s],
      ],
    };
    wake();
  }
  const w = (1 - near) * 1900 + 250;
  thunder(near, w / 1e3);
  setTimeout(() => {
    if (
      zone != 'home' ||
      mode() != 'idle' ||
      playing ||
      moving ||
      taking ||
      tripping ||
      document.querySelector('dialog[open]')
    )
      return;
    const W = win().filter(Boolean);
    if (near > 0.35) W.forEach((p, i) => setTimeout(() => hop(cell(p)), i * 22));
    if (W.length && Math.random() < 0.5) {
      bubble(pick(W), pick(BOOM), 1);
      touched = Date.now();
    }
  }, w + 120);
}
(function again() {
  setTimeout(
    () => {
      strike();
      again();
    },
    9000 + Math.random() * 13000,
  );
})();
/* 流星：晚上天氣好才有，月亮越暗越多 */
const rainy = () => showT > Date.now() || rng(today() * 8 + slotH() + 77)() < 0.1;
function meteor(big) {
  if (!cv || calm) return;
  const x = cw * (0.35 + Math.random() * 0.75),
    y = ch * Math.random() * 0.2,
    s = big ? 1 : 0.45,
    k = Math.min(cw, 760);
  met.push({
    x,
    y,
    vx: -k * (0.8 * s + 0.12),
    vy: k * (0.36 * s + 0.06),
    n: big ? 170 : 64,
    w: big ? 3.4 : 1.7,
    T: big ? 1.25 : 0.6,
    l: 0,
    big,
  });
  wake();
  if (big && zone != 'home') twinkle();
}
function landed() {
  if (zone == 'walk') fallStar();
  else if (
    zone == 'home' &&
    mode() == 'idle' &&
    Math.random() < 0.5 &&
    !playing &&
    !moving &&
    !taking &&
    $('pop').hidden &&
    !document.querySelector('dialog[open]')
  ) {
    const W = win().filter(Boolean);
    if (W.length) {
      bubble(pick(W), pick(WISHES), 1);
      touched = Date.now();
    }
  }
}
(function sky2() {
  const ok = night() && clearSky() && !document.hidden;
  if (ok) meteor(Math.random() < 0.3);
  setTimeout(
    sky2,
    ok && rainy() ? 500 + Math.random() * 1500 : (4500 + Math.random() * 9000) * (1.1 - 0.45 * (1 - lit())),
  );
})();
setInterval(() => {
  if (!booted || document.hidden) return;
  if (weather() != wxc) skies();
  else {
    orbit();
    canUI();
  }
}, 20000);
const BOOM = [
    'Not me.',
    'I wasn’t scared. I just happened to be jumping.',
    'The sky has complaints too.',
    'When it thunders, act busy.',
    'Has it finished? My turn next.',
  ],
  WISHES = [
    'A shooting star! Quick, think of something.',
    'That one was tiny. Just right for a small wish.',
    'I’ve saved you a wish. Take your time.',
    'Did you see that? I wished for water.',
    'It doesn’t have to be big. “Sleep early tonight” counts.',
  ];
const WXM = {
  sun: [
    'The sun’s so strong my shadow is sweating.',
    'A great day to do nothing and call it photosynthesis.',
    'Remember to drink water. I am too. Let’s do it together.',
    'At this rate I’ll turn straight into herbal tea.',
    'Shadows have sharp edges today. Mind you don’t cut yourself.',
    'Too much sunshine. I’ve split it in three. One for the soil, one for you.',
    'I’ve overdone the photosynthesis. Bit full.',
  ],
  fair: [
    'Lovely weather. I’m not saying you have to go out.',
    'The sky has no meetings today.',
    'Good drying weather for worries.',
    'Today’s blue is the kind that means nothing’s wrong.',
    'When the weather’s nice, the breeze walks slower.',
    'I bet someone out there is airing their duvet.',
  ],
  cloud: [
    'Cloudy is nice. You don’t have to smile the whole time.',
    'The clouds are in a meeting. The sun’s on leave.',
    'The light’s softer today. Good for taking it slow.',
    'It’s windy. I’m holding on to my soil. You hold on to something too.',
    'There are lots of greys. Today’s is one of the gentle ones.',
    'Without the sun, nobody has to squint.',
    'The clouds are low today. I think they’re listening in.',
  ],
  drizzle: [
    'Drizzle. That’s the sky muttering.',
    'This kind of rain needs no umbrella and no explanation.',
    'Listen. It’s raining so politely.',
    'The rain’s so light even the ants haven’t bothered with umbrellas.',
    'Two drops are racing down the glass. My money’s on the left one.',
    'It’s a good rain for walking slowly. You’ll get a bit wet either way.',
  ],
  rain: [
    'It’s pouring. Cancelling anything today is reasonable.',
    'They’re washing the sky out there. We’ll wait in here till it dries.',
    'Raining this hard, the sky must have held it in for ages.',
    'The good thing about rain: nobody asks why you’re at home.',
    'The gutters are very busy today. Please don’t disturb them.',
    'I don’t even need watering. I’m full just from listening.',
    'The rain on the window sounds like a room full of people typing.',
  ],
  storm: [
    'It’s being loud. We’re being quiet. That’s about right.',
    'Thunder’s noisy, but it doesn’t hold grudges.',
    'Come closer. I’m not scared. I’m scared you are.',
    'Next door jumped at that one. It says it was exercising.',
    'Windows are shut. It’s small in here, and safe.',
    'Lightning’s just the sky looking for the switch.',
  ],
  snow: [
    'It’s so quiet that even I feel bad for muttering.',
    'The snow is queuing outside. Not one flake has pushed in.',
    'I have no feet, so no footprints. But I was here.',
    'How are your hands? You can warm them on my pot. It’s cold too.',
    'The world’s got a fresh sheet of paper on. Nobody’s written on it yet.',
    'Snow covers up all the noisy bits. Very considerate.',
    'I counted nineteen flakes and they were all the same. Kidding. All different.',
  ],
  moon: {
    0: ['The moon didn’t come in today. The stars are covering.', 'New moon. Not seeing it doesn’t mean it’s gone.'],
    2: ['Only half the moon came today, and nobody said it wasn’t enough.'],
    4: ['Full moon. It’s so bright I can’t sleep. You too?', 'The whole moon turned up today.'],
    6: ['The moon’s slowly packing up. You can as well.'],
  },
};
/* 現在的天空可以說的話 */
const skyWords = () => [
  ...((night() && clearSky() && WXM.moon[Math.round(moonP() * 8) % 8]) || []),
  ...(night() && /sun|fair/.test(wxc) ? [] : WXM[wxc]),
];
/* 傘：下雨撐葉子，大太陽撐洋傘，下雪撐紅傘 */
function gear() {
  const c = wet()
    ? ['#4bb083', '#36937b']
    : wxc == 'sun' && !night()
      ? ['#ffd460', '#ff8b7b']
      : wxc == 'snow'
        ? ['#e8505b', '#c23a48']
        : null;
  if (!c) return '';
  return `<g>${L('M10 40V-236', '#8a5a3c', 6) + P('M-82 -178C-76 -262 96 -262 102 -178Q79 -194 56 -178Q33 -194 10 -178Q-13 -194 -36 -178Q-59 -194 -82 -178z', c[0]) + P('M10 -241C-20 -232 -34 -206 -36 -178Q-13 -194 10 -178Q33 -194 56 -178C54 -206 40 -232 10 -241z', c[1])}${wxc == 'snow' ? P('M-50 -224C-20 -250 40 -250 70 -224Q50 -232 38 -224Q24 -236 8 -226Q-8 -236 -24 -224Q-36 -232 -50 -224z', '#fff') : ''}</g>`;
}
const mateArt = p => {
  const g = gear();
  return g ? `<svg viewBox="-100 -256 212 340" aria-hidden="true">${g + full(p, 1)}</svg>` : mini(p);
};

function sky(t) {
  $('scene').dataset.t = t;
  if (booted) skies();
}
{
  const h = new Date().getHours();
  sky(h >= 8 && h < 16 ? 'day' : h >= 18 || h < 6 ? 'night' : 'dusk');
}
$('orb').onclick = () => {
  const a = ['day', 'dusk', 'night'];
  sky(a[(a.indexOf($('scene').dataset.t) + 1) % 3]);
};
for (const b of document.querySelectorAll('[data-close]')) b.onclick = () => b.closest('dialog').close();

// 寫字：字數上限、會長出誰、怎麼回你
/* ---------- 寫字 ---------- */
const TRY = [
  'Worries, good news, nonsense. Or nothing at all.',
  ...FAM.map(f => f.ph),
  'e.g. That cloud looks like a shoe',
  'e.g. Just thought of something, then forgot it',
];
/* 一盆裝多少字：平常不顯示，剩兩成才說；貼太長會講清楚，不偷偷切掉 */
const MAXC = LANG == 'en' ? 1000 : 500;
let comp = 0,
  cutN = 0,
  riskAll = 0;
function limitUI() {
  const w = $('worry'),
    o = $('room');
  let v = w.value;
  const n = [...v].length,
    over = n - MAXC;
  if (comp) return;
  if (!n) cutN = riskAll = 0;
  if (over > 0) {
    if (RISK.test(v)) riskAll = 1;
    const at = w.selectionStart ?? v.length,
      h = [...v.slice(0, at)],
      k = Math.min(over, h.length);
    h.length -= k;
    const s = h.join('');
    v = [...(s + v.slice(at))].slice(0, MAXC).join('');
    w.value = v;
    try {
      w.setSelectionRange(s.length, s.length);
    } catch (e) {}
    cutN = over > 9 ? 1 : 0;
    tap('light');
  }
  const left = MAXC - [...v].length,
    f = 1 - left / MAXC;
  if (left > 9) cutN = 0;
  o.hidden = f < 0.8;
  if (f >= 0.8) {
    o.className = left ? '' : 'full';
    o.style.setProperty('--f', Math.round(f * 100) + '%');
    const s = cutN
        ? listener()
          ? `Too much for one go. The first ${MAXC} characters at a time. The rest didn’t make it.`
          : `That’s too long for one pot. Only the first ${MAXC} characters at a time. The rest didn’t make it.`
        : left
          ? listener()
            ? `Nearly full. Room for ${left} more characters.`
            : `Nearly full. Room for ${left} more characters.`
          : listener()
            ? 'That’s full. Read this out first, then write some more.'
            : 'This pot’s full. Plant it, then start another if there’s more.',
      b = o.lastElementChild;
    if (b.textContent != s) b.textContent = s;
  }
  w.style.height = '';
  const base = w.offsetHeight,
    max = innerWidth >= 900 ? 300 : Math.max(base, Math.min(168, innerHeight * 0.2));
  if (w.scrollHeight > base + 2) w.style.height = Math.min(max, w.scrollHeight) + 'px';
  // 輸入框變高多少，上面的櫥窗就縮多少，按鈕才不會被推到畫面外
  document.body.style.setProperty('--grow', w.offsetHeight - base + (o.hidden ? 0 : 36) + 'px');
  if (document.activeElement == w && innerWidth < 900 && innerHeight < 620) $('panel').scrollIntoView({ block: 'end' });
}
$('worry').addEventListener('input', () => limitUI());
$('worry').addEventListener('compositionstart', () => (comp = 1));
$('worry').addEventListener('compositionend', () => {
  comp = 0;
  limitUI();
});
const hint = () => {
  limitUI();
  $('worry').placeholder = TRY[S.plants.some(p => !p.demo) ? (Math.random() * TRY.length) | 0 : 0];
};
const born = o => ({
  id: Date.now().toString(36),
  seed: (Math.random() * 4294967295) >>> 0,
  g: 0,
  at: now(),
  se: season(),
  name: pick(NICK),
  ...o,
});
/* 誰會來：看天氣、時間、月亮，再加一點運氣。寫什麼只影響它怎麼回你 */
const COME = c => [
  c.w == 'sun',
  c.h >= 22 || c.h < 5,
  c.w == 'cloud',
  c.wd == 1,
  c.h >= 16 && c.h < 19,
  c.w == 'drizzle',
  c.dd >= 25,
  c.dd <= 6,
  c.wd == 0 || c.wd == 6,
  c.w == 'snow',
  (c.h >= 11 && c.h < 14) || (c.h >= 18 && c.h < 20),
  c.h >= 14 && c.h < 17,
  c.w == 'fair' && c.h >= 6 && c.h < 18,
  /sun|fair/.test(c.w) && (c.h >= 18 || c.h < 6),
  rng(c.d * 31 + 14)() < 0.4,
  c.lit > 0.86,
  /rain|storm/.test(c.w),
  /drizzle|rain|storm/.test(c.w) || c.bow,
  false,
  false,
  c.h >= 5 && c.h < 9,
  c.wd > 0 && c.wd < 6 && c.h >= 20 && c.h < 23,
  c.lit > 0.35 && c.lit < 0.65,
  c.wd == 3,
  c.w == 'storm' || c.lit < 0.1,
];
const around = () => {
  const d = new Date(now());
  return { w: wxc, h: d.getHours(), wd: d.getDay(), dd: d.getDate(), d: today(), lit: lit(), bow: bow() };
};
const GENTLE = [4, 5, 9, 12, 13, 15, 16, 17, 22, 24];
function who(only) {
  const y = COME(around()),
    last = S.plants.slice(-4).map(p => p.sp),
    n = Array(SP.length).fill(0);
  for (const p of S.plants) if (!p.demo) n[p.sp]++;
  const w = y.map((k, i) =>
    only && !only.includes(i) ? 0 : ((i == 19 ? 0.5 : k ? 4.5 : 1) * (last.includes(i) ? 0.12 : 1)) / (1 + n[i] * 0.3),
  );
  let x = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < SP.length; i++) if ((x -= w[i]) < 0) return { sp: i, due: y[i] ? 1 : 0 };
  return { sp: 18, due: 0 };
}
/* 看得懂的字、一直重複的字、亂打的字，分開回 */
const COMMON = new Set(
    '的一是不了在人有我他這中大來上國個到說們為子和你地出道也時年得就那要下以生會自著去之過家學對可她里後小麼心多天而能好都然沒日於起還發成事只作當想看文無開手十用主行方又如前所本見經頭面公同三已老從動兩長知民樣現分將外但身些與高意進把法此實回二理美點月明其種聲全工己話兒者向情部正名定女問力機給等幾很業最間新什打便位因重被走電四第門相次東政海口使教西再平真聽世氣信北少關並內加化由卻代軍產入先山五太水萬市眼體別處總才場師書比住員九笑性通目華報立馬命張活難神數件安表原車白應路期叫死常提感金何更反合放做系計或司利受光王果親界及今京務制解各任至清物台象記邊共風戰乾接它許八特覺望直服毛林題建南度統色字請交愛讓認算論百吃義科怎元社術結六功指思非流每青管夫連遠資隊跟帶花快條院變聯言權往展該領傳近留紅治決周保達辦運武半候七必城父強步完革深區即求品士轉量空甚眾技輕程告江語英基派滿式李息寫呢識極令黃德收臉錢黨倒未持取設始版雙歷越史商千片容研像找友孩站廣改議形委早房音火際則首單據導影失拿網香似斯專石若兵弟誰校讀志飛觀爭究包組造落視濟喜離雖壞怕累睡煩吧嗎啊喔耶啦欸嗯唉哭昨晚早餐飯喝課考試室買超爛唷吼嘛呀唉每忘',
  ),
  LAUGH = /^[哈嘿呵嘻ㄏㄎ]+$|^(ha|lol|xd|kk|w)+$/i,
  YELL = /^(?:[啊阿呃欸ㄚ]+|a+r*g*h*|ugh+|no+)$/i,
  SOB = /^[嗚哭ㄒㄨ]+$/;
function feel(t) {
  const x = t.replace(/[\s，。、！？!?,.~～…「」『』()（）:：;；"'-]/g, '');
  if (!x) return null;
  const m = x.match(/^(.{1,8}?)\1{2,}/su);
  if (m && m[0].length >= x.length * 0.7 && (m[1].length > 1 || m[0].length >= 4))
    return {
      k: LAUGH.test(m[1]) ? 'laugh' : YELL.test(m[1]) ? 'yell' : SOB.test(m[1]) ? 'sob' : 'echo',
      u: m[1],
      n: Math.round(m[0].length / m[1].length),
    };
  if (LAUGH.test(x) && x.length > 2) return { k: 'laugh' };
  let u = '',
    r = x;
  for (const f of FAM)
    r = r.replace(f.k, q => {
      if (!u) u = q;
      return '';
    });
  for (const y of TRIG) {
    const q = r.match(y[0]);
    if (q && q[0] && q[0].length < 7) {
      if (!u) u = q[0];
      r = r.replace(q[0], '');
    }
  }
  const h = r.match(/\p{Script=Han}/gu) || [],
    c = h.filter(q => COMMON.has(q)).length,
    z = (r.match(/[ㄅ-ㄩ]/g) || []).length,
    W = t.toLowerCase().match(/[a-z']{2,}/g) || [],
    M = W.filter(
      q =>
        (q.length > 3 && !/[aeiouy]/.test(q) && !/^(h?m+|sh+|pf+t|gr+|br+|ugh+|ts+k)$/.test(q)) ||
        /asdf|sdfg|dfgh|fghj|ghjk|hjkl|qwer|wert|erty|uiop|zxcv|xcvb|cvbn|vbnm/.test(q) ||
        /[^aeiouy']{6,}/.test(q),
    ).length,
    l = M && M >= W.length * 0.4;
  if (W.length > 3 && new Set(W).size / W.length < 0.4) return { k: 'echo', u: W[0], n: 0 };
  const hz = x.match(/\p{Script=Han}/gu) || [];
  if (hz.length >= 9 && new Set(hz).size / hz.length < 0.34) return { k: 'echo', u: u || x.slice(0, 2), n: 0 };
  if (
    l ||
    z >= 4 ||
    (h.length >= 5 && c / h.length < 0.12) ||
    (/^[\d\W_]+$/.test(x) && !h.length && x.length > 3 && !/\p{L}|\p{Extended_Pictographic}/u.test(x))
  )
    return { k: 'mash', u };
  return null;
}
const FEEL = {
  echo: (u, n) => [
    n ? `You said that ${n > 12 ? 'so many' : n} times: “${u}”. I heard it, every single time.` : `“${u}” has been on the tip of your tongue. Better out than in.`,
    `“${u}” starts to look like a very strange word after a while. Try it.`,
    `Okay, “${u}”. I’ll write it down once. The rest can be compost.`,
    'It’s fine to say the same thing over and over. I grow the same leaf over and over.',
    'I thought it was an echo. It was you.',
  ],
  laugh: () => [
    'Ha. I’ll laugh too. No idea what about.',
    'Finished laughing? No rush, take your time.',
    'This is very nourishing. I’ll have two more sips.',
    'When you laugh, the soil gets a bit looser.',
  ],
  yell: () => [
    'Okay, me too: aah. …That does feel better.',
    'Is that all of it? If there’s more, there’s plenty of room here.',
    'Received. Perfect volume. The neighbours didn’t wake up.',
    'That shout was full of nutrients.',
  ],
  sob: () => ['Go ahead and cry. I was short of water anyway.', 'I’ll turn my leaves away. Take your time.', 'You don’t have to say why. I’ll just sit with you.'],
  mash: u => [
    ...(u ? [`I found one “${u}” in there. I’ll keep the rest secret.`, `I couldn’t quite read it, but “${u}” sounded a bit louder than the rest.`] : []),
    'I’ve translated it. It says: that’s enough for today.',
    'I can’t read it, but I can tell you typed it very hard.',
    'Is that Plant? You have a strong accent.',
    'Key-mashing counts as talking. Fingers need to get out of the house too.',
    'I read it out loud. The one next door laughed for three seconds.',
  ],
};
function grow(t) {
  if (!t) {
    const q = Math.random() < 0.5 ? { sp: 19 } : who();
    return born({ ...q, v: roll(), say: speak(MUTE), mute: 1 });
  }
  const a = answer(t);
  if (a.soft)
    return born({
      ...who(GENTLE),
      v: Math.random() < 0.25 ? 1 : 0,
      name: pick(['Crumb', 'Bubble', 'Edamame', 'Pomelo']),
      ...a,
    });
  return born({ ...who(), v: roll(), ...a });
}
/* 只記字數，不記內容 */
function note(t, chat) {
  const n = nn();
  n.ch =
    (n.ch || 0) +
    (t.match(/\p{Script=Han}|[\p{L}\p{N}'’]+/gu) || []).reduce(
      (a, w) => a + (/^\p{Script=Han}+/u.test(w) ? [...w].length : 1),
      0,
    );
  if (!t) cnt('mute');
  else if (SOFT.test(t)) {
    mdHold = Date.now() + 6e5;
    S.qt = today() + 3;
  } else {
    const z = feel(t);
    if (z && /echo|mash|laugh/.test(z.k)) n[z.k] = 1;
    secretWords(t, chat);
  }
  if (new Date(now()).getHours() < 5) n.late = 1;
}
function roll() {
  const r = Math.random();
  return r < 0.05 ? 3 : r < 0.15 ? 2 : r < 0.38 ? 1 : 0;
}
let busy = false;
$('plant').onclick = async () => {
  const w = $('worry'),
    t = w.value.trim();
  if (busy) return;
  if (riskAll || RISK.test(t)) {
    S.qt = today() + 3;
    save(1);
    careOpen();
    return;
  }
  const L = listener();
  if (L) {
    tell(L, t);
    return;
  }
  busy = true;
  note(t);
  const p = grow(t);
  if (t && $('keeptext').checked) p.text = t;
  pre = p;
  draw();
  await flyWords(t, () => {
    const m = $('main').getBoundingClientRect(),
      u = Math.min(m.width / 260, m.height / 300);
    return [m.left + m.width / 2, m.bottom - 88 * u];
  });
  sow(p);
};
/* 手機鍵盤開著的時候，畫面會被推上去、下半部被蓋住。先收鍵盤，等畫面回到原位再繼續（最多等 0.9 秒） */
let tallest = 0;
const viewH = () => window.visualViewport?.height || innerHeight;
function keyboardDown() {
  const w = $('worry'),
    full = tallest,
    open = document.activeElement === w && viewH() < full - 80,
    t0 = performance.now();
  w.blur();
  $('scene').scrollIntoView({ block: 'start', behavior: 'auto' });
  return new Promise(done => {
    let last = '',
      still = 0;
    const look = () => {
      const k = [viewH() | 0, window.visualViewport?.offsetTop | 0, $('scene').getBoundingClientRect().top | 0].join();
      still = k == last ? still + 1 : 0;
      last = k;
      const dt = performance.now() - t0;
      if (dt > 900 || (still > 2 && (!open || viewH() > full - 80))) done();
      else requestAnimationFrame(look);
    };
    look();
  });
}
const tallView = () => (tallest = document.activeElement === $('worry') ? Math.max(tallest, viewH()) : viewH());
addEventListener('resize', tallView);
$('worry').addEventListener('focus', () => (tallest = Math.max(tallest, viewH())));
/* 字從輸入框飛到 aim() 說的地方，輸入框清空 */
async function flyWords(t, aim) {
  await keyboardDown();
  const w = $('worry'),
    [tx, ty] = aim(),
    a = w.getBoundingClientRect(),
    ch = [...t].filter(c => c.trim()).slice(0, 36);
  w.value = '';
  hint();
  if (!calm)
    await Promise.all(
      ch.map((c, i) => {
        const s = document.createElement('span');
        s.className = 'fly';
        s.textContent = c;
        const x = a.left + 16 + (i % 16) * 20,
          y = Math.min(innerHeight - 40, a.top + 12 + ((i / 16) | 0) * 24);
        s.style.left = x + 'px';
        s.style.top = y + 'px';
        document.body.append(s);
        const an = s.animate(
          [
            { transform: 'none', opacity: 1 },
            {
              transform: `translate(${(tx - x) * 0.6 + (Math.random() - 0.5) * 90}px,${ty - y - 120 - Math.random() * 50}px) rotate(${Math.random() * 240 - 120}deg)`,
              opacity: 1,
              offset: 0.6,
              easing: 'ease-in',
            },
            {
              transform: `translate(${tx - x - 8}px,${ty - y - 10}px) rotate(${Math.random() * 360}deg) scale(.3)`,
              opacity: 0.7,
            },
          ],
          { duration: 1050, delay: i * 45, easing: 'ease-out', fill: 'both' },
        );
        return an.finished.then(
          () => {
            s.remove();
            ping(SCALE[(i * 3) % 10] * 0.5, 0.14, 0.5);
          },
          () => s.remove(),
        );
      }),
    );
}
function sow(p) {
  cur = p;
  pre = null;
  busy = false;
  save();
  show();
  if (S.gd === 0) tag();
  $('hold').focus({ preventScroll: true });
}

// 種植：神秘種子、按住澆水、放進櫥窗
/* ---------- 神秘種子與廣告 ---------- */

$('seed').onclick = () => {
  if (busy) return;
  if (S.gs?.length) {
    sow(palSeed(S.gs.shift()));
    return;
  }
  if (!S.seeds) return;
  S.seeds--;
  const left = [];
  for (let i = 0; i < SP.length; i++) for (let v = 0; v < 3; v++) if (!S.book[i + '-' + v]) left.push([i, v]);
  const [sp, v] = left.length ? pick(left) : [(Math.random() * SP.length) | 0, 3];
  sow(born({ sp, v, mys: 1, say: speak(VO[sp].m) }));
};


const chime = () => [5, 7, 9].forEach((n, i) => setTimeout(() => ping(SCALE[n], 0.2, 0.9), i * 90));


/* ---------- 澆水 ---------- */
let on = false,
  last = 0,
  lastDrop = 0,
  lastTap = 0,
  downAt = 0,
  pourN = null;
/* 細細的水聲：盆子越滿，聲音越高一點；放開之後滴兩滴 */
function pourS(v) {
  if (v) {
    if (!ac || pourN) return;
    const t = ac.currentTime,
      n = ac.createBufferSource(),
      b = ac.createBiquadFilter(),
      h = ac.createBiquadFilter(),
      g = gain(0, bus),
      lf = ac.createOscillator(),
      lg = gain(0.022, g.gain);
    n.buffer = noise;
    n.loop = true;
    b.type = 'bandpass';
    b.Q.value = 0.9;
    b.frequency.value = 1250;
    h.type = 'highpass';
    h.frequency.value = 520;
    lf.frequency.value = 6.3;
    lf.connect(lg);
    n.connect(b);
    b.connect(h);
    h.connect(g);
    g.gain.setTargetAtTime(0.1, t, 0.1);
    n.start(t, Math.random() * 2);
    lf.start();
    pourN = { n, b, g, lf, lg };
    return;
  }
  if (!pourN) return;
  const { n, g, lf, lg } = pourN,
    t = ac.currentTime;
  pourN = null;
  lg.gain.setTargetAtTime(0, t, 0.03);
  g.gain.cancelScheduledValues(t);
  g.gain.setTargetAtTime(0, t, 0.06);
  n.stop(t + 0.7);
  lf.stop(t + 0.7);
  if (!mute) [0.16, 0.4].forEach((d, i) => bloop(t + d, 0.05 - i * 0.02, 620 + i * 180, bus));
}
const CANB =
    '<path d="M-18 -4L-52 -18" stroke="#3f63b5" stroke-width="9" stroke-linecap="round"/><path d="M-60 -27L-48 -8" stroke="#3f63b5" stroke-width="8" stroke-linecap="round"/><path d="M14 -14Q44 -22 30 12" fill="none" stroke="#3f63b5" stroke-width="7"/><path d="M-22 -20H22L26 22Q0 30 -26 22z" fill="#5f86de"/><path d="M8 -20H22L26 22Q18 27 8 27z" fill="#4b70c8"/><ellipse cy="-20" rx="22" ry="5" fill="#2f4c91"/>',
  CAN = '<g transform="translate(84 -178) rotate(-24)">' + CANB + '</g>';
function tick(t) {
  if (!on || !cur) return;
  const d = Math.min(60, t - last);
  last = t;
  cur.g = Math.min(1, cur.g + d / 4400);
  $('pl').innerHTML = full(cur, cur.g, true);
  $('fill').style.width = cur.g * 100 + '%';
  if (t - lastTap > 260) {
    lastTap = t;
    tap('tick');
  }
  if (t - lastDrop > 75) {
    lastDrop = t;
    if (pourN) {
      pourN.b.frequency.setTargetAtTime(1250 + cur.g * 1100, ac.currentTime, 0.1);
      if (!mute && Math.random() < 0.34)
        bloop(ac.currentTime + 0.01, 0.026, 430 + cur.g * 420 + Math.random() * 320, bus);
    }
    if (!calm) {
      const c = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
      c.setAttribute('rx', 2.6);
      c.setAttribute('ry', 5);
      c.setAttribute('fill', '#e9fbff');
      $('wet').append(c);
      const x = 34 - Math.random() * 18;
      c.animate(
        [{ transform: `translate(${x}px,-172px)` }, { transform: `translate(${x - 42 + Math.random() * 26}px,-4px)` }],
        { duration: 520, easing: 'ease-in', fill: 'both' },
      ).finished.then(
        () => c.remove(),
        () => {},
      );
    }
    if (Math.random() < 0.5) ping(SCALE[Math.min(9, (cur.g * 7 + Math.random() * 3) | 0)], 0.07, 0.35);
  }
  if (cur.g >= 1) {
    on = false;
    pourS(0);
    if (S.gd === 0) tag(null, 'Answer it, or pop it in the window.');
    tap(cur.soft ? 'light' : 'ok');
    $('hold').classList.remove('on');
    save();
    [0, 2, 4, 7].forEach((n, i) => setTimeout(() => ping(SCALE[n], 0.22, 1.3), i * 110));
    show();
    hop($('pl'));
    $('keep').focus({ preventScroll: true });
    return;
  }
  requestAnimationFrame(tick);
}
function start() {
  if (on || mode() != 'water') return;
  on = true;
  audio();
  pourS(1);
  downAt = performance.now();
  $('hold-t').textContent = 'Let go to stop. No rush.';
  $('hold').classList.add('on');
  $('wet').innerHTML = CAN;
  cur.g = Math.max(cur.g, 0.02);
  last = performance.now();
  requestAnimationFrame(tick);
}
function stop() {
  $('hold').classList.remove('on');
  if (!on) return;
  on = false;
  pourS(0);
  if (performance.now() - downAt < 450 && cur && cur.g < 0.6) {
    $('hold-t').textContent = 'Keep holding, so the water keeps coming.';
    if (!calm)
      $('hold').animate(
        [
          { transform: 'none' },
          { transform: 'scale(.97)' },
          { transform: 'scale(.97)', offset: 0.7 },
          { transform: 'none' },
        ],
        { duration: 900, easing: 'ease-in-out' },
      );
  }
  save();
  const w = $('wet');
  if (w) w.innerHTML = '';
}
for (const el of [$('hold'), $('main')]) {
  el.addEventListener('pointerdown', e => {
    if (mode() == 'water') {
      e.preventDefault();
      start();
    } else if (el == $('main') && mode() == 'bloom') {
      sing(cur);
      hop($('pl'));
    }
  });
  el.addEventListener('contextmenu', e => e.preventDefault());
}
for (const x of ['pointerup', 'pointercancel', 'blur']) addEventListener(x, stop);
$('hold').addEventListener('keydown', e => {
  if (e.key == ' ' || e.key == 'Enter') {
    e.preventDefault();
    start();
  }
});
$('hold').addEventListener('keyup', stop);
const slot = () => {
  const i = S.win.indexOf(null);
  return i >= 0 ? i : S.win.findIndex(x => byId(x)?.demo);
};
function finish() {
  const { g, mys, mute: q, bud, alts, due, k, hush, ...p } = cur,
    pd = potDay();
  if (!mys && !bud) pd.n++;
  p.since = today();
  if (/echo|mash/.test(k)) p.say = speak(FAM[9].s); // 那句回話裡有你寫的字，不留在它身上
  S.plants.push(p);
  S.book[p.sp + '-' + p.v] = 1;
  cur = null;
  gone = null;
  {
    const n = nn();
    n.pl = (n.pl || 0) + 1;
    if (new Date(now()).getDay() == 1) (n.mon ||= {})[today()] = 1;
    (n.sp ||= {})[p.sp] = (n.sp[p.sp] || 0) + 1;
    if (!p.soft) mdHold = 0;
  }
  meet(p);
  if (S.lt == null && !S.mail) S.mail = post();
  if (S.gd === 0) S.gd = 1;
  else if (S.gd === 1 && S.plants.filter(p => !p.demo).length > 3) S.gd = 9;
  return p;
}
function put(p, i) {
  const o = S.win[i],
    f = inWin(p);
  if (f >= 0) S.win[f] = o;
  else if (o) byId(o).since = today();
  S.win[i] = p.id;
  p.since = today();
  save();
  row();
  sing(p);
  hop(cell(p));
  touched = Date.now();
}
$('keep').onclick = () => {
  const n0 = count(),
    i = slot(),
    p = finish(),
    o = i >= 0 ? byId(S.win[i]) : null;
  if (o) o.since = today();
  if (i >= 0) S.win[i] = p.id;
  save();
  show();
  row();
  sing(p);
  const w = WORLD.find(x => x[0] > n0 && x[0] <= count());
  /* 把位子讓出來的先說一聲，不要默默不見 */
  if (o) tag(null, `${o.name} gave its spot to ${p.name} and moved to the garden`);
  else if (w) tag(null, 'Look outside: ' + w[1]);
  else if (S.mail && !S.lt) tag();
  else if (i < 0) tag(null, p.name + 'It lives in the garden now. Tap Garden up top to find it.');
  else tag(p);
  if (i >= 0) hop(cell(p));
  touched = Date.now();
};
$('swapin').onclick = () => {
  const p = finish();
  save();
  show();
  row();
  choose(p);
};
/* 換位置：選一格 */
let taking = 0;
function choose(p) {
  unpop();
  taking = 0;
  moving = p;
  $('grid').classList.add('pick');
  const t = $('tag');
  t.textContent = '';
  const s = document.createElement('span'),
    b = document.createElement('button');
  s.textContent = 'Pick a spot to put ' + p.name + (inWin(p) < 0 ? ' in' : ' in');
  b.textContent = 'Cancel';
  b.onclick = () => {
    unpick();
    tag();
  };
  t.append(s, b);
  $('scene').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
}
function unpick() {
  moving = null;
  taking = 0;
  $('grid').classList.remove('pick');
}
/* 換班：花園裡等最久的，跟櫥窗裡站最久的 */
function shift() {
  if (S.sh === today()) return null;
  const a = garden()
    .filter(longing)
    .sort((x, y) => x.since - y.since)[0];
  if (!a) return null;
  const f = S.win.indexOf(null);
  if (f >= 0) return { a, i: f };
  const o = win()
    .filter(Boolean)
    .sort((x, y) => x.since - y.since)[0];
  return { a, o, i: inWin(o) };
}
function doShift(q) {
  S.sh = today();
  put(q.a, q.i);
  if (meet(q.a)) heart($('grid').children[q.i]);
  const l = q.o ? q.o.name + ': ' + pick(REST) : q.a.name + ' is in place, and looks very pleased';
  tag(null, l);
  setTimeout(() => ping(SCALE[7], 0.2, 0.9), 160);
}
$('share1').onclick = () => share(cur);

// 櫥窗的操作、合奏
/* ---------- 櫥窗、合奏 ---------- */
$('grid').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  const i = +b.dataset.i,
    p = byId(S.win[i]);
  touched = Date.now();
  if (p) tap('tick');
  if (sip == 'w') {
    if (p) water(p, b);
    return;
  }
  if (moving) {
    const m = moving;
    unpick();
    put(m, i);
    if (p && p !== m && inWin(p) < 0) tag(null, p.name + ': ' + pick(REST));
    else tag(m);
    return;
  }
  if (taking) {
    if (p) {
      unpick();
      leave(p);
    } else tag(null, 'Nobody’s there. Pick a plant.');
    return;
  }
  if (!p) {
    tag(null, listener() ? 'Empty spot, saved for whoever comes tomorrow' : 'This spot’s empty. Write a line and someone will move in.');
    return;
  }
  heard = null;
  earId = p.id;
  earUI();
  sing(p);
  hop(b.firstElementChild);
  gone = null;
  if (meet(p)) heart(b);
  tag(p, mutter(p, 1));
};
const hush = () => {
  volume();
  $('snd').setAttribute('aria-pressed', mute);
  $('snd').setAttribute('aria-label', mute ? 'Sound on' : 'Mute');
  for (const b of document.querySelectorAll('.wave'))
    b.setAttribute('d', mute ? 'M14.500 8.500l5 5M19.500 8.500l-5 5' : 'M14.500 8q2 3 0 6M17 5.500q4 5.500 0 11');
  for (const b of document.querySelectorAll('.snd2')) {
    b.setAttribute('aria-label', mute ? 'Sound on' : 'Mute');
    b.setAttribute('aria-pressed', mute);
  }
  earphones();
};
/* 耳機的提示：門口一次、第一次合奏一次，之後只留在設定裡。S.hp　1 門口看過了、2 都說過了 */
const earphones = () => ($('g-hp').hidden = mute || !!S.hp);
$('snd').onclick = () => {
  mute = !mute;
  S.mute = mute;
  save();
  hush();
};
for (const b of document.querySelectorAll('.snd2')) b.onclick = $('snd').onclick;
$('band').onclick = e => {
  const b = e.currentTarget;
  if (sip) {
    sipOff();
    tag();
  }
  if (!playing && !win().some(Boolean)) {
    tag(null, 'There’s no band in the window yet');
    return;
  }
  audio();
  if (!ac) {
    tag(null, 'This browser can’t play sound');
    return;
  }
  playing = !playing;
  if (playing) {
    nn().band = 1;
    save();
  }
  if (playing && mute) {
    mute = false;
    S.mute = mute;
    save();
    hush();
  }
  if (playing) stp = Math.ceil(stp / 16) * 16;
  b.textContent = playing ? 'Stop' : 'Band';
  b.setAttribute('aria-pressed', playing);
  volume();
  touched = Date.now();
  if (playing)
    tag(
      null,
      'Tonight’s band: ' +
        [
          ...new Set(
            win()
              .filter(Boolean)
              .map(p => INST[p.sp].n),
          ),
        ].join(', '),
    );
  else tag();
  if (playing && S.hp !== 2) {
    S.hp = 2;
    save();
    setTimeout(() => {
      if (playing && !document.querySelector('dialog[open]'))
        bubble(pick(win().filter(Boolean)), 'Got headphones? Put them on. The quiet ones are trying hard too.', 1);
    }, 2600);
  }
};

// 單株的頁面
/* ---------- 單株資料 ---------- */
let shown = null;
function detail(p) {
  shown = p;
  meet(p);
  const gv = gifty(p);
  if (gv) givePal(p);
  potRow(p);
  toyRow(p);
  $('pl-pic').innerHTML = E(0, 77, 56, 6, I, 'opacity=".22"') + full(p, 1);
  $('pl-name').value = p.name;
  $('pl-info').textContent =
    SP[p.sp].n +
    ', ' +
    (EN ? VN[p.v].toLowerCase() : VN[p.v]) +
    ' form, plays the ' +
    INST[p.sp].n +
    (p.at ? (EN ? ', planted ' + dateOf(p.at) : ', ' + dateOf(p.at) + '') : p.demo ? ', was here before you' : '') +
    (p.by ? (EN ? ', from ' + p.by : ', ' + p.by + '') : '');
  const h = heard?.id === p.id ? heard : p;
  $('pl-say').textContent = quo(gv ? pick(PALGIVE) : h != p || !longing(p) ? h.say : WANT[p.sp]);
  $('pl-gift').hidden = !gv;
  $('pl-gift').lastElementChild.textContent = `You got ${p.name}’s seed. It’s by the writing box.`;
  $('pl-bh').textContent = p.of ? 'Old friend' : 'Friendship';
  const W = inWin(p) >= 0;
  $('pl-move').textContent = W ? 'To garden' : 'Put in window';
  $('pl-swap').hidden = !W;
  $('pl-walk').hidden = !W;
  $('pl-move').className = W ? '' : 'go';
  (W ? $('pl-sub') : $('pl-act')).prepend($('pl-move'));
  $('pl-dress').hidden = $('pl-pots').hidden && $('pl-toys').hidden;
  $('pl-text').hidden = !p.text;
  $('pl-text').textContent = p.text ? 'On the back: ' + p.text : '';
  talk(p, $('talk2'), $('pl-say'), undefined, h);
  const B = (S.bond[p.sp] ??= { r: 0 }),
    u = (B.r = Math.max(B.r || 0, TELL.filter(x => lv(p) >= x).length));
  save();
  $('pl-day').textContent = dayWord(p);
  unpop();
  $('pl-bond').innerHTML = hearts(p);
  $('pl-bond').setAttribute('aria-label', 'Friendship ' + lv(p) + ' / 6');
  $('pl-st').innerHTML = VO[p.sp].s
    .map((t, i) =>
      i < u ? `<div class="story">${t}</div>` : i == u ? '<div class="story lock">It looks like it has more to say.</div>' : '',
    )
    .join('');
  $('d-plant').showModal();
  $('d-plant').scrollTop = 0;
}
$('pl-name').addEventListener('input', e => {
  const v = e.target.value.trim();
  if (shown && v) {
    shown.name = v;
    save();
    row();
  }
});
$('pl-del').onclick = () => {
  const k = S.plants.indexOf(shown);
  if (k < 0) return;
  const w = inWin(shown);
  gone = [k, shown, w];
  S.plants.splice(k, 1);
  if (w >= 0) S.win[w] = null;
  save();
  row();
  $('d-garden').close();
  $('d-plant').close();
  tag();
};
$('pl-walk').onclick = () => {
  $('d-plant').close();
  leave(shown);
};
$('pl-swap').onclick = () => {
  $('d-plant').close();
  choose(shown);
};
$('pl-move').onclick = () => {
  const p = shown,
    w = inWin(p);
  $('d-plant').close();
  if (w >= 0) {
    S.win[w] = null;
    p.since = today();
    save();
    row();
    tag(null, p.name + ' moved to the garden. It’ll find its own spot.');
    touched = Date.now();
    return;
  }
  $('d-garden').close();
  const i = slot();
  if (i >= 0) {
    put(p, i);
    tag(p);
  } else choose(p);
};

// 花園
/* ---------- 花園 ---------- */
let gk = 'all',
  dryAt = 0;
/* 上方那行話。on：有人在說話、或正在澆水，變成泡泡 */
function gSay(t, on = 1) {
  $('gd-t').textContent = t;
  $('gd-t').classList.toggle('on', !!on);
}
/* 花園的木牌：跟家門口的門牌同一種木頭。住得越多，牌子上的小東西越多（葉子 → 花 → 蝸牛） */
const SIGN_LEAF = 3,
  SIGN_FLOWER = 8,
  SIGN_SNAIL = 15;
function gardenSign(n, news) {
  const s = PLATE[0],
    t = news ? `${news} just moved in!` : n ? `${n} living here` : 'No one yet',
    x = (y, z, w) =>
      `<text y="${y}" font-size="${z}" text-anchor="middle" fill="${s.t}" font-family="Huninn,'PingFang TC','Microsoft JhengHei',sans-serif">${w}</text>`;
  $('g-sign').setAttribute('aria-label', 'Garden, ' + t);
  $('g-sign').innerHTML =
    `<svg viewBox="-62 -37 124 62" aria-hidden="true">` +
    L('M-34 -22L0 -33L34 -22', '#7a4a2a', 2.6) +
    `<circle cy="-33" r="3" fill="#5a3520"/><rect x="-58" y="-23" width="116" height="46" rx="11" fill="${s.e}"/><rect x="-55" y="-20.500" width="110" height="39" rx="8.500" fill="${s.b}"/>` +
    L('M-47 -13H-35M36 -14H47M-48 15.500H-40', '#c4823f', 1.6) +
    x(-1.5, 19, 'Garden') +
    x(14, 12.5, t) +
    (n >= SIGN_LEAF
      ? P('M-55 -14C-66 -17 -64 -30 -52 -31C-48 -23 -49 -16 -55 -14z', '#4bb083') +
        P('M-54 -15C-52 -25 -43 -29 -37 -25C-38 -17 -46 -12 -54 -15z', '#3f9d74')
      : '') +
    (n >= SIGN_FLOWER
      ? `<g transform="translate(53 17)">${[0, 72, 144, 216, 288].map(d => `<circle cy="-5" r="4.400" fill="#ff8fa8" transform="rotate(${d})"/>`).join('')}<circle r="3.600" fill="#ffd460"/></g>`
      : '') +
    (n >= SIGN_SNAIL
      ? `<g transform="translate(36 -23)">${P('M-13 0C-13 -4 -9 -5 -6 -4L10 -4Q14 -4 14 0z', '#ffd9a0')}${L('M-11 -4L-14 -10M-9 -4L-9 -10', '#ffd9a0', 1.8)}<circle cx="4" cy="-6" r="7" fill="#ff9a62"/>${L('M4 -6a2 2 0 1 1 2.500 2a4 4 0 1 1 1 -6', '#c9632f', 1.6)}</g>`
      : '') +
    '</svg>';
}
/* 上次打開之後有新朋友搬進來：木牌晃一下，先說新來幾位，再換回總數。S.gl 上次看到幾位 */
let newsT = 0;
function gardenNews() {
  const n = garden().length,
    d = n - (S.gl ?? n);
  clearTimeout(newsT);
  $('g-sign').classList.remove('swing');
  if (S.gl !== n) {
    S.gl = n;
    save(1);
  }
  if (d < 1) return;
  gardenSign(n, d);
  $('g-sign').offsetWidth;
  $('g-sign').classList.add('swing');
  newsT = setTimeout(() => gardenSign(garden().length), 2800);
}
function beds() {
  const all = garden(),
    w = all.filter(longing),
    L = (gk == 'want' ? w : gk == 'rare' ? all.filter(p => p.v > 1) : all)
      .slice()
      .sort((a, b) => longing(b) - longing(a) || (b.at || 0) - (a.at || 0));
  gardenSign(all.length);
  for (const b of $('g-f').children) {
    b.setAttribute('aria-pressed', b.dataset.k == gk);
    if (b.dataset.k == 'want') b.textContent = 'Wants window ' + w.length;
  }
  gSay(
    !all.length
      ? 'The garden’s still empty. Once the window has nine plants, new ones will move in here.'
      : !L.length
        ? 'Nobody here at the moment.'
        : w.length
          ? 'The ones with a hand up have been out here for three days or more and would like a turn in the window.'
          : 'All doing fine. Tap one to chat or move it.',
    0,
  );
  $('beds').innerHTML = L.map(
    p =>
      `<button data-id="${esc(p.id)}" aria-label="${esc(title(p))}"><svg viewBox="-80 -190 160 206" aria-hidden="true">${E(0, 4, 40, 10, '#8a5a3c')}${body(p, 1)}${p.of ? STAKE : ''}${E(-20, 7, 9, 4, '#a06c48') + E(16, 8, 12, 4, '#a06c48')}${p.wd === today() ? `<g transform="translate(0 -44)">${DEW}</g>` : ''}</svg>${longing(p) ? '<b>Me!</b>' : ''}</button>`,
  ).join('');
  marks();
}
$('open-garden').onclick = () => {
  sipOff();
  gk = 'all';
  const sl = today() + '-' + slotH(),
    rf = wet() && S.rain !== sl && can('g').n < FULL;
  if (rf) {
    S.rain = sl;
    S.can.g = { n: FULL, t: now() };
    save();
  }
  beds();
  canUI();
  if (rf) gSay('It’s raining. The garden can filled itself.');
  dryAt = 0;
  $('d-garden').showModal();
  $('g-sc').scrollTop = 0;
  gardenNews();
};
$('g-f').onclick = e => {
  const b = e.target.closest('button');
  if (b) {
    gk = b.dataset.k;
    beds();
  }
};
const DRYW = ['Out of water? That’s all right. I can wait.', 'The can’s empty. Come back to me once it’s filled up.', 'No water left. I’m not thirsty yet, so let the others go first.'];
$('beds').onclick = e => {
  const b = e.target.closest('[data-id]');
  if (b) {
    const p = byId(b.dataset.id);
    if (sip == 'g') {
      water(p, b);
      return;
    }
    /* 水剛用完又點下一盆：說一聲，不要直接跳去單株的頁面 */
    if (Date.now() - dryAt < 7000 && p.wd !== today()) {
      gSay(p.name + ': ' + pick(DRYW));
      hop(b.querySelector('svg'));
      hop($('can-g'));
      tap('tick');
      return;
    }
    sing(p);
    detail(p);
  }
};
$('can-w').onclick = () => sipOn('w');
$('can-g').onclick = () => sipOn('g');
$('d-garden').addEventListener('close', () => {
  if (sip == 'g') sipOff();
  row();
});
$('d-plant').addEventListener('close', () => {
  if ($('d-garden').open) beds();
});
$('pl-share').onclick = () => {
  $('d-plant').close();
  share(shown);
};

// 交情、澆水壺、池塘裝水、聊天
/* ---------- 碎念、交情、對話 ---------- */
/* ---------- 交情：跟那一株，不是跟整個品種。每種互動一天只算一次 ---------- */
const STEP = [2, 7, 15, 26, 40, 58],
  TELL = [1, 3, 6];
const lv = p => STEP.filter(x => (p.fp || 0) >= x).length,
  part = p => {
    const k = lv(p);
    if (k > 5) return 0;
    const a = k ? STEP[k - 1] : 0;
    return ((p.fp || 0) - a) / (STEP[k] - a);
  };
const cnt = k => ((S.n ||= {})[k] = (S.n[k] || 0) + 1);
/* h 打招呼、c 聊天、d 喝水、w 散步、r 聽你念 */
function care(p, k, n) {
  if (!p) return 0;
  const d = today();
  if (p.cd !== d) {
    p.cd = d;
    p.ck = '';
  }
  if (p.ck.includes(k)) return 0;
  p.ck += k;
  p.fp = (p.fp || 0) + n;
  save();
  return n;
}
const did = (p, k) => p.cd === today() && (p.ck || '').includes(k);
const fresh = p => TELL.filter(x => lv(p) >= x).length > (S.bond[p.sp]?.r || 0);
const meet = p => care(p, 'h', 1);
const hearts = p => {
  const k = lv(p),
    f = part(p),
    H = 'M10 17C-4 8 1 0 6 1Q9 1 10 5Q11 1 14 1C19 0 24 8 10 17z';
  return Array.from(
    { length: 6 },
    (_, i) =>
      `<svg viewBox="0 0 20 18"><path d="${H}" fill="var(--hh)"/>${i < k ? `<path d="${H}" fill="#ff6f61"/>` : i == k && f > 0 ? `<path d="${H}" fill="#ff6f61" style="clip-path:inset(0 ${Math.round((1 - Math.max(0.2, f * 0.85)) * 100)}% 0 0)"/>` : ''}</svg>`,
  ).join('');
};
const dayWord = p => {
  const a = [
    did(p, 'd') && 'had a drink',
    did(p, 'c') && 'had a chat',
    did(p, 'w') && 'went out',
    did(p, 'r') && 'heard you out',
  ].filter(Boolean);
  return a.length ? 'Today: ' + a.join(', ') + '.' : '';
};
/* ---------- 澆水壺：櫥窗和花園各一個，各三份水，四小時補一份 ---------- */
const FULL = 3,
  REFILL = 4 * 36e5;
function can(k) {
  const c = ((S.can ||= {})[k] ||= { n: FULL, t: now() });
  if (c.t > now()) c.t = now();
  const e = Math.floor((now() - c.t) / REFILL);
  if (e > 0) {
    c.n = Math.min(FULL, c.n + e);
    c.t = c.n >= FULL ? now() : c.t + e * REFILL;
  }
  return c;
}
let sip = null;
const SIP = [
    'Glug glug.',
    'Just right. Any more and I’d be swimming.',
    'Got it. Thank you for remembering.',
    'This water’s been sitting in the sun. I can taste it.',
    '(its leaves give a little shiver)',
    'I’ll save some in my roots.',
    'You have a sip too. Cheers.',
    'Nice and cool.',
  ],
  SATED = ['I’m full. Tomorrow.', 'I’ve had today’s. Give it to next door.', 'Any more and I’ll turn into a water lily.'];
const lvlDots = n =>
  `<i class="lvl" aria-hidden="true">${[0, 1, 2].map(i => `<b class="${i < n ? 'y' : ''}"></b>`).join('')}</i>`;
function canUI() {
  for (const k of ['w', 'g']) {
    const b = $('can-' + k),
      n = can(k).n;
    b.innerHTML = 'Water' + lvlDots(n);
    b.setAttribute('aria-label', `Water. Servings left in the can: ${n}.`);
    b.setAttribute('aria-pressed', sip == k);
    b.classList.toggle('dry', !n);
  }
}
const thirsty = k => (k == 'w' ? win().filter(Boolean) : garden()).filter(p => p.wd !== today());
const dryWord = () =>
  S.pour === today() ? 'The can’s empty. It refills slowly.' : 'The can’s empty. It refills slowly, or fill it at the pond.';
function sipOff() {
  if (!sip) return;
  const k = sip;
  sip = null;
  $('grid').classList.remove('sip');
  $('beds').classList.remove('sip');
  canUI();
  if (k == 'g' && $('d-garden').open) beds();
}
function sipOn(k) {
  touched = Date.now();
  if (k == 'w' && !S.gc) {
    S.gc = 1;
    guideUI();
  }
  if (sip == k) {
    sipOff();
    if (k == 'w') tag();
    return;
  }
  const say = t => (k == 'w' ? tag(null, t) : gSay(t));
  if (!can(k).n) {
    say(dryWord());
    hop($('can-' + k));
    return;
  }
  if (!thirsty(k).length) {
    say((k == 'w' ? win().some(Boolean) : garden().length) ? 'Everyone’s had enough for today.' : 'Nobody needs a drink yet.');
    return;
  }
  unpick();
  unpop();
  sip = k;
  canUI();
  marks();
  (k == 'w' ? $('grid') : $('beds')).classList.add('sip');
  if (k == 'g') {
    say('Who’s thirsty? Tap one.');
    return;
  }
  const t = $('tag'),
    a = document.createElement('span'),
    b = document.createElement('button');
  t.textContent = '';
  a.textContent = 'Who’s thirsty? Tap one';
  b.textContent = 'Done';
  b.onclick = () => {
    sipOff();
    tag();
  };
  t.append(a, b);
}
function marks() {
  win().forEach((p, i) => $('grid').children[i]?.classList.toggle('thirst', !!p && p.wd !== today()));
  for (const b of $('beds').children) b.classList.toggle('thirst', byId(b.dataset.id)?.wd !== today());
}
async function water(p, b) {
  const k = sip,
    say = t => (k == 'w' ? bubble(p, t, 1) : gSay(p.name + ': ' + t));
  touched = Date.now();
  if (p.wd === today()) {
    cnt('full');
    save();
    say(pick(SATED));
    sing(p, 0.14);
    return;
  }
  const c = can(k);
  if (!c.n) {
    say(k == 'w' ? dryWord() : pick(DRYW));
    return;
  }
  if (c.n == FULL) c.t = now();
  c.n--;
  p.wd = today();
  cnt('wt');
  p.wn = (p.wn || 0) + 1;
  if (k == 'w' && diagonal()) nn().diag = 1;
  care(p, 'd', 2);
  save();
  canUI();
  marks();
  pourOn(b);
  setTimeout(() => tap('light'), 330);
  audio();
  if (ac && !mute) {
    const t = ac.currentTime + 0.25;
    hiss(t, 0.7, 0.09, 'bandpass', 2100, bus, 0.08);
    for (let i = 0; i < 7; i++) {
      const x = t + i * 0.1,
        o = osc('sine', 520 + Math.random() * 500, x, 0.16, env(x, 0.05, 0.006, 0.1, bus));
      o.frequency.exponentialRampToValueAtTime(1300 + Math.random() * 500, x + 0.08);
    }
  }
  setTimeout(
    () => {
      hop(b.querySelector('svg'));
      heart(b);
      say(pick(SIP));
      sing(p, 0.16);
      if (k == 'w') {
        const s = cell(p);
        if (s) s.outerHTML = mini(p);
      } else b.querySelector('svg')?.insertAdjacentHTML('beforeend', `<g transform="translate(0 -44)">${DEW}</g>`);
    },
    calm ? 0 : 780,
  );
  if (!c.n && k == 'g') dryAt = Date.now();
  if (!c.n || !thirsty(k).length)
    setTimeout(
      () => {
        if (sip != k) return;
        const e = !can(k).n;
        sipOff();
        if (k == 'w') $('tag').textContent = '';
        const t = e ? dryWord() : 'Everyone’s had enough for today.';
        if (k == 'w') {
          const s = document.createElement('span');
          s.textContent = t;
          $('tag').append(s);
        } else gSay(t);
      },
      calm ? 60 : 1500,
    );
}
/* 壺飛過去倒水 */
function pourOn(b) {
  if (calm) return;
  const r = b.getBoundingClientRect(),
    e = document.createElement('div'),
    host = b.closest('dialog') || document.body;
  e.className = 'pour';
  e.innerHTML = `<svg viewBox="6 -224 116 96" aria-hidden="true">${CAN}</svg>`;
  e.style.left = r.left + r.width / 2 - 6 + 'px';
  e.style.top = Math.max(4, r.top - 34) + 'px';
  host.append(e);
  e.animate(
    [
      { transform: 'translate(24px,-22px) rotate(26deg)', opacity: 0 },
      { transform: 'rotate(16deg)', opacity: 1, offset: 0.22 },
      { transform: 'rotate(-6deg)', opacity: 1, offset: 0.4 },
      { transform: 'rotate(-6deg)', opacity: 1, offset: 0.8 },
      { transform: 'translate(18px,-18px) rotate(20deg)', opacity: 0 },
    ],
    { duration: 1250, easing: 'ease-in-out' },
  ).finished.then(
    () => e.remove(),
    () => e.remove(),
  );
  for (let i = 0; i < 9; i++) {
    const d = document.createElement('span');
    d.className = 'dropw';
    d.style.left = r.left + r.width / 2 - 4 + Math.random() * 16 - 8 + 'px';
    d.style.top = Math.max(30, r.top + 8) + 'px';
    host.append(d);
    d.animate(
      [
        { transform: 'none', opacity: 0 },
        { transform: 'translateY(6px)', opacity: 1, offset: 0.15 },
        { transform: `translateY(${r.height * 0.55}px)`, opacity: 0 },
      ],
      { duration: 420, delay: 330 + i * 62, easing: 'ease-in', fill: 'both' },
    ).finished.then(
      () => d.remove(),
      () => d.remove(),
    );
  }
}
/* 今天喝過水的，盆子上會有水珠 */
const DEW = [
  [-30, 30, 1],
  [-22, 44, 0.7],
  [26, 36, 0.9],
  [31, 52, 0.65],
  [4, 8, 0.6],
]
  .map(
    ([x, y, k]) =>
      `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -7C4 -1 5 1 5 3A5 5 0 0 1 -5 3C-5 1 -4 -1 0 -7z" fill="#e9f8ff" stroke="#8fd0ea" stroke-width="1.200"/></g>`,
  )
  .join('');
/* 池塘可以裝水，一天一次 */
const lowCan = () => can('w').n < FULL || can('g').n < FULL;
function dip() {
  if (S.pour === today() || !lowCan()) return null;
  const b = [can('w').n, can('g').n];
  S.pour = today();
  for (const k of ['w', 'g']) S.can[k] = { n: FULL, t: now() };
  save();
  return b;
}
/* 裝水的樣子：壺沉下去、咕嚕咕嚕、提起來，兩個壺的水滴一格一格亮 */
let dipXY = null,
  dipped = 0;
$('w-map').addEventListener('pointerdown', e => (dipXY = [e.clientX, e.clientY]));
const DROP =
  '<svg viewBox="0 0 20 26" aria-hidden="true"><path d="M10 1C16 9 19 13 19 17A9 8.5 0 0 1 1 17C1 13 4 9 10 1z"/></svg>';
function fillUp(b4, g) {
  dipped = 1;
  cnt('pond');
  g.querySelector('.pw')?.remove();
  const o = $('w-say'),
    wait = calm ? 0 : 1500;
  o.innerHTML = `<div class="fills">${['Window can', 'Garden can'].map((n, i) => `<div><small>${n}</small><i aria-hidden="true">${[0, 1, 2].map(j => `<b class="${j < b4[i] ? 'y' : ''}">${DROP}</b>`).join('')}</i></div>`).join('')}</div><span class="tx"></span>`;
  const B = [...o.querySelectorAll('b:not(.y)')],
    T = o.querySelector('.tx');
  T.textContent = 'Glug, glug…';
  B.forEach((b, i) =>
    setTimeout(
      () => {
        b.classList.add('y', 'in');
        ping(SCALE[Math.min(9, 3 + i)], 0.2, 0.7);
        tap('tick');
      },
      wait + i * 170,
    ),
  );
  setTimeout(
    () => {
      T.textContent = 'Both cans are full. Some cloud got in.';
      chime();
      tap('ok');
    },
    wait + B.length * 170 + 160,
  );
  if (calm) return;
  const r = g.getBoundingClientRect(),
    V = $('w-view').getBoundingClientRect(),
    [px, py] = dipXY || [r.left + r.width / 2, r.top + r.height / 2],
    x = Math.max(V.left + 92, Math.min(V.right - 92, px)),
    y = Math.max(r.top + r.height * 0.4, Math.min(r.bottom - r.height * 0.25, py)),
    e = document.createElement('div');
  e.className = 'dipc';
  e.style.left = x - 110 + 'px';
  e.style.top = y - 250 + 'px';
  e.innerHTML = `<svg viewBox="-70 -46 124 84" aria-hidden="true"><defs><clipPath id="gau"><rect x="-15" y="-9" width="15" height="31" rx="5"/></clipPath></defs>${CANB}<rect x="-15" y="-9" width="15" height="31" rx="5" fill="#35549c"/><g clip-path="url(#gau)"><rect class="lv" x="-16" y="-10" width="17" height="33" fill="#c4ecff"/></g></svg>`;
  $('walk').append(e);
  const s = e.firstElementChild,
    lv = e.querySelector('.lv');
  const rip = (d, w) =>
    setTimeout(() => {
      const q = document.createElement('span');
      q.className = 'rip';
      q.style.left = x - w / 2 + 'px';
      q.style.top = y - w * 0.11 + 'px';
      q.style.width = w + 'px';
      q.style.height = w * 0.22 + 'px';
      $('walk').append(q);
      q.animate(
        [
          { transform: 'scale(.35)', opacity: 0.95 },
          { transform: 'scale(1)', opacity: 0 },
        ],
        { duration: 900, easing: 'ease-out', fill: 'both' },
      ).finished.then(
        () => q.remove(),
        () => q.remove(),
      );
    }, d);
  s.animate(
    [
      { transform: 'translate(46px,-120px) rotate(16deg)', opacity: 0, easing: 'cubic-bezier(.3,.6,.4,1)' },
      { transform: 'translate(20px,-74px) rotate(4deg)', opacity: 1, offset: 0.2, easing: 'cubic-bezier(.6,0,.9,.6)' },
      { transform: 'translate(0,26px) rotate(-20deg)', offset: 0.4, easing: 'ease-in-out' },
      { transform: 'translate(0,34px) rotate(-13deg)', offset: 0.52, easing: 'ease-in-out' },
      { transform: 'translate(0,28px) rotate(-18deg)', offset: 0.66, easing: 'cubic-bezier(.3,.7,.4,1)' },
      { transform: 'translate(0,-70px) rotate(5deg)', offset: 0.84 },
      { transform: 'translate(0,-64px) rotate(-3deg)', offset: 0.92 },
      { transform: 'translate(0,-66px) rotate(0)' },
    ],
    { duration: 1900, fill: 'both' },
  );
  lv.animate(
    [
      { transform: 'translateY(34px)' },
      { transform: 'translateY(34px)', offset: 0.4 },
      { transform: 'translateY(2px)', offset: 0.72 },
      { transform: 'translateY(2px)' },
    ],
    { duration: 1900, fill: 'both' },
  );
  setTimeout(() => {
    splashS();
    splash({ getBoundingClientRect: () => ({ left: x - 20, width: 40, top: y - 14, height: 20 }) });
    tap('mid');
  }, 740);
  for (const [d, w] of [
    [720, 120],
    [930, 170],
    [1250, 130],
    [1500, 200],
  ])
    rip(d, w);
  audio();
  if (ac && !mute) for (let i = 0; i < 6; i++) bloop(ac.currentTime + 0.86 + i * 0.09, 0.07, 240 + i * 70, wk);
  setTimeout(() => {
    for (let i = 0; i < 5; i++) {
      const d = document.createElement('span');
      d.className = 'dropw';
      d.style.left = x - 26 + i * 12 + 'px';
      d.style.top = y - 44 + 'px';
      $('walk').append(d);
      d.animate(
        [
          { transform: 'none', opacity: 1 },
          { transform: 'translateY(48px)', opacity: 0 },
        ],
        { duration: 460, delay: i * 70, easing: 'ease-in', fill: 'both' },
      ).finished.then(
        () => d.remove(),
        () => d.remove(),
      );
    }
  }, 1480);
  setTimeout(() => {
    e.style.clipPath = 'none';
    const q = o.getBoundingClientRect();
    e.animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: `translate(${q.left + q.width / 2 - x}px,${q.top - y + 150}px) scale(.3)`, opacity: 0 },
      ],
      { duration: 520, easing: 'cubic-bezier(.5,0,.8,.5)', fill: 'both' },
    ).finished.then(
      () => e.remove(),
      () => e.remove(),
    );
  }, 2050);
}
/* 回到家，壺的三格水再亮一次 */
function homeFull() {
  if (!dipped || zone == 'walk') return;
  dipped = 0;
  canUI();
  const b = $('can-w');
  if (calm) return;
  b.classList.add('fulln');
  tap('light');
  [0, 1, 2].forEach(i => setTimeout(() => ping(SCALE[4 + i], 0.14, 0.6), 120 + i * 130));
  setTimeout(() => b.classList.remove('fulln'), 1500);
}

let touched = 0;
function heart(b) {
  if (calm) return;
  const q = b.getBoundingClientRect(),
    h = document.createElement('span');
  h.className = 'fly';
  h.textContent = '♥';
  h.style.cssText = `left:${q.left + q.width / 2 - 8}px;top:${q.top + 10}px;color:#ff5a4f;font-size:26px`;
  document.body.append(h);
  h.animate(
    [
      { transform: 'none', opacity: 1 },
      { transform: 'translateY(-34px) scale(1.300)', opacity: 0 },
    ],
    { duration: 1100, easing: 'ease-out', fill: 'both' },
  ).finished.then(
    () => h.remove(),
    () => h.remove(),
  );
}

// 說話：平常的碎念、怎麼接你的話、聊天的選項、「我想自己說」那一頁
const CHATTER = [22, 34], // 沒有人動的時候，隔幾秒自言自語一句
  LIKEASK = EN ? 0.74 : 0.62, // 打的字跟它的話題有多像，才當成同一題
  ASKBACK = 0.45, // 接完話以後，反過來問你的機會
  SADTURNS = 4, // 說了傷心的事以後，接下來幾句都輕輕回
  DEEPLV = 3; // 幾顆心以後，會聊比較深的話題

/* ---------- 平常的碎念 ---------- */
let pk = null,
  pn = 0,
  pt = 0;
/* 現在是什麼時候：節日、時段、星期幾。台詞 TIME 和話題 DAYQ 都用這個 */
function nowKeys() {
  const d = new Date(now()),
    h = d.getHours(),
    w = d.getDay(),
    k = (d.getMonth() + 1) * 100 + d.getDate(),
    a = [];
  if (k >= 1220 && k <= 1226) a.push('xmas');
  if (k >= 1227 || k <= 103) a.push('ny');
  if (h >= 23 || h < 5) a.push('late');
  else if (h < 10) a.push('morn');
  else if (h > 10 && h < 14) a.push('noon');
  else if (h > 16 && h < 20) a.push('eve');
  if (w == 1) a.push('mon');
  if (w == 5) a.push('fri');
  if (w == 0 || w == 6) a.push('end');
  return a;
}
function mutter(p, tap) {
  if (tap) {
    const t = Date.now();
    pn = pk === p && t - pt < 1400 ? pn + 1 : 1;
    pk = p;
    pt = t;
    if (pn == 20) {
      nn().poke = 1;
      save();
    }
    if (POKE[pn]) return POKE[pn];
  }
  if (p.soft) return speak(SOFTLY);
  /* 每一類：[常不常說, 句子]。說完的那一類先休息，全部說完才從頭 */
  const from = [
    [5, VO[p.sp].m],
    [2, MURMUR],
    [1.4, skyWords()],
    [1.4, nowKeys().flatMap(k => TIME[k])],
    [0.5, [p.say]],
    ...(p.of ? [[2.5, PAL]] : []),
  ].filter(x => x[1].length);
  if (!from.some(x => unsaid(x[1]).length)) from.forEach(x => putBack(x[1]));
  const a = from.filter(x => unsaid(x[1]).length);
  let r = Math.random() * a.reduce((n, x) => n + x[0], 0);
  return speak((a.find(x => (r -= x[0]) < 0) || a[0])[1]);
}
/* 沒人說話的時候，植物自己碎念 */
let chatGap = 15;
setInterval(() => {
  if (
    S.gd === 0 ||
    mode() != 'idle' ||
    document.hidden ||
    document.querySelector('dialog[open]') ||
    playing ||
    gone ||
    moving ||
    taking ||
    sip ||
    tripping ||
    Date.now() - touched < chatGap * 1e3 ||
    (S.mail && !S.lt)
  )
    return;
  const W = win().filter(Boolean);
  if (!W.length) return;
  $('tag').setAttribute('aria-live', 'off');
  if (!S.mail && !ripe() && shift() && Math.random() < 0.4) tag();
  else {
    const p = pick(W);
    bubble(p, mutter(p), 1);
    hop(cell(p));
    save(1);
  }
  touched = Date.now();
  chatGap = CHATTER[0] + Math.random() * (CHATTER[1] - CHATTER[0]);
  setTimeout(() => $('tag').setAttribute('aria-live', 'polite'), 500);
}, 2000);

/* ---------- 怎麼接你的話：種新的、念給家裡的聽、聊天，都用 answer ---------- */
/* {n} 名字　{s} 品種　{w} 天氣　{h} 幾點　{d} 星期幾 */
function fillIn(s, p) {
  const d = new Date(now()),
    h = d.getHours();
  return s.replace(/\{([nswhd])\}/g, (_, k) =>
    k == 'n'
      ? p.name
      : k == 's'
        ? SP[p.sp].n
        : k == 'w'
          ? night() && wxc == 'sun'
            ? 'a sky full of stars'
            : night() && wxc == 'fair'
              ? 'a quiet, clear night'
              : EN
                ? WN[wxc].toLowerCase()
                : WN[wxc]
          : k == 'h'
            ? EN
              ? d.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true })
              : `${h < 5 ? 'early' : h < 11 ? 'morning' : h < 13 ? 'noon' : h < 18 ? 'afternoon' : 'evening'} ${h % 12 || 12}:${d.getMinutes()}`
            : d.toLocaleDateString(EN ? 'en-GB' : 'zh-TW', { weekday: 'long' }),
  );
}
/* 兩句話有多像（0 到 1）：看相鄰兩個字有多少一樣 */
function alike(a, b) {
  const two = s => {
      const x = s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''),
        o = new Set();
      for (let i = 0; i < x.length - 1; i++) o.add(x.slice(i, i + 2));
      return o;
    },
    x = two(a),
    y = two(b);
  let n = 0;
  for (const q of x) if (y.has(q)) n++;
  return x.size && y.size ? (2 * n) / (x.size + y.size) : 0;
}
/* 這一盆現在能聊的話題 */
const nearQ = () => [...(night() && /sun|fair/.test(wxc) ? [] : [wxc]), ...nowKeys()].flatMap(k => DAYQ[k] || []),
  ownQ = p => [...SQ[p.sp], ...(lv(p) >= DEEPLV ? DEEP : []), ...(p.of ? PALQ : [])];
/* 你打的字，剛好就是它的某一個話題 */
function sameQ(t, p) {
  let best = LIKEASK,
    hit = null;
  if (p && !/[他她牠]|\b(?:he|she|him|her|they)\b/i.test(t))
    for (const x of [...ownQ(p), ...nearQ(), ...TQ.flat()]) {
      const k = alike(t, x[0]);
      if (k > best) {
        best = k;
        hit = x;
      }
    }
  return hit;
}
/* 直接對它說的話 */
function toPlant(t, p, later) {
  const x = SAYS.find(q => LATER.includes(q[0]) == !!later && q[1].test(t));
  if (!x) return null;
  const a = p ? x[2] : x[2].filter(s => !/\{\w\}/.test(s)), // 剛種下的還沒有名字，也不要把時間寫死在它身上
    more = x[0] == 'thanks' && p ? [...a, VO[p.sp].x] : a;
  if (!more.length) return null;
  return { say: speak(more), alts: more, f: 9, li: 0, k: x[0], ...(x[3] ? { tq: x[3] } : {}) };
}
/* 「我想……」：把你想做的事接回去說 */
function wishOf(t) {
  const m = EN
    ? t.match(
        /^i(?:['’]?ve)? (?:really |just |kind ?of |kinda |also )*(?:want to|wanna|decided to|plan to|would love to|['’]?d love to|am going to|['’]?m going to) ([a-z'’ -]{3,34}?)[.! ]*$/i,
      )
    : t.match(
        /^我?(?:真的|好|很|有點|超|突然|其實|最近|一直|今天|明天)*(?:想要?|打算|決定要?)(?![我你他她說太不到起像念])([^，。！？!?,.\s]{2,12})/,
      );
  if (!m) return '';
  let x = m[1].split(/但是|可是|不過|然後|因為| but | because /)[0].trim();
  if (EN)
    x = x.replace(
      /\b(my|me|myself|i)\b/gi,
      w => ({ my: 'your', me: 'you', myself: 'yourself', i: 'you' })[w.toLowerCase()],
    );
  else x = x.replace(/我/g, 'you').replace(/[了啊喔耶啦]$/, '');
  return x.length > 1 ? x : '';
}
/* 傳回：say 回什麼、alts 換一句的時候選哪些、f 主題、li 只負責聽、soft 傷心的、k 認出哪一種、tq 你可以接著說的 */
function answer(t, p) {
  if (SOFT.test(t)) return { say: speak(SOFTLY), soft: 1 };
  const s = toPlant(t, p);
  if (s) return s;
  const own = sameQ(t, p);
  if (own) {
    markSaid(own[0]);
    return { say: own[1], f: 9, li: 0, k: 'own' };
  }
  const z = feel(t);
  if (z) {
    const A = FEEL[z.k](z.u, z.n);
    return { say: speak(A, 1), alts: A, f: 9, li: 1, k: z.k };
  }
  const f = classify(t);
  /* 生活裡的事：同時講到好幾件，先看優先的，再看最明確的那一件 */
  const T = TRIG.map((x, i) => [x, i])
    .filter(([x]) => x[0].test(t) && !x[3]?.no?.test(t))
    .map(([x, i]) => [(x[3]?.up ? 99 : 0) + t.match(x[0])[0].length + i / 1e3, x])
    .sort((a, b) => b[0] - a[0])[0]?.[1];
  if (T) {
    const A = unsaid(T[1]).length || f == 9 ? T[1] : FAM[f].s;
    return { say: speak(A), alts: [...T[1]], f, li: 0, k: 'life', hush: T[3]?.hush, ...(T[2] ? { tq: T[2] } : {}) };
  }
  const l = toPlant(t, p, 1);
  if (l) return l;
  /* 接回去的話裡有你寫的字，只在聊天時用；種下去的那句會留在植物身上，不能有 */
  const w = p && wishOf(t);
  if (w) {
    const A = WISHLINE.map(q => q.replace('{x}', w));
    return { say: speak(A, 1), alts: A, f, li: f == 9 ? 1 : 0, k: 'wish' };
  }
  const q =
    (f == 9 || /你|妳|\byou\b/i.test(t)) &&
    !/不知道|不曉得|沒有?什麼|\b(?:don['’]?t know|no idea)\b/i.test(t) &&
    ASKED.find(x => x[0].test(t));
  if (q) return { say: speak(q[1]), alts: q[1], f: 9, li: 0, k: 'ask', ...(q[2] ? { tq: q[2] } : {}) };
  const li = f == 9 && t.length > 4 ? 1 : 0,
    A = li ? LISTEN : FAM[f].s;
  return { say: speak(A), alts: A, f, li };
}
/* 聊天的時候多做兩件事：傷心的話說完，後面幾句都輕輕的；偶爾反過來問你。c 記著聊到哪裡 */
const MAYASK = [
  'life',
  'own',
  'wish',
  'hi',
  'morning',
  'howru',
  'doing',
  'stay',
  'back',
  'no',
  'yes',
  'dunno',
  'nothing',
  'soso',
];
function reply(p, t, c) {
  const r = answer(t, p),
    asked = c.asked;
  c.asked = 0;
  if (r.soft) c.sad = SADTURNS;
  else if (c.sad > 0) {
    c.sad--;
    r.soft = 1;
    if (!r.k || /^(life|wish|ask|own|yes|no|dont|dunno|nothing|soso|fine|more|why|sigh)$/.test(r.k))
      r.say = speak(SOFTTALK);
  } else {
    if (asked && !r.k) r.say = speak(GOTIT);
    if (
      (!r.k || MAYASK.includes(r.k)) &&
      !r.hush &&
      !/[?？]$/.test(r.say) &&
      Math.random() < (asked ? ASKBACK / 2 : ASKBACK)
    ) {
      r.back = speak([...VO[p.sp].a, ...ASKS]);
      c.asked = 1;
    }
  }
  r.say = fillIn(r.say, p);
  return r;
}

/* ---------- 聊天的選項 ---------- */
const mixUp = a =>
    a
      .map(x => [Math.random(), x])
      .sort((a, b) => a[0] - b[0])
      .map(x => x[1]),
  /* 沒聊過的排前面 */
  newFirst = a => {
    const m = mixUp(a);
    return [...m.filter(x => !wasSaid(x[0])), ...m.filter(x => wasSaid(x[0]))];
  };
/* q 是聊天的主題：平常是它自己，剛聽你念完就是那件事 */
function topicsOf(p, q) {
  if (q.soft) return [mixUp(SOFTC.filter((_, i) => i != SOFTBYE)).map(([q, a]) => [q, pick(a)]), []];
  const about = q !== p || p === cur, // 剛寫完一件事，先聊那件事
    A = about
      ? [...(q.tq ? [q.tq] : []), ...newFirst(q.li ? LQ : TQ[q.f ?? SP[p.sp].tq ?? p.sp >> 1])]
      : newFirst([...nearQ(), ...nearQ(), ...TQ.flat()].filter((x, i, a) => a.indexOf(x) == i));
  if (!about) {
    /* 現在的天氣和時間，常常放第一個 */
    const n = newFirst(nearQ()).find(x => !wasSaid(x[0]));
    if (n && Math.random() < 0.7) A.splice(A.indexOf(n), 1) && A.unshift(n);
  }
  return [A, newFirst(ownQ(p))];
}
const SOFTBYE = 4; // SOFTC 裡「謝謝你」是第幾個，用來結束
function talk(p, box, out, fx, q = p) {
  const said = out.previousElementSibling,
    [A, B] = topicsOf(p, q),
    bye = q.soft ? ['Thank you', pick(SOFTC[SOFTBYE][1])] : ['That’s all, thanks', VO[p.sp].x],
    small = p === cur && innerHeight < 700; // 矮的手機，剛種好的畫面少放一個，按鈕才不會被擠出去
  said.textContent = '';
  let n = 0,
    now3 = [];
  const next = () => ((n + now3.length) % 2 ? B.shift() || A.shift() : A.shift() || B.shift());
  const paint = () => {
    while (now3.length < (n > 1 || small ? 2 : 3)) {
      const x = next();
      if (!x) break;
      if (!q.soft) markSaid(x[0]);
      now3.push(x);
    }
    box.textContent = '';
    const add = (t, f, c) => {
      const b = document.createElement('button');
      b.textContent = t;
      if (c) b.className = c;
      b.onclick = f;
      box.append(b);
    };
    now3.forEach((x, i) =>
      add(x[0], () => {
        now3.splice(i, 1);
        n++;
        say(x);
      }),
    );
    if (n > 1)
      add(bye[0], () => {
        say(bye, 1);
      });
    add('Say it myself', () => openTalk(p, q), 'self');
    if (!n && q.alts?.length > 1)
      add(
        'Say it another way',
        () => {
          q.say = fillIn(speak(q.alts, /echo|mash|laugh|yell|sob|wish/.test(q.k)), p);
          out.textContent = quo(q.say);
          fx?.();
          save();
        },
        'alt',
      );
  };
  const say = (x, end) => {
    if (!end) care(p, 'c', 1);
    said.textContent = 'You: ' + x[0];
    out.textContent = quo(x[1]);
    sing(p, 0.18);
    fx?.();
    if (end) {
      box.innerHTML = '<small>It’s gone back to sunbathing.</small>';
    } else paint();
  };
  paint();
}

/* ---------- 「我想自己說」：自己打字聊天的那一頁 ---------- */
let tkP = null, // 正在跟誰聊
  tkC = {}, // 聊到哪裡
  tkBusy = 0;
const tkD = $('d-talk'),
  tkIn = $('tk-in');
function openTalk(p, q = p) {
  tkP = p;
  tkC = { sad: q.soft ? SADTURNS : 0, asked: 0 };
  tkBusy = 0;
  $('tk-n').textContent = p.name;
  $('tk-pic').innerHTML = E(0, 77, 56, 6, I, 'opacity=".22"') + '<g id="tk-pl"></g>';
  tkFace(q.soft && 'soft');
  tkSay(q.say || p.say);
  $('tk-me').hidden = true;
  tkIn.value = '';
  tkIn.placeholder = `Talk to ${p.name}…`;
  tkSize();
  tkChips(q);
  fitTalk();
  tkD.showModal();
  tkIn.focus({ preventScroll: true });
}
/* 表情跟著聊的事：傷心的時候閉上眼睛聽，好笑和被稱讚的時候笑，平常是它自己的臉 */
const TKFACE = { soft: 4, joke: 1, laugh: 1, love: 1, hug: 1, thanks: 1, back: 1 };
function tkFace(k) {
  const m = TKFACE[k];
  $('tk-pl').innerHTML = full(m == null ? tkP : { ...tkP, face: m }, 1);
}
/* 它說的話；back 是反過來問你的那一句 */
function tkSay(t, back) {
  const o = $('tk-say');
  o.className = '';
  o.textContent = t;
  if (back) {
    const b = document.createElement('b');
    b.textContent = back;
    o.append(b);
  }
}
/* 不知道說什麼的時候：兩個話題可以點 */
function tkChips(q) {
  const [A, B] = topicsOf(tkP, q),
    box = $('tk-t'),
    a = [A.shift(), B.shift() || A.shift()].filter(Boolean);
  box.textContent = '';
  for (const x of a) {
    if (!q.soft) markSaid(x[0]);
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = x[0];
    b.onclick = () => tkSend(x[0], { say: x[1], k: 'own', soft: q.soft });
    box.append(b);
  }
}
function tkSize() {
  tkIn.style.height = 'auto';
  tkIn.style.height = Math.min(tkIn.scrollHeight + 2, 112) + 'px';
}
async function tkSend(t, ready) {
  if (tkBusy) return;
  const p = tkP,
    hit = riskAll || RISK.test(t);
  if (hit) {
    S.qt = today() + 3;
    tkIn.value = '';
    tkSize();
    $('tk-me').hidden = true;
    tkC.sad = SADTURNS;
    tkFace('soft');
    tkSay('I’m here. Have a look at these numbers. You can call, or send a text.');
    save(1);
    careOpen();
    return;
  }
  tkBusy = 1;
  if (!ready) note(t, 1);
  const r = ready || reply(p, t, tkC);
  if (ready) tkC.asked = 0;
  tkIn.value = '';
  tkSize();
  const me = $('tk-me');
  me.textContent = t;
  me.className = '';
  me.hidden = false;
  care(p, 'c', 1);
  await tkFly(t);
  if (tkP !== p || !tkD.open) return (tkBusy = 0);
  me.className = 'in';
  $('tk-say').className = 'wait';
  $('tk-say').innerHTML = '<i></i><i></i><i></i>';
  const pl = $('tk-pl');
  if (!calm)
    pl.animate([{ transform: 'none' }, { transform: 'rotate(5deg) translateY(2px)' }], {
      duration: 320,
      easing: 'ease-out',
      fill: 'forwards',
    });
  await new Promise(f => setTimeout(f, calm ? 200 : 520 + Math.min(700, r.say.length * 14)));
  tkBusy = 0;
  if (tkP !== p || !tkD.open) return;
  pl.getAnimations().forEach(a => a.cancel());
  tkFace(r.soft ? 'soft' : r.k);
  tkSay(r.say, r.back);
  sing(p, r.soft ? 0.12 : 0.2);
  tap('light');
  if (!r.soft) hop(pl);
  tkChips(r);
  save();
}
/* 字從你這邊飛進它的土裡 */
function tkFly(t) {
  if (calm) return;
  const a = $('tk-me').getBoundingClientRect(),
    b = $('tk-pic').getBoundingClientRect(),
    u = Math.min(b.width / 260, b.height / 292),
    tx = b.left + b.width / 2,
    ty = b.bottom - 80 * u;
  return Promise.all(
    [...t]
      .filter(c => c.trim())
      .slice(0, 18)
      .map((c, i) => {
        const s = document.createElement('span'),
          x = a.left + 14 + ((i * 15) % Math.max(20, a.width - 28)),
          y = a.top + 8;
        s.className = 'fly';
        s.textContent = c;
        s.style.cssText = `left:${x}px;top:${y}px`;
        tkD.append(s);
        return s
          .animate(
            [
              { transform: 'none', opacity: 1 },
              {
                transform: `translate(${(tx - x) * 0.55}px,${ty - y - 60 - Math.random() * 40}px) rotate(${Math.random() * 120 - 60}deg)`,
                opacity: 1,
                offset: 0.6,
                easing: 'ease-in',
              },
              { transform: `translate(${tx - x - 8}px,${ty - y - 8}px) scale(.3)`, opacity: 0.6 },
            ],
            { duration: 620, delay: i * 22, easing: 'ease-out', fill: 'both' },
          )
          .finished.then(
            () => s.remove(),
            () => s.remove(),
          );
      }),
  );
}
$('tk-f').addEventListener('submit', e => {
  e.preventDefault();
  const t = tkIn.value.trim();
  tkIn.focus({ preventScroll: true });
  if (t) tkSend(t);
});
/* 按「說」的時候不要讓鍵盤收起來 */
for (const b of [$('tk-go'), $('tk-t')])
  b.addEventListener('pointerdown', e => {
    if (document.activeElement === tkIn) e.preventDefault();
  });
tkIn.addEventListener('input', () => {
  const a = [...tkIn.value];
  if (a.length > MAXC) {
    if (RISK.test(tkIn.value)) riskAll = 1;
    tkIn.value = a.slice(0, MAXC).join('');
    tkSay(`Too long. I can only take in ${MAXC} characters at a time. The rest didn’t make it.`);
  }
  tkSize();
});
/* 注音和拼音選字的時候也會按 Enter，那一下不能送出 */
tkIn.addEventListener('keydown', e => {
  if (e.key != 'Enter' || e.shiftKey || e.isComposing || e.keyCode == 229) return;
  e.preventDefault();
  $('tk-f').requestSubmit();
});
/* 鍵盤打開的時候，這一頁縮到鍵盤上面，植物還是看得到 */
function fitTalk() {
  const v = window.visualViewport,
    h = v?.height || innerHeight;
  tkD.style.setProperty('--vh', h + 'px');
  tkD.style.setProperty('--vt', (v?.offsetTop || 0) + 'px');
  tkD.classList.toggle('low', h < 560);
  tkD.classList.toggle('tiny', h < 400);
}
for (const e of ['resize', 'scroll']) window.visualViewport?.addEventListener(e, () => tkD.open && fitTalk());
tkD.addEventListener('close', () => {
  tkIn.blur();
  riskAll = 0;
  tkP = null;
});

// 一天能種幾盆新的、種滿之後念給家裡的盆栽聽
/* 寫字永遠不限制，限制的是「新的盆栽」。神秘種子和花苞不算在內，第一天也不限。
   S.np　d0 開始玩的那天（0 表示更早）、d 哪一天、n 那天種了幾盆、t 那天念了幾次 */
const DAYPOT = 5;
const potDay = () => {
  const q = (S.np ||= { d0: S.n?.pl || S.plants.some(p => !p.demo) ? 0 : today() });
  if (q.d !== today()) Object.assign(q, { d: today(), n: 0, t: 0 });
  return q;
};
let earId = null,
  heard = null;
/* 誰來聽：最後點的那一盆 → 今天還沒聽過的 → 輪流。還能種新的就回傳 null */
function listener() {
  const q = S.np;
  if (!q || q.d !== today() || q.n < DAYPOT || q.d0 === today()) return null;
  const own = win().filter(Boolean),
    a = own.length ? own : garden();
  return a.find(p => p.id === earId) || a.find(p => !did(p, 'r')) || a[q.t % a.length] || null;
}
function earUI() {
  const p = listener();
  $('plant').textContent = p ? `Tell ${p.name}` : 'Plant it';
  $('tell-t').hidden = !p;
  document.body.classList.toggle('telling', !!p);
}
const QUIET = ['You don’t have to say it. I’ll sit here.', 'Okay. Let’s be quiet for a bit.', 'Mm. I heard you not saying it.'];
async function tell(p, t) {
  busy = true;
  note(t);
  unpop();
  const b = cell(p)?.parentNode || $('open-garden'),
    h = t ? answer(t, p) : { say: speak(QUIET) };
  h.say = fillIn(h.say, p);
  await flyWords(t, () => {
    const r = b.getBoundingClientRect();
    return [r.left + r.width / 2, r.top + r.height * 0.55];
  });
  busy = false;
  potDay().t++;
  heard = { id: p.id, ...h };
  if (care(p, 'r', 2)) heart(b);
  touched = Date.now();
  save();
  tap('light');
  sing(p, h.soft ? 0.14 : 0.22);
  if (!h.soft) hop(b.firstElementChild);
  tag(p, h.say);
  earUI();
}

// 老朋友：交情滿了以後的種子、小愛心牌、只跟老朋友說的話
/* p.of=1 已經是老朋友，種子給過了。S.gs 是還沒種下的種子，記著是誰給的。
   長出來的：p.by 誰給的；p.kid=1 是它的小孩，跟著交情慢慢長大 */
const gifty = p => !!p && !p.of && lv(p) > 5;
const PALGIVE = ['This is for you. I grew it myself.', 'I’ve been saving this for ages. Here.', 'Hold out your hand. …Don’t say thank you, I’ll get shy.'];
/* 平常碎念的時候，偶爾說的 */
const PAL = [
  'Have you eaten today? Don’t answer. Just go and eat.',
  'We’re close enough now to stare into space together.',
  'You don’t have to be funny every time.',
  'It’s fine to be late. I’m not going anywhere.',
  'Drink some water. I mean it this time.',
  'You’ve been holding on for ages. You can stop here for today.',
  'Being quiet still counts as coming.',
  'No need to bring anything. Just bring yourself.',
  'Here’s a secret: when no one’s around, I practise being taller.',
  'I was a bit scared of you at first. Now I’m only scared you’ll forget to sleep.',
  'I’ve kept a patch of soil for your worries. It’s always there.',
  'Next door asked who you are. I said, one of us.',
];
/* 接著聊的時候，多出來的話題 */
const PALQ = [
  ['How long have we known each other?', 'Long enough that I can tell when you’re pretending to be fine.'],
  ['How have you been?', 'Good. A bit better now you’ve asked.'],
  ['What do you do when I’m not here?', 'Grow leaves, catch the sun, save your seat.'],
  ['Thanks for always being here', 'I’m a pot plant. Being here is what I do best.'],
  ['Have you changed?', 'A bit taller. A bit chattier. Both your fault.'],
  ['Tell me something I don’t know', 'The first time you came, I bet next door you’d be back. I won a leaf.'],
  ['Sometimes I don’t know what to say', 'Between us, that’s called a rest.'],
  ['Will you always be my friend?', 'Yes. I’ve got no legs, I couldn’t run if I tried. …Joking. I wouldn’t if I had them.'],
];
function givePal(p) {
  p.of = 1;
  const { name: n, sp, v, se, seed, pot, old, c } = p;
  (S.gs ||= []).push({ n, sp, v, se, seed, pot, old, c });
  save();
  seedUI();
  row();
  setTimeout(() => {
    chime();
    tap('ok');
  }, 350);
}
function seedUI() {
  const q = S.gs?.[0];
  $('seed').hidden = !q && !S.seeds;
  $('seed').textContent = q ? `${q.n}’s seed` : 'Mystery seed ×' + S.seeds;
}
/* 老朋友給的種子會長出誰。種下去的時候才決定：
   1 同品種還沒收集到的樣子（稀有排最後）→ 2 介紹朋友：別的品種還缺的 → 3 全部收滿了：它的小孩 */
function palSeed(q) {
  const lack = s => [0, 1, 2, 3].filter(v => !S.book[s + '-' + v]),
    one = s => {
      const a = lack(s),
        c = a.filter(v => v < 3);
      return c.length ? pick(c) : a[0];
    },
    n = q.n,
    o = { by: n, mys: 1 };
  if (lack(q.sp).length)
    return born({
      ...o,
      sp: q.sp,
      v: one(q.sp),
      say: pick([`${n} says you’re missing one of me.`, `${n} sent me. It says you listen first and water second.`]),
    });
  const all = [...SP.keys()].filter(s => lack(s).length);
  if (all.length) {
    const pals = Object.keys(PAIR)
        .map(k => k.split('-').map(Number))
        .filter(k => k.includes(q.sp))
        .flat(),
      fresh4 = all.filter(s => lack(s).length > 3),
      near = a => a.filter(s => pals.includes(s)),
      sp = pick([near(fresh4), fresh4, near(all), all].find(a => a.length));
    return born({
      ...o,
      sp,
      v: one(sp),
      say: pick([`${n} told me to come. It says it’s good here.`, `${n} says someone here listens to plants. Really?`]),
    });
  }
  const k = 'Little ',
    { sp, v, se, seed, pot, old, c } = q;
  return born({
    ...o,
    sp,
    v,
    se,
    seed,
    kid: 1,
    ...(pot ? { pot } : {}),
    ...(old ? { old, c } : {}),
    name: n.startsWith(k) ? pick(NICK) : [...(k + n)].slice(0, 16).join(''),
    say: pick([`I’m ${n}’s kid. It says there’s a good listener in this house.`, `${n} says I look just like it. I think I’m cuter.`]),
  });
}

// 散步：六個地方、可以摸的東西、地圖
/* ---------- 散步：窗外可以走進去 ---------- */
const AREA = [
  ['house', 0],
  ['woods', 560],
  ['pond', 1090],
  ['market', 1590],
  ['station', 1850],
  ['beach', 2370],
];
const HELLO = [
  'There’s a little house up ahead. Come on, I’m with you.',
  'The light in the woods is in bits. Careful not to step on it.',
  'I smell water.',
  'It’s a market! With one stall, but still.',
  'This is the station. Nobody seems to be in a hurry.',
  'It’s the sea. …Wow.',
];
/* 每樣東西：nm 名稱、a 動作、l 平常說的、n 晚上說的 */
const OB = {
  mail: { nm: 'letterbox', a: 'wob', l: ['The letterbox is empty, except for a little of yesterday’s sun.'], n: ['Letterboxes snore at night. Keep it down.'] },
  house: {
    nm: 'house',
    a: 'hop',
    l: ['The door’s open. Nobody’s in, but the tea’s still warm.', 'The curtain moved. It was the wind. Probably.'],
    n: ['The light’s on, as if it’s waiting for someone.'],
  },
  cat: {
    nm: 'the rooftop cat',
    a: 'jump',
    l: ['The cat’s asleep. Its tail is awake.', 'It looked at you once and put you on a list.', 'It rolled over and wished you a good afternoon with its back.'],
    n: ['The cat’s sitting in front of the moon, pretending to be a silhouette.'],
  },
  laundry: {
    nm: 'washing line',
    a: 'swing',
    l: ['A sheet, a shirt and one sock, queuing up for sun.', 'The wind filled the shirt until it looked like someone waving.'],
    n: ['Nobody brought the washing in. It’s moonbathing.'],
  },
  well: { nm: 'well', a: 'wob', l: ['You say: “Hello.”', 'The well says: “Hello.”'], n: ['There are stars in the well. Not many. Seven.'] },
  owl: {
    nm: 'hollow tree',
    a: 'wob',
    l: ['Someone’s breathing inside the hollow. Very steadily.', 'There’s a note on the door: “Day shift is resting”.'],
    n: ['“Hoo, hoo.” It says that means hello.'],
  },
  squi: {
    nm: 'the squirrel',
    a: 'run',
    l: ['The squirrel saw you and pretended to be a twig.', 'It ran to the other side and pretended again.'],
    n: ['The squirrel’s asleep. Its tail is its duvet.'],
  },
  swing: {
    nm: 'swing',
    a: 'big',
    l: ['You gave it a gentle push.', 'Higher this time. All the leaves are watching.'],
    n: ['Nobody’s on it. It’s swinging by itself. Practising, it says.'],
  },
  ring: {
    nm: 'mushroom ring',
    a: 'hop',
    l: ['The mushrooms are in a circle, as if in a meeting.', 'You came closer, and they went quiet.'],
    n: ['They were dancing. You looked, and they stopped.', 'You turned away, and heard them start again.'],
  },
  stump: {
    nm: 'tree stump',
    a: 'wob',
    l: ['The stump says it used to be very tall. It’s better at chatting now.', 'You lost count of the rings halfway. It says that’s fine.'],
    n: ['The stump is thinking about the old stars. They were closer.'],
  },
  frog: {
    nm: 'the frog',
    a: 'jump',
    l: ['The frog says: “Ribbit.” The formal kind.', 'You say “ribbit” as well. It nods.'],
    n: ['Night is choir practice. It sings bass.', 'It says someone was out of tune today, but it won’t say who.'],
  },
  pond: {
    nm: 'water',
    a: 'wave',
    l: ['There’s a cloud on the water, on loan from the sky.', 'You dropped a pebble in, and the cloud got wrinkles.'],
    n: ['The moon’s washing its face in the water.'],
  },
  boat: { nm: 'little boat', a: 'swing', l: ['The boat’s tied very loosely. It says it doesn’t really want to leave.'], n: ['The boat’s asleep. The water is patting its back.'] },
  reed: {
    nm: 'reeds',
    a: 'swing',
    l: ['The reeds go shh, shh, shh. They’re gossiping about the wind.', 'You parted the reeds. Behind them: more reeds.'],
    n: ['The fireflies blink on and off, like ticks on your list.'],
  },
  duck: {
    nm: 'the duck',
    a: 'slide',
    l: ['The duck swam over, looked at you, and swam back.', 'Very relaxed on top. Very busy feet underneath.'],
    n: ['The duck has tucked its head in. Please call again tomorrow.'],
  },
  bus: {
    nm: 'bus stop',
    a: 'wob',
    l: ['The sign says: next bus, when you’re ready.', 'The timetable got rained on. Every bus now comes at “roughly”.'],
    n: ['The last bus has gone. The stop says, then walk home slowly.'],
  },
  bench: { nm: 'bench', a: 'hop', l: ['You sit down. The bench says: “No rush.”'], n: ['There’s dew on the bench. It’ll keep your outline.'] },
  vend: {
    nm: 'vending machine',
    a: 'wob',
    l: ['You put in a leaf. It took it.', 'A button lit up. It says: “Go on, press it again.”'],
    n: ['At midnight a vending machine is the brightest study in the world.', 'Hmmm. It’s humming a tune. The tune has one note.'],
  },
  phone: {
    nm: 'phone box',
    a: 'hop',
    l: ['You pick up the receiver. It’s the sound of the sea.', 'There’s a biscuit in the coin slot.'],
    n: ['Someone has drawn a smiley on the glass with a finger.'],
  },
  board: { nm: 'Notice board', a: 'wob', l: [], n: [] },
  stall: { nm: 'Tanuki’s Stall', a: 'hop', l: [], n: [] },
  window: { nm: 'window opposite', a: 'hop', l: [], n: [] },
  light: {
    nm: 'lighthouse',
    a: 'hop',
    l: ['The lighthouse is catching up on sleep. There’s an eye mask on the door.', 'You counted the steps. Two hundred and seven, one of which was a shadow.'],
    n: ['When the light comes round, for one second the whole world can see you.'],
  },
  shell: {
    nm: 'shell',
    a: 'wob',
    l: ['You hold the shell close to your ear.', 'There’s a sea inside, and a bit of sand turning over in its sleep.'],
    n: ['The shell says the sea is lower-pitched at night.'],
  },
  bottle: {
    nm: 'faraway bottle',
    a: 'slide',
    l: ['There’s a bottle bobbing, a long way out.', 'It nearly made it, then the waves called it back.'],
    n: ['The bottle’s asleep in the moonlight, drifting very slowly.'],
  },
  whale: {
    nm: 'small island',
    a: 'jump',
    l: ['There’s a small island in the sea.', 'The island squirted some water.'],
    n: ['The island’s eyes are closed. So islands dream too.'],
  },
};
/* [地點, 條件, 名稱, 說明, 提示, 圖] 條件：數字＝點第幾下，n＝晚上，u＝傍晚，l＝收過三封信 */
const O = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const ITEM = [
  [
    'mail',
    2,
    'Postcard to the wrong address',
    'It says: “The weather’s lovely here. Hope yours is too.” It may as well be for you.',
    'The letterbox only admits it if you look twice.',
    '<rect x="5" y="10" width="30" height="21" rx="3" fill="#fff"/><rect x="8" y="13" width="13" height="15" rx="2" fill="#7ccbdc"/>' +
      P('M8 28l5 -7l8 7z', '#4bb083') +
      '<rect x="28" y="13" width="5" height="6" fill="#ff6f61"/>' +
      L('M24 23h8M24 27h6', '#c9b8d4', 2),
  ],
  [
    'house',
    'u',
    'Smell of dinner',
    'It smells like someone’s waiting for you to come home.',
    'Go and sniff the house at dusk.',
    P('M7 21H33Q32 34 20 34Q8 34 7 21z', '#ff8f6b') +
      E(20, 21, 13, 3.5, '#fff3bd') +
      L('M14 15q-4 -4 0 -8M21 15q-4 -4 0 -9M28 15q-4 -4 0 -8', '#c9b8d4', 2.4),
  ],
  [
    'cat',
    'n',
    'One cat whisker',
    'The cat says it’s a loan. You asked when it wants it back, and it left.',
    'The one on the roof is easier to talk to after dark.',
    L('M6 30Q22 28 34 8', I, 2.6) + O(6, 30, 2.4, I),
  ],
  [
    'laundry',
    3,
    'Single sock',
    'The other one went travelling. This one stayed to mind the house.',
    'Give the washing line a few more gusts. Something will fall.',
    P('M14 5H27V20L33 27Q35 34 27 34H21Q15 33 14 26z', '#8f8df0') +
      '<rect x="13" y="5" width="15" height="6" rx="2" fill="#fff"/>',
  ],
  [
    'well',
    3,
    'One echo',
    'Say good morning to it. Three seconds later, it says good morning.',
    'Shout into the well a few times. See who gets shy first.',
    O(20, 20, 5, '#5f79c9') +
      L('M12 12a11 11 0 0 0 0 16M28 12a11 11 0 0 1 0 16M7 7a18 18 0 0 0 0 26M33 7a18 18 0 0 1 0 26', '#8fb4ff', 2.6),
  ],
  [
    'owl',
    'n',
    'Owl feather',
    'It says staying up late is its job, not yours.',
    'There’s a hollow tree that sleeps all day.',
    P('M9 33C6 18 16 6 32 5C32 20 22 32 9 33z', '#b98a5e') + L('M7 36L28 10M14 26h8M19 20h7', '#7d5636', 2),
  ],
  [
    'squi',
    3,
    'The acorn buried who knows where',
    'The squirrel looked for it all autumn, and it was in your pocket. Don’t tell it yet.',
    'Keep following the busy one. It drops things.',
    P('M10 18H30Q30 32 20 36Q10 32 10 18z', '#d99a55') +
      P('M7 18Q8 8 20 8Q32 8 33 18z', '#8a5a3c') +
      L('M20 8V4', '#8a5a3c', 3),
  ],
  [
    'swing',
    3,
    'A short piece of wind',
    'Just enough to dry one tear, or one shirt.',
    'Push the swing higher. A bit higher.',
    L('M5 15H24Q31 15 30 9Q27 4 23 8M5 22H32Q38 23 35 29Q31 32 28 28M5 29H19', '#6fb4d8', 3),
  ],
  [
    'ring',
    3,
    'Very small footprint',
    'Left foot. The right one’s probably still dancing.',
    'If mushrooms are in a circle, there’s a reason.',
    E(18, 14, 7, 9, '#a06f48') + E(20, 31, 5, 5, '#a06f48'),
  ],
  [
    'stump',
    'u',
    'Tree-ring record',
    'One ring, one year. There’s a scratch in the middle. It rained a lot that year.',
    'When the evening sun comes in low, the stump sings.',
    O(20, 20, 16, '#b9825a') +
      '<g fill="none" stroke="#8a5a3c" stroke-width="1.800"><circle cx="20" cy="20" r="12"/><circle cx="20" cy="20" r="8"/></g>' +
      O(20, 20, 4, '#ffe27a'),
  ],
  [
    'frog',
    3,
    'The frog’s umbrella',
    'A lotus leaf. It says it once lent it to a mushroom.',
    'Be patient when you greet the frog. It’s very polite.',
    P('M20 20L34 14A16 14 0 1 0 35 22z', '#4bb083') + L('M20 20L22 37M20 20L9 13M20 20L8 25M20 20L20 7', '#2f8a63', 2),
  ],
  [
    'pond',
    'n',
    'A spoonful of moon',
    'Carry it carefully. One wobble and it’s a lake.',
    'At night the pond has something extra in it.',
    L('M24 22L35 35', '#b9b2c4', 4) + E(17, 16, 12, 9, '#d9d3e6') + E(17, 16, 9, 6.5, '#ffe27a'),
  ],
  [
    'boat',
    2,
    'An oar marked “borrow me”',
    'There’s only one, so you go slowly in circles. Perfect if you’re not going anywhere.',
    'There’s something in the boat. Look again.',
    L('M10 34L25 14', '#a06f48', 4) + P('M22 17C20 8 28 3 34 5C36 12 32 20 25 20z', '#d99a55'),
  ],
  [
    'reed',
    'n',
    'A bottle of borrowed light',
    'The fireflies want it back before dawn. They say that every day.',
    'The reeds, after dark.',
    '<rect x="10" y="12" width="20" height="24" rx="6" fill="#bfe3ee"/><rect x="12" y="6" width="16" height="7" rx="2" fill="#a06f48"/>' +
      O(17, 21, 3, '#ffd23f') +
      O(24, 27, 3, '#ffd23f') +
      O(22, 18, 2, '#ffd23f'),
  ],
  [
    'duck',
    3,
    'The duck’s to-do list',
    '1. Swim. 2. Look relaxed. 3. Don’t stop the feet.',
    'That duck always seems to have something on.',
    '<rect x="8" y="5" width="24" height="31" rx="3" fill="#fff"/>' +
      L('M18 13h9M18 21h9M18 29h7', '#c9b8d4', 2.2) +
      L('M11 13l2 2l3 -4M11 21l2 2l3 -4', '#ff8f3f', 2.2),
  ],
  [
    'vend',
    3,
    'A drink of unknown flavour',
    'It tastes like the afternoon when school finished early.',
    'Press the vending machine a few more times. It’s a bit shy.',
    '<rect x="12" y="6" width="16" height="29" rx="4" fill="#ff8b7b"/>' +
      E(20, 7, 7, 2, '#d9d3e6') +
      '<text x="20" y="26" font-size="15" fill="#fff" text-anchor="middle" font-family="sans-serif">?</text>',
  ],
  [
    'bus',
    'u',
    'A ticket to nowhere',
    'On the back it says: ride until you want to get off.',
    'The last bus comes when the sun’s about to set.',
    P('M4 12H36V17A3 3 0 0 0 36 23V28H4V23A3 3 0 0 0 4 17z', '#ffd460') +
      L('M26 14v13', '#c96d45', 1.8, 'stroke-dasharray="2 3"') +
      L('M9 18h11M9 23h7', I, 2),
  ],
  [
    'phone',
    'n',
    'A call nobody hung up',
    'No one’s speaking on the other end, but you know they’re listening.',
    'After dark, the phone box rings.',
    P('M6 14C6 6 34 6 34 14V19H26V14Q20 12 14 14V19H6z', '#e8505b') + L('M14 22q6 4 0 8t6 6', '#e8505b', 2.6),
  ],
  [
    'bench',
    2,
    'Warmth from somebody sitting',
    'Just right. It isn’t from the sun.',
    'Sit down for a bit. And a bit longer.',
    O(20, 20, 14, '#ffd9b0') + O(20, 20, 9, '#ffb27a') + O(20, 20, 4, '#ff8b5c'),
  ],
  [
    'light',
    'n',
    'A short length of lighthouse beam',
    'Keep it in your pocket and you’ll never stub your toe at night.',
    'Lighthouses don’t work days.',
    P('M6 20L36 8V32z', '#ffe27a') + O(7, 20, 5, '#fff3b8'),
  ],
  [
    'shell',
    3,
    'Shell with the sea in it',
    'It sounds like someone saying: it’s all right, it’s all right, it’s all right.',
    'Hold the shell to your ear. Listen a few times.',
    P('M20 34C4 30 2 14 12 8Q20 3 28 8C38 14 36 30 20 34z', '#ffb3c4') +
      L('M20 32V9M20 32L11 12M20 32L29 12M20 32L6 19M20 32L34 19', '#e8809a', 1.8),
  ],
  [
    'bottle',
    'u',
    'Message in a bottle',
    '“To whoever finds this: please go to bed early tonight.”',
    'At low tide around dusk, something drifts in.',
    '<g transform="rotate(38 20 20)"><rect x="12" y="13" width="16" height="25" rx="5" fill="#a9dcc4"/><rect x="16" y="4" width="8" height="10" fill="#a9dcc4"/><rect x="16" y="1" width="8" height="5" fill="#a06f48"/><rect x="16" y="18" width="8" height="15" fill="#fff8e4"/></g>',
  ],
  [
    'whale',
    3,
    'A whale’s burp',
    'One very big bubble, with a small cloud inside.',
    'Say hello to that little island a few more times.',
    O(20, 20, 15, '#bfe3f5') +
      P('M11 25q0 -5 5 -5q2 -5 7 -3q6 -1 6 4q3 4 -1 4z', '#fff') +
      E(13, 12, 4, 2.4, '#fff', 'transform="rotate(-40 13 12)"'),
  ],
  [
    'window',
    'l',
    'A wave from across the way',
    'So that’s what the one behind the window looks like.',
    'After three letters, go and find the window they came from.',
    '<rect x="5" y="5" width="30" height="30" rx="4" fill="#ffd460"/>' +
      L('M20 6V34M6 20H34', '#c96d45', 2.6) +
      P('M13 26H27L25 35H15z', '#5f79c9'),
  ],
];
/* 帶對植物，會遇到隱藏的事 */
const MEET = {
  'frog-17': 'The umbrella mushroom froze. So did the frog. “…It’s you.” “You’ve grown.” They didn’t say anything else. They leaned together and waited for rain.',
  'cat-14': 'The cat-tail grass pretended not to see the rooftop cat. The rooftop cat pretended not to see it. They kept that up all afternoon.',
  'pond-16': 'The rain-cloud grass looked at the cloud in the water and whispered: “That one looks like me.” It rained a single drop, and the cloud in the water smiled.',
  'phone-2': 'The left-on-read grass picked up the receiver and was silent for a long time. Then it said “me too”, hung up, and went red all over.',
  'light-13': 'The wishing star blinked twice. The lighthouse blinked twice. It turns out they’ve known each other for ages. There was just a whole sea in between.',
  'well-15': 'The bunny succulent hung its ears into the well and listened for a long time. “The one down there says they were a tiny bit happy today too.”',
  'stump-19': 'The stone and the stump looked at each other. …. …. The sky changed colour. The stone said: “Lovely chat.”',
  'vend-1': 'The overtime coffee looked at the vending machine, lit up all night, and said softly: “Good work today, boss.”',
  'bus-0': 'The deadline cactus saw “roughly” on the timetable, and its eyes went red. “So there really is a place this kind.”',
  'bench-4': 'The heartbeat grass says the first confession it ever heard was rehearsed on this bench. It still remembers every pause.',
  'shell-9': 'The duvet dandelion fell asleep listening to the shell. You picked it up and heard it counting: “Seven sheep… eight sheep…”',
  'house-10': 'The onigiri grass smelled the kitchen, stood up tall and straightened its seaweed. “Someone’s coming home for dinner.”',
  'duck-20': 'The Snooze Glory gave one ring, and the duck shot to its feet. “…No, it’s nothing. Sit back down.” It was the first time it had ever told someone to rest.',
  'swing-21': 'The Low-Battery Grass got on the swing and swung for a long time. When it climbed down, it whispered: “4%.”',
  'whale-22': 'The Jellyfish Grass saw the whale and drifted up a little. The whale sank down a little. They met in the middle and nodded.',
  'laundry-23': 'The Side-Hustle Octopus saw the lone sock, and all eight arms stopped. “So this is where you’ve been.”',
  'mail-24': 'The Weepy Onion read the misdelivered postcard and cried all over its pot. “They hope mine is too.” Nobody told it the card was meant for someone else.',
};
const SPOT = [
  [118, 540],
  [330, 556],
  [455, 392],
  [610, 300],
  [715, 548],
  [900, 340],
  [1010, 410],
  [1165, 556],
  [1300, 476],
  [1545, 430],
  [1980, 410],
  [2100, 560],
  [2310, 430],
  [2490, 350],
  [2590, 560],
  [2740, 430],
  [2830, 566],
  [1600, 566],
  [1800, 420],
];

/* 同一棟房子：門口、過場、散步都用這一份。原點在門口地面 */
function houseArt(pl) {
  const R = (x, y, w, h, r, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,
    s = SKIN[S.skin || 0],
    W = pl ? win().filter(Boolean) : [],
    w = i =>
      `<g transform="translate(${i ? 362 : 118} 356) scale(.900)">${R(-50, -50, 100, 98, 8, s.d) + R(-43, -43, 86, 84, 5, 'var(--gw)')}<path d="M-43 41L-8 -43H14L-21 41z" fill="#fff" opacity=".22"/>${[0, 1].map(j => (W[i * 2 + j] ? `<g transform="translate(${j ? 21 : -21} 18) scale(.300)">${full(W[i * 2 + j], 1)}</g>` : '')).join('')}<path d="M0 -43V41${pl ? '' : 'M-43 0H43'}" stroke="${s.f}" stroke-width="5"/>${R(-58, 42, 116, 13, 5, s.f)}</g>`;
  return `<g transform="translate(-240 -506)">${R(116, 96, 38, 96, 3, '#c96d45') + R(110, 92, 50, 13, 4, '#9a5a3c') + R(62, 256, 356, 250, 4, '#fff4e2') + R(368, 256, 50, 250, 4, '#e6cdb6') + P('M14 268L240 74L466 268z', '#ff7a5c') + P('M240 74L466 268H350z', '#d95a43')}<g fill="none" stroke="#e0634a" stroke-width="4" stroke-linecap="round" opacity=".75"><path d="M196 132q10 11 21 0q11 11 21 0q11 11 21 0M104 214q11 11 22 0q11 11 22 0q11 11 22 0M300 214q11 11 22 0q11 11 22 0q11 11 22 0"/></g>${R(4, 258, 472, 17, 8, '#c9583a')}<g class="qs">${P('M12 262L240 66L468 262Q450 274 430 262Q410 276 392 260Q372 270 356 250L240 146L128 246Q112 268 94 258Q74 276 56 262Q34 274 12 262z', '#fff')}</g>${O(240, 204, 33, '#c9583a') + O(240, 204, 26, 'var(--gw)') + L('M240 178V230M214 204H266', '#c9583a', 5) + w(0) + w(1) + P('M190 506V392A50 50 0 0 1 290 392V506z', s.d) + P('M200 506V394A40 40 0 0 1 280 394V506z', '#9a5a3c') + P('M262 361A40 40 0 0 1 280 394V506H262z', '#7f4830') + L('M221 366V500M241 356V500', '#874c31', 2.5) + O(268, 452, 5.5, '#ffd460') + R(180, 498, 120, 13, 4, '#e6cdb6')}<g transform="translate(240 308)">${plateArt(home().n ? {} : { n: '　' })}</g></g>`;
}
/* 地圖 */
function map() {
  const ob = (id, x, y, art, hit) =>
    `<g transform="translate(${x} ${y})"><g class="ob" data-o="${id}" tabindex="0" role="button" aria-label="${OB[id].nm}"><path d="${hit}" fill="#fff" opacity="0"/>${art}</g></g>`;
  const box = (w, h, d = 8) => `M${-w / 2} ${-h}H${w / 2}V${d}H${-w / 2}z`,
    R = (x, y, w, h, r, f, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
  const pine = (x, y, k) =>
    `<g transform="translate(${x} ${y}) scale(${k})">${R(-5, -20, 10, 22, 2, '#8a5a3c') + P('M0 -128L-30 -76H-14L-40 -40H-18L-46 -14H46L18 -40H40L14 -76H30z', 'var(--t1)') + P('M0 -128L30 -76H14L40 -40H18L46 -14H8z', 'var(--h3)')}</g>`;
  const tuft = (x, y) => L(`M${x} ${y}q-3 -9 -7 -11M${x} ${y}v-14M${x} ${y}q3 -9 7 -11`, 'var(--h3)', 3);
  const shroom = (x, y, k, c) =>
    `<g transform="translate(${x} ${y}) scale(${k})">${R(-5, -14, 10, 16, 4, '#fff4e2') + P('M-16 -12C-16 -32 16 -32 16 -12z', c) + O(-6, -20, 2.6, '#fff') + O(6, -18, 2.2, '#fff')}</g>`;
  const lt = S.lt || 0,
    pt =
      (lt >= 11
        ? L('M0 -8V-22', '#3b9470', 3.5) +
          P(
            'M0 -20C-3 -32 -14 -34 -19 -30C-16 -21 -7 -18 0 -20zM0 -21C3 -33 14 -35 19 -31C16 -22 7 -19 0 -21z',
            '#4bb083',
          )
        : lt >= 9
          ? E(0, -9, 9, 5, '#6b4334')
          : '') +
      P('M-15 -8H15L12 14H-12z', '#5f79c9') +
      R(-17, -11, 34, 7, 3, '#5f79c9');
  return `<path d="M0 470C200 430 360 452 520 462S860 442 1060 470S1240 486 1560 470S1740 460 1840 470S2160 462 2360 468S2500 470 2590 500V600H0z" fill="var(--h2)"/>
  <g transform="translate(260 0)">${R(2215, 462, 400, 140, 0, 'var(--sea)')}<path d="M2215 484q24 -9 48 0t48 0t48 0t48 0t48 0t48 0t48 0t48 0M2215 512q24 -9 48 0t48 0t48 0t48 0t48 0t48 0t48 0t48 0" fill="none" stroke="#fff" stroke-width="3" opacity=".45"/>
  <path d="M1580 470C1700 462 1900 462 2110 468V474H1580z" fill="var(--h3)" opacity=".5"/>
  </g><path d="M60 600C120 530 250 520 420 524S800 540 1040 532S1100 580 1330 584S1700 536 1860 520S2340 514 2560 560V600z" fill="var(--path)"/><path d="M2250 600C2290 540 2340 500 2400 488C2460 478 2496 494 2522 520C2580 556 2700 540 2860 552V600z" fill="var(--sand)"/>
  ${pine(545, 470, 1.1) + pine(590, 478, 0.8) + pine(728, 462, 1.25) + pine(1010, 466, 1) + pine(1085, 474, 0.75) + pine(1580, 474, 0.9) + pine(2335, 474, 0.8)}
  ${[30, 140, 300, 430, 700, 820, 920, 1120, 1570, 1660, 1790, 1885, 2080, 2190, 2280].map((x, i) => tuft(x, 556 + (i % 3) * 12)).join('')}
  ${ob('house', 200, 470, `<g transform="scale(.500)">${houseArt()}</g><g class="u">${L('M-52 -212q-8 -12 2 -22t0 -22', '#fff', 7, 'opacity=".7"')}</g>`, 'M-118 -216H118V4H-118z')}
  ${ob('cat', 266, 287, P('M-20 24C-30 6 -20 -8 -8 -10L-10 -26L-1 -19H7L16 -26L15 -8C18 6 16 18 12 24z', I) + L('M-18 22C-36 22 -38 4 -28 0', I, 6) + O(-1, -10, 1.9, '#ffe27a') + O(8, -10, 1.9, '#ffe27a'), 'M-44 -34H26V28H-44z')}
  ${ob('mail', 66, 498, R(-4, -44, 8, 46, 2, '#8a5a3c') + P('M-24 -44V-64A14 14 0 0 1 -10 -78H12A14 14 0 0 1 26 -64V-44z', '#e8505b') + P('M-24 -44V-64A14 14 0 0 1 4 -64V-44z', '#c23a48') + R(20, -86, 4, 24, 1, '#ffd460') + R(20, -86, 14, 10, 1, '#ffd460'), box(64, 92))}
  ${ob('laundry', 392, 474, R(-62, -108, 6, 110, 2, '#8a5a3c') + R(58, -108, 6, 110, 2, '#8a5a3c') + L('M-59 -102Q0 -88 61 -102', '#fff', 2.5) + R(-50, -98, 32, 50, 3, '#8fc7ff') + P('M-8 -94L2 -98H16L26 -94L30 -80L21 -76V-54H-3V-76L-12 -80z', '#fff') + P('M36 -96H47V-80L53 -74Q55 -68 48 -67H42Q36 -69 36 -76z', '#8f8df0'), 'M-66 -112H68V4H-66z')}
  ${ob('well', 494, 508, R(-34, -40, 68, 42, 6, '#b9b2c4') + R(8, -40, 26, 42, 6, '#968ea6') + L('M-30 -20H30M-10 -40V-20M14 -20V0', '#847b96', 2.4) + E(0, -40, 36, 9, '#5a5070') + R(-30, -92, 5, 54, 1, '#8a5a3c') + R(25, -92, 5, 54, 1, '#8a5a3c') + P('M-46 -88L0 -118L46 -88z', '#c96d45') + L('M0 -92V-52', '#e6cdb6', 2) + R(-7, -56, 14, 12, 2, '#a06f48'), box(92, 120))}
  ${ob('owl', 648, 480, P('M-36 4C-20 -30 -24 -110 -34 -150H38C26 -110 24 -30 44 4z', '#a06f48') + P('M14 4C10 -40 14 -110 20 -150H38C26 -110 24 -30 44 4z', '#855a3a') + O(-46, -176, 46, 'var(--t1)') + O(50, -172, 48, 'var(--h3)') + O(2, -212, 58, 'var(--t1)') + E(0, -92, 19, 24, '#4a2f22') + `<g class="n">${E(0, -84, 14, 16, '#b98a5e') + O(-6, -92, 6.5, '#fff') + O(6, -92, 6.5, '#fff') + O(-6, -92, 3, I) + O(6, -92, 3, I) + P('M-3 -87h6l-3 5z', '#ffb03b')}</g><g class="d">${L('M-8 -90q3 3 6 0M2 -90q3 3 6 0', '#ffe9c9', 2)}</g>`, 'M-40 -150H42V4H-40z')}
  ${ob('squi', 770, 494, P('M12 2C36 0 40 -28 28 -42C20 -52 6 -44 12 -34C22 -30 18 -14 6 -12z', '#d9793f') + P('M-16 2C-20 -14 -8 -24 4 -20C16 -14 16 -2 12 2z', '#e8935a') + O(-12, -26, 10, '#e8935a') + P('M-18 -33l-2 -10l8 5z', '#e8935a') + O(-15, -27, 1.9, I) + O(-22, -22, 2, I) + E(-4, -6, 6, 6, '#ffe3c4'), box(72, 56))}
  <g>${R(836, 316, 16, 150, 4, '#8a5a3c') + L('M842 336Q900 318 948 330', '#8a5a3c', 11) + O(826, 304, 40, 'var(--t1)') + O(870, 288, 46, 'var(--h3)') + O(918, 306, 34, 'var(--t1)')}</g>
  ${ob('swing', 908, 332, L('M-16 0V96M16 0V96', '#fff4e2', 3) + R(-23, 94, 46, 8, 3, '#c96d45'), 'M-32 0H32V108H-32z')}
  ${ob('ring', 988, 546, shroom(-44, -6, 1, '#ff7f6b') + shroom(-20, -18, 0.9, '#ffb03b') + shroom(12, -20, 0.9, '#ff7f6b') + shroom(42, -8, 1, '#8f8df0') + shroom(-16, 8, 1.15, '#f58ac0') + shroom(20, 9, 1.15, '#ffb03b'), 'M-64 -50H64V14H-64z')}
  ${ob('stump', 1064, 506, P('M-34 -26H34L42 4H-42z', '#a06f48') + P('M10 -26H34L42 4H20z', '#855a3a') + E(0, -27, 34, 10, '#e2b988') + '<g fill="none" stroke="#b9825a" stroke-width="2"><ellipse cy="-27" rx="23" ry="6.500"/><ellipse cy="-27" rx="12" ry="3.400"/></g>', box(88, 48))}
  ${E(1330, 528, 226, 44, 'var(--pond)') + E(1330, 522, 206, 34, '#fff', 'opacity=".13"')}
  ${ob('pond', 1330, 532, `<g class="d">${P('M-34 6q0 -13 14 -12q5 -11 18 -7q15 -3 16 9q14 1 12 10z', '#fff', 'opacity=".75"')}</g><g class="n">${E(0, 0, 34, 11, '#fff3b8') + L('M-26 14h52M-16 21h32', '#fff3b8', 3, 'opacity=".6"')}</g>${lowCan() && S.pour !== today() ? `<g class="pw"><g class="flt"><path d="M0 -92C11 -76 17 -68 17 -60A17 16 0 0 1 -17 -60C-17 -68 -11 -76 0 -92z" fill="#5fb4e0" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M-8 -60q1 7 7 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></g></g>` : ''}`, 'M-212 -4A212 38 0 0 1 212 -4A212 38 0 0 1 -212 -4z')}
  ${ob(
    'reed',
    1140,
    540,
    [
      [-26, 82],
      [-13, 100],
      [0, 90],
      [14, 108],
      [27, 86],
    ]
      .map(
        ([x, h], i) =>
          L(`M${x} 4Q${x + 3} ${-h / 2} ${x + (i % 2 ? 6 : -4)} ${-h}`, '#5f9e6b', 4) +
          E(x + (i % 2 ? 6 : -4), -h + 2, 5.5, 15, '#a06f48'),
      )
      .join('') +
      `<g class="n">${[
        [-32, -60],
        [6, -124],
        [36, -76],
        [-8, -40],
      ]
        .map(([x, y]) => O(x, y, 9, '#ffe27a55') + O(x, y, 4, '#fff3a0'))
        .join('')}</g>`,
    'M-46 -128H48V6H-46z',
  )}
  ${ob('frog', 1240, 532, E(0, 4, 40, 11, '#3a9671') + E(-2, 2, 36, 8, '#4bb083') + P('M-22 2C-26 -18 -14 -26 0 -26C14 -26 26 -18 22 2z', '#8bd06a') + O(-11, -27, 8, '#8bd06a') + O(11, -27, 8, '#8bd06a') + O(-11, -28, 3.4, I) + O(11, -28, 3.4, I) + L('M-9 -12q9 7 18 0', I, 2.4) + E(0, -3, 12, 6, '#d9f2b8'), box(84, 42, 16))}
  ${ob('duck', 1418, 528, P('M-30 -6C-34 -22 -8 -24 4 -18C14 -14 24 -10 26 0C10 8 -20 8 -30 -6z', '#fff') + P('M-30 -8L-42 -18L-30 -20z', '#fff') + O(18, -26, 12, '#fff') + P('M28 -28L42 -24L28 -20z', '#ff9f2e') + O(21, -29, 2.2, I) + E(-6, -8, 13, 7, '#e6ddd0') + L('M-34 8q30 8 64 0', '#fff', 2.5, 'opacity=".6"'), box(92, 46, 14))}
  ${ob('boat', 1512, 556, P('M-60 -20H60L44 10H-44z', '#c96d45') + P('M-60 -20H60L56 -11H-56z', '#e8935a') + R(-24, -24, 48, 6, 2, '#a06f48') + L('M-52 -20L-82 -34', '#fff4e2', 2.5), 'M-84 -40H62V14H-84z')}
  ${ob('bus', 1928, 498, R(-4, -116, 8, 118, 2, '#7a7290') + O(0, -122, 25, '#5f79c9') + O(0, -122, 19, '#fff') + R(-11, -132, 22, 15, 4, '#ff8b7b') + R(-8, -129, 16, 6, 1, '#bfe3ee') + O(-6, -117, 3, I) + O(6, -117, 3, I) + R(-17, -88, 34, 26, 2, '#fff4e2') + L('M-11 -80H11M-11 -73H6', '#b9a8c6', 2.4), box(62, 150))}
  ${ob('bench', 2032, 506, R(-54, -48, 108, 10, 4, '#d99a55') + R(-54, -33, 108, 8, 4, '#d99a55') + R(-58, -20, 116, 10, 4, '#c98242') + R(-46, -12, 8, 16, 2, '#7a7290') + R(38, -12, 8, 16, 2, '#7a7290') + R(-46, -50, 6, 38, 2, '#7a7290') + R(40, -50, 6, 38, 2, '#7a7290'), box(122, 56))}
  ${ob('vend', 2146, 500, R(-40, -134, 80, 138, 7, '#e8505b') + R(22, -134, 18, 138, 7, '#c23a48') + R(-32, -124, 50, 72, 4, 'var(--vend)') + [0, 1, 2].map(i => [0, 1, 2].map(j => R(-27 + j * 15, -118 + i * 22, 9, 16, 3, ['#ff8b7b', '#ffd460', '#5fb4e0', '#7ed07a', '#f58ac0', '#8f8df0'][(i * 2 + j) % 6])).join('')).join('') + R(-30, -40, 46, 24, 3, '#4a2f3f') + O(29, -96, 3.4, '#ffe27a') + O(29, -84, 3.4, '#7ed07a') + R(25, -74, 8, 12, 1, '#4a2f3f'), box(86, 140))}
  ${ob('phone', 2264, 498, R(-32, -140, 64, 144, 5, '#5f79c9') + R(-36, -148, 72, 14, 4, '#4a63b0') + R(-24, -124, 48, 92, 3, 'var(--vend)') + L('M0 -124V-32M-24 -92H24M-24 -62H24', '#5f79c9', 4) + R(-10, -84, 14, 22, 2, I) + L('M-8 -88H12', I, 6), box(76, 150))}
  ${ob('window', 2418, 480, R(-52, -232, 104, 236, 5, '#f5c8b4') + R(20, -232, 32, 236, 5, '#dfa892') + R(-60, -240, 120, 14, 4, '#c96d45') + R(-32, -184, 64, 66, 5, lt >= 1 ? '#ffe9a6' : '#8b9bd6') + L('M0 -184V-118M-32 -151H32', '#c98a55', 4) + R(-40, -118, 80, 9, 3, '#c96d45') + `<g transform="translate(0 -131) scale(.9)">${pt}</g>` + R(-15, -54, 30, 58, 3, '#9a5a3c') + L('M-40 -86h16M24 -200h14M-44 -30h12', '#c98f7c', 3), box(122, 244))}
  ${ob('light', 2648, 506, P('M-62 6C-60 -12 -36 -18 0 -18S62 -10 66 6z', '#968ea6') + P('M-24 -14L-16 -150H16L24 -14z', '#fff') + P('M-18.500 -110L-17 -134H17L18.500 -110zM-22 -48L-20 -82H20L22 -48z', '#ff6f61') + R(-20, -160, 40, 11, 2, '#5a5070') + R(-13, -184, 26, 25, 2, 'var(--win)') + P('M-18 -183L0 -204L18 -183z', '#ff6f61') + R(-7, -34, 14, 22, 7, '#9a5a3c') + `<g class="n">${P('M-10 -172L-190 -214V-128z', '#fff3a0', 'opacity=".35"')}</g>`, 'M-64 -206H26V-20H66V8H-64z')}
  ${ob('whale', 2784, 498, P('M-54 6C-56 -34 -8 -46 26 -30C44 -22 56 -8 58 6z', '#5f86de') + P('M12 -35C36 -30 54 -10 58 6H28C32 -10 26 -24 12 -35z', '#4b70c8') + O(-32, -8, 2.8, I) + L('M-44 0q6 4 12 0', I, 2.2) + L('M-6 -42q-9 -14 -18 -9M-6 -42q0 -19 11 -15', '#e8f8ff', 5) + L('M-68 9q12 -7 24 0t24 0t24 0t24 0t24 0t24 0', '#fff', 3, 'opacity=".7"'), box(130, 66, 14))}
  ${ob('bottle', 2706, 528, `<g transform="rotate(-24)">${R(-17, -10, 28, 16, 6, '#a9dcc4') + R(10, -6, 12, 8, 2, '#a9dcc4') + R(20, -7, 6, 10, 2, '#a06f48') + R(-10, -5, 15, 6, 1, '#fff8e4')}</g>` + L('M-24 8q12 -6 24 0t24 0', '#fff', 3, 'opacity=".7"'), box(66, 34, 16))}
  ${ob('shell', 2578, 582, P('M0 2C-26 -2 -28 -28 -12 -36Q0 -42 12 -36C28 -28 26 -2 0 2z', '#ffb3c4') + L('M0 0V-36M0 0L-13 -32M0 0L13 -32M0 0L-21 -20M0 0L21 -20', '#e8809a', 2.4), box(60, 48))}
  ${ob('board', 1632, 520, R(-40, -6, 7, 30, 2, '#8a5a3c') + R(33, -6, 7, 30, 2, '#8a5a3c') + R(-50, -84, 100, 82, 6, '#a06f48') + R(-44, -78, 88, 70, 4, '#d9b083') + `<g transform="rotate(-4 -22 -46)">${R(-36, -68, 28, 34, 2, '#fff')}</g><g transform="rotate(5 20 -48)">${R(4, -70, 28, 30, 2, '#fff8c4')}</g>${R(-14, -36, 32, 24, 2, '#d8f1e6')}` + L('M-31 -58h17M-31 -50h12M9 -60h17M9 -52h12M-8 -28h20M-8 -20h13', '#a893b8', 2.4) + O(-22, -68, 3, '#e8505b') + O(18, -71, 3, '#5f79c9') + O(2, -36, 3, '#ffb03b'), 'M-52 -88H52V26H-52z')}
  ${ob('stall', 1766, 548, R(-74, -150, 7, 152, 2, '#8a5a3c') + R(67, -150, 7, 152, 2, '#8a5a3c') + `<g>${E(0, -72, 30, 27, '#8d7b74') + P('M-28 -86L-24 -108L-8 -96zM28 -86L24 -108L8 -96z', '#8d7b74') + P('M-24 -90L-22 -101L-14 -95zM24 -90L22 -101L14 -95z', '#4a3f45') + E(-13, -74, 11, 8, '#4a3f45', 'transform="rotate(-18 -13 -74)"') + E(13, -74, 11, 8, '#4a3f45', 'transform="rotate(18 13 -74)"') + E(0, -62, 12, 9, '#f3e9df') + O(-11, -75, 2.8, '#fff') + O(11, -75, 2.8, '#fff') + E(0, -67, 4, 3, I) + L('M-5 -60q5 4 10 0', I, 2) + P('M-9 -104Q0 -122 13 -112Q8 -100 -9 -104z', '#4bb083')}</g>` + R(-80, -48, 160, 50, 5, '#d99a55') + R(-80, -48, 160, 10, 4, '#e8b678') + R(-62, -30, 124, 22, 4, '#fff4e2') + `<text x="0" y="-13" font-size="15" text-anchor="middle" fill="${I}">Swaps only</text>` + O(-50, -59, 13, I) + O(-50, -59, 4.5, '#ff8b7b') + P('M36 -48V-62H58V-48z', '#ffd9e2') + L('M58 -59q8 1 4 8', '#ffd9e2', 3) + P('M-92 -128L-78 -166H78L92 -128z', '#fff') + [0, 1, 2, 3].map(i => P(`M${-92 + i * 46 + i * 0} -128L${-78 + i * 39} -166H${-58.5 + i * 39}L${-69 + i * 46} -128z`, '#ff7a5c')).join('') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${-80.5 + i * 23}" cy="-128" r="11.500" fill="${i % 2 ? '#fff' : '#ff7a5c'}"/>`).join('') + `<g class="n">${O(-70, -108, 16, '#ffe27a55') + O(70, -108, 16, '#ffe27a55')}</g>` + O(-70, -108, 7, '#ffd460') + O(70, -108, 7, '#ffd460'), 'M-92 -168H92V6H-92z')}
  <rect class="n" width="2860" height="600" fill="#1f2c66" opacity=".2" pointer-events="none"/>
  <g id="wxg"></g><g id="gl"></g><g id="bub"></g>`;
}

let mate = null,
  taps = {},
  spot = -1;
const bag = () => {
    const w = (S.walk ||= { it: {}, co: {}, ar: {}, gl: { d: -1, f: [] }, mv: 1 });
    w.m ||= { l: 1, b: 1, c: 1 };
    if (!w.mv) {
      w.mv = 1;
      if (w.ar[4]) w.ar[5] = 1;
      if (w.ar[3]) w.ar[4] = 1;
      else delete w.ar[4];
      delete w.ar[3];
    }
    return w;
  },
  tnow = () => $('walk').dataset.t;
const icon = (i, c = '') => `<svg viewBox="0 0 40 40" class="${c}" aria-hidden="true">${ITEM[i][5]}</svg>`;
function said(t, i, go) {
  const o = $('w-say');
  o.innerHTML =
    (i == null ? '' : `<span class="got">${typeof i == 'number' ? icon(i) : i}</span>`) + '<span class="tx"></span>';
  o.querySelector('.tx').textContent = t;
  if (go) {
    const b = document.createElement('button');
    b.textContent = go.t;
    b.className = 'give';
    b.onclick = go.f;
    o.append(b);
  }
}
function walkUI() {
  const w = bag(),
    q = open3();
  $('w-bag').textContent = 'Bag';
  $('w-job').textContent = EN ? 'Notices' : 'Notice board';
  $('w-mate').innerHTML = mate ? mateArt(mate) : '';
  $('w-mate').setAttribute('aria-label', mate ? 'Ask ' + mate.name + ' where to go' : 'Ask the way');
  $('w-nav').innerHTML = AREA.map(
    ([t], i) =>
      `<button data-i="${i}" aria-pressed="${i == spot}" class="${q.some(x => WHERE[x.id] == i) ? 'dot' : ''}">${w.ar[i] ? t : '?'}</button>`,
  ).join('');
}
function glim() {
  const w = bag(),
    r = rng(today() * 77 + 3),
    a = [];
  while (a.length < 3) {
    const i = (r() * SPOT.length) | 0;
    if (!a.includes(i)) a.push(i);
  }
  if (w.gl.d !== today()) w.gl = { d: today(), f: [] };
  $('gl').innerHTML = a
    .filter(i => !w.gl.f.includes(i))
    .map(
      i =>
        `<g class="gm" data-g="${i}" role="button" tabindex="0" aria-label="something shiny" transform="translate(${SPOT[i]})"><circle r="26" fill="#fff" opacity="0"/><path class="tw" d="M0 -14Q1.500 -1.500 14 0Q1.500 1.500 0 14Q-1.500 1.500 -14 0Q-1.500 -1.500 0 -14z" fill="#fff8c4" stroke="#ffb03b" stroke-width="1.500"/></g>`,
    )
    .join('');
}
function stroll() {
  if (playing) $('band').click();
  const W = win().filter(Boolean);
  mate = W.includes(mate) ? mate : pick(W) || null;
  taps = {};
  spot = -1;
  $('w-map').innerHTML = map();
  place(0);
  glim();
  finds();
  bubbles();
  bag().ld = today();
  save();
  walkUI();
  $('d-walk').showModal();
  $('w-pan').scrollLeft = 0;
  stepX = 0;
  skies();
  const Q = open3();
  said(
    (mate ? mate.name + ': ' : '') +
      ((wxc != 'fair' || night() || bow()) && Math.random() < 0.7
        ? goSay()
        : Q.length
          ? pick([
              `I think I just heard ${RES[Q[0].id].nm} looking for something. No hurry, let’s take it slow.`,
              `The wind’s coming from the ${AREA[WHERE[Q[0].id]][0]}. Someone’s muttering over there.`,
              'Wander wherever you like today. If you see something, give it a poke.',
            ])
          : pick(['It’s quiet out today. Good for walking at random.', 'We’re not going anywhere in particular. That’s the best way.'])),
  );
  setTimeout(() => where(1), 900);
  if (S.gd < 9) {
    S.gd = 9;
    S.gday = today();
    save(1);
    guideUI();
    said((mate ? mate.name + ': ' : '') + 'Touch whatever you see. You can drag the view sideways.');
    if (!calm)
      setTimeout(() => {
        const p = $('w-pan');
        if (!$('d-walk').open || p.scrollLeft > 4) return;
        p.scrollTo({ left: 130, behavior: 'smooth' });
        setTimeout(() => p.scrollLeft <= 134 && p.scrollTo({ left: 0, behavior: 'smooth' }), 1000);
      }, 2600);
  }
}
function where(first) {
  const p = $('w-pan'),
    k = $('w-map').clientWidth / 2860 || 1,
    x = (p.scrollLeft + p.clientWidth * 0.45) / k;
  $('w-far').style.transform =
    `translateX(${-(p.scrollLeft / Math.max(1, p.scrollWidth - p.clientWidth)) * ($('w-far').clientWidth - p.clientWidth)}px)`;
  let i = AREA.findLastIndex(a => x >= a[1]);
  if (p.scrollLeft + p.clientWidth >= p.scrollWidth - 4) i = 4;
  if (i < 0) i = 0;
  if (i == spot) return;
  spot = i;
  place(i);
  const w = bag();
  if (!w.ar[i]) {
    w.ar[i] = 1;
    save();
    if (!first || i) said((mate ? mate.name + ': ' : '') + HELLO[i]);
  }
  walkUI();
}
const MOVE = {
  wob: [
    { transform: 'rotate(0)' },
    { transform: 'rotate(-5deg)' },
    { transform: 'rotate(4deg)' },
    { transform: 'rotate(0)' },
  ],
  hop: [
    { transform: 'none' },
    { transform: 'translateY(-9px) scale(1.030,1.020)' },
    { transform: 'scale(1.020,.970)' },
    { transform: 'none' },
  ],
  jump: [{ transform: 'none' }, { transform: 'translateY(-34px)' }, { transform: 'none' }],
  swing: [
    { transform: 'rotate(0)' },
    { transform: 'rotate(4deg)' },
    { transform: 'rotate(-4deg)' },
    { transform: 'rotate(2deg)' },
    { transform: 'rotate(0)' },
  ],
  big: [
    { transform: 'rotate(0)' },
    { transform: 'rotate(26deg)' },
    { transform: 'rotate(-24deg)' },
    { transform: 'rotate(14deg)' },
    { transform: 'rotate(-6deg)' },
    { transform: 'rotate(0)' },
  ],
  run: [
    { transform: 'none' },
    { transform: 'translate(46px,-16px)' },
    { transform: 'translate(88px,0)' },
    { transform: 'translate(88px,0) scaleX(-1)' },
    { transform: 'translate(40px,-14px) scaleX(-1)' },
    { transform: 'none' },
  ],
  slide: [{ transform: 'none' }, { transform: 'translate(-38px,3px)' }, { transform: 'none' }],
  wave: [
    { transform: 'none' },
    { transform: 'scale(1.160,.800)' },
    { transform: 'scale(.940,1.100)' },
    { transform: 'none' },
  ],
};
function act(g, o) {
  if (calm) return;
  g.style.transformOrigin = o.a == 'big' ? '50% 0' : '50% 100%';
  g.animate(MOVE[o.a], {
    duration: o.a == 'big' || o.a == 'run' ? 1500 : o.a == 'slide' ? 1300 : 650,
    easing: 'ease-in-out',
  });
}

// 散步：天氣留下來的東西
/* ---------- 天氣留下來的東西 ---------- */
const WMORE = {
    drizzle: { d: 2 },
    rain: { d: 3 },
    storm: { d: 3, l: 2 },
    sun: { s: 2 },
    cloud: { l: 2, f: 2 },
    snow: { a: 2, d: 2 },
  },
  WWHY = { drizzle: 'drizzle', rain: 'pouring rain', storm: 'stormy', sun: 'blazing sun', cloud: 'windy', snow: 'snowy' };
const manyOf = k => (tnow() == 'night' && clearSky() && k == 'g' ? 1 + (lit() > 0.9 ? 1 : 0) : WMORE[wxc]?.[k] || 1);
let hvN = 1;
const why = k => (hvN > 1 ? ', ' + (k == 'g' && clearSky() ? 'bright moon' : WWHY[wxc]) : '');
const GP = [
    [150, 580],
    [298, 588],
    [440, 576],
    [590, 584],
    [700, 588],
    [850, 580],
    [955, 590],
    [1120, 590],
    [1300, 594],
    [1452, 592],
    [1652, 578],
    [1880, 586],
    [1985, 576],
    [2112, 588],
    [2225, 580],
    [2338, 588],
    [2462, 574],
    [2660, 590],
    [2770, 592],
  ],
  SAND = [14, 15, 16, 17, 18];
const FKIND = {
  drizzle: ['pud', 4],
  rain: ['pud', 7],
  storm: ['pud', 6],
  snow: ['pile', 5],
  sun: ['sh', 4],
  cloud: ['leaf', 5],
  fair: ['dan', 4],
};
const FT = {
  pud: [
    'You stepped in the puddle. The splash was more fun than you expected.',
    'There was a small piece of sky in the puddle. You’ve made it into lots.',
    'Splat. Well done today, shoes.',
    'The puddle says: “Again.”',
  ],
  sh: ['The sun dried up a bit of sea, and there was a shell.', 'This one’s hot. Freshly baked.', 'It was having a nap. Now it’s napping in your hand.'],
  leaf: ['The wind blew it to your feet, as if it had picked you.', 'It fell from very high up. It didn’t hurt at all.', 'You held out your hand, and it happened to stop there.'],
  pilea: ['There’s an acorn under the snow. The squirrel says it isn’t his, and looks away.', 'You brushed off the snow. Someone had hidden a snack here and forgotten it.'],
  piled: ['The snow melted in your palm and left one very clean drop.', 'You poked the snow pile. It went “pff” and was gone.'],
  dan: [
    'You blew, and they queued up and flew off one by one.',
    'The dandelion flew away and left you something.',
    'Whoosh. One flew back, looked at you, and left again.',
  ],
  star: [
    'Shooting stars land very quietly, so as not to wake anyone.',
    'Still warm. It says it’s come a long way.',
    'A star on the ground looks a little embarrassed.',
  ],
};
/* 只有某種天氣才撿得到的小物，排在圖鑑最後面 */
const WIT0 = ITEM.length,
  WITK = ['sun', 'cloud', 'drizzle', 'rain', 'storm', 'snow', 'star', 'bow'];
ITEM.push(
  [
    'wx-sun',
    -1,
    'Sun-dried nap',
    'Warm to the touch. It gets a bit thinner each time you use it.',
    'On blazing days, something on the beach gets very hot.',
    P('M6 27Q4 14 16 13Q20 6 27 10Q36 10 35 20Q38 30 28 31H12Q6 31 6 27z', '#ffd460') +
      P('M22 31Q34 26 31 12Q37 13 35 20Q38 30 28 31z', '#f0a30a') +
      L('M12 21q3 3 6 0M22 21q3 3 6 0', I, 2) +
      L('M30 7h5l-5 6h5', '#ff8b7b', 2.2),
  ],
  [
    'wx-cloud',
    -1,
    'A corner of a cloud',
    'It floats up if you let go. Keep hold of it.',
    'On cloudy days the wind knocks down things from very high up.',
    P('M7 28Q3 18 13 17Q16 7 25 12Q36 12 34 23Q36 30 28 30H11Q8 30 7 28z', '#e6edf5') +
      P('M20 30Q32 27 31 15Q36 19 34 23Q36 30 28 30z', '#b9c8dc'),
  ],
  [
    'wx-drizzle',
    -1,
    'Sky from a puddle',
    'Still blue when you pour it out. Only one mouthful.',
    'When it drizzles, a few mirrors appear on the ground.',
    E(20, 26, 16, 8, '#5fb4d8') + E(20, 24, 14, 6, '#a9e2f2') + P('M12 25q1 -5 6 -4q4 -4 8 0q4 0 3 4z', '#fff'),
  ],
  [
    'wx-rain',
    -1,
    'The first raindrop',
    'It says it jumped first, and everyone else followed.',
    'When it pours, step in more puddles.',
    P('M20 4C29 16 33 21 33 26A13 11 0 0 1 7 26C7 21 11 16 20 4z', '#6cc0e8') +
      P('M20 4C29 16 33 21 33 26A13 11 0 0 1 20 37Q30 26 20 4z', '#4a9fcf') +
      L('M14 25q3 3 5 0M22 25q3 3 5 0', I, 2) +
      E(13, 20, 2.4, 4, '#fff', 'opacity=".7"'),
  ],
  [
    'wx-storm',
    -1,
    'Leftover thunder',
    'Shake it and it still rumbles. Very quietly.',
    'On a thundery day, be brave and go for a walk.',
    P('M22 3L8 22H18L14 37L32 16H21L27 3z', '#ffd23f') +
      P('M27 3L21 16H32L14 37L24 20H17z', '#f0a30a', 'opacity=".55"'),
  ],
  [
    'wx-snow',
    -1,
    'Snowball that won’t melt',
    'It’s been in a pocket all winter. It says it’s holding on.',
    'On snowy days, some of the snow piles have something underneath.',
    O(20, 21, 15, '#eef4fb') +
      P('M31 11A15 15 0 0 1 9 31Q28 32 31 11z', '#c9d8ea') +
      O(15, 19, 2, I) +
      O(24, 19, 2, I) +
      L('M16 25q4 3 7 0', I, 2),
  ],
  [
    'wx-star',
    -1,
    'A shooting star’s tail',
    'A wish has been made on it. It won’t say what.',
    'On a clear night, look up for a bit longer.',
    L('M4 8L22 23M9 4L25 18M4 16L18 27', '#b9a8f0', 3) +
      `<path d="${star(11, 5)}" transform="translate(27 27) rotate(14)" fill="#ffd23f"/>`,
  ],
  [
    'wx-bow',
    -1,
    'Loose thread of rainbow',
    'Pull it gently, and somewhere far away a colour gets shorter.',
    'Just after the rain, when the sun comes out, there’s a loose thread on the path.',
    L('M7 32A14 14 0 0 1 33 32', '#ff8b7b', 4) +
      L('M12 32A9 9 0 0 1 28 32', '#ffd460', 4) +
      L('M17 32A4 4 0 0 1 23 32', '#7fd6a4', 4) +
      L('M33 32q4 4 1 6', '#ff8b7b', 3),
  ],
);
const FART = {
  pud: (i, got) =>
    `<path d="M-54 -20H54V16H-54z" fill="#fff" opacity="0"/>${E(0, 0, 46, 11, 'var(--pd)') + E(0, -2, 40, 7.5, '#fff', 'opacity=".28"') + L('M-22 -2q7 -4 14 0M6 1q8 -4 16 0', '#fff', 2.4, 'opacity=".8"')}${got ? '' : `<path class="tw" transform="translate(16 -9) scale(.75)" d="M0 -14Q1.500 -1.500 14 0Q1.500 1.500 0 14Q-1.500 1.500 -14 0Q-1.500 -1.500 0 -14z" fill="#fff"/>`}`,
  sh: () =>
    `<path d="M-28 -36H28V14H-28z" fill="#fff" opacity="0"/>${E(0, 3, 20, 5, I, 'opacity=".14"')}<g transform="translate(-17 -28) scale(1.400)">${MAT.s[2]}</g>${L('M-20 -30q4 -5 0 -10M0 -34q4 -5 0 -10M20 -30q4 -5 0 -10', '#fff', 2.4, 'opacity=".8"')}`,
  leaf: i =>
    `<path d="M-28 -34H28V14H-28z" fill="#fff" opacity="0"/>${E(0, 4, 18, 4, I, 'opacity=".14"')}<g class="flt"><g transform="translate(-16 -26) scale(1.350)">${MAT[i % 2 ? 'f' : 'l'][2]}</g></g>`,
  pile: () =>
    `<path d="M-34 -32H34V14H-34z" fill="#fff" opacity="0"/>${P('M-32 6C-30 -14 -16 -14 -10 -22C0 -34 16 -26 18 -14C30 -12 32 -2 34 6z', '#fff') + P('M18 -14C30 -12 32 -2 34 6H4Q20 0 18 -14z', '#c9d8ee')}`,
  dan: () =>
    `<path d="M-26 -56H26V12H-26z" fill="#fff" opacity="0"/>${
      L('M0 4Q-3 -16 0 -34M0 4Q8 -10 14 -20', '#4bb083', 3.5) +
      O(0, -40, 14, '#ffffffb0') +
      Array.from({ length: 10 }, (_, i) => {
        const a = i * 0.628;
        return O((Math.cos(a) * 12).toFixed(1), (-40 + Math.sin(a) * 12).toFixed(1), 2.6, '#fff');
      }).join('') +
      O(0, -40, 3, '#c9a24a') +
      O(15, -23, 6, '#ffffffc0')
    }`,
  star: () =>
    `<path d="M-30 -40H30V14H-30z" fill="#fff" opacity="0"/>${O(0, -14, 25, '#fff3a040') + O(0, -14, 17, '#fff3a066')}<path class="tw" d="${star(15, 7)}" transform="translate(0 -14)" fill="#fff0a8" stroke="#ffc62e" stroke-width="2" stroke-linejoin="round"/>`,
  bow: () =>
    `<path d="M-32 -40H32V12H-32z" fill="#fff" opacity="0"/>${L('M-22 4A22 22 0 0 1 22 4', '#ff8b7b', 6) + L('M-15 4A15 15 0 0 1 15 4', '#ffd460', 6) + L('M-8 4A8 8 0 0 1 8 4', '#7fd6a4', 6) + L('M22 4q12 4 18 -2q8 -6 14 2', '#ff8b7b', 4)}`,
};
/* 每個天氣時段放一批，撿過就等下一次變天 */
function finds() {
  const w = bag(),
    n = tnow() == 'night',
    key = today() + '-' + slotH() + '-' + wxc + (bow() ? 'b' : '');
  if (w.wf?.k !== key) w.wf = { k: key, f: [], s: [], n: 0 };
  const r = rng(today() * 8 + slotH() + 501);
  r();
  let [k, c] = FKIND[wxc];
  if (n && clearSky()) c = 0;
  const src = k == 'sh' ? SAND.slice() : GP.map((_, i) => i),
    a = [];
  while (a.length < c && src.length) a.push([k, src.splice((r() * src.length) | 0, 1)[0]]);
  if (bow() && !w.it[WIT0 + 7] && src.length) a.push(['bow', src[(r() * src.length) | 0]]);
  for (const i of w.wf.s) if (n) a.push(['star', i]);
  $('wxg').innerHTML = a
    .map(([k, i]) => {
      const got = w.wf.f.includes(k + i);
      return got && k != 'pud'
        ? ''
        : `<g transform="translate(${GP[i]})"><g class="wf" data-k="${k}" data-i="${i}" role="button" tabindex="0" aria-label="${{ pud: 'puddle', sh: 'sun-dried shell', leaf: 'something the wind brought', pile: 'snow pile', dan: 'dandelion', star: 'fallen star', bow: 'Loose thread of rainbow' }[k]}">${FART[k](i, got)}</g></g>`;
    })
    .join('');
}
/* 大顆的流星會掉在附近的地上，一個時段最多三顆 */
function fallStar() {
  const w = bag();
  if (tnow() != 'night' || !w.wf || w.wf.n >= 3) return;
  const p = $('w-pan'),
    k = $('w-map').clientWidth / 2860 || 1,
    a = (p.scrollLeft + 30) / k,
    b = (p.scrollLeft + p.clientWidth - 30) / k,
    L = GP.map((g, i) => i).filter(
      i => GP[i][0] > a && GP[i][0] < b && !w.wf.s.includes(i) && !w.wf.f.includes('star' + i),
    );
  if (!L.length) return;
  const i = pick(L);
  w.wf.s.push(i);
  w.wf.n++;
  save();
  finds();
  const g = $('wxg').querySelector(`[data-k=star][data-i="${i}"]`);
  if (g)
    g.animate(
      [
        { transform: 'translate(120px,-300px) scale(.3)', opacity: 0 },
        { transform: 'none', opacity: 1, offset: 0.7 },
        { transform: 'translateY(-14px)', offset: 0.85 },
        { transform: 'none' },
      ],
      { duration: 900, easing: 'ease-in' },
    );
  setTimeout(() => {
    if (zone == 'walk') twinkle();
  }, 620);
  if (w.wf.n == 1 && !$('w-say').querySelector('.give'))
    said(
      (mate ? mate.name + ': ' : '') + pick(['It landed! Over there, the shiny one.', 'That one didn’t burn up. It’s on the ground. Go and look.']),
    );
}
function chip(k, n, x = '') {
  $('w-say').insertAdjacentHTML('beforeend', `<span class="gain">${mi(k)}+${n} ${nMat(k, n)}${x}</span>`);
}
$('w-map').addEventListener('click', e => {
  const g = e.target.closest('.wf');
  if (!g) return;
  const w = bag(),
    k = g.dataset.k,
    i = +g.dataset.i,
    id = k + i;
  if (k == 'pud') {
    splashS();
    cnt('pud');
    save();
    if (!calm) {
      g.animate(
        [
          { transform: 'none' },
          { transform: 'scale(1.180,.700)' },
          { transform: 'scale(.940,1.150)' },
          { transform: 'none' },
        ],
        { duration: 420 },
      );
      splash(g);
    }
    if (mate) hop($('w-mate').firstElementChild);
    if (w.wf.f.includes(id)) {
      if (Math.random() < 0.3) said(pick(['Splat.', 'Again.', 'Splat, splat, splat.', 'This puddle says it remembers you.']));
      return;
    }
  } else chime();
  if (k == 'star') cnt('star');
  w.wf.f.push(id);
  w.wf.s = w.wf.s.filter(x => k != 'star' || x != i);
  const s = pick,
    m =
      k == 'pud'
        ? 'd'
        : k == 'sh'
          ? 's'
          : k == 'leaf'
            ? i % 2
              ? 'f'
              : 'l'
            : k == 'pile'
              ? i % 2
                ? 'a'
                : 'd'
              : k == 'dan'
                ? s(['f', 'l'])
                : 'g',
    n = k == 'star' ? 2 : 1,
    wi = k == 'star' ? 6 : k == 'bow' ? 7 : WITK.indexOf(wxc);
  const it =
    wi >= 0 &&
    !w.it[WIT0 + wi] &&
    (k == 'bow' || Math.random() < 0.34 || w.wf.f.length >= (k == 'star' ? 3 : FKIND[wxc][1]));
  w.m[m] = (w.m[m] || 0) + n;
  if (it) {
    w.it[WIT0 + wi] = 1;
    setTimeout(chime, 260);
  }
  save();
  finds();
  bubbles();
  walkUI();
  const T = ITEM[WIT0 + wi];
  said(
    it
      ? `${k == 'bow' ? 'You pick it up. It’s a ' : 'Oh, there’s something else here: '}“${T[2]}”. ${T[3]}`
      : pick(FT[k == 'pile' ? 'pile' + m : k]),
    it ? WIT0 + wi : null,
  );
  chip(m, n);
});
function splash(g) {
  const b = g.getBoundingClientRect();
  for (let i = 0; i < 7; i++) {
    const e = document.createElement('span'),
      a = -Math.PI * (0.15 + (0.7 * i) / 6),
      d = 34 + Math.random() * 30;
    e.className = 'spl';
    e.style.left = b.left + b.width / 2 - 5 + 'px';
    e.style.top = b.top + b.height * 0.55 + 'px';
    $('walk').append(e);
    e.animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px)`, opacity: 1, offset: 0.5 },
        { transform: `translate(${Math.cos(a) * d * 1.5}px,14px) scale(.5)`, opacity: 0 },
      ],
      { duration: 520, easing: 'ease-out' },
    ).finished.then(
      () => e.remove(),
      () => e.remove(),
    );
  }
}
/* 風景在不同天氣說的話 */
const WOB = {
  frog: {
    wet: ['The frog’s in a very good mood. It nods at every raindrop.', '“Ribbit!” That one had real energy.'],
    snow: ['The frog has curled up and says it’s a stone. You say okay.'],
    sun: ['The frog’s wearing a leaf on its head. It says this is living.'],
  },
  duck: { wet: ['The duck looks completely unbothered. In fact, it’s loving this.'], snow: ['The duck’s walking on ice and pretending it’s all part of the plan.'] },
  cat: {
    wet: ['The cat’s under the eaves, pretending it wanted to sit there.'],
    storm: ['The cat says it isn’t scared. It just happens to be next to your foot.'],
    sun: ['The cat has spread out to twice its usual area.'],
    snow: ['The cat took three steps in the snow and decided to stay in today.'],
  },
  laundry: {
    wet: ['Nobody brought the washing in. It’s having a second wash.'],
    sun: ['The sheets are dry. They smell of sun.'],
    cloud: ['The wind filled the shirt. It very nearly flew away.'],
    snow: ['The sock has frozen. It’s standing up straighter than usual.'],
  },
  well: { wet: ['The well says: “Full, full.” It sounds very happy.'], snow: ['The well’s wearing a white scarf.'] },
  house: {
    wet: ['The rain on the roof sounds like a lot of people clapping.'],
    snow: ['The roof has an extra duvet on.'],
    sun: ['The house has opened all its windows to cool down.'],
  },
  mail: { wet: ['The letterbox kept its mouth tightly shut. Not one letter got wet.'], snow: ['The letterbox is wearing a white hat.'] },
  owl: { wet: ['Someone in the hollow says: “Rainy day. Overtime cancelled.”'], snow: ['There’s a tiny scarf hanging at the hollow, drying.'] },
  squi: {
    storm: ['The squirrel’s hugging its tail. It says it’s only cold.'],
    snow: ['The squirrel dug seven holes in the snow. None of them was the one.'],
    cloud: ['It’s so windy the squirrel’s tail keeps getting ahead of it.'],
  },
  swing: {
    wet: ['A row of raindrops is sitting on the swing, taking turns.'],
    cloud: ['Nobody’s pushing. The wind’s on the swing.'],
    snow: ['A very small snowman is on the swing. The wind’s pushing.'],
  },
  ring: { wet: ['It’s raining. The mushrooms say to each other: “Come on, squeeze in.”'] },
  stump: { snow: ['With snow on, the stump looks like a cake. It says you can’t eat it.'], sun: ['The stump’s warm from the sun, as if someone has just got up.'] },
  pond: { wet: ['The water’s covered in circles. One’s still going when the next arrives.'], snow: ['There’s a thin layer of ice, and a fish underneath looking at you.'] },
  boat: { wet: ['There’s a little water in the boat. It says it feels more like home.'] },
  reed: { cloud: ['The reeds all go left, then all go right. They’ve practised.'] },
  bus: { wet: ['The stop says everyone runs late in the rain. It’s fine.'], snow: ['The sign says: next bus, when the snow stops. Or when you’re cold.'] },
  bench: {
    wet: ['The bench is wet. It says let’s chat standing up today.'],
    sun: ['The bench is warmed just right, like one very big hand warmer.'],
    snow: ['There’s snow on the bench, with a dent in the middle that’s exactly the right size.'],
  },
  vend: {
    wet: ['The rain on the vending machine sounds like someone putting in coins.'],
    sun: ['The vending machine says everyone wants to talk to it today.'],
    snow: ['The vending machine only sells hot drinks today.'],
  },
  phone: { wet: ['You ducked into the phone box. Outside, the rain is typing.'] },
  light: {
    wet: ['The lighthouse shines in the rain. It goes round one extra time.'],
    storm: ['When the lightning flashed, the lighthouse flashed back, as if to say hello.'],
    cloud: ['It’s a bit foggy. The lighthouse has its eye open very wide.'],
  },
  shell: { sun: ['The shell’s so hot you swapped hands three times.'] },
  bottle: { storm: ['The waves are big. The bottle’s learning to surf.'] },
  whale: { sun: ['The island’s sunning its back today.'], wet: ['The island says it can’t tell the difference when it rains.'] },
};
const wob = id => {
  const o = WOB[id];
  return o && (o[wxc] || (wet() ? o.wet : null));
};
const GOW = {
  sun: 'It’s blazing, so I brought a parasol. On days like this the tide goes out further.',
  cloud: 'It’s windy. Things will have blown down onto the path.',
  drizzle: 'Drizzle. I’m using a leaf as an umbrella. If you see a puddle, step in it.',
  rain: 'It’s pouring. This is brilliant. All the puddles are ours.',
  storm: 'It’s thundering. I’ll hold on to you, you hold on to me.',
  snow: 'It’s snowing. Someone might have hidden something under the snow piles.',
  star: 'It’s a clear night. Walk slowly, and look up.',
  bow: 'The rain’s just stopped and the rainbow’s still out. Quick.',
};
const goSay = () => (night() && clearSky() ? GOW.star : bow() ? GOW.bow : GOW[wxc]);

function touch(id, g) {
  const o = OB[id],
    n = (taps[id] = (taps[id] || 0) + 1);
  act(g, o);
  ping(SCALE[(id.charCodeAt(0) + n) % 10] * 0.5, 0.2, 0.7, 'triangle');
  if (id == 'stall') {
    openShop();
    return;
  }
  if (id == 'board') {
    board();
    return;
  }
  const k = harvest(id, g);
  talkOf(id, o, n, g);
  if (k) chip(k, hvN, why(k));
}
function talkOf(id, o, n, g) {
  const w = bag(),
    t = tnow(),
    k = mate && id + '-' + mate.sp;
  if (id == 'pond') {
    const b = dip();
    if (b) {
      fillUp(b, g);
      return;
    }
    if (lowCan() && n % 3 == 1) {
      said('You’ve filled up once today. Leave the rest for the fish.');
      return;
    }
  }
  if (MEET[k] && !w.co[k]) {
    w.co[k] = 1;
    S.seeds++;
    save();
    walkUI();
    said(MEET[k] + ' When you left, there was a mystery seed on the ground.');
    chime();
    return;
  }
  const i = ITEM.findIndex(x => x[0] == id),
    c = ITEM[i][1],
    ok = c == 'n' ? t == 'night' : c == 'u' ? t == 'dusk' : c == 'l' ? (S.lt || 0) >= 3 : n >= c && t != 'night';
  if (ok && !w.it[i]) {
    w.it[i] = 1;
    const q = Object.keys(w.it).length,
      z = q % 4 == 0;
    if (z) S.seeds++;
    save();
    walkUI();
    said(`Found: “${ITEM[i][2]}”. ${ITEM[i][3]}${z ? ' There was a mystery seed stuck to the bottom.' : ''}`, i);
    chime();
    return;
  }
  const Q = open3().find(q => q.id == id);
  if (Q) {
    tellWish(Q);
    return;
  }
  if (id == 'window') {
    const l = S.lt || 0;
    said(
      l < 1
        ? 'The window’s shut. Someone seems to be writing a letter inside.'
        : l < 9
          ? 'There’s an empty flowerpot on the sill. It saw you and shuffled aside a little.'
          : l < 11
            ? 'The soil in the pot has a small bump. You both pretend not to have noticed.'
            : 'Two leaves lean out of the pot and nod at you.',
    );
    return;
  }
  const a = t == 'night' && o.n.length ? o.n : o.l,
    v = wob(id);
  if (v && n % 3 == 1) {
    said(v[((n / 3) | 0) % v.length]);
    return;
  }
  said(a[(n - (v ? 2 : 1) + a.length) % a.length]);
}
function ask() {
  const w = bag(),
    t = tnow(),
    Q = open3(),
    who = mate ? mate.name + ': ' : '',
    r = Math.random();
  if (mate) {
    hop($('w-mate').firstElementChild);
    sing(mate, 0.18);
    meet(mate);
  }
  const L = ITEM.map((x, i) => [x, i]).filter(([x, i]) => !w.it[i] && WHERE[x[0]] == spot),
    m = mate && Object.keys(MEET).find(k => k.endsWith('-' + mate.sp) && !w.co[k]);
  if (Q.length && r < 0.6) {
    const q = Q.find(q => has(q.x[0])) || pick(Q),
      l = lack(q.x[0]),
      a = AREA[WHERE[q.id]][0];
    said(
      who +
        (l.length
          ? `${RES[q.id].nm} is looking for ${MAT[l[0][0]][0]}. I last saw some near ${MAT[l[0][0]][1].split(', ')[0]}.`
          : `${RES[q.id].nm} is after something, and I think we’ve got it. Try the ${a}.`),
    );
    return;
  }
  if (m && r < 0.75) {
    said(who + 'I’d quite like to go and see “' + OB[m.split('-')[0]].nm + '”. No reason.');
    return;
  }
  if (r > 0.72 && $('wxg').querySelector('.wf')) {
    said(who + goSay());
    return;
  }
  if (lowCan() && S.pour !== today() && Math.random() < 0.4) {
    said(who + 'The cans at home are running low. We could fill them at the pond.');
    return;
  }
  if (L.length) {
    const x = pick(L)[0];
    said(
      who + x[4] + ((x[1] == 'n' && t != 'night') || (x[1] == 'u' && t != 'dusk') ? ' (Tap the sun in the sky to move time along)' : ''),
    );
    return;
  }
  said(
    who +
      (Q.length
        ? 'I know everyone round here now. Shall we go somewhere else?'
        : pick(['We could go home. Or sit for a bit.', 'I like it like this. Nothing we have to do.', 'Another lap is fine. I’m not tired. I’m being carried.'])),
  );
}
$('w-pan').addEventListener(
  'scroll',
  () => {
    where();
    step($('w-pan').scrollLeft);
  },
  { passive: true },
);
$('w-pan').addEventListener(
  'wheel',
  e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      $('w-pan').scrollLeft += e.deltaY;
    }
  },
  { passive: false },
);
const go = d => $('w-pan').scrollBy({ left: d * $('w-pan').clientWidth * 0.6, behavior: calm ? 'auto' : 'smooth' });
$('w-l').onclick = () => go(-1);
$('w-r').onclick = () => go(1);
$('d-walk').addEventListener('keydown', e => {
  if (e.key == 'ArrowRight') go(1);
  else if (e.key == 'ArrowLeft') go(-1);
  else if ((e.key == 'Enter' || e.key == ' ') && e.target.closest('.ob,.gm,.wf')) {
    e.preventDefault();
    e.target.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  }
});
$('w-map').addEventListener('click', e => {
  const m = e.target.closest('.gm');
  if (m) {
    const w = bag();
    w.gl.f.push(+m.dataset.g);
    const n = w.gl.f.length;
    if (n == 3) S.seeds++;
    const mk = pick([...'afgs']);
    w.m[mk] = (w.m[mk] || 0) + 1;
    save();
    glim();
    bubbles();
    walkUI();
    said(n == 3 ? 'This one’s extra bright. You open your hand, and there’s a mystery seed.' : `The shiny thing settled in your hand and turned into ${aMat(mk)}.`);
    chime();
    return;
  }
  const g = e.target.closest('.ob');
  if (g) touch(g.dataset.o, g);
});
$('w-orb').onclick = () => {
  const a = ['day', 'dusk', 'night'],
    t = a[(a.indexOf(tnow()) + 1) % 3];
  sky(t);
  finds();
  walkUI();
  said(
    {
      day: 'It’s morning. Everything’s gone back to how it was.',
      dusk: 'It’s dusk. The shadows have all got long.',
      night: 'It’s dark. Some things are only getting up now.',
    }[t],
  );
};
$('w-pan').addEventListener('click', e => {
  if (e.target.closest('.ob,.gm,.wf')) return;
  const b = $('w-orb').getBoundingClientRect();
  if (Math.hypot(e.clientX - b.left - b.width / 2, e.clientY - b.top - b.height / 2) < b.width / 2 + 12)
    $('w-orb').click();
});
const toArea = i =>
  $('w-pan').scrollTo({
    left: ((AREA[i][1] - (i ? 20 : 0)) * $('w-map').clientWidth) / 2860,
    behavior: calm ? 'auto' : 'smooth',
  });
$('w-nav').onclick = e => {
  const b = e.target.closest('button');
  if (b) toArea(+b.dataset.i);
};
$('w-job').onclick = board;
$('w-mate').onclick = ask;
$('w-swap').onclick = () => {
  const W = win().filter(Boolean);
  if (!W.length) return;
  mate = W[(W.indexOf(mate) + 1) % W.length];
  walkUI();
  sing(mate, 0.2);
  said(
    mate.name +
      ' (' +
      SP[mate.sp].n +
      '): ' +
      pick(['My turn to walk with you.', 'Good, I was just thinking of going out.', 'Come on, I know the way. Probably.']),
  );
};
$('w-bag').onclick = () => {
  const w = bag();
  $('bag-m').innerHTML = Object.keys(MAT)
    .map(k => `<span>${mi(k)}${MAT[k][0]} ${w.m[k] || 0}</span>`)
    .join('');
  $('bag-h').textContent = 'Things you’ve found';
  $('bag').innerHTML = ITEM.map(
    (x, i) =>
      `<button data-i="${i}" aria-label="${w.it[i] ? x[2] : 'not found yet'}">${icon(i, w.it[i] ? '' : 'sil')}</button>`,
  ).join('');
  $('bag-t').textContent = 'Take different plants to different places. Sometimes they recognise each other.';
  held = null;
  $('bag-g').hidden = true;
  $('d-bag').showModal();
  $('d-bag').scrollTop = 0;
};
$('bag').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  const i = +b.dataset.i,
    x = ITEM[i],
    h = bag().it[i];
  $('bag-t').textContent = h ? x[2] + '. ' + x[3] : 'Hint: ' + x[4];
  held = h ? i : null;
  $('bag-g').hidden = !h || !mate;
  if (mate) $('bag-g').textContent = 'Give to ' + mate.name;
};
$('d-walk').addEventListener('close', () => {
  place(-1);
  if (care(mate, 'w', 2)) mate.wk = (mate.wk || 0) + 1;
  skies();
  show();
  row();
  touched = Date.now();
  const w = bag();
  if (w.q && w.q.d === today() && w.q.ok.length == 3 && !w.q.sd) {
    w.q.sd = 1;
    S.seeds++;
    save();
    show();
    tag(null, 'There’s an extra mystery seed in your pocket. No idea who put it there.');
  } else {
    tag();
    if (mate)
      setTimeout(
        () =>
          bubble(
            mate,
            pick([
              'We’re home. The wind was nice today.',
              'I don’t have shoes, so there’s nothing to take off.',
              'I want to sit in front again next time.',
              'I’ve brought the smell of outside in with me.',
            ]),
            1,
          ),
        700,
      );
  }
});
/* 沒有人點的時候，畫面裡會有東西動一下 */
setInterval(() => {
  if (!$('d-walk').open || document.hidden || $('d-bag').open) return;
  const r = $('w-pan').getBoundingClientRect(),
    v = [...$('w-map').querySelectorAll('g>.ob:not([transform])')].filter(g => {
      const b = g.getBoundingClientRect();
      return b.left > r.left && b.right < r.right && OB[g.dataset.o].a != 'run';
    });
  const hv = bag().hv,
    u = v.filter(g => GIVE[g.dataset.o] && !(hv && hv.d === today() && hv.k[g.dataset.o]));
  if (v.length) {
    const g = pick(u.length ? u : v);
    act(g, { a: OB[g.dataset.o].a == 'big' ? 'big' : 'wob' });
  }
}, 4200);

// 材料、鄰居的願望、狸貓的攤子
/* ---------- 以物易物：材料、委託、狸貓的攤子 ---------- */
/* 日期和材料的說法：英文要分單數和複數 */
const dateOf = t => new Date(t).toLocaleDateString(EN ? 'en-GB' : 'zh-TW', { month: 'long', day: 'numeric' });
const ONE = {
    l: 'a leaf',
    a: 'an acorn',
    d: 'a dewdrop',
    s: 'a shell',
    f: 'a feather',
    g: 'a spark',
    b: 'a button',
    c: 'a biscuit',
  },
  aMat = k => (EN ? ONE[k] : MAT[k][0]),
  nMat = (k, n) => (EN && n < 2 ? ONE[k].replace(/^an? /, '') : MAT[k][0]);
const MAT = {
  l: ['leaves', 'the woods, the pond', P('M4 20C2 8 10 3 21 3C21 14 15 22 4 20z', '#4bb083') + L('M3 22L14 10', '#2f8a63', 2)],
  a: [
    'acorns',
    'woods',
    P('M5 10H19Q19 19 12 22Q5 19 5 10z', '#d99a55') +
      P('M3 11Q4 4 12 4Q20 4 21 11z', '#8a5a3c') +
      L('M12 4V1', '#8a5a3c', 2),
  ],
  d: [
    'dew',
    'the well, the pond',
    P('M12 2C18 10 20 13 20 16A8 7 0 0 1 4 16C4 13 6 10 12 2z', '#6cc0e8') + E(9, 15, 2, 3, '#fff', 'opacity=".7"'),
  ],
  s: [
    EN ? 'shells' : 'shell',
    'beach',
    P('M12 21C2 19 1 9 7 5Q12 2 17 5C23 9 22 19 12 21z', '#ffb3c4') +
      L('M12 20V5M12 20L6 8M12 20L18 8', '#e8809a', 1.5),
  ],
  f: ['feathers', 'the hollow tree, the duck', P('M5 20C3 10 10 3 21 2C21 12 15 20 5 20z', '#b9c8ee') + L('M3 22L17 6', '#7f8fc4', 1.8)],
  g: [
    'sparks',
    'the reeds, the lighthouse',
    O(12, 12, 10, '#ffe27a88') + P('M12 3Q13 11 21 12Q13 13 12 21Q11 13 3 12Q11 11 12 3z', '#ffc62e'),
  ],
  b: [
    'buttons',
    'the house, the station',
    O(12, 12, 10, '#ff8b7b') +
      O(12, 12, 7, '#ffb0a4') +
      O(9.5, 9.5, 1.6, I) +
      O(14.5, 9.5, 1.6, I) +
      O(9.5, 14.5, 1.6, I) +
      O(14.5, 14.5, 1.6, I),
  ],
  c: [
    'biscuits',
    'the house, the station',
    O(12, 12, 10, '#e2b06a') +
      O(8, 9, 1.9, '#7a4a2a') +
      O(15, 8, 1.7, '#7a4a2a') +
      O(13, 14, 2, '#7a4a2a') +
      O(8, 16, 1.5, '#7a4a2a'),
  ],
};
const GIVE = {
  mail: 'b',
  house: 'c',
  cat: 'b',
  laundry: 'b',
  well: 'd',
  owl: 'f',
  squi: 'a',
  swing: 'l',
  ring: 'l',
  stump: 'a',
  frog: 'd',
  pond: 'd',
  boat: 'l',
  reed: 'g',
  duck: 'f',
  bus: 'b',
  bench: 'c',
  vend: 'c',
  phone: 'b',
  window: 'l',
  light: 'g',
  shell: 's',
  bottle: 's',
  whale: 's',
};
const WHERE = {
  mail: 0,
  house: 0,
  cat: 0,
  laundry: 0,
  well: 0,
  owl: 1,
  squi: 1,
  swing: 1,
  ring: 1,
  stump: 1,
  reed: 2,
  frog: 2,
  pond: 2,
  duck: 2,
  boat: 2,
  board: 3,
  stall: 3,
  bus: 4,
  bench: 4,
  vend: 4,
  phone: 4,
  window: 5,
  light: 5,
  whale: 5,
  bottle: 5,
  shell: 5,
};
/* 居民：對話框位置、三次委託後送的花盆 */
const RES = {
  cat: { nm: 'the rooftop cat', at: [266, 222], pot: 'cat' },
  squi: { nm: 'the squirrel', at: [782, 412], pot: 'acorn' },
  frog: { nm: 'the frog', at: [1240, 476], pot: 'lotus' },
  duck: { nm: 'the duck', at: [1424, 470], pot: 'tub' },
  owl: { nm: 'the owl', at: [560, 372], pot: 'stump' },
  whale: { nm: 'the whale', at: [2790, 426], pot: 'whale' },
};
/* [需要的東西, 委託, 完成後] */
const WISH = {
  cat: [
    [
      { b: 2, l: 1 },
      'The cat wants to make a ball that rolls. It’s not a toy, it says. It’s research equipment.',
      'The cat pushed the ball off the roof, watched it roll, then looked at you. Meaning: go and get it.',
    ],
    [{ c: 2 }, 'The cat says some biscuits have been lying around too long. It can help deal with them.', 'It ate very slowly, which means it’s pleased. Its face shows nothing. Its whiskers do.'],
    [{ f: 1, g: 1 }, 'The cat wants a wand that glows. It’s asking for a friend.', 'Its “friend” played all afternoon, with very big pupils.'],
    [{ s: 2 }, 'The cat would like to hear the sea. It won’t admit it’s never been.', 'The cat fell asleep with the shell under its ear, its tail moving like waves.'],
  ],
  squi: [
    [{ b: 2, d: 1 }, 'The squirrel wants to make a treasure map. It’s forgotten where it buried things again.', 'It drew the map, then forgot where it put the map.'],
    [{ l: 2, b: 1 }, 'The squirrel wants to sew a little blanket for winter.', 'The blanket’s done. It covers everything except the tail.'],
    [{ c: 2 }, 'The squirrel wants to find out if biscuits keep better than acorns.', 'It ate them on the spot. Conclusion: biscuits do not keep.'],
    [{ s: 1, g: 1 }, 'The squirrel wants a lamp at its door, to find the way at night.', 'The lamp’s lit. It stood looking at it so long it forgot it was going out.'],
  ],
  frog: [
    [{ l: 2, c: 1 }, 'The frog’s giving a concert. It needs three chairs and a snack.', 'The chairs are out. The front row’s been kept for you.'],
    [{ g: 2 }, 'The choir’s conductor would like a baton that lights up.', '“Ribbit.” All on the same beat this time.'],
    [{ b: 2 }, 'The frog needs a bow tie. It has something important tomorrow.', 'It says the important thing was wearing the bow tie.'],
    [{ a: 1, f: 1 }, 'The frog wants to write to a mushroom. It needs ink and a pen.', 'The letter had one word in it: “Ribbit”. But it took ages to write.'],
  ],
  duck: [
    [{ b: 1, c: 1 }, 'The duck’s list has got too long. It wants a clip, and a snack.', 'It added “rest” to the list, then ticked it off.'],
    [{ s: 2 }, 'The duck wants its bath to feel like the seaside.', 'It lay down in it, and its feet stopped for the first time.'],
    [{ l: 2, a: 1 }, 'The duck wants to make a spare duck, in case it gets too busy.', 'The spare duck floats. It looks more relaxed than the original.'],
    [{ g: 1, b: 1 }, 'The duck wants to know what’s under the water at night.', 'It put its head in for a look and said: “Same as daytime, but with more secrets.”'],
  ],
  owl: [
    [{ c: 2, d: 1 }, 'The owl’s on nights. It would like some “breakfast”.', 'It says breakfast at night is the quietest meal of the day.'],
    [{ l: 2, b: 1 }, 'The owl wants to make a “do not disturb” sign.', 'The sign’s up. On the back it says “except you”.'],
    [{ s: 1, g: 1 }, 'The owl wants to study whether night is later at sea.', 'It listened for a long time and said: “Just as late. But louder.”'],
    [{ a: 2 }, 'The owl wants to give some acorns back to the squirrel. It won’t say why.', 'It left the acorns at the squirrel’s door, knocked once, and flew off.'],
  ],
  whale: [
    [{ l: 2, f: 1 }, 'The whale wants to know what the woods smell like.', 'It took one big breath. The water it blew out was slightly green.'],
    [{ b: 2 }, 'The whale wants to open a little café on its back. It’s two tables short.', 'The first customer was a seagull. It didn’t pay, but said it’d be back.'],
    [{ c: 2, d: 1 }, 'The whale says tea with nothing but seawater is a bit salty.', 'It held the biscuits in its mouth for ages. It couldn’t bear to swallow them.'],
    [{ g: 2 }, 'The whale wants two small lights, so it won’t bump into boats at night.', 'When it swam past, the whole sea seemed to be blinking.'],
  ],
};
/* 花盆：畫在植物前面，土的位置不變 */
const shade = d => P(d, I, 'opacity=".13"');
const POTS = {
  cat: [
    'Cat-Ear Pot',
    P('M-50 10L-49 -20L-24 3zM50 10L49 -20L24 3z', '#4a4060') +
      P('M-44 2L-44 -10L-33 1zM44 2L44 -10L33 1z', '#ff9cb0') +
      P('M-50 2H50C54 42 46 76 24 76H-24C-46 76 -54 42 -50 2z', '#4a4060') +
      L('M-22 34q5 5 10 0M12 34q5 5 10 0', '#ffe27a', 3.4) +
      L('M-5 47q2.500 4 5 0q2.500 4 5 0', '#fff', 2.4) +
      L('M-34 44h-12M-34 51l-11 3M34 44h12M34 51l11 3', '#fff', 1.8, 'opacity=".7"'),
  ],
  acorn: [
    'Acorn Pot',
    P('M-46 14H46C48 50 20 70 0 80C-20 70 -48 50 -46 14z', '#d99a55') +
      shade('M16 14H46C48 50 20 70 0 80C16 60 22 40 16 14z') +
      `<rect x="-55" y="-5" width="110" height="25" rx="12" fill="#8a5a3c"/>` +
      L('M-44 13l9 -13M-26 15l10 -16M-8 16l10 -17M10 16l10 -17M28 15l9 -14', '#a87a52', 2.6) +
      E(-22, 36, 5, 10, '#fff', 'opacity=".35"'),
  ],
  lotus: [
    'Lotus-Leaf Pot',
    P(
      'M-58 -2Q-46 12 -35 1Q-23 14 -12 2Q0 15 12 2Q23 14 35 1Q46 12 58 -2C54 46 34 76 0 76C-34 76 -54 46 -58 -2z',
      '#58b57d',
    ) +
      shade('M58 -2C54 46 34 76 0 76C22 60 32 36 35 1Q46 12 58 -2z') +
      L('M0 74V22M-4 72Q-26 50 -34 18M4 72Q26 50 34 18', '#3a9671', 2.6) +
      O(-15, 40, 6, '#fff') +
      O(15, 40, 6, '#fff') +
      O(-14, 41, 3, I) +
      O(16, 41, 3, I) +
      L('M-7 52q7 5 14 0', I, 2.4),
  ],
  tub: [
    'Little Bathtub',
    L('M-34 70v10M34 70v10', '#e0a93a', 7) +
      P('M-58 4H58C58 48 44 72 26 72H-26C-44 72 -58 48 -58 4z', '#fff') +
      shade('M24 4H58C58 48 44 72 26 72H4C22 54 28 30 24 4z') +
      `<rect x="-62" y="-4" width="124" height="13" rx="6.500" fill="#e8edf6"/>` +
      O(-40, -6, 9, '#d9f1fb') +
      O(-26, -3, 6, '#d9f1fb') +
      O(40, -5, 7, '#d9f1fb') +
      P('M-15 46C-17 34 -4 32 2 37C8 40 14 39 15 42C14 52 -12 54 -15 46z', '#ffd23f') +
      O(-9, 31, 7, '#ffd23f') +
      P('M-15 31l-8 2l8 3z', '#ff8f3f') +
      O(-11, 30, 1.5, I),
  ],
  stump: [
    'Hollow-Tree Pot',
    P('M-46 2H46C42 30 44 56 54 76H-54C-44 56 -42 30 -46 2z', '#a06f48') +
      shade('M18 2H46C42 30 44 56 54 76H20C24 50 24 26 18 2z') +
      E(0, 1, 46, 6, '#e2b988', 'opacity=".0"') +
      E(0, 40, 20, 23, '#4a2f22') +
      O(-8, 37, 7, '#fff') +
      O(8, 37, 7, '#fff') +
      O(-8, 37, 3.4, I) +
      O(8, 37, 3.4, I) +
      P('M-3.500 44h7l-3.500 6z', '#ffb03b') +
      L('M-36 20v20M-34 56v10M36 24v16M38 56v12', '#7d5636', 3),
  ],
  whale: [
    'Whale Pot',
    P('M44 24C62 22 66 8 62 -6C74 -2 82 -8 80 -18C88 -6 84 10 74 16C70 34 60 46 50 50z', '#4b70c8') +
      P('M-56 2H50C56 44 34 76 -4 76C-40 76 -60 44 -56 2z', '#5f86de') +
      P('M-54 34C-30 50 20 50 48 30C42 60 24 76 -4 76C-34 76 -50 58 -54 34z', '#e8eeff') +
      L('M-36 48q2 14 8 20M-18 53q1 12 5 20M2 54q0 10 1 20M22 50q-1 10 -4 18', '#b9c8ee', 2.4) +
      O(-34, 24, 3.6, I) +
      L('M-50 33q8 5 16 1', I, 2.4),
  ],
  cup: [
    'Teacup',
    E(0, 72, 60, 8, '#e6ddd0') +
      E(0, 69, 60, 8, '#fff') +
      L('M46 16Q70 14 68 34Q64 50 38 50', '#ffd9e2', 9) +
      P('M-50 0H50C50 42 34 68 18 68H-18C-34 68 -50 42 -50 0z', '#ffd9e2') +
      shade('M20 0H50C50 42 34 68 18 68H0C18 48 24 24 20 0z') +
      petal5(-14, 30, 0.75, '#ff8bab', '#ffe27a') +
      petal5(14, 42, 0.5, '#ff8bab', '#ffe27a') +
      L('M-50 2H50', '#fff', 5),
  ],
  can: [
    'Tin',
    `<rect x="-46" y="-2" width="92" height="78" rx="6" fill="#cfd6e2"/><rect x="-46" y="12" width="92" height="50" fill="#e8505b"/>` +
      O(0, 37, 18, '#fff') +
      P('M0 26C-14 20 -18 38 -10 46Q0 54 10 46C18 38 14 20 0 26z', '#ff7a5c') +
      P('M0 27l-8 -5l8 1l8 -1z', '#4bb083') +
      shade('M20 -2H40Q46 -2 46 4V70Q46 76 40 76H20z') +
      L('M-44 4H44M-44 70H44', '#a9b3c4', 2.6),
  ],
};
/* 櫥窗造型：框色、暗面、頂上的裝飾（寬 360） */
const SKIN = [
  { n: 'Plain Wood', f: '#e58a5b', d: '#c96d45', t: '' },
  {
    n: 'Mint Greenhouse',
    f: '#7fcdb0',
    d: '#4f9f86',
    t:
      P('M14 30L180 3L346 30z', '#7fcdb0') +
      P('M46 28L180 8L314 28z', '#d9f5ea') +
      L('M180 5V28M110 17V28M250 17V28', '#7fcdb0', 4) +
      [60, 96, 268, 304].map(x => petal5(x, 23, 0.55, '#ff9cc0', '#ffe27a')).join(''),
  },
  {
    n: 'All-Night Shop',
    f: '#eef2f8',
    d: '#aebace',
    t: `<rect x="16" y="2" width="328" height="28" rx="7" fill="#fff"/><rect x="16" y="6" width="328" height="6" fill="#ff8f3f"/><rect x="16" y="14" width="328" height="6" fill="#3fa37a"/><rect x="16" y="22" width="328" height="5" fill="#e8505b"/><rect x="148" y="1" width="64" height="29" rx="8" fill="#fff"/><text x="180" y="22" font-size="18" text-anchor="middle" fill="${I}">24h</text>`,
  },
  {
    n: 'Starry Sky',
    f: '#4a56a6',
    d: '#2e3775',
    t:
      P('M150 30A30 27 0 1 1 200 6A24 22 0 1 0 192 30z', '#ffe27a') +
      [
        [40, 20, 8],
        [92, 12, 6],
        [126, 24, 5],
        [240, 12, 7],
        [286, 22, 6],
        [326, 14, 8],
      ]
        .map(([x, y, k]) => `<path d="${star(k, k * 0.5)}" transform="translate(${x} ${y})" fill="#ffe27a"/>`)
        .join(''),
  },
  {
    n: 'Strawberry Milk',
    f: '#ffb3c7',
    d: '#e8809a',
    t:
      P(
        'M16 30V20Q16 8 30 8H330Q344 8 344 20V30Q330 20 316 30Q300 18 284 30Q268 20 252 30Q236 18 220 30Q204 20 188 30Q172 18 156 30Q140 20 124 30Q108 18 92 30Q76 20 60 30Q44 18 30 30z',
        '#fff',
      ) +
      [80, 180, 280]
        .map(
          x =>
            P(`M${x} 20c-13 -4 -13 -18 0 -16c13 -2 13 12 0 16z`, '#e8505b') + P(`M${x} 5l-6 -3l6 1l6 -1z`, '#4bb083'),
        )
        .join(''),
  },
  {
    n: 'Black Cat',
    f: '#443756',
    d: '#2b2039',
    t:
      P('M22 31L30 1L78 30zM338 31L330 1L282 30z', '#443756') +
      P('M35 27L38 12L62 27zM325 27L322 12L298 27z', '#ff9cb0'),
  },
];
const GOODS = [
  ['sk1', { l: 3, d: 3, g: 1 }],
  ['sk2', { c: 3, g: 2, b: 3 }],
  ['sk3', { g: 3, f: 2, s: 2 }],
  ['sk4', { c: 3, s: 2, d: 2 }],
  ['sk5', { f: 2, b: 4, a: 1 }],
  ['rc1', { d: 4, c: 2, b: 2 }],
  ['rc2', { g: 2, f: 2, l: 3 }],
  ['rc3', { l: 3, a: 2, c: 2 }],
  ['ptcup', { d: 3, c: 2, b: 1 }],
  ['ptcan', { b: 4, s: 1, a: 1 }],
];
const SHOPSAY = [
  'I don’t take money. I take interesting things.',
  'Just looking is fine. I’m just looking too.',
  'I found all of this on the road. Found and stolen are very different.',
  'The stock changes tomorrow. I’ll still be here.',
];
const goodName = k => (k.startsWith('sk') ? SKIN[k[2]].n : k.startsWith('rc') ? SONG[k[2]].n : POTS[k.slice(2)][0]),
  goodKind = k => ({ sk: 'Window style', rc: 'Record', pt: 'Pot' })[k.slice(0, 2)];
const cabPic = i => {
  const s = SKIN[i];
  return `<svg viewBox="-6 -4 372 330" aria-hidden="true"><rect x="8" y="34" width="344" height="284" rx="26" fill="#a9dcea"/>${P('M20 230Q120 180 200 220T340 200V306H20z', '#86cf9b')}<rect x="8" y="34" width="344" height="284" rx="26" fill="none" stroke="${s.f}" stroke-width="20"/><path d="M10 128H350M10 222H350" stroke="${s.f}" stroke-width="16"/><path d="M18 138H342M18 232H342" stroke="${s.d}" stroke-width="5"/>${s.t}${[
    [70, 120],
    [180, 120],
    [290, 214],
    [110, 214],
    [230, 308],
  ]
    .map(
      ([x, y], j) =>
        `<circle cx="${x}" cy="${y - 42}" r="16" fill="${PALX[j]}"/><path d="M${x} ${y - 28}v12" stroke="#3b9470" stroke-width="5"/><path d="M${x - 14} ${y - 20}h28l-5 20h-18z" fill="${POT[j]}"/>`,
    )
    .join('')}</svg>`;
};
const PALX = ['#ff6f91', '#ffd23f', '#8f8df0', '#ffb03b', '#ff8b7b'];
const disc = i =>
  `<svg viewBox="0 0 100 100" aria-hidden="true">${O(50, 50, 46, I)}<g fill="none" stroke="#6a5a78" stroke-width="1.500"><circle cx="50" cy="50" r="39"/><circle cx="50" cy="50" r="32"/><circle cx="50" cy="50" r="25"/></g>${O(50, 50, 17, SONG[i].c) + O(50, 50, 4, '#fff')}</svg>`;
const potPic = k =>
  `<svg viewBox="-86 -40 172 126" aria-hidden="true">${E(0, -1, 46, 7, '#6b4334') + POTS[k][1]}</svg>`;
const goodPic = k => (k.startsWith('sk') ? cabPic(+k[2]) : k.startsWith('rc') ? disc(+k[2]) : potPic(k.slice(2)));

const mi = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${MAT[k][2]}</svg>`,
  own = k => !!(S.own ||= {})[k];
const has = n => Object.entries(n).every(([k, v]) => (bag().m[k] || 0) >= v),
  pay = n => {
    for (const k in n) bag().m[k] -= n[k];
  };
const price = n =>
  '<span class="pr">' +
  Object.entries(n)
    .map(([k, v]) => {
      const h = bag().m[k] || 0;
      return `<span class="${h >= v ? 'ok' : ''}" aria-label="${MAT[k][0]} ${h}/${v}">${mi(k)}${Math.min(h, 99)}/${v}</span>`;
    })
    .join('') +
  '</span>';
const lack = n =>
  Object.entries(n)
    .filter(([k, v]) => (bag().m[k] || 0) < v)
    .map(([k, v]) => [k, v - (bag().m[k] || 0)]);
/* 今天的三個委託 */
function wishes() {
  const w = bag();
  if (!w.q || w.q.d !== today()) w.q = { d: today(), ok: [] };
  const r = rng(today() * 131 + 7),
    a = Object.keys(RES),
    o = [];
  while (o.length < 3) o.push(a.splice((r() * a.length) | 0, 1)[0]);
  return o.map(id => ({ id, x: WISH[id][(r() * 4) | 0], ok: w.q.ok.includes(id) }));
}
const open3 = () => wishes().filter(q => !q.ok);
function bubbles() {
  $('bub').innerHTML = open3()
    .map(q => {
      const n = Object.entries(q.x[0]),
        w = n.length * 50 + 10,
        [x, y] = RES[q.id].at;
      return `<g class="ob" data-o="${q.id}" transform="translate(${x} ${y})"><path d="M${-w / 2 + 12} -24H${w / 2 - 12}a12 12 0 0 1 12 12V8a12 12 0 0 1 -12 12H8L0 32L-8 20H${-w / 2 + 12}a12 12 0 0 1 -12 -12V-12a12 12 0 0 1 12 -12z" fill="${has(q.x[0]) ? '#ffe27a' : '#fff'}"/>${n.map(([k, v], i) => `<g transform="translate(${-w / 2 + 8 + i * 50} -14)">${MAT[k][2]}<text x="27" y="18" font-size="16" fill="${I}" font-family="sans-serif">${v}</text></g>`).join('')}</g>`;
    })
    .join('');
}
function tellWish(q) {
  const n = q.x[0],
    l = lack(n);
  said(
    q.x[1] + l.map(([k]) => `${MAT[k][0]}: try ${MAT[k][1]}. `).join(''),
    null,
    l.length ? null : { t: 'Give to ' + RES[q.id].nm, f: () => grant(q) },
  );
  $('w-say').insertAdjacentHTML('beforeend', wants(n));
}
const wants = n =>
  '<span class="pr">' +
  Object.entries(n)
    .map(
      ([k, v]) =>
        `<span class="${(bag().m[k] || 0) >= v ? 'ok' : ''}">${mi(k)}${EN ? (v > 1 ? v + ' ' : '') + nMat(k, v) : MAT[k][0] + (v > 1 ? ' ' + v + '' : '')}</span>`,
    )
    .join('') +
  '</span>';
function grant(q) {
  const w = bag();
  if (q.ok || !has(q.x[0])) return;
  pay(q.x[0]);
  w.q.ok.push(q.id);
  const f = ((w.fr ||= {})[q.id] = (w.fr[q.id] || 0) + 1),
    R = RES[q.id];
  let t = q.x[2],
    pic = null,
    g2 = null;
  if (!own('pt' + R.pot) && f > 1 && (f > 3 || Math.random() < 0.45)) {
    S.own['pt' + R.pot] = 1;
    t += ` Then it pushed something towards you and looked away. A “${POTS[R.pot][0]}”. `;
    pic = potPic(R.pot);
  } else {
    g2 = 'afgs'[(rng(today() * 17 + f * 31 + q.id.length * 7 + q.id.charCodeAt(1))() * 4) | 0];
    w.m[g2] = (w.m[g2] || 0) + 2;
  }
  save();
  walkUI();
  bubbles();
  said(t, pic);
  if (g2) $('w-say').insertAdjacentHTML('beforeend', `<span class="gain">${mi(g2)}+2 ${MAT[g2][0]}</span>`);
  const g = $('w-map').querySelector(`[data-o="${q.id}"]`);
  if (g) act(g, { a: 'jump' });
  [0, 2, 4, 7, 9].forEach((n, i) => setTimeout(() => ping(SCALE[n], 0.2, 1), i * 90));
}
/* 每樣東西每天給一個材料 */
function harvest(id, g) {
  const w = bag();
  if (!w.hv || w.hv.d !== today()) w.hv = { d: today(), k: {} };
  const k = GIVE[id];
  if (!k || w.hv.k[id]) return null;
  w.hv.k[id] = 1;
  hvN = manyOf(k);
  w.m[k] = (w.m[k] || 0) + hvN;
  save();
  walkUI();
  bubbles();
  tap('light');
  if (!calm) {
    const b = g.getBoundingClientRect(),
      e = document.createElement('span');
    e.className = 'drop';
    e.innerHTML = mi(k);
    e.style.left = b.left + b.width / 2 - 18 + 'px';
    e.style.top = b.top + 'px';
    $('walk').append(e);
    e.animate(
      [
        { transform: 'translateY(20px) scale(.4)', opacity: 0 },
        { transform: 'translateY(-26px) scale(1.200)', opacity: 1, offset: 0.35 },
        { transform: 'translateY(-30px)', opacity: 1, offset: 0.75 },
        { transform: 'translateY(-54px)', opacity: 0 },
      ],
      { duration: 1300, easing: 'ease-out' },
    ).finished.then(
      () => e.remove(),
      () => e.remove(),
    );
  }
  return k;
}
function board() {
  const W = wishes();
  $('bd').innerHTML = W.map(
    (q, i) =>
      `<div class="req ${q.ok ? 'done' : ''}" style="rotate:${[-1, 0.8, -0.5][i]}deg">${q.ok ? `<div>${RES[q.id].nm} drew a smiley on the back of this note.</div>` : `<div>${q.x[1]}</div>${wants(q.x[0])}<button data-go="${WHERE[q.id]}">Go to the ${AREA[WHERE[q.id]][0]}</button>`}</div>`,
  ).join('');
  $('d-board').showModal();
}
$('bd').onclick = e => {
  const b = e.target.closest('[data-go]');
  if (!b) return;
  $('d-board').close();
  toArea(+b.dataset.go);
};
function shop() {
  const w = bag();
  if (!w.sh || w.sh.d !== today()) {
    const r = rng(today() * 53 + 11);
    w.sh = {
      d: today(),
      sd: 0,
      k: GOODS.filter(g => !own(g[0]))
        .map(g => [r(), g[0]])
        .sort((a, b) => a[0] - b[0])
        .slice(0, 3)
        .map(x => x[1]),
    };
    save();
  }
  const row = (k, pic, name, kind, n, done) =>
    `<div class="good"><div class="gp">${pic}</div><div><b>${name}</b><small>${kind}</small>${done ? '' : price(n)}</div><button data-k="${k}" ${done || !has(n) ? 'disabled' : ''}>${done ? 'Got it' : has(n) ? 'Trade' : 'Need ' + lack(n).reduce((a, x) => a + x[1], 0)}</button></div>`;
  $('sh-m').innerHTML = Object.keys(MAT)
    .map(k => `<span>${mi(k)}${w.m[k] || 0}</span>`)
    .join('');
  $('sh-g').innerHTML =
    w.sh.k.map(k => row(k, goodPic(k), goodName(k), goodKind(k), GOODS.find(g => g[0] == k)[1], own(k))).join('') +
    row(
      'seed',
      `<svg viewBox="0 0 40 40">${P('M20 4C34 14 34 32 20 37C6 32 6 14 20 4z', '#b98a5e') + E(15, 17, 3, 6, '#fff', 'opacity=".4" transform="rotate(20 15 17)"')}<text x="21" y="28" font-size="15" fill="#fff" text-anchor="middle">?</text></svg>`,
      'Mystery seed',
      'Always something your book doesn’t have',
      { l: 2, d: 1, b: 2 },
      w.sh.sd,
    ) +
    (w.sh.k.length ? '' : '<p>You’ve cleaned me out. You’re good at shopping.</p>');
}
function openShop() {
  shop();
  $('sh-s').textContent = 'Tanuki: ' + pick(SHOPSAY);
  if (!$('d-shop').open) {
    $('d-shop').showModal();
    $('d-shop').scrollTop = 0;
  }
}
$('sh-g').onclick = e => {
  const b = e.target.closest('[data-k]');
  if (!b || b.disabled) return;
  const k = b.dataset.k,
    w = bag(),
    n = k == 'seed' ? { l: 2, d: 1, b: 2 } : GOODS.find(g => g[0] == k)[1];
  if (!has(n)) return;
  pay(n);
  if (k == 'seed') {
    w.sh.sd = 1;
    S.seeds++;
  } else S.own[k] = 1;
  save();
  walkUI();
  bubbles();
  shop();
  chime();
  $('sh-s').textContent =
    'Tanuki: ' +
    (k == 'seed'
      ? 'Plant it and find out. I don’t know either.'
      : k.startsWith('sk')
        ? 'Tap Decor at home to put it up.'
        : k.startsWith('rc')
          ? 'Tap Decor at home to play it. Your plants will learn it too.'
          : 'Tap a plant, then Visit, to change its pot.');
};

// 布置、小物
/* 布置 */
let was = 0;
function dress() {
  const s = SKIN[S.skin || 0];
  $('cab').style.setProperty('--wood', s.f);
  $('cab').style.setProperty('--wood2', s.d);
  $('deco').innerHTML = s.t;
  $('cab').style.marginTop = s.t ? '36px' : '10px';
}
function room() {
  $('rm-s').innerHTML = SKIN.map((x, i) => {
    const o = !i || own('sk' + i);
    return `<button data-s="${i}" aria-pressed="${i == (S.skin || 0)}" class="${o ? '' : 'lock'}">${cabPic(i)}<span>${x.n}</span></button>`;
  }).join('');
  $('rm-r').innerHTML = SONG.map((x, i) => {
    const o = !i || own('rc' + i);
    return `<button data-r="${i}" aria-pressed="${i == songNo}" class="${o ? '' : 'lock'}">${disc(i)}<span>${x.n}</span></button>`;
  }).join('');
  const n = Object.keys(POTS).filter(k => own('pt' + k)).length;
  $('rm-p').textContent = n ? 'Pots are changed on the plant: tap one, then Visit.' : '';
}
$('decor').onclick = () => {
  was = S.song || 0;
  $('rm-t').textContent = 'For what you don’t have yet, find the tanuki at the market. You can try the records first.';
  room();
  $('d-room').showModal();
  $('d-room').scrollTop = 0;
};
$('rm-s').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  const i = +b.dataset.s;
  if (i && !own('sk' + i)) {
    $('rm-t').textContent = '“' + SKIN[i].n + '” isn’t yours yet. The tanuki brings different things every day.';
    return;
  }
  S.skin = i;
  save();
  dress();
  room();
  $('rm-t').textContent = 'All set: ' + SKIN[i].n;
  ping(SCALE[5], 0.2, 0.9);
};
$('rm-r').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  const i = +b.dataset.r,
    o = !i || own('rc' + i);
  audio();
  setSong(i);
  if (o) {
    S.song = i;
    was = i;
    save();
  }
  room();
  $('rm-t').textContent = (o ? 'Now playing: ' : 'Just trying it. Stops when you close this: ') + SONG[i].n;
};
$('d-room').addEventListener('close', () => setSong(was));
function potRow(p) {
  const k = Object.keys(POTS).filter(k => own('pt' + k)),
    r = $('pl-pots');
  r.hidden = !k.length;
  r.innerHTML = k.length
    ? [['', 'Original'], ...k.map(x => [x, POTS[x][0]])]
        .map(([x, n]) => `<button data-p="${x}" aria-pressed="${(p.pot || '') == x}">${n}</button>`)
        .join('')
    : '';
}
$('pl-pots').onclick = e => {
  const b = e.target.closest('button');
  if (!b || !shown) return;
  shown.pot = b.dataset.p || undefined;
  save();
  row();
  potRow(shown);
  $('pl-pic').innerHTML = E(0, 77, 56, 6, I, 'opacity=".22"') + full(shown, 1);
  ping(SCALE[4], 0.2, 0.8);
};
/* 小物：送給植物，擺在花盆旁邊 */
const LOVE = Object.keys(MEET).reduce((o, k) => {
  const [a, b] = k.split('-');
  o[b] = ITEM.findIndex(x => x[0] == a);
  return o;
}, {});
const THX = [
  'It looked at it for a long time and said: “I’ll take good care of this.”',
  'It moved the little thing slightly closer to itself.',
  '“It’s perfect here,” it said, and stood up straighter.',
  'It didn’t say anything, but its leaves have been facing that way ever since.',
];
function gift(p, i) {
  p.toy = i;
  S.gv ||= {};
  const k = p.sp + '-' + i,
    n = !S.gv[k];
  if (n) {
    S.gv[k] = 1;
    p.fp = (p.fp || 0) + (LOVE[p.sp] === i ? 6 : 3);
  }
  save();
  row();
  sing(p, 0.3);
  return LOVE[p.sp] === i ? '“…How did you know.” It’s been waiting for this for ages.' : pick(THX);
}
function toyRow(p) {
  const h = Object.keys(bag().it),
    r = $('pl-toys');
  r.hidden = !h.length;
  r.innerHTML = h.length
    ? `<span>Beside it</span><button data-t="" aria-pressed="${p.toy == null}">None</button>` +
      h
        .map(i => `<button data-t="${i}" aria-pressed="${p.toy == i}" aria-label="${ITEM[i][2]}">${icon(+i)}</button>`)
        .join('')
    : '';
}
$('pl-toys').onclick = e => {
  const b = e.target.closest('button');
  if (!b || !shown) return;
  const t = b.dataset.t;
  if (t === '') {
    delete shown.toy;
    save();
    row();
  } else $('pl-say').textContent = ITEM[t][2] + ': ' + gift(shown, +t);
  toyRow(shown);
  $('pl-pic').innerHTML = E(0, 77, 56, 6, I, 'opacity=".22"') + full(shown, 1);
};
let held = null;
$('bag-g').onclick = () => {
  if (held == null || !mate) return;
  const t = gift(mate, held);
  walkUI();
  $('d-bag').close();
  said(mate.name + ' took the “' + ITEM[held][2] + '”. ' + t + ' You’ll see it next to the pot when you get home.', held);
};

// 出門和回家的過場
/* ---------- 過場：出門與回家 ---------- */
const SAYGO = ['Off we go', 'Come on, let’s look', 'Who will we meet today'],
  SAYHOME = ['Home again', 'We walked so far today', 'Open up, it’s us'];
function tripArt(back) {
  const R = (x, y, w, h, r, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,
    bush = (x, c) =>
      `<g transform="translate(${x} 528)">${R(-6, -40, 12, 44, 2, '#8a5a3c') + O(-20, -60, 32, c) + O(20, -64, 36, c) + O(0, -92, 32, c)}</g>`,
    pine = (x, z) =>
      `<g transform="translate(${x} 528) scale(${z})">${R(-6, -20, 12, 24, 2, '#8a5a3c') + P('M0 -150L-34 -90H-16L-46 -48H-22L-54 -14H54L22 -48H46L16 -90H34z', 'var(--t1)')}</g>`;
  const hs = `<g transform="translate(${back ? -420 + 250 : 250} 530) scale(.780)">${houseArt(1)}</g>`;
  $('trip').innerHTML =
    `<svg viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g class="n st" fill="#fff">${O(260, 160, 3) + O(420, 90, 2.4) + O(540, 200, 3) + O(340, 260, 2.2) + O(600, 110, 2.4)}</g>${night() ? `<g transform="translate(${270 + arc() * 270} 210)">${moonArt(52)}</g>` : `<g opacity="${clearSky() ? 1 : 0.4}">${O(270 + arc() * 270, 210, 70, 'var(--halo)') + O(270 + arc() * 270, 210, 52, 'var(--orb)')}</g>`}<use href="#deck" class="ov" transform="translate(40 60)"/><g id="tc" class="fc" fill="var(--cl)"><path d="M120 300q4-28 34-24q14-26 42-12q30-8 34 20q26 2 22 20h-140q-8-2 8-4zM560 380q4-28 34-24q14-26 42-12q30-8 34 20q26 2 22 20h-140q-8-2 8-4zM330 210q4-18 24-16q12-18 30-6q22-4 24 14q16 2 12 12h-96q-6-2 6-4z"/></g>
    <g id="tf"><path d="M-300 520C-180 420 -40 450 100 470S360 400 520 450S820 430 960 460S1180 440 1300 480V800H-300z" fill="var(--h1)"/></g><rect y="522" width="800" height="280" fill="var(--h2)"/><g id="tw">${[-560, -180, 110, 480, 700, 920, 1190, 1420].map((x, i) => (i % 2 ? bush(x, 'var(--t1)') : pine(x, 1))).join('') + hs}</g><path d="M0 560H800V640H0z" fill="var(--path)"/><g id="tl" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6">${Array.from({ length: 26 }, (_, i) => `<path d="M${-700 + i * 90} 602h38"/>`).join('')}</g><rect y="640" width="800" height="160" fill="var(--h3)"/>
    <ellipse id="ts" cx="400" cy="598" rx="58" ry="9" fill="#3a2748" opacity=".25"/><g id="tp"><g transform="translate(400 520)${back ? ' scale(-1 1)' : ''}">${mate ? `<g>${L('M-30 18L-84 -34', '#8a5a3c', 6) + P('M-104 -58C-112 -28 -70 -14 -62 -36C-58 -54 -84 -64 -104 -58z', '#ff8b7b') + P('M-84 -58l-12 -14l16 4l6 -14l6 18z', '#e06a5a')}</g><g${back ? ' transform="scale(-1 1)"' : ''}>${gear() + full(mate, 1)}</g>` : ''}</g></g>
    <text x="400" y="722" font-size="40" text-anchor="middle" fill="#fff" font-family="Huninn,'PingFang TC','Microsoft JhengHei',sans-serif">${pick(back ? [...SAYHOME, ...(home().n ? ['Back to ' + home().n + ''] : [])] : SAYGO)}</text></svg><canvas class="fx" id="fx-t" data-g=".7"></canvas>`;
}
async function trip(home, from, mid, to) {
  const el = $('trip');
  if (tripping) return;
  if (calm || !el.showPopover) {
    mid();
    return;
  }
  tripping = true;
  const at = r => `${r.left + r.width / 2}px ${r.top + r.height / 2}px`,
    big = Math.hypot(innerWidth, innerHeight) + 20,
    d = home ? 1 : -1;
  try {
    el.dataset.t = home ? tnow() : $('scene').dataset.t;
    el.dataset.w = wxc;
    el.dataset.b = bow() ? 1 : 0;
    tripArt(home);
    el.showPopover();
    pour();
    const run = (id, k, o) =>
      $(id).animate(k, {
        duration: 2500,
        fill: 'both',
        easing: home ? 'cubic-bezier(.2,.5,.4,1)' : 'cubic-bezier(.5,0,.7,.7)',
        ...o,
      });
    run('tw', [{ transform: 'none' }, { transform: `translateX(${home ? 420 : -640}px)` }]);
    run('tl', [{ transform: 'none' }, { transform: `translateX(${home ? 420 : -640}px)` }]);
    run('tf', [{ transform: 'none' }, { transform: `translateX(${d * 110}px)` }]);
    run('tc', [{ transform: 'none' }, { transform: `translateX(${d * 46}px)` }]);
    const H = 310,
      hopk = [
        { transform: 'none', easing: 'cubic-bezier(.2,.7,.4,1)' },
        { transform: `translateY(-62px) rotate(${home ? -5 : 5}deg)`, easing: 'cubic-bezier(.6,0,.8,.4)' },
        { transform: 'none' },
      ];
    $('tp').style.transformBox = 'fill-box';
    $('tp').style.transformOrigin = '50% 100%';
    $('tp').animate(hopk, { duration: H, iterations: 6, delay: 240 });
    $('ts').style.transformBox = 'fill-box';
    $('ts').style.transformOrigin = 'center';
    $('ts').animate([{ transform: 'none' }, { transform: 'scale(.6)' }, { transform: 'none' }], {
      duration: H,
      iterations: 6,
      delay: 240,
    });
    for (let i = 0; i < 6; i++) setTimeout(() => tap('tick'), 240 + (i + 1) * H);
    audio();
    if (ac && !mute)
      for (let i = 0; i < 6; i++) {
        const m = PEN[home ? 6 - i : i + 1],
          t = ac.currentTime + 0.24 + ((i + 1) * H) / 1000;
        if (mate) voice(mate.sp, m, t, 0.26, 0.22);
        else bell([[1, 0.7, 0.6]], mtof(m), t, 0.2);
      }
    const a = at(from.getBoundingClientRect());
    await el.animate([{ clipPath: `circle(0px at ${a})` }, { clipPath: `circle(${big}px at ${a})` }], {
      duration: 460,
      easing: 'cubic-bezier(.5,0,.6,1)',
      fill: 'both',
    }).finished;
    $('walk').classList.add('busy');
    mid();
    el.hidePopover();
    el.showPopover();
    await new Promise(r => setTimeout(r, 1560));
    const q = at((to() || document.body).getBoundingClientRect());
    await el.animate([{ clipPath: `circle(${big}px at ${q})` }, { clipPath: `circle(0px at ${q})` }], {
      duration: 560,
      easing: 'cubic-bezier(.4,0,.5,1)',
      fill: 'both',
    }).finished;
    hop(to());
  } catch (e) {
    if (home ? $('d-walk').open : !$('d-walk').open) mid();
  }
  try {
    el.hidePopover();
  } catch (e) {}
  for (const x of el.getAnimations()) x.cancel();
  el.innerHTML = '';
  $('walk').classList.remove('busy');
  tripping = false;
  pour();
}
function leave(p) {
  if (tripping) return;
  unpop();
  mate = p;
  const c = cell(p);
  trip(false, c ? c.parentNode : $('go-walk'), stroll, () => $('w-mate').firstElementChild || $('w-mate'));
}
$('go-walk').onclick = () => {
  if (tripping) return;
  if (sip) sipOff();
  if (taking) {
    unpick();
    tag();
    return;
  }
  const W = win().filter(Boolean);
  if (W.length < 2) {
    mate = W[0] || null;
    if (mate) leave(mate);
    else trip(false, $('go-walk'), stroll, () => $('w-mate'));
    return;
  }
  unpick();
  unpop();
  taking = 1;
  $('grid').classList.add('pick');
  const t = $('tag'),
    a = document.createElement('span'),
    b = document.createElement('button');
  t.textContent = '';
  a.textContent = 'Who’s coming with you? Tap one.';
  b.textContent = 'Not now';
  b.onclick = () => {
    unpick();
    tag();
  };
  t.append(a, b);
  touched = Date.now();
  for (const p of W) hop(cell(p));
};
$('w-home').onclick = e => {
  if (tripping) return;
  trip(
    true,
    e.currentTarget,
    () => $('d-walk').close(),
    () => (mate && cell(mate)) || $('cab'),
  ).then(homeFull);
};

// 門口：小屋、開門
/* ---------- 門口：打開之前，先看到房子 ---------- */
let opening = false,
  lamp = null,
  gbT = 0,
  awayAt = 0;
const GL = {
  bell: [
    '“Who is it?” “It’s me.” “Oh, it’s not locked.”',
    'Someone inside whispers: “Coming, coming.”',
    'Ding-dong. Panic in the window, then everyone acts calm.',
    '“Don’t come in yet, I haven’t combed my leaves.”',
  ],
  mat: ['There’s nothing under the doormat. It’s a little embarrassed.', 'The doormat says “glad you’re back”.', 'You patted the doormat. It sneezed.'],
  mail: ['The letterbox is empty. It’s just been dusted.', 'There’s only a leaf inside. It looks like junk mail.'],
  cat: [
    'The cat looked at you and moved its tail to let you past.',
    'It says it isn’t waiting for you. It just happens to be at the door.',
    'The cat yawned. So did you.',
  ],
  catw: ['The cat’s sheltering. It says it saw this roof first.'],
  attic: ['The attic curtain moved.', 'Someone’s moving things around in the attic. And moving them back.', 'There was a pair of eyes. They saw you and ducked.'],
  snow: ['The snowman says: “I have to go soon. But soon can be a long time.”', 'You straightened the snowman’s nose. It looks much more awake.'],
  pud: ['Splat.', 'The splash jumped up to say hi.', 'You stepped in it, and the house inside wobbled too.'],
  lamp1: ['The light’s on. The moths say thank you.'],
  lamp0: ['The light’s off. The stars feel less shy now.'],
  chim: ['The chimney puffed out a heart, then said it didn’t mean to.', 'It smells like someone’s making soup.'],
  pot: ['This one’s fake. It says it knows, but it’s trying hard.', 'You watered it a little. It was very moved, although it’s plastic.'],
};
const HI = {
  sun: ['You’re back. Hot out there, isn’t it.', 'Come in, come in, it’s cooler inside.'],
  fair: ['You’re back. I saved you a piece of today’s light.', 'You opened the door, and the light came in with you.'],
  cloud: ['You’re back. Your hair’s a bit messy. It suits you.', 'Did the wind follow you in? It’s fine, let it sit down.'],
  drizzle: ['Did you get wet? Sit down first.', 'It’s muttering out there. We’re muttering in here.'],
  rain: ['Come in quick, it’s pouring.', 'You left all the rain outside. Good.'],
  storm: ['You came. Ignore the loud one.', 'We were counting thunder. We stopped when we got to you.'],
  snow: ['Come in quick. Let the snow wait by the door.', 'Your nose is red. Same as me, and I’m a flower.'],
  night: ['You’re back. We left the light on for you.', 'Long day. You only have to take your shoes off.'],
};
function gateArt() {
  const R = (x, y, w, h, r, f, o = '') =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`,
    s = SKIN[S.skin || 0],
    W = win().filter(Boolean),
    H = (k, n, art, hit) =>
      `<g class="gh" data-h="${k}" role="button" tabindex="0" aria-label="${n}"><path d="${hit}" fill="#fff" opacity="0"/>${art}</g>`;
  const pw = i => {
    const x = i ? 362 : 118,
      a = [W[i * 2], W[i * 2 + 1]];
    return `<g transform="translate(${x} 356) scale(.900)">${R(-50, -50, 100, 98, 8, s.d) + R(-43, -43, 86, 84, 5, 'var(--gw)')}<path d="M-43 41L-8 -43H14L-21 41z" fill="#fff" opacity=".22"/>${a.map((p, j) => (p ? H('p' + (i * 2 + j), esc(p.name), `<g transform="translate(${j ? 21 : -21} 18) scale(.300)">${full(p, 1)}</g>`, `M${j ? 0 : -43} -43h43v84h-43z`) : '')).join('')}<path d="M0 -43V41" stroke="${s.f}" stroke-width="5"/>${R(-58, 42, 116, 13, 5, s.f)}</g>`;
  };
  const tree = (x, y, k, c) =>
      `<g transform="translate(${x} ${y}) scale(${k})">${R(-7, -46, 14, 52, 3, '#8a5a3c') + O(-26, -74, 38, c) + O(26, -78, 42, c) + O(0, -116, 40, c)}<g class="qs">${P('M-40 -120Q-34 -158 0 -158Q34 -158 40 -120Q24 -132 10 -124Q-8 -134 -20 -124Q-32 -130 -40 -120z', '#fff')}</g></g>`,
    d = new Date(now()),
    md = (d.getMonth() + 1) * 100 + d.getDate(),
    xmas = md >= 1201 && md <= 1231;
  $('g-art').innerHTML =
    `<path d="M-1600 470C-1000 380 -500 420 -200 440S200 360 520 410S1100 380 2100 460V900H-1600z" fill="var(--h1)"/><path d="M-1600 520C-900 440 -300 470 60 470S500 440 800 468S1500 440 2100 500V1400H-1600z" fill="var(--h2)"/>${tree(-190, 508, 1.15, 'var(--h3)') + tree(-60, 506, 0.95, 'var(--t1)') + tree(548, 506, 1.05, 'var(--t1)') + tree(690, 510, 1.2, 'var(--h3)') + tree(-420, 508, 1, 'var(--t1)') + tree(920, 508, 1, 'var(--t1)')}
  <path d="M-1600 540C-800 500 -200 512 240 506S900 500 2100 540V1500H-1600z" fill="var(--h3)"/><path d="M200 506H280C296 560 340 610 400 900H80C140 610 184 560 200 506z" fill="var(--path)"/>
  ${H('chim', 'chimney', `<g class="smk">${O(135, 84, 9, '#fff') + O(141, 66, 12, '#fff') + O(133, 44, 15, '#fff')}</g>` + R(116, 96, 38, 96, 3, '#c96d45') + R(110, 92, 50, 13, 4, '#9a5a3c') + `<g class="qs">${R(110, 86, 50, 9, 4, '#fff')}</g>`, 'M104 60H166V180H104z')}
  ${R(62, 256, 356, 250, 4, '#fff4e2') + R(368, 256, 50, 250, 4, '#e6cdb6')}<g stroke="#ecd9bd" stroke-width="3" stroke-linecap="round"><path d="M92 440h26M150 462h30M96 486h20M300 446h30M318 478h24"/></g>
  ${P('M14 268L240 74L466 268z', '#ff7a5c') + P('M240 74L466 268H350z', '#d95a43')}<g fill="none" stroke="#e0634a" stroke-width="4" stroke-linecap="round" opacity=".75"><path d="M196 132q10 11 21 0q11 11 21 0q11 11 21 0M150 172q11 11 22 0M286 172q11 11 22 0M104 214q11 11 22 0q11 11 22 0q11 11 22 0M300 214q11 11 22 0q11 11 22 0q11 11 22 0"/></g>${R(4, 258, 472, 17, 8, '#c9583a')}
  <g class="qs">${P('M12 262L240 66L468 262Q450 274 430 262Q410 276 392 260Q372 270 356 250L240 146L128 246Q112 268 94 258Q74 276 56 262Q34 274 12 262z', '#fff') + P('M240 66L468 262Q450 274 430 262Q410 276 392 260Q372 270 356 250L240 146z', '#dbe6f3')}</g>
  ${H('attic', 'attic window', O(240, 204, 33, '#c9583a') + O(240, 204, 26, 'var(--gw)') + `<clipPath id="gat"><circle cx="240" cy="204" r="26"/></clipPath><g clip-path="url(#gat)"><g class="pk"><g transform="translate(240 236) scale(.250)">${full(W[4] || W[0] || idlePot, W.length ? 1 : 0)}</g></g></g>` + L('M240 178V230M214 204H266', '#c9583a', 5), 'M200 164H280V244H200z')}
  ${pw(0) + pw(1)}${H('plate', 'House sign', `<g transform="translate(240 308)">${plateArt()}</g>`, 'M160 274H330V338H160z')}
  <g>${P('M190 506V392A50 50 0 0 1 290 392V506z', s.d)}<clipPath id="gdc"><path d="M200 506V394A40 40 0 0 1 280 394V506z"/></clipPath><g clip-path="url(#gdc)">${
    R(196, 340, 90, 170, 0, '#ffe6a3') +
    R(196, 484, 90, 30, 0, '#e8b678') +
    O(240, 366, 34, '#fff6cf') +
    R(210, 428, 60, 5, 2, s.f) +
    R(210, 462, 60, 5, 2, s.f) +
    W.slice(0, 6)
      .map(
        (p, i) => `<g transform="translate(${220 + (i % 3) * 20} ${i < 3 ? 421 : 455}) scale(.105)">${full(p, 1)}</g>`,
      )
      .join('')
  }</g>
  <g id="g-light" opacity="0">${P('M200 506H280L372 700H108z', '#fff0b0', 'opacity=".55"')}</g>
  <g id="g-door" class="gh" data-h="door" role="button" tabindex="0" aria-label="Open the door and go in">${P('M200 506V394A40 40 0 0 1 280 394V506z', '#9a5a3c') + P('M262 361A40 40 0 0 1 280 394V506H262z', '#7f4830') + L('M221 366V506M241 356V506', '#874c31', 2.5)}${
    xmas
      ? `<g fill="none">${L('M240 382m-17 0a17 17 0 1 0 34 0a17 17 0 1 0 -34 0', '#3a9671', 9)}</g>${[
          [223, 382],
          [235, 398],
          [252, 394],
          [256, 376],
          [240, 365],
          [228, 370],
        ]
          .map(([x, y], i) => O(x, y, 3, i % 2 ? '#ffd460' : '#ff6f61'))
          .join('')}${P('M240 399l-11 -6v12zM240 399l11 -6v12z', '#e8505b') + O(240, 399, 3.5, '#c23a48')}`
      : R(222, 370, 36, 28, 5, '#fff3b8') + O(234, 384, 2.4, I) + O(246, 384, 2.4, I) + L('M236 390q4 3 8 0', I, 2)
  }
    ${(EN ? R(205, 424, 70, 25, 4, '#fff4e2') : R(212, 424, 56, 25, 4, '#fff4e2')) + L('M220 424L240 412L260 424', '#fff4e2', 2)}<text x="240" y="442" font-size="${EN ? 12 : 15}" text-anchor="middle" fill="${I}" font-family="Huninn,'PingFang TC','Microsoft JhengHei',sans-serif">Mumbling</text>${O(270, 464, 5.5, '#ffd460') + O(268.5, 462.5, 1.8, '#fff')}</g></g>
  ${R(180, 504, 120, 13, 4, '#e6cdb6') + R(172, 515, 136, 12, 4, '#d2b698')}<g class="qs">${R(172, 511, 136, 7, 3, '#fff')}</g>
  ${H('mat', 'doormat', P('M196 536H284L294 560H186z', '#c96d45') + L('M202 542H278M196 554H284', '#e8a27c', 3), 'M180 528H300V568H180z')}
  ${H('bell', 'doorbell', '<g transform="translate(-3 -34)">' + L('M304 372v12', '#7a4a2a', 4) + P('M292 402Q292 384 304 384Q316 384 316 402L320 408H288z', '#ffc62e') + P('M304 384Q316 384 316 402L320 408H306z', '#e0a010') + O(304, 411, 4, '#7a4a2a') + R(296, 366, 16, 7, 3, '#7a4a2a') + '</g>', 'M282 322H320V392H282z')}
  ${H('lamp', 'porch light', `<g transform="translate(0 -36)"><g class="glow">${O(176, 398, 40, '#ffe27a40') + O(176, 398, 25, '#ffe27a70')}</g>` + L('M190 378H176V386', '#5a5070', 4) + P('M164 390H188L184 414H168z', 'var(--lp)') + P('M162 391L176 381L190 391z', '#5a5070') + R(166, 412, 20, 5, 2, '#5a5070') + '</g>', 'M158 334H194V386H158z')}
  ${H('mail', 'letterbox', R(28, 452, 9, 64, 2, '#8a5a3c') + P('M6 456V432A16 16 0 0 1 22 416H46A16 16 0 0 1 62 432V456z', '#e8505b') + P('M6 456V432A16 16 0 0 1 38 432V456z', '#c23a48') + R(12, 436, 20, 4, 2, I, 'opacity=".5"') + (S.mail ? R(56, 402, 5, 32, 1, '#ffd460') + R(56, 402, 18, 13, 2, '#ffd460') : R(50, 436, 24, 6, 2, '#ffd460')) + `<g class="qs">${P('M4 430Q6 410 34 410Q62 410 64 430Q50 422 38 428Q20 420 4 430z', '#fff')}</g>`, 'M-2 398H78V518H-2z')}
  ${H('pot', 'pot plant by the door', `<g transform="translate(424 488) scale(.420)">${full({ seed: 42, sp: 14, old: 1, v: 0, name: '', c: ['#6fd0a0', '#3a9671', '#ffe27a'] }, 1)}</g>`, 'M392 408H456V524H392z')}
  <g class="qd">${H('cat', 'cat', `<g transform="translate(330 134)">${CATART}</g>`, 'M286 98H364V166H286z')}</g><g class="qr">${H('catw', 'cat sheltering from the rain', `<g transform="translate(334 480)">${CATART}</g>`, 'M292 446H368V508H292z')}</g>
  <g class="qr">${[
    [118, 556, 1.1],
    [372, 566, 1.2],
    [236, 602, 1.3],
  ]
    .map(([x, y, k], i) =>
      H(
        'pud',
        'puddle',
        `<g transform="translate(${x} ${y}) scale(${k})">${E(0, 0, 46, 10, 'var(--pd)') + E(0, -2, 39, 6.5, '#fff', 'opacity=".28"') + L('M-20 -2q7 -4 14 0M6 1q8 -4 16 0', '#fff', 2.4, 'opacity=".8"')}</g>`,
        `M${x - 50 * k} ${y - 16 * k}h${100 * k}v${32 * k}h${-100 * k}z`,
      ),
    )
    .join('')}</g>
  <g class="qs">${H('snow', 'snowman', `<g transform="translate(108 548)">${E(0, 2, 34, 7, I, 'opacity=".14"') + O(0, -20, 25, '#fff') + O(0, -56, 18, '#fff') + P('M20 -36A25 25 0 0 1 -14 1Q18 0 20 -36z', '#d6e2f1') + O(-6, -59, 2.4, I) + O(7, -59, 2.4, I) + P('M0 -54l17 4l-17 3z', '#ff9f2e') + L('M-20 -26L-40 -40M20 -28L38 -44', '#8a5a3c', 3.5) + L('M-14 -41Q0 -34 14 -41M9 -40L15 -24', '#e8505b', 6) + O(0, -20, 2.4, I) + O(0, -10, 2.4, I)}</g>`, 'M64 470H152V558H64z')}</g>
  <g class="snl">${S.mail ? `<g transform="translate(322 548) scale(.620)"><path d="M6 60C6 47 20 50 30 51H64C71 51 71 38 73 29C76 19 90 20 89 32C88 47 83 62 68 62H9Q6 62 6 60z" fill="#ffdcb4"/>${L('M77 22L75 9M85 23L89 10', '#ffdcb4', 4) + O(75, 8, 3.4, I) + O(89, 9, 3.4, I) + O(38, 34, 24, '#ff8f6b') + L('M38 34q-8 -2 -6 -9q4 -9 14 -4q10 8 2 20q-12 10 -24 0', '#c9583a', 4)}<g transform="rotate(-9 36 8)">${R(18, -4, 36, 24, 3, '#fff') + L('M19 -2L36 10L53 -2', '#d9cfe6', 2.5) + O(36, 9, 4.5, '#ff5a6a')}</g></g>` : ''}</g>`;
}
const CATART =
  P('M-20 24C-30 6 -20 -8 -8 -10L-10 -26L-1 -19H7L16 -26L15 -8C18 6 16 18 12 24z', I) +
  L('M-18 22C-36 22 -38 4 -28 0', I, 6) +
  `<g class="eye">${O(-1, -10, 1.9, '#ffe27a') + O(8, -10, 1.9, '#ffe27a')}</g>`;
const lampOn = () => lamp ?? ($('scene').dataset.t != 'day' || wxc == 'storm'),
  lampUI = () => $('gate').classList.toggle('lamp', lampOn());
function gsay(el, t, who) {
  const o = $('g-b');
  o.textContent = '';
  if (who) {
    const n = document.createElement('small');
    n.textContent = who;
    o.append(n);
  }
  o.append(t);
  o.hidden = false;
  o.style.animation = 'none';
  o.offsetWidth;
  o.style.animation = '';
  const b = el.getBoundingClientRect(),
    W = $('gate').clientWidth,
    x = b.left + b.width / 2,
    l = Math.max(8, Math.min(W - o.offsetWidth - 8, x - o.offsetWidth / 2)),
    up = b.top - o.offsetHeight - 12;
  o.className = up > 70 ? 'dn' : 'up';
  o.style.left = l + 'px';
  o.style.top = (up > 70 ? up : b.bottom + 12) + 'px';
  o.style.setProperty('--ax', Math.max(18, Math.min(o.offsetWidth - 18, x - l)) + 'px');
  clearTimeout(gbT);
  gbT = setTimeout(() => (o.hidden = true), 4600);
}
function gateHit(k, g) {
  audio();
  const bob = () => {
      if (calm) return;
      g.style.transformBox = 'fill-box';
      g.style.transformOrigin = '50% 100%';
      g.animate(MOVE.wob, { duration: 520, easing: 'ease-in-out' });
    },
    T = (n, v = 0.16) => ping(SCALE[n], v, 0.8, 'triangle');
  if (k == 'door') {
    enter();
    return;
  }
  porchTouch(k);
  if (k == 'plate') {
    T(4);
    openHome();
    return;
  }
  if (k[0] == 'p' && /\d/.test(k[1])) {
    const p = win().filter(Boolean)[+k[1]];
    if (!p) return;
    sing(p, 0.2);
    if (!calm)
      g.firstElementChild.nextElementSibling.animate(
        [{ translate: '0 0' }, { translate: '0 -7px' }, { translate: '0 0' }],
        { duration: 360 },
      );
    gsay(g, mutter(p), p.name);
    return;
  }
  if (k == 'bell') {
    bob();
    cnt('bell');
    save();
    if (ac && !mute) {
      const t = ac.currentTime + 0.02;
      for (const [m, x] of [
        [76, 0],
        [72, 0.42],
      ])
        bell(
          [
            [1, 0.7, 1.7],
            [2.76, 0.2, 0.7],
            [5.4, 0.06, 0.3],
          ],
          mtof(m),
          t + x,
          0.2,
        );
    }
    gsay(g, pick(GL.bell));
    return;
  }
  if (k == 'lamp') {
    lamp = !lampOn();
    lampUI();
    T(lamp ? 6 : 3);
    gsay(g, pick(lamp ? GL.lamp1 : GL.lamp0));
    return;
  }
  if (k == 'mat') {
    bob();
    T(2);
    const d = today() + '-' + slotH();
    if (S.mat !== d && Math.random() < 0.5) {
      S.mat = d;
      const m = pick([...'lbcaf']);
      bag().m[m] = (bag().m[m] || 0) + 1;
      save();
      chime();
      gsay(g, `Under the doormat there’s ${aMat(m)}. Someone left it there for you.`);
      return;
    }
    gsay(g, pick(GL.mat));
    return;
  }
  if (k == 'mail') {
    bob();
    T(4);
    gsay(g, S.mail ? 'You’ve got post today! The snail wants to hand it over in person. It’s queuing at the door.' : pick(GL.mail));
    return;
  }
  if (k == 'pud') {
    splashS();
    bob();
    if (Math.random() < 0.6) gsay(g, pick(GL.pud));
    return;
  }
  if (k == 'cat' || k == 'catw') {
    bob();
    if (ac && !mute) {
      const t = ac.currentTime + 0.02;
      blow('triangle', 560, t, 0.08, 0.34, { a: 0.07, vib: 7, dep: 0.012, slide: -0.2, end: -0.32, cut: 1900 });
    }
    gsay(g, pick(GL[k]));
    return;
  }
  bob();
  T(k == 'attic' ? 7 : k == 'snow' ? 8 : 5);
  gsay(g, pick(GL[k]));
}
$('g-art').onclick = e => {
  const g = e.target.closest('.gh');
  if (g && !opening) gateHit(g.dataset.h, g);
};
$('g-art').addEventListener('keydown', e => {
  const g = e.target.closest('.gh');
  if (g && (e.key == 'Enter' || e.key == ' ')) {
    e.preventDefault();
    if (!opening) gateHit(g.dataset.h, g);
  }
});
$('g-orb').onclick = () => {
  const a = ['day', 'dusk', 'night'],
    t = a[(a.indexOf($('scene').dataset.t) + 1) % 3];
  audio();
  lamp = null;
  sky(t);
  lampUI();
  ping(SCALE[t == 'night' ? 2 : t == 'dusk' ? 4 : 7], 0.16, 1);
  gsay(
    $('g-orb'),
    t == 'night'
      ? clearSky()
        ? moonN() +
          '. ' +
          (lit() > 0.9 ? 'Bright enough to read by.' : lit() < 0.1 ? 'The stars are on shift tonight.' : 'It’s a little different every day.')
        : 'The moon’s behind the clouds. You can’t see it, but it’s there.'
      : t == 'dusk'
        ? 'It’s dusk. The windows light up one square at a time.'
        : 'It’s morning. The house had a stretch.',
  );
};
const locked = v => {
  $('scene').inert = $('panel').inert = v;
  document.documentElement.style.overflow = v ? 'hidden' : '';
};
function toGate() {
  if (playing) $('band').click();
  unpick();
  unpop();
  zone = 'gate';
  lamp = null;
  gateArt();
  lampUI();
  $('g-b').hidden = true;
  earphones();
  $('gate').hidden = false;
  locked(true);
  skies();
  if (ac) outF();
}
const outF = () => {
  mood();
};
/* 開門：敲兩下、門打開、光照出來、走進去 */
async function enter() {
  const G = $('gate');
  if (opening || G.hidden) return;
  opening = true;
  audio();
  if (!$('g-hp').hidden) {
    S.hp = 1;
    save(1);
  }
  $('g-b').hidden = true;
  $('g-t').hidden = true;
  const A = [],
    run = (id, k, o) => {
      const a = (typeof id == 'string' ? $(id) : id).animate(k, { fill: 'both', easing: 'ease-in-out', ...o });
      A.push(a);
      return a.finished;
    };
  let fin = 0;
  const done = () => {
    if (fin) return;
    fin = 1;
    G.hidden = true;
    for (const a of A) a.cancel();
    locked(false);
    $('g-t').hidden = false;
    opening = false;
    zone = 'home';
    skies();
    show();
    arrive();
  };
  const knock = () => {
    tap('light');
    setTimeout(() => tap('light'), 165);
    if (ac && !mute)
      for (const x of [0, 0.16]) {
        const t = ac.currentTime + 0.02 + x;
        bell(
          [
            [1, 1, 0.09],
            [2.3, 0.5, 0.05],
          ],
          190,
          t,
          0.4,
        );
        hiss(t, 0.03, 0.12, 'lowpass', 900);
      }
  };
  if (calm) {
    knock();
    done();
    return;
  }
  setTimeout(done, 4200);
  try {
    const D = $('g-door');
    D.style.transformBox = 'fill-box';
    D.style.transformOrigin = '0 50%';
    knock();
    await run(
      D,
      [
        { transform: 'none' },
        { transform: 'scale(.985)' },
        { transform: 'none' },
        { transform: 'scale(.985)' },
        { transform: 'none' },
      ],
      { duration: 330 },
    );
    zone = 'home';
    mood();
    if (ac && !mute) {
      const t = ac.currentTime + 0.02;
      blow('sawtooth', 150, t, 0.03, 0.4, { cut: 900, a: 0.12, vib: 13, dep: 0.03, slide: -0.25, end: 0.3 });
      [67, 72, 76, 79].forEach((m, i) =>
        bell(
          [
            [1, 0.7, 1.6],
            [2, 0.2, 0.9],
          ],
          mtof(m),
          t + 0.35 + i * 0.09,
          0.13,
        ),
      );
    }
    tap('mid');
    run('g-light', [{ opacity: 0 }, { opacity: 1 }], { duration: 520 });
    await run(D, [{ transform: 'none' }, { transform: 'scaleX(.17) skewY(-10deg)' }], {
      duration: 560,
      easing: 'cubic-bezier(.45,0,.2,1)',
    });
    run('g-h', [{ transform: 'none' }, { transform: 'scale(7.500)' }], {
      duration: 860,
      easing: 'cubic-bezier(.6,0,.85,.55)',
    });
    run('g-sky', [{ transform: 'none' }, { transform: 'scale(1.350)' }], {
      duration: 860,
      easing: 'cubic-bezier(.6,0,.85,.55)',
    });
    await run('g-fade', [{ opacity: 0 }, { opacity: 0, offset: 0.42 }, { opacity: 1 }], { duration: 820 });
    show();
    $('scene').scrollIntoView({ block: 'start' });
    const p = run(G, [{ opacity: 1 }, { opacity: 0 }], { duration: 420 });
    [...$('grid').children].forEach((b, i) => setTimeout(() => hop(b.firstElementChild), 120 + i * 55));
    await p;
  } catch (e) {}
  done();
}
function arrive() {
  touched = Date.now();
  if (guideHome()) return;
  const W = win().filter(Boolean);
  if (W.length && mode() == 'idle')
    setTimeout(() => {
      if (
        zone == 'home' &&
        $('pop').hidden &&
        !document.querySelector('dialog[open]') &&
        mode() == 'idle' &&
        !moving &&
        !taking &&
        !playing
      ) {
        const g = W.find(gifty);
        if (g) bubble(g, 'I’ve got something for you.');
        else bubble(pick(W), pick(night() ? HI.night : HI[wxc]), 1);
        touched = Date.now();
      }
    }, 520);
}
/* 離開半小時以上再回來，也算重新到門口 */
addEventListener('visibilitychange', () => {
  if (document.hidden) {
    awayAt = Date.now();
    return;
  }
  wake();
  if (
    awayAt &&
    Date.now() - awayAt > 18e5 &&
    zone == 'home' &&
    mode() == 'idle' &&
    !$('worry').value.trim() &&
    !document.querySelector('dialog[open]') &&
    !tripping
  )
    toGate();
});


// 門牌
/* ---------- 門牌：幫家取名字 ---------- */
const PLATE = [
  { n: 'Plain Wood', b: '#d99a55', e: '#a86c3a', t: '#3a2748', k: 0 },
  { n: 'White Enamel', b: '#fffdf7', e: '#7fb0d8', t: '#35558f', k: 4 },
  { n: 'Chalkboard', b: '#3c5a50', e: '#c98a55', t: '#fdf8e8', k: 9 },
  { n: 'Brass', b: '#e2b45a', e: '#a8772a', t: '#4a3010', k: 16 },
  { n: 'Starry Sky', b: '#2e3a78', e: '#ffd460', t: '#fff3c4', k: 25 },
  { n: 'Blossom', b: '#ffdbe4', e: '#d9839a', t: '#6a2f45', k: 36 },
  { n: 'Aurora', b: '#1d4556', e: '#7fe0c0', t: '#eafff6', k: 50 },
];
const HOMES = [
  'Lie-Flat Institute',
  'House of No Effort',
  'Deep Breath Villa',
  'Worry Later Flats',
  'Water Drinkers’ Club',
  'Daydream Ltd',
  'Busy Leaves',
  'Down to Earth',
  'Slowly Cottage',
  'Good Enough',
  'Mumble HQ',
  'Some Light Left',
];
const home = () => (S.home ||= { n: '', p: 0, m: null });
const wide = s => [...s].reduce((a, c) => a + (/[\u2e80-\uffff]/.test(c) ? 1 : 0.58), 0);
/* 寬 144 高 42，中心在 0,0 */
function plateArt(o = {}) {
  const h = home(),
    s = PLATE[o.p ?? h.p] || PLATE[0],
    n = o.n ?? h.n,
    t = n || 'Name me',
    z = Math.min(19, (h.m != null && !o.bare ? 116 : 126) / wide(t)),
    R = (x, y, w, q, r, f, z = '') => `<rect x="${x}" y="${y}" width="${w}" height="${q}" rx="${r}" fill="${f}" ${z}/>`,
    md = o.bare ? null : o.m !== undefined ? o.m : h.m;
  return (
    L('M-48 -32V-18M48 -32V-18', '#7a4a2a', 3.5) +
    R(-72, -20, 144, 42, 9, s.e) +
    R(-68, -17, 136, 34, 6, s.b) +
    (s.n == 'Starry Sky'
      ? [
          [-56, -9],
          [52, 9],
          [-46, 10],
          [40, -11],
        ]
          .map(([x, y]) => O(x, y, 1.5, '#fff'))
          .join('')
      : s.n == 'Plain Wood'
        ? L('M-58 -8H-30M22 9H56', '#c4823f', 1.6)
        : s.n == 'Blossom'
          ? [
              [-58, 8],
              [-50, -10],
              [58, 9],
              [44, -11],
            ]
              .map(
                ([x, y], i) =>
                  `<path d="M0 -4C4 -4 5 1 0 4C-5 1 -4 -4 0 -4z" fill="#ff9fb8" transform="translate(${x} ${y}) rotate(${i * 70})"/>`,
              )
              .join('')
          : s.n == 'Aurora'
            ? P(
                'M-68 -6Q-44 -18 -20 -8T28 -10T68 -7V-11Q68 -17 62 -17H-62Q-68 -17 -68 -11z',
                '#4fc0a0',
                'opacity=".55"',
              ) + P('M-68 4Q-40 -10 -8 0T68 0V-7Q44 -14 24 -8T-20 -8T-68 -6z', '#8f7fe0', 'opacity=".34"')
            : '') +
    (n
      ? ''
      : R(-61, -12, 122, 24, 4, 'none', `stroke="${s.t}" stroke-width="1.600" stroke-dasharray="4 4" opacity=".55"`)) +
    `<text x="${md != null ? -6 : 0}" y="${(z * 0.36).toFixed(1)}" font-size="${z.toFixed(1)}" text-anchor="middle" fill="${s.t}" ${n ? '' : 'opacity=".8"'} font-family="Huninn,'PingFang TC','Microsoft JhengHei',sans-serif">${esc(t)}</text>` +
    (md != null && MDX[md] ? `<g transform="translate(66 -15) scale(.400)">${stamp(MDX[md])}</g>` : '')
  );
}
const medalN = () => Object.keys(S.ach || {}).length,
  plateOK = i => medalN() >= PLATE[i].k;
function homeUI() {
  const h = home(),
    got = MD.filter(m => S.ach?.[m[0]] != null);
  $('hm-pic').innerHTML = `<svg viewBox="-92 -40 184 72" role="img" aria-label="House sign preview">${plateArt()}</svg>`;
  $('hm-p').innerHTML = PLATE.map((s, i) => {
    const o = plateOK(i);
    if (!o && s.k > 36) return ''; // 要靠隱藏的紀念章才有，拿到之前不透露
    return `<button data-p="${i}" aria-pressed="${i == h.p}" class="${o ? '' : 'lock'}"><svg viewBox="-76 -24 152 50" aria-hidden="true">${`<rect x="-72" y="-20" width="144" height="42" rx="9" fill="${s.e}"/><rect x="-66" y="-15" width="132" height="32" rx="6" fill="${s.b}"/>`}</svg><span>${o ? s.n : '???'}</span></button>`;
  }).join('');
  $('hm-mh').hidden = $('hm-m').hidden = !got.length;
  $('hm-m').innerHTML = got.length
    ? `<button data-m="" aria-pressed="${h.m == null}">None</button>` +
      got
        .map(
          m =>
            `<button data-m="${m[0]}" aria-pressed="${h.m == m[0]}" aria-label="${esc(m[2])}"><svg viewBox="-50 -50 100 100" aria-hidden="true">${stamp(m)}</svg></button>`,
        )
        .join('')
    : '';
}
function openHome() {
  $('hm-n').value = home().n;
  $('hm-t').textContent = '';
  homeUI();
  $('d-home').showModal();
  $('d-home').scrollTop = 0;
}
$('hm-n').addEventListener('input', e => {
  home().n = e.target.value.trim();
  save();
  homeUI();
});
$('hm-r').onclick = () => {
  let n;
  do n = pick(HOMES);
  while (n == home().n);
  home().n = n;
  $('hm-n').value = n;
  save();
  homeUI();
  ping(SCALE[5], 0.16, 0.8);
};
$('hm-p').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  const i = +b.dataset.p;
  if (!plateOK(i)) {
    $('hm-t').textContent = 'This one hasn’t turned up yet.';
    return;
  }
  home().p = i;
  save();
  homeUI();
  $('hm-t').textContent = '';
  ping(SCALE[4], 0.16, 0.8);
};
$('hm-m').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  home().m = b.dataset.m || null;
  save();
  homeUI();
  ping(SCALE[6], 0.16, 0.8);
};
$('hm-ok').onclick = () => $('d-home').close();
$('d-home').addEventListener('close', () => {
  title1();
  if (zone == 'gate') {
    gateArt();
    const g = $('g-art').querySelector('[data-h=plate]');
    if (g && !calm) {
      g.style.transformBox = 'fill-box';
      g.style.transformOrigin = '50% 0';
      g.animate(MOVE.swing, { duration: 900, easing: 'ease-in-out' });
    }
    ping(SCALE[7], 0.16, 1);
  }
});
/* 進屋之後，標題就是你家的名字 */
function title1() {
  const h = $('h-t'),
    n = home().n;
  h.className = n ? '' : 'brand';
  if (n) h.textContent = n;
  else h.innerHTML = 'Mumble Pots<small lang="zh-Hant">碎念盆栽</small>';
  h.style.fontSize = '';
  let z = parseFloat(getComputedStyle(h).fontSize) || 28;
  while (h.scrollWidth > h.clientWidth + 1 && z > 14) h.style.fontSize = (z -= 1) + 'px';
}

// 第一次玩的教學
/* ---------- 第一次玩：不做說明頁，由植物用平常的泡泡一句一句帶。畫面上一次只亮一個地方 ----------
   S.gd　0 還沒種過、1 種了第一盆、9 帶完了（或跳過、或以前就玩過） */
function lightOn(id) {
  for (const e of document.querySelectorAll('.guide')) if (e.id != id) e.classList.remove('guide');
  if (id) $(id).classList.add('guide');
}
function guideUI() {
  const m = mode(),
    w = $('worry'),
    first = S.gd === 0 && m == 'idle';
  document.body.classList.toggle('g0', first);
  let l = null;
  if (zone == 'home') {
    if (S.gd === 0)
      l =
        m == 'water'
          ? 'hold'
          : m == 'bloom'
            ? 'keep'
            : w.value.trim()
              ? 'plant'
              : document.activeElement == w
                ? null
                : 'worry';
    else if (S.gd === 1 && m == 'idle') l = S.mail ? 'snail' : 'go-walk';
    else if (gcOn && !S.gc && m == 'idle') l = 'can-w';
  }
  lightOn(l);
}
let gcOn = 0;
const hold1 = () => clearTimeout(popT),
  host = () => win().find(p => p && p.demo) || win().find(Boolean);
function guideHome() {
  if (mode() != 'idle') return false;
  if (S.gd === 0) {
    tag();
    setTimeout(() => {
      const p = host();
      if (
        p &&
        S.gd === 0 &&
        mode() == 'idle' &&
        !document.querySelector('dialog[open]') &&
        document.activeElement != $('worry') &&
        bubble(p, 'You’re here. Write something below. Anything at all.', 1)
      ) {
        hold1();
        sing(p, 0.14);
      }
    }, 520);
    return true;
  }
  if (S.gd === 1 && !S.mail) {
    setTimeout(guideWalk, 520);
    return true;
  }
  const p = !S.gc && S.gd == 9 && !nn().wt && S.gday < today() && can('w').n && thirsty('w')[0];
  if (p) {
    gcOn = 1;
    setTimeout(() => {
      if (mode() == 'idle' && zone == 'home') {
        bubble(p, 'Bit thirsty. Tap Water, then tap me.', 1);
        hold1();
        guideUI();
      }
    }, 520);
    return true;
  }
  return false;
}
function guideWalk() {
  if (S.gd !== 1 || S.mail || mode() != 'idle' || zone != 'home' || document.querySelector('dialog[open]')) return;
  guideUI();
  const p = host();
  if (p) {
    bubble(p, 'Fancy going out? Tap Walk and take one of us along.', 1);
    hold1();
  }
}
function skipG() {
  S.gd = 9;
  S.gc = 1;
  save(1);
  unpop();
  guideUI();
  tag(null, 'Right. “How to play” is in Settings if you need it.');
  touched = Date.now();
}
$('try1').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  $('worry').value = b.textContent;
  limitUI();
  unpop();
  tap('tick');
  ping(SCALE[5], 0.14, 0.6);
  guideUI();
};
for (const e of ['input', 'focus', 'blur'])
  $('worry').addEventListener(e, () => {
    if (S.gd === 0) {
      if (e == 'focus') unpop();
      guideUI();
    }
  });
$('st-how').onclick = () => {
  $('d-how').showModal();
  $('d-how').scrollTop = 0;
};

// 設定、求助電話、蝸牛敲門通知
/* ---------- 設定 ---------- */
function setUI() {
  $('st-s').setAttribute('aria-checked', !mute);
  $('st-v').setAttribute('aria-checked', S.vib !== 0);
  $('st-vr').hidden = N.haptic === false;
  for (const b of $('st-n').children) b.setAttribute('aria-pressed', +b.dataset.n == (S.noti || 0));
  $('st-h').textContent = home().n || 'No name yet';
  for (const b of $('st-l').children) b.setAttribute('aria-pressed', b.dataset.l == LANG);
}
const openSet = () => {
  $('st-nt').textContent = S.noti ? NOTIW : '';
  setUI();
  $('d-set').showModal();
  $('d-set').scrollTop = 0;
};
for (const b of document.querySelectorAll('.gear')) b.onclick = openSet;
$('st-s').onclick = () => {
  $('snd').click();
  setUI();
};
$('st-l').onclick = e => {
  const b = e.target.closest('button');
  if (b && b.dataset.l != LANG) setLang(b.dataset.l);
};
$('st-home').onclick = () => {
  $('d-set').close();
  openHome();
};
$('st-v').onclick = () => {
  S.vib = S.vib === 0 ? 1 : 0;
  save();
  setUI();
  tap('mid');
};
$('st-n').onclick = async e => {
  const b = e.target.closest('button');
  if (!b) return;
  $('st-nt').textContent = await knockAt(+b.dataset.n);
  setUI();
};
$('st-care').onclick = () => careOpen(1);

$('st-priv').onclick = () => {
  $('d-priv').showModal();
  $('d-priv').scrollTop = 0;
};
/* 求助電話：把所在地的那一組排在最前面。只看手機的時區，不看位置 */
const CARE = ['h2', 'p'].map(s => $('d-care').querySelector(s)),
  CARE0 = CARE.map(e => e.textContent);
function careOpen(q) {
  CARE.forEach(
    (e, i) =>
      (e.textContent = q
        ? ['Talk to someone', 'If you can, tell someone you trust, or call and talk to someone. It doesn’t have to be an emergency. Tap a number to call.'][i]
        : CARE0[i]),
  );
  const z = Intl.DateTimeFormat().resolvedOptions().timeZone || '',
    k =
      z == 'Asia/Taipei'
        ? 'tw'
        : /^Europe\/(London|Dublin|Belfast|Jersey|Guernsey|Isle_of_Man)|^GB/.test(z)
          ? 'uk'
          : /^Europe\//.test(z)
            ? 'eu'
            : /^(US|Canada)\/|^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Detroit|Boise|Anchorage|Juneau|Sitka|Nome|Adak|Metlakatla|Yakutat|Menominee|Indiana|Kentucky|North_Dakota|Toronto|Vancouver|Edmonton|Winnipeg|Regina|Halifax|Montreal|St_Johns|Moncton|Whitehorse|Yellowknife|Iqaluit)|^Pacific\/Honolulu/.test(
                  z,
                )
              ? 'us'
              : '',
    d = $('d-care'),
    l = d.querySelector('.tels'),
    s = k ? l.querySelector(`[data-z=${k}]`) : l.querySelector('.more');
  l.prepend(s);
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}

/* ---------- 蝸牛敲門：預設不敲，一天最多一次，三天沒回來就不敲了，也不提你寫過什麼 ---------- */
const NOTIW = 'Only when there’s a letter, once a day at most. After three quiet days the snail stops.' 
const KNOCK = [
  ['Snail at the door', 'There’s a letter. No rush, the snail only just got here too.'],
  ['A letter came', 'From the window across the way. It took the snail all day.'],
  ['Someone small is outside', 'A snail is studying your letterbox very seriously.'],
];
function knocks() {
  const h = S.noti,
    a = [];
  if (!h || !S.plants.length) return a;
  for (let k = 1; k <= 3; k++) {
    const d = new Date();
    d.setDate(d.getDate() + k);
    d.setHours(h, 0, 0, 0);
    const day = today() + k;
    if (S.qt && day <= S.qt) continue;
    const w = wxAt(day, (((h + 20) % 24) / 3) | 0);
    const m =
      k == 1
        ? S.bud
          ? ['Your bud has opened', 'Yesterday’s you left a line inside.']
          : KNOCK[day % 3]
        : k == 2
          ? w == 'snow'
            ? ['It’s snowing out there', 'One plant says it’s admiring the view. It’s asleep.']
            : /rain|storm/.test(w)
              ? ['It’s raining out there', 'The garden can has filled itself.']
              : ['The letter’s still here', 'The snail tucked it under the doormat. It won’t blow away.']
          : ['The snail’s gone home', 'No more knocking. Come by whenever you think of it.'];
    a.push({ id: k, at: d.getTime(), title: m[0], body: m[1] });
  }
  return a;
}
let knT = 0;
const syncK = () => {
  clearTimeout(knT);
  knT = setTimeout(() => N.notify?.(knocks()), 600);
};
async function knockAt(h) {
  tap('tick');
  if (h && N.ask && !(await N.ask())) {
    S.noti = 0;
    save(1);
    syncK();
    return 'Your phone isn’t letting the snail knock. You can turn notifications on in your phone’s settings.';
  }
  S.noti = h;
  save(1);
  syncK();
  return h ? NOTIW : '';
}
$('kn').onclick = async e => {
  const b = e.target.closest('button');
  if (!b) return;
  const t = await knockAt(+b.dataset.n);
  $('kn').querySelector('p').textContent = S.noti ? 'Right, see you then.' : t || 'Right, the snail will leave it quietly.';
  $('kn').querySelector('.seg').hidden = true;
};
addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearTimeout(knT);
    N.notify?.(knocks());
  }
});


// 紀念章
/* ---------- 紀念章：沒有進度條，拿到才知道 ---------- */
const nn = () => (S.n ||= {}),
  mw = () => S.walk || {},
  keys = o => Object.keys(o || {}).length,
  spN = i => (nn().sp || {})[i] || 0,
  own2 = () => S.plants.filter(p => !p.demo);
const pic =
    (i, v = 0, k = 0.27, y = 22) =>
    () =>
      `<g transform="translate(0 ${y}) scale(${k})">${full({ sp: i, v, seed: i * 7919 + 5, se: 3 }, 1)}</g>`,
  g40 =
    (s, k = 1.5) =>
    () =>
      `<g transform="scale(${k}) translate(-20 -20)">${s()}</g>`;
const BUB = (c, x = '') => P('M7 7H33Q36 7 36 10V25Q36 28 33 28H19L11 35V28H7Q4 28 4 25V10Q4 7 7 7z', c) + x;
/* [代號, 組, 名字, 提示, 拿到時說的話, 圖, 條件] */
const MD = [
  [
    'a1',
    0,
    'Can’t Stop Talking',
    'Say a bit more. They’re all listening.',
    'You’ve mumbled over a hundred words. Not one was wasted.',
    g40(() => BUB('#ff8b7b', L('M11 14H29M11 20H23', '#fff', 2.6))),
    () => nn().ch >= 100,
  ],
  [
    'a2',
    0,
    'Black Belt Mumbler',
    'Do it long enough and it becomes a skill.',
    'Five hundred words. Next door says you’re getting smoother.',
    g40(() =>
      BUB(
        '#ff8b7b',
        P(
          'M20 11l2 4.500l5 .5l-3.700 3.300l1.100 4.900l-4.400 -2.600l-4.400 2.600l1.100 -4.900l-3.700 -3.300l5 -.5z',
          '#fff',
        ),
      ),
    ),
    () => nn().ch >= 500,
  ],
  [
    'a3',
    0,
    'Elder of Mumbling',
    'This one takes time, and a lot of todays.',
    'Two thousand words. You’ve talked the soil nice and loose.',
    g40(
      () =>
        BUB('#ff8b7b', L('M13 19q3 4 6 0M21 19q3 4 6 0', '#fff', 2.4)) +
        P('M10 8L8 -2L15 3L20 -4L25 3L32 -2L30 8z', '#ffc62e'),
    ),
    () => nn().ch >= 2000,
  ],
  [
    'a4',
    0,
    'Silence Is Golden',
    'Sometimes you don’t have to say it.',
    'Three times you wrote nothing. All three times, they understood.',
    pic(19, 0, 0.44, -5),
    () => nn().mute >= 3,
  ],
  [
    'a5',
    0,
    'Say It Three Times',
    'Say it three times. Say it three times.',
    'Received. Received. Received.',
    g40(() =>
      [8, 20, 32]
        .map(
          (x, i) =>
            L(`M${x} 8V22`, ['#ff8b7b', '#ffb03b', '#7fb4ee'][i], 5) +
            O(x, 31, 3.2, ['#ff8b7b', '#ffb03b', '#7fb4ee'][i]),
        )
        .join(''),
    ),
    () => nn().echo,
  ],
  [
    'a6',
    0,
    'Cat on the Keyboard',
    'Let your fingers go out and play.',
    'Nobody could read it, but you had a great time typing.',
    g40(
      () =>
        `<rect x="2" y="13" width="36" height="20" rx="4" fill="#5a5070"/>${[0, 1, 2, 3].map(i => `<rect x="${6 + i * 7.4}" y="17" width="5.400" height="5" rx="1.500" fill="#fff"/>`).join('')}<rect x="10" y="25" width="20" height="4.500" rx="1.500" fill="#fff"/>` +
        E(27, 11, 6, 5, '#ffb06a') +
        O(20.5, 5, 2.4, '#ffb06a') +
        O(26, 2, 2.5, '#ffb06a') +
        O(32, 4, 2.4, '#ffb06a'),
    ),
    () => nn().mash,
  ],
  [
    'a7',
    0,
    'Laughed Till It Sprouted',
    'There’s a kind of laugh that grows leaves.',
    'Laughter is compost too, and completely free.',
    g40(
      () =>
        O(20, 23, 14, '#ffd23f') +
        L('M12 20q3 -4 6 0M22 20q3 -4 6 0', I, 2.2) +
        P('M12 25H28Q27 33 20 33Q13 33 12 25z', I) +
        P('M20 10C20 4 15 1 9 2C10 8 14 10 20 10zM20 9C21 4 26 2 31 4C30 9 25 11 20 9z', '#4bb083'),
    ),
    () => nn().laugh,
  ],
  [
    'a8',
    0,
    'The Moon’s Colleague',
    'Very, very late, this place is still open.',
    'You planted something in the middle of the night. The moon says: good work, boss.',
    g40(
      () =>
        P('M25 4A17 17 0 1 0 36 28A14 14 0 0 1 25 4z', '#ffd23f') +
        O(31, 9, 1.8, '#7fb4ee') +
        O(36, 16, 1.4, '#7fb4ee') +
        L('M13 22q2.500 2.500 5 0', I, 2),
    ),
    () => nn().late,
  ],
  [
    'a9',
    0,
    'Post from Yesterday',
    'Some words open better the next day.',
    'You heard from yesterday’s you. That person’s quite nice to you.',
    g40(
      () =>
        `<rect x="3" y="9" width="34" height="24" rx="4" fill="#fff" stroke="#e2cf9f" stroke-width="1.500"/>` +
        L('M5 12L20 24L35 12', '#d9b98a', 2.2) +
        P('M20 29c-9 -6 -7 -13 -3.500 -13q3 0 3.500 3q.5 -3 3.500 -3c3.500 0 5.500 7 -3.500 13z', '#ff6f61'),
    ),
    () => nn().bud,
  ],
  [
    'b1',
    1,
    'First Mumble',
    'Mutter anything, and someone will sprout.',
    'Your first plant. You mumbled it into being.',
    g40(
      () =>
        L('M20 26V14', '#3b9470', 3) +
        P('M20 16C20 9 14 6 7 7C8 14 13 17 20 16zM20 14C21 8 27 5 33 7C32 13 27 16 20 14z', '#4bb083') +
        P('M9 25H31L28 37H12z', '#ff7a5c') +
        `<rect x="7" y="23" width="26" height="5" rx="2.500" fill="#e8674b"/>`,
    ),
    () => nn().pl >= 1,
  ],
  [
    'b2',
    1,
    'The Prickly Five',
    'The one with the headband has a lot of friends.',
    'Your fifth Deadline Cactus. They’ve agreed to be late together.',
    pic(0, 0, 0.31, 8),
    () => spN(0) >= 5,
  ],
  [
    'b3',
    1,
    'Family of Four',
    'The same kind can look four ways.',
    'Common, odd-colour, seasonal and rare, all from one kind. Time for a family photo.',
    () =>
      [0, 1, 2, 3]
        .map(
          v =>
            `<svg x="${v % 2 ? 0 : -30}" y="${v > 1 ? -1 : -29}" width="30" height="30" viewBox="-54 -58 108 108">${(() => {
              const q = SP[14],
                [a, b, c] = v == 3 ? GOLD : v == 1 ? q.alt : q.pal;
              return q.f(a, b, c, 0, 6) + face(q.y, q.m[0]) + (v == 2 ? wear(0, q.t, q.y) : '');
            })()}</svg>`,
        )
        .join(''),
    () => [...SP.keys()].some(s => [0, 1, 2, 3].every(v => S.book[s + '-' + v])),
  ],
  [
    'b4',
    1,
    'A Bit Shiny',
    'About one in twenty is brighter than the rest.',
    'Your first rare one. It says it just happened to catch the sun.',
    pic(13, 3, 0.25, 13),
    () => own2().some(p => p.v == 3) || [...SP.keys()].some(s => S.book[s + '-3']),
  ],
  [
    'b5',
    1,
    'Full House',
    'Nine seats, nine tempers.',
    'The window’s full. From now on there’s a rota.',
    () =>
      `<g transform="translate(0 2) scale(.180) translate(-180 -170)">${`<rect x="8" y="34" width="344" height="284" rx="26" fill="#a9dcea"/><rect x="8" y="34" width="344" height="284" rx="26" fill="none" stroke="#e58a5b" stroke-width="22"/><path d="M8 128H352M8 222H352" stroke="#e58a5b" stroke-width="16"/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => O(78 + (i % 3) * 102, 86 + ((i / 3) | 0) * 94, 22, PALX[i % 5])).join('')}</g>`,
    () => win().every(p => p && !p.demo),
  ],
  [
    'b6',
    1,
    'Garden Owner',
    'Where do they go when the window’s full?',
    'Ten plants in the garden. Walk past at night and someone will nod at you.',
    g40(
      () =>
        [6, 14, 22, 30].map(x => P(`M${x} 14l3 -4l3 4V34H${x}z`, '#e2b988')).join('') +
        L('M4 20H38M4 29H38', '#c98a55', 3) +
        P('M9 12C4 8 6 2 12 4C14 -1 21 1 19 7C24 9 20 15 15 13z', '#ff8b7b') +
        P('M26 12C22 8 25 3 30 5C33 1 38 4 36 9C38 13 32 15 29 13z', '#ffd23f'),
    ),
    () => garden().length >= 10,
  ],
  [
    'b7',
    1,
    'Twenty-Five Tempers',
    'In every kind of weather, someone wants to go out.',
    'All twenty-five kinds. You’ve met every one.',
    g40(() =>
      [
        [10, 10, '#ff8b7b'],
        [30, 10, '#ffd23f'],
        [10, 30, '#7fb4ee'],
        [30, 30, '#7ecfa0'],
      ]
        .map(
          ([x, y, c], i) =>
            O(x, y, 8.5, c) +
            O(x - 3, y - 1, 1.3, I) +
            O(x + 3, y - 1, 1.3, I) +
            L(['M7 13q3 3 6 0', 'M27 14h6', 'M7 35q3 -3 6 0', 'M27 32q1.500 3 3 0t3 0'][i], I, 1.6),
        )
        .join(''),
    ),
    () => [...SP.keys()].every(s => [0, 1, 2, 3].some(v => S.book[s + '-' + v])),
  ],
  [
    'b8',
    1,
    'Walking Plant Book',
    'Knowing half of everyone is already a lot.',
    'The book’s half full. When you walk past they say: oh, it’s you.',
    g40(
      () =>
        P('M20 11C15 7 8 6 3 7V28C8 27 15 28 20 32z', '#7ecfa0') +
        P('M20 11C25 7 32 6 37 7V28C32 27 25 28 20 32z', '#5db584') +
        L('M8 13q4 0 7 2M8 19q4 0 7 2M32 13q-4 0 -7 2', '#fff', 2) +
        L('M14 32V38H10M26 32V38H30', I, 2.4),
    ),
    () => count() >= ALL / 2,
  ],
  [
    'b9',
    1,
    'Lie-Flat Association',
    'The chairman’s still asleep.',
    'Your third Lie-Flat Melon. The association is founded. Nobody wants a meeting.',
    pic(8, 0, 0.42, -4),
    () => spN(8) >= 3,
  ],
  [
    'c1',
    2,
    'Been Everywhere',
    'The path keeps going right.',
    'You’ve been to all six places. There’s sea on your shoes, and soil.',
    g40(() =>
      [
        [12, 10, -12],
        [27, 24, 14],
      ]
        .map(
          ([x, y, r]) =>
            `<g transform="translate(${x} ${y}) rotate(${r})">${E(0, 0, 5.5, 8, '#7fb4ee') + E(0, 12, 4.5, 4, '#7fb4ee')}</g>`,
        )
        .join(''),
    ),
    () => keys(mw().ar) >= 6,
  ],
  [
    'c2',
    2,
    'Puddle Inspector',
    'After the rain, the path is full of mirrors.',
    'Forty puddles, each one stepped in personally.',
    g40(
      () =>
        E(20, 28, 17, 7, '#5fb4d8') +
        E(20, 27, 13, 4, '#a9e2f2') +
        P('M20 4C24 10 26 13 26 16A6 6 0 0 1 14 16C14 13 16 10 20 4z', '#5fb4d8') +
        L('M7 18l-3 -5M33 18l3 -5', '#5fb4d8', 2.6),
    ),
    () => nn().pud >= 40,
  ],
  [
    'c3',
    2,
    'Caught It',
    'On clear nights, someone comes down from up there.',
    'You picked up a shooting star. It says thank you for not wishing too big.',
    g40(
      () =>
        L('M4 6L19 20M12 3L24 14M3 16L15 25', '#b9a8f0', 3) +
        `<path d="${star(12, 5.5)}" transform="translate(26 26) rotate(14)" fill="#ffd23f"/>`,
    ),
    () => nn().star >= 1,
  ],
  [
    'c4',
    2,
    'Full Pockets',
    'Some things on the path are waiting to be picked up.',
    'Eighteen little things. You rattle when you walk.',
    g40(
      () =>
        P('M6 10H34V27Q34 36 25 36H15Q6 36 6 27z', '#7fb4ee') +
        L('M6 16H34', '#fff', 2, 'stroke-dasharray="3 3"') +
        O(13, 8, 5, '#ffd23f') +
        P('M18 10L22 1L27 10z', '#ff8b7b') +
        E(30, 7, 4, 5, '#7ecfa0'),
    ),
    () => keys(mw().it) >= 18,
  ],
  [
    'c5',
    2,
    'The Introducer',
    'Take the right one to the right place.',
    'You brought three pairs of old friends together. They all say it was a coincidence.',
    g40(
      () =>
        O(11, 22, 9, '#ff8b7b') +
        O(29, 22, 9, '#7ecfa0') +
        [8, 14, 26, 32].map(x => O(x, 21, 1.3, I)).join('') +
        L('M9 25q2 2 4 0M27 25q2 2 4 0', I, 1.7) +
        P('M20 14c-6 -4 -5 -9 -2.500 -9q2 0 2.500 2q.5 -2 2.500 -2c2.500 0 3.500 5 -2.500 9z', '#ff6f61'),
    ),
    () => keys(mw().co) >= 3,
  ],
  [
    'c6',
    2,
    'Good Neighbour',
    'When someone’s muttering, go over and look.',
    'You’ve helped ten times. Someone drew a heart by your name on the board.',
    g40(
      () =>
        P('M4 19L20 5L36 19V35H4z', '#ffdcb8') +
        P('M1 20L20 3L39 20L36 23L20 9L4 23z', '#ff7a5c') +
        P('M20 33c-10 -7 -8 -14 -4 -14q3.500 0 4 3.500q.5 -3.500 4 -3.500c4 0 6 7 -4 14z', '#ff6f61'),
    ),
    () => Object.values(mw().fr || {}).reduce((a, b) => a + b, 0) >= 10,
  ],
  [
    'c7',
    2,
    'All Weathers',
    'The sky has seven moods.',
    'You were there for all seven. The sky says it remembers you.',
    g40(
      () =>
        O(27, 13, 9, '#ffd23f') +
        P('M7 29C2 29 1 21 8 20C8 13 18 11 21 17C27 14 33 19 30 24C34 26 32 30 28 30H8z', '#c5d6e8') +
        L('M11 34l-1.500 4M18 34l-1.500 4M25 34l-1.500 4', '#5fb4d8', 2.4),
    ),
    () => keys(nn().wx) >= 7,
  ],
  [
    'c8',
    2,
    'Happened to Look Up',
    'When the rain stops, don’t rush off.',
    'You saw the rainbow. It only stays a moment, and you were there.',
    g40(
      () =>
        L('M3 32A17 17 0 0 1 37 32', '#ff8b7b', 4.5) +
        L('M8.500 32A11.500 11.500 0 0 1 31.500 32', '#ffd23f', 4.5) +
        L('M14 32A6 6 0 0 1 26 32', '#7ecfa0', 4.5),
    ),
    () => nn().bow,
  ],
  [
    'c9',
    2,
    'Full Moon Shift',
    'Only a few nights each month.',
    'You were up on a full moon night. It says with company it feels less bright.',
    () =>
      `<circle r="36" fill="#2e3a78"/><circle r="23" fill="#fff6d6"/><g fill="#3a2748" opacity=".12"><circle cx="-8" cy="-8" r="5"/><circle cx="8" cy="-2" r="3.500"/><circle cx="-2" cy="11" r="6"/></g>` +
      L('M-9 1q3 3 6 0M5 5q3 3 6 0', I, 2),
    () => nn().moon,
  ],
  [
    'd1',
    3,
    'Name on the Door',
    'Stay long enough and a place needs a name.',
    'You named your home. From now on the post will find it.',
    () => `<g transform="translate(0 2) scale(.440)">${plateArt({ n: 'Home', p: 0, bare: 1 })}</g>`,
    () => !!home().n,
  ],
  [
    'd2',
    3,
    'A Quick Water',
    'If there’s water in the can, don’t be shy.',
    'Twenty times. They stand up a little straighter when you walk by.',
    () => `<g transform="translate(-2 4) scale(.480) translate(-62 178)">${CAN}</g>`,
    () => nn().wt >= 20,
  ],
  [
    'd3',
    3,
    'Human Sprinkler',
    'This takes ages, and nobody’s rushing you.',
    'Sixty times. You now count as weather.',
    g40(
      () =>
        E(20, 31, 11, 5, '#7fb4ee') +
        `<rect x="16" y="20" width="8" height="11" rx="2" fill="#5f86de"/>` +
        [-3, -2, -1, 1, 2, 3]
          .map(i =>
            L(`M20 18Q${20 + i * 3} ${4 + Math.abs(i) * 2} ${20 + i * 5.5} ${12 + Math.abs(i) * 3}`, '#8fd0ea', 2.4),
          )
          .join(''),
    ),
    () => nn().wt >= 60,
  ],
  [
    'd4',
    3,
    'Heart to Heart',
    'Get to know one of them, slowly.',
    'One of them has told you everything. All it does now is keep you company.',
    g40(
      () =>
        P('M20 35C-6 17 3 3 12 4Q18 4 20 11Q22 4 28 4C37 3 46 17 20 35z', '#ff6f61') +
        O(14, 16, 1.8, I) +
        O(26, 16, 1.8, I) +
        L('M16 21q4 4 8 0', I, 2.2),
    ),
    () => S.plants.some(p => lv(p) > 5),
  ],
  [
    'd5',
    3,
    'Rang Your Own Bell',
    'Give them a moment to get ready before you come in.',
    'Ten rings. They know it’s you by the way you press it.',
    g40(
      () =>
        P('M7 28Q7 8 20 8Q33 8 33 28L36 32H4z', '#ffc62e') +
        P('M20 8Q33 8 33 28L36 32H22Q30 22 20 8z', '#e0a010') +
        O(20, 35, 3.5, '#7a4a2a') +
        O(20, 6, 3, '#7a4a2a'),
    ),
    () => nn().bell >= 10,
  ],
  [
    'd6',
    3,
    'Band Leader',
    'There’s a band in the window.',
    'You got them playing. Nobody had rehearsed.',
    g40(
      () =>
        L('M13 30V9L31 5V26', I, 3) +
        E(9, 31, 5.5, 4.2, '#ff8b7b') +
        E(27, 27, 5.5, 4.2, '#ff8b7b') +
        L('M13 15L31 11', I, 3),
    ),
    () => nn().band,
  ],
  [
    'd7',
    3,
    'Someone’s Over There',
    'Read the daily letters, one at a time.',
    'You’ve read all twelve. The window opposite is lit up now.',
    g40(
      () =>
        `<rect x="5" y="3" width="30" height="34" rx="3" fill="#e8b9a4"/><rect x="10" y="8" width="20" height="19" rx="2" fill="#ffe9a6"/>` +
        L('M20 8V27M10 17H30', '#c98a55', 2) +
        `<rect x="7" y="27" width="26" height="4" rx="2" fill="#c96d45"/>` +
        P('M20 27C20 22 16 20 12 21C13 26 16 28 20 27zM20 27C20 22 24 20 28 21C27 26 24 28 20 27z', '#4bb083'),
    ),
    () => (S.lt || 0) >= 12,
  ],
  [
    'd8',
    3,
    'Poked to the End',
    'If your finger isn’t tired.',
    'You kept poking until it gave up its hidden line.',
    g40(
      () =>
        P('M15 38V20L9 22Q5 22 6 18L14 10V6Q14 1 18 1Q22 1 22 6V17Q34 16 34 25L31 38z', '#ffcfae') +
        L('M27 6l4 -3M29 12h5M9 4l-4 -2', '#ff8b7b', 2.6),
    ),
    () => nn().poke,
  ],
  [
    'd9',
    3,
    'Out for Some Sun',
    'A plant that’s doing well can be shown to someone.',
    'You shared it. It’s pretending not to care.',
    g40(
      () =>
        `<rect x="5" y="3" width="30" height="34" rx="3" fill="#fff" stroke="#e2cf9f" stroke-width="1.500"/><rect x="9" y="7" width="22" height="20" rx="1.500" fill="#a9dcea"/>` +
        O(25, 12, 3.2, '#ffd23f') +
        P('M9 27V22Q15 16 20 21Q25 17 31 22V27z', '#7ecfa0') +
        L('M13 32H27', '#e2cf9f', 2.2),
    ),
    () => nn().sh,
  ],
];
const MDX = Object.fromEntries(MD.map(m => [m[0], m])),
  MG = ['The things you said', 'The things you grew', 'The places you went', 'The things at home', 'The ones nobody mentioned'],
  MC = [
    ['#ff9a86', '#e8705a'],
    ['#8fd6ae', '#5db584'],
    ['#97c2f2', '#6b9fdd'],
    ['#ffd86b', '#e8ae2c'],
    ['#b49cf0', '#8468d6'],
  ];
const SCAL = (() => {
  let d = '';
  const n = 18;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2,
      b = ((i - 0.5) / n) * Math.PI * 2;
    d += i
      ? `Q${(Math.cos(b) * 50).toFixed(1)} ${(Math.sin(b) * 50).toFixed(1)} ${(Math.cos(a) * 43).toFixed(1)} ${(Math.sin(a) * 43).toFixed(1)}`
      : 'M43 0';
  }
  return d + 'z';
})();
const stamp = m =>
  `<path d="${SCAL}" fill="${MC[m[1]][0]}"/><circle r="36.500" fill="#fffaf0"/><circle r="36.500" fill="none" stroke="${MC[m[1]][1]}" stroke-width="1.600" stroke-dasharray="2 4" stroke-linecap="round"/><g transform="scale(.860)">${m[5]()}</g>`;
const blank = m =>
  `<path d="${SCAL}" fill="${MC[m[1]][0]}" opacity=".2"/><circle r="35" fill="none" stroke="${MC[m[1]][1]}" stroke-width="2" stroke-dasharray="3 6" stroke-linecap="round" opacity=".7"/>`;
let mdQ = [],
  mdT = 0,
  mdHold = 0,
  mdNew = 0;
/* 種下很沉重的話時，先不打擾 */
function medals() {
  clearTimeout(mdT);
  mdT = setTimeout(() => {
    if (!booted) return;
    const A = (S.ach ||= {}),
      g = MD.filter(m => A[m[0]] == null && m[6]());
    if (!g.length) return;
    const b4 = medalN();
    for (const m of g) A[m[0]] = today();
    const pl = PLATE.findLast(s => s.k > b4 && s.k <= medalN());
    S.mdn = (S.mdn || 0) + g.length;
    save(1);
    mdQ.push(g.length > 2 ? { many: g.length, m: g[0] } : { m: g[0] }, ...(g.length == 2 ? [{ m: g[1] }] : []));
    if (pl) mdQ.push({ pl });
    mdDot();
  }, 700);
}
const mdDot = () => $('open-book').classList.toggle('call', !!S.mdn);
setInterval(() => {
  if (
    !mdQ.length ||
    mdNew ||
    document.hidden ||
    tripping ||
    opening ||
    on ||
    busy ||
    playing ||
    sip ||
    cur?.soft ||
    Date.now() < mdHold ||
    ['d-care', 'd-md', 'd-home', 'd-mail'].some(i => $(i).open)
  )
    return;
  const q = mdQ.shift(),
    o = $('toast');
  mdNew = 1;
  o.innerHTML = q.pl
    ? `<svg viewBox="-80 -26 160 56" class="wide" aria-hidden="true"><rect x="-72" y="-20" width="144" height="42" rx="9" fill="${q.pl.e}"/><rect x="-66" y="-15" width="132" height="32" rx="6" fill="${q.pl.b}"/></svg><span><small>House sign</small>New material: ${q.pl.n}</span>`
    : `<svg viewBox="-50 -50 100 100" aria-hidden="true">${stamp(q.m)}</svg><span><small>${q.many ? 'Down the back of the sofa' : q.m[1] == SECRET ? 'The ones nobody mentioned' : 'Keepsake'}</small>${q.many ? `Found ${q.many} keepsakes from before` : q.m[2]}</span>`;
  o.onclick = () => {
    hide();
    if (q.pl) {
      if (!document.querySelector('dialog[open]')) openHome();
    } else if (q.many) {
      if (!document.querySelector('dialog[open]')) openBook(1);
    } else openMd(q.m);
  };
  let h = 0;
  const hide = () => {
    if (h) return;
    h = 1;
    try {
      o.hidePopover?.();
    } catch (e) {}
    o.classList.remove('on');
    setTimeout(() => (mdNew = 0), 900);
  };
  try {
    o.showPopover?.();
  } catch (e) {}
  o.classList.add('on');
  tap('mid');
  [0, 4, 7, 12].forEach((n, i) => setTimeout(() => ping(mtof(72 + n), 0.13, 1.1), i * 85));
  setTimeout(hide, 4800);
}, 900);
function openMd(m) {
  const g = S.ach?.[m[0]] != null;
  $('md-pic').innerHTML = g ? stamp(m) : blank(m);
  $('md-n').textContent = g ? m[2] : 'Not met yet';
  $('md-l').textContent = g ? m[4] : m[3];
  const b = $('md-b');
  b.hidden = !g;
  b.textContent = home().m == m[0] ? 'On your house sign' : 'Put on house sign';
  b.disabled = home().m == m[0];
  b.onclick = () => {
    home().m = m[0];
    save();
    openMdUI(m);
    ping(SCALE[7], 0.18, 1);
    if (zone == 'gate') gateArt();
  };
  if (!$('d-md').open) $('d-md').showModal();
}
const openMdUI = m => {
  const b = $('md-b');
  b.textContent = 'On your house sign';
  b.disabled = true;
  if ($('d-book').open) mdPage();
};
function mdPage() {
  const A = S.ach || {},
    n = medalN();
  /* 沒人說過的：只放拿到的，一枚都沒有就整區不出現 */
  const show = i => MD.filter(m => m[1] == i && (i != SECRET || A[m[0]] != null));
  $('md-g').innerHTML = MG.map((t, i) =>
    !show(i).length
      ? ''
      : `<section${i == SECRET ? ' class="wide"' : ''}><h3>${t}</h3>${i == SECRET ? '<p class="hush">No hints here. They turn up when they turn up.</p>' : ''}<div class="three">${show(
          i,
        )
          .map(m => {
            const g = A[m[0]] != null;
            return `<button data-m="${m[0]}" class="${g ? '' : 'no'}" aria-label="${g ? esc(m[2]) : 'A keepsake you haven’t met yet'}"><svg viewBox="-52 -52 104 104" aria-hidden="true">${g ? stamp(m) : blank(m)}</svg>${g ? `<span>${m[2]}</span>` : ''}</button>`;
          })
          .join('')}</div></section>`,
  ).join('');
  $('md-pl').innerHTML = `<svg viewBox="-92 -40 184 72" aria-hidden="true">${plateArt()}</svg>`;
  $('md-w').textContent = n ? 'Any you get can go on your house sign, one at a time.' : 'They won’t tell you how to get one.';
}
$('md-g').onclick = e => {
  const b = e.target.closest('[data-m]');
  if (b) openMd(MDX[b.dataset.m]);
};
function bookTab(i) {
  for (const b of $('bk-t').children) b.setAttribute('aria-pressed', +b.dataset.i == i);
  $('bk-a').hidden = !!i;
  $('bk-b').hidden = !i;
   $('bk-h').textContent = i ? (EN ? 'Keepsakes' : 'Keepsake') : 'Book';
  $('cnt2').textContent = i ? medalN() || '' : count() + '/' + ALL;
  if (i) {
    mdPage();
    S.mdn = 0;
    save(1);
    mdDot();
  }
  $('d-book').scrollTop = 0;
}
$('bk-t').onclick = e => {
  const b = e.target.closest('button');
  if (b) bookTab(+b.dataset.i);
};
$('md-e').onclick = () => {
  $('d-book').close();
  openHome();
};

$('rm-h').onclick = () => {
  $('d-room').close();
  openHome();
};
for (const i of ['cp', 'dl'])
  $(i).addEventListener('click', () => {
    nn().sh = 1;
    save();
  });

// 沒人說過的：完全隱藏的紀念章
/* 圖鑑裡沒有空格、沒有提示，也不說還剩幾枚，拿到了才會出現。完整名單在 docs/紀念章.md。
   次數記在 S.n，跟著某一盆的記在那一盆身上（wn 喝過幾次、wk 出門幾天）。
   原則：不用連續、漏掉不會重來；傷心的內容不給獎勵；不鼓勵熬夜 */
const SECRET = 4; // 第幾組
const eyes = (x, y, w = 5, r = 1.5) => O(x - w, y, r, I) + O(x + w, y, r, I),
  smile = (x, y, w = 3) => L(`M${x - w} ${y}q${w} ${w} ${w * 2} 0`, I, 1.8),
  drop = (x, y, k = 1, c = '#5fb4e0') =>
    `<path transform="translate(${x} ${y}) scale(${k})" d="M0 -8C4 -3 6 0 6 3A6 6 0 0 1 -6 3C-6 0 -4 -3 0 -8z" fill="${c}"/>`,
  tiny = (x, y, k, c, d) =>
    `<g transform="translate(${x} ${y}) scale(${k})">` +
    L('M0 0V-9', '#3b9470', 2.6) +
    P('M0 -6C0 -12 -5 -15 -11 -14C-10 -8 -6 -5 0 -6zM0 -8C1 -14 6 -17 12 -15C11 -9 6 -7 0 -8z', '#4bb083') +
    P('M-10 0H10L7 13H-7z', c) +
    `<rect x="-12" y="-2" width="24" height="5" rx="2.500" fill="${d}"/></g>`;
/* 道謝的說法；「花都謝了」不算 */
const THANKS =
  /\bthank|\bthx\b|\bgrateful|\bgratitude|\bappreciate|\bcheers\b|謝謝|感謝/i;
const BRIM = 0.9; // 寫到花盆的九成就算滿（中文 450 字、英文 900 個字母）
/* 句子的遊戲：只看這一句，不留下內容 */
function secretWords(t, chat) {
  const n = nn(),
    one = [...t],
    s = [...t.toLowerCase()].filter(c => /[\p{L}\p{N}]/u.test(c));
  if (!chat && (EN ? t.split(/\s+/).length == 1 : one.length == 1)) cnt('one'); // 聊天時常常只回一個字，不算
  if (THANKS.test(t)) n.thx = 1;
  if (one.length >= MAXC * BRIM) n.brim = 1;
  if (s.length > 4 && new Set(s).size > 2 && s.join('') == [...s].reverse().join('')) n.pal = 1;
  const low = ` ${t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ')} `,
    has = m => ([...m].length < 2 ? false : /[a-z]/i.test(m) ? low.includes(` ${m.toLowerCase()} `) : t.includes(m));
  if (S.plants.some(p => has(p.name))) n.call = 1;
}
/* 改名字：離開輸入框的時候才看 */
$('pl-name').addEventListener('change', () => {
  const p = shown;
  if (!p) return;
  const v = p.name.trim().toLowerCase(),
    k = SP[p.sp].n.toLowerCase();
  if (S.plants.some(q => q !== p && q.name.trim().toLowerCase() == v)) nn().same = 1;
  if (EN ? v.length > 3 && k.split(/[\s-]/).includes(v) : v == k) nn().sci = 1;
  save();
});
/* 今天櫥窗只澆了三盆，而且剛好連成斜線 */
const diagonal = () => {
  const a = win()
    .map((p, i) => (p?.wd === today() ? i : -1))
    .filter(i => i >= 0)
    .join();
  return a == '0,4,8' || a == '2,4,6';
};
/* 這一格月亮：0 新月、1 上弦、2 滿月、3 下弦；前後大約兩天都算 */
const moonFace = () => {
  const p = moonP() * 4,
    k = Math.round(p);
  return Math.abs(p - k) < 0.28 ? k % 4 : -1;
};
/* 門口每次都在的東西；貓在屋頂或躲雨都算 */
const PORCH = ['chim', 'attic', 'mat', 'bell', 'lamp', 'mail', 'pot'];
function porchTouch(k) {
  if (k == 'cat' || k == 'catw') cnt('cat');
  (nn().gt ||= {})[k == 'catw' ? 'cat' : k] = 1;
  save();
}
/* 發呆和聽合奏：每十秒看一次，加起來算，不用一次做完 */
let stillAt = Date.now();
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => (stillAt = Date.now()), true);
setInterval(() => {
  if (!booted || document.hidden || document.querySelector('dialog[open]')) return;
  const n = nn();
  if (playing) n.bs = (n.bs || 0) + 10;
  else if (zone == 'home' && Date.now() - stillAt > 1e4) n.idle = (n.idle || 0) + 10;
  else return;
  if ((playing ? n.bs : n.idle) % 30 == 0) save();
}, 1e4);
const DAY30 = 30 * 864e5;
/* [代號, 組, 名字, （沒有提示）, 拿到時說的話, 圖, 條件] */
const SECRETS = [
  // 照顧
  [
    'e1',
    'Personal Waterer',
    'Ten waterings for the same plant. It knows your footsteps by now.',
    () =>
      `<g transform="translate(-6 -2) scale(.420) translate(-62 178)">${CAN}</g>` +
      `<g transform="translate(17 17) scale(1.250)">${P('M0 8.500C-11 1 -9 -7.500 -4 -7.500Q0 -7.500 0 -3.500Q0 -7.500 4 -7.500C9 -7.500 11 1 0 8.500z', '#ff6f61')}</g>`,
    () => S.plants.some(p => p.wn >= 10),
  ],
  [
    'e2',
    'Roll Call',
    'You chatted with all nine in one day. Nobody got left out.',
    g40(() =>
      [0, 1, 2, 3, 4, 5, 6, 7, 8]
        .map(i => {
          const x = 6 + (i % 3) * 14,
            y = 6 + ((i / 3) | 0) * 14;
          return (
            P(
              `M${x - 5} ${y - 5}h10q1.500 0 1.500 1.500v6q0 1.500 -1.500 1.500h-6l-3 3v-3h-1q-1.500 0 -1.500 -1.500v-6q0 -1.500 1.500 -1.500z`,
              ['#ff9a86', '#8fd6ae', '#97c2f2', '#ffd86b', '#b49cf0'][i % 5],
            ) + L(`M${x - 2.5} ${y - 0.5}l1.800 1.800l3.200 -3.400`, '#fff', 1.7)
          );
        })
        .join(''),
    ),
    () => win().every(p => p && did(p, 'c')),
  ],
  [
    'e3',
    'Diagonal Thinker',
    'Three waterings, one neat diagonal. They say you know your own mind.',
    g40(() =>
      [0, 1, 2, 3, 4, 5, 6, 7, 8]
        .map(i => {
          const x = 6 + (i % 3) * 14,
            y = 7 + ((i / 3) | 0) * 14;
          return i % 4 ? O(x, y, 3, '#d9cfe6') : drop(x, y + 1, 1);
        })
        .join(''),
    ),
    () => nn().diag,
  ],
  [
    'e4',
    'Honestly, It’s Full',
    'It told you it was full. You offered five more times. That’s love.',
    g40(
      () =>
        `<path d="M20 1C29 12 35 19 35 26A15 13 0 0 1 5 26C5 19 11 12 20 1z" fill="#6fbce8"/>` +
        E(11, 27, 4, 3, '#ff9fb4', 'opacity=".8"') +
        E(29, 27, 4, 3, '#ff9fb4', 'opacity=".8"') +
        L('M11.500 22q2.500 -3 5 0M23.500 22q2.500 -3 5 0M18 28q2 2 4 0', I, 1.9),
    ),
    () => nn().full >= 5,
  ],
  [
    'e5',
    'The Usual',
    'Same plant, five walks. There’s a bit of sea in its soil now.',
    g40(
      () =>
        L('M3 37H37', '#9ed0ee', 3) +
        tiny(20, 19, 1.15, '#ff7a5c', '#e8674b') +
        L('M15 33v3h-3.500M25 33l2 3h3.500', I, 2.4) +
        L('M4 14h5M2 20h6M4 26h4', '#b49cf0', 2.2),
    ),
    () => S.plants.some(p => p.wk >= 5),
  ],
  [
    'e6',
    'Round Table',
    'Three old friends, one table. Nothing to discuss. Just sitting.',
    g40(
      () =>
        O(8, 15, 7, '#ff9a86') +
        O(32, 15, 7, '#7ecfa0') +
        O(20, 9, 7, '#ffd23f') +
        eyes(8, 14, 2.4, 1.2) +
        eyes(32, 14, 2.4, 1.2) +
        eyes(20, 8, 2.4, 1.2) +
        E(20, 26, 18, 7, '#c98a55') +
        E(20, 24.5, 18, 6.5, '#e2ab74') +
        [13, 20, 27].map(x => E(x, 24, 2.6, 1.5, '#fff')).join('') +
        L('M20 32v7M14 39h12', '#a86c3a', 3),
    ),
    () => S.plants.filter(p => p.of).length >= 3,
  ],
  [
    'e7',
    'Thirty Days',
    'One of them has lived here thirty days. It says no party needed, but it brought cups.',
    g40(
      () =>
        O(20, 9, 7, '#ffe27a') +
        eyes(20, 8.5, 2.4, 1.1) +
        [
          [11, -12, '#ff9a86'],
          [29, 12, '#b49cf0'],
        ]
          .map(
            ([x, r, c]) =>
              `<g transform="translate(${x} 28) rotate(${r})">${P('M-7 -9H7L5 2Q0 6 -5 2z', c)}${L('M0 4v6M-4 10h8', c, 2.4)}${E(0, -9, 7, 1.8, '#fff', 'opacity=".6"')}</g>`,
          )
          .join('') +
        L('M20 15v3M15 17l1.500 2M25 17l-1.500 2', '#ffb03b', 2),
    ),
    () => own2().some(p => p.at && now() - p.at >= DAY30),
  ],
  // 句子
  [
    'e8',
    'Someone Called?',
    'You wrote its name, and the whole plant stood up straight.',
    g40(
      () =>
        tiny(12, 25, 1.05, '#7fb4ee', '#5f93d6') +
        L('M12 13V7', '#4bb083', 3) +
        P('M22 4H36Q38 4 38 6V17Q38 19 36 19H29L25 24V19H22Q20 19 20 17V6Q20 4 22 4z', '#ff8b7b') +
        L('M29 7.500V12.500', '#fff', 2.8) +
        O(29, 16, 1.5, '#fff'),
    ),
    () => nn().call,
  ],
  [
    'e9',
    'Same Backwards',
    'It reads the same from either end. The plants went round twice before they noticed.',
    g40(() => L('M6 12H32M26 6l6 6l-6 6', '#ff8b7b', 4) + L('M34 28H8M14 22l-6 6l6 6', '#7fb4ee', 4)),
    () => nn().pal,
  ],
  [
    'e10',
    'One Word Will Do',
    'Three times, just one word. They said they understood.',
    g40(() => BUB('#b49cf0', O(20, 17.5, 4, '#fff'))),
    () => nn().one >= 3,
  ],
  [
    'e11',
    'Don’t Mention It',
    'You said thank you. The whole window pretended to look somewhere else.',
    g40(
      () =>
        O(20, 21, 15, '#ffb06a') +
        E(10, 25, 3.6, 2.4, '#ff7a68', 'opacity=".75"') +
        E(27, 25, 3.6, 2.4, '#ff7a68', 'opacity=".75"') +
        O(16, 19, 3.4, '#fff') +
        O(27, 19, 3.4, '#fff') +
        O(18, 18, 1.7, I) +
        O(29, 18, 1.7, I) +
        L('M18.500 27.500q2.500 2 5 0', I, 1.9) +
        L('M35 7q3 2 1 5M31 3q5 0 7 4', '#8fd6ae', 2.2),
    ),
    () => nn().thx,
  ],
  [
    'e12',
    'Not a Drop Left',
    'You poured out a whole potful of words. Feel any lighter?',
    g40(
      () =>
        P('M7 14H33L30 37H10z', '#ff7a5c') +
        `<rect x="4" y="11" width="32" height="6" rx="3" fill="#e8674b"/>` +
        L('M9 7H31M12 2.500H28', '#8f7fc0', 2.6) +
        L('M12 22H28M13 27H27M14 32H23', '#ffe0d6', 2.4),
    ),
    () => nn().brim,
  ],
  [
    'e29',
    'Say No More',
    'Ten times without a single word. They’ve learned to read the room.',
    g40(
      () =>
        O(17, 24, 14, '#8fbdf2') +
        E(7.5, 27.5, 3.2, 2.1, '#ff9fb4', 'opacity=".8"') +
        E(26.5, 27.5, 3.2, 2.1, '#ff9fb4', 'opacity=".8"') +
        L('M9 22.500q2.500 2.400 5 0M20 22.500q2.500 2.400 5 0M14.500 29q2.500 2.200 5 0', I, 1.9) +
        `<rect x="21" y="1" width="18" height="11" rx="5.500" fill="#fff" stroke="#b49cf0" stroke-width="1.600"/>` +
        [25.5, 30, 34.5].map(x => O(x, 6.5, 1.3, '#b49cf0')).join(''),
    ),
    () => nn().mute >= 10,
  ],
  // 排列和名字
  [
    'e13',
    'Triplets',
    'Three of a kind on one shelf. They insist they look nothing alike.',
    () =>
      [-24, 0, 24]
        .map(x => `<g transform="translate(${x} 9) scale(.200)">${full({ sp: 6, v: 0, seed: 11, se: 3 }, 1)}</g>`)
        .join(''),
    () => {
      const W = win();
      return [0, 3, 6].some(i => W[i] && W[i + 1]?.sp === W[i].sp && W[i + 2]?.sp === W[i].sp);
    },
  ],
  [
    'e14',
    'Uniform Day',
    'Nine matching pots. Very tidy on the outside.',
    g40(() =>
      [
        [10, 8],
        [30, 8],
        [10, 28],
        [30, 28],
      ]
        .map(
          ([x, y]) =>
            P(`M${x - 7} ${y - 3}h14l-2 13h-10z`, '#5f86de') +
            `<rect x="${x - 8.5}" y="${y - 6}" width="17" height="5" rx="2.500" fill="#4768b8"/>` +
            P(`M${x - 1.6} ${y}h3.200l1.400 5l-3 3l-3 -3z`, '#ffd23f'),
        )
        .join(''),
    ),
    () => {
      const W = win();
      return !!W[0]?.pot && W.every(p => p?.pot === W[0].pot);
    },
  ],
  [
    'e15',
    'Namesakes',
    'You called once, and two of them turned round.',
    g40(() =>
      [
        [11, 13, -7, '#ff9a86'],
        [28, 27, 7, '#8fd6ae'],
      ]
        .map(
          ([x, y, r, c]) =>
            `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-11" y="-8" width="22" height="16" rx="3" fill="${c}"/><rect x="-8" y="-2" width="16" height="7.500" rx="1.500" fill="#fff"/>${L('M-5 1.700H5', I, 2)}${O(0, -5, 1.4, '#fff')}</g>`,
        )
        .join(''),
    ),
    () => nn().same,
  ],
  [
    'e16',
    'Full Name',
    'You called it by its species. It felt told off and went a bit stiff.',
    g40(
      () =>
        `<rect x="2" y="7" width="36" height="26" rx="4" fill="#fff" stroke="#b49cf0" stroke-width="2"/><rect x="2" y="7" width="36" height="6" rx="3" fill="#b49cf0"/><rect x="6" y="16.500" width="12" height="13" rx="2" fill="#dff1e6"/>` +
        tiny(12, 24, 0.42, '#ff7a5c', '#e8674b') +
        L('M22 18.500H34M22 23H34M22 27.500H29', '#b9a8d6', 2),
    ),
    () => nn().sci,
  ],
  [
    'e17',
    'Too Bright',
    'Three golden ones in the window. No need for a lamp tonight.',
    g40(
      () =>
        `<path d="${star(20, 14)}" transform="translate(20 20)" fill="#ffc62e"/>` +
        O(20, 20, 13, '#ffd84f') +
        `<rect x="8.500" y="14.500" width="10" height="7.500" rx="3" fill="${I}"/><rect x="21.500" y="14.500" width="10" height="7.500" rx="3" fill="${I}"/>` +
        L('M18 17H22', I, 2.2) +
        L('M11 17l2.500 -1M24 17l2.500 -1', '#fff', 1.4) +
        smile(20, 26, 3.4),
    ),
    () => win().filter(p => p?.v == 3).length >= 3,
  ],
  // 時間和地方
  [
    'e18',
    'Did Nothing',
    'You’ve spent five whole minutes here doing nothing. That’s serious work.',
    g40(
      () =>
        P('M9 33C1 33 0 22 8 21C7 11 19 8 23 15C31 11 38 18 34 25C39 28 36 34 31 34H10z', '#c5d6e8') +
        L('M12 25q2.500 2.500 5 0M23 25q2.500 2.500 5 0', I, 2) +
        O(20, 29, 1.6, I) +
        L('M27 9h5l-5 5h5M34 2h4l-4 4h4', '#8f7fc0', 1.9),
    ),
    () => nn().idle >= 300,
  ],
  [
    'e19',
    'Long Time No See',
    'No need to say where you’ve been. Your seat’s still here. So is the water.',
    g40(
      () =>
        L('M11 3V37M29 21V37M11 23H29', '#a86c3a', 3.6) +
        P('M12 5h7q2 0 2 2v9q0 2 -2 2h-7z', '#e2ab74') +
        P('M9 19H31Q33 19 33 21.500Q33 24 31 24H9z', '#ff9a86') +
        drop(33, 9, 0.9),
    ),
    () => nn().back,
  ],
  [
    'e20',
    'Four Mondays',
    'Four Mondays, four pots. Mondays aren’t so tough.',
    g40(
      () =>
        `<rect x="3" y="6" width="34" height="31" rx="4" fill="#fff" stroke="#e2cf9f" stroke-width="1.500"/><path d="M3 15V10Q3 6 7 6H33Q37 6 37 10V15z" fill="#ff8b7b"/>` +
        L('M12 2V9M28 2V9', I, 2.6) +
        [
          [13, 21],
          [27, 21],
          [13, 31],
          [27, 31],
        ]
          .map(([x, y]) => L(`M${x - 4} ${y}l3 3l5 -6`, '#5db584', 2.8))
          .join(''),
    ),
    () => keys(nn().mon) >= 4,
  ],
  [
    'e21',
    'Four Faces of the Moon',
    'New, half, full and half again. You’ve seen them all. Every one counts.',
    () =>
      `<circle r="37" fill="#2e3a78"/>` +
      [
        [-15, -14, 0],
        [15, -14, 1],
        [15, 15, 2],
        [-15, 15, 3],
      ]
        .map(
          ([x, y, k]) =>
            `<g transform="translate(${x} ${y})"><circle r="11" fill="${k == 2 ? '#fff6d6' : '#4a5a98'}"/>${k == 1 ? '<path d="M0 -11A11 11 0 0 1 0 11z" fill="#fff6d6"/>' : k == 3 ? '<path d="M0 -11A11 11 0 0 0 0 11z" fill="#fff6d6"/>' : ''}</g>`,
        )
        .join(''),
    () => keys(nn().mf) >= 4,
  ],
  [
    'e22',
    'All Four Seasons',
    'Spring, summer, autumn, winter. The plants say you must be a perennial.',
    g40(
      () =>
        [0, 72, 144, 216, 288]
          .map(d => `<circle cx="10" cy="5" r="3.600" fill="#ff9fc0" transform="rotate(${d} 10 10)"/>`)
          .join('') +
        O(10, 10, 2.6, '#ffd23f') +
        L(
          'M30 1V3.500M30 16.500V19M21 10H23.500M36.500 10H39M23.600 3.600l1.800 1.800M34.600 14.600l1.800 1.800M36.400 3.600l-1.800 1.800M25.400 14.600l-1.800 1.800',
          '#ffb03b',
          2.2,
        ) +
        O(30, 10, 5, '#ffd23f') +
        P(
          'M10 21l2 4l4 -1l-1 4l4 2l-5 2.500l1 4l-4 -1.500l-1 4l-1 -4l-4 1.500l1 -4l-5 -2.500l4 -2l-1 -4l4 1z',
          '#ff8f4a',
        ) +
        L(
          'M30 21V39M22 25.500l16 9M38 25.500l-16 9M27.500 22.500l2.500 2.500l2.500 -2.500M27.500 37.500l2.500 -2.500l2.500 2.500',
          '#6fb8ea',
          2.2,
        ),
    ),
    () => keys(nn().ss) >= 4,
  ],
  [
    'e23',
    'Porch Patrol',
    'You’ve touched everything outside the door. The letterbox says it tickles.',
    g40(
      () =>
        `<rect x="18" y="24" width="4" height="14" rx="1" fill="#8a5a3c"/>` +
        P('M5 27V17A10 10 0 0 1 15 7H27A10 10 0 0 1 37 17V27z', '#e8505b') +
        P('M5 27V17A10 10 0 0 1 25 17V27z', '#c23a48') +
        L('M9 17q2.500 -2.500 5 0M17 17q2.500 -2.500 5 0M13 22q2.500 2.500 5 0', '#fff', 1.9) +
        L('M2 7l3 3M8 2l1.500 4M38 4l-3 3', '#b49cf0', 2.4),
    ),
    () => PORCH.every(k => nn().gt?.[k]) && nn().gt.cat,
  ],
  [
    'e24',
    'Encore',
    'Three minutes of the band. Someone was off-key. Nobody’s owning up.',
    g40(
      () =>
        O(18, 22, 15, I) +
        `<g fill="none" stroke="#6a5a78" stroke-width="1.200"><circle cx="18" cy="22" r="11.500"/><circle cx="18" cy="22" r="8.500"/></g>` +
        O(18, 22, 5, '#b49cf0') +
        O(18, 22, 1.4, '#fff') +
        L('M31 20V5L38 3', '#ff8b7b', 2.6) +
        E(28.5, 20.5, 3.4, 2.7, '#ff8b7b'),
    ),
    () => nn().bs >= 180,
  ],
  [
    'e25',
    'The Cat Knows You',
    'Twenty strokes. It still pretends not to know you, but it didn’t walk off.',
    () =>
      `<g transform="translate(2 4) scale(1.120)">${CATART}</g><g transform="translate(20 -18) scale(1)">${P('M0 8.500C-11 1 -9 -7.500 -4 -7.500Q0 -7.500 0 -3.500Q0 -7.500 4 -7.500C9 -7.500 11 1 0 8.500z', '#ff6f61')}</g>`,
    () => nn().cat >= 20,
  ],
  [
    'e26',
    'Regular at the Pond',
    'Seven trips to the pond for water. The fish are saving your spot.',
    g40(
      () =>
        E(20, 31, 18, 7, '#9ed8ee') +
        E(20, 30, 13, 4, '#c9ecf7') +
        P('M8 17C13 7 26 7 31 17C26 27 13 27 8 17z', '#ff9a62') +
        P('M9 17L1 10V24z', '#ff7a4a') +
        P('M18 10Q22 4 26 11z', '#ff7a4a') +
        O(25, 15, 1.8, I) +
        L('M27 20q-2 1.500 -4 .5', I, 1.7) +
        O(36, 9, 2, '#9ed8ee') +
        O(34, 3, 1.4, '#9ed8ee'),
    ),
    () => nn().pond >= 7,
  ],
  [
    'e27',
    'The Last Page',
    'You’ve met them all. The book says it can rest now. So can you.',
    g40(
      () =>
        `<rect x="6" y="3" width="28" height="34" rx="3" fill="#5db584"/><rect x="6" y="3" width="6" height="34" rx="2" fill="#3f9d74"/><rect x="16" y="9" width="14" height="13" rx="2" fill="#fffaf0"/>` +
        `<path d="${star(5, 2.4)}" transform="translate(23 15.500)" fill="#ffc62e"/>` +
        P('M25 24h5v14l-2.500 -2.500l-2.500 2.500z', '#ff6f61'),
    ),
    () => count() >= ALL,
  ],
  [
    'e28',
    'A Little One',
    'There’s a little one in the house. It has your patience and its parent’s temper.',
    g40(
      () =>
        tiny(13, 21, 1.15, '#ff7a5c', '#e8674b') +
        tiny(31, 29, 0.6, '#ffd23f', '#e0a010') +
        smile(13, 27, 2.4) +
        eyes(13, 25, 3, 1.1),
    ),
    () => S.plants.some(p => p.kid),
  ],
];
MD.push(...SECRETS.map(([k, n, t, art, f]) => [k, SECRET, n, '', t, art, f]));
for (const m of MD) MDX[m[0]] = m;

// 每天的信和花苞
/* ---------- 每天：蝸牛送信、明天的花苞 ---------- */
const ripe = () => S.bud && today() > S.bud.day;
function post() {
  const a = S.plants,
    own = new Set(a.map(p => p.sp)),
    seen = (S.seen ||= []);
  let k = Object.keys(PAIR).find(k => !seen.includes(k) && k.split('-').every(x => own.has(+x))),
    L,
    A,
    B;
  if (k) {
    const [x, y] = k.split('-');
    A = a.find(p => p.sp == x);
    B = a.find(p => p.sp == y);
    L = PAIR[k];
  } else if (a.length > 1) {
    const i = CHAT.findIndex((_, i) => !seen.includes('c' + i));
    k = 'c' + (i < 0 ? (Math.random() * CHAT.length) | 0 : i);
    L = CHAT[+k.slice(1)];
    A = pick(a);
    do B = pick(a);
    while (B === A);
  }
  if (k && !seen.includes(k)) seen.push(k);
  const f = p => ({ name: p.name, sp: p.sp, seed: p.seed, v: p.v, se: p.se, old: p.old, c: p.c });
  return { t: L || [], a: A && f(A), b: B && f(B) };
}
function daily() {
  const t = today();
  if (S.day == null) {
    S.day = t;
    if (S.plants.some(p => !p.demo) && !S.mail) S.mail = post();
    save();
  } else if (t > S.day) {
    if (t - S.day >= 7) nn().back = 1;
    S.day = t;
    if (!S.mail && S.plants.length) S.mail = post();
    save();
  }
}
function sill() {
  $('snail').hidden = !S.mail;
  const b = S.bud,
    k = $('bud');
  k.hidden = !b;
  if (b) {
    const o = ripe(),
      s = SP[b.sp],
      [x, y] = pot(b, 1),
      [a, c] = b.v == 1 ? s.alt : s.pal;
    k.setAttribute('aria-label', o ? 'Open yesterday’s bud' : 'A bud. It opens tomorrow morning.');
    k.innerHTML = `<svg viewBox="-58 -118 116 198" aria-hidden="true">${x}<g class="${o ? 'wig' : 'sway'}">${L('M0 4V-44', '#3b9470', 7)}<g transform="translate(0 -14) scale(.8)">${P('M0 0C12 -17 36 -18 48 -4C34 9 12 9 0 0z', G[0])}</g><g transform="translate(0 -24) scale(-.8 .8)">${P('M0 0C12 -17 36 -18 48 -4C34 9 12 9 0 0z', G[0])}</g>${P('M0 -112C-36 -90 -38 -46 0 -40C38 -46 36 -90 0 -112z', o ? a : '#7cc99a')}${P('M0 -112C36 -90 38 -46 0 -40C20 -56 22 -90 0 -112z', o ? c : '#5fb184')}${P('M-27 -58C-20 -40 20 -40 27 -58C14 -50 8 -56 0 -48C-8 -56 -14 -50 -27 -58z', G[1])}${face(-76, 4, 0.9)}${
      o
        ? [
            [-38, -104],
            [36, -112],
            [44, -70],
          ]
            .map(
              ([x, y]) =>
                `<path transform="translate(${x} ${y})" d="M0 -10Q1 -1 10 0Q1 1 0 10Q-1 1 -10 0Q-1 -1 0 -10z" fill="#fff"/>`,
            )
            .join('')
        : ''
    }</g>${y}</svg>`;
  }
  const m = $('tomorrow');
  m.disabled = !!b;
  m.textContent = b ? (ripe() ? 'Open bud first' : 'Bud’s waiting') : 'For tomorrow';
}
function world() {
  WORLD.forEach((x, i) => ($('w' + i).style.display = count() >= x[0] ? 'inline' : 'none'));
}
$('tomorrow').onclick = () => {
  const w = $('worry'),
    t = w.value.trim();
  if (S.bud || busy) return;
  if (!t) {
    w.placeholder = 'A line for tomorrow’s you, e.g. You did well yesterday';
    w.focus();
    return;
  }
  if (riskAll || RISK.test(t)) {
    S.qt = today() + 3;
    save(1);
    careOpen();
    return;
  }
  note(t);
  const p = grow(t);
  p.text = t;
  p.day = today();
  if (!p.soft) p.say = speak(FUT);
  S.bud = p;
  w.value = '';
  hint();
  save();
  sill();
  touched = Date.now();
  $('scene').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
  tag(null, 'The bud’s tucked away. It opens tomorrow morning. No peeking.');
  [0, 2, 4].forEach((n, i) => setTimeout(() => ping(SCALE[n], 0.16, 0.9), i * 140));
};
$('bud').onclick = () => {
  touched = Date.now();
  if (!ripe()) {
    tag(null, pick(['Not yet. Tomorrow morning.', 'It’s growing. Go and do your thing.', 'It grows slower if you peek. No it doesn’t. I made that up.']));
    hop($('bud').firstElementChild);
    return;
  }
  if (cur) {
    tag(null, 'Finish watering this one first. It’ll wait for you.');
    return;
  }
  const { day, alts, ...p } = S.bud;
  S.bud = null;
  nn().bud = 1;
  cur = { ...p, g: 1, bud: 1 };
  save();
  show();
  [0, 2, 4, 7].forEach((n, i) => setTimeout(() => ping(SCALE[n], 0.22, 1.3), i * 110));
  hop($('pl'));
  tag(null, 'Yesterday’s you left you a line');
};
$('snail').onclick = () => {
  const m = S.mail;
  if (!m) return;
  const n = S.lt || 0;
  $('d-mail').querySelector('h2').hidden = !m.t.length;
  $('chat').innerHTML = m.t
    .map((t, i) => `<div class="talkrow ${i % 2 ? 'b' : ''}">${mini(i % 2 ? m.b : m.a)}<p>${t}</p></div>`)
    .join('');
  $('mail-t').textContent = n < 12 ? `Letter ${n + 1} from the window opposite` : 'Letters from the window opposite';
  $('letter').textContent = m.l ??= n < 12 ? MAIL[n] : pick(NOTE);
  $('kn').hidden = !(n >= 1 && S.noti == null && !S.nq);
  tap('light');
  $('d-mail').showModal();
  $('d-mail').scrollTop = 0;
};
$('mail-ok').onclick = () => {
  if (!$('kn').hidden) S.nq = 1;
  S.mail = null;
  S.lt = (S.lt || 0) + 1;
  S.seeds++;
  save();
  $('d-mail').close();
  show();
  tag(null, 'You got a mystery seed. The next letter comes tomorrow.');
  touched = Date.now();
  chime();
  if (S.gd === 1) setTimeout(guideWalk, 1600);
};

addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    daily();
    skies();
    sill();
    row();
  }
});

// 圖鑑
/* ---------- 圖鑑 ---------- */
let peek = false;
/* 圖鑑的分組：標題、裡面是哪幾種 */
const FAMS = [
  ['The busy ones', [0, 1]],
  ['The ones who won’t reply', [2, 3]],
  ['The ones with something on their mind', [4, 5]],
  ['The ones watching their wallet', [6, 7]],
  ['The ones lying down', [8, 9]],
  ['The tasty-looking ones', [10, 11]],
  ['The ones that glow', [12, 13]],
  ['The ones with ears', [14, 15]],
  ['The ones who like rain', [16, 17]],
  ['The ones nobody can explain', [18, 19]],
  ['The ones who can’t get up', [20, 21]],
  ['The ones from the sea', [22, 23]],
  ['The one with layers', [24]],
];
function book() {
  $('fams').innerHTML = FAMS.map(
    ([f, L]) =>
      `<section><h3>${f}</h3><div class="two">${L.map(s => {
        const got = [0, 1, 2, 3].map(v => S.book[s + '-' + v]),
          v = got.findIndex(Boolean),
          ok = v >= 0 || peek;
        return `<button data-s="${s}" class="${ok ? '' : 'no'}">${mini({ seed: s * 7919 + 5, sp: s, v: Math.max(0, v), se: season() }, ok ? '' : 'sil')}<span>${ok ? SP[s].n : '???'}</span><span class="dots" aria-label="Collected ${got.filter(Boolean).length} of 4 forms">${got.map(g => `<i class="${g ? 'y' : ''}"></i>`).join('')}</span></button>`;
      }).join('')}</div></section>`,
  ).join('');
}
$('open-book').onclick = () => openBook(S.mdn ? 1 : 0);
function openBook(t) {
  sipOff();
  book();
   const n = count(),
    w = WORLD.find(x => x[0] > n),
    k = Math.min(S.lt || 0, 12);
  $('nx').textContent = w ? 'The busier your book gets, the busier it seems to get outside.' : 'It’s very lively outside now. Thank you.';
  $('mails').hidden = !k;
  $('mail-n').textContent = 'Letters from the window opposite';
  $('mail-l').innerHTML = MAIL.slice(0, k)
    .map(t => `<p>${t}</p>`)
    .join('');
  $('d-book').showModal();
  bookTab(t);
}

$('fams').onclick = e => {
  const b = e.target.closest('[data-s]');
  if (!b) return;
  const s = +b.dataset.s,
    any = [0, 1, 2, 3].some(v => S.book[s + '-' + v]) || peek;
  $('sp-n').textContent = any ? SP[s].n : 'You haven’t met yet';
  $('sp-d').textContent = any ? SP[s].d : 'You can see the outline. You’ll have to grow the name yourself.';
  $('sp-h').textContent = 'Hint: ' + SP[s].h;
  $('sp-l').textContent = any ? 'Listen: ' + INST[s].n : 'Hear what it sounds like';
  $('sp-l').onclick = () => sing({ seed: s * 7919 + 5, sp: s }, 0.32);
  $('vars').innerHTML = [0, 1, 2, 3]
    .map(
      v =>
        `<div>${mini({ seed: s * 7919 + 5, sp: s, v, se: season() }, S.book[s + '-' + v] || peek ? '' : 'sil')}${VN[v]}</div>`,
    )
    .join('');
  $('d-sp').showModal();
  $('d-sp').scrollTop = 0;
};

// 分享卡
/* ---------- 分享卡 ---------- */
let sh = null;


$('sharewin').onclick = () => {
  $('d-room').close();
  share(null);
};
function winSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200"><rect width="900" height="1200" fill="#8fd3e2"/><path d="M0 640C180 520 330 600 500 610S760 520 900 580V960H0z" fill="#a5dcc0"/><path d="M0 760C200 670 380 770 560 720S800 690 900 740V980H0z" fill="#6fc0a0"/><rect y="960" width="900" height="240" fill="#ffd460"/><rect x="58" y="70" width="784" height="890" rx="44" fill="#fff" opacity=".34"/>${[0, 1, 2].map(i => `<rect x="58" y="${338 + i * 294}" width="784" height="22" fill="${SKIN[S.skin || 0].f}"/><rect x="58" y="${360 + i * 294}" width="784" height="9" fill="${SKIN[S.skin || 0].d}"/>`).join('')}<rect x="58" y="70" width="784" height="890" rx="44" fill="none" stroke="${SKIN[S.skin || 0].f}" stroke-width="24"/><g transform="translate(52 -8) scale(2.210)">${SKIN[S.skin || 0].t}</g>${win()
    .map((p, i) =>
      p
        ? `<g transform="translate(${200 + (i % 3) * 250} ${264 + ((i / 3) | 0) * 294})"><ellipse cy="74" rx="52" ry="6" fill="#3a2748" opacity=".18"/>${full(p, 1)}</g>`
        : '',
    )
    .join('')}</svg>`;
}
async function card(p) {
  const c = $('card'),
    x = c.getContext('2d'),
    W = 900,
    H = 1200;
  const svg = !p
    ? winSvg()
    : `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 900 1200"><defs><linearGradient id="q" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fc3da"/><stop offset="1" stop-color="#d3f1e4"/></linearGradient></defs><rect width="900" height="1200" fill="url(#q)"/><circle cx="730" cy="190" r="92" fill="#fff3b8"/><circle cx="730" cy="190" r="66" fill="#ffe27a"/><path d="M70 270q6-44 54-38q22-40 66-18q48-12 54 32q40 4 34 32H60q-14-4 10-8z" fill="#fff"/><path d="M0 640C180 520 330 600 500 610S760 520 900 580V900H0z" fill="#a5dcc0"/><path d="M0 730C200 640 380 740 560 690S800 660 900 710V900H0z" fill="#6fc0a0"/><rect y="790" width="900" height="60" fill="#e58a5b"/><rect y="846" width="900" height="354" fill="#ffd460"/><g transform="translate(450 606) scale(2.620)"><ellipse cy="77" rx="56" ry="6" fill="#3a2748" opacity=".22"/>${full(p, 1)}</g></svg>`;
  const img = new Image();
  await new Promise((r, j) => {
    img.onload = r;
    img.onerror = j;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  });
  try {
    await document.fonts.load('40px Huninn', p ? title(p) + p.say : 'My mumbling window Grown plants book Mumble Pots');
  } catch (e) {}
  if (sh !== p) return;
  x.drawImage(img, 0, 0, W, H);
  if (!p) {
    x.fillStyle = I;
    x.textAlign = 'center';
    x.font = '56px Huninn,"PingFang TC","Microsoft JhengHei",sans-serif';
    (() => {
      const t = home().n ? home().n + '’s mumbling window' : 'My mumbling window';
      let z = 56;
      while (x.measureText(t).width > 780 && z > 26)
        x.font = (z -= 2) + 'px Huninn,"PingFang TC","Microsoft JhengHei",sans-serif';
      x.fillText(t, 450, 1056);
    })();
    x.font = '32px Huninn,"PingFang TC","Microsoft JhengHei",sans-serif';
    x.fillText(`Grown: ${S.plants.filter(p => !p.demo).length}, book: ${count()}/${ALL}`, 450, 1112);
    x.font = '28px Huninn,"PingFang TC","Microsoft JhengHei",sans-serif';
    x.fillText('Mumble Pots 碎念盆栽', 450, 1168);
    return;
  }
  x.fillStyle = I;
  x.textAlign = 'center';
  const F = 'Huninn,"PingFang TC","Microsoft JhengHei",sans-serif';
  let z = 54;
  x.font = z + 'px ' + F;
  while (x.measureText(title(p)).width > 800 && z > 30) x.font = (z -= 2) + 'px ' + F;
  x.fillText(title(p), 450, 930);
  x.font = '38px ' + F;
  const ls = [];
  let l = '';
  for (const ch of EN ? quo(p.say).split(/(?<= )/) : quo(p.say)) {
    if (x.measureText(l + ch).width > 740 && !',.?!”’'.includes(ch)) {
      ls.push(l);
      l = '';
    }
    l += ch;
  }
  ls.push(l);
  ls.forEach((t, i) => x.fillText(t, 450, 1000 + i * 52));
  x.font = '28px ' + F;
  x.fillText('Mumble Pots 碎念盆栽', 450, 1164);
}
function share(p) {
  sh = p;
  $('cp').textContent = 'Copy text';
   $('sh-note').textContent =
    !p && home().n ? 'Shows your plants and your home’s name. Never what you wrote.' : 'Only the plant is shared. Never what you wrote.';
   $('d-share').showModal();
  $('d-share').scrollTop = 0;
  card(p).catch(() => {});
}
$('cp').onclick = async () => {
  const t = !sh
    ? `This is ${home().n ? home().n + (EN ? '’s' : '') : 'my'} mumbling window. Living here: ${
        win()
          .filter(Boolean)
          .map(p => p.name)
          .join(', ') || 'air'
      }.`
    : `I grew a “${title(sh)}”, and it told me: ${quo(sh.say)}`;
  try {
    await (N.copy ? N.copy(t) : navigator.clipboard.writeText(t));
    $('cp').textContent = 'Copied';
  } catch (e) {
    $('cp').textContent = 'Can’t copy';
  }
};



 $('dl').hidden = false;
$('dl').textContent = 'Share picture';
$('dl').onclick = () => $('card').toBlob(b => b && N.share?.(b), 'image/png'); 

// 試玩網頁版：請玩家加到主畫面
 {
  const ua = navigator.userAgent,
    alone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true,
    apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1),
    inChat = /\bLine\/|FBAN|FBAV|Instagram|MicroMessenger|; wv\)/.test(ua);
  let ready = null; // Android 瀏覽器說可以直接安裝時，留著等玩家按
  document.documentElement.classList.toggle('standalone', alone);
  const kind = inChat ? 'chat' : apple ? 'ios' : 'android',
    phone = apple || inChat || /Android/.test(ua);
  for (const id of ['inst', 'st-inst']) $(id).hidden = alone || !phone;
  const openInstall = async () => {
    if (ready) {
      const e = ready;
      ready = null;
      e.prompt();
      if ((await e.userChoice).outcome == 'accepted') $('inst').hidden = true;
      return;
    }
    for (const e of $('d-inst').querySelectorAll('[data-k]')) e.hidden = !e.dataset.k.split(' ').includes(kind);
    $('d-inst').showModal();
    $('d-inst').scrollTop = 0;
  };
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    ready = e;
  });
  addEventListener('appinstalled', () => ($('inst').hidden = true));
  $('inst').onclick = $('st-inst').onclick = openInstall;
  $('inst-cp').onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.origin + location.pathname);
      $('inst-cp').textContent = 'Copied. Paste it into Safari or Chrome';
    } catch (e) {
      $('inst-cp').textContent = location.host + location.pathname;
    }
  };
} 

// app 專用（狀態列、返回鍵、鍵盤）和啟動
/* ---------- 裝成 app 才用得到 ---------- */
 {
  /* 狀態列的字跟著天色：看最上面那一頁的標題是深色還是淺色；有視窗打開時背景變暗，用淺色 */
  const FULLP = ['d-book', 'd-garden', 'd-walk', 'd-talk'],
    bars = () => {
      const top = FULLP.findLast(i => $(i).open),
        sheet = [...document.querySelectorAll('dialog[open]')].some(d => !FULLP.includes(d.id)),
        el = top ? $(top).querySelector('h2') : $('gate').hidden ? $('h-t') : $('g-top'),
        c = (getComputedStyle(el).color.match(/[\d.]+/g) || [0]).slice(0, 3).map(Number),
        l = Math.max(...c);
      N.bars?.(sheet || l > (l > 1 ? 150 : 0.6));
    };
  let bT = 0;
  const later = () => {
    clearTimeout(bT);
    bT = setTimeout(bars, 60);
  };
  new MutationObserver(later).observe(document.documentElement, {
    subtree: true,
    attributes: true,
    attributeFilter: ['open', 'hidden', 'data-t', 'data-w'],
  });
  later();
  /* Android 返回鍵：先關最上面的視窗 */
  const st = [],
    sm = HTMLDialogElement.prototype.showModal;
  HTMLDialogElement.prototype.showModal = function () {
    st.push(this);
    this.addEventListener(
      'close',
      () => {
        const i = st.lastIndexOf(this);
        if (i >= 0) st.splice(i, 1);
      },
      { once: true },
    );
    return sm.call(this);
  };
  N.back = () => {
    if (tripping || opening) return true;
    const d = st.findLast(x => x.open);
    if (d) {
      if (d.id == 'd-walk') $('w-home').click();
      else d.close();
      return true;
    }
    if (sip) {
      sipOff();
      tag();
      return true;
    }
    if (moving || taking) {
      unpick();
      tag();
      return true;
    }
    if (!$('pop').hidden) {
      unpop();
      return true;
    }
    return false;
  };
  /* 鍵盤打開時，讓輸入框和按鈕都看得到；點窗外收起鍵盤 */
  const w = $('worry'),
    wide = matchMedia('(min-width:900px) and (min-height:560px) and (min-aspect-ratio:11/10)');
  addEventListener('resize', () => {
    if (document.activeElement == w && !wide.matches) $('panel').scrollIntoView({ block: 'end' });
  });
  w.addEventListener('blur', () =>
    setTimeout(() => {
      if (document.activeElement != w)
        $('scene').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
    }, 80),
  );
  $('scene').addEventListener(
    'pointerdown',
    () => {
      if (document.activeElement == w) w.blur();
    },
    true,
  );
} 
const boot = d => {
  if (d?.cur) cur = d.cur;
  if (d?.draft) $('worry').value = d.draft;
  if (d?.keep) $('keeptext').checked = true;
  settle();
  if (!S.fv) {
    S.fv = 1;
    for (const p of S.plants) {
      const n = Math.min(6, S.bond[p.sp]?.n || 0);
      p.fp = n ? STEP[n - 1] : 0;
    }
    const n = nn(),
      o = S.plants.filter(p => !p.demo);
    n.pl ??= o.length;
    if (!n.sp) {
      n.sp = {};
      for (const p of o) n.sp[p.sp] = (n.sp[p.sp] || 0) + 1;
    }
  }
  mute = !!S.mute;
  songNo = S.song || 0;
  hush();
  /* iPhone 要有人在聽 touchstart，按下去的樣式才會出現 */
  document.addEventListener('touchstart', () => {}, { passive: true });
  tallView();
  S.gd ??= S.plants.some(p => !p.demo) || Object.keys(S.book).length ? 9 : 0;
  dress();
  daily();
  row();
  tag();
  hint();
  show();
  title1();
  mdDot();
  touched = Date.now();
  booted = 1;
  document.fonts?.ready?.then(title1);
  if (d?.in) {
    zone = 'home';
    $('gate').hidden = true;
    skies();
  } else toGate();
  syncK();
};

 boot({}); 

}
