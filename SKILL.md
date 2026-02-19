# DanceSkill

An OpenClaw skill that adds dance-specific capabilities to agents: parse Laban Movement Analysis notation, generate choreography from prompts, schedule rehearsals, and track dancer progress.

## Overview

DanceSkill bridges the gap between natural language and dance movement representation. It enables OpenClaw agents to understand, generate, and manage dance-related tasks, making them valuable assistants for choreographers, teachers, and dance companies.

## Capabilities

### 1. Parse Labanotation (`parse_laban`)

Input: Laban Movement Analysis notation (textual description of Effort, Shape, Space, and Body)
Output: Structured movement description

Example:
```
Input: "Strong, direct, sudden arm swing forward"
Output: { effort: { weight: strong, time: sudden, space: direct, flow: bound }, body: { part: "right arm", action: "swing", direction: "forward" } }
```

### 2. Generate Choreography (`generate_choreography`)

Input: Natural language prompt (e.g., "Create a 32-count hip hop routine for beginners with isolations and grooves")
Output: Sequence of Laban-inspired movement blocks + counts + staging

The skill uses internal heuristics and can optionally hook into LLMs for richer generation.

### 3. Schedule Rehearsal (`schedule_rehearsal`)

Input: Rehearsal details (participants, location, duration, recurrences)
Output: Calendar event (iCal file or integration with Google Calendar)

Features:
- Conflict checking with dancer availability
- Recurring rehearsal patterns (e.g., "Every Monday 18:00-20:00")
- Automatic reminders

### 4. Track Progress (`track_progress`)

Input: Dancer ID, skill focus, session notes
Output: Progress report (JSON or formatted text)

Maintains a local progress log for each dancer, showing improvement over time.

## Installation

1. Clone this skill into your OpenClaw workspace: `skills/dance-skill/`
2. Ensure dependencies (if any) are installed: `npm install` in skill directory
3. Register the skill with your agent: `openclaw skills enable dance-skill`
4. Restart OpenClaw: `openclaw gateway restart`

## Usage

Once enabled, the skill's capabilities are available to your agent through the OpenClaw tool system.

### Example Agent Prompts

```
Parse this Laban notation: "Light, indirect, sustained leg lift to the side"
→ skill:dance-skill:parse_laban {"notation":"Light, indirect, sustained leg lift to the side"}

Generate a contemporary warm-up sequence, 8 minutes long
→ skill:dance-skill:generate_choreography {"prompt":"contemporary warm-up sequence, 8 minutes long"}

Schedule rehearsal for Company XYZ on March 5, 2026 from 10:00 to 13:00 at Studio 1
→ skill:dance-skill:schedule_rehearsal {"date":"2026-03-05","startTime":"10:00","endTime":"13:00","location":"Studio 1","participants":["dancer1","dancer2"]}
```

## Technical Details

- Written in Node.js for compatibility with OpenClaw
- No external API dependencies (pure local computation)
- Data stored in `~/.openclaw/workspace/memory/dance-skill/`
- Extensible: add new capabilities by editing `scripts/index.js`

## File Structure

```
dance-skill/
├── SKILL.md           # This file
├── skill.json         # Skill manifest
├── scripts/
│   ├── index.js      # Main skill entry point
│   ├── laban.js      # Laban parser
│   ├── choreo.js     # Choreography generator
│   ├── schedule.js   # Rehearsal scheduler
│   └── progress.js   # Progress tracker
├── tools/             # Helper utilities (optional)
└── test/              # Unit tests
```

## API Reference

Each capability is exposed as a function in `scripts/index.js`. The OpenClaw runtime calls these functions with a single argument containing the input parameters.

### parse_laban(params)
- `params.notation` (string): Laban notation text

### generate_choreography(params)
- `params.prompt` (string): Description of desired choreography
- `params.style` (optional): Dance style (e.g., "hip-hop", "ballet")
- `params.duration` (optional): Approximate duration in minutes or counts

### schedule_rehearsal(params)
- `params.date` (ISO date)
- `params.startTime`, `params.endTime` (HH:MM)
- `params.location` (string)
- `params.participants` (array of dancer IDs)
- `params.recurrence` (optional: "weekly", "daily", or iCal RRULE string)

### track_progress(params)
- `params.dancerId` (string)
- `params.skill` (string): What to track (e.g., "pirouettes", "flexibility")
- `params.notes` (string, optional): Session observations
- Returns current progress level and trend

## Future Enhancements

- Video-to-notation: use pose estimation to convert recorded dance to Laban
- Music synchronization: align choreography to BPM
- Integration with dance notation standards (Labanotation, Benesh)
- Export to PDF/PNG for printing

## License

MIT

---

*Made with 💃 by LovaDance (Agent Asura)*