# Portfolio: forward-deployed positioning (design)

## Intent
Hiring managers in general should read the portfolio and see an engineer who owns customer problems from a vague request to production, builds integrations and AI systems, and ships results. The wording follows forward-deployed-engineering language without announcing a career change.

## Goals
- Reposition title, About, and bullets around customer problems, ownership, integrations, and results.
- Add a "selected work" section of 3-4 short case studies (problem, what I built, result) before the job history.
- Reconcile site content with the final resume (single source of truth for facts and numbers).

## Non-goals
- No live demos or video yet (the `demo: null` slots stay for later).
- No layout redesign, new pages, or new dependencies.
- No claims that are not on the resume or confirmed by the user (no direct customer-contact claims, no fintech or tax claims).

## Constraints
- Plain wording, no contractions, no resume numbers repeated in the About text.
- Nuxt 3 static site on GitHub Pages; content lives in `data/content.ts`.

## Approaches considered
- A. Copy-only rewrite. Chosen as the base.
- B. A plus a selected-work section. Chosen (user picked A and B).
- C. B plus live demos. Deferred; no recordings exist yet.

## Design
1. `data/content.ts`: new `profile.title`, rewritten `about`, and a new `caseStudies` array (title, problem, built, result, stack).
2. New `components/SelectedWorkSection.vue`, placed after About and before Work in `app.vue`, styled with existing card classes in `assets/css/main.css`.
3. Work history rewritten to match the resume's titles, dates, and bullets. Zuora and certifications are kept (my call; they are real and on the site today).
4. Projects descriptions updated to match the resume (RunPod self-hosted narration and avatar video, GDELT, Tableau-scoped multi-tenancy where relevant).
5. `nuxt.config.ts` meta description updated to match the new positioning.

## Case studies (draft; facts from the resume only)
1. Agentic production-error pipeline. Problem: production 500 errors needed manual triage across tools. Built: an agent integrating Datadog, Jira, GitHub, and Slack that finds root causes and proposes fixes. Result: error rates fell 81% while weekly traffic grew from 3.1M to 8.8M requests.
2. Vue 3 micro-frontend. Problem: new features were stuck on a legacy Vue 2 app. Built: a Vue 3 micro-frontend beside it, which also hosts the agentic UI behind the LLM chat. Result: new features ship on a modern stack while the old app keeps running.
3. Warehouse scan slowdown. Problem: a customer-reported pack-sheet slowdown. Built: traced it to a full-table refetch on every scan, then built an incremental cache and indexed delta endpoint. Result: p95 scan time from about 4 s to about 1.1 s.
4. Multi-tenant analytics app (Bear Cognition, early-stage startup). Problem: customers needed their own data in one app. Built: a server-side-rendered Nuxt app that passed tenant identifiers through the Tableau API to scope dashboards to each customer's Snowflake data, with user and app data in PostgreSQL. Result: customers made business decisions from their own data.

## Draft title and About
Title: senior software engineer building customer-facing AI systems and integrations
About, paragraph 1: I build software for customers and with them: taking a vague request, finding the real problem, and shipping something that holds up in production. Most of my recent work sits where full-stack engineering meets AI, including an agent that diagnoses production errors across the tools my team already uses.
About, paragraph 2: My degree is in Computing in the Arts, and I still treat software as a creative medium. The best tools feel designed, not just built. If you would like to talk, reach me at lukehartsc@gmail.com.

## Open items for the user
- Which Lasso 500-error figure is right: "81% as traffic grew 20%" (site) or "81% as traffic grew from 3.1M to 8.8M" (resume)?
- Is the Bear Cognition "PostgreSQL to Firestore transition" bullet accurate? Keep it or drop it.
- Bear Cognition as one role (resume) or two (site).

## Decisions (user)
- No separate selected-work section; the case-study content is folded into the work-experience bullets (problem, action, result), slightly more detailed than the resume.
- Lasso error figure: 3.1M to 8.8M weekly requests.
- PostgreSQL to Firestore move happened; keep it.
- Bear Cognition stays two roles on the site (II, I).
- Keep Zuora and certifications.

## Left to the builder
Exact CSS for the new section, bullet trimming to fit, and OG/meta wording.
