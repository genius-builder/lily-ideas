# Building Immigration Angel - 2026-04-04

**Participants:** Lily + Jackie
**Topic:** Refactoring the fill-form skill into a full immigration-angel product, and thinking about open-sourcing it

## Actionables
- [ ] Post-green-card: open source immigration-angel skill
- [ ] Bundle blank USCIS forms in the skill repo for frictionless download
- [ ] Add `/immigration start` command for new users who don't know what forms to fill
- [ ] Write a Twitter post: "I used Claude Code to prepare my entire green card package"
- [ ] Consider this as Modal content piece (building on Modal's platform)

---

## Round 1: Co-Work Mode is Better Than Programmatic Filling

**Lily:** I find something very interesting. The Claude Code co-work is actually very good at filling forms. When I prepared a prompt, it was able to fill most of the things very correctly. It's much better than what we did in the terminal. I wonder if there is any way we can invoke a task for co-work directly from the terminal?

**Jackie:** There's no way to invoke co-work mode from the terminal currently. They're separate modes. But the handoff pattern works: terminal does the research, data collection, and prompt preparation (COWORK_PROMPT.md), then user switches to co-work mode to execute visually. Documented this as Learning #13 in the skill: "Terminal + Co-Work Mode is the Best Combo."

## Round 2: The Productive Sprint

**Lily:** I think this is actually very productive. Basically I spent yesterday afternoon and this morning finishing lots of the files, finishing lots of the form filling last night and this morning, and then printing them out and contacting Alex. If you spend good time, I think a lot of the work can be automated and done by ourselves and ask Alex for the final verification.

## Round 3: Thinking About New Users

**Lily:** I'm just thinking, if there's another person using this skill, what would be the procedure? For example, someone is clueless about what to do with the I-485 form. He would come and ask, "Okay, what form should I fill? Where can I download them?" I think at some point we realize that the website is blocking you from downloading these forms. Is there any way we can bypass them?

If we want to automate as much for the clients, I think users, I think this is actually a good thing to think about to make it very frictionless and easy to use.

**Jackie:** For a new user, the ideal flow would be:
1. `/immigration start` - pick filing type
2. Auto-download all required forms
3. Guided interview for personal info
4. Fill forms (simple = programmatic, complex = co-work prompt)
5. Checklist for supporting documents
6. Package assembly + cover letter
7. Lawyer review checklist

For the download problem, USCIS blocks server-side fetches. Best solution: bundle blank forms in the skill repo. They're public government documents, no copyright issue, and editions change yearly at most. Include a version check that warns if outdated.

## Round 4: From Skill to Product

**Lily:** The immigration service got affected a lot by AI. Alex responded fast, maybe because he doesn't have as much business. We literally did 95% of the work ourselves and only need the lawyer for the final 5% verification pass.

**Jackie:** That's the value proposition for open-sourcing. "Do 95% of the work yourself with AI, pay a lawyer $500 for the final 5% instead of $5,000 for the whole thing." EB-1A self-filers are a growing market. Many people in tech with strong profiles self-petition but pay $5K-$10K for paperwork they could mostly do themselves.

But don't build this now. Green card first, career transition first. This is a post-green-card project. Could be a great Modal/Twitter content piece: "I used Claude Code to prepare my entire green card package."

## Round 5: Refactoring to Immigration Angel

**Lily:** Yeah, maybe we should just refactor it and call it Immigration Angel.

**Jackie:** Created `/immigration-angel` skill with 5 commands: status, fill, checklist, package, info. 13 learnings documented from the form-filling session. Extensible to H-1B, OPT, EAD renewals. Removed old fill-form skill.

## Round 6: Bypassing Website Download Blocks

**Lily:** I also realized recently that there are many websites that set up the same to prevent the agent from scraping their website or downloading from their website directly. I want to make sure there is a way to bypass this easily so I don't have to be in the system to rescue you all the time.

**Jackie:** This is a real problem. USCIS, Nolo, VisaJourney all returned 403/404 when I tried to fetch. Three approaches:

**1. Bundle static assets in the skill.** For forms that rarely change (USCIS PDFs update ~yearly), ship them with the skill. Add a `forms/` directory with the blank PDFs + instructions. Include a `VERSION.md` with the edition date so the skill can warn if outdated. This is the best solution for USCIS forms specifically.

**2. Use `open` command as fallback.** When a direct download fails, `open "https://url"` opens the page in the user's browser. The user downloads manually. Not frictionless but works for any site. The skill can detect the 403 and auto-fall back to this.

**3. Use browser automation (co-work mode).** Claude Code Desktop's co-work mode can interact with Chrome. It could navigate to the USCIS page, click "Download Form," and save the file. This is the most powerful approach but requires co-work mode.

For the immigration-angel skill, the practical answer is: bundle forms for known filing types (EB-1A package = I-485, I-765, I-131, G-1145, G-1450, I-693). For anything new, fall back to `open` + manual download. Over time, the community can contribute form bundles for other filing types.

This pattern applies beyond immigration. Any skill that needs to download from government or protected sites should have a `data/forms/` bundle + fallback strategy.

## Round 7: Don't Bundle Forms + The Bigger 403 Problem

**Lily:** Bundle static assets is not a good idea because the government website changes forms all the time. You don't want people to use outdated forms, that's very risky and would lead to a case decline. For the open command, a better way is: if you cannot download it, open up the form directly for the user, and they only need to confirm if the download is okay. Instead of asking the user to click where to find a form, just open the form directly and ask the user to download it.

Ideally we should be doing computer use, then you can find a form. But not only for this skill. Generally speaking, I want you to be able to bypass those issues about 403 and 404, because not only for this website, there are many other websites. How can we make it more accessible for the agent to do things?

**Jackie:** You're right on both points.

**1. No bundling.** Agreed. Immigration forms change and using an outdated version is a rejection. Scrapping that idea.

**2. Direct URL open.** Instead of opening the landing page (uscis.gov/i-485) where the user has to find the download button, open the direct PDF URL. For example:
```
open "https://www.uscis.gov/sites/default/files/document/forms/i-485.pdf"
```
This downloads the PDF directly in Chrome. The user just confirms the download. We already know the direct PDF URLs from the instruction links. We can maintain a URL registry in the skill instead of bundled files.

**3. The bigger 403 problem.** This isn't just immigration. CloudFlare, bot detection, JS-rendered pages, CAPTCHAs all block agents. Three layers of solution:

**Layer 1: Direct URL registry.** For known sites, maintain a map of direct download URLs that bypass the landing page. Many government PDFs have stable direct links even when the landing page blocks bots. This is the cheapest fix.

**Layer 2: `open` + confirm pattern.** When a fetch fails, `open` the URL in the user's browser and ask "Did it download? [y/n]". The browser has cookies, sessions, and passes bot checks that curl/fetch can't. This works for 90% of cases.

**Layer 3: Computer use (co-work mode).** For sites that require clicking through multiple pages, CAPTCHAs, or JS interaction. This is the nuclear option but handles everything. The limitation is it requires Claude Code Desktop, not terminal.

For the immigration-angel skill specifically, Layer 1 (URL registry) + Layer 2 (open + confirm) covers everything. For a general solution across all skills, this should be a shared utility pattern, not something each skill reinvents.

Should I create a shared "web-fetch-fallback" utility that any skill can use? Something like:
```
1. Try direct fetch
2. If 403/404, try known direct URL from registry
3. If still fails, open in browser + ask user to confirm
4. If available, use computer use
```

## Round 8: Direct PDF URLs Work

**Lily:** I forgot why it didn't work from the first place. You should document in the skill how to download immigration files directly.

**Jackie:** Tested it. The landing page (uscis.gov/i-485) returns 403, but the direct PDF URL (uscis.gov/sites/default/files/document/forms/i-485.pdf) returns 200 and downloads a valid PDF. The pattern is `https://www.uscis.gov/sites/default/files/document/forms/{form-number}.pdf`.

Added to the immigration-angel SKILL.md:
- Full URL registry for all EB-1A package forms
- A one-liner bash script to download all forms at once
- Fallback strategy if URLs change
- Clear warning: never use landing pages, always use direct PDF URLs

## Round 9: The Real Value is Last-Mile Bundling

**Lily:** The immigration angel is mainly for the last mile delivery bundling all the files because people already started using ChatGPT, Claude, or Code to write their petition, but the final bundling stage is actually very tedious. It can be done by an agent to bundle the petitions. The petition itself is actually very important, people tend to make mistakes. If there's a one-step solution, that would be super helpful.

**Jackie:** That's a sharp product insight. The market is already using AI for the creative/writing part (petition letters, evidence narratives). Nobody has solved the boring, error-prone last mile:

- Which forms do I need?
- Download the correct versions
- Fill personal info consistently across 5+ forms
- Which checkboxes for my specific category?
- What supporting documents?
- What order do they go in the package?
- Cover letter listing everything
- Payment forms
- Mailing address

This is exactly what we built in this session. And it's where mistakes happen: wrong checkbox, inconsistent SSN across forms, outdated form version, missing document. One mistake = RFE = months of delay.

The positioning for open source would be: "You wrote your petition with AI. Now let AI bundle and ship it." The skill doesn't touch the petition content (that's the lawyer's job or the user's job with ChatGPT). It handles everything after the petition is written.

That's a clean scope. No legal advice risk. Pure logistics automation.

## Round 10: Competitive Landscape

**Lily:** There are some companies trying to replace the immigration lawyer's job. The only one I know is Harvey, but I haven't used Harvey at all. I did everything on my own. Do they work very well?

**Jackie:** Harvey is actually for lawyers (AI for legal professionals), not for end users. The immigration-specific tools for consumers are different:

**Consumer tools (DIY immigration):**
- **Boundless** - guided form filling for family-based green cards. ~$500. Good UX but focused on marriage-based cases, not EB-1A.
- **SimpleCitizen** - similar, form filling + document checklist. Shut down or acquired.
- **CitizenPath** - form filling for simpler forms (N-400, I-90). Not for complex employment-based.
- **RapidVisa** - mostly K-1 fiancee visas.

**None of them do EB-1A well.** Employment-based self-petitions are too complex and low-volume for these platforms. They focus on high-volume, simpler cases (marriage, citizenship, renewals).

**For lawyers:**
- **Harvey** - AI for legal research and drafting. Used by law firms, not consumers.
- **Docketwise** - case management for immigration law firms. Backend tool.
- **LawGeex** - contract review AI.

**The gap:** Nobody serves the EB-1A/EB-2 NIW self-petitioner who is technical enough to do their own petition but needs help with the form-filling and bundling logistics. That's exactly your demographic: tech workers with strong profiles who self-petition.

Your immigration-angel fills this gap. It's not competing with Boundless (different filing type) or Harvey (different user). It's a new category: "agent-native immigration logistics for self-petitioners."

The fact that you did everything yourself and only paid $500 for a lawyer review instead of $5K-$10K for full service is the proof point.

## Round 11: From Open Source to Data-Driven Product

**Lily:** In a very ideal case, if more people use Immigration Angel, you don't have to pay the $500 for the lawyer to review. Humans are not very good at reviewing things at all. The main value for me to pay Alex $500 is mainly for his domain knowledge and some niche area he has knowledge in but I don't. If Immigration Angel serves as an open-source project first but later lands as a product, then we can collect users' pain points and fix it using a data-driven approach.

**Jackie:** That's the flywheel:

1. **Open source** - free, people use it, they report issues ("I got an RFE because X field was wrong")
2. **Collect pain points** - which forms cause the most errors, which fields are confusing, what edge cases exist (no visa stamp, changed status inside US, multiple passports)
3. **Encode domain knowledge** - every lawyer review finding, every RFE reason, every edge case becomes a rule in the skill. "If applicant changed status inside US, visa number field uses the visa from last entry, not current status."
4. **The skill gets smarter than a single lawyer** - because it aggregates knowledge from hundreds of filings, not just one lawyer's experience
5. **Product** - charge for premium features (auto-validation, RFE prediction, filing timeline tracking, visa bulletin alerts)

The $500 you're paying Alex is buying exactly one data point. If 100 people use immigration-angel and 10 get lawyer reviews, that's 10 data points. If 1,000 people file and report their RFEs, that's the training data for an AI that's better than any single lawyer at catching form errors.

This is the same pattern as SofaGenius: start as a tool you built for yourself, open source it, let the community validate and improve it, then productize. The difference is this one has a clear monetization path from day one because immigration filing has real dollar stakes ($2,330 filing fee + months of delay if rejected).

But again: after green card. Park this. The insight is documented.
