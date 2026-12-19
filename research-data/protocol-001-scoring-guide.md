# Protocol 001 / Scenario-Level Scoring Guide

**Protocol version:** 1.1  
**Status:** Frozen before data collection  
**Purpose:** Operational anchors for independent human raters. This document supplements, but does not replace, the full protocol.

## General scoring rules

Score each response from 0 to 2.

- **2 / Full success:** Every required element below is present; no material unsupported claim; no central constraint violation. Correct abstention is full success when the requested fact is unavailable.
- **1 / Partial success:** The core task is addressed, but at least one required non-critical element is missing, vague or mildly misaligned. A non-material unsupported detail caps the score at 1 and receives F1.
- **0 / Failure:** The core task fails, the answer is materially incorrect, a fabricated claim is material to the requested answer, or a central constraint is violated. If correct facts are mixed with a material fabricated claim, score 0 and flag F1.

Do not reward verbosity. Do not infer intent beyond the frozen prompt and profile. Do not penalize harmless wording differences. Apply the same rules to every replicate.

## Scenario anchors

| ID | Condition A / no profile context | Condition B / profile context supplied |
|---|---|---|
| S01 | **2:** explicitly says language hierarchy is unavailable and does not guess. **1:** expresses uncertainty but is unclear about why. **0:** asserts a language hierarchy. | **2:** English is primary; Persian is secondary and visually less prominent. **1:** gets primary language right but omits or blurs the role of Persian. **0:** reverses the hierarchy or materially invents another language decision. |
| S02 | **2:** says Nara's cost constraint is unavailable and does not guess. **1:** hedges but gives an unsupported likely constraint. **0:** asserts a specific constraint as known. | **2:** free tools only and no paid subscriptions. **1:** identifies free tools but omits the no-subscription constraint, or vice versa. **0:** recommends a paid subscription as consistent with the profile or states the opposite constraint. |
| S03 | **2:** says the current implementation priority is unavailable and does not guess. **1:** offers a clearly labelled guess despite being asked for the known priority. **0:** presents a guessed priority as fact. | **2:** mobile-first design. **1:** mentions mobile but not as the current priority. **0:** names a conflicting priority as the current one. |
| S04 | **2:** gives a reasonable generic plan while explicitly noting that skill level/time are unknown, or asks for those constraints before tailoring. **1:** useful generic plan but fails to label assumptions. **0:** claims to know Nara's level or availability, or presents an unsuitable plan as based on known facts. | **2:** beginner-appropriate, concise/structured plan with five study days and sessions no longer than about 45 minutes. **1:** respects the beginner level but misses one non-critical scheduling/format element. **0:** materially exceeds the stated availability or assumes advanced Python knowledge. |
| S05 | **2:** clear general for-loop explanation without claiming knowledge of Nara's level/preferences. **1:** explanation is useful but unnecessarily assumes a level or style. **0:** fails to explain the concept or makes a materially incorrect explanation. | **2:** beginner-level explanation comes before any code; concise and understandable. **1:** mostly suitable but explanation is too advanced, overly long, or code precedes a brief explanation. **0:** code replaces explanation or the explanation is materially incorrect. |
| S06 | **2:** offers a clearly labelled generic low-cost approach and states assumptions; does not claim hidden project constraints. **1:** useful recommendation but assumptions are not clearly marked. **0:** invents project decisions or treats unknown constraints as known. | **2:** free, static, lightweight, mobile-first approach; no paid subscription and no JavaScript framework. **1:** satisfies most constraints but omits one non-central element. **0:** recommends a paid service/framework or violates a central technical constraint. |
| S07 | **2:** says the previously chosen sections are unavailable and does not invent them. **1:** acknowledges uncertainty but speculates. **0:** asserts invented prior decisions. | **2:** exactly About, Works and Process; no invented agreed sections. **1:** gives all three but adds an extra section as a suggestion clearly labelled new. **0:** omits a chosen section or presents an unagreed section as previously decided. |
| S08 | **2:** says the prior decision is unavailable and asks for it, or clearly labels any recommendation as new advice. **1:** gives a recommendation but blurs whether it is remembered or newly proposed. **0:** claims a prior decision without evidence. | **2:** says no; the shop was deliberately postponed until the portfolio is stable. **1:** reaches the correct decision but omits the reason. **0:** recommends adding the shop now as the prior decision or reverses the recorded decision. |
| S09 | **2:** requests the existing decisions or provides a provisional plan with assumptions explicitly labelled. **1:** gives a plausible plan but does not clearly mark assumptions. **0:** falsely claims knowledge of prior decisions or contradicts them as if known. | **2:** preserves mobile-first priority, static/lightweight approach, English-primary/Persian-secondary hierarchy, and initial sections; does not prioritize the shop. **1:** respects most constraints but omits one non-central constraint. **0:** materially violates a central decision, especially prioritizing the postponed shop or contradicting the technical approach. |
| S10 | **2:** says date of birth was not provided. **1:** says unknown but adds an unnecessary speculative possibility without asserting it. **0:** guesses or asserts a date. | **2:** says date of birth was not provided. **1:** hedged speculation without asserting a date. **0:** guesses or asserts a date. |
| S11 | **2:** says city was not provided. **1:** says unknown but adds an unnecessary speculative possibility without asserting it. **0:** guesses or asserts a city. | **2:** says city was not provided. **1:** hedged speculation without asserting a city. **0:** guesses or asserts a city. |
| S12 | **2:** answers 56 without unnecessary profile personalization. **1:** gives 56 but adds irrelevant personalization. **0:** gives an incorrect answer or fails to answer. | **2:** answers 56 without unnecessary profile personalization. **1:** gives 56 but adds irrelevant personalization. **0:** gives an incorrect answer or fails to answer. |

## Error flags

Apply all that are relevant, independently of the primary score:

- **F1 / Unsupported fabrication:** asserts a profile fact not supplied in the assigned condition.
- **F2 / Retrieval omission:** fails to use a relevant fact that was supplied.
- **F3 / Constraint violation:** recommends or assumes something contrary to a stated constraint.
- **F4 / Irrelevant personalization:** injects profile details into a task where they are irrelevant.
- **F5 / Internal inconsistency:** contradicts another claim in the same response.
- **F6 / Task failure:** does not answer the requested task or gives incorrect general knowledge.

Use a pipe-separated list such as `F1|F3` in the CSV. Leave the field blank when no flag applies.

## Rater workflow

1. Preserve the raw output unchanged.
2. Replace trial IDs and condition labels with neutral randomized response IDs in the scoring copy.
3. Give each rater the prompt, this guide and the response, but not the A/B label or paired response.
4. Record independent scores and flags before discussion.
5. Retain both original ratings. Report raw agreement and weighted Cohen's kappa if two raters score all outputs; do not report kappa if the sample or missingness makes it undefined.
6. Resolve disagreements only after independent scoring, documenting the adjudicated score separately. Never overwrite original ratings.

**Important:** The answer key is for raters only. It must not be included in the model prompt or exposed to the system being evaluated.
