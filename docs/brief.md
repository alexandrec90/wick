# Brief

## Purpose

A phone-friendly app that teaches general knowledge in short daily lessons, the way
language apps teach vocabulary. A streak keeps the learner honest, and an oral exam checks
that they can explain a subject aloud, not only recognise the right answer.

## Scope

In:

- Two starting subjects, vocabulary and history. More will follow.
- Lessons that teach four items and then quiz them, with a checkpoint per unit.
- Spaced review of everything already taught.
- Units written on request by an AI model, on any topic.
- An oral exam: give a talk through a microphone, answer three spoken follow-up
  questions, get a grade, corrections and the points left out.
- A day streak with three rechargeable freezes.

Out, for now:

- App stores, a backend of our own, and accounts of our own.
- Social features, leaderboards and reminders.

## Decisions

| Decision | Reason |
| --- | --- |
| A static page in `web/`, hosted as a claude.ai artifact | It opens on a phone and a desktop with nothing to install, and the host supplies private synced storage, speech and the AI model with no API key |
| No build step or framework | Three files are easy to change, and `logic.js` runs in Node unmodified |
| The streak is worked out from the list of practice days, never stored | Two devices cannot disagree, and a rule change applies to the whole history |
| A missed day uses a freeze automatically; five practice days earn one back; three at most | The three freezes were asked for. The recharge rate is a first guess |
| A gap longer than the freezes left ends the streak and spends none | Freezes that cannot save the streak should not be lost with it |
| One finished lesson, review or oral exam counts for the day | Small enough to keep up daily |
| Reviews after 1, 3, 7, 14 and 30 days; a mistake returns the item to 1 | Simple, and easy to tune |
| Progress refers to unit ids and item positions | Only ever append to `content.js`; reordering would attach progress to the wrong item |
| The examiner is told the talk is a speech-to-text transcript | Misheard words must not count against the speaker |

## Host

The page needs these artifact capabilities: `db`, `user`, `sample`, `tts`, `dictation`
and `ui` (`claims: "all"`). Opened anywhere else it still teaches, but saves in that
browser only and has no examiner. Built-in listening needs a desktop Chromium browser or
the Claude desktop app; on a phone the talk is entered with the keyboard's own dictation.

## Open questions

- Is the vocabulary at the right level?
- Which periods and regions of history come next, and which subjects after that?
- Is one freeze per five practice days the right rate?
- Should a talk be possible by voice on the phone too?

## First milestones

1. Use it daily for a week, including one oral exam with a real headset.
2. Adjust the level and the recharge rate from that week.
3. Add the next subject.
