# Alfa Skill - 2026-04-03

**Participants:** Lily + Jackie
**Topic:** Creating an OpenClaw skill for the Alfa video embedding search system at work

## Actionables
<!-- Updated as action items emerge from conversation -->

---

## Round 1: Alfa Current State + OpenClaw Skill Idea

**Lily:** Right now for the Alfa project, we have the video embedding model, which is a video Cosmo model. It is using a prompt to select different data. It has been used across different teams. Just once in a while, the team will give me feedback on things to update. For example, maybe we should remove/adjust the camera, because right now we are doing SQL over the prompt-based embedding search. Instead of doing all six cameras, we could do maybe two front cameras only, this kind of nitty-bitty things.

I'm thinking about creating a skill for these in OpenClaw, because internally we can only use OpenClaw, we cannot use Claude Code yet. I think it should be pretty similar. I just wonder what is the best way to handle this.

**Jackie:** A few questions to narrow this down:

1. What does the current workflow look like when a team gives you feedback? You manually update SQL queries, camera configs, prompts? Or is there a config file somewhere?

2. When you say "skill for OpenClaw," are you thinking a skill that lets someone say "/alfa adjust cameras to front-only" and it updates the config? Or more like a skill that handles the full search pipeline (prompt -> embedding -> SQL -> results)?

3. How similar is OpenClaw to Claude Code in terms of skill structure? Does it use SKILL.md + tools like Claude Code does?

The simplest version would be: a skill that wraps the common adjustments (camera selection, prompt tuning, SQL filters) so that instead of you manually tweaking SQL, anyone on the team can describe what they want and the skill translates it to the right query/config change. That way the "nitty-bitty" feedback doesn't always come back to you.

## Round 2: The Vision - Config + Preview Before Deploy

**Lily:** Regarding the current workflow, we manually update the SQL query and the prompt config. The prompt config supports the SQL, and the prompt-based embedding search is a hybrid thing being used in the raw data selection. We then send it to auto-labeling, that's number one. Right now this config is being used in the Alfa curate data selection strategies for active learning. When I say skill for OpenCode, I think it could be "Alfa adjust cameras to front only" and then update the config. That's the basic thing.

Right now when we do WaveMind or Career Angel, we have different bash scripts. I find that super useful. Also we have this local server that can visualize things. In a very ideal case, I want people to do something similar where they have a prompt, they also see a visualization locally so they can validate it before deployment.

**Jackie:** I see exactly what you mean. The pattern you've built is:

1. **Skill** (natural language command) -> updates a config/file
2. **Local server** (serve.sh) -> renders a preview of what changed
3. **Human validates** -> then deploys

For Alfa, that would look like:

```
alfa/
├── SKILL.md          # "alfa adjust cameras to front-only"
├── config/
│   ├── cameras.json  # which cameras are active
│   ├── prompts.json  # embedding search prompts
│   └── sql/          # generated SQL queries
├── lib/
│   ├── serve.sh      # local preview server
│   └── deploy.sh     # push config to production
└── preview/
    └── index.html    # shows current config, sample results, before/after
```

The flow:
1. User says: "/alfa use only front cameras for highway scenes"
2. Skill reads current config, updates cameras.json + regenerates SQL
3. Preview server shows: "Before: 6 cameras, 80K videos. After: 2 cameras, 32K videos. Sample results: [thumbnails]"
4. User validates, then runs deploy

The preview is key. It's the same pattern as career-angel (edit resume -> see it rendered) and warroom (edit tasks -> see dashboard). The difference is Alfa's preview needs to show data samples, not just text.

Question: can OpenCode run a local Python server? Or is it more restricted than Claude Code in terms of tool access?

## Round 3: It's Just One YAML File

**Lily:** Just to be clear, the config is just a YAML file. It's a prompt.yaml file that contains a SQL query and also the prompt for different scenarios in one file. We don't have different JSON and SQL, it's just one YAML file that contains everything.

**Jackie:** That's even simpler. So the skill boils down to:

1. User says "/alfa adjust X"
2. Skill reads prompt.yaml, understands the structure (SQL + prompts per scenario)
3. Makes the edit (e.g. filter cameras, tweak prompt wording, add scenario)
4. Writes back to prompt.yaml
5. Preview server renders the before/after so user can validate

The YAML is the single source of truth, like warroom's index.html. No config sprawl.

Can you share what prompt.yaml looks like? Even a sanitized example. I want to understand the structure: how are scenarios organized, where does the SQL live relative to the prompts, what fields are editable. That way I can sketch the SKILL.md properly.

## Round 4: YAML Structure Revealed

**Lily:** (shared example)
```yaml
# RCTA. Rear cross traffic alert
# * Parking lot scenes with cross traffic actors coming from the rear
# * Both angled and perpendicular parking
# * Grocery stores (for shopping carts)
  - name: "rear_cross_traffic_alert"
    prompts:
      - prompt: "a back view of car backing up into bushes, or wall or other obstacles"
        camera_names: *back-svc
        similarity_threshold: 0.26
        sql_filter: *m1_and_m2
      - prompt: "parking lot scene with objects crossing from back view"
        camera_names: *back-svc
        similarity_threshold: 0.30
        sql_filter: *prefer_m2_over_m1
      - prompt: "angled and perpendicular parking scenes from the back view"
        camera_names: *back-svc
        similarity_threshold: 0.30
        sql_filter: *prefer_m2_over_m1
      - prompt: "grocery store, shopping carts from the back view"
        camera_names: *back-svc
        similarity_threshold: 0.30
        sql_filter: *prefer_m2_over_m1
```

**Jackie:** Now I see the full picture. Each scenario is:
- **name**: scenario ID
- **comments**: human-readable description of what we're looking for
- **prompts[]**: list of embedding search prompts, each with:
  - **prompt**: natural language for the Cosmo embedding model
  - **camera_names**: YAML anchor (e.g. `*back-svc`, `*front-svc`)
  - **similarity_threshold**: how strict the match is
  - **sql_filter**: YAML anchor for the SQL filter strategy

So the common adjustments people ask for are:
1. **Change cameras**: swap `*back-svc` to `*front-svc` or `*all-cameras`
2. **Adjust threshold**: make it stricter (higher) or looser (lower)
3. **Edit prompts**: refine the natural language description
4. **Change SQL filter**: switch between filter strategies like `*m1_and_m2` vs `*prefer_m2_over_m1`
5. **Add a new scenario**: new name + new prompts block

The skill would be something like:

```
/alfa add scenario "construction_zone" with front cameras, threshold 0.28
/alfa change rear_cross_traffic_alert cameras to front-only
/alfa lower threshold for rear_cross_traffic_alert to 0.22
/alfa add prompt "delivery truck unloading" to rear_cross_traffic_alert
```

And the preview would render the YAML diff (before/after) plus maybe run a dry-query showing how many videos would match.

Does this match what people actually ask you to change? Or are the requests more freeform like "I need more highway merging data"?

## Round 5: Keep It Simple - Two Commands

**Lily:** I think we can keep it simple. Change and lower and adjust should just be one. Maybe just "alfa change" and "alfa add"? And "alfa visualize"? I want to keep it simple so people don't need to remember so many commands.

**Jackie:** Agreed. Three commands max:

```
/alfa add "scenario_name" ...     # create a new scenario
/alfa change "scenario_name" ...  # modify anything: cameras, threshold, prompts, sql_filter
/alfa visualize                   # preview current config
```

"change" handles everything: cameras, thresholds, prompts, filters. The user just describes what they want in natural language:

```
/alfa change rear_cross_traffic_alert to use front cameras with threshold 0.22
/alfa change rear_cross_traffic_alert add prompt "delivery truck unloading"
/alfa change rear_cross_traffic_alert remove the grocery store prompt
```

The skill is smart enough to figure out which field to edit from the natural language. No need for separate "lower", "adjust", "swap" commands.

And `/alfa visualize` renders the current prompt.yaml as a clean HTML preview. Could even show a table: scenario name, number of prompts, cameras, thresholds at a glance.

Want me to draft the SKILL.md for this?

## Round 6: The Data Join Problem

**Lily:** Right now there is another pain point that our data is saved in the ScaleX dataset format. Whenever we need to load something, we always need to hydrate it. Also, the embedding-based search is pretty big, we don't want to do that very expensively.

There is this different dataset in ScaleX. We need to do the join overlap of the table between the alfa table (which is a table of embeddings saved) and also the label data with some metadata. We need to find a way to join these two tables to get some data.

**Jackie:** So there are two separate data sources:

1. **Alfa table**: embeddings from the Cosmo model (big, expensive to search)
2. **ScaleX label table**: labeled data with metadata (dataset format, needs hydration)

And the workflow is: embedding search finds candidate videos, then you need to join with ScaleX metadata to get the actual usable data. The join is the friction point.

A few questions:
1. What's the join key? Video ID? Sequence ID? Timestamp?
2. Is the join currently done manually in SQL, or is there a script?
3. When you say "hydrate," do you mean pulling the actual video/image data from ScaleX storage, or just loading the metadata rows?

For the skill, this could be a fourth command:

```
/alfa query "rear_cross_traffic_alert"   # runs the search + join, returns matched data
```

Or it could be part of `/alfa visualize` - after showing the config, it runs a dry query showing: "This config would match ~2,400 sequences from alfa table, of which 1,800 overlap with ScaleX labels." That way you validate both the config AND the data availability before deploying.

But I want to understand the join mechanics first before designing this.

## Round 7: Join Key = Slice ID

**Lily:** The join key will be the slice ID. The slice ID is basically one slice ID per video sequence, and each video sequence will have maybe six different camera views. That's it.

**Jackie:** Clean. So:

- slice_id is 1:1 with a video sequence
- Each sequence has ~6 camera views
- Alfa table has embeddings per (slice_id, camera_name)
- ScaleX table has labels/metadata per slice_id

The join is just `alfa.slice_id = scalex.slice_id`. Simple.

So the full flow for the skill:

```
/alfa change "rear_cross_traffic_alert" use front cameras only, threshold 0.25
```
1. Reads prompt.yaml, updates the scenario
2. Shows YAML diff

```
/alfa visualize
```
1. Renders all scenarios as a table
2. For each scenario, runs a COUNT query: how many slice_ids match in alfa table
3. Shows overlap with ScaleX: how many of those slice_ids exist in the label table
4. Summary: "rear_cross_traffic_alert: 2,400 matched / 1,800 with labels"

```
/alfa query "rear_cross_traffic_alert"
```
1. Runs the actual embedding search + SQL filter
2. Joins with ScaleX on slice_id
3. Returns the slice_ids (or exports to a file)

Want me to draft the SKILL.md now? I think we have enough to write it. Three commands: change, visualize, query. Plus add for new scenarios.

## Round 8: Final Design - 3 Commands

**Lily:** So we will have three different modes: change, visualize, query. That's pretty much it.

**Jackie:** Writing the SKILL.md now.

## Round 9: Wrap Up

**Lily:** I think we can wrap up the conversation for alfa for today.

## Actionables (Final)
- [x] Drafted SKILL.md with 3 commands: change, visualize, query
- [x] Created ARCHITECTURE.md documenting the full pipeline, data model, config format
- [ ] Add serve.sh for local preview server
- [ ] Add preview/index.html for config visualization
- [ ] Test with actual prompt.yaml file at work
- [ ] Port to OpenCode skill format (verify compatibility with OpenClaw)

## Round 10: Switched to Green Card Form Filling

Session continued with green card I-485 form filling. Created REQUIREMENTS.md (all required fields/evidence for EB-1A), MY_INFO.md (single source of truth for all forms), and FILL_GUIDE.md. Starting guided interview to collect remaining info.
