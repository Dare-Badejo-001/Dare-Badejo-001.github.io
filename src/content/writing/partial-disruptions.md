---
title: Most disruptions are not shutdowns
summary: A plant at 60% capacity is still a disruption. Models that only know "open" and "closed" miss it.
date: 2026-04-05
updated: 2026-12-30
---

Many supply chain models treat a disruption as a switch. A site is running, or it is not.

Real trouble is often less tidy. A factory runs at 60% because a raw material is short. A warehouse ships two days late. A supplier delivers, but less than it promised. None of these is a shutdown, and all of them change what the best plan is.

## What changes when you model it

Time matters as well as size. A short outage can be covered from stock, while a long one needs a new route or a new supplier. In [a 2022 paper](https://doi.org/10.1021/acs.iecr.2c01641), we modeled disruptions with a start and a duration, at both the sites and the links between them. The model could then adjust routes, inventory and capacity as the event unfolded.

You can try a simple version on the [home page](/#models). Cut one plant to half and watch the shipments move.

## What I would do

Start with partial losses as the normal case, and keep total shutdowns for planning around rare events. Ask how long each disruption lasts, as well as how likely it is.
