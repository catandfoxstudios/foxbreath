# FoxBreath AI — Full Product Plan
### From Zero to Launch in 90 Days · Solo Founder Edition

> *"AI shouldn't cost a fortune or spy on you. Privacy is a right, not a premium feature."*
> — FoxBreath AI Mission Statement

---

## Executive Summary

FoxBreath AI is a **privacy-first, locally-run AI companion** designed for people who are tired of paying per-token, watching their conversations get harvested, and being upsold at every turn. Built by a military veteran who understands that trust is earned — not purchased — FoxBreath runs entirely on your hardware using open-source Ollama models, stores every conversation locally, and charges a flat **$5/month** for unlimited use. The free open-source version under the MIT License ensures that anyone can run it forever at zero cost.

This document lays out the complete product plan: the MVP feature set, the three-month launch roadmap, the agent roles needed to ship it solo, the cost structure, and the pricing model that makes it sustainable without compromising the mission.

---

## The Problem Worth Solving

The AI industry has a pricing problem that disproportionately hurts everyday people. The dominant model — pay-per-token, cloud-dependent, always-logging — creates three compounding issues. First, **cost unpredictability**: a power user can burn through $50–$200/month on API calls without a clear ceiling. Second, **privacy erosion**: every conversation sent to a cloud model is a potential data point, training sample, or breach liability. Third, **access inequality**: the people who most need affordable AI tools — veterans, small business owners, rural communities, students — are priced out by the very platforms claiming to democratize intelligence.

FoxBreath AI attacks all three problems simultaneously. By running models locally via Ollama, there are no API calls, no per-token costs, and no cloud logs. The flat $5/month pricing eliminates unpredictability. The MIT license ensures the free version is genuinely free — not a crippled demo.

---

## MVP Feature Set (Version 1.0)

The MVP is deliberately scoped to what a solo founder can ship in 90 days without burning out. Every feature below is either already implemented in the mobile app or is a direct dependency of the core value proposition.

| Feature | Description | Status |
|---|---|---|
| **Local Chat Interface** | Full conversation UI with fox avatar, message bubbles, thinking animation | Implemented |
| **Local Memory Storage** | Auto-save chat context to AsyncStorage, searchable memory cards | Implemented |
| **Memory Depth Control** | Slider (1–10) to control how many context windows are retained | Implemented |
| **Fox Customization** | Outfit selector (Classic, Tactical, Cyber, Cozy) and voice styles | Implemented |
| **Model Selector** | Switch between llama3-mini, llama3, mistral, phi3 via Ollama | Implemented |
| **JSON Export** | Export full chat history + memories + settings as portable JSON | Implemented |
| **Auto-Backup Toggle** | Scheduled local backup to device storage | Implemented |
| **Privacy Mode** | Block all outbound network requests at the app level | Implemented |
| **Auto-Clean** | Remove temporary files and cache on session end | Implemented |
| **Onboarding Flow** | 3-slide introduction to privacy, memory, and pricing | Implemented |
| **Ollama Integration** | Connect to local Ollama instance for real model inference | v1.1 |
| **One-Click Installer** | Windows/Mac/Linux installer with bundled Ollama setup | v1.1 |
| **Text-to-Speech** | Fox voice output using device TTS engine | v1.2 |
| **Web Dashboard** | Browser-based settings panel for power users | v1.2 |

---

## Three-Month Launch Roadmap

The roadmap is structured in four two-week sprints followed by a two-week launch window. Each sprint has a single primary objective to maintain focus and avoid scope creep.

### Month 1 — Foundation (Weeks 1–4)

**Sprint 1 (Weeks 1–2): Mobile App Core**

The goal of Sprint 1 is to ship a working, installable mobile app with all core screens functional. This includes the chat interface, memory system, dashboard customization, export functionality, and settings. The app must run on iOS and Android via Expo Go for testing, and on web for the preview environment. All data must persist locally via AsyncStorage with zero network dependencies.

Deliverables: Working mobile app (this document's companion app), all 18 unit tests passing, design system established, fox logo finalized.

**Sprint 2 (Weeks 3–4): Ollama Integration**

The goal of Sprint 2 is to connect the mobile app to a locally running Ollama instance. This requires implementing the Ollama REST API client (`http://localhost:11434/api/chat`), streaming response support, model availability detection, and graceful fallback to the simulated response engine when Ollama is not running. The installer script for Windows, Mac, and Linux must bundle Ollama setup.

Deliverables: Real llama3-mini responses in the chat interface, model switching functional, installer scripts for all three platforms, connection status indicator in the chat header.

### Month 2 — Polish & Web Dashboard (Weeks 5–8)

**Sprint 3 (Weeks 5–6): Web Dashboard**

The web dashboard gives power users a browser-based control panel accessible at `http://localhost:7474`. It mirrors the mobile dashboard but adds advanced features: raw memory editor, conversation search with date filters, model parameter tuning (temperature, top-p, context length), and the ability to import a previous JSON backup. The dashboard is built as a static React app bundled with the desktop installer.

Deliverables: Functional web dashboard, memory import/export round-trip tested, model parameter controls, dark/light theme matching the mobile app.

**Sprint 4 (Weeks 7–8): Voice & Personality**

Sprint 4 adds text-to-speech output using the device's native TTS engine (no external API), a "purring" audio effect while the model is thinking, and the ability to record voice input via the device microphone. The four voice styles (Natural, Deep, Soft, Chipper) map to TTS pitch and rate parameters. The fox outfit system gets visual differentiation — each outfit changes the chat bubble color scheme and the avatar border style.

Deliverables: Voice output working on iOS and Android, microphone input with speech-to-text, purring audio on thinking state, visual outfit differentiation.

### Month 3 — Launch Preparation (Weeks 9–12)

**Sprint 5 (Weeks 9–10): Hardening & Testing**

This sprint is dedicated to quality. End-to-end testing on physical iOS and Android devices, performance profiling of the Ollama integration (targeting sub-2-second first-token latency on a mid-range laptop), memory leak detection in long chat sessions, and accessibility audit (VoiceOver/TalkBack compatibility). The auto-clean feature gets a real implementation that targets Expo's cache directories and temporary files.

Deliverables: Zero critical bugs on iOS 17+/Android 14+, performance benchmarks documented, accessibility score above 90, auto-clean functional on all platforms.

**Sprint 6 (Weeks 11–12): Launch Window**

The final two weeks are for launch infrastructure: App Store and Google Play submission, GitHub repository publication under MIT License, foxbreath.ai landing page, Stripe integration for the $5/month subscription, and community seeding (Reddit r/LocalLLaMA, Hacker News, veteran tech communities). The branded version remains on foxbreath.ai while the open-source fork lives on GitHub.

Deliverables: App Store submission, Play Store submission, GitHub public repository, foxbreath.ai live, Stripe $5/month subscription active, launch announcement posted.

---

## Agent Roles (Solo Founder Model)

Running this solo means wearing every hat. The following table maps each "agent role" to the tools, time allocation, and weekly cadence required to ship without burning out.

| Role | Responsibilities | Tools | Weekly Hours |
|---|---|---|---|
| **Product Manager** | Feature prioritization, sprint planning, user feedback synthesis | Notion, GitHub Issues | 4 hrs |
| **Mobile Developer** | React Native / Expo development, TypeScript, NativeWind | VS Code, Expo Go, Simulator | 20 hrs |
| **Backend Developer** | Ollama integration, local API server, installer scripts | Node.js, Express, Shell scripts | 8 hrs |
| **UI/UX Designer** | Screen design, icon assets, animation polish | Figma, AI image generation | 4 hrs |
| **QA Engineer** | Unit tests, device testing, regression checks | Vitest, physical devices | 4 hrs |
| **DevOps** | CI/CD pipeline, build automation, App Store deployment | GitHub Actions, EAS Build | 2 hrs |
| **Marketing** | Landing page, social posts, community engagement | Webflow/Vercel, Twitter/X | 4 hrs |
| **Support** | GitHub Issues triage, Discord/community responses | GitHub, Discord | 2 hrs |

**Total: ~48 hours/week.** This is a full-time commitment for 90 days. If you have a part-time co-founder or contractor available, the highest-leverage hire is a second mobile developer for Sprint 2–4, which would compress the timeline by 3–4 weeks.

---

## Cost Structure

One of FoxBreath AI's core promises is radical cost transparency. Here is the complete breakdown of what it costs to build and run this product.

### Development Costs (One-Time, 90-Day Build)

| Item | Cost | Notes |
|---|---|---|
| Developer time (solo, 90 days) | $0 (sweat equity) | Or ~$18,000 at $200/day market rate |
| Apple Developer Program | $99/year | Required for App Store |
| Google Play Developer Account | $25 one-time | Required for Play Store |
| Domain (foxbreath.ai) | ~$15/year | Already registered or ~$15 |
| Hosting (landing page) | $0–$20/month | Vercel free tier or Netlify |
| Design assets | $0 | AI-generated (this project) |
| **Total hard costs** | **~$140** | Excluding sweat equity |

### Monthly Operating Costs (Post-Launch)

| Item | Cost | Notes |
|---|---|---|
| Vercel/Netlify hosting | $0–$20/month | Free tier handles early traffic |
| Stripe processing fees | 2.9% + $0.30/transaction | On $5 subscription = ~$0.45/sub |
| Apple/Google store cut | 30% (year 1), 15% (year 2+) | On in-app $5 subscription |
| Customer support tools | $0 | GitHub Issues + Discord free |
| **Total at 100 subscribers** | **~$50/month** | After store cuts |
| **Total at 1,000 subscribers** | **~$200/month** | Hosting may need upgrade |
| **Total at 10,000 subscribers** | **~$500/month** | CDN + support tooling |

### Why This Model Works

Because FoxBreath AI runs entirely on the user's hardware, there are **no compute costs per user**. The marginal cost of adding a new subscriber is essentially zero — no GPU instances, no API quotas, no inference infrastructure. The only scaling costs are hosting the landing page, processing payments, and providing support. This is the fundamental economic advantage of a local-first architecture.

---

## Pricing Model

FoxBreath AI uses a **freemium-with-a-ceiling** model that is philosophically different from the token-based industry norm.

| Tier | Price | Features |
|---|---|---|
| **Free (Open Source)** | $0 forever | Full app via GitHub, self-hosted, MIT license, all features |
| **Standard** | $5/month | Pre-built installer, automatic updates, priority support, future premium outfits/voices |
| **Business** | $10/month | Multiple fox personas, team memory sharing (local network), bulk JSON export, invoice receipts |

The key philosophical commitments that apply to all tiers:

**No tokens.** There is no per-message cost, no credit system, no usage meter. You pay $5 and use it as much as you want.

**No upsells.** The $5 tier is not a gateway to a $50 tier. The Business tier at $10 exists for small teams, not as a pressure tactic.

**No ads.** FoxBreath AI will never display advertising. The business model is subscriptions and nothing else.

**No tracking.** The app contains zero analytics SDKs, zero crash reporting that phones home, zero telemetry. The only data that exists is on your device.

**Last version always free.** When a new major version ships, the previous major version's source code is tagged and permanently available on GitHub. You can always run the last version for free.

---

## Technical Architecture

FoxBreath AI is built on a **local-first, offline-capable** architecture. The following diagram describes the data flow:

```
User Device
├── FoxBreath Mobile App (React Native / Expo)
│   ├── Chat UI → AsyncStorage (messages, memories)
│   ├── Settings → AsyncStorage (preferences)
│   └── Ollama Client → HTTP localhost:11434
│
├── Ollama (local daemon)
│   ├── llama3-mini (default, fast)
│   ├── llama3 (balanced)
│   ├── mistral (deep reasoning)
│   └── phi3-mini (efficient)
│
└── Web Dashboard (optional, localhost:7474)
    ├── Memory Editor
    ├── Model Parameter Tuning
    └── Import/Export Manager

External (foxbreath.ai)
├── Landing Page (Vercel, static)
├── Stripe Subscription ($5/$10/month)
└── GitHub (MIT source, releases, issues)
```

No user data ever leaves the device. The only outbound connections are: (1) Stripe for payment processing, which never sees chat data, and (2) GitHub for update checks, which is opt-in and sends only the current version number.

---

## Go-to-Market Strategy

The target audience for FoxBreath AI's launch is the **privacy-conscious power user** — specifically the communities that already understand local AI: r/LocalLLaMA, r/privacy, r/selfhosted, and the Hacker News audience. These users are early adopters who will provide high-quality feedback, evangelize to their networks, and tolerate the rough edges of a v1.0 release.

The secondary audience is **veterans and military community members** — a demographic that disproportionately values operational security, data sovereignty, and no-nonsense tools. The founder's background is a genuine differentiator here, not a marketing angle.

The launch sequence is: (1) GitHub repository goes public with a strong README and MIT license, (2) Hacker News "Show HN" post, (3) Reddit posts in r/LocalLLaMA and r/privacy, (4) foxbreath.ai landing page with a clear value proposition and a "Download Free" CTA above the fold, (5) App Store and Play Store listings go live, (6) $5/month Stripe subscription activated.

Paid advertising is explicitly excluded from the launch strategy. The product's credibility depends on organic trust, and spending money on ads would contradict the "no nonsense" brand positioning.

---

## Risk Register

Every solo product launch carries risks. The following table identifies the highest-probability risks and the mitigation strategy for each.

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| Ollama integration complexity on mobile | High | Medium | Use desktop companion app as bridge; mobile connects to local network Ollama instance |
| App Store rejection (privacy claims) | Medium | High | Document all privacy claims with technical evidence; no "no tracking" without proof |
| Low initial downloads | Medium | Medium | Community-first launch; GitHub stars are a leading indicator before store downloads |
| Solo founder burnout | Medium | High | Hard sprint boundaries; no scope creep after Sprint 3; ship v1.0 before v1.1 features |
| Ollama model size (llama3 = 4GB+) | High | Medium | Default to llama3-mini (1.5GB); clearly communicate hardware requirements |
| Android background process limits | Medium | Medium | Use foreground service for Ollama; test on Android 12+ specifically |

---

## Success Metrics (90-Day Targets)

| Metric | Target | Measurement |
|---|---|---|
| GitHub stars | 500+ | GitHub repository |
| App downloads (free) | 1,000+ | App Store Connect + Play Console |
| Paid subscribers ($5/month) | 50+ | Stripe dashboard |
| Community posts/mentions | 20+ | Reddit, HN, Twitter |
| App Store rating | 4.2+ | App Store Connect |
| Unit test coverage | 80%+ | Vitest coverage report |
| Crash-free sessions | 99%+ | Local device testing |

Reaching 50 paid subscribers at $5/month generates $250/month in recurring revenue — enough to cover all operating costs with margin to spare. At 200 subscribers, the product is self-sustaining and the founder can reinvest in features or take a modest salary.

---

## Open Source Strategy

FoxBreath AI is MIT licensed. This is not a marketing decision — it is a philosophical commitment. The MIT license means:

- Anyone can fork, modify, and redistribute the code, including commercially.
- The foxbreath.ai branded version is built on the same codebase as the open-source version.
- The competitive moat is not the code — it is the brand, the installer experience, the automatic updates, and the community.

The GitHub repository will contain the full source code, a comprehensive README, contribution guidelines, and a clear distinction between the open-source core and the branded distribution. Contributors who improve the core benefit everyone, including the branded version. This is the same model used successfully by projects like Ollama itself, Tailscale, and Plausible Analytics.

---

## Appendix: One-Click Installer Plan

The one-click installer is a critical UX feature for non-technical users. The implementation plan:

**Windows:** NSIS or Inno Setup installer that (1) installs Ollama for Windows, (2) pulls llama3-mini model, (3) installs the FoxBreath desktop companion app (Electron wrapper), (4) creates a Start Menu shortcut with the fox icon, (5) starts the Ollama daemon as a Windows service.

**macOS:** `.dmg` installer with a drag-to-Applications flow. A post-install script runs `brew install ollama && ollama pull llama3:mini`. The app is code-signed with an Apple Developer certificate to avoid Gatekeeper warnings.

**Linux:** A single `curl | bash` install script that detects the distro, installs Ollama via the official installer, pulls the model, and installs the AppImage. A `.desktop` file is created for application menu integration.

All three installers are built and tested in Sprint 2 (Weeks 3–4) and are the primary deliverable that enables non-technical user adoption.

---

*FoxBreath AI · MIT License · foxbreath.ai · Built by a veteran, for everyone.*
