---
title: "AI Agents Made Me a Better Communicator"
description: "I expected AI to make me a faster developer. It did. What I did not expect was that working with agents every day would show me, very honestly, how unclear I was when I asked for things."
date: "2026-12-02"
tags: ["ai", "agents", "communication", "career"]
draft: true
---

I expected AI to make me a faster developer. It did. What I did not expect was that it would make me a better communicator, mostly by showing me, very patiently and very honestly, how unclear I was.

## The mirror I did not ask for

Since 2025 my full time work has been agent driven web development. I work with Claude Code, Codex and GitHub Copilot every day, and I build what sits on top of them: agents that build and change web applications, skills that teach them how our projects work, and an orchestrator that hands work between agents.

That means I spend a large part of my day asking for things. And an agent is the most honest listener you will ever have. It does not nod along. It does not quietly fill the gaps with what it knows about you. It takes exactly what you wrote, makes its best guess about the rest, and shows you the result.

When the result was wrong, it was usually not the agent's fault. It was mine.

A small example. Recently I rebuilt my portfolio site with an AI agent. The code was fine. But it:

- called me an "AI Engineer", when my official title is Senior Analyst Programmer and my company is strict about titles
- wrote that I use Claude for my work, when I use Claude Code, Codex and GitHub Copilot
- described my AI work as a side project, when it is my full time job

I had never told it any of those things. In my head they were obvious. On the page they did not exist. A colleague who has known me for years would have guessed right. The agent could only work with what I said.

That is when it clicked for me. **The gap between what I meant and what I said had always been there.** People had just been covering it for me.

## What I had to get better at

### Saying the context, not just the task

I used to write requests like "make this look professional". That is a task with no context. Who will look at it? What is true that the reader cannot know? What are the limits?

Now I try to write the five lines of context before the one line of task. It felt slow at first. It is much faster than correcting the wrong result afterwards.

### Saying what must never happen

I had a lot of rules that only lived in my head. Do not push before I have checked it. Do not put client names on public pages. Do not invent numbers.

An agent cannot follow a rule it has never seen. So I wrote them down, once, and now every task starts with them. Writing them down also made me notice that I had never told some of my human colleagues either.

### Defining done

"Improve the page" never ends. "The page loads, works on a phone, and every number on it is real" ends. Agents taught me to say what done looks like, because without it they either stop too early or keep going forever.

### Showing an example instead of adjectives

Clean. Modern. Professional. Impressive. I used those words a lot, and they mean something different to everyone, including agents.

What worked much better was pointing at something real. When I said "I liked how my old website was divided into sections, take inspiration from it", the result was right on the first try. One example said more than a paragraph of adjectives.

### Checking that we understood the same thing

I type fast and short, typos included. Once I wrote "take inspiration and rate" when I meant "take inspiration and create". A person would ask. An agent might just guess.

So for anything larger, I now ask for a short plan first: what did you understand, what will you change, what will you leave alone. Thirty seconds of reading catches most misunderstandings. It is the same as asking a colleague "just so we are on the same page...", which I did not do nearly enough before.

### Writing for someone who starts from zero

When one agent hands work to another, the second one usually does not see the conversation that came before. It only knows what the handoff says.

Writing those handoffs taught me to write messages that stand on their own: the goal, the context, what is already done, what to report back. That turns out to be exactly what a good ticket or a good handover note to a person looks like.

### Checking claims instead of trusting summaries

An agent's report is a claim, not a fact. "Tests pass" means nothing until I see the output. In my own projects I took this further and started measuring things: my retrieval experiment has a set of 38 test questions, so "it works better" became "it finds the right page for 37 of 38".

That habit of asking "how do we know?" carries straight over to how I read status updates from people, and how I write my own.

## It was never about AI

Looking back, none of these lessons are really about AI. Context, constraints, a clear definition of done, examples, checking understanding, writing for a reader who was not in the room. These are the basics of communicating at work. I knew them. I just did not practise them, because the people around me were kind enough to fill in the gaps.

Agents do not fill in the gaps. Working with them every day gave me thousands of small, fast, honest lessons in where my gaps were. That practice is the part I would keep even if the tools changed tomorrow.

## A checklist I now use for agents and people

Before I hand over a task:

- **Who** is this for?
- **What is true** that the other side cannot know?
- **What does done look like?**
- **What must never happen?**
- **Is there an example** of good I can point at?
- **Have we confirmed** we understood the same thing?
- **How will I check** the result?

If you work with AI every day, has it changed how you communicate with people too? I would love to hear what it taught you.
