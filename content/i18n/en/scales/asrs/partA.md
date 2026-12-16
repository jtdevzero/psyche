---
id: asrs.partA
title: "Part A: the six-item screener (ASRS v1.1)"
---

## In brief {r}

[példa] Among the six questions there is one about how hard it is to finish the final touches of a project, and another about how driven you feel by an inner motor. At first they seem like ordinary everyday things, yet the entire screening part of the questionnaire rests on these six.

[modell] The six questions from the beginning of the ASRS v1.1 make up Part A. Instead of a point total, for each item we look at whether your answer reaches the level assigned to that item; the number of flagged items can therefore be between 0 and 6. It is for screening, not for diagnosis, and I did not find a validation of the Hungarian translation.

[kérdés] Which of the six was the hardest to answer, and why?

## What the scale measures, and what it does not {d}

On the platform, Part A is questions 1-6: four attention items (finishing the last details, organizing, forgetting appointments, putting off a task that requires thinking) and two items on motor and inner restlessness (fidgeting while seated, the feeling of being "driven by a motor"). The answer scale is: never, rarely, sometimes, often, very often. For the first three items an answer of "sometimes" or above counts as flagged, for the last three an answer of "often" or above; with at least four flagged items the interface shows a "symptom-consistent" screening result.

[kutatás] The authors selected the six questions that came closest to the blind judgment of clinicians; in a sample of 154 people this gave 68.7% sensitivity and 99.5% specificity, outperforming the full eighteen items (Kessler et al., 2005). In a sample of 668 people from a health insurer, the AUC was 0.90 (Kessler et al., 2007).

The item-by-item levels and the "four flagged items" rule are the platform's application; I could not verify their agreement with the published WHO guidance here with a PubMed source, which is why this is [modell] layer. The Hungarian version has not been validated. The number only records on how many items you reported frequent difficulty; it says nothing about the cause.

## How it works {d}

The logic of the screener is that the six items that separate best across any group of difficulties are enough for the question "is it worth looking further?" That is why Part A is quick, but narrow: it does not contain the details of the twelve further items.

[kutatás] The six items were selected from the original eighteen by stepwise logistic regression, not on the basis of theory but on agreement with clinical classification (Kessler et al., 2005). The consequence is that the selected items include both motor and attention ones, but it is not visible separately which symptom group the flag comes from; the asrs.inatt and asrs.hyper chapters break this apart.

[magyarázat] The number of "flagged items" is therefore more of a gate than a measuring tape: between four and five there is no demonstrated sharp break, only the two sides of a threshold.

## Where it may come from {d}

Why you flagged a given item often cannot be seen from the number; several backgrounds can be true at once.

[kutatás] According to the European consensus statement, ADHD mostly begins in childhood, may persist into adulthood, and in several countries few adults are diagnosed (Kooij et al., 2019). The review of the international consensus on the nature and causes of ADHD records many claims backed by strong evidence (Faraone et al., 2021).

[magyarázat] Another path is today's load: lack of sleep, worry, pain or low mood all increase the frequency on the items about finishing tasks and restlessness. A third possibility is a physical background, for example thyroid or a sleep disorder, which a doctor can decide. The questionnaire does not choose between the paths.

## Unmet needs and inner conflict

Often the need for closure and the need for movement collide: you would like to finish things properly, meanwhile your body has to move, and the boring part overrides both.

## Typical automatic thoughts

- "Just this one more thing and I'm done." (you won't be done.)
- "Why can't I sit still in a meeting?"
- "I forgot, even though I wrote it down."
- "I'll start the hard part tomorrow."
- "I feel as if something is driving me."

## Triggering situations and maintaining cycles

It tends to pile up in long, regulated sitting situations (a meeting, a lecture, standing in a line at an office) and on days that require many small tasks. The cycle: the postponed task creates tension, the tension prompts movement, the movement eats up the time, and by evening there is even more left unfinished. People who counter this deliberately (take a walk before the meeting) often find it milder.

## Life areas

**Work.** Meetings and paperwork affect most of the Part A items. **At home.** Repairs and errands that were begun but not finished. **Relationships.** Forgotten appointments and lateness caused by getting absorbed. **Studying.** Long sitting and putting off getting started together make it harder.

## Strengths and blind spots

Behind the items there is often momentum, quickly spinning ideas and interests pulling in many directions. The blind spot is that the six questions condense your life into a single number, and the number can shrink reality but can also inflate it. A low number of flagged items does not mean you have no difficulty: it may be that the distribution of your symptoms falls outside these six items.

## Distinctions

**Part A and Part B.** The six-item screener on its own is the quick question, Part B gives detail; even together they are not a diagnosis (asrs.partB). **Symptoms and sleep deprivation.** Filled in again when rested, a different number may come out. **Symptoms and anxiety.** The "driven by a motor" feeling can also come from anxiety. **ADHD and other conditions.** Telling them apart takes a professional, with a longer interview and a review of functioning in childhood (Kooij et al., 2019).

## Low, medium and high score {d}

The number of flagged items falls between 0 and 6. There are two outcomes: with 0-3 flagged items the label is "not symptom-consistent", with 4-6 it is "symptom-consistent". The threshold is the platform's application of the screening rule; I found no domestic verification of it, and even a result right at the border is only an indication.

**0-3 flagged items.** According to the six-item screener there is no reason to move on urgently; if something still bothers you, Part B and the detailed chapters add nuance. **4-6 flagged items.** It may be worth talking it over with a professional. This is not a diagnosis, and it does not show whether the difficulty was already present in childhood.

## Cases

What follows are made-up people, not real persons; they only show what a given number may look like in everyday life.

### Rozália, 41, shop assistant

Rozália got five flagged items and was frightened: "so is this what I have?" During her shifts she is constantly in motion, but at the end of the billing she always leaves something half done.

> "It came out as five items. Does this mean I'm ill?"
> "It means that, according to the questionnaire, it is worth looking further. It gives no diagnosis."

[példa] Rozália prints out the result and asks her family doctor for an appointment. The number is the start of the conversation, not the end.

### Dániel, 23, computer science student

Dániel flagged three items. During the exam period he hardly sleeps, and the "driven by a motor" feeling gets stronger for him from coffee and deadlines.

[modell] In an exam period, lack of sleep and coffee can bring restlessness on their own, so the three may also reflect the current load.

> "After the exams I'll fill it in again and see what changes."
> "Good plan. It will tell you more then."

[kérdés] What was the last longer period like when you could live without any particular pressure?

### Gizella, 63, retired librarian

Gizella flagged two items, both about forgetting. She worries that this is a sign of something else.

> "I forget appointments. Is this ADHD, or aging?"
> "Nothing is decided from this much. The doctor also goes through the physical possibilities."

[példa] Gizella discusses the forgetting with her family doctor, and in the meantime writes her appointments in a calendar. The screener is not an answer, only a reason to ask the question.

## Communication examples

- To yourself: instead of "I'm defective": "closure and restlessness are frequent for me, so I plan for them".
- To a partner: "I looked at a short screener, it is not a diagnosis, but I'd like to tell you what I found."
- To a doctor: "I've brought my answers to these six questions, and I'd like help interpreting them."
- At work: "I'd ask for deadlines and the start of the meeting in writing."

## Exercises

All are short; if one brings shame instead of help, stop.

### 1. Rereading the six items

*What it is for:* turning the number into content. *Duration:* 5 minutes. For each flagged item, write down one concrete situation. *Be careful:* do not explain it, just write it down.

### 2. Movement break

*What it is for:* discharging restlessness. *Duration:* 3 minutes. Before or during a sitting situation, stand up and move. *Be careful:* do not treat it as a performance.

### 3. Finishing list

*What it is for:* making the last step visible. *Duration:* 10 minutes. Next to three unfinished things, note what would still remain to be done.

### 4. Sharing the result

*What it is for:* an outside perspective. *Duration:* 10 minutes. Tell someone what the screener measured and what it did not.

## When is it worth asking for help?

If the difficulty covered by the six questions has been present for a long time and keeps getting in your way, ask for a thorough assessment from a psychiatrist or a clinical psychologist. If you become low in the meantime, or the thought of self-harm comes to mind, you can talk to a staff member of the 116-123 (Hungary) Lelki Elsősegély Telefonszolgálat, the emotional first aid phone service; in immediate danger, 112 is the right number. If you are outside Hungary, call your local emergency number (112 in the EU).

## Literature and limits {d}

[kutatás] The source of the six-item screener is the selection study by Kessler et al. (2005), which Kessler et al. (2007) checked on a larger sample. Two consensus statements serve as clinical background (Kooij et al., 2019; Faraone et al., 2021); the six-item screener was also analyzed in a Swedish study (Lundin et al., 2019).

What is missing: verification of the Hungarian version, domestic reference data and professional review; the item-by-item levels are also the platform's applications. The result is a snapshot looking back over six months.
