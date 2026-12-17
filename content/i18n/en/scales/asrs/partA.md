---
id: asrs.partA
title: "Part A: the six-item screener (ASRS v1.1)"
---

## In brief {r}

[példa] Among the six questions there is one about how hard it is to finish the final touches of a project, and another about how driven you feel by an inner motor. At first they seem like ordinary everyday things, yet the entire screening part of the questionnaire rests on these six.

[modell] The six questions from the beginning of the ASRS v1.1 make up Part A. Instead of a point total, for each item we look at whether your answer reaches the level assigned to that item; the number of flagged items can therefore be between 0 and 6. It is for screening, not for diagnosis, and a validation of the Hungarian translation has not been established.

[kérdés] Which of the six was the hardest to answer, and why?

## What the scale measures, and what it does not {d}

On the platform, Part A is questions 1-6: four attention items (finishing the last details, organizing, forgetting appointments, putting off a task that requires thinking) and two items on motor and inner restlessness (fidgeting while seated, the feeling of being "driven by a motor"). The answer scale is: never, rarely, sometimes, often, very often. For the first three items an answer of "sometimes" or above counts as flagged, for the last three an answer of "often" or above; with at least four flagged items the interface shows a "symptom-consistent" screening result.

[modell] The threshold differs by item, so "flagged" does not mean the same thing for every item. Why the published screening rule sets a different level for each item cannot be verified here; this is how the platform applies the rule:

- Items 1–3 (finishing the last details, organizing, forgetting appointments): flagged if your answer is "sometimes" or more.
- Items 4–6 (putting off a demanding task, fidgeting, feeling driven): flagged if your answer is "often" or "very often".

[kutatás] The authors selected the six questions that came closest to the blind judgment of clinicians; in a sample of 154 people this gave 68.7% sensitivity and 99.5% specificity, with the unweighted six-item screener outperforming the unweighted eighteen-item version in sensitivity, specificity and accuracy (Kessler et al., 2005). In a sample of 668 people from a health insurer, the AUC for a four-category version of the screener was 0.90 (Kessler et al., 2007).

The item-by-item levels and the "four flagged items" rule are the platform's application; their agreement with the published WHO guidance could not be verified here with a PubMed source, which is why this is [modell] layer. A validation of the Hungarian version has not been established. The number only records on how many items you reported frequent difficulty; it says nothing about the cause.

## How it works {d}

The logic of the screener is that the six items that separate best across any group of difficulties are enough for the question "is it worth looking further?" That is why Part A is quick, but narrow: it does not contain the details of the twelve further items.

[kutatás] The six items were selected from the original eighteen by stepwise logistic regression, not on the basis of theory but on agreement with clinical classification (Kessler et al., 2005). The consequence is that the selected items include both motor and attention ones, but it is not visible separately which symptom group the flag comes from; the asrs.inatt and asrs.hyper chapters break this apart.

[magyarázat] The number of "flagged items" is therefore more of a gate than a measuring tape: we do not know whether there is a sharp break between four and five; the two sides of the threshold are just a rule, not two separate worlds.

## Where it may come from {d}

Why you flagged a given item often cannot be seen from the number; several backgrounds can be true at once.

[kutatás] According to the European consensus statement, ADHD mostly begins in childhood, may persist into adulthood, and in several countries few adults are diagnosed (Kooij et al., 2019). The review of the international consensus on the nature and causes of ADHD records many claims backed by strong evidence (Faraone et al., 2021).

[magyarázat] Another path is today's load: lack of sleep, worry, pain or low mood all increase the frequency on the items about finishing tasks and restlessness. A third possibility is a physical background, for example thyroid or a sleep disorder, which a doctor can decide. The questionnaire does not choose between the paths.

## Unmet needs and inner conflict

[magyarázat] Often the need for closure and the need for movement may collide: you would like to finish things properly, meanwhile you may feel that your body has to move, and the boring part overrides both.

## Typical automatic thoughts

- "Just this one more thing and I'm done." (you won't be done.)
- "Why can't I sit still in a meeting?"
- "I forgot, even though I wrote it down."
- "I'll start the hard part tomorrow."
- "I feel as if something is driving me."

## Triggering situations and maintaining cycles

It tends to concentrate in long, regulated sitting situations (a meeting, a lecture, queuing at an office) and on days with many small tasks. The loop: the postponed task creates tension, the tension drives you to move, the movement eats up the time, and by evening there is even more left unfinished.

[magyarázat] It may help many people to counteract this deliberately (for example by taking a walk before the meeting), and they may then experience it as milder; there is no measured data on this here.

## Life areas

**Work.** Meetings and paperwork affect most of the Part A items. **At home.** Repairs and errands that were begun but not finished. **Relationships.** Forgotten appointments and lateness caused by getting absorbed. **Studying.** Long sitting and putting off getting started together make it harder.

## Strengths and blind spots

Behind the items there is often momentum, quickly spinning ideas and interests pulling in many directions. The blind spot is that the six questions condense your life into a single number, and the number can shrink reality but can also inflate it. A low number of flagged items does not mean you have no difficulty: it may be that the distribution of your symptoms falls outside these six items.

## Distinctions

**Part A and Part B.** The six-item screener on its own is the quick question, Part B gives detail; even together they are not a diagnosis (asrs.partB). **Symptoms and sleep deprivation.** Filled in again when rested, a different number may come out. **Symptoms and anxiety.** The "driven by a motor" feeling can also come from anxiety. **ADHD and other conditions.** Telling them apart takes a professional, with a longer interview and a review of functioning in childhood (Kooij et al., 2019).

[kutatás] According to the European statement, recognition of adult ADHD is still established in few countries, and more research is needed on gender differences and on older adults (Kooij et al., 2019). [magyarázat] This means that the difficulty can stay unnoticed for a long time, for example in someone who compensates well or whose symptoms are less conspicuous. Adult assessment and any medication are always decided by a doctor; this screener says nothing about them.

## Low, medium and high score {d}

The number of flagged items falls between 0 and 6. There are two outcomes: with 0–3 flagged items the label is "not symptom-consistent", with 4–6 it is "symptom-consistent". The threshold is the platform's application of the screening rule; its local verification is not established, and a result on the border is only an indication.

~~~ábra bands
cím: Number of flagged items
leírás: The number of flagged items ranges from 0 to 6: with 0–3 items the label is "not symptom-consistent", with 4–6 "symptom-consistent". The threshold is the platform's application of the screening rule; agreement with the published rule was not verified (local, unverified cut-off); it is a signal, not a diagnosis.
min: 0
max: 6
sáv: 3 | Not symptom-consistent | 0–3
sáv: 6 | Symptom-consistent | 4–6
~~~

**0–3 flagged items.** The six-item screener does not mark this as symptom-consistent, but that does not rule out ADHD: sensitivity in the study cited above was 68.7%, meaning that in the sample studied about a third of the cases were missed. If the difficulty is persistent and bothers you, it is worth talking to a professional anyway; Part B and the detailed chapters can refine the picture. **4–6 flagged items.** It may be worth discussing with a professional. This is not a diagnosis, and it does not show whether the difficulty was also present in childhood.

[kutatás] **What 4–6 flagged items mean, and what they do not.** The accuracy of the six-item screener was measured in a sample in which people reporting childhood ADHD were over-represented (Kessler et al., 2005); according to the Swedish population study the screener has adequate validity in the general population too, but the six items do not work equally well, and the attention items discriminate better (Lundin et al., 2019). [magyarázat] It follows that a symptom-consistent result is rather a good reason to talk further than a naming of a condition: it can also come out in situations caused by lack of sleep, anxiety or low mood, and for a relatively rare condition in the general population there may be many false alarms among the flagged results.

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

What is missing: validation of the Hungarian version, local reference data and professional review; the item-by-item levels are also the platform's applications. The result is a snapshot looking back six months.
