# Reference images and visual checks

## Separate the reference roles

Inspect the images and assign each a role in the generation prompt. Pass the images to the image tool in the same order. Use only the traits relevant to each role.

| Role | What to take from the image |
| --- | --- |
| Character identity | Faces, hair, palette, outfit silhouette, and identifying accessories. Match each design to its model or tool name. |
| Composition and pose | Formation, spacing, camera angle, gestures, and framing. These cues can come from a photo while the output uses drawn characters. |
| Background and rendering | Setting, medium, lighting, and texture. Describe these in text if the supplied images cover other roles. |
| Edit target | The image the user is referring to, or the latest accepted render if the user leaves the version open. Use it as the base for a change to proportions, background, text, or another part of the image. |

If references suggest different choices for the same role, follow the user's latest requirement for that trait. For a group, list the cast in final screen order with a short visual anchor per person. Specify the exact label spelling and case, its placement relative to each character, and the intended crop and aspect ratio. Allow room for labels and silhouettes at the final display size.

## Revise and review

- For targeted feedback, name the specific changes and preserve established decisions about identity, outfit, composition, and text unless the feedback changes them. Translate visual feedback into observable adjustments. For example, bring the waistline down and reduce oversized soles when legs look elongated. Use flat color, drawn details, and soft contact shadows when a stage looks too photographic.
- Compare the result with its references and, for an edit, with the previous version. For a lineup, count the people, then check each face, key accessory, position, and label in order. At the target display size, check label readability, cropping, overall anatomy, and whether the background competes with the characters.
- If anything drifts, make a focused correction and recheck the whole image. Save the accepted image to its destination and verify the file the page actually loads when publishing is requested.

## Example

The AIgirls cover used an eight-character sheet for identities and a girl-group photo for a single standing row. Left to right, the labels were DeepSeek, GPT, Claude, Gemini, Grok, Kimi, GLM, and Qwen. The follow-up used the completed lineup as the edit target and refined leg-to-torso proportions and the stage rendering. [Cover prompts and role order](https://github.com/MJorgin/aigirls-commons/blob/main/docs/readme-art.md#模型娘合照)
