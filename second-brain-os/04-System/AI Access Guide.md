---
type: guide
---
# AI Access Guide: connecting your vault to every AI

Goal: one vault on your laptop that every AI can read (and write to, where safe). Start with Step 1 and do the rest only as needed.

## Step 1: Install the starter into your existing vault (10 min)
1. Open your vault folder in File Explorer (Obsidian > Settings > About shows the path; or use "Open vault folder").
2. Close nothing; copy the starter's contents into the vault root. Do not overwrite existing notes; merge folders.
3. Your old notes stay where they are. Move them into the 5 folders gradually, or drop them in `00-Inbox` and let Claude sort them.
4. Settings > Core plugins: enable Daily notes, Templates, Bases.
5. Copy `AI-Index.md` to the vault root as well as `CLAUDE.md` (same content). This is what AIs read first.

## Step 2: Claude (workbench), pick one
**A. Claude Code in the vault folder (simplest).** Open a terminal in the vault root and run `claude`. It reads `CLAUDE.md` automatically and can read and write every note.

**B. Claude Desktop + filesystem MCP.** In Claude Desktop settings > Developer > Edit Config, add a filesystem server pointing at the vault path, then restart Claude Desktop.
```json
{
  "mcpServers": {
    "obsidian-vault": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "C:\\Users\\YOU\\Documents\\YourVault"]
    }
  }
}
```
Requires Node.js. Use your real vault path with double backslashes.

**C. Obsidian CLI / Local REST API plugin.** Gives search and Obsidian-aware edits. Add later if A or B is not enough.

## Step 3: Grok
You said Grok already has a vault connector. Test it: tell Grok "capture: test item" and check that a line appears in `00-Inbox/Inbox.md`. Then give it `04-System/Grok Chief of Staff Protocol.md` as standing instructions.

## Step 4: Perplexity, Gemini (free tiers)
These usually cannot read local files. Paste `How I Work.md` at the start of a session, or attach `AI-Index.md`. Treat them as read-only helpers; save anything useful by hand or hand it to Claude.

## Step 5: Backup and sync (do this; protects the library)
- Easiest: Obsidian Sync (paid), or a OneDrive/Google Drive folder if you accept occasional sync conflicts.
- Free and versioned: the Obsidian Git plugin pushing to a **private** GitHub repo.
- **Never put the vault in a public repository.** It will hold financial and personal information.

## Step 6: Privacy rules for a vault full of personal data
- Keep real financial figures out of the vault unless you are comfortable with every connected AI reading them.
- Keep secrets (passwords, API keys, bank logins) out entirely.
- If you want a folder hidden from AIs, keep it outside the vault.

## Check it works
1. Claude: ask "Read AI-Index and tell me what my top project blocker is." It should cite your notes.
2. Grok: "capture: test item" lands in the Inbox.
3. Next day: open today's note; Top 3 and the dashboard should render.
