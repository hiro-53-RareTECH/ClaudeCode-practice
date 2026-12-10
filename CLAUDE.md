# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A practice repository for learning Claude Code (see `README.md`). Its goals are getting used to basic operations, trying file creation/editing and Git operations through Claude Code, and exploring useful workflows.

There is no build system, linter, or test suite yet. When one is added, update this file with the relevant commands.

## Projects

- `todo-app/` — TODO app in plain HTML/CSS/JavaScript (no build step, no dependencies). Todos persist in the browser's `localStorage` under the key `todo-app.todos`. Open it from WSL with `explorer.exe "$(wslpath -w todo-app/index.html)"`. Deployed to https://hiro-53-raretech.github.io/ClaudeCode-practice/ by `.github/workflows/pages.yml`, which publishes only `todo-app/` on pushes to main. Also deployed to Vercel at https://todo-app-six-smoky-22.vercel.app (Vercel project `todo-app`, Git-connected, Root Directory `todo-app`, auto-deploys every push to main). The repo is public.
  - `app.js` keeps all state in the `todos` array; every change goes through `commit()` (save + full re-render). User text is inserted with `textContent` only, never `innerHTML`.
  - Enter/Esc handlers must ignore IME composition (`isComposing` / `keyCode === 229`), since the user types Japanese.

## Conventions

- The user writes in Japanese; respond and write documentation (README, notes) in Japanese.
- Learnings and notes from practice sessions are appended to the `メモ` section of `README.md`.
