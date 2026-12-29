// One page in three languages: what the browser asks for, or ?lang=en, zh, ja. Nothing is stored.
const root = document.documentElement;
const TAG = { en: 'en', zh: 'zh-Hant', ja: 'ja' };
const asked = new URLSearchParams(location.search).get('lang') || (location.hash.match(/^#faq-(zh|ja)$/) || [])[1];
let lang = TAG[asked] ? asked : (navigator.languages || []).map((l) => l.slice(0, 2)).find((l) => TAG[l]) || 'en';

const TOWERS = {
    en: {
        'wood-wood': ['Branch Volley', 'Shoots quickly at three enemies at once.'],
        'wood-stone': ['Stonebolt Ballista', 'One huge shot every twelve seconds, always at the strongest enemy.'],
        'wood-water': ['Rootwater Bow', 'Reaches far and slows three enemies.'],
        'wood-fire': ['Ember Bow', 'Reaches far and sets the strongest enemies on fire.'],
        'stone-wood': ['Spring Mallet', 'Throws four enemies back along the road.'],
        'stone-stone': ['Quake Pillar', 'Hits six enemies with every blow.'],
        'stone-water': ['Mud Mill', 'Hits five enemies hard and slows them.'],
        'stone-fire': ['Magma Catapult', 'Hits five enemies and sets them on fire.'],
        'water-wood': ['Root Conduit', 'Hits softly itself, but lets the towers around it shoot again.'],
        'water-stone': ['Hydraulic Ram', 'Throws three enemies a long way back.'],
        'water-water': ['Cold Tide', 'Slows five enemies, more than any other tower.'],
        'water-fire': ['Steam Vortex', 'Drags four enemies toward itself.'],
        'fire-wood': ['Wildfire Cage', 'Sets six enemies on fire at once.'],
        'fire-stone': ['Volcanic Cannon', 'A heavy shot at two enemies, every six seconds.'],
        'fire-water': ['Boiling Vent', 'Shoots quickly and slows a little, but only reaches what is close.'],
        'fire-fire': ['Inferno Furnace', 'Its fire burns hotter than that of any other tower.']
    },
    zh: {
        'wood-wood': ['連枝弩陣', '射得很快，一次打三個敵人。'],
        'wood-stone': ['岩矢重弩', '十二秒才射一次，專打最強的敵人。'],
        'wood-water': ['纏根水箭', '射得很遠，讓三個敵人變慢。'],
        'wood-fire': ['燃枝弩', '射得很遠，點燃最強的敵人。'],
        'stone-wood': ['彈射槌', '把四個敵人沿著路打回去。'],
        'stone-stone': ['地震柱', '每一下都打中六個敵人。'],
        'stone-water': ['泥沼磨盤', '重擊五個敵人，還讓他們變慢。'],
        'stone-fire': ['熔岩投石機', '打中五個敵人，並把他們點燃。'],
        'water-wood': ['導流根網', '自己打得很輕，但能讓周圍的塔多射一次。'],
        'water-stone': ['水壓衝槌', '把三個敵人推回去很遠。'],
        'water-water': ['寒潮塔', '讓五個敵人變慢，減速效果是所有塔裡最強的。'],
        'water-fire': ['蒸汽渦流', '把四個敵人往自己這邊拉。'],
        'fire-wood': ['蔓燃火籠', '一次點燃六個敵人。'],
        'fire-stone': ['火山砲', '六秒一發重砲，一次打兩個敵人。'],
        'fire-water': ['沸騰噴口', '射得很快，也能稍微減速，但只打得到近處。'],
        'fire-fire': ['烈焰爐', '火勢是所有塔裡最猛的。']
    },
    ja: {
        'wood-wood': ['連枝弩陣', 'すばやく撃ち、一度に3体を狙います。'],
        'wood-stone': ['岩矢重弩', '12秒に1発。いちばん強い敵を狙います。'],
        'wood-water': ['絡根水弩', '遠くまで届き、3体の足を遅くします。'],
        'wood-fire': ['燃枝弩', '遠くまで届き、強い敵から燃やします。'],
        'stone-wood': ['跳躍槌', '4体を道の後ろへ打ち返します。'],
        'stone-stone': ['地震柱', '一撃ごとに6体に当たります。'],
        'stone-water': ['泥沼臼', '5体に強く当たり、足を遅くします。'],
        'stone-fire': ['溶岩投石機', '5体に当たり、燃やします。'],
        'water-wood': ['導流根網', '自分の攻撃は弱いですが、まわりの塔がもう一度撃てます。'],
        'water-stone': ['水圧槌', '3体を遠くまで押し戻します。'],
        'water-water': ['寒潮塔', '5体の足を、どの塔よりも遅くします。'],
        'water-fire': ['蒸気渦', '4体を自分のほうへ引き寄せます。'],
        'fire-wood': ['延焼火籠', '一度に6体を燃やします。'],
        'fire-stone': ['火山砲', '6秒に1発の重い砲撃で、2体を撃ちます。'],
        'fire-water': ['沸騰噴口', 'すばやく撃ち、少し足を遅くしますが、近くにしか届きません。'],
        'fire-fire': ['烈火炉', 'どの塔よりも火の勢いがあります。']
    }
};
const MATERIALS = { wood: ['Wood', '木', '木'], stone: ['Stone', '石', '石'], water: ['Water', '水', '水'], fire: ['Fire', '火', '火'] };
const $ = (id) => document.getElementById(id);
const pick = { first: 'fire', second: 'wood' };

function show() {
    root.dataset.l = lang;
    root.lang = TAG[lang];
    document.querySelectorAll('[data-lang]').forEach((a) => (a.dataset.lang === lang ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    document.querySelectorAll('[data-src]').forEach((i) => { i.src = i.dataset.src.replace('*', lang); });
    document.querySelectorAll('.content').forEach((c) => c.classList.toggle('active', c.id === `content-${lang}`));
    document.querySelectorAll('a[href^="privacy.html"], a[href^="index.html"]').forEach((a) => { a.href = `${a.getAttribute('href').split('?')[0]}?lang=${lang}`; });
    if ($('tower')) name();
}

function name() {
    const [title, what] = TOWERS[lang][`${pick.first}-${pick.second}`];
    $('name').textContent = title;
    $('what').textContent = what;
    const at = ['en', 'zh', 'ja'].indexOf(lang);
    document.querySelectorAll('.tray input').forEach((i) => { i.setAttribute('aria-label', MATERIALS[i.value][at]); i.checked = pick[i.name] === i.value; });
    $('swap').disabled = pick.first === pick.second;
}

// The picture on show stays until the next one has arrived.
const loaded = (src) => { const i = new Image(); i.src = src; return i.decode().catch(() => {}); };

// Three blows of the hammer, a third of the tower with each.
let job = 0;
async function build() {
    const mine = ++job, tower = $('tower'), man = $('carpenter');
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const pose = (n) => { man.style.backgroundPositionX = `${-156 * n}px`; };
    const src = `art/t-${pick.first}-${pick.second}.png`;
    name();
    await loaded(src); if (mine !== job) return;
    tower.src = src;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        tower.style.clipPath = 'inset(100% 0 0)';
        for (const left of [66, 33, 0]) {
            pose(1); await wait(130); if (mine !== job) return;
            pose(2); tower.style.clipPath = `inset(${left}% 0 0)`; await wait(130); if (mine !== job) return;
        }
    }
    tower.style.clipPath = '';
    pose(0);
}

document.querySelectorAll('[data-lang]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    lang = a.dataset.lang;
    history.replaceState(null, '', `?lang=${lang}${location.hash}`);
    show();
}));

if ($('tower')) {
    for (const socket of ['first', 'second']) {
        $(socket).innerHTML = Object.keys(MATERIALS).map((m) => `<label><input type="radio" name="${socket}" value="${m}"><img src="art/m-${m}.png" alt=""></label>`).join('');
        $(socket).addEventListener('change', (e) => { pick[socket] = e.target.value; build(); });
    }
    $('swap').addEventListener('click', () => { [pick.first, pick.second] = [pick.second, pick.first]; build(); });
    addEventListener('load', () => Object.keys(TOWERS.en).forEach((t) => loaded(`art/t-${t}.png`)));
    const steps = [...$('views').children];
    steps.forEach((b, n) => b.addEventListener('click', () => {
        steps.forEach((s) => s.setAttribute('aria-pressed', s === b));
        $('view').dataset.src = `art/view${n + 1}.*.webp`;
        const src = `art/view${n + 1}.${lang}.webp`;
        loaded(src).then(() => { if (b.getAttribute('aria-pressed') === 'true' && src.includes(`.${lang}.`)) $('view').src = src; });
    }));
}
show();
if (/^#faq-/.test(location.hash)) $('faq')?.scrollIntoView();
