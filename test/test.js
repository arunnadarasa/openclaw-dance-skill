/**
 * Basic tests for DanceSkill
 */
const { parseLaban, generateChoreography, scheduleRehearsal, trackProgress } = require('../scripts/index.js');

function assert(condition, message) {
  if (!condition) throw new Error('Assertion failed: ' + message);
  console.log('✓', message);
}

// Test parse_laban
const parsed = parseLaban('Strong direct sudden arm swing forward');
assert(parsed.effort.weight === 'strong', 'Weight should be strong');
assert(parsed.body.action === 'swing', 'Action should be swing');
assert(parsed.body.part === 'arm', 'Part should be arm');
assert(parsed.body.direction === 'forward', 'Direction should be forward');

// Test generate_choreography
const choreo = generateChoreography({ prompt: 'warm-up', style: 'contemporary', duration: 5 });
assert(choreo.sequence.length > 0, 'Should generate sequence');
assert(choreo.totalCounts > 0, 'Should have total counts');

// Test schedule_rehearsal
const ical = scheduleRehearsal({
  date: '2026-02-25',
  startTime: '18:00',
  endTime: '20:00',
  location: 'Studio 1',
  participants: ['alice', 'bob'],
});
assert(ical.ical.includes('BEGIN:VCALENDAR'), 'Should produce iCal');
assert(ical.eventId.startsWith('reh-'), 'Should have eventId');

// Test track_progress
const progress = trackProgress({
  dancerId: 'dancer1',
  skill: 'pirouettes',
  notes: 'Improved balance',
});
assert(progress.trend === 'gathering data' || progress.trend === 'improving', 'Should compute trend');
assert(progress.dancerId === 'dancer1', 'Should record dancerId');

console.log('All tests passed!');