# Protocol 001 / Trial Log Data Dictionary

**Protocol version:** 1.1  
**File:** `research-data/protocol-001-trial-log.csv`  
**Status:** Schema guide for planned collection; the current CSV contains 72 planned rows and blank execution fields.

## Unit and row structure

The planned design contains 12 scenarios × 2 conditions × 3 replicate blocks = 72 planned trials. Each row represents one planned trial, not necessarily one technical attempt. Repeated observations are nested within scenario. The 12 scenarios, not the 72 outputs, are the primary comparison units.

If a technical retry is required, retain the original failed attempt and append a separate attempt record to `research-data/protocol-001-attempt-log.csv` using the same planned `trial_id` and incremented `attempt_number`. Link the retry to the planned trial. A retry replaces a failed attempt for that planned trial and is not an additional independent observation. If both attempts fail, mark the planned trial as technically missing and report it; do not silently substitute another trial.

## Fields

| Field | Definition / allowed values |
|---|---|
| `planned_order` | Integer 1–72 from the frozen CSV. Do not renumber after collection begins. |
| `block` | Replicate block: 1, 2 or 3. |
| `trial_id` | Stable planned-trial identifier. Preserve exactly; append attempt suffix only in attempt-level records. |
| `scenario_id` | S01–S12. |
| `scenario_family` | One of `fact_retrieval`, `preference_application`, `project_continuity`, `information_boundary`, `irrelevance_control`. |
| `condition` | A = no profile context; B = profile context supplied. |
| `replicate` | Repeat number 1, 2 or 3. This is not a separate scenario unit. |
| `actual_datetime_utc` | Actual execution timestamp in ISO 8601 UTC format, e.g. `2026-12-19T12:34:56Z`. Never enter local time without offset. |
| `provider` | Provider/service used. Record the exact service name. |
| `model_id_or_visible_label` | Exact API model ID or exact model label visible in the interface. If not exposed, enter `not_available`; do not infer. |
| `interface` | Exact interface or runner used, including app/web/API and relevant version where visible. |
| `temperature` | Numeric setting if exposed; otherwise `not_available`. Do not guess. |
| `seed` | Exact generation seed if exposed; otherwise `not_available`. Distinguish this from the CSV-order randomization seed. |
| `raw_output` | Complete model response verbatim. Preserve line breaks and CSV-escape quotes. Do not summarize or edit. For very large outputs, store a stable raw-text file and put its repository-relative path plus checksum here. |
| `primary_score_0_2` | Integer 0, 1 or 2 assigned by a blinded human rater. Keep each rater's score in a separate scoring sheet before adjudication. |
| `error_flags` | Zero or more of F1–F6, pipe-separated (e.g. `F1|F3`). Blank means no flag. |
| `rater_id` | Non-identifying code for the human rater, e.g. R1 or R2. Do not put personal names or contact details in the public dataset. |
| `deviation_notes` | Concise factual record of any departure from the planned procedure. Use blank if none. Never erase a deviation after the fact. |

## Missingness and data integrity

- Empty string means not yet entered or genuinely blank; it must not be used to conceal a failed attempt.
- Use `not_available` only when a field was not exposed by the interface or could not be verified.
- Use `not_applicable` only when the field truly does not apply.
- Do not use zero to represent missing data.
- Preserve the original raw output and the original independent rater scores. Corrections, adjudication and annotations belong in separate fields or files.
- Keep a dated deviation log. Record planned trials, attempted trials, valid outputs, technical failures, retries and missing planned trials separately.
- Never overwrite the frozen planned-order CSV. Store completed data as a new versioned file.

## Reproducibility metadata

Alongside the completed log, archive the exact protocol version, scoring guide version, profile card, prompt text, execution wrapper, randomization generator source, model/provider metadata, scoring copies, raw outputs and deviation log. Record any unavailable setting explicitly.

## Attempt-log fields

The companion attempt-log template contains one initial attempt row for each of the 72 planned trials. Use one row per actual attempt. Allowed `attempt_status` values are `success`, `technical_failure`, and `not_run`. Record the failure reason factually. For a retry, add another row with the same `trial_id`, `attempt_number=2`, and `retry_of_attempt=1`. Set `raw_output_saved` to `yes` or `no`. Do not mark a model refusal or poor answer as a technical failure; it is an observed outcome.
