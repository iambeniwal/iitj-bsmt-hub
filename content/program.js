/* ===================================================================
   Programme registry — IIT Jodhpur B.S. in Management & Technology
   (off-campus), batch 382.

   The single source of truth for dates, weightings and assessment
   facts. Course content files (content/semN/<slug>.js) hold notes and
   questions only, so a date can never disagree between two pages.

   Quiz 1 facts are from each course's official "Quiz 1 | <Course>"
   LMS announcement, read 26 September 2026. Where a lecturer said
   something different in class, the announcement wins.
   =================================================================== */
window.HUB = window.HUB || { courses: {} };
HUB.addCourse = c => { HUB.courses[c.slug] = c; };

HUB.program = {
  name: "B.S. in Management & Technology",
  institute: "IIT Jodhpur",
  batch: "382",
  /* Privacy requests: signed-in students use the form on their account
     page. This Google Form is the route for anyone who can't sign in.
     Empty = not set up yet, and the notice says so. */
  requestForm: "https://forms.gle/ixeDDj4dPVuFRyaz7",
  replyDays: 7,
  marking: { correct: 1, incorrect: -0.25, blank: 0,
    note: "+1 correct · −0.25 wrong · 0 blank" }
};

/* Grading, from 23 Nov 2026 (LMS announcement "Update: Grading Structure for All Courses",
   20109): the same for every course. Two quizzes, only the higher score counts, worth 40%;
   the offline end-term exam is 60%. No Quiz 3, no participation marks. (From 14 Oct to
   23 Nov, announcement 18815 had set the same rule at 30% / 70%.)

   lectures: the LMS lecture numbers (#N) each quiz's announcement covers. Notes topics carry
   "L#N" in their source line, so the hub tags every lecture and topic with its quiz.
   status: "done" | "upcoming" | "tba" (date not announced yet).
   scope: notes-unit ids the assessment covers; "all" = every unit. */
/* End-term: LMS announcements 19266 (28 Oct) and 19426 (3 Nov) for the format, and the timetable
   in 19828 (12 Nov) for each course's day and slot. It stays status "tba" (no question count is
   published), but `start`/`end` drive the countdowns; `note` (exams tab) and `when` (course header)
   carry the rest. */
const endTerm = (day, slot, start, end, extra) => ({ id: "end", name: "End-term exam", status: "tba",
  start, end, when: day + " · " + slot,
  note: "Offline, pen and paper: " + day + ", " + slot + " IST, a 2-hour paper at the exam centre you chose (12 centres across India). " +
    "Syllabus: everything taught till the end of November. No negative marking. The end-term is 60% of the course grade (LMS announcement 20109, 23 Nov). " +
    "Download your hall ticket from the link in LMS announcement 20163 (26 Nov), using your roll number and registered mobile number." + (extra ? " " + extra : "") });

HUB.semesters = [
  { n: 1, label: "Semester 1", term: "Jul–Dec 2026", courses: [
    {
      slug: "foundations-of-computing", short: "FoC", name: "Foundations of Computing",
      lecturer: "Dr. Aman Pathak", sectionId: 10690,
      grading: { quizPct: 40, quizzes: 2, bestOf: 1, participationPct: 0, finalPct: 60,
        finalNote: "offline, pen and paper — includes writing Python by hand" },
      assessments: [
        { id: "q1", name: "Quiz 1", status: "done",
          lectures: [1,  2,  3,  4,  5,  6,  7,  8,  9,  10,  11,  12,  13,  14,  15],
          start: "2026-09-26T17:00:00+05:30", end: "2026-09-26T17:20:00+05:30", join: "2026-09-26T16:45:00+05:30",
          durationMin: 20, questions: 60, marks: 60, types: "MCQ",
          scope: "all", scopeText: "Lectures 1–15, to Working with Lists Part 2" },
        /* Quiz 2: LMS announcement 18992 (19 Oct, date and format); syllabus narrowed by
           19053 and 19069 (22 Oct) to these four topics */
        { id: "q2", name: "Quiz 2", status: "done",
          lectures: [17,  18,  19,  20,  21,  22,  23,  24,  25,  26,  27,  28],
          start: "2026-10-31T16:45:00+05:30", end: "2026-10-31T17:05:00+05:30", join: "2026-10-31T16:30:00+05:30",
          durationMin: 20, questions: 60, marks: 60, types: "MCQ",
          scope: ["ifs", "dicts", "loops", "functions"],
          scopeText: "If statements, dictionaries, user input & while loops, functions (lectures 1–2)" },
        endTerm("Sun 6 Dec", "2–4 PM", "2026-12-06T14:00:00+05:30", "2026-12-06T16:00:00+05:30", "Dr. Pathak's description of the paper (L#34, 14 Nov): 60 marks in 25 questions, 20 short answers of 2 marks (three sentences at most, a short snippet only where needed) " +
            "and 5 exact-output questions of 4 marks, all or nothing. No code writing, pseudocode or separate debugging questions; all from the programming half and the Colab notebooks. Pen only, no calculator. " +
            "His 40% quizzes / 60% end-term is now the official LMS rule (announcement 20109, 23 Nov).")
      ]
    },
    {
      slug: "economic-business-history", short: "EBH", name: "Economic & Business History",
      lecturer: "Dr. Manu Kanchan", sectionId: 10697,
      grading: { quizPct: 40, quizzes: 2, bestOf: 1, participationPct: 0, finalPct: 60, finalNote: "offline exam" },
      assessments: [
        { id: "q1", name: "Quiz 1", status: "done",
          lectures: [1,  2,  3,  4,  5,  6,  7,  8,  9,  10,  11,  12,  13,  14],
          start: "2026-09-27T12:15:00+05:30", end: "2026-09-27T12:30:00+05:30", join: "2026-09-27T12:00:00+05:30",
          durationMin: 15, questions: 40, marks: 40, types: "MCQ",
          scope: "all", scopeText: "Lectures 1–14, to Live Lecture 3" },
        /* Quiz 2: LMS announcement 19075 (22 Oct) */
        { id: "q2", name: "Quiz 2", status: "done",
          lectures: [15,  16,  17,  18,  19,  20,  21,  22,  23,  24,  25,  26],
          start: "2026-11-01T12:00:00+05:30", end: "2026-11-01T12:20:00+05:30", join: "2026-11-01T11:45:00+05:30",
          durationMin: 20, questions: 40, marks: 40, types: "MCQ",
          scope: ["machines", "labour", "empire", "systems", "society", "mgmt", "corp"],
          scopeText: "Recorded lectures #15–26 and the live sessions of 4 and 18 October" },
        endTerm("Fri 4 Dec", "10 AM–12 PM", "2026-12-04T10:00:00+05:30", "2026-12-04T12:00:00+05:30", "Dr. Kanchan on the paper (L#34, 15 Nov): theory only, no numericals; short, medium and long answers (about 5, 10 and 15 marks), 5–10 questions; all five modules; closed book, no devices. " +
            "He also called it 60% of the grade, which the LMS confirmed on 23 Nov (announcement 20109: quizzes 40%, end-term 60%).")
      ]
    },
    {
      slug: "algorithmic-thinking-in-business", short: "ATB", name: "Algorithmic Thinking in Business",
      lecturer: "Dr. Deepak Kumar Saxena", sectionId: 10687,
      grading: { quizPct: 40, quizzes: 2, bestOf: 1, participationPct: 0, finalPct: 60, finalNote: "offline exam" },
      assessments: [
        { id: "q1", name: "Quiz 1", status: "done",
          lectures: [1,  2,  3,  4,  5,  6,  7,  8,  9,  10,  11,  13],
          start: "2026-10-03T16:45:00+05:30", end: "2026-10-03T17:05:00+05:30", join: "2026-10-03T16:30:00+05:30",
          durationMin: 20, questions: 40, marks: 40, types: "MCQ",
          scope: "all", scopeText: "Lectures 1–11 + Live 3 — linear data structures only" },
        /* Quiz 2: LMS announcement 19068 (22 Oct) and its syllabus PDF */
        { id: "q2", name: "Quiz 2", status: "done",
          lectures: [12,  14,  15,  16,  17,  18,  19,  20,  23],
          start: "2026-10-31T17:25:00+05:30", end: "2026-10-31T17:45:00+05:30", join: "2026-10-31T17:10:00+05:30",
          durationMin: 20, questions: 40, marks: 40, types: "MCQ",
          scope: ["trees", "graphs", "hashing", "blockchain"],
          scopeText: "Trees (fundamentals, types), graphs (fundamentals, types, traversals), hashing, blockchain" },
        endTerm("Sun 6 Dec", "10 AM–12 PM", "2026-12-06T10:00:00+05:30", "2026-12-06T12:00:00+05:30", "Dr. Saxena on the paper (L#33, 15 Nov): the whole course as taught in the videos and live sessions; descriptive questions like the in-video exercises plus definitions from the slides; " +
            "PageRank at the basic-idea level; the L#32 epilogue is not in it; answer questions in any order but keep a question's parts together. " +
            "He said 60 marks and 3 hours; the official timetable gives 2 hours (10 AM–12 PM), and the official weighting is 40% quizzes / 60% end-term (announcement 20109, 23 Nov).")
      ]
    },
    {
      slug: "financial-accounting", short: "FA", name: "Financial Accounting",
      lecturer: "Dr. Manisha Yadav", sectionId: 10689,
      grading: { quizPct: 40, quizzes: 2, bestOf: 1, participationPct: 0, finalPct: 60, finalNote: "offline exam" },
      assessments: [
        { id: "q1", name: "Quiz 1", status: "done",
          lectures: [1,  2,  3,  4,  5,  6,  7,  8,  9,  10,  11,  12,  13,  14,  15],
          start: "2026-10-03T17:30:00+05:30", end: "2026-10-03T18:00:00+05:30", join: "2026-10-03T17:15:00+05:30",
          durationMin: 30, questions: 40, marks: 40, types: "MCQ, True/False",
          scope: "all", scopeText: "Lectures 1–15, to Trial Balance Part 2" },
        /* Quiz 2: LMS announcement 19165 (26 Oct) and its syllabus PDF */
        { id: "q2", name: "Quiz 2", status: "done",
          lectures: [16,  17,  18,  19,  20,  21,  22,  23,  24,  25,  26],
          start: "2026-10-31T18:00:00+05:30", end: "2026-10-31T18:30:00+05:30", join: "2026-10-31T17:45:00+05:30",
          durationMin: 30, questions: 40, marks: 40, types: "MCQ",
          scope: ["income-statement", "adjusting", "balance-sheet", "cash-flow"],
          scopeText: "Matching concept, adjusting entries, trading account, P&L, balance sheet, cash flow (parts 1–3)" },
        endTerm("Fri 4 Dec", "2–4 PM", "2026-12-04T14:00:00+05:30", "2026-12-04T16:00:00+05:30", "Dr. Yadav on the paper (L#34, 14 Nov): mostly numericals in the patterns done in class, with some theory; everything lectured from journal entries to financial statement analysis, final accounts included. " +
            "A simple calculator only (not scientific or financial). Write concise answers and follow the paper's instructions. She did not give a question count. " +
            "The faculty practice set of 17 November is solved in the notes.")
      ]
    },
    {
      slug: "statistics-for-managers", short: "SfM", name: "Statistics for Managers",
      lecturer: "Dr. Deepak Srivastav", sectionId: 10688,
      grading: { quizPct: 40, quizzes: 2, bestOf: 1, participationPct: 0, finalPct: 60, finalNote: "offline exam" },
      assessments: [
        { id: "q1", name: "Quiz 1", status: "done",
          lectures: [1,  2,  3,  4,  5,  6,  7,  8,  9],
          start: "2026-10-04T12:15:00+05:30", end: "2026-10-04T12:35:00+05:30", join: "2026-10-04T12:00:00+05:30",
          durationMin: 20, questions: 40, marks: 40, types: "MCQ",
          scope: "all", scopeText: "Topics 1–7, to Introduction to Probability 2" },
        /* Quiz 2: LMS announcement 19812 (12 Nov). Its syllabus names three topics; hypothesis
           testing (L#27–32) is not among them and is end-term material. */
        { id: "q2", name: "Quiz 2", status: "done",
          lectures: [10,  11,  12,  13,  14,  15,  16,  17,  18,  19,  20,  21,  22,  23,  24,  25,  26],
          start: "2026-11-21T16:45:00+05:30", end: "2026-11-21T17:05:00+05:30", join: "2026-11-21T16:30:00+05:30",
          durationMin: 20, questions: 40, marks: 40, types: "MCQ",
          scope: ["dists", "sampling", "estimation"],
          scopeText: "Discrete and continuous probability distributions, sampling distributions, interval estimation" },
        endTerm("Sat 5 Dec", "2–4 PM", "2026-12-05T14:00:00+05:30", "2026-12-05T16:00:00+05:30", "Dr. Srivastav on the paper (L#33, 15 Nov): 60 marks; very short, short and longer questions with 2–3 parts; Anderson chapters 1–9, mostly 1–8, with hypothesis testing (chapter 9) " +
            "only as one or two conceptual points; the practice questions and recorded-session problems cover it. Bring a non-programmable scientific calculator; z values are printed in the paper. " +
            "He also said quizzes are 40%, which the LMS confirmed on 23 Nov (announcement 20109: quizzes 40%, end-term 60%). " +
            "Mock paper (LMS announcement 20300, 28 Nov; solved in the notes under L#33): Section A has 15 short numerical and application questions of 4 marks, attempt any 13; Section B has 2 questions of 8 marks, attempt one. " +
            "The paper prints only the binomial, Poisson and normal formulas, the standard error and margin of error, and z for 90/95/99% (1.645, 1.960, 2.576); every other formula has to be memorised. " +
            "The mock paper has no hypothesis-testing question.")
      ]
    },
    {
      slug: "principles-of-marketing", short: "PoM", name: "Principles of Marketing",
      lecturer: "Dr. Anuj Pal Kapoor", sectionId: 10696,
      grading: { quizPct: 40, quizzes: 2, bestOf: 1, participationPct: 0, finalPct: 60, finalNote: "offline exam" },
      assessments: [
        { id: "q1", name: "Quiz 1", status: "done",
          lectures: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19],
          start: "2026-10-04T13:00:00+05:30", end: "2026-10-04T13:30:00+05:30", join: "2026-10-04T12:45:00+05:30",
          durationMin: 30, questions: 20, marks: 20, types: "MCQ, incl. multiple-correct (all-or-nothing: no partial marks)",
          scope: "all", scopeText: "All topics covered to 27 September 2026" },
        /* Quiz 2: LMS announcement 19814 (12 Nov). Question count and marks are not disclosed, so the
           mock paper borrows Quiz 1's format; the syllabus is every topic taught after Quiz 1. */
        { id: "q2", name: "Quiz 2", status: "done",
          lectures: [20,  21,  23,  24,  25,  26,  27,  28,  29,  30,  31,  32,  33,  34,  35,  36,  37,  38,  40],
          start: "2026-11-21T17:30:00+05:30", end: "2026-11-21T18:00:00+05:30", join: "2026-11-21T17:15:00+05:30",
          durationMin: 30, questions: null, marks: null, types: "MCQ and MSQ (multiple-correct)",
          scope: ["cb", "product", "pricing", "imc"],
          scopeText: "All topics taught after Quiz 1: consumer decision-making to marketing communications" },
        endTerm("Sat 5 Dec", "10 AM–12 PM", "2026-12-05T10:00:00+05:30", "2026-12-05T12:00:00+05:30", "Dr. Kapoor on the paper (L#40, 15 Nov): every module; fully subjective (no MCQ or MSQ); 60 marks; application questions rather than bare definitions. " +
            "Quality over length, back opinions with a framework, use your own examples, bullets and diagrams, and label every answer. " +
            "He also gave the split as 40% continuous assessment (quizzes plus a one-page assignment) / 60% end-term; the official LMS weighting since 23 Nov (announcement 20109) is also 40/60, but its 40% is the better of the two quizzes alone, with no assignment.")
      ]
    }
  ]}
];
