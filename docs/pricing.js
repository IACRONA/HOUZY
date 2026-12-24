// PRICES (21.11.2026, user): every Buy key opens this window over the page instead of Gumroad - three Liquid Glass
// cards: ACR LIMITER, the bundle (in the middle, the best value), HOUZY. Each card's key goes to its own Gumroad page.
// Regular prices only (Black Friday 2026 ended 27 Nov and was removed 28 Nov, user): ACR LIMITER $35, bundle $79 (anchor $104 = $35 + $69), HOUZY $69 - the same as on Gumroad.
(function () {
  // only the plugins' own Buy keys: not Become a partner (/affiliates) nor the 4 -> 5 upgrade (/houzy/HOUZY4FRIENDS)
  // NEW YEAR 2027 (user 14.12.2026): HOUZY $69 -> $45 with code NEWYEAR45 (Gumroad: -$24, ends 31 Dec 23:59 GMT-8 = 07:59 UTC 1 Jan).
  var NY = Date.now() < Date.UTC(2027, 0, 1, 7, 59);
  if (!NY) [].forEach.call(document.querySelectorAll('p.promo, p.sale-promo'), function (e) { e.style.display = 'none'; });
  if (!NY) [].forEach.call(document.querySelectorAll('.m-price'), function (e) { e.removeChild(e.querySelector('s')); e.querySelector('b').textContent = '$69'; });   // phone first screen: the offer is over
  var keys = [].slice.call(document.querySelectorAll('.cta.buy[href$="/l/houzy"], .cta.buy[href$="/l/acr-limiter"]'));
  if (!keys.length) return;
  // 25.12.2026 (user): the window speaks all 11 languages of the site; wording follows i18n/<lang>.json and the /<lang>/ pages
  var A = '<a href="/terms.html" target="_blank" rel="noopener">', E = '<a href="/eula.html" target="_blank" rel="noopener">', Z = '</a>';
  var lang = (document.documentElement.lang || '').slice(0, 2), ru = lang === 'ru';
  var TR = {
    es: {
      title: 'Elige tu plugin', buy: 'Comprar', best: 'La mejor oferta',
      acr: ['ACR LIMITER', 'Un limitador para cada pista y bus: volumen que conserva el tono.', ['Clipper ACR: un pulso en lugar de un recorte', 'Limitador T10: bajo y kick sin aspereza', 'TRUE PEAK activado por defecto', 'Ligero para la CPU: úsalo en todas las pistas que quieras']],
      both: ['HOUZY + ACR LIMITER', 'HOUZY para el máster, ACR LIMITER para cada pista y bus.', ['Compresión uniforme en el máster', 'Fuerte, sin perder pegada ni tono', 'Volumen y techo en cualquier pista', 'Cuesta menos que comprarlos por separado']],
      hz: ['HOUZY', 'Compresor de mastering: un sonido denso que conserva el tono de tu mezcla.', ['Cada frecuencia se comprime por separado, sin bombeo', 'Cada golpe conserva su pegada y su ataque', 'Clipper ACR y limitador T10 incluidos', 'VST3, AU — Windows y macOS']],
      fresh: 'Nuevo plugin', ny: 'Oferta de Año Nuevo · hasta el 31 de dic.',
      sub: 'Suscripción', life: 'De por vida', mo: '/mes', subNote: 'Cancela cuando quieras',
      subTrust: 'Todas las actualizaciones incluidas · cancela cuando quieras · 14 días gratis · pago seguro en Gumroad',
      agree: 'Al comprar aceptas las ' + A + 'Condiciones de uso y venta (EN)' + Z + ' y el ' + E + 'Acuerdo de licencia (EULA, EN)' + Z + '.',
      trust: 'Licencia de por vida para 2 computadoras · 14 días gratis · reembolso en 14 días · pago seguro en Gumroad', close: 'Cerrar'
    },
    pt: {
      title: 'Escolha seu plugin', buy: 'Comprar', best: 'Melhor oferta',
      acr: ['ACR LIMITER', 'Um limitador para cada faixa e bus: volume que preserva o timbre.', ['Clipper ACR: um pulso em vez de um corte', 'Limitador T10: baixo e kick sem aspereza', 'TRUE PEAK ativado por padrão', 'Leve para a CPU: use em quantas faixas quiser']],
      both: ['HOUZY + ACR LIMITER', 'HOUZY para o master, ACR LIMITER para cada faixa e bus.', ['Compressão uniforme no master', 'Alto, sem perder punch nem timbre', 'Volume e teto em qualquer faixa', 'Custa menos do que comprar separadamente']],
      hz: ['HOUZY', 'Compressor de masterização: um som denso que preserva o timbre da sua mixagem.', ['Cada frequência é comprimida separadamente, sem bombeamento', 'Cada batida mantém o punch e o ataque', 'Clipper ACR e limitador T10 incluídos', 'VST3, AU — Windows e macOS']],
      fresh: 'Novo plugin', ny: 'Oferta de Ano Novo · até 31 de dez.',
      sub: 'Assinatura', life: 'Vitalícia', mo: '/mês', subNote: 'Cancele quando quiser',
      subTrust: 'Todas as atualizações incluídas · cancele quando quiser · 14 dias grátis · pagamento seguro no Gumroad',
      agree: 'Ao comprar, você aceita os ' + A + 'Termos de Uso e Venda (EN)' + Z + ' e o ' + E + 'Contrato de Licença (EULA, EN)' + Z + '.',
      trust: 'Licença vitalícia para 2 computadores · 14 dias grátis · reembolso em 14 dias · pagamento seguro no Gumroad', close: 'Fechar'
    },
    fr: {
      title: 'Choisissez votre plugin', buy: 'Acheter', best: 'Meilleure offre',
      acr: ['ACR LIMITER', 'Un limiteur pour chaque piste et chaque bus : du volume qui préserve le timbre.', ['Clipper ACR : une impulsion au lieu d\'une coupe', 'Limiteur T10 : basse et kick sans rugosité', 'TRUE PEAK activé par défaut', 'Léger pour le CPU : sur autant de pistes que vous voulez']],
      both: ['HOUZY + ACR LIMITER', 'HOUZY pour le master, ACR LIMITER pour chaque piste et chaque bus.', ['Compression homogène sur le master', 'Fort, sans perdre ni punch ni timbre', 'Volume et plafond sur n\'importe quelle piste', 'Moins cher que les deux achetés séparément']],
      hz: ['HOUZY', 'Compresseur de mastering : un son dense qui préserve le timbre de votre mix.', ['Chaque fréquence est compressée séparément, sans pompage', 'Chaque coup garde son punch et son attaque', 'Clipper ACR et limiteur T10 inclus', 'VST3, AU — Windows et macOS']],
      fresh: 'Nouveau plugin', ny: 'Offre du Nouvel An · jusqu\'au 31 déc.',
      sub: 'Abonnement', life: 'À vie', mo: '/mois', subNote: 'Annulable à tout moment',
      subTrust: 'Toutes les mises à jour incluses · annulable à tout moment · 14 jours gratuits · paiement sécurisé sur Gumroad',
      agree: 'En achetant, vous acceptez les ' + A + 'Conditions d\'utilisation et de vente' + Z + ' et le ' + E + 'Contrat de licence (EULA)' + Z + '.',
      trust: 'Licence à vie pour 2 ordinateurs · 14 jours gratuits · remboursement sous 14 jours · paiement sécurisé sur Gumroad', close: 'Fermer'
    },
    it: {
      title: 'Scegli il tuo plugin', buy: 'Acquista', best: 'L\'offerta migliore',
      acr: ['ACR LIMITER', 'Un limiter per ogni traccia e bus: volume che conserva il timbro.', ['Clipper ACR: un impulso invece di un taglio', 'Limiter T10: basso e kick senza ruvidezza', 'TRUE PEAK attivo di default', 'Leggero per la CPU: usalo su tutte le tracce che vuoi']],
      both: ['HOUZY + ACR LIMITER', 'HOUZY per il master, ACR LIMITER per ogni traccia e bus.', ['Compressione uniforme sul master', 'Forte, senza perdere punch né timbro', 'Volume e soffitto su qualsiasi traccia', 'Costa meno che comprarli separatamente']],
      hz: ['HOUZY', 'Compressore per il mastering: un suono denso che conserva il timbro del tuo mix.', ['Ogni frequenza è compressa separatamente, senza pompaggio', 'Ogni colpo conserva punch e attacco', 'Clipper ACR e limiter T10 inclusi', 'VST3, AU — Windows e macOS']],
      fresh: 'Nuovo plugin', ny: 'Offerta di Capodanno · fino al 31 dic.',
      sub: 'Abbonamento', life: 'A vita', mo: '/mese', subNote: 'Disdici quando vuoi',
      subTrust: 'Tutti gli aggiornamenti inclusi · disdici quando vuoi · 14 giorni gratis · pagamento sicuro su Gumroad',
      agree: 'Acquistando accetti le ' + A + 'Condizioni d\'uso e di vendita' + Z + ' e il ' + E + 'Contratto di licenza (EULA)' + Z + '.',
      trust: 'Licenza a vita per 2 computer · 14 giorni gratis · rimborso entro 14 giorni · pagamento sicuro su Gumroad', close: 'Chiudi'
    },
    de: {
      title: 'Wähle dein Plugin', buy: 'Kaufen', best: 'Bestes Angebot',
      acr: ['ACR LIMITER', 'Ein Limiter für jede Spur und jeden Bus: Lautheit, die den Klang bewahrt.', ['ACR-Clipper: ein Impuls statt eines Schnitts', 'T10-Limiter: Bass und Kick ohne Rauheit', 'TRUE PEAK standardmäßig an', 'Schont die CPU: auf beliebig vielen Spuren']],
      both: ['HOUZY + ACR LIMITER', 'HOUZY für den Master, ACR LIMITER für jede Spur und jeden Bus.', ['Gleichmäßige Kompression auf dem Master', 'Laut, ohne Punch oder Klang zu verlieren', 'Lautheit und Ceiling auf jeder Spur', 'Günstiger als beide einzeln']],
      hz: ['HOUZY', 'Mastering-Kompressor: ein dichter Sound, der den Klang deines Mixes bewahrt.', ['Jede Frequenz einzeln komprimiert, kein Pumpen', 'Jeder Schlag behält Punch und Attack', 'ACR-Clipper und T10-Limiter inklusive', 'VST3, AU — Windows und macOS']],
      fresh: 'Neues Plugin', ny: 'Neujahrsangebot · bis 31. Dez.',
      sub: 'Abo', life: 'Dauerlizenz', mo: '/Monat', subNote: 'Jederzeit kündbar',
      subTrust: 'Alle Updates inklusive · jederzeit kündbar · 14 Tage kostenlos · sichere Zahlung über Gumroad',
      agree: 'Mit dem Kauf akzeptierst du die ' + A + 'Nutzungs- und Verkaufsbedingungen (EN)' + Z + ' und die ' + E + 'Lizenzvereinbarung (EULA, EN)' + Z + '.',
      trust: 'Dauerlizenz für 2 Computer · 14 Tage kostenlos · 14 Tage Rückgabe · sichere Zahlung über Gumroad', close: 'Schließen'
    },
    pl: {
      title: 'Wybierz wtyczkę', buy: 'Kup', best: 'Najlepsza oferta',
      acr: ['ACR LIMITER', 'Limiter na każdą ścieżkę i szynę: głośność, która zachowuje brzmienie.', ['Clipper ACR: impuls zamiast ścięcia', 'Limiter T10: bas i kick bez szorstkości', 'TRUE PEAK domyślnie włączony', 'Lekki dla procesora: na dowolnej liczbie ścieżek']],
      both: ['HOUZY + ACR LIMITER', 'HOUZY na master, ACR LIMITER na każdą ścieżkę i szynę.', ['Równa kompresja na masterze', 'Głośno, bez utraty punchu i brzmienia', 'Głośność i sufit na każdej ścieżce', 'Taniej niż osobno']],
      hz: ['HOUZY', 'Kompresor masteringowy: gęsty dźwięk, który zachowuje brzmienie twojego miksu.', ['Każda częstotliwość kompresowana osobno, bez pompowania', 'Każde uderzenie zachowuje punch i atak', 'Clipper ACR i limiter T10 w środku', 'VST3, AU — Windows i macOS']],
      fresh: 'Nowa wtyczka', ny: 'Oferta noworoczna · do 31 grudnia',
      sub: 'Subskrypcja', life: 'Dożywotnia', mo: '/mies.', subNote: 'Anuluj w dowolnej chwili',
      subTrust: 'Wszystkie aktualizacje w cenie · anuluj w dowolnej chwili · 14 dni za darmo · bezpieczna płatność przez Gumroad',
      agree: 'Kupując, akceptujesz ' + A + 'Warunki korzystania i sprzedaży (EN)' + Z + ' oraz ' + E + 'Umowę licencyjną (EULA, EN)' + Z + '.',
      trust: 'Dożywotnia licencja na 2 komputery · 14 dni za darmo · zwrot do 14 dni · bezpieczna płatność przez Gumroad', close: 'Zamknij'
    },
    ja: {
      title: 'プラグインを選ぶ', buy: '購入', best: '一番お得',
      acr: ['ACR LIMITER', 'すべてのトラックとバスに使えるリミッター。音色を保ったまま音圧を上げます。', ['ACRクリッパー：削らずにパルスで処理', 'T10リミッター：ベースとキックがざらつかない', 'TRUE PEAKは初期設定でオン', 'CPU負荷が軽く、何トラックでも使える']],
      both: ['HOUZY + ACR LIMITER', 'マスターにはHOUZY、各トラックとバスにはACR LIMITER。', ['マスターに均一なコンプレッション', 'パンチも音色も失わずに大きく', 'どのトラックでも音圧と天井を管理', '別々に買うよりお得']],
      hz: ['HOUZY', 'マスタリングコンプレッサー。ミックスの音色を保ったまま密度のある音に。', ['周波数ごとに個別に圧縮、ポンピングなし', '一打ごとのパンチとアタックを維持', 'ACRクリッパーとT10リミッターを内蔵', 'VST3、AU — Windows・macOS']],
      fresh: '新しいプラグイン', ny: '新年セール · 12月31日まで',
      sub: 'サブスクリプション', life: '永久ライセンス', mo: '/月', subNote: 'いつでも解約できます',
      subTrust: 'すべてのアップデート込み · いつでも解約可能 · 14日間無料 · Gumroadで安全にお支払い',
      agree: '購入すると、' + A + '利用規約・販売条件' + Z + 'と' + E + '使用許諾契約（EULA）' + Z + 'に同意したものとみなされます。',
      trust: '2台で使える永久ライセンス · 14日間無料 · 14日以内の返金 · Gumroadで安全にお支払い', close: '閉じる'
    },
    zh: {
      title: '选择你的插件', buy: '购买', best: '最超值',
      acr: ['ACR LIMITER', '适用于每条轨道和总线的限制器：提升响度，保持音色。', ['ACR 削波器：用脉冲代替切削', 'T10 限制器：贝斯和底鼓不发糙', '默认开启 TRUE PEAK', 'CPU 占用低：想用在多少条轨道上都行']],
      both: ['HOUZY + ACR LIMITER', 'HOUZY 用于母带，ACR LIMITER 用于每条轨道和总线。', ['母带压缩均匀', '够响，又不丢冲击力和音色', '任意轨道都能控制响度和上限', '比分开购买更便宜']],
      hz: ['HOUZY', '母带压缩器：声音密实，保持混音原有的音色。', ['每个频率单独压缩，没有抽吸感', '每一击都保留冲击力和起音', '内置 ACR 削波器和 T10 限制器', 'VST3、AU — Windows 和 macOS']],
      fresh: '全新插件', ny: '新年特惠 · 截至 12 月 31 日',
      sub: '订阅', life: '永久', mo: '/月', subNote: '随时取消',
      subTrust: '包含所有更新 · 随时取消 · 14 天免费 · 通过 Gumroad 安全付款',
      agree: '购买即表示你同意' + A + '使用与销售条款（英文）' + Z + '和' + E + '许可协议（EULA，英文）' + Z + '。',
      trust: '两台电脑的永久许可证 · 14 天免费 · 14 天内可退款 · 通过 Gumroad 安全付款', close: '关闭'
    },
    th: {
      title: 'เลือกปลั๊กอินของคุณ', buy: 'ซื้อ', best: 'คุ้มที่สุด',
      acr: ['ACR LIMITER', 'ลิมิตเตอร์สำหรับทุกแทร็กและทุกบัส: ดังขึ้นโดยโทนเสียงคงเดิม', ['คลิปเปอร์ ACR: ใช้พัลส์แทนการตัด', 'ลิมิตเตอร์ T10: เบสและคิกไม่หยาบ', 'เปิด TRUE PEAK เป็นค่าเริ่มต้น', 'ใช้ CPU น้อย: ใส่กี่แทร็กก็ได้']],
      both: ['HOUZY + ACR LIMITER', 'HOUZY สำหรับมาสเตอร์ ACR LIMITER สำหรับทุกแทร็กและทุกบัส', ['คอมเพรสชันสม่ำเสมอบนมาสเตอร์', 'ดังโดยไม่เสียพันช์และโทนเสียง', 'คุมความดังและเพดานได้ทุกแทร็ก', 'ถูกกว่าซื้อแยก']],
      hz: ['HOUZY', 'คอมเพรสเซอร์มาสเตอริง: เสียงแน่นโดยโทนของมิกซ์คงเดิม', ['คอมเพรสแต่ละความถี่แยกกัน ไม่มีอาการปั๊ม', 'ทุกจังหวะยังคงพันช์และแอตแทก', 'มีคลิปเปอร์ ACR และลิมิตเตอร์ T10 ในตัว', 'VST3, AU — Windows และ macOS']],
      fresh: 'ปลั๊กอินใหม่', ny: 'ข้อเสนอปีใหม่ · ถึง 31 ธ.ค.',
      sub: 'สมัครสมาชิก', life: 'ตลอดชีพ', mo: '/เดือน', subNote: 'ยกเลิกได้ทุกเมื่อ',
      subTrust: 'รวมทุกอัปเดต · ยกเลิกได้ทุกเมื่อ · ฟรี 14 วัน · ชำระเงินอย่างปลอดภัยผ่าน Gumroad',
      agree: 'เมื่อซื้อ ถือว่าคุณยอมรับ' + A + 'ข้อกำหนดการใช้งานและการขาย (EN)' + Z + ' และ' + E + 'ข้อตกลงใบอนุญาต (EULA, EN)' + Z,
      trust: 'ใบอนุญาตตลอดชีพสำหรับคอมพิวเตอร์ 2 เครื่อง · ฟรี 14 วัน · คืนเงินภายใน 14 วัน · ชำระเงินอย่างปลอดภัยผ่าน Gumroad', close: 'ปิด'
    }
  };
  var T = TR[lang] || (ru ? {
    title: 'Выберите плагин', buy: 'Купить', best: 'Выгоднее всего',
    acr: ['ACR LIMITER', 'Лимитер для каждой дорожки и шины: громкость без смены тона.', ['Клиппер ACR — импульс вместо среза', 'Лимитер T10 — бас и бочка без хруста', 'TRUE PEAK по умолчанию', 'Лёгкий: на любое число дорожек']],
    both: ['HOUZY + ACR LIMITER', 'HOUZY на мастер, ACR LIMITER на каждую дорожку и шину.', ['Ровная компрессия мастера', 'Громко — и без потери панча и тона', 'Превосходное качество звука', 'Дешевле, чем по отдельности']],
    hz: ['HOUZY', 'Мастеринг-компрессор: плотный звук без смены тона микса.', ['Новая технология компрессии', 'Тон каждого удара не изменяется', 'Встроенный ACR клиппер и лимитер T10', 'Каждая частота сжимается отдельно']],
    fresh: 'Новый плагин · версия 1.0', ny: 'Новый год · до 31 декабря',
    sub: 'Подписка', life: 'Навсегда', mo: '/мес', subNote: 'Отмена в любой момент',
    subTrust: 'Все обновления · отмена в любой момент · 14 дней бесплатно · оплата через Gumroad',
    agree: 'Покупая, вы принимаете <a href="/terms.html" target="_blank" rel="noopener">Условия использования и продажи</a> и <a href="/eula.html" target="_blank" rel="noopener">Лицензионное соглашение (EULA)</a>.',
    trust: 'Лицензия навсегда на 2 компьютера · 14 дней бесплатно · возврат 14 дней · оплата через Gumroad', close: 'Закрыть'
  } : {
    title: 'Choose your plugin', buy: 'Buy', best: 'Best value',
    acr: ['ACR LIMITER', 'A limiter for every track and bus: loudness that keeps the tone.', ['ACR clipper: a pulse instead of a slice', 'T10 limiter: bass and kick without grit', 'TRUE PEAK on by default', 'Light on CPU: use it on any number of tracks']],
    both: ['HOUZY + ACR LIMITER', 'HOUZY for the master, ACR LIMITER for every track and bus.', ['Even compression on the master', 'Loud, without losing punch or tone', 'Loudness and ceiling on any track', 'Costs less than buying them separately']],
    hz: ['HOUZY', 'Mastering compressor: a dense sound that keeps the tone of your mix.', ['Every frequency compressed on its own, no pumping', 'Every hit keeps its punch and attack', 'ACR clipper and T10 limiter inside', 'VST3, AU — Windows and macOS']],
    fresh: 'New plugin · version 1.0', ny: 'New Year offer · until 31 Dec',
    sub: 'Subscription', life: 'Lifetime', mo: '/mo', subNote: 'Cancel any time',
    subTrust: 'Every update included · cancel any time · 14 days free · secure payment on Gumroad',
    agree: 'By buying you agree to the <a href="/terms.html" target="_blank" rel="noopener">Terms of Use &amp; Sale</a> and the <a href="/eula.html" target="_blank" rel="noopener">Licence Agreement (EULA)</a>.',
    trust: 'Lifetime licence for 2 computers · 14 days free · 14-day refund · secure payment on Gumroad', close: 'Close'
  });
  var G = 'https://acronawar.gumroad.com/l/';
  // SUBSCRIPTION (user 28.11.2026): a "Subscription | Lifetime" switch over the same 3 cards, Lifetime opens first (user 15.12.2026: the page shows the $45 lifetime price).
  // s = monthly plan (Gumroad Membership products, see HouseComp claude/x-subscription.md), l = lifetime licence.
  var cards = [
    { t: T.acr, s: { price: '$10', href: G + 'acr-limiter-subscription' },
      l: NY ? { price: '$20', was: '$35', tag: '−43%', note: T.ny, href: G + 'acr-limiter/NEWYEAR20' } : { price: '$35', note: T.fresh, href: G + 'acr-limiter' } },   // user 28.11.2026: $35 (Gumroad's price); NY: user 14.12.2026 $20 (code NEWYEAR20, -$15)
    { t: T.both, best: true, s: { price: '$15', was: '$22', tag: '−32%', href: G + 'houzy-acrlimiter-subscription' },   // $22 = $10 + $12
      l: NY ? { price: '$55', was: '$104', tag: '−47%', note: T.ny, href: G + 'houzy-acrlimiter/NEWYEAR55' } : { price: '$79', was: '$104', tag: '−24%', href: G + 'houzy-acrlimiter' } },   // $104 = $35 + $69; NY: user 14.12.2026 $55 (code NEWYEAR55, -$24)
    { t: T.hz, s: { price: '$12', href: G + 'houzy-subscription' },
      l: NY ? { price: '$45', was: '$69', tag: '−35%', note: T.ny, href: G + 'houzy/NEWYEAR45' } : { price: '$69', href: G + 'houzy' } }
  ];
  function side(m, c) {   // the parts of a card that change with the switch
    var p = c[m], mo = m === 's' ? '<small>' + esc(T.mo) + '</small>' : '';
    return '<p class="pm-price m-' + m + '">' + (p.was ? '<s>' + p.was + '</s>' : '') + '<b>' + p.price + mo + '</b>' + (p.tag ? '<span class="pm-off">' + p.tag + '</span>' : '') + '</p>';
  }
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var box = document.createElement('div');
  box.className = 'pm'; box.hidden = true; box.dataset.m = 'l'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', T.title);
  box.innerHTML = '<div class="pm-back"></div><div class="pm-wrap"><button class="pm-x" type="button" aria-label="' + esc(T.close) + '">×</button>' +
    '<p class="pm-title">' + esc(T.title) + '</p>' +
    '<div class="pm-mode" role="group"><i class="pm-drop" aria-hidden="true"></i><button type="button" data-m="s" aria-pressed="false">' + esc(T.sub) + '</button><button type="button" data-m="l" aria-pressed="true">' + esc(T.life) + '</button></div>' +
    '<div class="pm-grid">' + cards.map(function (c) {
      return '<article class="glass pm-card' + (c.best ? ' pm-best' : '') + '">' + (c.best ? '<span class="pm-badge">' + esc(T.best) + '</span>' : '') +
        '<h3>' + esc(c.t[0]) + '</h3><p class="pm-lead">' + esc(c.t[1]) + '</p>' +
        '<div class="pm-pr">' + side('s', c) + side('l', c) + '</div>' +
        '<p class="pm-note"><span class="m-s">' + esc(T.subNote) + '</span><span class="m-l">' + esc(c.l.note || '') + '</span></p>' +   // always there: the cards' rows line up (CSS subgrid)
        '<ul>' + c.t[2].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
        '<a class="cta pm-buy m-s" href="' + c.s.href + '" target="_blank" rel="noopener">' + esc(T.buy) + '</a>' +
        '<a class="cta pm-buy m-l" href="' + c.l.href + '" target="_blank" rel="noopener">' + esc(T.buy) + '</a></article>';
    }).join('') + '</div><p class="pm-trust"><span class="m-s">' + esc(T.subTrust) + '</span><span class="m-l">' + esc(T.trust) + '</span></p><p class="pm-agree">' + T.agree + '</p></div>';
  // SWITCH = A COPY OF THE PLUGIN'S HOUZY | HOUZY II (user 01.12.2026; SegmentedSwitch in HouseComp Source/PluginEditor.h):
  // two equal segments, the lit key is a drop of liquid glass drawn between two edges. On a change the edge on the side of
  // travel eases fast (plugin: 0.30 per 60 Hz tick = tau 47 ms), the trailing one slowly (0.13 = tau 120 ms), so the key
  // stretches like a drop pulled along glass and gathers on the new segment, no overshoot; stretched, it gets thinner
  // across (height x (1 - 0.28 x stretch), stretch = width in segments - 1). Time based, so any frame rate moves the same.
  var mode = box.querySelector('.pm-mode'), drop = mode.querySelector('.pm-drop');
  var L = 0, R = 0, tL = 0, tR = 0, tTop = 0, tH = 0, run = false, tick = 0;
  function place() { var b = mode.querySelector('[aria-pressed=true]'); tL = b.offsetLeft; tR = tL + b.offsetWidth; tTop = b.offsetTop; tH = b.offsetHeight; }
  function draw() {
    var w = R - L, seg = Math.max(1, tR - tL), st = Math.min(1, Math.max(0, w / seg - 1)), h = tH * (1 - 0.28 * st);
    drop.style.width = w.toFixed(1) + 'px'; drop.style.height = h.toFixed(1) + 'px';
    drop.style.transform = 'translate(' + L.toFixed(1) + 'px,' + (tTop + (tH - h) / 2).toFixed(1) + 'px)';
  }
  function frame(now) {
    var dt = tick ? Math.min(0.25, (now - tick) / 1000) : 1 / 60; tick = now;   // a slow / background frame still moves its share
    var kLead = 1 - Math.exp(-dt / 0.047), kTrail = 1 - Math.exp(-dt / 0.12);
    L += (tL - L) * (tL < L ? kLead : kTrail);   // moving left: the left edge leads
    R += (tR - R) * (tR > R ? kLead : kTrail);   // moving right: the right edge leads
    draw();
    if (Math.abs(R - tR) < 0.2 && Math.abs(L - tL) < 0.2) { R = tR; L = tL; draw(); run = false; tick = 0; return; }
    requestAnimationFrame(frame);
  }
  function go(instant) {
    place();
    if (instant) { L = tL; R = tR; draw(); drop.classList.add('on'); }
    else if (!run) { run = true; tick = 0; requestAnimationFrame(frame); }
  }
  [].forEach.call(box.querySelectorAll('.pm-mode button'), function (b) {
    b.addEventListener('click', function () {
      if (box.dataset.m === b.dataset.m) return;
      box.dataset.m = b.dataset.m;
      [].forEach.call(box.querySelectorAll('.pm-mode button'), function (x) { x.setAttribute('aria-pressed', x === b); });
      go(false);
    });
  });
  window.addEventListener('resize', function () { if (!box.hidden) go(true); });
  // HOVER (user 01.12.2026): the card comes a little forward, smoothly, and settles back on leave - the site's own
  // spring (site.js `spring`, the keys' hover). Motion's hover ignores touch, so phones never get a stuck zoom.
  var Mo = window.Motion && window.Motion.animate && window.Motion.hover ? window.Motion : null;
  var spring = { type: 'spring', stiffness: 260, damping: 24, mass: 0.9 };
  if (Mo) Mo.hover(box.querySelectorAll('.pm-card'), function (el) {
    Mo.animate(el, { scale: 1.035, y: -4 }, spring);
    return function () { Mo.animate(el, { scale: 1, y: 0 }, spring); };
  });
  else box.classList.add('pm-css-hover');
  document.body.appendChild(box);
  var last = null;
  function open(e) { e.preventDefault(); e.stopPropagation(); last = document.activeElement; box.hidden = false; go(true); requestAnimationFrame(function () { box.classList.add('on'); }); box.querySelector('.pm-x').focus(); document.documentElement.classList.add('pm-lock'); }
  function close() { box.classList.remove('on'); document.documentElement.classList.remove('pm-lock'); setTimeout(function () { if (!box.classList.contains('on')) box.hidden = true; }, 420); if (last && last.focus) last.focus(); }
  keys.forEach(function (k) { k.addEventListener('click', open, true); });
  box.querySelector('.pm-back').addEventListener('click', close);
  box.querySelector('.pm-x').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
})();
