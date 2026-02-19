# DanceSkill 🦾

OpenClaw skill that brings dance intelligence to AI agents: Laban Movement Analysis parsing, choreography generation, rehearsal scheduling, and dancer progress tracking.

## What is this?

DanceSkill extends OpenClaw agents with specialized capabilities for the dance world. It allows agents to understand Laban notation, create choreography from prompts, manage rehearsal calendars, and keep progress logs for dancers.

## Capabilities

- **parse_laban** – Convert textual Laban notation into structured movement data
- **generate_choreography** – Create dance sequences based on style, duration, and description
- **schedule_rehearsal** – Generate iCal events and check dancer availability
- **track_progress** – Log and analyze dancer skill development over time

## Quick Start

1. Install the skill into your OpenClaw skills directory (or clone to `skills/dance-skill/`)
2. Enable the skill: `openclaw skills enable dance-skill`
3. Restart OpenClaw: `openclaw gateway restart`
4. Use in agent prompts: `skill:dance-skill:generate_choreography {"prompt":"hip-hop warm-up, 10 minutes"}`

See [SKILL.md](./SKILL.md) for full documentation.

## Example Usage

```bash
# Parse Laban notation
skill:dance-skill:parse_laban {"notation":"Light, indirect, sustained leg lift to the side"}

# Generate choreography
skill:dance-skill:generate_choreography {"prompt":"contemporary cool-down, 5 minutes"}

# Schedule rehearsal
skill:dance-skill:schedule_rehearsal {"date":"2026-02-25","startTime":"18:00","endTime":"20:00","location":"Studio 1","participants":["alice","bob"]}

# Track progress
skill:dance-skill:track_progress {"dancerId":"dancer1","skill":"pirouettes","notes":"3 clean rotations today"}
```

## Installation for Development

```bash
cd dance-skill
npm install  # if any dependencies added
npm test     # run tests
```

## Technical Details

- Pure Node.js, no external runtime dependencies
- Stores progress data in workspace memory under `memory/dance-skill/`
- Designed to be lightweight and fast

## License

MIT
