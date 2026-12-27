---
title: "My AI-Assisted Software Engineering Workflow"
description: "From JIRA ticket to pull request: how I work with coding agents as assistants without giving up control over the code."
date: 2026-12-27
tags: ["agentic-systems", "software-engineering", "llms"]
draft: false
---

The rise of coding agents like Claude Code, Codex, or Antigravity has completely changed the way software engineers work daily. Some companies even reported that a major part of their codebase is completely written by AI. For example, as of May 2026, Anthropic, the famous creator of Claude Code, claimed over 80% of the code its engineers merged was written by AI. And what is most surprising is that coding agents are more than just "coders" when talking about AI for Software Engineering (AI4SE). They are great at product development, documentation generation, vulnerability detection, and so on.

Lately, I started improving the way I code with AI assistance by using [Google Antigravity](https://antigravity.google/docs/agent/) with the Gemini 4 Neon model. My methodology is explained in this article.

## Some considerations before reading this article

* This article assumes you are familiar with concepts related to coding agents, like tools, harness, rules, skills, etc.

* In this article, AI will mainly be used as an assistant. The goal here is not to automate the full software development lifecycle (SDLC).

* I will mainly talk about a Software Engineer's work in an agile environment. So, if you are looking to automate a product manager's or a DevOps engineer's work, this article probably won't be a good fit for you.

## Configuring the environment

When you open your codebase for the first time in a coding agent environment, the agent does not know what really matters in your code, how it should behave, etc. To help it in these different scenarios, there are mainly two types of configuration that are used. Firstly, there is the [`AGENTS.md`](https://agents.md/) file, which contains a general description of your project (context, architecture, etc.) and the most important rules your agent must follow each time you send a message in the chat. Then, there are [skills](https://agentskills.io/home), which are like defined workflows for specific tasks. For example, you can have a Git handler skill that stages files, commits, and pushes them to GitHub. It is important to know that skills are called in specific cases, whereas the `AGENTS.md` file is used for each prompt you send to the agent.

Those files are really necessary for your environment. In fact, it is thanks to them that the codebase keeps a certain consistency despite the probabilistic aspect of LLMs.

Note that depending on your coding agent, the location of these different files can vary.

## Detailed workflow

<figure class="article-figure">
<svg viewBox="0 0 740 520" role="img" aria-label="Detailed AI-assisted software engineering workflow from Environment Setup through Step 1 to Step 5 and back to Environment Setup">
<defs>
<marker id="wf-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
<path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent)" />
</marker>
<marker id="wf-arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
<path d="M 0 1 L 8 5 L 0 9 z" fill="var(--text-muted)" />
</marker>
</defs>
<rect x="200" y="14" width="340" height="48" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4" />
<text x="370" y="35" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--text-primary)">Environment Setup</text>
<text x="370" y="52" text-anchor="middle" font-size="11.5" fill="var(--text-muted)">AGENTS.md &amp; Skills</text>
<line x1="370" y1="62" x2="370" y2="84" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#wf-arrow)" />
<rect x="170" y="88" width="400" height="50" rx="8" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" />
<text x="370" y="109" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">Step 1: JIRA Ticket Refinement</text>
<text x="370" y="127" text-anchor="middle" font-size="11.5" fill="var(--text-muted)">1.1 Clarify  |  1.2 Consistency  |  1.3 Impact</text>
<line x1="370" y1="138" x2="370" y2="160" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#wf-arrow)" />
<rect x="220" y="164" width="300" height="38" rx="8" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" />
<text x="370" y="187" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">Step 2.1: Create Git Branch</text>
<line x1="370" y1="202" x2="370" y2="224" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#wf-arrow)" />
<rect x="200" y="228" width="340" height="40" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.4" />
<text x="370" y="252" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">Step 2.2: Coding &amp; Testing Loop</text>
<line x1="370" y1="268" x2="370" y2="290" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#wf-arrow)" />
<polygon points="370,294 466,326 370,358 274,326" fill="var(--bg)" stroke="var(--accent)" stroke-width="1.3" />
<text x="370" y="322" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-primary)">Tests &amp; Rules</text>
<text x="370" y="337" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-primary)">Passed?</text>
<path d="M 466 326 L 604 326 L 604 248 L 544 248" fill="none" stroke="var(--text-muted)" stroke-width="1.4" marker-end="url(#wf-arrow-muted)" />
<text x="536" y="318" text-anchor="middle" font-size="11" font-weight="600" fill="var(--text-muted)">No</text>
<line x1="370" y1="358" x2="370" y2="386" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#wf-arrow)" />
<text x="386" y="375" font-size="11" font-weight="600" fill="var(--accent)">Yes</text>
<rect x="66" y="390" width="176" height="48" rx="8" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" />
<text x="154" y="411" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-primary)">Step 5: Learning</text>
<text x="154" y="428" text-anchor="middle" font-size="11" fill="var(--text-muted)">/learn &amp; Update Rules</text>
<rect x="282" y="390" width="176" height="48" rx="8" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" />
<text x="370" y="418" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-primary)">Step 3: Agent Reporting</text>
<rect x="498" y="390" width="184" height="48" rx="8" fill="var(--bg)" stroke="var(--border-strong)" stroke-width="1.2" />
<text x="590" y="411" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-primary)">Step 4: Create PR / MR</text>
<text x="590" y="428" text-anchor="middle" font-size="11" fill="var(--text-muted)">&amp; Code Review</text>
<line x1="458" y1="414" x2="494" y2="414" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#wf-arrow)" />
<path d="M 590 438 L 590 478 L 154 478 L 154 442" fill="none" stroke="var(--accent)" stroke-width="1.5" marker-end="url(#wf-arrow)" />
<path d="M 154 390 L 154 38 L 196 38" fill="none" stroke="var(--text-muted)" stroke-width="1.4" stroke-dasharray="5 4" marker-end="url(#wf-arrow-muted)" />
<text x="136" y="218" text-anchor="middle" font-size="11" fill="var(--text-muted)" transform="rotate(-90 136 218)">Feedback loop to Environment Setup</text>
</svg>
<figcaption>Figure 1: End-to-end AI-assisted workflow from environment configuration through ticket refinement, iterative coding and testing, reporting, PR/MR review, and continuous rule updates.</figcaption>
</figure>

### Step 1: Refinement of the JIRA ticket

The first thing I do when receiving a ticket is to clarify it. In fact, whatever planning is done upstream, it is impossible to know the full scope and the edge cases of a feature. So, when I receive a ticket, I try to clearly understand what it is asking me to do. For that, I do three things:

#### 1.1. Clarification of ambiguous requirements

When product managers write tickets, they generally have a specific idea in mind. But the engineer cannot necessarily understand it that way. The goal here is firstly to submit those misunderstandings to your coding agent. If it clears things up for you, that's fine. You can move to the next step. Otherwise, the best thing you can do is to talk with your product manager. Don't even try to imagine or improvise in this part if both you and your coding agent are in the dark. You risk wasting time for both yourself and your team.

#### 1.2. Verification of the consistency of the requirements

Requirements are consistent when there are no contradictions in their acceptance criteria. That means the behavior related to one requirement must not prevent the behavior of another one. For example, a ticket cannot say at the same time: "Users should be able to remove their data" and "Only admins should be able to remove their data."

#### 1.3. Analysis of the impact of the development on the current code

When requirements are clear and consistent, the last thing to do is to verify how the integration of the new feature (remember that a feature is a set of requirements) will impact the code. You should ask yourself questions like: what parts of the code will be affected and how? Does this new feature remove or overwrite existing ones?

By going through each substep, it is possible that you notice a feature that looks very simple to you is, in fact, a very big one and needs more tickets to be completed. Or that some requirements of the ticket need to be updated in order to be consistent. Step 1 clearly shows the link between a product manager and a software engineer.

Once the three points are validated, you can move to the implementation phase.

### Step 2: Implementation / Development

If you reach this step, I suppose you clearly understand the ticket requirements and you are ready for the coding part.

#### 2.1. Creation of a Git branch

Here, the thing you should do first is to create your Git branches in order to work on your feature without affecting the production code. If you're working on multiple repositories at the same time (for example, one front-end repository and one back-end repository), it can mean creating a branch in each repository. The source branch you start from and the target branch you merge into are defined by the Git workflow you use (Gitflow, GitHub Flow, etc.).

#### 2.2. Coding and testing

This step is the most interesting part of the workflow: coding and testing.

It is important to note that I use coding and testing in tandem. That is because an agent is colloquially defined as an LLM running tools in a loop. Practically, this means you develop a part of your feature and you test it to see if it works well. If it does not, or if some rules (like those defined in the `AGENTS.md` file) are not respected, the code will be reviewed and corrected. The coding and testing parts are also the ones that require the rules and skills in your environment the most, in order not to rely solely on the creativity of your agent, which is not always welcome, especially when you're working on critical code.

In my opinion, when creating and testing code generated by AI, five things are important:

* **Presence of the feature:** the feature you want is implemented, requirements are met, and it is therefore possible to live-test it.

* **Non-regression:** the implementation of this feature should not break or remove existing ones.

* **Reusability (similar to the DRY principle):** you should avoid producing new code if it is not necessary. One example I've personally faced is that my agent created a function to handle language switching instead of relying on the locale files.

* **Quality:** the code should be optimized, resource-aware, and respect the coding style rules defined by your team.

* **Absence of useless features:** there should not be unused fields, different versions of the same function in different files, etc.

And for me, the last condition is where the majority of coding agents fail. In fact, sometimes they produce code that goes beyond a defined feature.

Before going to the next part, it is worth noting that coding agents are excellent at testing through code execution. In fact, they can create sandboxes and launch your tests, whether they are unit tests, integration tests, or even end-to-end tests (using tools like [Playwright](https://playwright.dev/)). So, it is up to you to say what you really want for the testing part. Sometimes, it is also important to do live testing yourself to be 100% sure that your feature works perfectly.

Here is the prompt I use for this coding and testing phase:

<figure class="article-prompt">
<div class="article-prompt-body">
<p class="article-prompt-heading">Before Writing Code</p>
<ol>
<li>Read and apply the active project rules (rules, instructions, relevant skills, and conventions from our <code>/learn</code> sessions).</li>
<li>Verify the expected specifications, briefly summarize your plan if multiple files are affected, and proceed directly (only stop if you encounter an ambiguity or a blocker).</li>
</ol>
<p class="article-prompt-heading">Implementation</p>
<ul>
<li>Strictly adhere to the requested scope (no out-of-scope refactoring, no temporary files left in the repository).</li>
<li>Write or update the necessary tests to cover your changes.</li>
</ul>
<p class="article-prompt-heading">Verification</p>
<ol>
<li><strong>Automated Checks:</strong> Run the full test suite along with all quality checks (formatting, linting, typechecking, security, and build), including on test files (such as <code>pre-commit</code>). Never consider anything validated without observing the actual command output.</li>
<li><strong>Runtime &amp; Functional Verification (Beyond Unit Tests):</strong> Concretely verify that the changes work during real execution, adapted to the nature of the project (unmocked integration test, E2E test, API call, CLI command, real-usage script, or checking rendered output/logs). Report exactly what you ran and the observed result. If real execution is not possible in this environment, state so explicitly instead of assuming it works.</li>
</ol>
<p class="article-prompt-heading">Mandatory Self-Review Before Concluding</p>
<p>Inspect <code>git status</code> and <code>git diff</code>, critically review every modified file against the specifications, and provide a brief structured summary:</p>
<ul>
<li><strong>Requirements:</strong> A table (<code>Requirement -&gt; File/Implementation -&gt; Status &amp; Test Evidence</code>).</li>
<li><strong>Risks, Cleanliness, and Edge Cases:</strong> Potential regressions, edge cases, absence of dead code, unused fields, debug logs (e.g., <code>logger.debug</code>), or secrets, and compliance with project rules.</li>
<li>If any discrepancy or doubt remains, fix it before handing off.</li>
</ul>
</div>
</figure>

### Step 3: Reporting

After the implementation, it is also useful to tell the agent to write a quick report of what it has done. In practice, this step is directly fed by the "Mandatory Self-Review Before Concluding" section of the prompt above. The goal here is to know how it worked on a defined feature, what kinds of obstacles it overcame, etc. The reporting can help you update your environment files to get cleaner code.

### Step 4: Create a Pull Request (GitHub) or a Merge Request (GitLab)

Once you've finished your implementation and clearly understood the report, you should create a Pull Request (for those who are on GitHub) or a Merge Request (for those who are on GitLab). In some organizations (like mine), merge requests should have a specific format. For example, there is a section for recent code changes and another one to add screenshots for front-end features.

For features that look trivial (for example, adding a button), I barely read the code before opening the pull or merge request. When the feature is very important (for example, when it changes the behavior of the back-end or the API), I directly inspect the files concerned, verify that schemas are correct, security rules are respected, and so on. Sometimes, for very important features, I try to go back to the architecture or design level in order to get really clean code.

### Step 5: Learning

Even the most powerful and well-tuned coding agent can make mistakes. That is also one of the reasons why I think it would be better to use coding agents as an aid rather than as a complete replacement. When your manager or more senior colleagues review your code, they can find inconsistencies even if the feature is well implemented. In those scenarios, the idea is to help your agent understand why it made this mistake and how it can avoid it next time. Personally, I use a feature called `/learn` on Antigravity (the coding agent I use) that identifies the root causes of these mistakes and proposes rules or skills to avoid them.

## Issues encountered

During these different steps, I've faced multiple challenges that I try to translate into open questions. I'm not particularly asking you to answer them (because there is no right answer), but to think deeply about them, especially during your implementation phase.

* How do you think locally about your feature while keeping a global view of the whole system?

* How do you find the right trade-off between reusing code components and integrating new code?

## Final Thoughts

When I compare how I code today using coding agents to how I used to code four years ago, there is a very big gap. I can design a feature, develop it, and test it in a few hours with the skills of a mid-level engineer. What blows my mind even more is when agents come up with suggestions we haven't even thought about. For example, this workflow I use didn't just pop into my head by chance. It came from experimentation, surprises, errors, and so on. And that's exactly what makes me say my workflow, although effective, is not perfect yet. I think I can still save more time and be more productive. For example, the refinement part is often where I spend most of my time (about 60%). Sometimes, it can take hours. That led me to ask myself a question. Why not address the root problem and create JIRA tickets by taking into consideration the requirements of the new feature we need, the current state of the code, and above all, a kind of [ubiquitous language](https://martinfowler.com/bliki/UbiquitousLanguage.html) to avoid ambiguity? What's certain is that code is no longer a bottleneck. Personally, I think the AI for Software Engineering field will be more and more about requirements engineering and software design assisted by AI rather than coding. We can already notice some jobs emerging from the convergence of engineering and product (such as the role of "product builder" at the French unicorn Doctolib), as well as the growing adoption of development approaches such as Spec-Driven Development (SDD).

## References

* [Recursive Self-Improvement - Anthropic](https://www.anthropic.com/institute/recursive-self-improvement)

* [Product Builder chez Doctolib - TPC Recrutement](https://tpc-recrutement.com/ressources/conseils/product-builder-doctolib)

* [Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl - Martin Fowler](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html)
