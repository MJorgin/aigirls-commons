---
name: aigirls
description: "Find, reuse, generate, or revise community AI character artwork for models, agents, and harnesses. Use for AI personas, avatars, character sheets, outfit variants, group illustrations, or reference-guided edits. 适用于 AI 娘、模型娘、工具娘、拟人头像、设定图、服装变体和参考图合照。"
---

# AIgirls

Use the [AIgirls catalog](https://github.com/MJorgin/aigirls-commons) to find a suitable design when the model, tool, or character variant needs to be resolved.

## Match

When the user's images already establish the exact designs or existing cover to edit, use those as the starting point. Look up the catalog when you need to identify a model, select a variant, or recover its source or prompt.

1. Extract the product or role name from the request. Keep the requested costume, artist, medium, and intended use separately. For several products, resolve each name separately.
2. Find the script relative to this skill folder and run `node scripts/match.mjs "产品名"` from that folder. Filter with `--category model` for a model family or `--category agent-harness` for a named agent or tool. The script uses the adjacent checkout if available and the public AIgirls catalog on GitHub when installed on its own. For a local copy of the catalog, pass `--catalog /absolute/path/to/characters.json`.
3. Read the matched archive and relevant work or prompt. Exact names and aliases come first. A model-family match for a numbered release uses the community design for that family. Several matches may represent different interpretations, such as Claude Code's pixel Clawd and the Claudia desktop pet. Use the request's cues to select a version. If the user only wants options, show the plausible matches with links.
4. If the lookup script cannot run, use the [catalog JSON](https://raw.githubusercontent.com/MJorgin/aigirls-commons/main/site/data/characters.json) or [GitHub character archives](https://github.com/MJorgin/aigirls-commons/tree/main/characters). A catalog read error leaves the lookup unresolved.

## Use or generate

- **Existing artwork:** Check the selected item's `license`, `permissionUrl`, and original source against the intended use, including reference uploads and modifications. The character's document license covers the locally written text and prompts. If the image terms are unclear, return its source link or offer an original concept when the task calls for making an image. Include the asset's title, author, source, license, and any modifications when applicable.
- **New illustration of a matched character:** Open the selected variant’s credited artwork and check its visible features before generating. Use that image as the identity reference when its terms allow it. Record the work link and credit alongside the generated variant. Call the available image generation tool when asked for an image. State which version was used. A new generated variant can still incorporate upstream character rights.
- **New tool outfit:** Match the tool's own designs first. If a new outfit is requested and the catalog returns a related model, confirm the relationship from the archive or the user's brief. For a tool based on a same-vendor model, carry over the model persona's identifying features and change the clothes, accessories, or proportions as requested. A third-party tool's ability to call a model alone does not make that persona its design base.
- **New character:** If neither a suitable design nor a confirmed model base is present, generate an original community interpretation tied to the product's role. If image generation is unavailable, deliver the prepared prompt and identify it as a prompt. Save generated or selected assets where the task needs them. Adding a design to the public catalog requires a request to publish or contribute it.

The matcher accepts joined and spaced names, so `ClaudeCode` and `Claude Code` both find Claudia, Clawd, and the DSH fleet. Use `Claude Code 娘` to narrow the results to Claudia and the fleet variant.

For DSH avatars, pass `DSH` to the matcher to browse `works[].tiles`, or `DSH Cursor` to get the individual image in `matchedAvatar.image`. Its `row` and `column` start at 1. Check `matchedAvatar.atlas` for attribution, source, and permissions. `GPT` finds the model profile with its `relatedAvatars`, while `DSH GPT` selects the Codex tile reused for GPT. On older catalogs without tiles, consult the linked fleet archive.

Queries such as `DeepSeek R1`, `GPT-4o`, `Kimi K2`, `MiniMax-M3`, and `Qwen3.5` resolve to their model families. A family match does not establish that a separate design exists for that release.

When present, `portrait` is an AIgirls redraw. Check its `description` and `credits` to identify the variant. For instance, the Seed profile has a short-haired Doubao portrait and a separate purple-haired Seed design. For prompt inputs and samples, open the prompt's `source` and resolve relative links from that file.

## Use reference images and revise

Assign each image a role before generating. For example, take the characters from a contact sheet and the formation from a group photo. For labeled lineups, specify the character order and exact display names. When revising, use the image the user is referring to and specify what the feedback changes. Inspect the result at its intended display size. See [reference images and visual checks](./references/reference-images.md) for the prompt and review workflow.
