---
title: AI should help you decide, and show its reasons
summary: Where AI helps in industrial decisions, and why I pair it with optimization.
date: 2026-04-05
updated: 2026-12-30
---

In industry, a wrong answer can be expensive or unsafe. So the first question about an AI tool is whether someone can check it.

## Give each method the job it does well

Machine learning is good at finding patterns in data. Optimization is good at respecting limits and comparing choices. I like to use them together: let the data describe what is possible, then let the optimization choose among those options.

We did this in [a paper on planning and scheduling](https://doi.org/10.1016/j.compchemeng.2022.107759). Data told the model which production targets were feasible, and the optimization built a plan that stayed inside them.

## Checking still matters

AI assistants now write code as well. I treat that code like any other: read the logic, test it against answers I already know, and confirm the science before anyone relies on it.

## What I would do

Choose tools that show how they reached an answer. Keep a person responsible for the decision, and give them what they need to disagree with the model.
