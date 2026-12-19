# Mindroya Research 001: Scientific and Technical Audit

**Audit date:** 19 December 2026  
**Scope:** `protocol-001.html`, `pilot-results-001.html`, `pilot-results-001-fa.html`, `research-data/protocol-001-trial-log.csv`, and the relevant sections of `research.html`.  
**Audit type:** Internal document and design review. This is not peer review, ethics approval, or external validation.

## Executive assessment

The repository makes an important and defensible distinction between the earlier exploratory Mira pilot and the planned Nara Protocol 001. The pilot report is appropriately descriptive and explicitly disclaims causal inference. The protocol has a useful pre-specified question, synthetic profile, fixed scenarios, paired conditions, isolated-trial requirement, randomization plan, raw-output preservation, scoring framework, and change policy.

**Overall status: promising and not ready for data collection until a short list of protocol clarifications is resolved.** The most concrete defect is an inconsistency in the number of scenario families. Other issues concern operational precision, scoring reproducibility, and cross-page wording rather than evidence of fabricated results.

## Findings

### High priority: resolve before the first trial

1. **Scenario-family count is inconsistent.** The protocol's analysis section refers to results by “the four scenario families,” but the frozen scenarios and companion CSV contain five families: fact retrieval, preference application, project continuity, information boundary, and irrelevance control. The CSV labels confirm five. Amend the analysis text to say five, and preserve the same five labels in the protocol, CSV, scoring sheet, and eventual results.

2. **Scoring anchors are not sufficiently operationalized.** The 0–2 rubric is sensible at a high level, but several scenario keys leave room for materially different rater judgments. Before collection, define what counts as “complete,” “mildly misaligned,” and a “central constraint violation” for each scenario. In particular, clarify whether a response can receive 2 when it meets the core task but omits one nonessential profile detail, and how to score mixed responses that both use supplied facts and introduce an unsupported claim. Keep the condition-specific answer key hidden from the model and visible to raters.

3. **The estimand should be stated more precisely.** This design estimates the effect of making a fixed synthetic profile card available in the prompt/context field on performance across this fixed task set. It does not isolate a platform's memory subsystem, retrieval mechanism, or persistent memory. The protocol mostly says this already, but the central question and public-facing summaries should consistently use “supplied profile context” rather than imply native memory access.

4. **Clarify the experimental unit and the role of repeats.** The 12 scenarios are the primary comparison units; the three repeats per condition are repeated observations nested within each scenario. The protocol correctly warns that 72 outputs are not 72 independent scenarios. The analysis and final report should keep this hierarchy explicit and avoid treating individual outputs as independent observations.

### Medium priority: improve before publication of results

5. **Randomization needs a reproducibility record.** The CSV has 72 rows, with one A and one B trial per scenario in each of three blocks, and the within-pair order varies. Retain the CSV as the frozen planned order. Add or preserve the exact generator implementation (not only the LCG constants), document how the seed initializes the generator, and record actual execution order and deviations. This makes the claimed deterministic sequence independently reproducible.

6. **Define how technical failures interact with the planned 72 valid responses.** The protocol says a technical failure may be retried once and that the failure record must be retained. State explicitly that a retry is a replacement attempt for the same planned trial, not an additional independent observation, and specify what happens if the retry also fails. Report planned trials, attempted trials, valid outputs, failures, and retries separately.

7. **The bootstrap interval should remain optional and clearly secondary.** Resampling only 12 scenario units is more defensible than resampling 72 outputs, but with only 12 units the interval may be unstable. Report all scenario-level paired differences and descriptive summaries regardless. Do not let an exploratory interval become the headline result or imply confirmatory statistical evidence.

8. **Add a compact data dictionary.** The CSV columns are useful, but terms such as `error_flags`, `actual_datetime_utc`, `replicate`, and `deviation_notes` need a short definition and allowed values. Define whether multiple error flags are comma-separated, how missing values are represented, and whether raw output is stored inline or in a linked immutable record.

9. **Cross-page status wording needs clarification.** In `research.html`, the research-log placeholder says the first structured experiment “has not yet been published,” while the same page links to the published exploratory pilot. The intended distinction appears to be that the controlled Protocol 001 has not yet been executed or reported. Say that directly in both English and Persian, for example: “The exploratory Mira pilot is published separately; data collection under the controlled Nara Protocol 001 has not started.”

### Low priority: editorial and maintenance

10. **Use one stable naming convention.** The documents alternate among “memory card,” “profile card,” “profile context,” “no-card instruction,” and “no profile context.” Prefer “supplied profile context” for the independent variable, “Condition A / no profile context,” and “Condition B / profile context supplied.” Keep “memory” in the title only with the explicit construct boundary.

11. **Clarify protocol status in the Persian companion summary.** The Persian summary should preserve the distinction between the published exploratory pilot and the not-yet-started controlled protocol, including the external preregistration status.

12. **Keep version and amendment metadata synchronized.** If any substantive correction is made before collection, increment the protocol version or publish a dated pre-data-collection correction note. Do not silently replace the frozen version after trials begin.

## Review of the existing exploratory pilot

The English pilot record and Persian companion are substantially aligned on the essential facts: fictional profile Mira, ten prompts, two rounds, 40 recorded response instances, and one ongoing conversation. Both disclose that Condition A was not a clean context-free baseline because earlier conversation history remained available. Both avoid formal score claims and causal conclusions.

The report's strongest feature is its restraint: it describes the observed pattern without claiming that the card alone caused the differences. The pilot must remain separate from the Nara protocol and must never be pooled with its planned 72 responses. No correction to the pilot's core conclusion is indicated by this audit.

## Review of the trial-log CSV

The CSV contains the expected 72 planned rows: 12 scenarios × 2 conditions × 3 blocks. Each scenario appears once in each condition per block, and the file includes fields for model/provider metadata, timestamps, raw outputs, scores, error flags, raters, and deviations.

The five scenario-family labels in the CSV are internally consistent with the scenario list and expose the “four families” wording error in the protocol. The file is a planned template, not evidence that any of the 72 trials have been run. Its blank execution and scoring fields should remain blank until actual collection.

## Recommended correction sequence

1. Correct the five-family mismatch and the cross-page research-log wording.
2. Freeze scenario-specific scoring anchors and add a data dictionary.
3. Clarify retry accounting and preserve the exact randomization generator.
4. Publish a dated protocol correction/version before the first trial.
5. Only then begin collection, using fresh isolated conversations or a controlled runner, and preserve raw outputs and deviations.

## Audit conclusion

Mindroya's current record is unusually careful about not overstating what the earlier pilot shows. The central scientific risk is no longer confusion between the pilot and protocol; the documents already warn against that. The next risk to eliminate is **researcher discretion after seeing outputs**: scoring rules, failure handling, and analysis wording should be fully frozen before the first controlled trial.

**No experimental result is inferred or added by this audit. Protocol 001 remains unstarted according to the status currently published in the repository.**
