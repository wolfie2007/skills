# Agent Skills

A curated, public collection of independently installable [Agent Skills](https://agentskills.io/) maintained by [wolfie2007](https://github.com/wolfie2007).

Each skill in this repository is designed as a self-contained, technically rigorous operational guide—covering exact activation boundaries, concrete workflows, failure recovery, and verification criteria rather than generic advice.

## Available Skills

| Skill | Description | Intended Audience | Directory |
| --- | --- | --- | --- |
| `classroom-material-sync` | End-to-end pipeline for reading Google Classroom courses/posts, resolving and downloading or exporting Google Drive attachments, and committing them to an offline-first local library in Flutter/Dart student apps. | Flutter/Dart mobile engineers building offline-first student apps with Google Classroom & Drive integration (Android-first). | [.agents/skills/classroom-material-sync](.agents/skills/classroom-material-sync) |

## Installation

### Using `npx skills` (Skills CLI)

Install a specific skill directly from this repository:

```bash
npx skills add wolfie2007/agent-skills --skill classroom-material-sync
```

Or install all skills from this repository:

```bash
npx skills add wolfie2007/agent-skills
```

### Manual Installation

Copy any skill directory from `.agents/skills/<skill-name>` into your project's `.agents/skills/` (or your agent's global skills directory).

## Compatibility

- **Verified:**
  - Follows the [Agent Skills specification](https://agentskills.io/specification) (`SKILL.md` with valid YAML frontmatter `name` and `description`).
  - `classroom-material-sync`: Verified for structure, frontmatter, and absence of private project dependencies.
- **Assumed:**
  - Compatible with coding agents that support the `.agents/skills/` convention (such as Antigravity, Claude Code, Codex, Cursor, and OpenCode).

## Skill Quality Standards

Every skill in this repository must meet the following standards before being accepted:

1. **Originality:** Solves a specific, non-trivial problem with concrete workflows or domain knowledge not adequately covered by generic documentation.
2. **Technical Substance:** Defines exact activation conditions, inputs/outputs, operational workflows, constraints, failure recovery procedures, and verification criteria.
3. **Structure:** Valid YAML frontmatter, one standalone directory per skill, progressive disclosure for supporting references, and no private project dependencies.

## Contributing

Contributions and issue reports are welcome. Before proposing a new skill, ensure it meets the quality standards above and includes no fabricated claims or unverified references.

## License

This repository is licensed under the [MIT License](LICENSE), preserving any existing third-party licensing requirements where applicable.
