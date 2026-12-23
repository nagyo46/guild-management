(() => {
  const TIERS = ["超高額", "高額", "普通", "低額", "超低額"];
  const BUY_MULT = { 超低額: 0.6, 低額: 0.8, 普通: 1, 高額: 1.2, 超高額: 1.4 };
  const SELL_MULT = { 超低額: 0.9, 低額: 1.15, 普通: 1.45, 高額: 1.8, 超高額: 2.2 };
  const SELL_DAYS = { 超低額: 0, 低額: 1, 普通: 2, 高額: 3, 超高額: 4 };
  const LOYALTY_DELTA = { 超低額: -8, 低額: -4, 普通: 1, 高額: 4, 超高額: 8 };
  const JOBS = ["剣士", "僧侶", "盗賊", "魔法使い", "喧嘩屋"];
  const ADVANCED = {
    剣士: "剣聖",
    僧侶: "神官",
    盗賊: "トレジャーハンター",
    魔法使い: "賢者",
    喧嘩屋: "バーサーカー",
  };
  const JOB_TIPS = {
    剣士: "実効レベル+3",
    剣聖: "実効レベル+6",
    僧侶: "パーティ全員の死亡率-20%",
    神官: "パーティ全員の死亡率-30%",
    盗賊: "40%の確率で宝物を2個持ち帰る",
    トレジャーハンター: "80%の確率で宝物を2個持ち帰る",
    魔法使い: "パーティ全員の実効レベル+1",
    賢者: "パーティ全員の実効レベル+2",
    喧嘩屋: "単独探索のとき実効レベル+10",
    バーサーカー: "単独探索のとき実効レベル+20",
  };
  const REINCARNATOR_TIPS = {
    aura: "ギルドにいるだけで全冒険者の死亡率が10%減る",
    fast: "レベルアップ速度が5倍になる",
    party: "50%の確率でパーティ全員のレベルが+20される",
  };
  const GIVEN_NAMES = [
    "レイン", "ミナト", "ガルド", "セリカ", "トウマ", "ユナ", "ハヤト", "リゼ", "オボロ", "カナデ",
    "シン", "アカリ", "グレン", "ナギ", "フィオ", "クロウ", "シオン", "マコト", "ヒナタ", "レン",
    "クロエ", "ダリウス", "ミオ", "カイ", "ノエル", "サクラ", "ジン", "エリス", "ハルト", "ルナ",
    "アレン", "イリス", "ウィル", "エイジ", "オルガ", "カイト", "キョウ", "クルト", "ケイ", "コウ",
    "サキ", "ソラ", "リク", "ユウ", "メイ", "リン", "アスカ", "カエデ", "ツバサ", "ヒカル",
    "ナオ", "リョウ", "ケン", "マサキ", "ショウ", "ユウト", "ハルカ", "アオイ", "ミドリ", "モモ",
    "スズ", "ラン", "アン", "エマ", "レオ", "リオ", "ノア", "ユイ", "コトネ", "シズク",
    "ホタル", "カノン", "ミサキ", "アヤメ", "ツムギ", "ヒビキ", "カケル", "ソウタ", "ミツキ", "チヒロ",
    "アキラ", "ナナミ", "ユズキ", "コハル", "イオリ", "スバル", "ヤマト", "ヒイロ", "セナ", "トキ",
    "ジーク", "レオン", "アリス", "マリア", "ソフィア", "エレナ", "オスカー", "リリア", "フレイ", "セシル",
    "モニカ", "ニーナ", "カーラ", "ロゼ", "ジュディ", "ハンス", "クラウス", "ベル", "イザベル", "ヒューゴ",
  ];
  const DUNGEON_NAMES = ["苔むす洞窟", "忘れられた坑道", "霧の湿地", "黒鉄の廃坑", "竜骨の谷", "時計塔の地下", "沈黙の神殿", "灰の森", "氷結の回廊", "星落ちの井戸"];
  const TREASURE_NAMES = {
    E: ["欠けた銅貨", "曇った魔石", "古い地図"],
    D: ["銀の指輪", "小さな魔晶", "旅人の護符"],
    C: ["魔獣の角", "蒼い宝玉", "古代の鍵"],
    B: ["騎士の紋章", "星読みの盤", "紅玉の杯"],
    A: ["竜の鱗", "王家の印章", "月影の刃"],
    S: ["賢者の写本", "黄金の聖杯", "封印の冠"],
    SS: ["不死鳥の羽", "深淵の真珠", "英雄の遺剣"],
    SSS: ["世界樹の雫", "神代の王冠", "創世の欠片"],
  };
  const EXPAND = [
    { members: 3, stock: 7, cost: 0 },
    { members: 7, stock: 10, cost: 2500 },
    { members: 11, stock: 14, cost: 6000 },
    { members: 15, stock: 18, cost: 12000 },
    { members: 20, stock: 22, cost: 22000 },
  ];

  const els = {
    day: document.getElementById("dayLabel"),
    gold: document.getElementById("goldLabel"),
    guildLevel: document.getElementById("guildLevelLabel"),
    members: document.getElementById("memberLabel"),
    stock: document.getElementById("stockLabel"),
    buyTier: document.getElementById("buyTier"),
    sellTier: document.getElementById("sellTier"),
    expandBtn: document.getElementById("expandBtn"),
    nextDayBtn: document.getElementById("nextDayBtn"),
    standbyAllBtn: document.getElementById("standbyAllBtn"),
    bankruptBtn: document.getElementById("bankruptBtn"),
    roster: document.getElementById("roster"),
    dungeons: document.getElementById("dungeons"),
    recruits: document.getElementById("recruits"),
    inventory: document.getElementById("inventory"),
    dailyReport: document.getElementById("dailyReport"),
    dailySummary: document.getElementById("dailySummary"),
    reportDetailBtn: document.getElementById("reportDetailBtn"),
    logToggleBtn: document.getElementById("logToggleBtn"),
    log: document.getElementById("log"),
    overlay: document.getElementById("choiceOverlay"),
    choiceTitle: document.getElementById("choiceTitle"),
    choiceButtons: document.getElementById("choiceButtons"),
    bankruptOverlay: document.getElementById("bankruptOverlay"),
    bankruptCancelBtn: document.getElementById("bankruptCancelBtn"),
    bankruptConfirmBtn: document.getElementById("bankruptConfirmBtn"),
    exileOverlay: document.getElementById("exileOverlay"),
    exileTitle: document.getElementById("exileTitle"),
    exileCancelBtn: document.getElementById("exileCancelBtn"),
    exileConfirmBtn: document.getElementById("exileConfirmBtn"),
  };

  const state = {
    day: 1,
    gold: 2500,
    expand: 0,
    buyTier: "普通",
    sellTier: "普通",
    members: [],
    recruits: [],
    dungeons: [],
    inventory: [],
    log: [],
    dailyReport: [],
    dailySummary: null,
    capturingReport: false,
    reportDetailsOpen: false,
    logOpen: false,
    nextId: 1,
    pendingChoice: null,
    pendingExileId: null,
  };

  const SAVE_KEY = "guild-management-save";

  function saveGame() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        version: 1,
        day: state.day,
        gold: state.gold,
        expand: state.expand,
        buyTier: state.buyTier,
        sellTier: state.sellTier,
        members: state.members,
        recruits: state.recruits,
        dungeons: state.dungeons,
        inventory: state.inventory,
        log: state.log,
        dailyReport: state.dailyReport,
        dailySummary: state.dailySummary,
        reportDetailsOpen: state.reportDetailsOpen,
        logOpen: state.logOpen,
        nextId: state.nextId,
        pendingChoice: state.pendingChoice,
      }));
    } catch (error) {
      // Ignore storage failures such as private mode or a full quota.
    }
  }

  function loadGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const data = JSON.parse(raw);
      if (!data || data.version !== 1) return false;
      if (!Number.isFinite(data.day) || !Number.isFinite(data.gold) || !Number.isInteger(data.expand)) return false;
      if (!Array.isArray(data.members) || !Array.isArray(data.recruits) || !Array.isArray(data.dungeons)) return false;
      if (!Array.isArray(data.inventory) || !Array.isArray(data.log) || !Array.isArray(data.dailyReport)) return false;
      state.day = data.day;
      state.gold = data.gold;
      state.expand = data.expand;
      state.buyTier = TIERS.includes(data.buyTier) ? data.buyTier : "普通";
      state.sellTier = TIERS.includes(data.sellTier) ? data.sellTier : "普通";
      state.members = data.members;
      state.recruits = data.recruits;
      state.dungeons = data.dungeons;
      state.inventory = data.inventory;
      state.log = data.log;
      state.dailyReport = data.dailyReport;
      state.dailySummary = data.dailySummary || null;
      state.capturingReport = false;
      state.reportDetailsOpen = Boolean(data.reportDetailsOpen);
      state.logOpen = Boolean(data.logOpen);
      state.nextId = Number.isFinite(data.nextId) ? data.nextId : 1;
      state.pendingChoice = data.pendingChoice || null;
      state.pendingExileId = null;
      return true;
    } catch (error) {
      return false;
    }
  }

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function pick(list) { return list[rand(0, list.length - 1)]; }
  function cap() { return EXPAND[state.expand]; }
  function guildLevel() { return state.expand + 1; }
  function maxDungeonDifficulty() { return guildLevel() * 2; }
  const MAX_PARTY = 4;
  function money(n) { return `${Math.round(n)} G`; }

  function addLog(text, death = false) {
    const entry = { day: state.day, text, death };
    state.log.unshift(entry);
    state.log = state.log.slice(0, 50);
    if (state.capturingReport) state.dailyReport.push(entry);
  }

  function emptySummary() {
    return {
      day: state.day,
      goldBefore: state.gold,
      goldAfter: state.gold,
      expeditions: [],
      waited: [],
      sales: [],
      left: [],
    };
  }

  function totalForLevel(level) {
    if (level <= 1) return 0;
    return Math.round(120 * (level - 1) ** 1.55);
  }

  function levelFromTotal(total, fast) {
    const value = fast ? total * 5 : total;
    let level = 1;
    while (level < 100 && value >= totalForLevel(level + 1)) level += 1;
    return level;
  }

  function rankFromScore(score) {
    if (score <= 20) return "E";
    if (score <= 50) return "D";
    if (score <= 100) return "C";
    if (score <= 200) return "B";
    if (score <= 400) return "A";
    if (score <= 700) return "S";
    if (score <= 1000) return "SS";
    return "SSS";
  }

  function basePrice(rank) {
    return { E: 80, D: 180, C: 400, B: 900, A: 2000, S: 4500, SS: 9000, SSS: 16000 }[rank];
  }

  function hireCost(person) {
    const advanced = Object.values(ADVANCED).includes(person.job);
    return 180 + person.level * 35 + (advanced ? 220 : 0);
  }

  function usedNames() {
    return new Set([...state.members, ...state.recruits].map((person) => person.name));
  }

  function makeName() {
    const taken = usedNames();
    for (let i = 0; i < 50; i += 1) {
      const name = pick(GIVEN_NAMES);
      if (!taken.has(name)) return name;
    }
    return `${pick(GIVEN_NAMES)}${rand(2, 99)}`;
  }

  function dungeonDifficultyOf(assignment) {
    const dungeon = state.dungeons.find((item) => item.id === assignment);
    return dungeon ? dungeon.difficulty : "待機";
  }

  function assignmentForDifficulty(difficulty) {
    if (difficulty === "待機" || !difficulty) return "待機";
    const dungeon = state.dungeons.find((item) => item.difficulty === Number(difficulty));
    return dungeon ? dungeon.id : "待機";
  }

  function rememberDestination(member) {
    if (member.assignment === "待機") return;
    const difficulty = dungeonDifficultyOf(member.assignment);
    if (difficulty !== "待機") member.lastDestination = difficulty;
  }

  function defaultAssignment(member) {
    if (member.stamina <= 30) return "待機";
    const assignment = assignmentForDifficulty(member.lastDestination);
    if (assignment !== "待機" && partyOf(assignment).filter((ally) => ally.id !== member.id).length >= MAX_PARTY) {
      return "待機";
    }
    return assignment;
  }

  function canAssign(member, assignment) {
    if (assignment === "待機") return true;
    return partyOf(assignment).filter((ally) => ally.id !== member.id).length < MAX_PARTY;
  }

  function advancedJobChance() {
    return (guildLevel() - 1) * 0.05;
  }

  function specialAdventurerChance() {
    return Math.max(0, (guildLevel() - 2) * 0.05);
  }

  function isBasicJob(job) {
    return JOBS.includes(job);
  }

  function escapeAttr(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;");
  }

  function tipTag(label, tip) {
    if (guildLevel() < 2) return `<span class="tag">${label}</span>`;
    const safe = escapeAttr(tip);
    return `<span class="tag tip" tabindex="0" title="${safe}" data-tip="${safe}">${label}</span>`;
  }

  function reincarnatorTip(person) {
    if (person.reincarnatorAbility && REINCARNATOR_TIPS[person.reincarnatorAbility]) {
      return REINCARNATOR_TIPS[person.reincarnatorAbility];
    }
    return "レベル40で3つの力から1つを選ぶ。ギルド全体の死亡率-10%、レベルアップ速度5倍、50%でパーティ全員のレベル+20";
  }

  function hiddenTraitTags(person, mode) {
    if (mode === "recruit") return "";
    const tags = [];
    if (person.isHero) tags.push(tipTag("隠し: 勇者", "パーティ全員の実効レベル+5"));
    if (person.isReincarnator && person.level >= 10) {
      tags.push(tipTag("隠し: 異世界転生者", reincarnatorTip(person)));
    }
    return tags.join("");
  }

  function makePerson() {
    const baseJob = pick(JOBS);
    const advanced = Math.random() < advancedJobChance();
    const job = advanced ? ADVANCED[baseJob] : baseJob;
    const person = {
      id: state.nextId++,
      name: makeName(),
      job,
      level: 1,
      buyTotal: 0,
      loyalty: 50,
      stamina: 100,
      isHero: Math.random() < specialAdventurerChance(),
      isReincarnator: isBasicJob(job) && Math.random() < specialAdventurerChance(),
      reincarnatorAbility: null,
      lastDestination: "待機",
      assignment: "待機",
    };
    person.buyTotal = totalForLevel(person.level);
    return person;
  }

  function pickUnique(list, count) {
    const pool = [...list];
    const picked = [];
    while (picked.length < count && pool.length) {
      picked.push(pool.splice(rand(0, pool.length - 1), 1)[0]);
    }
    return picked;
  }

  function makeDungeon(index, name, difficulty) {
    return {
      id: `d${state.day}-${index}`,
      name,
      difficulty,
    };
  }

  function refreshWorld() {
    state.recruits = [];
    state.recruits = [makePerson(), makePerson(), makePerson()];
    const maxDifficulty = maxDungeonDifficulty();
    const names = pickUnique(DUNGEON_NAMES, maxDifficulty);
    state.dungeons = Array.from({ length: maxDifficulty }, (_, index) => {
      const difficulty = index + 1;
      return makeDungeon(difficulty, names[index], difficulty);
    });
    state.members.forEach((member) => {
      member.assignment = defaultAssignment(member);
    });
  }

  function partyOf(dungeonId) {
    return state.members.filter((member) => member.assignment === dungeonId);
  }

  function hasJob(party, jobs) {
    return party.some((member) => jobs.includes(member.job));
  }

  function effectiveLevel(member, party, burst) {
    let level = member.level;
    if (member.job === "剣士") level += 3;
    if (member.job === "剣聖") level += 6;
    if (party.length === 1 && member.job === "喧嘩屋") level += 10;
    if (party.length === 1 && member.job === "バーサーカー") level += 20;
    if (hasJob(party, ["魔法使い"])) level += 1;
    if (hasJob(party, ["賢者"])) level += 2;
    if (party.some((ally) => ally.isHero)) level += 5;
    if (burst) level += 20;
    return level;
  }

  function deathChance(member, party, dungeon, burst) {
    const level = effectiveLevel(member, party, burst);
    let chance = dungeon.difficulty * 7 + 13 - Math.floor(level / 2) - (party.length - 1) * 3;
    if (hasJob(party, ["神官"])) chance -= 30;
    else if (hasJob(party, ["僧侶"])) chance -= 20;
    if (state.members.some((ally) => ally.reincarnatorAbility === "aura")) chance -= 10;
    return clamp(Math.round(chance), 0, 100);
  }

  function failChance(party, dungeon, burst) {
    const maxLevel = Math.max(...party.map((member) => effectiveLevel(member, party, burst)));
    const chance = dungeon.difficulty * 7 + 8 - Math.floor(maxLevel * 0.45) - (party.length - 1) * 4;
    return clamp(Math.round(chance * 3), 0, 100);
  }

  function assignedDeathChance(member) {
    const dungeon = state.dungeons.find((item) => item.id === member.assignment);
    if (!dungeon) return null;
    return deathChance(member, partyOf(dungeon.id), dungeon, false);
  }

  function extraLootChance(member) {
    if (member.job === "盗賊") return 0.4;
    if (member.job === "トレジャーハンター") return 0.8;
    return 0;
  }

  function sellInventory() {
    const kept = [];
    state.inventory.forEach((item) => {
      if (item.fresh) {
        item.fresh = false;
        if (item.daysLeft > 0) {
          kept.push(item);
          return;
        }
      } else {
        item.daysLeft -= 1;
      }
      if (item.daysLeft <= 0) {
        state.gold += item.sellPrice;
        if (state.dailySummary) state.dailySummary.sales.push({ name: item.name, rank: item.rank, price: item.sellPrice });
        addLog(`${item.name} が ${money(item.sellPrice)} で売れた。`);
      } else {
        kept.push(item);
      }
    });
    state.inventory = kept;
  }

  function buyTreasure(member, treasure) {
    if (state.inventory.length >= cap().stock) {
      member.loyalty = clamp(member.loyalty - 5, 0, 100);
      addLog(`販売品がいっぱいで ${member.name} の ${treasure.name} を買い取れなかった。`);
      return { bought: false, name: treasure.name, rank: treasure.rank, reason: "販売品" };
    }
    const price = Math.round(treasure.base * BUY_MULT[state.buyTier]);
    if (state.gold < price) {
      member.loyalty = clamp(member.loyalty - 5, 0, 100);
      addLog(`資金不足で ${member.name} の ${treasure.name} を買い取れなかった。`);
      return { bought: false, name: treasure.name, rank: treasure.rank, reason: "資金" };
    }
    state.gold -= price;
    member.buyTotal += price;
    const levelFrom = member.level;
    const nextLevel = levelFromTotal(member.buyTotal, member.reincarnatorAbility === "fast");
    let revealed = false;
    if (nextLevel > member.level) {
      const hiddenReincarnator = member.isReincarnator && member.level < 10;
      addLog(`${member.name} は Lv${member.level} から Lv${nextLevel} に上がった。`);
      member.level = nextLevel;
      if (hiddenReincarnator && member.level >= 10) {
        revealed = true;
        addLog(`${member.name} は異世界転生者だと判明した。`);
      }
    }
    state.inventory.push({
      id: state.nextId++,
      name: treasure.name,
      rank: treasure.rank,
      sellPrice: Math.round(treasure.base * SELL_MULT[state.sellTier]),
      daysLeft: SELL_DAYS[state.sellTier],
      fresh: true,
    });
    addLog(`${member.name} から ${treasure.name}（${treasure.rank}）を ${money(price)} で買い取った。`);
    return { bought: true, name: treasure.name, rank: treasure.rank, price, levelFrom, levelTo: member.level, revealed };
  }

  function applyBuyLoyalty(member, bought) {
    if (!bought) return;
    const before = member.loyalty;
    member.loyalty = clamp(member.loyalty + LOYALTY_DELTA[state.buyTier], 0, 100);
    addLog(`${member.name} の忠誠心が ${before} から ${member.loyalty} になった。`);
  }

  function makeTreasure(score) {
    const rank = rankFromScore(score);
    return { name: pick(TREASURE_NAMES[rank]), rank, base: basePrice(rank), score };
  }

  function applyAdventureFatigue(member) {
    member.stamina = clamp(member.stamina - 30, 0, 100);
    if (member.stamina <= 0) {
      addLog(`${member.name} は過労で倒れた。`, true);
      return false;
    }
    return true;
  }

  function resolveExpeditions() {
    const departedIds = new Set();
    const deadIds = new Set();
    const departed = state.dungeons
      .map((dungeon) => ({ dungeon, party: partyOf(dungeon.id) }))
      .filter((entry) => entry.party.length);

    departed.forEach(({ dungeon, party }) => {
      party.forEach((member) => departedIds.add(member.id));
      const burst = party.some((member) => member.reincarnatorAbility === "party") && Math.random() < 0.5;
      const fail = failChance(party, dungeon, burst);
      const expedition = {
        name: dungeon.name,
        difficulty: dungeon.difficulty,
        failChance: fail,
        failed: false,
        members: party.map((member) => ({
          name: member.name,
          died: false,
          overwork: false,
          deathChance: deathChance(member, party, dungeon, burst),
          loot: [],
          levelFrom: member.level,
          levelTo: member.level,
          loyaltyFrom: member.loyalty,
          loyaltyTo: member.loyalty,
          staminaFrom: member.stamina,
          staminaTo: member.stamina,
          revealed: false,
        })),
      };
      const syncMemberStats = () => {
        party.forEach((member) => {
          const row = rowOf(member);
          row.levelTo = member.level;
          row.loyaltyTo = member.loyalty;
          row.staminaTo = member.stamina;
        });
      };
      const rowOf = (member) => expedition.members.find((row) => row.name === member.name);
      addLog(`${dungeon.name}（難易度${dungeon.difficulty}）へ ${party.map((m) => m.name).join("・")} が出発した。失敗率 ${fail}%。`);
      if (Math.random() * 100 < fail) {
        expedition.failed = true;
        party.forEach((member) => {
          if (!applyAdventureFatigue(member)) {
            deadIds.add(member.id);
            rowOf(member).overwork = true;
          }
        });
        addLog(`${dungeon.name} の攻略に失敗し、全員が手ぶらで帰還した。`);
        syncMemberStats();
        if (state.dailySummary) state.dailySummary.expeditions.push(expedition);
        return;
      }

      const maxLevel = Math.max(...party.map((member) => effectiveLevel(member, party, burst)));
      const survivors = [];
      party.forEach((member) => {
        const death = deathChance(member, party, dungeon, burst);
        if (Math.random() * 100 < death) {
          deadIds.add(member.id);
          rowOf(member).died = true;
          addLog(`${member.name} は ${dungeon.name} で命を落とした。死亡率 ${death}%。`, true);
        } else {
          survivors.push(member);
        }
      });

      survivors.forEach((member) => {
        const scoreBase = party.length === 1
          ? dungeon.difficulty * effectiveLevel(member, party, burst)
          : dungeon.difficulty * maxLevel;
        const lootCount = Math.random() < extraLootChance(member) ? 2 : 1;
        let bought = false;
        const row = rowOf(member);
        for (let i = 0; i < lootCount; i += 1) {
          const result = buyTreasure(member, makeTreasure(scoreBase + rand(0, 20)));
          row.loot.push(result);
          if (result.bought) {
            bought = true;
            if (result.revealed) row.revealed = true;
          }
        }
        applyBuyLoyalty(member, bought);
        if (!applyAdventureFatigue(member)) {
          deadIds.add(member.id);
          row.overwork = true;
        }
      });
      syncMemberStats();
      if (state.dailySummary) state.dailySummary.expeditions.push(expedition);
    });

    state.members = state.members.filter((member) => !deadIds.has(member.id));

    state.members.forEach((member) => {
      if (!departedIds.has(member.id)) {
        member.stamina = clamp(member.stamina + 50, 0, 100);
        if (state.dailySummary) state.dailySummary.waited.push(member.name);
      }
    });
  }

  function removeDisloyal() {
    const leaving = state.members.filter((member) => member.loyalty <= 0);
    leaving.forEach((member) => {
      if (state.dailySummary) state.dailySummary.left.push(member.name);
      addLog(`${member.name} は忠誠心を失い、ギルドを去った。`);
    });
    state.members = state.members.filter((member) => member.loyalty > 0);
  }

  function maybeAskReincarnatorChoice() {
    const target = state.members.find((member) => member.isReincarnator && member.level >= 40 && !member.reincarnatorAbility);
    if (!target) {
      state.pendingChoice = null;
      els.overlay.hidden = true;
      return;
    }
    state.pendingChoice = target.id;
    els.choiceTitle.textContent = `${target.name} がレベル40に達した`;
    els.choiceButtons.innerHTML = "";
    [
      ["aura", "ギルドにいるだけで全冒険者の死亡率が10%減る"],
      ["fast", "レベルアップ速度が5倍になる"],
      ["party", "50%の確率でパーティ全員のレベルが+20される"],
    ].forEach(([id, label]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.addEventListener("click", () => {
        target.reincarnatorAbility = id;
        addLog(`${target.name} は新たな力を得た。`);
        maybeAskReincarnatorChoice();
        render();
      });
      els.choiceButtons.appendChild(button);
    });
    els.overlay.hidden = false;
  }

  function enforcePartyLimit() {
    state.dungeons.forEach((dungeon) => {
      partyOf(dungeon.id).slice(MAX_PARTY).forEach((member) => {
        member.assignment = "待機";
      });
    });
  }

  function nextDay() {
    if (state.pendingChoice) return;
    enforcePartyLimit();
    state.members.forEach(rememberDestination);
    state.dailyReport = [];
    state.dailySummary = emptySummary();
    state.capturingReport = true;
    state.reportDetailsOpen = false;
    resolveExpeditions();
    sellInventory();
    removeDisloyal();
    state.dailySummary.goldAfter = state.gold;
    state.capturingReport = false;
    state.day += 1;
    refreshWorld();
    maybeAskReincarnatorChoice();
    render();
    scrollToTop();
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderPerson(person, mode) {
    const wrap = document.createElement("article");
    wrap.className = "person";
    const death = mode === "member" ? assignedDeathChance(person) : null;
    wrap.innerHTML = `
      <div class="meta">
        <strong>${person.name}</strong>
        <div class="tags">
          ${tipTag(person.job, JOB_TIPS[person.job] || "特殊能力はありません")}
          <span class="tag">Lv${person.level}</span>
          ${hiddenTraitTags(person, mode)}
        </div>
        <span class="muted person-stats">
          <span class="stat-line">忠誠心 <span class="loyalty ${person.loyalty <= 20 ? "low" : ""}">${person.loyalty}</span> / 体力 <span class="stamina ${person.stamina <= 30 ? "low" : ""}">${person.stamina}</span></span>
          <span class="stat-line">買取累計 ${money(person.buyTotal)}</span>
          ${mode === "member" ? `<span class="stat-line">死亡率 <span class="death-rate ${death !== null && death >= 30 ? "low" : ""}">${death === null ? "-" : `${death}%`}</span></span>` : ""}
        </span>
      </div>
    `;
    if (mode === "recruit") {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = `雇用 ${money(hireCost(person))}`;
      button.disabled = state.members.length >= cap().members || state.gold < hireCost(person);
      button.addEventListener("click", () => {
        state.gold -= hireCost(person);
        person.assignment = defaultAssignment(person);
        state.members.push(person);
        state.recruits = state.recruits.filter((item) => item.id !== person.id);
        addLog(`${person.name}（${person.job}）を雇用した。`);
        render();
      });
      wrap.appendChild(button);
    } else {
      const controls = document.createElement("div");
      controls.className = "person-actions";
      const select = document.createElement("select");
      [["待機", "待機"], ...state.dungeons.map((dungeon) => {
        const full = !canAssign(person, dungeon.id);
        return [dungeon.id, `${dungeon.name} 難易度${dungeon.difficulty}${full ? "（満員）" : ""}`, full];
      })]
        .forEach(([value, label, full]) => {
          const option = document.createElement("option");
          option.value = value;
          option.textContent = label;
          option.disabled = Boolean(full);
          select.appendChild(option);
        });
      select.value = person.assignment;
      select.addEventListener("change", () => {
        if (!canAssign(person, select.value)) {
          render();
          return;
        }
        person.assignment = select.value;
        render();
      });
      const exileBtn = document.createElement("button");
      exileBtn.type = "button";
      exileBtn.className = "danger";
      exileBtn.textContent = "追放";
      exileBtn.disabled = Boolean(state.pendingChoice);
      exileBtn.addEventListener("click", () => openExileConfirm(person.id));
      controls.appendChild(select);
      controls.appendChild(exileBtn);
      wrap.appendChild(controls);
    }
    return wrap;
  }

  function renderEntries(list, entries, emptyText) {
    list.innerHTML = "";
    if (!entries.length) {
      list.innerHTML = `<li class="muted">${emptyText}</li>`;
      return;
    }
    entries.forEach((entry) => {
      const item = document.createElement("li");
      item.textContent = entry.day ? `Day ${entry.day}: ${entry.text}` : entry.text;
      if (entry.death) item.className = "death";
      list.appendChild(item);
    });
  }

  function renderDailySummary() {
    const summary = state.dailySummary;
    els.dailySummary.innerHTML = "";
    if (!summary) {
      els.reportDetailBtn.hidden = true;
      els.dailyReport.hidden = true;
      els.dailySummary.innerHTML = `<p class="muted">まだ前日の結果はありません。</p>`;
      return;
    }

    if (!summary.expeditions.length) {
      const note = document.createElement("p");
      note.className = "muted";
      note.textContent = "この日は誰もダンジョンへ出発しませんでした。";
      els.dailySummary.appendChild(note);
    } else {
      const list = document.createElement("div");
      list.className = "report-expeditions";
      summary.expeditions.forEach((expedition) => {
        const card = document.createElement("article");
        card.className = "report-expedition";
        const head = document.createElement("div");
        head.className = "report-expedition-head";
        head.innerHTML = `
          <div>
            <div class="report-title">
              <strong>${expedition.name}</strong>
              <span class="report-badge ${expedition.failed ? "fail" : "success"}">${expedition.failed ? "失敗" : "成功"}</span>
            </div>
            <p class="muted">難易度 ${expedition.difficulty} / 失敗率 ${expedition.failChance}%</p>
          </div>
        `;
        const tableWrap = document.createElement("div");
        tableWrap.className = "report-table-wrap";
        const table = document.createElement("table");
        table.className = "report-table";
        table.innerHTML = `
          <thead>
            <tr>
              <th>名前</th>
              <th>結果</th>
              <th>宝物 / 買取額</th>
              <th>レベル</th>
              <th>忠誠心</th>
              <th>体力</th>
              <th>備考</th>
            </tr>
          </thead>
        `;
        const body = document.createElement("tbody");
        expedition.members.forEach((member) => {
          const dead = member.died || member.overwork;
          const status = member.died ? "死亡" : member.overwork ? "過労死" : expedition.failed ? "帰還" : "生還";
          const loot = member.loot.length
            ? member.loot.map((item) => (
              item.bought
                ? `<span class="report-chip">${item.name} ${item.rank} / ${money(item.price)}</span>`
                : `<span class="report-chip miss">${item.name} ${item.rank} 買えず</span>`
            )).join("")
            : "—";
          const level = member.levelTo > member.levelFrom
            ? `Lv${member.levelFrom} → Lv${member.levelTo}`
            : `Lv${member.levelTo}`;
          const loyalty = `${member.loyaltyFrom} → ${member.loyaltyTo}`;
          const stamina = `${member.staminaFrom} → ${member.staminaTo}`;
          const note = member.revealed ? "異世界転生者が判明" : "—";
          const row = document.createElement("tr");
          if (dead) row.className = "dead";
          row.innerHTML = `
            <td data-label="名前">${member.name}</td>
            <td data-label="結果">${status}</td>
            <td data-label="宝物 / 買取額"><div class="report-loot">${loot}</div></td>
            <td data-label="レベル">${level}</td>
            <td data-label="忠誠心">${loyalty}</td>
            <td data-label="体力">${stamina}</td>
            <td data-label="備考">${note}</td>
          `;
          body.appendChild(row);
        });
        table.appendChild(body);
        tableWrap.appendChild(table);
        card.appendChild(head);
        card.appendChild(tableWrap);
        list.appendChild(card);
      });
      els.dailySummary.appendChild(list);
    }

    if (summary.sales.length) {
      const card = document.createElement("article");
      card.className = "report-expedition";
      const head = document.createElement("div");
      head.className = "report-expedition-head";
      head.innerHTML = `<strong>売却</strong>`;
      const tableWrap = document.createElement("div");
      tableWrap.className = "report-table-wrap";
      const table = document.createElement("table");
      table.className = "report-table report-table-sales";
      table.innerHTML = `
        <thead>
          <tr>
            <th>宝物</th>
            <th>ランク</th>
            <th>売却額</th>
          </tr>
        </thead>
      `;
      const body = document.createElement("tbody");
      summary.sales.forEach((item) => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${item.name}</td>
          <td>${item.rank}</td>
          <td>${money(item.price)}</td>
        `;
        body.appendChild(row);
      });
      table.appendChild(body);
      tableWrap.appendChild(table);
      card.appendChild(head);
      card.appendChild(tableWrap);
      els.dailySummary.appendChild(card);
    }

    if (summary.left.length) {
      const note = document.createElement("article");
      note.className = "report-note";
      note.innerHTML = `<strong>離脱</strong><p class="muted">${summary.left.join("・")} がギルドを去った。</p>`;
      els.dailySummary.appendChild(note);
    }

    els.reportDetailBtn.hidden = false;
    els.reportDetailBtn.textContent = state.reportDetailsOpen ? "詳細を閉じる" : "詳細";
    els.dailyReport.hidden = !state.reportDetailsOpen;
    renderEntries(els.dailyReport, state.dailyReport, "この日の記録はありません。");
  }

  function render() {
    els.day.textContent = String(state.day);
    els.gold.textContent = money(state.gold);
    els.guildLevel.textContent = String(guildLevel());
    els.members.textContent = `${state.members.length} / ${cap().members}`;
    els.stock.textContent = `${state.inventory.length} / ${cap().stock}`;
    els.buyTier.value = state.buyTier;
    els.sellTier.value = state.sellTier;

    const next = EXPAND[state.expand + 1];
    els.expandBtn.disabled = !next || state.gold < next.cost;
    els.expandBtn.textContent = next ? `ギルド拡張 ${money(next.cost)}` : "拡張済み";
    document.querySelectorAll(".standby-all-btn").forEach((button) => {
      button.disabled = Boolean(state.pendingChoice);
    });
    document.querySelectorAll(".next-day-btn").forEach((button) => {
      button.disabled = Boolean(state.pendingChoice);
    });

    els.roster.innerHTML = "";
    if (!state.members.length) els.roster.innerHTML = `<p class="muted">まだ冒険者がいません。志願者を雇用してください。</p>`;
    state.members.forEach((member) => els.roster.appendChild(renderPerson(member, "member")));

    els.dungeons.innerHTML = "";
    const scheduled = state.dungeons.filter((dungeon) => partyOf(dungeon.id).length);
    if (!scheduled.length) els.dungeons.innerHTML = `<p class="muted">出発予定のダンジョンはありません。</p>`;
    scheduled.forEach((dungeon) => {
      const party = partyOf(dungeon.id);
      const card = document.createElement("article");
      card.className = "dungeon";
      card.innerHTML = `
        <strong>${dungeon.name}</strong>
        <p class="muted dungeon-stats">
          <span>難易度 ${dungeon.difficulty}</span>
          <span>${party.length}人</span>
          <span>失敗率 ${failChance(party, dungeon, false)}%</span>
        </p>
      `;
      els.dungeons.appendChild(card);
    });

    els.recruits.innerHTML = "";
    state.recruits.forEach((person) => els.recruits.appendChild(renderPerson(person, "recruit")));

    els.inventory.innerHTML = "";
    if (!state.inventory.length) els.inventory.innerHTML = `<p class="muted">販売品はありません。</p>`;
    state.inventory.forEach((item) => {
      const card = document.createElement("article");
      card.className = "item";
      card.innerHTML = `<div><strong>${item.name}</strong><p class="muted item-detail">${item.rank} / ${money(item.sellPrice)}</p><p class="item-price">${money(item.sellPrice)}</p></div><span class="item-wait">${item.daysLeft <= 0 ? "本日売約" : `売却まであと${item.daysLeft}日`}</span>`;
      els.inventory.appendChild(card);
    });

    renderDailySummary();
    els.logToggleBtn.textContent = state.logOpen ? "日誌を閉じる" : "日誌を見る";
    els.log.hidden = !state.logOpen;
    renderEntries(els.log, state.log, "記録はまだありません。");
    saveGame();
  }

  TIERS.forEach((tier) => {
    [els.buyTier, els.sellTier].forEach((select) => {
      const option = document.createElement("option");
      option.value = tier;
      option.textContent = tier;
      select.appendChild(option);
    });
  });

  els.buyTier.addEventListener("change", () => {
    state.buyTier = els.buyTier.value;
    addLog(`買取額を${state.buyTier}に変更した。`);
    render();
  });
  els.sellTier.addEventListener("change", () => {
    state.sellTier = els.sellTier.value;
    state.inventory.forEach((item) => {
      item.sellPrice = Math.round(basePrice(item.rank) * SELL_MULT[state.sellTier]);
      item.daysLeft = SELL_DAYS[state.sellTier];
      item.fresh = true;
    });
    addLog(`販売額を${state.sellTier}に一括変更した。`);
    render();
  });
  els.expandBtn.addEventListener("click", () => {
    const next = EXPAND[state.expand + 1];
    if (!next || state.gold < next.cost) return;
    state.gold -= next.cost;
    state.expand += 1;
    addLog(`ギルドを拡張し、ギルドLv${guildLevel()}・団員${cap().members}人・販売品${cap().stock}枠になった。`);
    render();
  });
  document.querySelectorAll(".standby-all-btn").forEach((button) => {
    button.addEventListener("click", () => {
      state.members.forEach((member) => {
        member.assignment = "待機";
      });
      nextDay();
    });
  });
  document.querySelectorAll(".next-day-btn").forEach((button) => {
    button.addEventListener("click", nextDay);
  });
  els.reportDetailBtn.addEventListener("click", () => {
    state.reportDetailsOpen = !state.reportDetailsOpen;
    renderDailySummary();
    saveGame();
  });
  els.logToggleBtn.addEventListener("click", () => {
    state.logOpen = !state.logOpen;
    render();
  });
  document.addEventListener("click", (event) => {
    const tip = event.target.closest(".tag.tip");
    document.querySelectorAll(".tag.tip.tip-open").forEach((openTip) => {
      if (openTip !== tip) openTip.classList.remove("tip-open");
    });
    if (tip) tip.classList.toggle("tip-open");
  });
  els.bankruptBtn.addEventListener("click", () => {
    els.bankruptOverlay.hidden = false;
  });
  els.bankruptCancelBtn.addEventListener("click", () => {
    els.bankruptOverlay.hidden = true;
  });
  els.bankruptConfirmBtn.addEventListener("click", () => {
    els.bankruptOverlay.hidden = true;
    resetGame();
  });
  els.exileCancelBtn.addEventListener("click", closeExileConfirm);
  els.exileConfirmBtn.addEventListener("click", confirmExile);

  function openExileConfirm(memberId) {
    if (state.pendingChoice) return;
    const member = state.members.find((item) => item.id === memberId);
    if (!member) return;
    state.pendingExileId = member.id;
    els.exileTitle.textContent = `${member.name}を追放しますか？`;
    els.exileOverlay.hidden = false;
  }

  function closeExileConfirm() {
    state.pendingExileId = null;
    els.exileOverlay.hidden = true;
  }

  function confirmExile() {
    const member = state.members.find((item) => item.id === state.pendingExileId);
    closeExileConfirm();
    if (!member) return;
    state.members = state.members.filter((item) => item.id !== member.id);
    addLog(`${member.name}を追放した。`);
    render();
  }

  function resetGame() {
    state.day = 1;
    state.gold = 2500;
    state.expand = 0;
    state.buyTier = "普通";
    state.sellTier = "普通";
    state.members = [];
    state.recruits = [];
    state.dungeons = [];
    state.inventory = [];
    state.log = [];
    state.dailyReport = [];
    state.dailySummary = null;
    state.capturingReport = false;
    state.reportDetailsOpen = false;
    state.logOpen = false;
    state.nextId = 1;
    state.pendingChoice = null;
    state.pendingExileId = null;
    els.overlay.hidden = true;
    els.bankruptOverlay.hidden = true;
    els.exileOverlay.hidden = true;
    refreshWorld();
    addLog("ギルドを開いた。まずは志願者を雇用しよう。");
    state.dailyReport = [];
    render();
  }

  if (!loadGame()) {
    refreshWorld();
    addLog("ギルドを開いた。まずは志願者を雇用しよう。");
    state.dailyReport = [];
  } else if (state.pendingChoice) {
    maybeAskReincarnatorChoice();
  }
  render();
})();
