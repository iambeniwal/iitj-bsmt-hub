# BSMT Study Hub

A study hub for **IIT Jodhpur's B.S. in Management & Technology** (off-campus, batch 382).
It covers the whole programme, not one quiz: notes, a question bank, flashcards, timed mock
papers and mistake revision for every course, semester after semester.

It replaces the Semester 1 Quiz 1 sheets
([iitj-bsmtsem1-quiz1-prep](https://github.com/iambeniwal/iitj-bsmtsem1-quiz1-prep)), and
all of their content has moved here.

**This is a student-made study aid, not official IIT Jodhpur or Masai School course material.**
Always check the LMS for the authoritative syllabus and assessment details.

Compiled by **Rahul Beniwal**. [LinkedIn](https://www.linkedin.com/in/iambeniwal/)

## What it does

Built around what classmates asked for after Quiz 1:

| Asked for | Where it lives |
|---|---|
| Topic-wise practice | Course → *Topics & practice*: every topic has its own drill, with a mastery bar |
| Flashcards (active recall) | *Flashcards*: every trap and key definition (742 cards), on a spaced-repetition schedule |
| Master question bank | *Bank*: all questions in every course, searchable and filterable, any result set drillable |
| Common confusions / traps | Course → *Traps*, and in the flashcard deck |
| Timed mock tests | Course → *Assessments* → *Sit a mock*: a full-length paper on the real clock, marked at the end with −0.25 negative marking, plus a colour-coded result grid |
| Practice that adapts to you | *Today* on the home page and *Smart session* on each course: mistakes, due reviews and weakest topics first; every topic labelled weak, shaky or strong |
| Mistake revision | *Mistakes*: every question you miss stays here until you answer it correctly **twice in a row** |

**Guest or signed in.** As a guest, progress is stored in the browser (`localStorage`) and
never leaves the device, and clearing browser data deletes it. Signing in with an
`@iitj.ac.in` Google account saves progress to a Supabase database, so it follows you between
devices; guest progress moves into the account the first time. Row-level security means each
student can read only their own rows. See [`supabase/README.md`](supabase/README.md) and the
in-app privacy notice.

**Answer options are shuffled every time a question is shown**, so the position of the
right answer tells you nothing. The content imported from the Quiz 1 site had 76% of its
answers on option B. Options that refer to the others ("Both", "Neither", "All three")
stay at the end, and a question marked `keep` is shown exactly as written.

## Layout

```
index.html                  the whole app: one page, hash-routed
assets/
  app.js                    router and every view
  store.js                  progress: attempts, mistakes, flags, flashcard schedule, mocks
  adapt.js                  smart sessions, topic strength, spaced question review
  cloud.js                  sign-in, sync outbox, announcements, quiz-date overrides
  merge.js                  account + browser + guest merge (pure, tested)
  admin.js                  the admin panel
  hub.css                   design tokens and components
  analytics.js              GA4 page views, hosted site only
content/
  program.js                registry: semesters, courses, grading, assessment dates
  sem1/<course-slug>.js     one file per course: notes, topics, questions, traps, definitions
tools/
  check.js                  content checker, run before every commit
  build-seo.js              course pages (c/<slug>/), sitemap.xml and the home overview for search engines
  build-offline.py          flatten everything into one shareable .html
  migrate-quiz1.js          the one-off import from the Quiz 1 repo (provenance only)
  test-db.mjs               row-level security tests on an in-memory Postgres (npm run test:db)
  test-merge.js             sync merge tests (npm run test:merge)
supabase/
  migrations/               the database schema, applied in order
  README.md                 one-time setup and the security model
.github/workflows/
  keepalive.yml             stops the free Supabase project pausing
ids.lock                    every ID ever issued, append-only
```

## The content model

A **course** owns **units** (the notes sections) and **topics** (the tags questions are
filed under). Each topic belongs to a unit, so a missed question can link straight to the
notes that explain it.

**Assessments** (Quiz 1–3, end-term) live in `content/program.js`, apart from the content.
Each one is a date, a format and a scope. A new quiz date means editing one line, not
rewriting a course file.

### Scope belongs to an assessment, never to the course

This hub is for the whole programme (quizzes, end-terms and the learning itself), so content
is never labelled "not examinable", "out of syllabus" or "skip". When something is outside a
particular paper, name the paper and give the reason: *"Taught after the Quiz 1 cut-off, so it
wasn't in Quiz 1. Expect it in later quizzes and the final."* Scope facts go in that
assessment's brief, in `program.js` and the course's `briefs`, not in topic titles, labels or
flashcards, because those outlive the quiz.

### Source labels

Every notes topic shows its source at the right of its title. Lectures are written **`L#N`**,
the LMS's own lecture number (`#17` on the LMS is `L#17` here), joined with ` · `:
`L#2 · L#4 · slides 21–24`. Deck numbering goes after it (`L#3 · deck Lec 2`).
Textbook blocks use the book and chapter (`Anderson 14e ch3`). Labels describe where
material comes from, never how likely it is to be tested or how recent it is.

### Permanent IDs: the one rule that matters

Every question, trap and definition has a permanent ID (`foc-q0012`, `ebh-t0003`,
`sfm-d0004`). Students' saved progress is keyed by those IDs.

- **New items get the next free number.** Never renumber, never reuse.
- **To retire an item, delete it but leave its ID in `ids.lock`.**
- **To correct an item, edit it in place and keep its ID.** A student's history then stays
  with it.

`node tools/check.js` fails on duplicate or malformed IDs and on new IDs not yet in
`ids.lock`. When new content is final, run `node tools/check.js --lock`.
After any content change, run `node tools/build-seo.js` so the search pages match.

### A question

```js
{ id:"foc-q0120",          // permanent
  topic:"Lists & tuples",   // must be in the course's topics list
  q:"Question text",        // plain text: write “ ” — → as characters, not HTML entities
  c:["A","B","C","D"],
  a:[1],                    // indices into c
  w:"Why this is the answer.",   // name options by content, never "option 2": options are shuffled
  o:true,                   // optional: taken from the course's own slides
  keep:true,                // optional: show options in the written order (e.g. the DIKW ladder)
  multi:true }              // optional: more than one correct answer
```

## Adding a course (Semester 2 onwards)

1. Add the course to `content/program.js` under its semester, with grading and assessments.
2. Write `content/semN/<slug>.js` calling `HUB.addCourse({...})` with a new 2–3 letter `code`.
3. Add its `<script>` tag to `index.html`.
4. `node tools/check.js --lock`.
5. `node tools/build-seo.js` to add its page for search engines (check.js warns until you do).

## Running it

```bash
python3 -m http.server 4530
```

Offline copy for WhatsApp or email (lands in `dist/`, which is git-ignored):

```bash
python3 tools/build-offline.py
```

## Changelog

Full history in [`CHANGELOG.md`](CHANGELOG.md). Most recent:

- **[2.10.3] — 2026-12-05**: module numbers on the Statistics notes (all four modules) and on Marketing
  Modules 6–8.
- **[2.10.2] — 2026-11-30**: Statistics end-term mock paper (LMS announcement 20300) solved in full, with
  the paper's format and formula sheet on the exams tab; hall-ticket notice on every end-term. 3,789 questions.
- **[2.10.1] — 2026-11-23**: grading corrected to quizzes 40% (the better of two) and end-term 60% in every
  course (LMS announcement 20109), across course cards, briefs, notes, traps and questions. 3,769 questions.
- **[2.10.0] — 2026-11-17**: the last lectures of the semester (pricing and marketing communications, the
  Quality Associates case, every course's final live session), the FA faculty practice set solved, Kotler &
  Armstrong ch 10, 11 and 14, Statistics and Marketing Quiz 2 (21 Nov) and every end-term slot. 3,769 questions.
- **[2.9.0] — 2026-11-09**: 9 lectures of 8 November (classes 2–3, PageRank and AI, the World Wars and
  Indian business, inventories and PPE, two-tailed and t tests) and four textbook chapters (classes,
  clustering, Roy's large-scale industry, Anthony's inventories and long-lived assets). 3,546 questions.
- **[2.8.0] — 2026-11-05**: 16 lectures (31 Oct–3 Nov) across all six courses, FoC's end-term format, and
  four textbook chapters (functions, Roy 1707–1857, ratio analysis, hypothesis tests); the 4–6 December
  end-term window. 3,289 questions.
- **[2.7.1] — 2026-10-31**: 19 more animations across five courses (sorting, search, graphs, hashing, CLT,
  confidence intervals, t vs z, loops, functions, the accounting equation, cash flow, product levels, Gestalt).
- **[2.7.0] — 2026-10-31**: animated diagrams (autoplay when on screen, pausable, reduced-motion aware); the
  first is bubble sort.
- **[2.6.0] — 2026-10-31**: every lecture and notes topic tagged with its quiz; a Quiz 2 filter for the notes,
  syllabus practice, and "What's on it" links from the home page.
- **[2.5.0] — 2026-10-30**: Statistics L#25–27 and the Chapter 9 practice set; the Marketing product chapter.
  Every lecture to 26 October is in (2,923 questions).
- **[2.4.3] — 2026-10-30**: FA practice set solved plus L#27–29; ATB sorting; EBH World Wars and Module 5;
  five Marketing lectures (229 questions; 2,833 in all).
- **[2.4.2] — 2026-10-30**: FoC Functions Parts 1–2, on tomorrow's Quiz 2 (37 questions).
- **[2.4.1] — 2026-10-30**: Quiz 2 facts and syllabi for FoC (corrected to four topics), ATB, FA and History;
  mock papers now follow each quiz's syllabus.
- **[2.4.0] — 2026-10-19**: FoC Quiz 2 (31 Oct) with its brief, the 14 lectures of 17–18 October,
  the three Marketing HBR readings and four newly lectured textbook chapters (325 questions; 2,567 in all).
- **[2.3.1] — 2026-10-15**: Statistics Chapter 8 (the lecturer's practice set and the textbook) and
  the Python textbook's Dictionaries chapter (62 questions; 2,242 in all).
- **[2.3.0] — 2026-10-15**: the new grading rule for every course (two quizzes, the higher
  counts, 30%; offline exam 70%; no Quiz 3), and the 13 lectures released 9–13 October
  (228 questions; 2,180 in all).
- **[2.2.0] — 2026-10-05**: the 35 lectures released since Quiz 1 (563 questions, with exam hints
  from the lecturers), textbook notes for what has been taught so far, and 284 diagrams
  across the notes. Also fixes the `print` naming rule and a z-score example, and adds a
  copyright note for the textbook material.
- **[2.1.0] — 2026-10-05**: privacy requests. Students file them from their account page and
  you answer in Admin → Requests, so no email address has to be published.
- **[2.0.0] — 2026-10-05**: sign in with an `@iitj.ac.in` Google account to keep progress
  across devices (guest mode still works). Adds announcements, an admin panel with cohort
  weak spots and quiz dates, and a privacy notice with account deletion.
- **[1.2.0] — 2026-10-04**: adaptive practice. Smart sessions pick your mistakes, due
  reviews and weakest topics first. Topics are labelled weak, shaky or strong, the home page
  has a *Today* plan, and mock papers can lean toward your weak topics.
- **[1.1.0] — 2026-10-04**: answer options shuffle on every showing, which fixes the 76%-on-B
  bias inherited from the Quiz 1 site. Adds a Home link on every page and removes backup and
  restore from *My data*.
- **[1.0.0] — 2026-10-04**: first release. Imports all six Semester 1 courses (570
  questions) from the Quiz 1 repo with permanent IDs, and adds topic practice, flashcards,
  the question bank, mock papers and mistake revision.

## Licence

Three licences for three kinds of material: code under MIT, original notes and questions
under CC BY-NC-SA 4.0, and the underlying course material, which is not licensed here at
all. See [`LICENSE`](LICENSE).

Textbook-based notes are written in our own words and cite the book and chapter; they don't
reproduce the books and aren't a substitute for them. **Rights holders** (IIT Jodhpur, faculty,
textbook authors or publishers) who want anything changed or removed can message
[Rahul on LinkedIn](https://www.linkedin.com/in/iambeniwal/), and it will be taken down promptly.
