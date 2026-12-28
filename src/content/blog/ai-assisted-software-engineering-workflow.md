---
title: "My AI-Assisted Software Engineering Workflow"
description: "From JIRA ticket to pull/merge request: how I work with coding agents as assistants without giving up control over the code."
date: 2026-12-27
tags: ["agentic-systems", "software-engineering", "llms"]
draft: false
---

The rise of AI coding agents such as Claude Code, Codex, or Antigravity has completely transformed the day-to-day work of software engineers. Some companies even reported that their engineers don't write code by hand anymore and that a major part of their codebase is written by AI. For example, as of May 2026, Anthropic, the tech company that created Claude Code, claimed over 80% of the code its engineers merged was written by AI<sup><a href="#ref-1" class="cite-ref">[1]</a></sup>, while Google mentioned 75% in April 2026<sup><a href="#ref-2" class="cite-ref">[2]</a></sup>. And what is most surprising is that coding agents are more than just "coders." They are great at product development, testing, documentation generation, and vulnerability detection. In short, they can handle any part of the software development lifecycle (SDLC) and beyond.

Lately, I have started experimenting with new approaches to coding with AI assistance. To do so, I am using [Google Antigravity](https://antigravity.google/docs/agent/) with the Gemini 4 Neon model. My methodology is explained in this article.

<aside class="article-note">
<p class="article-note-title">Some considerations before reading this article</p>
<ul>
<li>This article assumes you are familiar with AI coding agents: you know what a harness is, how to write skills, etc.</li>
<li>In this article, the AI coding agent will mainly be used as an assistant. I don't plan to discuss complete automation.</li>
<li>I will talk about a software engineer's work in an agile environment. So, if you are looking to automate a product manager's or a DevOps engineer's work, this article probably won't be a good fit for you.</li>
</ul>
</aside>

## Configuring the environment

When you open your codebase for the first time in a coding agent environment, the agent does not know what really matters in your code or how it should behave. To help guide it better, there are mainly two types of configuration that are used. Firstly, there is the main file of the environment called [`AGENTS.md`](https://agents.md/). It contains a general description of your project (context, architecture, some file descriptions, etc.) and the most important rules your agent must follow on every interaction. It is a file that must be carefully written and should not be too long, while still remaining relevant. Apart from that file, there are [skills](https://agentskills.io/home), which are defined workflows for specific tasks. For example, you can have a Git handler skill that stages, commits, and pushes files to GitHub. You can also have a "code tester" skill that runs unit tests, integration tests, and end-to-end tests for a given feature. It is important to know that skills are called when they are really needed, whereas the `AGENTS.md` file is used on every interaction.

These kinds of configurations are generally defined at the team level (Engineering Manager or Tech Lead) and are sometimes added to the code repository. There is no general rule, so ask your manager or tech lead before starting in order to avoid inconsistencies with your team's conventions.

Note that depending on the coding agent you use, the names and locations of these different configurations can vary. Some AI coding agents like GitHub Copilot even introduce new kinds of configurations, such as "instructions" or "rules." Personally, I also try to add documentation files like a Technical Architecture Document (TAD) to the environment in order to make the agent consume fewer tokens when looking for information.

Finally, and most importantly (it goes without saying), I would like to say that regardless of how well you define your workflow, if the LLM you use and the harness on which it runs are not that good, the results will be bad. So, try to choose the best possible LLM + harness (i.e., agent) combination.

## Detailed workflow

<figure class="article-figure">
<svg viewBox="0 0 820 306" role="img" aria-label="AI-assisted software engineering workflow: five steps from Refinement through Implementation, Reporting, PR or MR, and Learning, connected to a shared Environment containing AGENTS.md, Skills, and Docs">
<defs>
<marker id="wf-chevron" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
<path d="M 2 1.5 L 7.5 5 L 2 8.5" fill="none" stroke="var(--text-primary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
</marker>
</defs>
<text x="246" y="20" text-anchor="middle" font-family="var(--font-mono)" font-size="10" letter-spacing="0.06em" fill="var(--text-primary)">TESTS &amp; RULES LOOP</text>
<path d="M 278 58 L 278 38 Q 278 32 272 32 L 220 32 Q 214 32 214 38 L 214 54" fill="none" stroke="var(--text-primary)" stroke-width="1.2" stroke-dasharray="2.5 3" marker-end="url(#wf-chevron)" />
<rect x="14" y="58" width="136" height="92" rx="6" fill="var(--bg)" stroke="var(--text-primary)" stroke-width="1.2" />
<g transform="translate(73, 71)" fill="none" stroke="var(--text-primary)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
<rect x="2.5" y="2" width="13" height="14" rx="2" />
<path d="M 6 6.5 L 12 6.5 M 6 9.5 L 12 9.5 M 6 12.5 L 9.5 12.5" />
</g>
<text x="82" y="112" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">1. Refinement</text>
<text x="82" y="130" text-anchor="middle" font-size="11" fill="var(--text-muted)">JIRA ticket</text>
<line x1="150" y1="104" x2="174" y2="104" stroke="var(--text-primary)" stroke-width="1.2" marker-end="url(#wf-chevron)" />
<rect x="178" y="58" width="136" height="92" rx="6" fill="var(--accent-soft)" stroke="var(--text-primary)" stroke-width="1.2" />
<g transform="translate(237, 71)" fill="none" stroke="var(--text-primary)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
<rect x="1.5" y="2.5" width="15" height="13" rx="2" />
<path d="M 5.5 7 L 8.5 9.5 L 5.5 12 M 10 12 L 13 12" />
</g>
<text x="246" y="112" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">2. Implementation</text>
<text x="246" y="130" text-anchor="middle" font-size="11" fill="var(--text-muted)">code &amp; test</text>
<line x1="314" y1="104" x2="338" y2="104" stroke="var(--text-primary)" stroke-width="1.2" marker-end="url(#wf-chevron)" />
<rect x="342" y="58" width="136" height="92" rx="6" fill="var(--bg)" stroke="var(--text-primary)" stroke-width="1.2" />
<g transform="translate(401, 71)" fill="none" stroke="var(--text-primary)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M 4 2 L 11 2 L 14.5 5.5 L 14.5 16 L 4 16 Z" />
<path d="M 11 2 L 11 5.5 L 14.5 5.5 M 6.8 9.5 L 11.8 9.5 M 6.8 12.5 L 10.5 12.5" />
</g>
<text x="410" y="112" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">3. Reporting</text>
<text x="410" y="130" text-anchor="middle" font-size="11" fill="var(--text-muted)">self-review</text>
<line x1="478" y1="104" x2="502" y2="104" stroke="var(--text-primary)" stroke-width="1.2" marker-end="url(#wf-chevron)" />
<rect x="506" y="58" width="136" height="92" rx="6" fill="var(--bg)" stroke="var(--text-primary)" stroke-width="1.2" />
<g transform="translate(565, 71)" fill="none" stroke="var(--text-primary)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
<circle cx="5" cy="4.5" r="2" />
<circle cx="5" cy="13.5" r="2" />
<circle cx="13" cy="13.5" r="2" />
<path d="M 5 6.5 L 5 11.5 M 13 11.5 L 13 7.5 Q 13 5 10.5 5 L 8.5 5" />
</g>
<text x="574" y="112" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">4. PR / MR</text>
<text x="574" y="130" text-anchor="middle" font-size="11" fill="var(--text-muted)">code review</text>
<line x1="642" y1="104" x2="666" y2="104" stroke="var(--text-primary)" stroke-width="1.2" marker-end="url(#wf-chevron)" />
<rect x="670" y="58" width="136" height="92" rx="6" fill="var(--bg)" stroke="var(--text-primary)" stroke-width="1.2" />
<g transform="translate(729, 71)" fill="none" stroke="var(--text-primary)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M 14 7.5 A 5.5 5.5 0 0 0 4.5 5.5" />
<path d="M 4 10.5 A 5.5 5.5 0 0 0 13.5 12.5" />
<path d="M 4 3 L 4.5 5.5 L 7 5" />
<path d="M 14 15 L 13.5 12.5 L 11 13" />
</g>
<text x="738" y="112" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--text-primary)">5. Learning</text>
<text x="738" y="130" text-anchor="middle" font-size="11" fill="var(--text-muted)">/learn &amp; rules</text>
<rect x="178" y="212" width="464" height="80" rx="6" fill="var(--accent-soft)" stroke="var(--text-primary)" stroke-width="1.2" />
<g transform="translate(194, 223)" fill="none" stroke="var(--text-primary)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
<path d="M 8 2 L 14.5 5.5 L 8 9 L 1.5 5.5 Z" />
<path d="M 1.5 9 L 8 12.5 L 14.5 9" />
<path d="M 1.5 12.5 L 8 16 L 14.5 12.5" />
</g>
<text x="217" y="236" font-size="12.5" font-weight="600" fill="var(--text-primary)">Environment</text>
<text x="303" y="236" font-size="11" fill="var(--text-muted)">Shared project configuration</text>
<rect x="194" y="249" width="134" height="30" rx="4" fill="var(--bg)" stroke="var(--text-primary)" stroke-width="1.1" />
<text x="261" y="268" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" letter-spacing="0.05em" fill="var(--text-primary)">AGENTS.MD</text>
<rect x="342" y="249" width="136" height="30" rx="4" fill="var(--bg)" stroke="var(--text-primary)" stroke-width="1.1" />
<text x="410" y="268" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" letter-spacing="0.05em" fill="var(--text-primary)">SKILLS</text>
<rect x="492" y="249" width="134" height="30" rx="4" fill="var(--bg)" stroke="var(--text-primary)" stroke-width="1.1" />
<text x="559" y="268" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" letter-spacing="0.05em" fill="var(--text-primary)">DOCS / TAD</text>
<path d="M 738 150 L 738 246 Q 738 252 732 252 L 646 252" fill="none" stroke="var(--text-primary)" stroke-width="1.2" stroke-dasharray="2.5 3" marker-end="url(#wf-chevron)" />
<text x="694" y="272" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" letter-spacing="0.05em" fill="var(--text-primary)">UPDATE RULES</text>
<path d="M 178 252 L 88 252 Q 82 252 82 246 L 82 154" fill="none" stroke="var(--text-primary)" stroke-width="1.2" stroke-dasharray="2.5 3" marker-end="url(#wf-chevron)" />
<line x1="246" y1="212" x2="246" y2="154" stroke="var(--text-primary)" stroke-width="1.2" stroke-dasharray="2.5 3" marker-end="url(#wf-chevron)" />
<text x="128" y="272" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" letter-spacing="0.05em" fill="var(--text-primary)">CONTEXT &amp; RULES</text>
</svg>
<figcaption>Figure 1: End-to-end AI-assisted workflow, guided by a shared project environment and refined through a continuous learning loop.</figcaption>
</figure>

### Refinement of the JIRA ticket

The first thing I do when receiving a ticket is to refine it. In fact, whatever planning is done upstream, it is impossible to know the full scope and the edge cases of a feature. So, when I receive a ticket, I try to clearly understand what it is asking me to do. For that, I do three things:

#### Clarification of ambiguous requirements

When product managers write tickets, they generally have a specific idea in mind. But the engineer cannot necessarily understand it that way. The goal here is firstly to submit those misunderstandings to your coding agent. If it clears things up for you, that's fine. You can move to the next step. Otherwise, the best thing you can do is to talk with your product manager. Don't even try to imagine or improvise in this part if both you and your coding agent are in the dark. You risk wasting time for both yourself and your team.

#### Verification of the consistency of the requirements

Requirements are consistent when there are no contradictions in their acceptance criteria. That means the behavior related to one requirement must not prevent the behavior of another one. For example, a ticket cannot say at the same time: "Users should be able to remove their data" and "Only admins should be able to remove their data."

#### Analysis of the impact of the development on the current code

When requirements are clear and consistent, the last thing to do is to verify how the integration of the new feature (remember that a feature is a set of requirements) will impact the code. You should ask yourself questions like: what parts of the code will be affected and how? Does this new feature remove or overwrite existing ones?

By going through each substep, it is possible that you notice a feature that looks very simple to you is, in fact, a very big one and needs more tickets to be completed. Or that some requirements of the ticket need to be updated in order to be consistent. This step clearly shows the link between a product manager and a software engineer.

Once the three points are validated, you can move to the implementation phase.

### Implementation / Development

If you reach this step, I suppose you clearly understand the ticket requirements and you are ready for the coding part.

#### Creation of a Git branch

Here, the thing you should do first is to create your Git branches in order to work on your feature without affecting the production code. If you're working on multiple repositories at the same time (for example, one front-end repository and one back-end repository), it can mean creating a branch in each repository. The source branch you start from and the target branch you merge into are defined by the Git workflow you use ([Gitflow](https://nvie.com/posts/a-successful-git-branching-model/), [GitHub Flow](https://docs.github.com/en/get-started/using-github/github-flow), [GitLab Flow](https://about.gitlab.com/topics/version-control/what-is-gitlab-flow/), etc.).

#### Coding and testing

This step is the most interesting part of the workflow: coding and testing.

It is important to note that I use coding and testing in tandem. That is because an agent is colloquially defined as an LLM running tools in a loop. Practically, this means you develop a part of your feature and you test it to see if it works well. If it does not, or if some rules (like those defined in the `AGENTS.md` file) are not respected, the code will be reviewed and corrected. The coding and testing parts are also the ones that require the rules and skills in your environment the most, in order not to rely solely on the creativity of your agent, which is not always welcome, especially when you're working on critical code.

In my opinion, when creating and testing code generated by AI, five things are important:

* **Presence of the feature:** the feature you want is implemented, requirements are met, and it is therefore possible to live-test it.

* **Non-regression:** the implementation of this feature should not break or remove existing ones.

* **Reusability (similar to the DRY principle):** you should avoid producing new code if it is not necessary. One example I've personally faced is that my agent created a function to handle language switching instead of relying on the locale files.

* **Quality:** the code should be optimized, resource-aware, and respect the coding style rules defined by your team.

* **Absence of useless features:** there should not be unused fields or different versions of the same function in different files.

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

### Reporting

After the implementation, it is also useful to tell the agent to write a quick report of what it has done. In practice, this step is directly fed by the "Mandatory Self-Review Before Concluding" section of the prompt above. The goal here is to know how it worked on a defined feature and what kinds of obstacles it overcame. The reporting can help you update your environment files to get cleaner code.

### Create a Pull Request (GitHub) or a Merge Request (GitLab)

Once you've finished your implementation and clearly understood the report, you should create a Pull Request (for those who are on GitHub) or a Merge Request (for those who are on GitLab). In some organizations (like mine), merge requests should have a specific format. For example, there is a section for recent code changes and another one to add screenshots for front-end features.

For features that look trivial (for example, adding a button), I barely read the code before opening the pull or merge request. When the feature is very important (for example, when it changes the behavior of the back-end or the API), I directly inspect the files concerned, verify that schemas are correct, and check that security rules are respected. Sometimes, for very important features, I try to go back to the architecture or design level in order to get really clean code.

### Learning

Even the most powerful and well-tuned coding agent can make mistakes. That is also one of the reasons why I think it would be better to use coding agents as an aid rather than as a complete replacement. When your manager or more senior colleagues review your code, they can find inconsistencies even if the feature is well implemented. In those scenarios, the idea is to help your agent understand why it made this mistake and how it can avoid it next time. Personally, I use a feature called `/learn` on Antigravity (the coding agent I use) that identifies the root causes of these mistakes and proposes rules or skills to avoid them.

## Issues encountered

During these different steps, I've faced multiple challenges that I try to translate into open questions. I'm not particularly asking you to answer them (because there is no right answer), but to think deeply about them, especially during your implementation phase.

* **How do you think locally about your feature while keeping a global view of the system?**

* **How do you find the right trade-off between reusing code components and integrating new code?**

## What's next

When I compare how I code today using coding agents to how I used to code four years ago, there is a very big gap. I can design a feature, develop it, and test it in a few hours with the skills of a mid-level engineer. What blows my mind even more is when agents come up with suggestions I haven't even thought about. For example, this workflow I use didn't just pop into my head by chance. It came from experimentation, surprises, and errors. And that's exactly what makes me say my workflow, although effective, is not perfect yet. I think I can still save more time and be more productive. For example, the refinement part is often where I spend most of my time (about 60%). Sometimes, it can take hours. That led me to ask myself a question. Why not address the root problem and create JIRA tickets by taking into consideration the requirements of the new feature we need, the current state of the code, and above all, a kind of [ubiquitous language](https://martinfowler.com/bliki/UbiquitousLanguage.html) to avoid ambiguity? What's certain is that code is no longer a bottleneck. Personally, I think the AI for Software Engineering field will be more and more about requirements engineering and software design assisted by AI rather than coding. We can already notice some jobs emerging from the convergence of engineering and product (such as the role of "product builder" at the French unicorn Doctolib<sup><a href="#ref-3" class="cite-ref">[3]</a></sup>), as well as the growing adoption of development approaches such as Spec-Driven Development (SDD)<sup><a href="#ref-4" class="cite-ref">[4]</a></sup>.

## References

<ol class="references-list">
<li id="ref-1"><a href="https://www.anthropic.com/institute/recursive-self-improvement" target="_blank" rel="noopener noreferrer">Recursive Self-Improvement - Anthropic</a></li>
<li id="ref-2"><a href="https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/cloud-next-2026-sundar-pichai/" target="_blank" rel="noopener noreferrer">Cloud Next '26: Momentum and innovation at Google scale - Google</a></li>
<li id="ref-3"><a href="https://tpc-recrutement.com/ressources/conseils/product-builder-doctolib" target="_blank" rel="noopener noreferrer">Product Builder chez Doctolib - TPC Recrutement</a></li>
<li id="ref-4"><a href="https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html" target="_blank" rel="noopener noreferrer">Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl - Martin Fowler</a></li>
</ol>
