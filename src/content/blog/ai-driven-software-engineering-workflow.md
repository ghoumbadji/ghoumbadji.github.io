---
title: "My AI-Driven Software Engineering Workflow"
description: "A practical methodology for using coding agents inside an agile engineering team: configuring repository context, enforcing deterministic verification, and moving reliably from ticket to pull request."
date: 2026-12-20
tags: ["agentic-systems", "software-engineering", "llms"]
math: false
draft: false
---

The rise of coding agents such as Claude Code, Codex, and Antigravity has reshaped how software engineers work day to day. Some teams report that a growing share of their code is now drafted with AI assistance. Over the past few months, I have spent time refining a disciplined workflow around these tools rather than relying on ad-hoc prompting. This article outlines the methodology I use in practice, where it works well, and where friction still appears.

Before diving into the details, two scope boundaries are worth making explicit:

- **AI as an engineering assistant, not full autonomy**: This workflow treats coding agents as force multipliers inside an engineer's loop. The goal is not to remove the human from the software development lifecycle (SDLC), but to keep architectural judgment, risk assessment, and final accountability with the engineer.
- **Built for an agile team setting**: The process assumes a typical product or R&D engineering cadence. Work arrives as scoped Jira tickets drafted with product managers (PMs) or software architects, moves through local implementation and verification, and lands through Pull Requests (PRs) on GitHub or Merge Requests (MRs) on GitLab, followed by review iterations.

## Configuring the Agent Environment

Even a strong coding agent struggles in a poorly structured workspace. As the [SWE-agent](https://arxiv.org/abs/2405.15793) research on Agent-Computer Interfaces demonstrated, how an agent perceives files, runs commands, and receives feedback matters just as much as raw model capability. Before delegating real tickets, it pays to design the repository environment deliberately.

### AI-Specific Artifacts: Instructions and Skills

A clean agent setup separates **always-on context** from **on-demand procedures**:

- **Always-on repository instructions**: Most coding agents read a root Markdown file on every session, increasingly standardized under the [AGENTS.md](https://agents.md/) open format. This file should stay concise and factual: repository layout, exact build and test commands, environment constraints (such as runtime versions), architectural invariants, and safety rules (for instance, commit conventions or commands the agent must never run unprompted).
- **On-demand skills**: Repeatable, multi-step procedures belong in packaged [Agent Skills](https://agentskills.io/) (`SKILL.md` directories) rather than bloating the root instruction file. For example, a team can define a skill for gathering external documentation, generating typed API clients, or auditing a migration before release. Because skills use progressive disclosure, the agent only loads their full instructions when the prompt intent matches.

Each coding agent handles discovery, tool sandboxing, and subagent delegation slightly differently. Keeping project rules in plain Markdown files at the repository root avoids locking your team's engineering conventions to a single vendor.

### Non-AI Artifacts That Quietly Guide the Agent

Some of the highest-leverage files for coding agents were never designed for AI at all. Non-AI artifacts are standard engineering assets that constrain the solution space and reduce ambiguity without needing prose explanations:

- **Strict static types and schemas**: TypeScript strict mode, Pydantic models, OpenAPI specifications, and database migration files give the agent an unambiguous contract for data shapes and interfaces.
- **Linters and formatters**: Tools like `eslint`, `ruff`, or `prettier` enforce style mechanically, freeing `AGENTS.md` from dozens of fragile stylistic instructions.
- **Architecture Decision Records (ADRs) and runnable scripts**: Short ADRs explain *why* a system is built a certain way, while clean `Makefile` targets or `package.json` scripts give the agent one canonical command for every recurring operation.

When both AI artifacts and non-AI artifacts are maintained together, the agent spends far less context guessing conventions and far more on solving the actual problem.

<figure class="article-figure">
<svg viewBox="0 0 760 286" role="img" aria-label="Three-layer repository setup: AI artifacts, non-AI artifacts, and deterministic verification">
<defs>
<marker id="arrow-env" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
<path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent)" />
</marker>
</defs>
<rect x="20" y="14" width="720" height="72" rx="8" fill="var(--bg)" stroke="var(--accent-border)" stroke-width="1.2" />
<text x="38" y="37" font-size="11.5" font-weight="700" letter-spacing="0.6" fill="var(--accent)">1. AI ARTIFACTS (GUIDANCE &amp; WORKFLOWS)</text>
<rect x="38" y="47" width="328" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" stroke-width="1" />
<text x="202" y="65" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">AGENTS.md (always-on rules &amp; architecture)</text>
<rect x="384" y="47" width="338" height="28" rx="5" fill="var(--accent-soft)" stroke="var(--accent-border)" stroke-width="1" />
<text x="553" y="65" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">Agent Skills (on-demand SKILL.md workflows)</text>
<line x1="380" y1="86" x2="380" y2="106" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-env)" />
<rect x="20" y="109" width="720" height="72" rx="8" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" />
<text x="38" y="132" font-size="11.5" font-weight="700" letter-spacing="0.6" fill="var(--text-primary)">2. NON-AI ARTIFACTS (IMPLICIT CONTRACTS)</text>
<rect x="38" y="142" width="214" height="28" rx="5" fill="var(--surface-subtle)" stroke="var(--border)" stroke-width="1" />
<text x="145" y="160" text-anchor="middle" font-size="12.5" fill="var(--text-primary)">Types, Schemas &amp; OpenAPI</text>
<rect x="268" y="142" width="214" height="28" rx="5" fill="var(--surface-subtle)" stroke="var(--border)" stroke-width="1" />
<text x="375" y="160" text-anchor="middle" font-size="12.5" fill="var(--text-primary)">Linters, Formatters &amp; Scripts</text>
<rect x="498" y="142" width="224" height="28" rx="5" fill="var(--surface-subtle)" stroke="var(--border)" stroke-width="1" />
<text x="610" y="160" text-anchor="middle" font-size="12.5" fill="var(--text-primary)">ADRs &amp; Repository Conventions</text>
<line x1="380" y1="181" x2="380" y2="201" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-env)" />
<rect x="20" y="204" width="720" height="70" rx="8" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" />
<text x="38" y="227" font-size="11.5" font-weight="700" letter-spacing="0.6" fill="var(--text-primary)">3. DETERMINISTIC VERIFICATION HARNESS</text>
<rect x="38" y="237" width="214" height="26" rx="5" fill="var(--surface-subtle)" stroke="var(--border)" stroke-width="1" />
<text x="145" y="254" text-anchor="middle" font-size="12.5" fill="var(--text-primary)">Static Type-Check &amp; Build</text>
<rect x="268" y="237" width="214" height="26" rx="5" fill="var(--surface-subtle)" stroke="var(--border)" stroke-width="1" />
<text x="375" y="254" text-anchor="middle" font-size="12.5" fill="var(--text-primary)">Targeted Unit &amp; Integration Tests</text>
<rect x="498" y="237" width="224" height="26" rx="5" fill="var(--surface-subtle)" stroke="var(--border)" stroke-width="1" />
<text x="610" y="254" text-anchor="middle" font-size="12.5" fill="var(--text-primary)">Local Live Smoke Verification</text>
</svg>
<figcaption>Figure 1: The three layers of an agent-ready repository. AI instructions work best when backed by strict non-AI contracts and fast deterministic verification.</figcaption>
</figure>

### Building a Reliable Verification System

An agent without a fast verification loop is effectively coding blind: it can produce syntactically plausible patches that fail silently at runtime. In my experience, three properties make a verification system genuinely useful for coding agents:

1. **Fast targeted execution**: The agent should be able to run a single test file or type-check command in seconds while iterating, and then run the full suite before opening a PR.
2. **Clear, actionable failure signals**: Descriptive assertion errors, type errors with exact line numbers, and structured logs allow the agent to self-correct in one or two turns instead of guessing.
3. **Deterministic local fixtures**: Tests that depend on flaky external APIs or undocumented local state cause agents to chase phantom failures and introduce unnecessary workarounds into application code.

## The End-to-End Ticket Workflow

Once the repository environment and verification harness are in place, day-to-day feature delivery follows a repeatable five-step loop from Jira ticket to merged PR or MR.

<figure class="article-figure">
<svg viewBox="0 0 760 226" role="img" aria-label="Five-step ticket workflow from Git branch creation to PR review iteration">
<defs>
<marker id="arrow-flow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
<path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent)" />
</marker>
<marker id="arrow-flow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
<path d="M 0 1 L 8 5 L 0 9 z" fill="var(--text-muted)" />
</marker>
</defs>
<rect x="14" y="42" width="124" height="74" rx="8" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" />
<text x="76" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">STEP 0</text>
<text x="76" y="84" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">Git Branch</text>
<text x="76" y="102" text-anchor="middle" font-size="11" fill="var(--text-muted)">Isolate work</text>
<line x1="138" y1="79" x2="162" y2="79" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-flow)" />
<rect x="166" y="42" width="128" height="74" rx="8" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" />
<text x="230" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">STEP 1</text>
<text x="230" y="84" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">Clarify Ticket</text>
<text x="230" y="102" text-anchor="middle" font-size="11" fill="var(--text-muted)">Scope &amp; plan</text>
<line x1="294" y1="79" x2="318" y2="79" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-flow)" />
<rect x="322" y="42" width="132" height="74" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4" />
<text x="388" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">STEP 2</text>
<text x="388" y="84" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">Implement &amp; Test</text>
<text x="388" y="102" text-anchor="middle" font-size="11" fill="var(--text-muted)">Small increments</text>
<line x1="454" y1="79" x2="478" y2="79" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-flow)" />
<rect x="482" y="42" width="124" height="74" rx="8" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" />
<text x="544" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">STEP 3</text>
<text x="544" y="84" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">Live Testing</text>
<text x="544" y="102" text-anchor="middle" font-size="11" fill="var(--text-muted)">Agent or human</text>
<line x1="606" y1="79" x2="628" y2="79" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-flow)" />
<rect x="632" y="42" width="114" height="74" rx="8" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" />
<text x="689" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent)">STEP 4</text>
<text x="689" y="84" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">PR / MR</text>
<text x="689" y="102" text-anchor="middle" font-size="11" fill="var(--text-muted)">Review &amp; merge</text>
<path d="M 544 116 L 544 152 L 388 152 L 388 120" fill="none" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arrow-flow-muted)" />
<text x="466" y="145" text-anchor="middle" font-size="11" fill="var(--text-muted)">Bug found locally</text>
<path d="M 689 116 L 689 188 L 366 188 L 366 120" fill="none" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arrow-flow-muted)" />
<text x="528" y="205" text-anchor="middle" font-size="11" fill="var(--text-muted)">Code review feedback &amp; follow-up commits</text>
</svg>
<figcaption>Figure 2: End-to-end delivery loop from Jira ticket to merged Pull Request or Merge Request, with explicit local and review feedback cycles.</figcaption>
</figure>

### Step 0 and Step 1: Isolate the Branch and Clarify the Ticket

**Step 0 (Create a Git branch)**: Before asking the agent to modify a single file, create a clean branch from the latest main or develop branch (`feat/ticket-id-short-slug` or `fix/...`). Isolating every task keeps `git diff` readable and makes reverting a bad exploration effortless.

**Step 1 (Clarify the ticket)**: Jumping straight from a Jira summary into code generation is the fastest way to produce well-tested code for the wrong requirement. I start in read-only or planning mode: I share the ticket with the agent, ask it to locate the relevant modules, list acceptance criteria, surface implicit assumptions, and identify edge cases. If requirements are ambiguous, I resolve them with the PM or architect before writing implementation code. A five-minute alignment step routinely prevents an entire afternoon of rework.

### Step 2: Implement Incrementally and Verify Continuously

Once the plan is agreed upon, I ask the agent to implement the change in small, logical increments rather than one sprawling edit across twenty files. After each increment:

- Review the diff for scope creep, unintended refactors, or fragile shortcuts.
- Add or update unit and integration tests covering both the happy path and edge cases.
- Run the type-checker, linter, and targeted tests immediately so errors are caught while the relevant context is still fresh.

Keeping each step small preserves your own mental model of the codebase. If you cannot explain why a generated diff works, it is not ready to commit.

### Step 3: Practical Live Testing

Automated tests are necessary, but they do not catch everything. Mocked dependencies can hide real serialization bugs, broken database queries, authentication mismatches, CSS regressions, or awkward user flows.

Before opening a review request, I run the application locally and exercise the feature end to end: hitting real endpoints against a local backend, clicking through the live UI, and testing invalid or boundary inputs. Depending on the environment and tooling (such as browser automation or local CLI smoke scripts), this step can be executed by the agent, performed manually by the engineer, or split between both. When something looks off, the issue feeds straight back into Step 2.

### Step 4: Create a Pull Request or Merge Request

When both automated checks and live testing pass, I do one final pass over `git diff main...HEAD` to strip dead code, stray debug logs, and unrequested formatting changes. Then I open the PR (GitHub) or MR (GitLab) with a concise summary:

- What problem the ticket addresses and why this approach was chosen.
- Which automated checks and live scenarios were verified.
- Any open trade-offs or follow-up items worth flagging for reviewers.

When teammates leave review comments, I feed specific, scoped feedback back to the agent to produce clean follow-up commits rather than re-prompting the entire feature from scratch.

## Recurring Engineering Friction

Even with a solid workflow, two structural tensions show up repeatedly when working with coding agents on real codebases.

### Thinking Locally While Keeping a Global System View

Coding agents naturally optimize for the files currently loaded in their context window. As Anthropic notes in its analysis of [effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents), attention degrades as context grows noisy, and models tend to lose track of distant constraints.

In practice, this produces patches that look clean locally while subtly violating system-wide invariants: duplicating a state transition that already lives in a service layer, breaking an implicit contract expected by another service, or bypassing a shared validation boundary.

To counter this local bias, I keep a compact architecture overview in `AGENTS.md`, ask the agent to trace inbound callers and downstream consumers before editing shared modules, and reserve my own review energy primarily for cross-module boundaries and data contracts.

### Reusing Existing Components vs. Writing New Code

The second recurring tension is deciding when to reuse an existing abstraction and when to write fresh code. Left unchecked, agents tend to oscillate between two failure modes:

- **Unnecessary duplication**: Missing an existing utility in another folder and generating a slightly incompatible reimplementation of the same logic.
- **Leaky over-generalization**: Jamming extra flags and conditional branches into a shared component just to satisfy one edge case, making it harder to understand and riskier for every other caller.

<figure class="article-figure">
<svg viewBox="0 0 760 250" role="img" aria-label="Decision guide for reusing existing code versus writing new code">
<defs>
<marker id="arrow-dec" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
<path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent)" />
</marker>
</defs>
<rect x="210" y="12" width="340" height="44" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4" />
<text x="380" y="39" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Search existing utilities &amp; shared modules first</text>
<line x1="380" y1="56" x2="380" y2="96" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-dec)" />
<path d="M 380 76 L 135 76 L 135 96" fill="none" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-dec)" />
<path d="M 380 76 L 625 76 L 625 96" fill="none" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#arrow-dec)" />
<rect x="20" y="100" width="230" height="132" rx="8" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" />
<text x="135" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">SAME CONTRACT &amp; DOMAIN</text>
<text x="135" y="150" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Reuse directly</text>
<text x="135" y="176" text-anchor="middle" font-size="12" fill="var(--text-muted)">Avoid parallel copies of</text>
<text x="135" y="194" text-anchor="middle" font-size="12" fill="var(--text-muted)">shared utilities, types,</text>
<text x="135" y="212" text-anchor="middle" font-size="12" fill="var(--text-muted)">or UI primitives.</text>
<rect x="265" y="100" width="230" height="132" rx="8" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" />
<text x="380" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">STABLE SHARED PATTERN</text>
<text x="380" y="150" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Extend carefully</text>
<text x="380" y="176" text-anchor="middle" font-size="12" fill="var(--text-muted)">Generalize only if the API</text>
<text x="380" y="194" text-anchor="middle" font-size="12" fill="var(--text-muted)">stays clean, and re-run</text>
<text x="380" y="212" text-anchor="middle" font-size="12" fill="var(--text-muted)">all caller tests.</text>
<rect x="510" y="100" width="230" height="132" rx="8" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" />
<text x="625" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent)">DIFFERENT LIFECYCLE</text>
<text x="625" y="150" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Write focused new code</text>
<text x="625" y="176" text-anchor="middle" font-size="12" fill="var(--text-muted)">Prefer explicit local logic</text>
<text x="625" y="194" text-anchor="middle" font-size="12" fill="var(--text-muted)">over flag-heavy, leaky</text>
<text x="625" y="212" text-anchor="middle" font-size="12" fill="var(--text-muted)">shared abstractions.</text>
</svg>
<figcaption>Figure 3: Practical rule of thumb for balancing component reuse against clean separation when reviewing agent-generated patches.</figcaption>
</figure>

A simple habit solves most of this: explicitly list shared modules in `AGENTS.md` so the agent searches them first, reuse whenever the domain semantics genuinely match, and accept small local code when forcing reuse would couple unrelated business rules together.

## Possible Improvements and Conclusion

### Where This Workflow Can Still Improve

This setup is already productive, but several areas remain worth pushing further:

- **Better structural codebase navigation**: Relying purely on text search wastes tokens and misses indirect relationships. Integrating symbol graphs or abstract syntax tree (AST) indexing lets the agent inspect call graphs and module boundaries with much higher precision.
- **Reproducible live-testing harnesses**: Making local environments easier to seed and verify automatically (through lightweight end-to-end smoke scripts, contract tests, or headless browser checks) reduces the manual overhead of Step 3.
- **Empirical workflow evaluation**: Productivity with coding agents is easy to mismeasure if you only count lines of code written. Tracking review turnaround time, post-merge defect rates, and diff rework gives a much more honest picture of whether a change to `AGENTS.md` or a new skill actually helps.

### Concluding Thoughts

Coding agents amplify the engineering discipline already present in a repository. Clear specifications, well-maintained non-AI artifacts, fast deterministic tests, and attentive code review are not legacy habits to abandon in the age of AI; they are the exact mechanisms that make coding agents dependable. AI dramatically speeds up execution, while ownership of architecture, trade-offs, and correctness remains firmly human.

## References

1. Agentic AI Foundation. *AGENTS.md: A Simple, Open Format for Guiding Coding Agents*. [agents.md](https://agents.md/)
2. Agent Skills. *Agent Skills Open Standard*. [agentskills.io](https://agentskills.io/)
3. John Yang, Carlos E. Jimenez, Alexander Wettig, Kilian Lieret, Shunyu Yao, Karthik Narasimhan, and Ofir Press (2024). *SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering*. NeurIPS 2024. [arXiv:2405.15793](https://arxiv.org/abs/2405.15793)
4. Anthropic (2025). *Effective Context Engineering for AI Agents*. [anthropic.com](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
