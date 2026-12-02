---
title: "Working With AI Agents Is a Communication Job"
description: "Most of the mistakes my AI agents make are not code bugs. They are misunderstandings. Here is what I changed in how I talk to agents, and why it made me better at talking to people too."
date: "2026-12-02"
tags: ["ai", "agents", "communication", "career"]
draft: true
---

Recently I rebuilt my portfolio site with an AI coding agent. It went fast. It also got three important things wrong, and none of them were bugs.

1. It gave me the job title "AI Engineer". My official title is Senior Analyst Programmer, and my company is strict about designations.
2. It wrote that I use Claude for my agent work. I use Claude Code, Codex and GitHub Copilot.
3. It described my AI work as a side project. Since 2025 it has been my full time job.

The code was fine every time. The agent did exactly what I asked. The problem was that I had never told it any of those things. It filled the gaps with reasonable guesses, and the guesses were wrong.

That is the whole lesson of working with AI agents, and I keep relearning it: **the agent does what you said, not what you meant.** Which, if you think about it, is also true of every new colleague you have ever had.

## My day job is now mostly writing

Since 2025 my full time work has been agent driven web development. I work with Claude Code, Codex and GitHub Copilot, and I build what sits on top of them: agents that build and change web applications, skills that teach them how our projects work, and an orchestrator that hands work between several agents.

When I describe that to people, they picture prompt tricks. It is not that. Most of my day looks like this:

- writing down how a project is built, so an agent can follow it
- writing down what "done" means, so an agent knows when to stop
- writing down what must never happen, so an agent does not do it
- reading what the agent did and asking "why did it think that?"

A skill is a document. An orchestrator handoff is a message. A good agent setup is mostly good writing, and the code around it is the easy part.

## What I changed in how I talk to agents

These are the habits that made the biggest difference. None of them are clever. All of them are things good teams already do with people.

### 1. Give the context, not just the task

"Make my portfolio look professional" is a task. The context is what makes it doable:

- who will read it (recruiters, other engineers)
- what is true about me (my real title, my real tools)
- what the constraints are (my company is strict about titles, client names stay private)

When I give context, the agent makes fewer guesses. When it makes fewer guesses, I spend less time correcting it. The task takes one line. The context takes five. Those five lines save an hour.

### 2. Write down the "never" rules

Agents are eager. Ask for a résumé and you may get one with your phone number on a public web page. Ask for a commit and it may push straight to main.

So I keep a short list of rules that apply to every task, written once and reused:

```
Never push without my confirmation.
Never put client names or phone numbers on public pages.
Never invent numbers. If you do not know, ask.
Use my official job title.
```

This is exactly what you would tell a new teammate on day one. The difference is that the agent never gets tired of reading it.

### 3. Ask the agent to show before it acts

My messages to agents are often short and full of typos. I type fast. When I wrote "take inspiration and create" it read "take inspiration and rate". A person would ask what I meant. An agent might just pick an interpretation and run.

Now, for anything big, I ask for a plan first: what you understood, what you will change, what you will not touch. It takes thirty seconds to read, and it catches most misunderstandings before they turn into an hour of work.

### 4. Show an example of good

The fastest way I found to explain a design was not describing it. It was pointing at my old website and saying "I liked how this one was divided into sections". One example communicates more than a paragraph of adjectives like "clean", "modern" and "impressive", which mean something different to everyone.

The same goes for code. Point at the file that is already right and say "do it like this one".

### 5. Treat every handoff like a handoff to a stranger

This one matters most once you work with more than one agent. When an orchestrator gives work to another agent, that agent usually starts without the conversation that came before. It knows only what the handoff message tells it.

So the handoff has to stand on its own: the goal, the context, the constraints, what is already done, and what to report back. If you would not hand that message to a contractor who joined five minutes ago, do not hand it to an agent either.

### 6. Check the work like you would check a colleague's

An agent's report is a claim, not a fact. When an agent tells me it tested something, I look at the test output. When it tells me a number, I want to see where the number came from.

This is not distrust. It is just review. We do it for each other's pull requests, and the same habit works here. In my own projects I go one step further and measure: my retrieval experiment has an eval set of 38 questions, so "it works better" turns into "it finds the right page for 37 of 38".

## It made me better at talking to people

The surprise for me was that none of this is really about AI.

Writing a good skill for an agent is the same work as writing a good onboarding document. Writing a good handoff is the same work as writing a good ticket. Asking an agent to confirm its plan is the same as asking a colleague "just so we are on the same page, you will do X and not Y?"

The habits carry over in both directions. A ticket that says who it is for, what done looks like and what is out of scope is a better ticket whether an agent or a person picks it up. Once you are used to writing that for agents every day, it is hard to go back to one line tickets for people.

AI did not remove communication from software development. It moved it to the center. The engineers who will get the most out of agents are not the ones with the cleverest prompts. They are the ones who can explain clearly what they want, why they want it, and how they will know it is done.

## A checklist you can steal

Before you give an agent (or a person) a task:

- **Who** is this for?
- **What is true** that the other side cannot know? (Your title, your tools, your constraints.)
- **What does done look like?**
- **What must never happen?**
- **Is there an example** of good I can point at?
- **Did I ask for a plan** before the work starts?
- **How will I check** the result?

If you work with agents every day, I would love to hear what habits changed for you. Did it make you a better writer too, or just a faster one?
