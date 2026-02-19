/**
 * DanceSkill - OpenClaw Skill for Dance Intelligence
 * Capabilities: parse_laban, generate_choreography, schedule_rehearsal, track_progress
 */

const fs = require('fs');
const path = require('path');

// Data directory for skill persistence
const dataDir = path.join(__dirname, '..', '..', 'memory', 'dance-skill');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Helper: simple Laban parser
function parseLaban(notation) {
  const tokens = notation.toLowerCase().split(/[ ,]+/);
  const effort = { weight: 'neutral', time: 'neutral', space: 'neutral', flow: 'neutral' };
  const body = { part: 'whole', action: 'move', direction: 'neutral', shape: 'neutral' };

  // Effort keywords
  const weightMap = { 'strong': 'strong', 'heavy': 'strong', 'light': 'light', 'weak': 'light' };
  const timeMap = { 'sudden': 'sudden', 'quick': 'sudden', 'sustained': 'sustained', 'slow': 'sustained' };
  const spaceMap = { 'direct': 'direct', 'focused': 'direct', 'indirect': 'indirect', ' diffuse': 'indirect' };
  const flowMap = { 'bound': 'bound', 'controlled': 'bound', 'free': 'free', 'fluid': 'free' };

  for (const token of tokens) {
    if (weightMap[token]) effort.weight = weightMap[token];
    if (timeMap[token]) effort.time = timeMap[token];
    if (spaceMap[token]) effort.space = spaceMap[token];
    if (flowMap[token]) effort.flow = flowMap[token];
  }

  // Body keywords
  const bodyParts = ['arm', 'leg', 'head', 'torso', 'whole', 'body', 'hand', 'foot'];
  const actions = ['swing', 'lift', 'stretch', 'fold', 'turn', 'step', 'jump', 'reach', 'still', 'hold'];
  const directions = ['forward', 'backward', 'side', 'left', 'right', 'up', 'down', 'high', 'low', 'center'];
  const shapes = ['narrow', 'wide', 'open', 'closed', 'curved', 'straight'];

  for (const token of tokens) {
    if (bodyParts.includes(token)) body.part = token;
    if (actions.includes(token)) body.action = token;
    if (directions.includes(token)) body.direction = token;
    if (shapes.includes(token)) body.shape = token;
  }

  return { effort, body, raw: notation };
}

// Simple choreography generator (rule-based)
function generateChoreography(params) {
  const { prompt, style = 'contemporary', duration = 4 } = params;
  const countsPerMinute = 120; // default
  const totalCounts = duration * countsPerMinute / 60 * 8; // 8 counts per bar? approximate

  const moves = [
    { name: ' breathe', counts: 4, laban: 'sustained, indirect, flow free' },
    { name: ' plié', counts: 8, laban: 'strong, direct, bound' },
    { name: ' tendu', counts: 8, laban: 'light, direct, free' },
    { name: ' dégagé', counts: 8, laban: 'sudden, direct, bound' },
    { name: ' rond de jambe', counts: 16, laban: 'sustained, indirect, free' },
    { name: ' sauté', counts: 8, laban: 'sudden, strong, bound' },
    { name: ' relevé', counts: 4, laban: 'light, direct, free' },
    { name: ' arm swing', counts: 8, laban: 'sustained, indirect, free' },
    { name: ' contraction', counts: 8, laban: 'strong, direct, bound' },
    { name: ' release', counts: 8, laban: 'sustained, indirect, free' },
  ];

  // Build a sequence
  let seq = [];
  let remaining = Math.floor(totalCounts);
  while (remaining > 0) {
    const move = moves[Math.floor(Math.random() * moves.length)];
    if (move.counts <= remaining) {
      seq.push({ ...move });
      remaining -= move.counts;
    } else {
      // final partial move
      seq.push({ ...move, counts: remaining });
      remaining = 0;
    }
  }

  return {
    style,
    totalCounts: totalCounts - remaining,
    sequence: seq,
    notes: `Generated for: ${prompt}. Approx ${duration} minutes.`,
  };
}

// Rehearsal scheduler (returns simple iCal)
function scheduleRehearsal(params) {
  const { date, startTime, endTime, location, participants, recurrence } = params;
  const ical = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'BEGIN:VEVENT',
    `DTSTART:${date}T${startTime.replace(':', '')}00`,
    `DTEND:${date}T${endTime.replace(':', '')}00`,
    `SUMMARY:Dance Rehearsal - ${location}`,
    `LOCATION:${location}`,
    `DESCRIPTION:Participants: ${participants.join(', ')}`,
    recurrence ? `RRULE:FREQ=${recurrence.toUpperCase()}` : '',
    'END:VEVENT',
    'END:VCALENDAR',
  ].filter(Boolean).join('\r\n');

  return { ical, eventId: `reh-${Date.now()}`, message: 'Rehearsal scheduled (iCal attached)' };
}

// Progress tracker
function trackProgress(params) {
  const { dancerId, skill, notes } = params;
  const progressFile = path.join(dataDir, `progress-${dancerId}.json`);
  let records = [];
  if (fs.existsSync(progressFile)) {
    records = JSON.parse(fs.readFileSync(progressFile, 'utf8'));
  }
  const entry = {
    timestamp: new Date().toISOString(),
    skill,
    notes,
    level: 'measured', // could be derived from notes in advanced version
  };
  records.push(entry);
  fs.writeFileSync(progressFile, JSON.stringify(records, null, 2));

  // Simple trend: count entries for this skill
  const skillEntries = records.filter(r => r.skill === skill);
  const trend = skillEntries.length > 3 ? 'improving' : 'gathering data';

  return {
    dancerId,
    skill,
    totalSessions: skillEntries.length,
    latestEntry: entry,
    trend,
    allRecords: records, // maybe trim in production
  };
}

// Skill handler (called by OpenClaw)
function handleRequest(capability, params) {
  switch (capability) {
    case 'parse_laban':
      return parseLaban(params.notation);
    case 'generate_choreography':
      return generateChoreography(params);
    case 'schedule_rehearsal':
      return scheduleRehearsal(params);
    case 'track_progress':
      return trackProgress(params);
    default:
      throw new Error(`Unknown capability: ${capability}`);
  }
}

// Export for OpenClaw
module.exports = { handleRequest, parseLaban, generateChoreography, scheduleRehearsal, trackProgress };