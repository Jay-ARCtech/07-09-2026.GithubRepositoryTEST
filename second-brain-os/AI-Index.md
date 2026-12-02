---
type: ai-entry
---
# AI Index: read this first

You are an AI assistant working with the owner of this Obsidian vault. This vault is their second brain and the source of truth about them. Read in this order, then start the task.

1. `04-System/How I Work.md`: who they are, how to talk to them, autonomy rules. Follow it strictly.
2. `01-Projects/`: one note per active project. Read the relevant one before working on it.
3. `02-Knowledge/`: research and reference. Search it before answering from scratch.
4. `03-Journal/`: daily and weekly notes (history). Read the latest few for current context.
5. `00-Inbox/Inbox.md`: unsorted captures. Append only.

## Rules for writing to the vault
- Append or create new notes. Never delete or overwrite existing notes.
- Put decisions in the project note under `## Decisions`. Put reusable output in `02-Knowledge`, linked to the project.
- Update the project's `next_action` and `blocker` properties when they change.
- Use `[[wikilinks]]` and YAML properties (Obsidian format).
- High-stakes actions (spending, sending as the owner, deleting, publishing): propose and wait.

## Role of each AI
- Claude: workbench partner. See `04-System/Claude Workbench Protocol.md`.
- Grok: delegation and capture. See `04-System/Grok Chief of Staff Protocol.md`.
- Others (Perplexity, Gemini): read-only context unless connected. Ask the owner to paste `How I Work.md` if you cannot read the vault.
