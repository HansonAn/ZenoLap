const STORAGE_KEY = "zlap-strategy-state-v1";
const APP_VERSION = "Demo v0.1";

const i18n = {
  zh: {
    app: "Hanson大王真的要控制你了",
    subtitle: "4T 6小时耐力赛 · 车队经理工作台",
    dashboard: "控制台",
    strategy: "策略",
    drivers: "车手",
    teams: "车组",
    rules: "规则",
    data: "数据",
    review: "复盘",
    settings: "设置",
    reset: "重置示例",
    version: "版本",
    demoNotice: "Demo 内测版：数据仅保存在本机浏览器，尚未接入真实计时系统；所有预测和建议仅作策略参考。",
    quickStart: "使用教程",
    backupRestore: "备份与恢复",
    importJson: "导入 JSON",
    exportBackup: "导出备份",
    limitations: "当前限制",
    tutorialPrep: "赛前准备",
    tutorialLive: "比赛中",
    tutorialReview: "赛后复盘",
    startRace: "开始比赛",
    pauseRace: "暂停计时",
    resumeRace: "继续计时",
    notStarted: "未开始",
    running: "进行中",
    paused: "已暂停",
    planMode: "计划模式",
    byTime: "按时间",
    byLaps: "按圈数",
    raceClock: "比赛倒计时",
    stintClock: "当前棒",
    activeTeam: "当前车组",
    activeDriver: "当前车手",
    nextDriver: "下一位",
    pitWindow: "进站窗口",
    projectedLaps: "预计圈数",
    stintNo: "棒次",
    ruleRisk: "规则风险",
    raceOps: "比赛操作",
    priority: "优先级",
    timeline: "策略时间轴",
    compliance: "时长合规",
    totalDrive: "总驾驶",
    required: "要求",
    jointPlan: "联合策略",
    conflicts: "联合冲突",
    driverOverlap: "车手重叠",
    pitCluster: "进站过近",
    suggestion: "建议",
    previewPlan: "预览调整方案",
    previewAdjustment: "候选策略预览",
    clearPreview: "关闭预览",
    before: "当前",
    after: "候选",
    conflictDelta: "冲突变化",
    ruleDelta: "规则风险变化",
    driverTimeDelta: "车手时长变化",
    addDriver: "添加车手",
    deleteDriver: "删除车手",
    addTeam: "添加车组",
    deleteTeam: "删除车组",
    addOpponent: "添加对手",
    deleteOpponent: "删除对手",
    addStint: "添加棒次",
    driver: "车手",
    stintMinutes: "时长(min)",
    targetLaps: "目标圈数",
    startTime: "开始时间",
    weightKg: "体重KG",
    pace: "基准圈速",
    consistency: "稳定性",
    car: "车号",
    avgKg: "平均KG",
    ballast: "配重",
    stintsCount: "棒数",
    totalMinutes: "总时长(min)",
    raceName: "比赛名称",
    raceMinutes: "比赛时长(min)",
    extraLap: "加赛圈",
    yes: "是",
    no: "否",
    minDrivers: "最少车手",
    maxDrivers: "最多车手",
    minStints: "最少棒数",
    pitSeconds: "进站秒数",
    pitToleranceSeconds: "进站容差秒",
    maxStintMinutes: "单棒上限(min)",
    ballastTarget: "配重目标KG",
    kartBallastCap: "车辆配重上限",
    addLap: "记录圈速",
    addPit: "记录进站",
    lapTime: "圈速",
    pitDuration: "进站耗时",
    recordTeam: "记录车组",
    recordDriver: "记录车手",
    actualAvg: "实际均速",
    pitLoss: "进站损失",
    recentEvents: "最近事件",
    undoLast: "撤销最近记录",
    last3Avg: "近3圈均速",
    pitShort: "进站不足",
    dataSource: "数据来源",
    sourcePlan: "赛前计划",
    sourceManual: "手动录入",
    sourceCalculated: "规则计算",
    sourceDemo: "示例数据",
    nextPit: "下一进站",
    flagResponse: "旗语预案",
    basis: "依据",
    timingAdapter: "计时适配器",
    adapterStatus: "接入状态",
    adapterSchema: "数据格式",
    adapterReady: "适配层已就绪",
    kartAssessment: "车况判定",
    currentCondition: "当前车况",
    suggestedCondition: "建议车况",
    confirmCondition: "确认车况",
    conditionConfirmed: "已是当前车况",
    confidence: "置信度",
    sample: "样本",
    delta: "偏差",
    opponents: "对手观察",
    opponentForecast: "对手粗预测",
    positionRange: "名次范围",
    paceRange: "圈速范围",
    gapToUs: "与我们圈差",
    lastPit: "最近进站",
    confidenceLow: "低",
    confidenceMid: "中",
    confidenceHigh: "高",
    importTitle: "数据导入",
    source: "来源",
    accepted: "已接收",
    rejected: "已拒绝",
    raceSummary: "比赛摘要",
    laps: "圈数",
    pits: "进站",
    avgLap: "平均圈速",
    events: "事件",
    recentLaps: "最近圈速",
    team: "车组",
    lap: "圈",
    time: "时间",
    preset: "预设",
    avgDuration: "平均耗时",
    notes: "备注",
    noEvents: "暂无事件",
    noChange: "无变化",
    lapsUnit: "圈",
    minLabel: "下限",
    maxLabel: "上限",
    importPlaceholder: "粘贴 CSV：team,driver,lap,time,position",
    saveImport: "导入数据",
    warnings: "策略提示",
    compliant: "规则通过",
    exportJson: "导出 JSON",
    fuel: "油量",
    kartPool: "车况",
    flag: "旗语",
    green: "绿旗",
    yellow: "黄旗",
    red: "红旗",
    slowKart: "慢车",
    neutralKart: "中性车",
    fastKart: "快车",
    rulePreset: "规则模板",
    customRace: "自定义耐力赛",
    loadCrkcPreset: "载入 CRKC 6小时模板",
    uploadRules: "上传规则文件",
    ruleSummary: "规则摘要",
    confirmRules: "确认应用规则",
    saveRules: "保存规则",
    ruleNotes: "手动补充",
    ruleEditor: "规则编辑",
    penalties: "罚则/特殊说明",
    driverLimits: "车手时长上下限",
  },
  en: {
    app: "Hanson大王真的要控制你了",
    subtitle: "4T 6H Endurance · Team Manager Pit Wall",
    dashboard: "Dashboard",
    strategy: "Strategy",
    drivers: "Drivers",
    teams: "Teams",
    rules: "Rules",
    data: "Data",
    review: "Review",
    settings: "Settings",
    reset: "Reset Demo",
    version: "Version",
    demoNotice: "Demo build: data is stored only in this browser, live timing is not connected, and forecasts are strategy references only.",
    quickStart: "Quick Start",
    backupRestore: "Backup / Restore",
    importJson: "Import JSON",
    exportBackup: "Export Backup",
    limitations: "Limitations",
    tutorialPrep: "Pre-race",
    tutorialLive: "Live Race",
    tutorialReview: "Review",
    startRace: "Start Race",
    pauseRace: "Pause",
    resumeRace: "Resume",
    notStarted: "Not Started",
    running: "Running",
    paused: "Paused",
    planMode: "Plan Mode",
    byTime: "By Time",
    byLaps: "By Laps",
    raceClock: "Race Clock",
    stintClock: "Current Stint",
    activeTeam: "Active Team",
    activeDriver: "Active Driver",
    nextDriver: "Next Driver",
    pitWindow: "Pit Window",
    projectedLaps: "Projected Laps",
    stintNo: "Stint",
    ruleRisk: "Rule Risk",
    raceOps: "Race Ops",
    priority: "Priority",
    timeline: "Strategy Timeline",
    compliance: "Compliance",
    totalDrive: "Drive Total",
    required: "Required",
    jointPlan: "Joint Plan",
    conflicts: "Joint Conflicts",
    driverOverlap: "Driver Overlap",
    pitCluster: "Pit Cluster",
    suggestion: "Suggestion",
    previewPlan: "Preview Plan",
    previewAdjustment: "Candidate Strategy Preview",
    clearPreview: "Clear Preview",
    before: "Current",
    after: "Candidate",
    conflictDelta: "Conflict Delta",
    ruleDelta: "Rule Risk Delta",
    driverTimeDelta: "Driver Time Delta",
    addDriver: "Add Driver",
    deleteDriver: "Delete Driver",
    addTeam: "Add Team",
    deleteTeam: "Delete Team",
    addOpponent: "Add Opponent",
    deleteOpponent: "Delete Opponent",
    addStint: "Add Stint",
    driver: "Driver",
    stintMinutes: "Duration(min)",
    targetLaps: "Target Laps",
    startTime: "Start",
    weightKg: "KG",
    pace: "Pace",
    consistency: "Consistency",
    car: "Car",
    avgKg: "Avg KG",
    ballast: "Ballast",
    stintsCount: "Stints",
    totalMinutes: "Total(min)",
    raceName: "Race Name",
    raceMinutes: "Race Min",
    extraLap: "Extra Lap",
    yes: "Yes",
    no: "No",
    minDrivers: "Min Drivers",
    maxDrivers: "Max Drivers",
    minStints: "Min Stints",
    pitSeconds: "Pit Sec",
    pitToleranceSeconds: "Pit Tolerance Sec",
    maxStintMinutes: "Max Stint(min)",
    ballastTarget: "Ballast Target KG",
    kartBallastCap: "Kart Ballast Cap",
    addLap: "Add Lap",
    addPit: "Add Pit",
    lapTime: "Lap Time",
    pitDuration: "Pit Duration",
    recordTeam: "Team",
    recordDriver: "Driver",
    actualAvg: "Actual Avg",
    pitLoss: "Pit Loss",
    recentEvents: "Recent Events",
    undoLast: "Undo Last",
    last3Avg: "Last 3 Avg",
    pitShort: "Pit Short",
    dataSource: "Data Source",
    sourcePlan: "Pre-race Plan",
    sourceManual: "Manual Entry",
    sourceCalculated: "Rule Calc",
    sourceDemo: "Demo Data",
    nextPit: "Next Pit",
    flagResponse: "Flag Response",
    basis: "Basis",
    timingAdapter: "Timing Adapter",
    adapterStatus: "Adapter Status",
    adapterSchema: "Data Schema",
    adapterReady: "Adapter Ready",
    kartAssessment: "Kart Assessment",
    currentCondition: "Current",
    suggestedCondition: "Suggested",
    confirmCondition: "Confirm",
    conditionConfirmed: "Current",
    confidence: "Confidence",
    sample: "Sample",
    delta: "Delta",
    opponents: "Opponent Watch",
    opponentForecast: "Opponent Forecast",
    positionRange: "Position Range",
    paceRange: "Pace Range",
    gapToUs: "Gap To Us",
    lastPit: "Last Pit",
    confidenceLow: "Low",
    confidenceMid: "Med",
    confidenceHigh: "High",
    importTitle: "Import",
    source: "Source",
    accepted: "Accepted",
    rejected: "Rejected",
    raceSummary: "Race Summary",
    laps: "Laps",
    pits: "Pits",
    avgLap: "Avg Lap",
    events: "Events",
    recentLaps: "Recent Laps",
    team: "Team",
    lap: "Lap",
    time: "Time",
    preset: "Preset",
    avgDuration: "Avg Duration",
    notes: "Notes",
    noEvents: "No events",
    noChange: "No change",
    lapsUnit: "laps",
    minLabel: "Min",
    maxLabel: "Max",
    importPlaceholder: "Paste CSV: team,driver,lap,time,position",
    saveImport: "Import Data",
    warnings: "Strategy Alerts",
    compliant: "Rules OK",
    exportJson: "Export JSON",
    fuel: "Fuel",
    kartPool: "Kart Condition",
    flag: "Flag",
    green: "Green",
    yellow: "Yellow",
    red: "Red",
    slowKart: "Slow",
    neutralKart: "Neutral",
    fastKart: "Fast",
    rulePreset: "Rule Preset",
    customRace: "Custom Endurance",
    loadCrkcPreset: "Load CRKC 6H Preset",
    uploadRules: "Upload Rules",
    ruleSummary: "Rule Summary",
    confirmRules: "Apply Rules",
    saveRules: "Save Rules",
    ruleNotes: "Manual Notes",
    ruleEditor: "Rule Editor",
    penalties: "Penalties / Special Notes",
    driverLimits: "Driver Time Limits",
  },
};

const crkcEntertainmentPreset = {
  presetName: "CRKC 娱乐车 6小时耐力赛",
  raceMinutes: 360,
  extraLap: true,
  mandatoryPitSeconds: 120,
  minStints: 8,
  maxSingleStintMinutes: 70,
  minDrivers: 2,
  maxDrivers: 6,
  ballastTargetKg: 75,
  kartBallastCapKg: 25,
  pitWindowToleranceSeconds: 0,
  penaltyNotes: "进站换人强制 2min；不满 2min 按每 10 秒递增罚圈。红旗、事故、故障计入总比赛时间。车辆慢不等于无法正常行驶。",
  driverLimitsByCount: {
    2: { min: 110, max: 270 },
    3: { min: 80, max: 240 },
    4: { min: 65, max: 180 },
    5: { min: 56, max: 144 },
    6: { min: 50, max: 120 },
  },
};

const defaultRulePreset = structuredClone(crkcEntertainmentPreset);

const demoState = {
  schemaVersion: 3,
  lang: "zh",
  activeTab: "dashboard",
  planMode: "time",
  race: {
    name: "自定义 4T 耐力赛",
    status: "setup",
    flag: "green",
    startedAt: null,
    elapsedWhenPaused: 0,
    fuel: 68,
    kartPool: "neutral",
  },
  rules: structuredClone(defaultRulePreset),
  ruleDraft: {
    fileName: "",
    summary: "",
    notes: "",
    parsed: structuredClone(defaultRulePreset),
  },
  strategyPreview: null,
  liveEntry: {
    teamId: "t1",
    driverId: "d1",
    lapTime: 60,
    pitDuration: 120,
  },
  timing: {
    adapterVersion: 1,
    connectionStatus: "manual",
    source: "manual",
    lastSyncAt: null,
    acceptedRecords: 0,
    rejectedRecords: 0,
  },
  drivers: [
    { id: "d1", name: "车手 A", weight: 72, pace: 58.4, consistency: 0.35, notes: "稳定，适合长棒" },
    { id: "d2", name: "车手 B", weight: 78, pace: 58.9, consistency: 0.45, notes: "发车和攻防较强" },
    { id: "d3", name: "车手 C", weight: 70, pace: 59.2, consistency: 0.55, notes: "黄旗后恢复快" },
    { id: "d4", name: "车手 D", weight: 82, pace: 59.6, consistency: 0.5, notes: "末段稳" },
  ],
  teams: [
    { id: "t1", name: "Z-Lap 一队", carNo: "18", currentStint: 0 },
    { id: "t2", name: "Z-Lap 二队", carNo: "28", currentStint: 0 },
  ],
  opponents: [
    { id: "o1", name: "对手 A", carNo: "31", positionMin: 3, positionMax: 5, paceMin: 59.5, paceMax: 61.0, gapLaps: 0, lastPitAge: "unknown", condition: "neutral", notes: "粗略观察，未接计时系统", updatedAt: 0 },
  ],
  stints: {
    t1: [
      { driverId: "d2", minutes: 45, targetLaps: 45 },
      { driverId: "d1", minutes: 50, targetLaps: 51 },
      { driverId: "d3", minutes: 43, targetLaps: 43 },
      { driverId: "d4", minutes: 45, targetLaps: 45 },
      { driverId: "d1", minutes: 50, targetLaps: 51 },
      { driverId: "d2", minutes: 45, targetLaps: 45 },
      { driverId: "d3", minutes: 40, targetLaps: 40 },
      { driverId: "d4", minutes: 42, targetLaps: 42 },
    ],
    t2: [
      { driverId: "d1", minutes: 44, targetLaps: 45 },
      { driverId: "d3", minutes: 46, targetLaps: 46 },
      { driverId: "d2", minutes: 42, targetLaps: 42 },
      { driverId: "d4", minutes: 48, targetLaps: 48 },
      { driverId: "d3", minutes: 45, targetLaps: 45 },
      { driverId: "d1", minutes: 45, targetLaps: 46 },
      { driverId: "d2", minutes: 45, targetLaps: 45 },
      { driverId: "d4", minutes: 45, targetLaps: 45 },
    ],
  },
  laps: [],
  pits: [],
  standings: [],
  events: [],
};

let state = loadState();
let tickHandle = null;

function loadState() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return structuredClone(demoState);
  try {
    const parsed = JSON.parse(stored);
    const loaded = { ...structuredClone(demoState), ...parsed };
    loaded.race = { ...structuredClone(demoState.race), ...parsed.race };
    loaded.rules = { ...structuredClone(defaultRulePreset), ...parsed.rules };
    loaded.ruleDraft = { ...structuredClone(demoState.ruleDraft), ...parsed.ruleDraft };
    loaded.ruleDraft.parsed = { ...structuredClone(loaded.rules), ...loaded.ruleDraft.parsed };
    loaded.liveEntry = { ...structuredClone(demoState.liveEntry), ...parsed.liveEntry };
    loaded.timing = { ...structuredClone(demoState.timing), ...parsed.timing };
    loaded.standings = parsed.standings || [];
    loaded.opponents = parsed.opponents || structuredClone(demoState.opponents);
    if (loaded.strategyPreview && !loaded.strategyPreview.analysis) loaded.strategyPreview = null;
    loaded.schemaVersion = demoState.schemaVersion;
    if (parsed.schemaVersion !== demoState.schemaVersion) {
      loaded.race.status = "setup";
      loaded.race.startedAt = null;
      loaded.race.elapsedWhenPaused = 0;
    }
    return loaded;
  } catch {
    return structuredClone(demoState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function t(key) {
  return i18n[state.lang][key] || i18n.zh[key] || key;
}

function driverName(id) {
  return state.drivers.find((driver) => driver.id === id)?.name || "-";
}

function formatSeconds(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  const h = String(Math.floor(safe / 3600)).padStart(2, "0");
  const m = String(Math.floor((safe % 3600) / 60)).padStart(2, "0");
  const s = String(safe % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function getElapsedSeconds() {
  if (state.race.status === "running" && state.race.startedAt) {
    return state.race.elapsedWhenPaused + Math.floor((Date.now() - state.race.startedAt) / 1000);
  }
  return state.race.elapsedWhenPaused;
}

function ruleValue(key) {
  return state.rules?.[key] ?? defaultRulePreset[key];
}

function ruleLabel() {
  return state.rules?.presetName || state.race.name || t("customRace");
}

function sourceLabel(value) {
  const labels = {
    manual: state.lang === "zh" ? "手动" : "manual",
    imported: state.lang === "zh" ? "导入" : "imported",
    csv: "CSV",
  };
  return labels[value] || value || "-";
}

function touchTiming(source = "manual") {
  if (!state.timing) state.timing = structuredClone(demoState.timing);
  state.timing.source = source;
  state.timing.connectionStatus = source === "manual" ? "manual" : "imported";
  state.timing.lastSyncAt = new Date().toISOString();
  state.timing.acceptedRecords = Number(state.timing.acceptedRecords || 0) + 1;
}

function rejectTimingRecord() {
  if (!state.timing) state.timing = structuredClone(demoState.timing);
  state.timing.rejectedRecords = Number(state.timing.rejectedRecords || 0) + 1;
}

function teamName(teamId) {
  return state.teams.find((team) => team.id === teamId)?.name || "-";
}

function getTeamKartCondition(teamId) {
  return state.teams.find((team) => team.id === teamId)?.kartCondition || state.race.kartPool || "neutral";
}

function setTeamKartCondition(teamId, condition) {
  const team = state.teams.find((item) => item.id === teamId);
  const previous = getTeamKartCondition(teamId);
  if (team) {
    team.kartCondition = condition;
    team.kartConditionUpdatedAt = getElapsedSeconds();
  }
  if ((state.liveEntry.teamId || state.teams[0]?.id) === teamId) state.race.kartPool = condition;
  if (team && previous !== condition) {
    state.events.push({
      id: crypto.randomUUID(),
      type: "kart-condition",
      at: getElapsedSeconds(),
      teamId: team.id,
      team: team.name,
      note: `${t(`${previous}Kart`)} -> ${t(`${condition}Kart`)}`,
    });
  }
}

function currentDriverIdForTeam(teamId) {
  return getCurrentStint(teamId).stint?.driverId || state.drivers[0]?.id;
}

function teamStintStartSeconds(teamId, index) {
  const stints = state.stints[teamId] || [];
  return stints.slice(0, index).reduce((sum, stint) => sum + stint.minutes * 60 + ruleValue("mandatoryPitSeconds"), 0);
}

function getCurrentStint(teamId) {
  const elapsed = getElapsedSeconds();
  const stints = state.stints[teamId] || [];
  let cursor = 0;
  for (let index = 0; index < stints.length; index += 1) {
    const duration = stints[index].minutes * 60;
    if (elapsed < cursor + duration + ruleValue("mandatoryPitSeconds")) {
      return { index, stint: stints[index], stintElapsed: Math.max(0, elapsed - cursor), inPit: elapsed > cursor + duration };
    }
    cursor += duration + ruleValue("mandatoryPitSeconds");
  }
  return { index: stints.length - 1, stint: stints.at(-1), stintElapsed: elapsed - cursor, inPit: false };
}

function getDriverTotals(teamId, stintsSource = state.stints) {
  const totals = Object.fromEntries(state.drivers.map((driver) => [driver.id, 0]));
  (stintsSource[teamId] || []).forEach((stint) => {
    totals[stint.driverId] = (totals[stint.driverId] || 0) + Number(stint.minutes || 0);
  });
  return totals;
}

function validateTeam(teamId, stintsSource = state.stints) {
  const stints = stintsSource[teamId] || [];
  const driverCount = new Set(stints.map((stint) => stint.driverId)).size;
  const limits = ruleValue("driverLimitsByCount")[driverCount] || ruleValue("driverLimitsByCount")[ruleValue("maxDrivers")] || ruleValue("driverLimitsByCount")[4];
  const totals = getDriverTotals(teamId, stintsSource);
  const warnings = [];

  if (stints.length < ruleValue("minStints")) warnings.push(`至少需要 ${ruleValue("minStints")} 棒，目前 ${stints.length} 棒`);
  stints.forEach((stint, index) => {
    if (Number(stint.minutes) > ruleValue("maxSingleStintMinutes")) warnings.push(`第 ${index + 1} 棒超过单棒 ${ruleValue("maxSingleStintMinutes")}min 上限`);
    if (index > 0 && stints[index - 1].driverId === stint.driverId) warnings.push(`第 ${index} 到 ${index + 1} 棒不能自己换自己`);
  });
  Object.entries(totals).forEach(([driverId, minutes]) => {
    if (!stints.some((stint) => stint.driverId === driverId)) return;
    if (minutes < limits.min) warnings.push(`${driverName(driverId)} 总驾驶时间低于 ${limits.min}min`);
    if (minutes > limits.max) warnings.push(`${driverName(driverId)} 总驾驶时间超过 ${limits.max}min`);
  });
  const planned = stints.reduce((sum, stint) => sum + Number(stint.minutes || 0), 0);
  if (planned > ruleValue("raceMinutes")) warnings.push(`计划驾驶总时长 ${planned}min，超过比赛时长`);

  return warnings;
}

function recommendation(teamId) {
  const current = getCurrentStint(teamId);
  const stints = state.stints[teamId] || [];
  const warnings = validateTeam(teamId);
  const currentDriver = current.stint?.driverId;
  const next = stints[current.index + 1]?.driverId;
  const remain = current.stint ? current.stint.minutes * 60 - current.stintElapsed : 0;
  const hints = [];

  if (state.race.flag === "yellow") hints.push("黄旗中：保守维持计划，若接近窗口可准备排队进站，注意黄旗下禁止超车。");
  if (state.race.flag === "red") hints.push("红旗中：确认车辆是否已在维修区内，只有已进站准备换人的流程才计入强制进站。");
  if (getTeamKartCondition(teamId) === "slow") hints.push("当前车被标记为慢车：优先缩短本棒，避免把快车手长时间绑定在慢车上。");
  if (remain < 300 && next) hints.push(`距离计划进站不足 5min，建议准备 ${driverName(next)}、车手牌、配重和计时模块。`);
  if (state.race.fuel < 25) hints.push("油量低于 25%，建议把加油/油耗检查加入下一次进站任务。");
  const actualAvg = actualAvgLapForTeam(teamId);
  const expectedPace = state.drivers.find((driver) => driver.id === currentDriver)?.pace;
  if (actualAvg && expectedPace && actualAvg - expectedPace > 1) {
    hints.push(`实际平均圈速比预期慢 ${(actualAvg - expectedPace).toFixed(1)} 秒，建议评估缩短本棒或标记慢车。`);
  }
  const last3Avg = lastNLapAvgForTeam(teamId, 3);
  if (last3Avg && expectedPace && last3Avg - expectedPace > 1.2) {
    hints.push(`近 3 圈均速比预期慢 ${(last3Avg - expectedPace).toFixed(1)} 秒，建议检查车手状态、轮胎/车辆速度或准备提前换人。`);
  }
  const latestPit = latestPitForTeam(teamId);
  if (isShortPit(latestPit)) {
    hints.push(`最近一次进站 ${Number(latestPit.duration || 0).toFixed(1)} 秒，低于强制 ${ruleValue("mandatoryPitSeconds")} 秒，存在罚圈风险。`);
  }
  const teamName = state.teams.find((team) => team.id === teamId)?.name;
  const jointConflict = detectJointConflicts().find((conflict) => conflict.message.includes(teamName));
  if (jointConflict) hints.push(jointConflict.message);
  if (warnings.length) hints.push(...warnings.slice(0, 3));
  if (!hints.length && currentDriver) hints.push(`按赛前计划执行，当前 ${driverName(currentDriver)} 节奏正常。`);
  return hints;
}

function getAlertLevel(teamId) {
  const current = getCurrentStint(teamId);
  const stints = state.stints[teamId] || [];
  const next = stints[current.index + 1]?.driverId;
  const remain = current.stint ? current.stint.minutes * 60 - current.stintElapsed : 0;
  const teamName = state.teams.find((team) => team.id === teamId)?.name;
  const criticalJointConflict = detectJointConflicts().find((conflict) => conflict.severity === "critical" && conflict.message.includes(teamName));
  const currentDriver = current.stint?.driverId;
  const expectedPace = state.drivers.find((driver) => driver.id === currentDriver)?.pace;
  const last3Avg = lastNLapAvgForTeam(teamId, 3);
  if (state.race.flag === "red" || validateTeam(teamId).length > 0 || criticalJointConflict || isShortPit(latestPitForTeam(teamId))) return "critical";
  if (state.race.flag === "yellow" || getTeamKartCondition(teamId) === "slow" || state.race.fuel < 25 || (last3Avg && expectedPace && last3Avg - expectedPace > 1.2)) return "watch";
  if (remain < 300 && next) return "prepare";
  return "clear";
}

function nextPitRows() {
  return state.teams.map((team) => {
    const current = getCurrentStint(team.id);
    const stint = current.stint || {};
    const remain = stint.minutes ? Math.max(0, stint.minutes * 60 - current.stintElapsed) : 0;
    const next = state.stints[team.id]?.[current.index + 1];
    return {
      team,
      remain,
      nextDriver: next?.driverId,
      currentDriver: stint.driverId,
      status: current.inPit ? "进站中" : formatSeconds(remain),
      level: current.inPit || remain < 180 ? "critical" : remain < 420 ? "prepare" : "clear",
    };
  }).sort((a, b) => a.remain - b.remain);
}

function flagResponse() {
  if (state.race.flag === "red") {
    return [
      "暂停主动策略切换，先确认本车位置、是否已在维修区、事故/维修等待是否计入总比赛时间。",
      "若已进站，核对 P in/P out 是否满足强制进站；若未进站，等待恢复后按最新剩余时间重算窗口。",
    ];
  }
  if (state.race.flag === "yellow") {
    return [
      "保持车手节奏稳定，若距离计划窗口很近，可让下一位车手、配重和计时模块提前就位。",
      "避免把短进站或拥挤进站窗口叠加到黄旗下，先看下一进站板再执行。",
    ];
  }
  return [
    "按赛前策略执行；只有短进站、掉速、慢车或联合冲突触发时才建议预览调整方案。",
    "实况数据仍以手动录入/导入为准，尚未接入真实计时系统。",
  ];
}

function kartConditionAssessment(teamId) {
  const current = getCurrentStint(teamId);
  const driverId = current.stint?.driverId || currentDriverIdForTeam(teamId);
  const expected = Number(state.drivers.find((driver) => driver.id === driverId)?.pace || 0);
  const teamLaps = lapsForTeam(teamId).filter((lap) => Number(lap.time) > 0);
  const sample = teamLaps.length;
  const recentAvg = lastNLapAvgForTeam(teamId, 3) || actualAvgLapForTeam(teamId);
  const delta = recentAvg && expected ? recentAvg - expected : null;
  let condition = "neutral";
  if (delta !== null && sample >= 3 && delta <= -0.6) condition = "fast";
  if (delta !== null && sample >= 3 && delta >= 1) condition = "slow";
  const confidence = sample >= 8 ? "高" : sample >= 4 ? "中" : "低";
  const reason = delta === null
    ? "样本不足，先保持中性车况。"
    : `近况均速 ${recentAvg.toFixed(2)}s，对比 ${driverName(driverId)} 预设 ${expected.toFixed(2)}s，偏差 ${delta >= 0 ? "+" : ""}${delta.toFixed(2)}s。`;
  return {
    teamId,
    condition,
    current: getTeamKartCondition(teamId),
    confidence,
    sample,
    delta,
    recentAvg,
    expected,
    reason,
  };
}

function primaryTeamId() {
  return state.liveEntry.teamId || state.teams[0]?.id;
}

function opponentConfidence(opponent) {
  let score = 0;
  if (Number(opponent.paceMin) && Number(opponent.paceMax)) score += 2;
  if (Number(opponent.positionMin) && Number(opponent.positionMax)) score += 1;
  if (opponent.lastPitAge && opponent.lastPitAge !== "unknown") score += 1;
  if (opponent.notes?.trim()) score += 1;
  if (score >= 4) return t("confidenceHigh");
  if (score >= 2) return t("confidenceMid");
  return t("confidenceLow");
}

function opponentPitWindow(opponent) {
  const ageMap = { just: 0, "10": 10, "20": 20, "30": 30, "40": 40, unknown: null };
  const age = ageMap[opponent.lastPitAge] ?? null;
  if (age === null) return "未知";
  const min = Math.max(0, 35 - age);
  const max = Math.max(min + 5, 55 - age);
  return `${min}-${max}min`;
}

function opponentForecast(opponent, teamId = primaryTeamId()) {
  const ownProjection = projectedLapsForTeam(teamId);
  const elapsed = getElapsedSeconds();
  const remaining = Math.max(0, ruleValue("raceMinutes") * 60 - elapsed);
  const ownCurrent = getCurrentStint(teamId);
  const ownPace = actualAvgLapForTeam(teamId) || state.drivers.find((driver) => driver.id === ownCurrent.stint?.driverId)?.pace || 60;
  const paceMin = Number(opponent.paceMin || 0);
  const paceMax = Number(opponent.paceMax || 0);
  const gap = Number(opponent.gapLaps || 0);
  if (!paceMin || !paceMax) {
    return { lapsMin: ownProjection + gap - 3, lapsMax: ownProjection + gap + 3, confidence: t("confidenceLow"), pitWindow: opponentPitWindow(opponent) };
  }
  const slow = Math.max(paceMin, paceMax);
  const fast = Math.min(paceMin, paceMax);
  const deltaMin = remaining / slow - remaining / ownPace;
  const deltaMax = remaining / fast - remaining / ownPace;
  const uncertainty = opponentConfidence(opponent) === t("confidenceHigh") ? 1 : opponentConfidence(opponent) === t("confidenceMid") ? 2 : 4;
  return {
    lapsMin: Math.floor(ownProjection + gap + deltaMin - uncertainty),
    lapsMax: Math.ceil(ownProjection + gap + deltaMax + uncertainty),
    confidence: opponentConfidence(opponent),
    pitWindow: opponentPitWindow(opponent),
  };
}

function alertLabel(level) {
  return {
    critical: "CRITICAL",
    watch: "WATCH",
    prepare: "PREPARE",
    clear: "CLEAR",
  }[level];
}

function projectedLapsForTeam(teamId) {
  const elapsed = Math.max(1, getElapsedSeconds());
  const laps = lapsForTeam(teamId);
  const current = getCurrentStint(teamId);
  const currentPace = state.drivers.find((driver) => driver.id === current.stint?.driverId)?.pace || 60;
  const avgLap = actualAvgLapForTeam(teamId) || currentPace;
  const remaining = Math.max(0, ruleValue("raceMinutes") * 60 - elapsed);
  return Math.floor(laps.length + remaining / avgLap);
}

function lapsForTeam(teamId) {
  return state.laps.filter((lap) => lap.teamId === teamId || lap.team === teamName(teamId));
}

function actualAvgLapForTeam(teamId) {
  const laps = lapsForTeam(teamId).filter((lap) => Number(lap.time) > 0);
  if (!laps.length) return null;
  return laps.reduce((sum, lap) => sum + Number(lap.time), 0) / laps.length;
}

function lastNLapAvgForTeam(teamId, count = 3) {
  const laps = lapsForTeam(teamId).filter((lap) => Number(lap.time) > 0).slice(-count);
  if (!laps.length) return null;
  return laps.reduce((sum, lap) => sum + Number(lap.time), 0) / laps.length;
}

function pitsForTeam(teamId) {
  return state.pits.filter((pit) => pit.teamId === teamId || pit.team === teamName(teamId));
}

function latestPitForTeam(teamId) {
  return pitsForTeam(teamId).at(-1) || null;
}

function isShortPit(pit) {
  if (!pit) return false;
  const tolerance = Number(ruleValue("pitWindowToleranceSeconds") || 0);
  return Number(pit.duration || 0) + tolerance < Number(ruleValue("mandatoryPitSeconds") || 0);
}

function actualAvgLapForDriver(driverId) {
  const laps = state.laps.filter((lap) => (lap.driverId === driverId || lap.driver === driverName(driverId)) && Number(lap.time) > 0);
  if (!laps.length) return null;
  return laps.reduce((sum, lap) => sum + Number(lap.time), 0) / laps.length;
}

function teamCompletion(teamId) {
  const stints = state.stints[teamId] || [];
  const current = getCurrentStint(teamId);
  return Math.min(100, ((current.index + Math.min(1, current.stintElapsed / ((current.stint?.minutes || 1) * 60))) / Math.max(1, stints.length)) * 100);
}

function driverLimitForTeam(teamId, stintsSource = state.stints) {
  const stints = stintsSource[teamId] || [];
  const driverCount = new Set(stints.map((stint) => stint.driverId)).size;
  return ruleValue("driverLimitsByCount")[driverCount] || ruleValue("driverLimitsByCount")[ruleValue("maxDrivers")] || { min: 0, max: Infinity };
}

function complianceRows(teamId, stintsSource = state.stints) {
  const totals = getDriverTotals(teamId, stintsSource);
  const limits = driverLimitForTeam(teamId, stintsSource);
  return Object.entries(totals)
    .filter(([, minutes]) => minutes > 0)
    .map(([driverId, minutes]) => ({
      driverId,
      minutes,
      min: limits.min,
      max: limits.max,
      state: minutes < limits.min ? "low" : minutes > limits.max ? "high" : "ok",
    }));
}

function formatMinutes(minutes) {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  return h ? `${h}h ${m}min` : `${m}min`;
}

function plannedStintIntervals(stintsSource = state.stints) {
  return state.teams.flatMap((team) => {
    let cursor = 0;
    return (stintsSource[team.id] || []).map((stint, index) => {
      const start = cursor;
      const end = start + Number(stint.minutes || 0);
      const pitAt = end;
      cursor = end + ruleValue("mandatoryPitSeconds") / 60;
      return { team, stint, index, start, end, pitAt };
    });
  });
}

function detectJointConflicts(stintsSource = state.stints) {
  const intervals = plannedStintIntervals(stintsSource);
  const conflicts = [];
  for (let i = 0; i < intervals.length; i += 1) {
    for (let j = i + 1; j < intervals.length; j += 1) {
      const a = intervals[i];
      const b = intervals[j];
      if (a.team.id === b.team.id) continue;
      const overlap = Math.min(a.end, b.end) - Math.max(a.start, b.start);
      if (a.stint.driverId === b.stint.driverId && overlap > 0) {
        conflicts.push({
          type: "driver",
          severity: "critical",
          at: Math.max(a.start, b.start),
          items: [a, b],
          message: `${driverName(a.stint.driverId)} 在 ${a.team.name} 第 ${a.index + 1} 棒与 ${b.team.name} 第 ${b.index + 1} 棒重叠 ${Math.round(overlap)}min`,
        });
      }
    }
  }

  const pitGapLimit = Math.max(3, Math.round(ruleValue("mandatoryPitSeconds") / 60) + 1);
  const pits = intervals.filter((item) => item.index < (stintsSource[item.team.id] || []).length - 1).sort((a, b) => a.pitAt - b.pitAt);
  for (let i = 0; i < pits.length; i += 1) {
    for (let j = i + 1; j < pits.length; j += 1) {
      const a = pits[i];
      const b = pits[j];
      if (a.team.id === b.team.id) continue;
      const gap = Math.abs(a.pitAt - b.pitAt);
      if (gap > pitGapLimit) break;
      conflicts.push({
        type: "pit",
        severity: "watch",
        at: Math.min(a.pitAt, b.pitAt),
        items: [a, b],
        message: `${a.team.name} 与 ${b.team.name} 进站窗口相差 ${Math.round(gap)}min，经理/队员操作可能拥挤`,
      });
    }
  }

  return conflicts.sort((a, b) => a.at - b.at);
}

function isDriverBusy(driverId, start, end, exceptTeamId) {
  return plannedStintIntervals().some((item) => {
    if (item.team.id === exceptTeamId) return false;
    if (item.stint.driverId !== driverId) return false;
    return Math.min(item.end, end) - Math.max(item.start, start) > 0;
  });
}

function findReplacementDriver(interval) {
  const teamStints = state.stints[interval.team.id] || [];
  const previous = teamStints[interval.index - 1]?.driverId;
  const next = teamStints[interval.index + 1]?.driverId;
  return state.drivers.find((driver) => {
    if (driver.id === interval.stint.driverId) return false;
    if (driver.id === previous || driver.id === next) return false;
    return !isDriverBusy(driver.id, interval.start, interval.end, interval.team.id);
  });
}

function conflictSuggestion(conflict) {
  if (conflict.type === "driver") {
    const replacementPlan = (conflict.items || [])
      .map((item) => ({ item, replacement: findReplacementDriver(item) }))
      .find((plan) => plan.replacement);
    if (replacementPlan) {
      return `可尝试把 ${replacementPlan.item.team.name} 第 ${replacementPlan.item.index + 1} 棒改为 ${replacementPlan.replacement.name}，再检查该车手总时长是否仍在规则范围内。`;
    }
    return "当前没有明显空闲替补车手；建议先调整其中一队该棒的起止时间，再重新检查重叠。";
  }

  const shift = Math.max(3, Math.round(ruleValue("mandatoryPitSeconds") / 60) + 2);
  return `建议将其中一个车组的相邻一棒提前或延后 ${shift}min 以上，优先移动后续棒次较宽松的车组，并复查最低驾驶时长。`;
}

function cloneStints(stints = state.stints) {
  return Object.fromEntries(Object.entries(stints).map(([teamId, teamStints]) => [teamId, teamStints.map((stint) => ({ ...stint }))]));
}

function buildConflictPreview(conflict) {
  const previewStints = cloneStints();
  if (conflict.type === "driver") {
    const replacementPlan = (conflict.items || [])
      .map((item) => ({ item, replacement: findReplacementDriver(item) }))
      .find((plan) => plan.replacement);
    if (!replacementPlan) {
      return withPreviewAnalysis({
        title: conflict.message,
        stints: previewStints,
        changes: ["没有找到明显空闲替补车手；建议先手动错开其中一队该棒时间。"],
      });
    }
    previewStints[replacementPlan.item.team.id][replacementPlan.item.index].driverId = replacementPlan.replacement.id;
    return withPreviewAnalysis({
      title: conflict.message,
      stints: previewStints,
      changes: [
        `${replacementPlan.item.team.name} 第 ${replacementPlan.item.index + 1} 棒：${driverName(replacementPlan.item.stint.driverId)} -> ${replacementPlan.replacement.name}`,
        "该方案仅为候选预览，尚未覆盖当前策略；请复查车手总时长。",
      ],
    });
  }

  const shift = Math.max(3, Math.round(ruleValue("mandatoryPitSeconds") / 60) + 2);
  const [first, second] = [...(conflict.items || [])].sort((a, b) => a.pitAt - b.pitAt);
  const later = second || first;
  const laterTeamStints = previewStints[later.team.id] || [];
  if (laterTeamStints[later.index + 1] && Number(laterTeamStints[later.index + 1].minutes) > shift + 5) {
    laterTeamStints[later.index].minutes = Number(laterTeamStints[later.index].minutes) + shift;
    laterTeamStints[later.index + 1].minutes = Number(laterTeamStints[later.index + 1].minutes) - shift;
    return withPreviewAnalysis({
      title: conflict.message,
      stints: previewStints,
      changes: [
        `${later.team.name} 第 ${later.index + 1} 棒延长 ${shift}min，下一棒缩短 ${shift}min，用于拉开进站窗口。`,
        "该方案保持后续总时长大致不变，但仍需复查单棒上限和车手最低时长。",
      ],
    });
  }
  return withPreviewAnalysis({
    title: conflict.message,
    stints: previewStints,
    changes: [`建议手动将其中一个车组进站窗口错开 ${shift}min 以上；当前相邻棒时长不足，无法安全生成自动预览。`],
  });
}

function withPreviewAnalysis(preview) {
  const currentConflicts = detectJointConflicts(state.stints).length;
  const previewConflicts = detectJointConflicts(preview.stints).length;
  const currentRuleRisks = state.teams.reduce((sum, team) => sum + validateTeam(team.id, state.stints).length, 0);
  const previewRuleRisks = state.teams.reduce((sum, team) => sum + validateTeam(team.id, preview.stints).length, 0);
  const driverDeltas = state.teams.flatMap((team) => {
    const currentTotals = getDriverTotals(team.id, state.stints);
    const previewTotals = getDriverTotals(team.id, preview.stints);
    return state.drivers
      .map((driver) => ({
        team: team.name,
        driver: driver.name,
        before: currentTotals[driver.id] || 0,
        after: previewTotals[driver.id] || 0,
      }))
      .filter((row) => row.before !== row.after);
  });
  return {
    ...preview,
    analysis: {
      currentConflicts,
      previewConflicts,
      currentRuleRisks,
      previewRuleRisks,
      driverDeltas,
    },
  };
}

function render() {
  saveState();
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.querySelector("#app").innerHTML = `
    <aside class="sidebar">
      <div class="brand">
        <img class="mark logo-mark" src="./src/assets/zeno-logo.png" alt="ZENO" />
        <div>
          <h1>${t("app")}</h1>
          <p>${t("subtitle")}</p>
        </div>
      </div>
      <nav>
        ${["dashboard", "strategy", "drivers", "teams", "rules", "data", "review", "settings"].map((tab) => `
          <button class="${state.activeTab === tab ? "active" : ""}" data-tab="${tab}">${t(tab)}</button>
        `).join("")}
      </nav>
      <div class="sidebar-actions">
        <span class="version-pill">${APP_VERSION}</span>
        <button data-action="lang">${state.lang === "zh" ? "EN" : "中文"}</button>
        <button data-action="reset">${t("reset")}</button>
      </div>
    </aside>
    <main>
      ${renderHeader()}
      ${renderTab()}
    </main>
  `;
  bindEvents();
}

function renderHeader() {
  const elapsed = getElapsedSeconds();
  const remaining = ruleValue("raceMinutes") * 60 - elapsed;
  const statusLabel = state.race.status === "running" ? t("running") : state.race.status === "paused" ? t("paused") : t("notStarted");
  return `
    <header class="topbar">
      <div>
        <span class="eyebrow">${t("version")}: ${APP_VERSION} · ${t("rulePreset")}: ${ruleLabel()}</span>
        <h2>${state.race.name}</h2>
        <p class="demo-notice">${t("demoNotice")}</p>
      </div>
      <div class="topbar-controls">
        <div class="flag-buttons" role="group" aria-label="${t("flag")}">
          ${["green", "yellow", "red"].map((flag) => `<button class="flag-btn ${flag} ${state.race.flag === flag ? "active" : ""}" data-action="flag" data-flag="${flag}">${t(flag)}</button>`).join("")}
        </div>
        <span class="race-state ${state.race.status}">${statusLabel}</span>
        <button class="start-btn" data-action="race">${state.race.status === "running" ? t("pauseRace") : state.race.status === "paused" ? t("resumeRace") : t("startRace")}</button>
        <div class="clock">${formatSeconds(remaining)}</div>
      </div>
    </header>
  `;
}

function renderTab() {
  if (state.activeTab === "dashboard") return renderDashboard();
  if (state.activeTab === "strategy") return renderStrategy();
  if (state.activeTab === "drivers") return renderDrivers();
  if (state.activeTab === "teams") return renderTeams();
  if (state.activeTab === "rules") return renderRules();
  if (state.activeTab === "data") return renderData();
  if (state.activeTab === "settings") return renderSettings();
  return renderReview();
}

function renderDashboard() {
  const elapsed = getElapsedSeconds();
  const remaining = Math.max(0, ruleValue("raceMinutes") * 60 - elapsed);
  const globalAlerts = state.teams.flatMap((team) => recommendation(team.id).slice(0, 1).map((hint) => ({ team, hint, level: getAlertLevel(team.id) })));
  const sourceItems = [
    `${t("adapterStatus")}: ${sourceLabel(state.timing?.connectionStatus || "manual")}`,
    `${t("sourcePlan")}: ${state.teams.length} ${t("teams")} / ${state.drivers.length} ${t("drivers")}`,
    `${t("sourceManual")}: ${state.laps.length} ${t("laps")} / ${state.pits.length} ${t("pits")}`,
    `${t("sourceCalculated")}: ${ruleLabel()}`,
  ];
  const cards = state.teams.map((team) => {
    const current = getCurrentStint(team.id);
    const stint = current.stint || {};
    const next = state.stints[team.id]?.[current.index + 1];
    const remain = stint.minutes ? stint.minutes * 60 - current.stintElapsed : 0;
    const level = getAlertLevel(team.id);
    const warnings = validateTeam(team.id);
    const last3Avg = lastNLapAvgForTeam(team.id, 3);
    const assessment = kartConditionAssessment(team.id);
    return `
      <section class="team-panel pit-card ${level}">
        <div class="pit-card-head">
          <div>
            <span class="eyebrow">${t("car")} ${team.carNo} · ${t("stintNo")} ${current.index + 1}/${state.stints[team.id]?.length || 0}</span>
            <h3>${team.name}</h3>
          </div>
          <strong class="priority-badge ${level}">${alertLabel(level)}</strong>
        </div>
        <div class="pit-main">
          <article class="driver-tile"><span>${t("activeDriver")}</span><strong>${driverName(stint.driverId)}</strong></article>
          <article><span>${t("stintClock")}</span><strong>${formatSeconds(current.stintElapsed)}</strong></article>
          <article><span>${t("pitWindow")}</span><strong>${current.inPit ? "进站中" : formatSeconds(remain)}</strong></article>
          <article><span>${t("nextDriver")}</span><strong>${driverName(next?.driverId)}</strong></article>
        </div>
        <div class="pit-secondary">
          <div>
            <span>${t("projectedLaps")}</span>
            <strong>${projectedLapsForTeam(team.id)}</strong>
          </div>
          <div>
            <span>${t("ruleRisk")}</span>
            <strong>${warnings.length ? warnings.length : "OK"}</strong>
          </div>
          <div>
            <span>${t("kartPool")}</span>
            <strong>${t(`${getTeamKartCondition(team.id)}Kart`)}</strong>
          </div>
          <div>
            <span>${t("fuel")}</span>
            <strong>${state.race.fuel}%</strong>
          </div>
          <div>
            <span>${t("actualAvg")}</span>
            <strong>${actualAvgLapForTeam(team.id)?.toFixed(2) || "-"}</strong>
          </div>
          <div>
            <span>${t("last3Avg")}</span>
            <strong>${last3Avg?.toFixed(2) || "-"}</strong>
          </div>
        </div>
        <div class="progress pit-progress">
          <span style="width:${state.race.status === "setup" ? 0 : Math.min(100, (current.stintElapsed / ((stint.minutes || 1) * 60)) * 100)}%"></span>
        </div>
        <div class="timeline-progress">
          <span style="width:${state.race.status === "setup" ? 0 : teamCompletion(team.id)}%"></span>
        </div>
        <div class="kart-assessment-mini">
          <span>${t("suggestedCondition")}: ${t(`${assessment.condition}Kart`)}</span>
          <strong>${t("confidence")} ${assessment.confidence} · ${t("sample")} ${assessment.sample}</strong>
        </div>
        <div class="alerts pit-alerts">
          ${recommendation(team.id).map((hint, index) => `<p class="${index === 0 ? "primary" : ""}">${hint}</p>`).join("")}
        </div>
      </section>
    `;
  }).join("");

  return `
    <section class="pit-wall">
      <div class="race-strip">
        <article>
          <span>${t("raceClock")}</span>
          <strong>${formatSeconds(remaining)}</strong>
        </article>
        <article>
          <span>${t("flag")}</span>
          <strong class="flag-text ${state.race.flag}">${t(state.race.flag)}</strong>
        </article>
        <article>
          <span>${t("fuel")}</span>
          <strong>${state.race.fuel}%</strong>
        </article>
        <article>
          <span>${t("kartPool")}</span>
          <strong>${t(`${getTeamKartCondition(state.liveEntry.teamId || state.teams[0]?.id)}Kart`)}</strong>
        </article>
      </div>
      <div class="control-strip pit-controls">
        <strong>${t("raceOps")}</strong>
        <label>${t("recordTeam")}
          <select data-live="teamId">
            ${state.teams.map((team) => `<option value="${team.id}" ${state.liveEntry.teamId === team.id ? "selected" : ""}>${team.name}</option>`).join("")}
          </select>
        </label>
        <label>${t("recordDriver")}
          <select data-live="driverId">
            ${state.drivers.map((driver) => `<option value="${driver.id}" ${(state.liveEntry.driverId || currentDriverIdForTeam(state.liveEntry.teamId)) === driver.id ? "selected" : ""}>${driver.name}</option>`).join("")}
          </select>
        </label>
        <label>${t("lapTime")} <input type="number" min="1" step="0.01" value="${state.liveEntry.lapTime}" data-live="lapTime" /></label>
        <label>${t("pitDuration")} <input type="number" min="0" step="1" value="${state.liveEntry.pitDuration}" data-live="pitDuration" /></label>
        <label>${t("fuel")} <input type="range" min="0" max="100" value="${state.race.fuel}" data-field="fuel" /></label>
        <label>${t("kartPool")}
          <select data-field="kartPool">
            <option value="fast" ${getTeamKartCondition(state.liveEntry.teamId || state.teams[0]?.id) === "fast" ? "selected" : ""}>${t("fastKart")}</option>
            <option value="neutral" ${getTeamKartCondition(state.liveEntry.teamId || state.teams[0]?.id) === "neutral" ? "selected" : ""}>${t("neutralKart")}</option>
            <option value="slow" ${getTeamKartCondition(state.liveEntry.teamId || state.teams[0]?.id) === "slow" ? "selected" : ""}>${t("slowKart")}</option>
          </select>
        </label>
        <button data-action="lap">${t("addLap")}</button>
        <button data-action="pit">${t("addPit")}</button>
        <button class="ghost-btn" data-action="undo-event">${t("undoLast")}</button>
      </div>
      <div class="priority-board">
        <div class="panel-title">
          <h3>${t("priority")}</h3>
          <strong>${globalAlerts.length}</strong>
        </div>
        ${globalAlerts.length ? globalAlerts.map((item) => `<p class="${item.level}"><strong>${item.team.name}</strong>${item.hint}</p>`).join("") : `<p class="clear"><strong>${t("compliant")}</strong>按当前计划执行。</p>`}
      </div>
      <div class="source-board">
        <div class="panel-title">
          <h3>${t("dataSource")}</h3>
          <strong>${sourceLabel(state.timing?.source || "manual")}</strong>
        </div>
        ${sourceItems.map((item) => `<p>${item}</p>`).join("")}
      </div>
      <div class="kart-assessment-board">
        <div class="panel-title">
          <h3>${t("kartAssessment")}</h3>
          <strong>${t("sourceCalculated")}</strong>
        </div>
        ${state.teams.map((team) => {
          const assessment = kartConditionAssessment(team.id);
          const confirmed = assessment.current === assessment.condition;
          return `
            <p class="${assessment.condition}">
              <span>${team.name}</span>
              <strong>${t(`${assessment.condition}Kart`)}</strong>
              <em>${t("currentCondition")} ${t(`${assessment.current}Kart`)} · ${t("suggestedCondition")} ${t(`${assessment.condition}Kart`)}</em>
              <em>${t("confidence")} ${assessment.confidence} · ${t("sample")} ${assessment.sample} · ${t("delta")} ${assessment.delta === null ? "-" : `${assessment.delta >= 0 ? "+" : ""}${assessment.delta.toFixed(2)}s`}</em>
              <small>${assessment.reason}</small>
              <button data-action="confirm-kart-condition" data-team-id="${team.id}" data-condition="${assessment.condition}" ${confirmed ? "disabled" : ""}>${confirmed ? t("conditionConfirmed") : t("confirmCondition")}</button>
            </p>
          `;
        }).join("")}
      </div>
      <div class="opponent-board">
        <div class="panel-title">
          <h3>${t("opponentForecast")}</h3>
          <strong>${state.opponents.length}</strong>
        </div>
        ${state.opponents.length ? state.opponents.map((opponent) => {
          const forecast = opponentForecast(opponent);
          return `
            <p>
              <span>${t("car")} ${opponent.carNo} · ${opponent.name}</span>
              <strong>${forecast.lapsMin}-${forecast.lapsMax} ${t("lapsUnit")}</strong>
              <em>P${opponent.positionMin || "?"}-P${opponent.positionMax || "?"} · ${opponent.paceMin || "?"}-${opponent.paceMax || "?"}s · ${t("confidence")} ${forecast.confidence}</em>
              <small>${t("gapToUs")} ${Number(opponent.gapLaps || 0) >= 0 ? "+" : ""}${opponent.gapLaps || 0} ${t("lapsUnit")} · ${t("lastPit")} ${forecast.pitWindow}</small>
            </p>
          `;
        }).join("") : `<p><span>${t("opponents")}</span><em>暂无对手观察</em></p>`}
      </div>
      <div class="next-pit-board">
        <div class="panel-title">
          <h3>${t("nextPit")}</h3>
          <strong>${state.teams.length}</strong>
        </div>
        ${nextPitRows().map((row) => `
          <p class="${row.level}">
            <span>${row.team.name}</span>
            <strong>${row.status}</strong>
            <em>${driverName(row.currentDriver)} -> ${driverName(row.nextDriver)}</em>
          </p>
        `).join("")}
      </div>
      <div class="flag-response">
        <div class="panel-title">
          <h3>${t("flagResponse")}</h3>
          <strong class="flag-text ${state.race.flag}">${t(state.race.flag)}</strong>
        </div>
        ${flagResponse().map((item) => `<p>${item}</p>`).join("")}
      </div>
      <div class="event-log">
        <div class="panel-title">
          <h3>${t("recentEvents")}</h3>
          <strong>${state.events.length}</strong>
        </div>
        ${state.events.length ? state.events.slice(-7).reverse().map((event) => `
          <p>
            <span>${formatSeconds(event.at || 0)} · ${event.type}</span>
            <strong>${event.team || ""}</strong>
            <em>${event.note || ""}</em>
          </p>
        `).join("") : `<p class="empty-event">${t("noEvents")}</p>`}
      </div>
      <div class="pit-team-grid">
        ${cards}
      </div>
    </section>
  `;
}

function renderStrategy() {
  const conflicts = detectJointConflicts();
  return `
    <section class="toolbar">
      <label>${t("planMode")}
        <select data-field="planMode">
          <option value="time" ${state.planMode === "time" ? "selected" : ""}>${t("byTime")}</option>
          <option value="laps" ${state.planMode === "laps" ? "selected" : ""}>${t("byLaps")}</option>
        </select>
      </label>
    </section>
    <section class="strategy-overview">
      <article class="table-card">
        <div class="panel-title">
          <h3>${t("jointPlan")}</h3>
          <strong>${formatMinutes(ruleValue("raceMinutes"))}</strong>
        </div>
        <div class="time-ruler">
          ${[0, 25, 50, 75, 100].map((mark) => `<span style="left:${mark}%">${formatMinutes((ruleValue("raceMinutes") * mark) / 100)}</span>`).join("")}
        </div>
        ${state.teams.map((team) => renderTeamTimeline(team)).join("")}
      </article>
      <article class="table-card">
        <div class="panel-title">
          <h3>${t("compliance")}</h3>
          <strong>${state.teams.length}</strong>
        </div>
        <div class="compliance-grid">
          ${state.teams.map((team) => renderCompliance(team)).join("")}
        </div>
      </article>
    </section>
    <section class="table-card conflict-panel">
      <div class="panel-title">
        <h3>${t("conflicts")}</h3>
        <strong>${conflicts.length}</strong>
      </div>
      ${conflicts.length ? conflicts.map((conflict, index) => `
        <p class="${conflict.severity}">
          <span>${conflict.type === "driver" ? t("driverOverlap") : t("pitCluster")} · ${formatMinutes(conflict.at)}</span>
          <strong>${conflict.message}</strong>
          <em>${t("suggestion")}: ${conflictSuggestion(conflict)}</em>
          <button data-action="preview-conflict" data-conflict-index="${index}">${t("previewPlan")}</button>
        </p>
      `).join("") : `<div class="alerts ok"><p>${t("compliant")}</p></div>`}
    </section>
    ${state.strategyPreview ? renderStrategyPreview() : ""}
    <section class="strategy-grid">
      ${state.teams.map((team) => renderStintTable(team)).join("")}
    </section>
  `;
}

function renderStrategyPreview() {
  const preview = state.strategyPreview;
  const analysis = preview.analysis;
  return `
    <section class="table-card preview-panel">
      <div class="panel-title">
        <div>
          <h3>${t("previewAdjustment")}</h3>
          <p class="muted">${preview.title}</p>
        </div>
        <button data-action="clear-preview">${t("clearPreview")}</button>
      </div>
      <div class="preview-changes">
        ${preview.changes.map((change) => `<p>${change}</p>`).join("")}
      </div>
      <div class="preview-analysis">
        <article>
          <span>${t("conflictDelta")}</span>
          <strong>${analysis.currentConflicts} -> ${analysis.previewConflicts}</strong>
        </article>
        <article>
          <span>${t("ruleDelta")}</span>
          <strong>${analysis.currentRuleRisks} -> ${analysis.previewRuleRisks}</strong>
        </article>
        <article class="wide">
          <span>${t("driverTimeDelta")}</span>
          <strong>${analysis.driverDeltas.length ? analysis.driverDeltas.map((row) => `${row.team} ${row.driver}: ${row.before}min -> ${row.after}min`).join(" / ") : t("noChange")}</strong>
        </article>
      </div>
      <div class="time-ruler">
        ${[0, 25, 50, 75, 100].map((mark) => `<span style="left:${mark}%">${formatMinutes((ruleValue("raceMinutes") * mark) / 100)}</span>`).join("")}
      </div>
      ${state.teams.map((team) => renderTeamTimeline(team, preview.stints)).join("")}
    </section>
  `;
}

function renderTeamTimeline(team, stintsSource = state.stints) {
  let cursor = 0;
  const raceMinutes = Math.max(1, ruleValue("raceMinutes"));
  const rows = (stintsSource[team.id] || []).map((stint, index) => {
    const start = cursor;
    const width = Math.max(1.5, (stint.minutes / raceMinutes) * 100);
    const left = (start / raceMinutes) * 100;
    cursor += Number(stint.minutes || 0) + ruleValue("mandatoryPitSeconds") / 60;
    return `
      <div class="stint-block tone-${index % 4}" style="left:${left}%;width:${width}%" title="${driverName(stint.driverId)} · ${stint.minutes}min">
        <strong>${index + 1}</strong>
        <span>${driverName(stint.driverId)}</span>
      </div>
      ${index < (stintsSource[team.id] || []).length - 1 ? `<i class="pit-marker" style="left:${Math.min(100, (cursor / raceMinutes) * 100)}%"></i>` : ""}
    `;
  }).join("");
  return `
    <div class="team-timeline">
      <div class="timeline-label">
        <strong>${team.name}</strong>
        <span>${t("car")} ${team.carNo}</span>
      </div>
      <div class="timeline-track">${rows}</div>
    </div>
  `;
}

function renderCompliance(team) {
  const rows = complianceRows(team.id);
  return `
    <div class="compliance-card">
      <h4>${team.name}</h4>
      ${rows.map((row) => `
        <div class="driver-compliance ${row.state}">
          <span>${driverName(row.driverId)}</span>
          <strong>${row.minutes}min</strong>
          <small>${row.min}-${row.max}min</small>
        </div>
      `).join("")}
    </div>
  `;
}

function renderStintTable(team) {
  const warnings = validateTeam(team.id);
  return `
    <article class="table-card">
      <div class="panel-title">
        <h3>${team.name}</h3>
        <button data-action="add-stint" data-team="${team.id}">${t("addStint")}</button>
      </div>
      <table>
        <thead><tr><th>#</th><th>${t("driver")}</th><th>${t("stintMinutes")}</th><th>${t("targetLaps")}</th><th>${t("startTime")}</th></tr></thead>
        <tbody>
          ${(state.stints[team.id] || []).map((stint, index) => `
            <tr>
              <td>${index + 1}</td>
              <td><select data-stint-driver="${team.id}:${index}">${state.drivers.map((driver) => `<option value="${driver.id}" ${driver.id === stint.driverId ? "selected" : ""}>${driver.name}</option>`).join("")}</select></td>
              <td><input type="number" min="1" max="90" value="${stint.minutes}" data-stint-minutes="${team.id}:${index}" /></td>
              <td><input type="number" min="1" value="${stint.targetLaps}" data-stint-laps="${team.id}:${index}" /></td>
              <td>${formatSeconds(teamStintStartSeconds(team.id, index))}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
      <div class="alerts ${warnings.length ? "" : "ok"}">
        ${warnings.length ? warnings.map((warning) => `<p>${warning}</p>`).join("") : `<p>${t("compliant")}</p>`}
      </div>
    </article>
  `;
}

function renderDrivers() {
  return `
    <section class="toolbar"><button data-action="add-driver">${t("addDriver")}</button></section>
    <section class="driver-grid">
      ${state.drivers.map((driver) => `
        <article class="driver-card">
          <div class="card-heading">
            <input class="name-input" value="${driver.name}" data-driver="${driver.id}:name" />
            <button class="danger-btn" data-action="delete-driver" data-driver-id="${driver.id}">${t("deleteDriver")}</button>
          </div>
          <div class="form-grid">
            <label>${t("weightKg")}<input type="number" value="${driver.weight}" data-driver="${driver.id}:weight" /></label>
            <label>${t("pace")}<input type="number" step="0.1" value="${driver.pace}" data-driver="${driver.id}:pace" /></label>
            <label>${t("consistency")}<input type="number" step="0.05" value="${driver.consistency}" data-driver="${driver.id}:consistency" /></label>
          </div>
          <textarea data-driver="${driver.id}:notes">${driver.notes || ""}</textarea>
        </article>
      `).join("")}
    </section>
  `;
}

function renderTeams() {
  return `
    <section class="toolbar"><button data-action="add-team">${t("addTeam")}</button></section>
    <section class="grid two">
      ${state.teams.map((team) => {
        const totals = getDriverTotals(team.id);
        const avgWeight = state.drivers.reduce((sum, driver) => sum + Number(driver.weight || 0), 0) / state.drivers.length;
        const ballast = Math.max(0, Math.min(ruleValue("kartBallastCapKg"), ruleValue("ballastTargetKg") - avgWeight));
        return `
          <article class="table-card">
            <div class="panel-title">
              <div class="team-edit">
                <input class="name-input" value="${team.name}" data-team="${team.id}:name" />
                <input value="${team.carNo}" data-team="${team.id}:carNo" aria-label="car number" />
              </div>
              <button class="danger-btn" data-action="delete-team" data-team-id="${team.id}">${t("deleteTeam")}</button>
            </div>
            <div class="metrics">
              <article><span>${t("car")}</span><strong>${team.carNo}</strong></article>
              <article><span>${t("avgKg")}</span><strong>${avgWeight.toFixed(1)}</strong></article>
              <article><span>${t("ballast")}</span><strong>${ballast.toFixed(1)}</strong></article>
              <article><span>${t("stintsCount")}</span><strong>${state.stints[team.id]?.length || 0}</strong></article>
            </div>
            <table>
              <thead><tr><th>${t("driver")}</th><th>${t("totalMinutes")}</th></tr></thead>
              <tbody>${Object.entries(totals).map(([id, minutes]) => `<tr><td>${driverName(id)}</td><td>${minutes}</td></tr>`).join("")}</tbody>
            </table>
          </article>
        `;
      }).join("")}
    </section>
  `;
}

function renderRules() {
  const draft = state.ruleDraft || {};
  const editable = draft.parsed || state.rules || defaultRulePreset;
  const limits = editable.driverLimitsByCount || {};
  return `
    <section class="rule-import table-card">
      <div class="panel-title">
        <div>
          <h3>${t("uploadRules")}</h3>
          <p class="muted">支持读取文本类规则文件；上传后只作为预填，所有规则都可以由车队经理编辑并确认。</p>
        </div>
        <input type="file" accept=".txt,.md,.csv,.pdf" data-rule-file />
      </div>
      <div class="toolbar">
        <button data-action="load-crkc">${t("loadCrkcPreset")}</button>
      </div>
      <div class="rule-editor">
        <label>${t("ruleSummary")}
          <textarea data-rule-summary placeholder="上传文件后会在这里生成摘要">${draft.summary || ""}</textarea>
        </label>
        <label>${t("ruleNotes")}
          <textarea data-rule-notes placeholder="例如：车手会临时通知、特殊进站流程、罚则变化">${draft.notes || ""}</textarea>
        </label>
      </div>
    </section>
    <section class="table-card">
      <div class="panel-title">
        <h3>${t("ruleEditor")}</h3>
        <button data-action="confirm-rules">${t("saveRules")}</button>
      </div>
      <div class="rule-fields">
        <label>${t("raceName")}<input value="${editable.presetName || ""}" data-rule-parsed="presetName" /></label>
        <label>${t("raceMinutes")}<input type="number" min="1" value="${editable.raceMinutes}" data-rule-parsed="raceMinutes" /></label>
        <label>${t("extraLap")}
          <select data-rule-parsed="extraLap">
            <option value="true" ${editable.extraLap ? "selected" : ""}>${t("yes")}</option>
            <option value="false" ${!editable.extraLap ? "selected" : ""}>${t("no")}</option>
          </select>
        </label>
        <label>${t("minDrivers")}<input type="number" min="1" value="${editable.minDrivers}" data-rule-parsed="minDrivers" /></label>
        <label>${t("maxDrivers")}<input type="number" min="1" value="${editable.maxDrivers}" data-rule-parsed="maxDrivers" /></label>
        <label>${t("minStints")}<input type="number" min="1" value="${editable.minStints}" data-rule-parsed="minStints" /></label>
        <label>${t("pitSeconds")}<input type="number" min="0" value="${editable.mandatoryPitSeconds}" data-rule-parsed="mandatoryPitSeconds" /></label>
        <label>${t("pitToleranceSeconds")}<input type="number" min="0" value="${editable.pitWindowToleranceSeconds || 0}" data-rule-parsed="pitWindowToleranceSeconds" /></label>
        <label>${t("maxStintMinutes")}<input type="number" min="1" value="${editable.maxSingleStintMinutes}" data-rule-parsed="maxSingleStintMinutes" /></label>
        <label>${t("ballastTarget")}<input type="number" min="0" value="${editable.ballastTargetKg}" data-rule-parsed="ballastTargetKg" /></label>
        <label>${t("kartBallastCap")}<input type="number" min="0" value="${editable.kartBallastCapKg}" data-rule-parsed="kartBallastCapKg" /></label>
      </div>
      <h3 class="subheading">${t("driverLimits")}</h3>
      <div class="limit-grid">
        ${[2, 3, 4, 5, 6].map((count) => `
          <div class="limit-row">
            <strong>${count} ${t("drivers")}</strong>
            <label>${t("minLabel")}<input type="number" min="0" value="${limits[count]?.min ?? 0}" data-driver-limit="${count}:min" /></label>
            <label>${t("maxLabel")}<input type="number" min="0" value="${limits[count]?.max ?? 0}" data-driver-limit="${count}:max" /></label>
          </div>
        `).join("")}
      </div>
      <label class="wide-label">${t("penalties")}
        <textarea data-rule-parsed="penaltyNotes">${editable.penaltyNotes || ""}</textarea>
      </label>
    </section>
    <section class="rules">
      <article><strong>${ruleValue("raceMinutes") / 60}h + ${ruleValue("extraLap") ? `1 ${t("lap")}` : `0 ${t("lap")}`}</strong><span>比赛总时间计入撞车、故障、红旗和赛道受阻。</span></article>
      <article><strong>${ruleValue("minDrivers")}-${ruleValue("maxDrivers")} ${t("drivers")}</strong><span>车手人数范围可按赛事规则调整。</span></article>
      <article><strong>${ruleValue("minStints")} ${t("stintsCount")}</strong><span>至少 ${ruleValue("minStints")} 棒，即至少 ${Math.max(0, ruleValue("minStints") - 1)} 次换人。</span></article>
      <article><strong>${ruleValue("mandatoryPitSeconds")} sec pit</strong><span>每次换人从 P in 到 P out 必须满 ${Math.round(ruleValue("mandatoryPitSeconds") / 60)}min。</span></article>
      <article><strong>${ruleValue("maxSingleStintMinutes")}min</strong><span>单棒最高 ${ruleValue("maxSingleStintMinutes")}min，超时触发罚圈风险。</span></article>
      <article><strong>${ruleValue("ballastTargetKg")} kg target</strong><span>平均配重目标 ${ruleValue("ballastTargetKg")} kg，车辆配重上限 ${ruleValue("kartBallastCapKg")} kg。</span></article>
    </section>
  `;
}

function renderData() {
  const schema = [
    "type: lap | pit | standing | race",
    "team / carNo: 车组名或车号",
    "driver: 车手名，可选",
    "lap: 圈数，可选",
    "time: 圈速秒数，用于 lap",
    "duration: 进站秒数，用于 pit",
    "position: 名次，可选",
    "remaining: 剩余秒数，可选",
  ];
  return `
    <section class="data-grid">
      <article class="table-card opponent-editor">
        <div class="panel-title">
          <h3>${t("opponents")}</h3>
          <button data-action="add-opponent">${t("addOpponent")}</button>
        </div>
        <p class="muted">这里录入粗颗粒度观察即可：大概名次、大概圈速范围、和我们差几圈、最近是否进站。预测会以区间和置信度呈现。</p>
        ${state.opponents.map((opponent) => {
          const forecast = opponentForecast(opponent);
          return `
            <div class="opponent-card">
              <div class="panel-title">
                <div class="team-edit">
                  <input value="${opponent.name}" data-opponent="${opponent.id}:name" />
                  <input value="${opponent.carNo}" data-opponent="${opponent.id}:carNo" aria-label="opponent car number" />
                </div>
                <button class="danger-btn" data-action="delete-opponent" data-opponent-id="${opponent.id}">${t("deleteOpponent")}</button>
              </div>
              <div class="opponent-fields">
                <label>${t("positionRange")}<span><input type="number" value="${opponent.positionMin || ""}" data-opponent="${opponent.id}:positionMin" /><input type="number" value="${opponent.positionMax || ""}" data-opponent="${opponent.id}:positionMax" /></span></label>
                <label>${t("paceRange")}<span><input type="number" step="0.1" value="${opponent.paceMin || ""}" data-opponent="${opponent.id}:paceMin" /><input type="number" step="0.1" value="${opponent.paceMax || ""}" data-opponent="${opponent.id}:paceMax" /></span></label>
                <label>${t("gapToUs")}<input type="number" step="1" value="${opponent.gapLaps || 0}" data-opponent="${opponent.id}:gapLaps" /></label>
                <label>${t("lastPit")}
                  <select data-opponent="${opponent.id}:lastPitAge">
                    <option value="unknown" ${opponent.lastPitAge === "unknown" ? "selected" : ""}>未知</option>
                    <option value="just" ${opponent.lastPitAge === "just" ? "selected" : ""}>刚进</option>
                    <option value="10" ${opponent.lastPitAge === "10" ? "selected" : ""}>约10min前</option>
                    <option value="20" ${opponent.lastPitAge === "20" ? "selected" : ""}>约20min前</option>
                    <option value="30" ${opponent.lastPitAge === "30" ? "selected" : ""}>约30min前</option>
                    <option value="40" ${opponent.lastPitAge === "40" ? "selected" : ""}>40min前+</option>
                  </select>
                </label>
                <label>${t("kartPool")}
                  <select data-opponent="${opponent.id}:condition">
                    <option value="fast" ${opponent.condition === "fast" ? "selected" : ""}>${t("fastKart")}</option>
                    <option value="neutral" ${opponent.condition === "neutral" ? "selected" : ""}>${t("neutralKart")}</option>
                    <option value="slow" ${opponent.condition === "slow" ? "selected" : ""}>${t("slowKart")}</option>
                  </select>
                </label>
                <label class="wide-label">${t("notes")}<textarea data-opponent="${opponent.id}:notes">${opponent.notes || ""}</textarea></label>
              </div>
              <div class="opponent-forecast-line">
                <strong>${t("opponentForecast")}: ${forecast.lapsMin}-${forecast.lapsMax} ${t("lapsUnit")}</strong>
                <span>${t("confidence")} ${forecast.confidence} · ${t("lastPit")} ${forecast.pitWindow}</span>
              </div>
            </div>
          `;
        }).join("")}
      </article>
      <article class="table-card">
        <h3>${t("importTitle")}</h3>
        <p class="muted">CSV 会先转换成统一计时记录，再写入圈速、进站和名次数据。兼容旧格式：team,driver,lap,time,position。</p>
        <textarea class="import-box" placeholder="${t("importPlaceholder")}" data-import></textarea>
        <button data-action="import">${t("saveImport")}</button>
      </article>
      <article class="table-card">
        <div class="panel-title">
          <h3>${t("timingAdapter")}</h3>
          <strong>${t("adapterReady")}</strong>
        </div>
        <div class="metrics">
          <article><span>${t("adapterStatus")}</span><strong>${sourceLabel(state.timing?.connectionStatus || "manual")}</strong></article>
          <article><span>${t("source")}</span><strong>${sourceLabel(state.timing?.source || "manual")}</strong></article>
          <article><span>${t("accepted")}</span><strong>${state.timing?.acceptedRecords || 0}</strong></article>
          <article><span>${t("rejected")}</span><strong>${state.timing?.rejectedRecords || 0}</strong></article>
        </div>
        <p class="muted">后续真实计时系统只需要映射成下面的统一格式，可来自 API、WebSocket、局域网 feed 或定时导出的 CSV/JSON 文件。</p>
        <h3 class="subheading">${t("adapterSchema")}</h3>
        <div class="schema-list">
          ${schema.map((item) => `<code>${item}</code>`).join("")}
        </div>
        <button data-action="export">${t("exportJson")}</button>
      </article>
    </section>
  `;
}

function renderReview() {
  const lapCount = state.laps.length;
  const pitCount = state.pits.length;
  const avgLap = lapCount ? state.laps.reduce((sum, lap) => sum + lap.time, 0) / lapCount : 0;
  const driverRows = state.drivers.map((driver) => {
    const laps = state.laps.filter((lap) => lap.driverId === driver.id || lap.driver === driver.name);
    const avg = laps.length ? laps.reduce((sum, lap) => sum + Number(lap.time), 0) / laps.length : null;
    return { driver, laps: laps.length, avg };
  }).filter((row) => row.laps > 0);
  const pitRows = state.teams.map((team) => {
    const pits = state.pits.filter((pit) => pit.teamId === team.id || pit.team === team.name);
    const avg = pits.length ? pits.reduce((sum, pit) => sum + Number(pit.duration || 0), 0) / pits.length : null;
    return { team, count: pits.length, avg };
  }).filter((row) => row.count > 0);
  return `
    <section class="grid two">
      <article class="table-card">
        <h3>${t("raceSummary")}</h3>
        <div class="metrics">
          <article><span>${t("laps")}</span><strong>${lapCount}</strong></article>
          <article><span>${t("pits")}</span><strong>${pitCount}</strong></article>
          <article><span>${t("avgLap")}</span><strong>${avgLap ? avgLap.toFixed(2) : "-"}</strong></article>
          <article><span>${t("events")}</span><strong>${state.events.length}</strong></article>
        </div>
      </article>
      <article class="table-card">
        <h3>${t("recentLaps")}</h3>
        <table>
          <thead><tr><th>${t("team")}</th><th>${t("driver")}</th><th>${t("lap")}</th><th>${t("time")}</th></tr></thead>
          <tbody>${state.laps.slice(-8).reverse().map((lap) => `<tr><td>${lap.team}</td><td>${lap.driver}</td><td>${lap.lap}</td><td>${lap.time}</td></tr>`).join("")}</tbody>
        </table>
      </article>
      <article class="table-card">
        <h3>${t("actualAvg")}</h3>
        <table>
          <thead><tr><th>${t("driver")}</th><th>${t("laps")}</th><th>${t("actualAvg")}</th><th>${t("preset")}</th></tr></thead>
          <tbody>${driverRows.map((row) => `<tr><td>${row.driver.name}</td><td>${row.laps}</td><td>${row.avg?.toFixed(2)}</td><td>${row.driver.pace}</td></tr>`).join("")}</tbody>
        </table>
      </article>
      <article class="table-card">
        <h3>${t("pitLoss")}</h3>
        <table>
          <thead><tr><th>${t("team")}</th><th>${t("pits")}</th><th>${t("avgDuration")}</th></tr></thead>
          <tbody>${pitRows.map((row) => `<tr><td>${row.team.name}</td><td>${row.count}</td><td>${row.avg?.toFixed(1)}s</td></tr>`).join("")}</tbody>
        </table>
      </article>
    </section>
  `;
}

function renderSettings() {
  return `
    <section class="settings-grid">
      <article class="table-card">
        <div class="panel-title">
          <h3>${t("quickStart")}</h3>
          <strong>${APP_VERSION}</strong>
        </div>
        <div class="tutorial-list">
          <section>
            <h4>${t("tutorialPrep")}</h4>
            <p>1. 在「规则」确认比赛时长、强制进站、车手时长限制。</p>
            <p>2. 在「车手」填写体重、基准圈速和稳定性。</p>
            <p>3. 在「车组」确认车号和车组；在「策略」安排每棒车手、时长(min)和目标圈数。</p>
            <p>4. 检查「联合冲突」，必要时点击「预览调整方案」。</p>
          </section>
          <section>
            <h4>${t("tutorialLive")}</h4>
            <p>1. 回到「控制台」，点击「开始比赛」后倒计时才会启动。</p>
            <p>2. 每次拿到圈速或进站耗时后，用「记录圈速 / 记录进站」录入。</p>
            <p>3. 用旗语按钮切换绿/黄/红旗；用「车况」记录当前车况。</p>
            <p>4. 查看优先级、下一进站、车况判定、对手粗预测；建议只作辅助，由经理确认。</p>
          </section>
          <section>
            <h4>${t("tutorialReview")}</h4>
            <p>1. 比赛后进入「复盘」查看圈速、进站和事件统计。</p>
            <p>2. 在「数据」导出 JSON 备份，保留本场比赛数据。</p>
            <p>3. 如果换设备或清缓存，用本页「导入 JSON」恢复。</p>
          </section>
        </div>
      </article>
      <article class="table-card">
        <div class="panel-title">
          <h3>${t("backupRestore")}</h3>
          <strong>${t("dataSource")}</strong>
        </div>
        <p class="muted">${t("demoNotice")}</p>
        <div class="toolbar">
          <button data-action="export">${t("exportBackup")}</button>
          <label class="file-button">${t("importJson")}<input type="file" accept=".json,application/json" data-state-file /></label>
        </div>
      </article>
      <article class="table-card">
        <h3>${t("limitations")}</h3>
        <div class="tutorial-list compact">
          <p>未接入真实计时系统；对手预测依赖人工粗略观察。</p>
          <p>未启用账号和云同步；浏览器清缓存会丢失本地数据。</p>
          <p>车况判定和策略建议尚未用历史比赛数据校准。</p>
          <p>当前适合 Demo/内测，不建议作为正式裁判或唯一决策依据。</p>
        </div>
      </article>
    </section>
  `;
}

function bindEvents() {
  document.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeTab = button.dataset.tab;
      render();
    });
  });
  document.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => handleAction(button.dataset.action, button));
  });
  document.querySelectorAll("[data-rule-file]").forEach((input) => {
    input.addEventListener("change", () => handleRuleFile(input.files?.[0]));
  });
  document.querySelectorAll("[data-state-file]").forEach((input) => {
    input.addEventListener("change", () => importStateFile(input.files?.[0]));
  });
  document.querySelectorAll("[data-rule-summary], [data-rule-notes]").forEach((input) => {
    input.addEventListener("change", () => {
      if (input.dataset.ruleSummary !== undefined) state.ruleDraft.summary = input.value;
      if (input.dataset.ruleNotes !== undefined) state.ruleDraft.notes = input.value;
      saveState();
    });
  });
  document.querySelectorAll("[data-rule-parsed]").forEach((input) => {
    const updateRuleField = (shouldRender = false) => {
      if (!state.ruleDraft.parsed) state.ruleDraft.parsed = structuredClone(state.rules);
      const key = input.dataset.ruleParsed;
      state.ruleDraft.parsed[key] = input.value === "true" ? true : input.value === "false" ? false : input.type === "number" ? Number(input.value) : input.value;
      state.ruleDraft.summary = buildRuleSummary(state.ruleDraft.fileName || "manual rules", state.ruleDraft.parsed, state.ruleDraft.summary || "");
      if (shouldRender) render();
      else saveState();
    };
    input.addEventListener("change", () => updateRuleField(true));
    if (input.tagName !== "SELECT") input.addEventListener("input", () => updateRuleField(false));
  });
  document.querySelectorAll("[data-driver-limit]").forEach((input) => {
    const updateDriverLimit = (shouldRender = false) => {
      if (!state.ruleDraft.parsed) state.ruleDraft.parsed = structuredClone(state.rules);
      const [count, key] = input.dataset.driverLimit.split(":");
      if (!state.ruleDraft.parsed.driverLimitsByCount) state.ruleDraft.parsed.driverLimitsByCount = {};
      if (!state.ruleDraft.parsed.driverLimitsByCount[count]) state.ruleDraft.parsed.driverLimitsByCount[count] = { min: 0, max: 0 };
      state.ruleDraft.parsed.driverLimitsByCount[count][key] = Number(input.value);
      if (shouldRender) render();
      else saveState();
    };
    input.addEventListener("change", () => updateDriverLimit(true));
    input.addEventListener("input", () => updateDriverLimit(false));
  });
  document.querySelectorAll("[data-field]").forEach((field) => {
    field.addEventListener("input", () => {
      if (field.dataset.field === "flag") state.race.flag = field.value;
      if (field.dataset.field === "fuel") state.race.fuel = Number(field.value);
      if (field.dataset.field === "kartPool") setTeamKartCondition(state.liveEntry.teamId || state.teams[0]?.id, field.value);
      if (field.dataset.field === "planMode") state.planMode = field.value;
      render();
    });
  });
  document.querySelectorAll("[data-live]").forEach((field) => {
    field.addEventListener("change", () => {
      const key = field.dataset.live;
      state.liveEntry[key] = field.type === "number" ? Number(field.value) : field.value;
      if (key === "teamId") state.liveEntry.driverId = currentDriverIdForTeam(field.value);
      render();
    });
  });
  document.querySelectorAll("[data-driver]").forEach((input) => {
    input.addEventListener("change", () => {
      const [id, key] = input.dataset.driver.split(":");
      const driver = state.drivers.find((item) => item.id === id);
      driver[key] = input.type === "number" ? Number(input.value) : input.value;
      render();
    });
  });
  document.querySelectorAll("[data-team]").forEach((input) => {
    input.addEventListener("change", () => {
      const [id, key] = input.dataset.team.split(":");
      const team = state.teams.find((item) => item.id === id);
      if (team) team[key] = input.value;
      render();
    });
  });
  document.querySelectorAll("[data-opponent]").forEach((input) => {
    input.addEventListener("change", () => {
      const [id, key] = input.dataset.opponent.split(":");
      const opponent = state.opponents.find((item) => item.id === id);
      if (!opponent) return;
      opponent[key] = input.type === "number" ? Number(input.value) : input.value;
      opponent.updatedAt = getElapsedSeconds();
      render();
    });
  });
  document.querySelectorAll("[data-stint-driver], [data-stint-minutes], [data-stint-laps]").forEach((input) => {
    input.addEventListener("change", () => {
      const attr = input.dataset.stintDriver || input.dataset.stintMinutes || input.dataset.stintLaps;
      const [teamId, index] = attr.split(":");
      const stint = state.stints[teamId][Number(index)];
      if (input.dataset.stintDriver) stint.driverId = input.value;
      if (input.dataset.stintMinutes) stint.minutes = Number(input.value);
      if (input.dataset.stintLaps) stint.targetLaps = Number(input.value);
      render();
    });
  });
}

function handleAction(action, source) {
  if (action === "lang") state.lang = state.lang === "zh" ? "en" : "zh";
  if (action === "reset") state = structuredClone(demoState);
  if (action === "flag") state.race.flag = source.dataset.flag;
  if (action === "load-crkc") loadRulePreset(crkcEntertainmentPreset);
  if (action === "race") toggleRace();
  if (action === "add-driver") state.drivers.push({ id: crypto.randomUUID(), name: state.lang === "zh" ? "新车手" : "New Driver", weight: 75, pace: 60, consistency: 0.5, notes: "" });
  if (action === "delete-driver") deleteDriver(source.dataset.driverId);
  if (action === "add-team") addTeam();
  if (action === "delete-team") deleteTeam(source.dataset.teamId);
  if (action === "add-opponent") addOpponent();
  if (action === "delete-opponent") deleteOpponent(source.dataset.opponentId);
  if (action === "add-stint") state.stints[source.dataset.team].push({ driverId: state.drivers[0].id, minutes: 40, targetLaps: 40 });
  if (action === "lap") addManualLap();
  if (action === "pit") addManualPit();
  if (action === "undo-event") undoLastEvent();
  if (action === "confirm-kart-condition") setTeamKartCondition(source.dataset.teamId, source.dataset.condition);
  if (action === "import") importCsv();
  if (action === "export") exportJson();
  if (action === "confirm-rules") confirmRules();
  if (action === "preview-conflict") previewConflict(Number(source.dataset.conflictIndex));
  if (action === "clear-preview") state.strategyPreview = null;
  render();
}

function previewConflict(index) {
  const conflict = detectJointConflicts()[index];
  if (!conflict) return;
  state.strategyPreview = buildConflictPreview(conflict);
}

function toggleRace() {
  if (state.race.status === "running") {
    state.race.elapsedWhenPaused = getElapsedSeconds();
    state.race.startedAt = null;
    state.race.status = "paused";
  } else {
    state.race.startedAt = Date.now();
    state.race.status = "running";
  }
}

function deleteDriver(driverId) {
  if (state.drivers.length <= 1) return;
  const replacement = state.drivers.find((driver) => driver.id !== driverId)?.id;
  state.drivers = state.drivers.filter((driver) => driver.id !== driverId);
  Object.values(state.stints).forEach((stints) => {
    stints.forEach((stint) => {
      if (stint.driverId === driverId) stint.driverId = replacement;
    });
  });
}

function addTeam() {
  const id = crypto.randomUUID();
  state.teams.push({ id, name: `Z-Lap ${state.teams.length + 1}队`, carNo: String(30 + state.teams.length), currentStint: 0 });
  state.stints[id] = [
    { driverId: state.drivers[0]?.id, minutes: 45, targetLaps: 45 },
    { driverId: state.drivers[1]?.id || state.drivers[0]?.id, minutes: 45, targetLaps: 45 },
  ];
}

function addOpponent() {
  state.opponents.push({
    id: crypto.randomUUID(),
    name: `对手 ${state.opponents.length + 1}`,
    carNo: String(40 + state.opponents.length),
    positionMin: 1,
    positionMax: 5,
    paceMin: 60,
    paceMax: 62,
    gapLaps: 0,
    lastPitAge: "unknown",
    condition: "neutral",
    notes: "",
    updatedAt: getElapsedSeconds(),
  });
}

function deleteOpponent(opponentId) {
  state.opponents = state.opponents.filter((opponent) => opponent.id !== opponentId);
}

function loadRulePreset(preset) {
  state.ruleDraft = {
    fileName: "preset",
    parsed: structuredClone(preset),
    notes: "",
    summary: buildRuleSummary(preset.presetName, preset, "preset"),
  };
}

function deleteTeam(teamId) {
  if (state.teams.length <= 1) return;
  const team = state.teams.find((item) => item.id === teamId);
  state.teams = state.teams.filter((team) => team.id !== teamId);
  delete state.stints[teamId];
  if (team) state.laps = state.laps.filter((lap) => lap.team !== team.name);
}

async function handleRuleFile(file) {
  if (!file) return;
  const buffer = await file.arrayBuffer();
  const text = new TextDecoder("utf-8", { fatal: false }).decode(buffer);
  const parsed = parseRuleText(text);
  state.ruleDraft = {
    fileName: file.name,
    parsed,
    notes: state.ruleDraft?.notes || "",
    summary: buildRuleSummary(file.name, parsed, text),
  };
  render();
}

function parseRuleText(text) {
  const normalized = text.replace(/\s+/g, " ");
  const base = structuredClone(state.rules || defaultRulePreset);
  const raceHours = Number(normalized.match(/(\d+)\s*小时(?:正赛|.{0,8}加\s*1\s*圈|.{0,8}耐力)/)?.[1]);
  const raceMinutes = Number(normalized.match(/(\d+)\s*分钟(?:正赛|.{0,8}耐力)/)?.[1]);
  const minStints = Number(normalized.match(/至少\s*(\d+)\s*棒/)?.[1]) || base.minStints;
  const pitMinutes = Number(normalized.match(/停留\s*(\d+)\s*分钟|强制停车\s*(\d+)\s*分钟/)?.slice(1).find(Boolean));
  const maxSingle = Number(normalized.match(/单棒最高驾驶\s*时长\s*(\d+)\s*分钟|单棒最高\s*(\d+)\s*分钟/)?.slice(1).find(Boolean)) || base.maxSingleStintMinutes;
  const ballastTarget = Number(normalized.match(/平均\s*(\d+)\s*KG|平均\s*(\d+)\s*kg/)?.slice(1).find(Boolean)) || defaultRulePreset.ballastTargetKg;
  const ballastCap = Number(normalized.match(/配重上限\s*(\d+)\s*KG|最多配重\s*(\d+)\s*kg/)?.slice(1).find(Boolean)) || defaultRulePreset.kartBallastCapKg;

  return {
    ...base,
    presetName: normalized.includes("CRKC") ? "CRKC 导入规则" : base.presetName || "导入规则",
    raceMinutes: raceHours ? raceHours * 60 : raceMinutes || base.raceMinutes,
    extraLap: /加\s*1\s*圈/.test(normalized) || base.extraLap,
    mandatoryPitSeconds: pitMinutes ? pitMinutes * 60 : base.mandatoryPitSeconds,
    minStints,
    maxSingleStintMinutes: maxSingle,
    ballastTargetKg: ballastTarget,
    kartBallastCapKg: ballastCap,
  };
}

function buildRuleSummary(fileName, parsed, rawText) {
  const weak = rawText.length < 200 || rawText.includes("%PDF");
  const prefix = weak ? "文件可能是扫描/压缩 PDF，自动提取不完整。请核对并手动补充。" : `已读取 ${fileName}，请确认以下摘要。`;
  return [
    prefix,
    `比赛时长：${parsed.raceMinutes}min${parsed.extraLap ? " + 1 圈" : ""}`,
    `最低棒数：${parsed.minStints} 棒`,
    `强制进站：${parsed.mandatoryPitSeconds} 秒`,
    `单棒上限：${parsed.maxSingleStintMinutes}min`,
    `平均配重目标：${parsed.ballastTargetKg} kg，车辆配重上限：${parsed.kartBallastCapKg} kg`,
  ].join("\n");
}

function confirmRules() {
  collectRuleEditorFromDom();
  state.rules = { ...structuredClone(defaultRulePreset), ...state.rules, ...state.ruleDraft?.parsed };
  state.race.name = state.rules.presetName || state.race.name;
  state.events.push({ at: getElapsedSeconds(), type: "rules-confirmed", note: state.ruleDraft.summary });
}

function collectRuleEditorFromDom() {
  if (!state.ruleDraft.parsed) state.ruleDraft.parsed = structuredClone(state.rules);
  document.querySelectorAll("[data-rule-parsed]").forEach((input) => {
    const key = input.dataset.ruleParsed;
    state.ruleDraft.parsed[key] = input.value === "true" ? true : input.value === "false" ? false : input.type === "number" ? Number(input.value) : input.value;
  });
  document.querySelectorAll("[data-driver-limit]").forEach((input) => {
    const [count, key] = input.dataset.driverLimit.split(":");
    if (!state.ruleDraft.parsed.driverLimitsByCount) state.ruleDraft.parsed.driverLimitsByCount = {};
    if (!state.ruleDraft.parsed.driverLimitsByCount[count]) state.ruleDraft.parsed.driverLimitsByCount[count] = { min: 0, max: 0 };
    state.ruleDraft.parsed.driverLimitsByCount[count][key] = Number(input.value);
  });
}

function addManualLap() {
  const teamId = state.liveEntry.teamId || state.teams[0]?.id;
  const driverId = state.liveEntry.driverId || currentDriverIdForTeam(teamId);
  const team = state.teams.find((item) => item.id === teamId) || state.teams[0];
  if (!team) return;
  const time = Number(state.liveEntry.lapTime || state.drivers.find((driver) => driver.id === driverId)?.pace || 60);
  applyTimingRecord({
    type: "lap",
    source: "manual",
    teamId: team.id,
    driverId,
    time,
  });
}

function addManualPit() {
  const teamId = state.liveEntry.teamId || state.teams[0]?.id;
  const team = state.teams.find((item) => item.id === teamId) || state.teams[0];
  if (!team) return;
  const duration = Number(state.liveEntry.pitDuration || 0);
  applyTimingRecord({
    type: "pit",
    source: "manual",
    teamId: team.id,
    duration,
  });
}

function undoLastEvent() {
  const event = state.events.pop();
  if (!event) return;
  if (event.type === "lap" && event.refId) state.laps = state.laps.filter((lap) => lap.id !== event.refId);
  if ((event.type === "pit" || event.type === "pit-short") && event.refId) state.pits = state.pits.filter((pit) => pit.id !== event.refId);
  if (event.type === "standing" && event.refId) state.standings = state.standings.filter((standing) => standing.id !== event.refId);
}

function applyTimingRecord(record) {
  const normalized = normalizeTimingRecord(record);
  if (!normalized) {
    rejectTimingRecord();
    return null;
  }
  const id = crypto.randomUUID();
  const at = normalized.at ?? getElapsedSeconds();
  touchTiming(normalized.source || "manual");

  if (normalized.type === "lap") {
    const lap = normalized.lap || lapsForTeam(normalized.teamId).length + 1;
    state.laps.push({
      id,
      teamId: normalized.teamId,
      team: normalized.team,
      driverId: normalized.driverId,
      driver: normalized.driver,
      lap,
      time: normalized.time,
      position: normalized.position,
      source: normalized.source,
      at,
    });
    state.events.push({
      id: crypto.randomUUID(),
      type: "lap",
      refId: id,
      at,
      teamId: normalized.teamId,
      team: normalized.team,
      driverId: normalized.driverId,
      driver: normalized.driver,
      note: `Lap ${lap} · ${normalized.time.toFixed(2)}s · ${normalized.driver}`,
    });
    return id;
  }

  if (normalized.type === "pit") {
    const pit = {
      id,
      teamId: normalized.teamId,
      team: normalized.team,
      duration: normalized.duration,
      source: normalized.source,
      at,
    };
    state.pits.push(pit);
    state.events.push({
      id: crypto.randomUUID(),
      type: isShortPit(pit) ? "pit-short" : "pit",
      refId: id,
      at,
      teamId: normalized.teamId,
      team: normalized.team,
      note: `${normalized.duration.toFixed(1)}s${isShortPit(pit) ? ` · ${t("pitShort")}` : ""}`,
    });
    return id;
  }

  if (normalized.type === "standing") {
    state.standings.push({
      id,
      teamId: normalized.teamId,
      team: normalized.team,
      position: normalized.position,
      remaining: normalized.remaining,
      source: normalized.source,
      at,
    });
    state.events.push({
      id: crypto.randomUUID(),
      type: "standing",
      refId: id,
      at,
      teamId: normalized.teamId,
      team: normalized.team,
      note: `P${normalized.position || "-"}${normalized.remaining ? ` · ${formatSeconds(normalized.remaining)} left` : ""}`,
    });
    return id;
  }

  return id;
}

function normalizeTimingRecord(record) {
  const type = String(record.type || "lap").toLowerCase();
  const team = state.teams.find((item) => item.id === record.teamId || item.name === record.team || item.carNo === String(record.carNo || record.team || ""));
  if (!team) return null;
  const driver = state.drivers.find((item) => item.id === record.driverId || item.name === record.driver);
  const base = {
    type,
    source: record.source || "manual",
    teamId: team.id,
    team: team.name,
    driverId: driver?.id || record.driverId || currentDriverIdForTeam(team.id),
    driver: driver?.name || record.driver || driverName(currentDriverIdForTeam(team.id)),
    lap: Number(record.lap || 0),
    position: Number(record.position || 0) || undefined,
    remaining: Number(record.remaining || 0) || undefined,
    at: Number(record.at ?? getElapsedSeconds()),
  };

  if (type === "lap") {
    const time = Number(record.time || record.lapTime || 0);
    if (!time) return null;
    return { ...base, time };
  }
  if (type === "pit") {
    const duration = Number(record.duration || record.pitDuration || 0);
    if (!duration) return null;
    return { ...base, duration };
  }
  if (type === "standing") {
    if (!base.position && !base.remaining) return null;
    return base;
  }
  return null;
}

function csvRowsToTimingRecords(text) {
  const rows = text.trim().split(/\n+/).filter(Boolean).map((row) => row.split(",").map((cell) => cell.trim()));
  if (!rows.length) return [];
  const hasHeader = rows[0].some((cell) => ["type", "team", "carNo", "driver", "lap", "time", "duration", "position", "remaining"].includes(cell));
  const header = hasHeader ? rows.shift() : ["team", "driver", "lap", "time", "position"];
  return rows.map((cells) => Object.fromEntries(header.map((key, index) => [key, cells[index]]))).map((record) => ({ type: record.type || (record.duration ? "pit" : "lap"), source: "csv", ...record }));
}

function importCsv() {
  const box = document.querySelector("[data-import]");
  csvRowsToTimingRecords(box.value).forEach((record) => applyTimingRecord(record));
}

async function importStateFile(file) {
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    state = loadState();
    state.activeTab = "settings";
    render();
  } catch {
    state.events.push({
      id: crypto.randomUUID(),
      type: "import-error",
      at: getElapsedSeconds(),
      note: "JSON 导入失败，请确认文件来自 Z-Lap 导出。",
    });
    render();
  }
}

function exportJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "zlap-strategy-export.json";
  link.click();
  URL.revokeObjectURL(url);
}

tickHandle = setInterval(() => {
  if (state.race.status === "running") render();
}, 1000);

render();
