var e=`{
 "now": 1800000000,
 "mission": "Improve continuously so that the next improvement is easier, and do more for the founder each week.",
 "live": "98aadb37083eddd855c27feccb15dc8c5b127fd0",
 "kernel": "c65a0fb7e74ffd2c9fc3a0f9aacb0f6a24b0a68b",
 "service": {
  "state": "active",
  "stopped": false,
  "worker": true,
  "supervisor": true,
  "installing": false
 },
 "freedom": {
  "on": true,
  "today": 1
 },
 "decisions": [
  {
   "id": 28,
   "objective": 28,
   "title": "Check links in knowledge notes",
   "request": "Notes link to files that have since moved, and nobody notices until a worker follows the link. Find them before they cost a session.",
   "acceptance": "A note with a missing target is listed with that target. A note with working links is not listed.",
   "origin": "scout 30",
   "candidate": "0a57cb53ba59c46fc4b692527a38a87c78d84028",
   "created": 1799982000,
   "updated": 1799985600,
   "summary": "Broken links in knowledge notes are now found and listed with the file they point to. On the current 61 notes it finds four, all real. It reads files only and takes 0.2 seconds.",
   "notes": "Minor: a link with an anchor is treated as missing. Two notes use one. The builder deferred it with a reason.",
   "reasons": [
    "it changes mission/links.py, which is not on the open list"
   ],
   "installs_itself": false,
   "tests": 436,
   "reviewer": "gpt-6-sol (openai)",
   "independent": true,
   "controls": [],
   "edited_tests": [],
   "files": [
    {
     "path": "mission/links.py",
     "added": 8,
     "removed": 2
    },
    {
     "path": "tests/test_links.py",
     "added": 9,
     "removed": 0
    }
   ]
  },
  {
   "id": 29,
   "objective": 29,
   "title": "Name the lost tests in a refusal",
   "request": "Notes link to files that have since moved, and nobody notices until a worker follows the link. Find them before they cost a session.",
   "acceptance": "A note with a missing target is listed with that target. A note with working links is not listed.",
   "origin": "scout 30",
   "candidate": "7719a1c782a1ba91c031a682a0a2f8658209adbf",
   "created": 1799987000,
   "updated": 1799991900,
   "summary": "When a build loses an earlier test, the refusal now names up to five of the lost tests. Builders spent a full round finding the names in 6 of the last 20 refusals.",
   "notes": "Minor: the list is cut at five without saying how many were left out. The count at the start of the sentence covers it.",
   "reasons": [
    "no other company reviewed it",
    "it changes mission/gate.py",
    "it changes tests/test_gate.py"
   ],
   "installs_itself": false,
   "tests": 436,
   "reviewer": "opus (anthropic)",
   "independent": false,
   "controls": [
    "mission/gate.py",
    "tests/test_gate.py"
   ],
   "edited_tests": [
    "tests/test_gate.py"
   ],
   "files": [
    {
     "path": "mission/gate.py",
     "added": 4,
     "removed": 2
    },
    {
     "path": "tests/test_gate.py",
     "added": 1,
     "removed": 1
    }
   ]
  }
 ],
 "notices": [
  {
   "kind": "connect",
   "title": "Antigravity needs you to sign in",
   "command": "nthkind connect --provider gemini",
   "detail": "Sign-in happens privately in your own terminal. This page never sees it."
  }
 ],
 "builds": [
  {
   "id": 36,
   "objective": null,
   "title": "Show what each build saved",
   "role": "build",
   "state": "planned",
   "rounds": 0,
   "created": 1799999700,
   "updated": 1799999900,
   "summary": "",
   "feedback": "",
   "jobs": []
  },
  {
   "id": 35,
   "objective": null,
   "title": "Keep one tidy copy per release",
   "role": "build",
   "state": "building",
   "rounds": 0,
   "created": 1799999100,
   "updated": 1799999700,
   "summary": "",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "running",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799999140,
     "minutes": 0,
     "commands": null,
     "effective_tokens": null
    }
   ]
  },
  {
   "id": 34,
   "objective": null,
   "title": "Retry a lost connection once",
   "role": "build",
   "state": "accepting",
   "rounds": 0,
   "created": 1799994800,
   "updated": 1799998267,
   "summary": "",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799994800,
     "minutes": 22.1,
     "commands": 31,
     "effective_tokens": 241000
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "codex",
     "model": "gpt-6-codex",
     "effort": "high",
     "at": 1799996400,
     "minutes": 14.8,
     "commands": 31,
     "effective_tokens": 241000
    },
    {
     "stage": "accept",
     "state": "running",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799999700,
     "minutes": 0,
     "commands": null,
     "effective_tokens": null
    }
   ]
  },
  {
   "id": 33,
   "objective": null,
   "title": "Shorten the morning report",
   "role": "build",
   "state": "building",
   "rounds": 0,
   "created": 1799997400,
   "updated": 1799999134,
   "summary": "",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "running",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799997500,
     "minutes": 0,
     "commands": null,
     "effective_tokens": null
    }
   ]
  },
  {
   "id": 32,
   "objective": 31,
   "title": "Answer questions about past builds in plain words",
   "role": "build",
   "state": "building",
   "rounds": 0,
   "created": 1799998500,
   "updated": 1799998500,
   "summary": "",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "running",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799998500,
     "minutes": 0,
     "commands": null,
     "effective_tokens": null
    }
   ]
  },
  {
   "id": 31,
   "objective": 30,
   "title": "Plan around the weekly window",
   "role": "build",
   "state": "review",
   "rounds": 1,
   "created": 1799993000,
   "updated": 1799999600,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799993000,
     "minutes": 21.6,
     "commands": 23,
     "effective_tokens": 310974
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799994500,
     "minutes": 18.3,
     "commands": 39,
     "effective_tokens": 466741
    },
    {
     "stage": "review",
     "state": "running",
     "provider": "codex",
     "model": "gpt-6-codex",
     "effort": "high",
     "at": 1799999600,
     "minutes": 0,
     "commands": null,
     "effective_tokens": null
    }
   ]
  },
  {
   "id": 30,
   "objective": null,
   "title": "Scouting for new work",
   "role": "scout",
   "state": "scouted",
   "rounds": 0,
   "created": 1799992000,
   "updated": 1799992900,
   "summary": "Found two objectives worth queueing.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "rejected",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799992000,
     "minutes": 15.7,
     "commands": 30,
     "effective_tokens": 288740
    }
   ]
  },
  {
   "id": 29,
   "objective": 29,
   "title": "Name the lost tests in a refusal",
   "role": "build",
   "state": "founder",
   "rounds": 0,
   "created": 1799987000,
   "updated": 1799991900,
   "summary": "When a build loses an earlier test, the refusal now names up to five of the lost tests. Builders spent a full round finding the names in 6 of the last 20 refusals.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799987000,
     "minutes": 20.9,
     "commands": 23,
     "effective_tokens": 303960
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799988500,
     "minutes": 16.2,
     "commands": 50,
     "effective_tokens": 249933
    }
   ]
  },
  {
   "id": 28,
   "objective": 28,
   "title": "Check links in knowledge notes",
   "role": "build",
   "state": "founder",
   "rounds": 1,
   "created": 1799982000,
   "updated": 1799985600,
   "summary": "Broken links in knowledge notes are now found and listed with the file they point to. On the current 61 notes it finds four, all real. It reads files only and takes 0.2 seconds.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799982000,
     "minutes": 18.1,
     "commands": 61,
     "effective_tokens": 84379
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799983500,
     "minutes": 16.3,
     "commands": 26,
     "effective_tokens": 274188
    },
    {
     "stage": "build",
     "state": "verified",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799985000,
     "minutes": 14.2,
     "commands": 33,
     "effective_tokens": 615345
    }
   ]
  },
  {
   "id": 27,
   "objective": 27,
   "title": "Batch small fixes into one build",
   "role": "build",
   "state": "live",
   "rounds": 1,
   "created": 1799851866.0,
   "updated": 1799868981.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799851866.0,
     "minutes": 7.0,
     "commands": 9,
     "effective_tokens": 332863
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799853366.0,
     "minutes": 17.7,
     "commands": 8,
     "effective_tokens": 97355
    },
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799854866.0,
     "minutes": 6.3,
     "commands": 7,
     "effective_tokens": 357880
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799856366.0,
     "minutes": 18.2,
     "commands": 37,
     "effective_tokens": 583053
    },
    {
     "stage": "build",
     "state": "adopted",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799857866.0,
     "minutes": 13.5,
     "commands": 21,
     "effective_tokens": 595265
    }
   ]
  },
  {
   "id": 26,
   "objective": 26,
   "title": "Explain why a route was chosen",
   "role": "build",
   "state": "live",
   "rounds": 3,
   "created": 1799843066.0,
   "updated": 1799850030.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799843066.0,
     "minutes": 11.7,
     "commands": 57,
     "effective_tokens": 342291
    },
    {
     "stage": "review",
     "state": "adopted",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799844566.0,
     "minutes": 12.9,
     "commands": 22,
     "effective_tokens": 416181
    }
   ]
  },
  {
   "id": 25,
   "objective": 25,
   "title": "Keep the last good desk page",
   "role": "build",
   "state": "rejected",
   "rounds": 4,
   "created": 1799828634.0,
   "updated": 1799842625.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799828634.0,
     "minutes": 9.4,
     "commands": 24,
     "effective_tokens": 609690
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799830134.0,
     "minutes": 15.0,
     "commands": 31,
     "effective_tokens": 491052
    },
    {
     "stage": "build",
     "state": "verified",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799831634.0,
     "minutes": 5.4,
     "commands": 6,
     "effective_tokens": 455344
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799833134.0,
     "minutes": 14.3,
     "commands": 11,
     "effective_tokens": 601083
    },
    {
     "stage": "build",
     "state": "rejected",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799834634.0,
     "minutes": 14.4,
     "commands": 21,
     "effective_tokens": 574893
    }
   ]
  },
  {
   "id": 24,
   "objective": 24,
   "title": "Prefer the cheaper model for settled fixes",
   "role": "build",
   "state": "live",
   "rounds": 2,
   "created": 1799821507.0,
   "updated": 1799825825.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799821507.0,
     "minutes": 14.7,
     "commands": 27,
     "effective_tokens": 608177
    },
    {
     "stage": "review",
     "state": "adopted",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799823007.0,
     "minutes": 20.7,
     "commands": 38,
     "effective_tokens": 386838
    }
   ]
  },
  {
   "id": 23,
   "objective": 23,
   "title": "Teach scouting to read closed objectives",
   "role": "build",
   "state": "live",
   "rounds": 1,
   "created": 1799816360.0,
   "updated": 1799819076.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799816360.0,
     "minutes": 11.8,
     "commands": 41,
     "effective_tokens": 571125
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799817860.0,
     "minutes": 7.6,
     "commands": 14,
     "effective_tokens": 509770
    },
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799819360.0,
     "minutes": 6.6,
     "commands": 48,
     "effective_tokens": 207325
    },
    {
     "stage": "review",
     "state": "adopted",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799820860.0,
     "minutes": 6.1,
     "commands": 62,
     "effective_tokens": 576508
    }
   ]
  },
  {
   "id": 22,
   "objective": 22,
   "title": "Measure time from request to release",
   "role": "build",
   "state": "infeasible",
   "rounds": 1,
   "created": 1799795823.0,
   "updated": 1799815961.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "A text check cannot tell a finished edit from one that was never made. Measured on 40 closed objectives, it was wrong in 11.",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799795823.0,
     "minutes": 9.9,
     "commands": 32,
     "effective_tokens": 163771
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799797323.0,
     "minutes": 21.2,
     "commands": 21,
     "effective_tokens": 283657
    },
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799798823.0,
     "minutes": 21.9,
     "commands": 17,
     "effective_tokens": 384909
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799800323.0,
     "minutes": 23.5,
     "commands": 47,
     "effective_tokens": 334604
    },
    {
     "stage": "build",
     "state": "rejected",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799801823.0,
     "minutes": 21.0,
     "commands": 50,
     "effective_tokens": 589236
    }
   ]
  },
  {
   "id": 21,
   "objective": 21,
   "title": "Refuse a plan without an acceptance test",
   "role": "build",
   "state": "live",
   "rounds": 2,
   "created": 1799784674.0,
   "updated": 1799793511.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799784674.0,
     "minutes": 11.1,
     "commands": 63,
     "effective_tokens": 535567
    },
    {
     "stage": "review",
     "state": "adopted",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799786174.0,
     "minutes": 16.1,
     "commands": 6,
     "effective_tokens": 455106
    }
   ]
  },
  {
   "id": 20,
   "objective": 20,
   "title": "Make the desk readable on a phone",
   "role": "build",
   "state": "live",
   "rounds": 2,
   "created": 1799775648.0,
   "updated": 1799783003.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799775648.0,
     "minutes": 18.0,
     "commands": 28,
     "effective_tokens": 297456
    },
    {
     "stage": "review",
     "state": "adopted",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799777148.0,
     "minutes": 19.4,
     "commands": 70,
     "effective_tokens": 226925
    }
   ]
  },
  {
   "id": 19,
   "objective": 19,
   "title": "Find objectives that were already met",
   "role": "build",
   "state": "rejected",
   "rounds": 4,
   "created": 1799768424.0,
   "updated": 1799774540.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799768424.0,
     "minutes": 5.4,
     "commands": 19,
     "effective_tokens": 446592
    },
    {
     "stage": "review",
     "state": "rejected",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799769924.0,
     "minutes": 17.4,
     "commands": 31,
     "effective_tokens": 558222
    }
   ]
  },
  {
   "id": 18,
   "objective": 18,
   "title": "Count cache writes separately",
   "role": "build",
   "state": "live",
   "rounds": 0,
   "created": 1799751066.0,
   "updated": 1799767392.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799751066.0,
     "minutes": 8.8,
     "commands": 11,
     "effective_tokens": 354723
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799752566.0,
     "minutes": 10.4,
     "commands": 8,
     "effective_tokens": 202481
    },
    {
     "stage": "build",
     "state": "adopted",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799754066.0,
     "minutes": 12.6,
     "commands": 9,
     "effective_tokens": 339353
    }
   ]
  },
  {
   "id": 17,
   "objective": 17,
   "title": "Skip reruns when only notes changed",
   "role": "build",
   "state": "live",
   "rounds": 0,
   "created": 1799730305.0,
   "updated": 1799748073.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799730305.0,
     "minutes": 4.3,
     "commands": 41,
     "effective_tokens": 237344
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799731805.0,
     "minutes": 12.5,
     "commands": 41,
     "effective_tokens": 284479
    },
    {
     "stage": "build",
     "state": "adopted",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799733305.0,
     "minutes": 11.0,
     "commands": 69,
     "effective_tokens": 390691
    }
   ]
  },
  {
   "id": 16,
   "objective": 16,
   "title": "Recover a build after a host restart",
   "role": "build",
   "state": "reverted",
   "rounds": 2,
   "created": 1799719983.0,
   "updated": 1799729694.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "The planner took over 60 seconds on the next decision, so the host went back to the previous version.",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799719983.0,
     "minutes": 21.5,
     "commands": 55,
     "effective_tokens": 290243
    },
    {
     "stage": "review",
     "state": "rejected",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799721483.0,
     "minutes": 22.3,
     "commands": 32,
     "effective_tokens": 202791
    }
   ]
  },
  {
   "id": 15,
   "objective": 15,
   "title": "Summarise a week of builds for the founder",
   "role": "build",
   "state": "live",
   "rounds": 0,
   "created": 1799699762.0,
   "updated": 1799717196.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799699762.0,
     "minutes": 9.3,
     "commands": 31,
     "effective_tokens": 603576
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799701262.0,
     "minutes": 18.8,
     "commands": 49,
     "effective_tokens": 523399
    },
    {
     "stage": "build",
     "state": "adopted",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799702762.0,
     "minutes": 21.7,
     "commands": 47,
     "effective_tokens": 484418
    }
   ]
  },
  {
   "id": 14,
   "objective": 14,
   "title": "Reuse the browser between checks",
   "role": "build",
   "state": "live",
   "rounds": 0,
   "created": 1799694601.0,
   "updated": 1799696508.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799694601.0,
     "minutes": 4.9,
     "commands": 20,
     "effective_tokens": 329697
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799696101.0,
     "minutes": 18.3,
     "commands": 55,
     "effective_tokens": 539991
    },
    {
     "stage": "build",
     "state": "verified",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799697601.0,
     "minutes": 12.7,
     "commands": 16,
     "effective_tokens": 603893
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799699101.0,
     "minutes": 3.6,
     "commands": 17,
     "effective_tokens": 564319
    },
    {
     "stage": "build",
     "state": "adopted",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799700601.0,
     "minutes": 7.8,
     "commands": 20,
     "effective_tokens": 581405
    }
   ]
  },
  {
   "id": 13,
   "objective": 13,
   "title": "Compare two reviewers on the same change",
   "role": "build",
   "state": "rejected",
   "rounds": 4,
   "created": 1799686411.0,
   "updated": 1799692155.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799686411.0,
     "minutes": 4.8,
     "commands": 66,
     "effective_tokens": 141442
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799687911.0,
     "minutes": 22.8,
     "commands": 9,
     "effective_tokens": 584210
    },
    {
     "stage": "build",
     "state": "rejected",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799689411.0,
     "minutes": 3.3,
     "commands": 54,
     "effective_tokens": 457595
    }
   ]
  },
  {
   "id": 12,
   "objective": 12,
   "title": "Warn when a lesson contradicts a newer one",
   "role": "build",
   "state": "infeasible",
   "rounds": 1,
   "created": 1799680578.0,
   "updated": 1799682664.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "A text check cannot tell a finished edit from one that was never made. Measured on 40 closed objectives, it was wrong in 11.",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799680578.0,
     "minutes": 9.5,
     "commands": 10,
     "effective_tokens": 82291
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799682078.0,
     "minutes": 16.4,
     "commands": 67,
     "effective_tokens": 130538
    },
    {
     "stage": "build",
     "state": "verified",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799683578.0,
     "minutes": 9.5,
     "commands": 23,
     "effective_tokens": 135950
    },
    {
     "stage": "review",
     "state": "rejected",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799685078.0,
     "minutes": 12.5,
     "commands": 53,
     "effective_tokens": 106624
    }
   ]
  },
  {
   "id": 11,
   "objective": 11,
   "title": "Draft a price study for small clinics",
   "role": "build",
   "state": "live",
   "rounds": 2,
   "created": 1799666415.0,
   "updated": 1799676735.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799666415.0,
     "minutes": 4.3,
     "commands": 28,
     "effective_tokens": 355658
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799667915.0,
     "minutes": 14.2,
     "commands": 22,
     "effective_tokens": 156670
    },
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799669415.0,
     "minutes": 5.9,
     "commands": 63,
     "effective_tokens": 407041
    },
    {
     "stage": "review",
     "state": "adopted",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799670915.0,
     "minutes": 18.4,
     "commands": 23,
     "effective_tokens": 96784
    }
   ]
  },
  {
   "id": 10,
   "objective": 10,
   "title": "Split slow lab tests into their own lane",
   "role": "build",
   "state": "live",
   "rounds": 2,
   "created": 1799651740.0,
   "updated": 1799666072.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799651740.0,
     "minutes": 13.3,
     "commands": 28,
     "effective_tokens": 132116
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799653240.0,
     "minutes": 7.8,
     "commands": 15,
     "effective_tokens": 353831
    },
    {
     "stage": "build",
     "state": "adopted",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799654740.0,
     "minutes": 22.3,
     "commands": 32,
     "effective_tokens": 77379
    }
   ]
  },
  {
   "id": 9,
   "objective": 9,
   "title": "Store findings with their source line",
   "role": "build",
   "state": "live",
   "rounds": 2,
   "created": 1799628999.0,
   "updated": 1799648650.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799628999.0,
     "minutes": 15.7,
     "commands": 59,
     "effective_tokens": 109704
    },
    {
     "stage": "review",
     "state": "adopted",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799630499.0,
     "minutes": 5.3,
     "commands": 38,
     "effective_tokens": 309988
    }
   ]
  },
  {
   "id": 8,
   "objective": 8,
   "title": "Explain a held provider in one sentence",
   "role": "build",
   "state": "rejected",
   "rounds": 4,
   "created": 1799614710.0,
   "updated": 1799628290.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799614710.0,
     "minutes": 12.5,
     "commands": 67,
     "effective_tokens": 202331
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799616210.0,
     "minutes": 6.8,
     "commands": 25,
     "effective_tokens": 385909
    },
    {
     "stage": "build",
     "state": "rejected",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799617710.0,
     "minutes": 20.2,
     "commands": 37,
     "effective_tokens": 259020
    }
   ]
  },
  {
   "id": 7,
   "objective": 7,
   "title": "Read screenshots at half size first",
   "role": "build",
   "state": "live",
   "rounds": 3,
   "created": 1799604551.0,
   "updated": 1799612188.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799604551.0,
     "minutes": 15.1,
     "commands": 11,
     "effective_tokens": 213468
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799606051.0,
     "minutes": 12.3,
     "commands": 7,
     "effective_tokens": 404934
    },
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799607551.0,
     "minutes": 11.1,
     "commands": 15,
     "effective_tokens": 154494
    },
    {
     "stage": "review",
     "state": "adopted",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799609051.0,
     "minutes": 15.2,
     "commands": 37,
     "effective_tokens": 76262
    }
   ]
  },
  {
   "id": 6,
   "objective": 6,
   "title": "Rank open objectives by measured rework",
   "role": "build",
   "state": "live",
   "rounds": 0,
   "created": 1799586893.0,
   "updated": 1799603628.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799586893.0,
     "minutes": 14.7,
     "commands": 63,
     "effective_tokens": 593584
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799588393.0,
     "minutes": 23.7,
     "commands": 22,
     "effective_tokens": 499595
    },
    {
     "stage": "build",
     "state": "verified",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799589893.0,
     "minutes": 11.1,
     "commands": 56,
     "effective_tokens": 501194
    },
    {
     "stage": "review",
     "state": "adopted",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799591393.0,
     "minutes": 3.0,
     "commands": 44,
     "effective_tokens": 80584
    }
   ]
  },
  {
   "id": 5,
   "objective": 5,
   "title": "Keep partial work when a session is cut off",
   "role": "build",
   "state": "infeasible",
   "rounds": 2,
   "created": 1799583374.0,
   "updated": 1799586588.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "A text check cannot tell a finished edit from one that was never made. Measured on 40 closed objectives, it was wrong in 11.",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799583374.0,
     "minutes": 11.3,
     "commands": 15,
     "effective_tokens": 268131
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799584874.0,
     "minutes": 8.7,
     "commands": 17,
     "effective_tokens": 386326
    },
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799586374.0,
     "minutes": 3.3,
     "commands": 58,
     "effective_tokens": 183723
    },
    {
     "stage": "review",
     "state": "rejected",
     "provider": "claude",
     "model": "haiku",
     "effort": "high",
     "at": 1799587874.0,
     "minutes": 8.2,
     "commands": 18,
     "effective_tokens": 71487
    }
   ]
  },
  {
   "id": 4,
   "objective": 4,
   "title": "Shorten the worker brief by dropping stale lessons",
   "role": "build",
   "state": "live",
   "rounds": 3,
   "created": 1799579981.0,
   "updated": 1799582455.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799579981.0,
     "minutes": 11.4,
     "commands": 43,
     "effective_tokens": 465288
    },
    {
     "stage": "review",
     "state": "adopted",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799581481.0,
     "minutes": 23.1,
     "commands": 6,
     "effective_tokens": 283872
    }
   ]
  },
  {
   "id": 3,
   "objective": 3,
   "title": "Detect repeated reviewer objections early",
   "role": "build",
   "state": "rejected",
   "rounds": 4,
   "created": 1799577088.0,
   "updated": 1799578738.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799577088.0,
     "minutes": 16.8,
     "commands": 58,
     "effective_tokens": 147245
    },
    {
     "stage": "review",
     "state": "rejected",
     "provider": "oss",
     "model": "qwen4-35b",
     "effort": "high",
     "at": 1799578588.0,
     "minutes": 8.3,
     "commands": 35,
     "effective_tokens": 597798
    }
   ]
  },
  {
   "id": 2,
   "objective": 2,
   "title": "Show retry times in the brief",
   "role": "build",
   "state": "live",
   "rounds": 3,
   "created": 1799567249.0,
   "updated": 1799574981.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "claude",
     "model": "opus",
     "effort": "high",
     "at": 1799567249.0,
     "minutes": 19.3,
     "commands": 47,
     "effective_tokens": 521930
    },
    {
     "stage": "review",
     "state": "adopted",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799568749.0,
     "minutes": 20.7,
     "commands": 35,
     "effective_tokens": 368440
    }
   ]
  },
  {
   "id": 1,
   "objective": 1,
   "title": "Cache parsed manifests between gate runs",
   "role": "build",
   "state": "live",
   "rounds": 2,
   "created": 1799550720.0,
   "updated": 1799567043.0,
   "summary": "The change works on the recorded examples and on three new ones written for it. It touches one function and its test. Earlier behaviour is unchanged for inputs that were already accepted, and malformed input now gets a clear message instead of an exception.",
   "feedback": "",
   "jobs": [
    {
     "stage": "build",
     "state": "verified",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799550720.0,
     "minutes": 13.7,
     "commands": 30,
     "effective_tokens": 253630
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799552220.0,
     "minutes": 13.0,
     "commands": 29,
     "effective_tokens": 158695
    },
    {
     "stage": "build",
     "state": "verified",
     "provider": "gemini",
     "model": "gemini-4-neon",
     "effort": "high",
     "at": 1799553720.0,
     "minutes": 9.4,
     "commands": 17,
     "effective_tokens": 103914
    },
    {
     "stage": "review",
     "state": "reviewed",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799555220.0,
     "minutes": 23.6,
     "commands": 63,
     "effective_tokens": 225144
    },
    {
     "stage": "build",
     "state": "adopted",
     "provider": "codex",
     "model": "gpt-6-sol",
     "effort": "medium",
     "at": 1799556720.0,
     "minutes": 3.3,
     "commands": 14,
     "effective_tokens": 122443
    }
   ]
  }
 ],
 "rooms": [
  {
   "id": 1,
   "updated": 1799567043.0,
   "title": "Cache parsed manifests between gate runs"
  },
  {
   "id": 2,
   "updated": 1799574981.0,
   "title": "Show retry times in the brief"
  },
  {
   "id": 4,
   "updated": 1799582455.0,
   "title": "Shorten the worker brief by dropping stale lessons"
  },
  {
   "id": 6,
   "updated": 1799603628.0,
   "title": "Rank open objectives by measured rework"
  },
  {
   "id": 7,
   "updated": 1799612188.0,
   "title": "Read screenshots at half size first"
  },
  {
   "id": 9,
   "updated": 1799648650.0,
   "title": "Store findings with their source line"
  },
  {
   "id": 10,
   "updated": 1799666072.0,
   "title": "Split slow lab tests into their own lane"
  },
  {
   "id": 11,
   "updated": 1799676735.0,
   "title": "Draft a price study for small clinics"
  },
  {
   "id": 14,
   "updated": 1799696508.0,
   "title": "Reuse the browser between checks"
  },
  {
   "id": 15,
   "updated": 1799717196.0,
   "title": "Summarise a week of builds for the founder"
  },
  {
   "id": 17,
   "updated": 1799748073.0,
   "title": "Skip reruns when only notes changed"
  },
  {
   "id": 18,
   "updated": 1799767392.0,
   "title": "Count cache writes separately"
  },
  {
   "id": 20,
   "updated": 1799783003.0,
   "title": "Make the desk readable on a phone"
  },
  {
   "id": 21,
   "updated": 1799793511.0,
   "title": "Refuse a plan without an acceptance test"
  },
  {
   "id": 23,
   "updated": 1799819076.0,
   "title": "Teach scouting to read closed objectives"
  },
  {
   "id": 24,
   "updated": 1799825825.0,
   "title": "Prefer the cheaper model for settled fixes"
  },
  {
   "id": 26,
   "updated": 1799850030.0,
   "title": "Explain why a route was chosen"
  },
  {
   "id": 27,
   "updated": 1799868981.0,
   "title": "Batch small fixes into one build"
  }
 ],
 "queue": [
  {
   "id": 40,
   "title": "Answer founder questions from the notebook",
   "detail": "A later build could do this with the records it already has. Measure first, then change the smallest thing that helps.",
   "acceptance": "Shown on a recorded example before and after, with a test that fails on the old version.",
   "kind": "personal",
   "value": 5,
   "cost": 2,
   "origin": "founder",
   "created": 1799910000
  },
  {
   "id": 41,
   "title": "Name the test that decided each refusal",
   "detail": "A later build could do this with the records it already has. Measure first, then change the smallest thing that helps.",
   "acceptance": "Shown on a recorded example before and after, with a test that fails on the old version.",
   "kind": "improve",
   "value": 4,
   "cost": 2,
   "origin": "build 21",
   "created": 1799914000
  },
  {
   "id": 42,
   "title": "Price study for two more sectors",
   "detail": "A later build could do this with the records it already has. Measure first, then change the smallest thing that helps.",
   "acceptance": "Shown on a recorded example before and after, with a test that fails on the old version.",
   "kind": "commercial",
   "value": 4,
   "cost": 2,
   "origin": "scout 24",
   "created": 1799918000
  },
  {
   "id": 43,
   "title": "Run the cheap checks before review",
   "detail": "A later build could do this with the records it already has. Measure first, then change the smallest thing that helps.",
   "acceptance": "Shown on a recorded example before and after, with a test that fails on the old version.",
   "kind": "improve",
   "value": 4,
   "cost": 2,
   "origin": "build 23",
   "created": 1799922000
  },
  {
   "id": 44,
   "title": "Fuzz every planner contract",
   "detail": "A later build could do this with the records it already has. Measure first, then change the smallest thing that helps.",
   "acceptance": "Shown on a recorded example before and after, with a test that fails on the old version.",
   "kind": "improve",
   "value": 3,
   "cost": 2,
   "origin": "build 14",
   "created": 1799926000
  },
  {
   "id": 45,
   "title": "Batch the small fixes left in build 17",
   "detail": "A later build could do this with the records it already has. Measure first, then change the smallest thing that helps.",
   "acceptance": "Shown on a recorded example before and after, with a test that fails on the old version.",
   "kind": "improve",
   "value": 3,
   "cost": 3,
   "origin": "build 17",
   "created": 1799930000
  },
  {
   "id": 46,
   "title": "Keep the tool shelf under 2 GB",
   "detail": "A later build could do this with the records it already has. Measure first, then change the smallest thing that helps.",
   "acceptance": "Shown on a recorded example before and after, with a test that fails on the old version.",
   "kind": "improve",
   "value": 2,
   "cost": 2,
   "origin": "scout 24",
   "created": 1799934000
  },
  {
   "id": 47,
   "title": "Draft the first unsent offer",
   "detail": "A later build could do this with the records it already has. Measure first, then change the smallest thing that helps.",
   "acceptance": "Shown on a recorded example before and after, with a test that fails on the old version.",
   "kind": "commercial",
   "value": 3,
   "cost": 4,
   "origin": "scout 30",
   "created": 1799938000
  },
  {
   "id": 48,
   "title": "Settle the small faults left in build 19",
   "detail": "A later build could do this with the records it already has. Measure first, then change the smallest thing that helps.",
   "acceptance": "Shown on a recorded example before and after, with a test that fails on the old version.",
   "kind": "improve",
   "value": 1,
   "cost": 2,
   "origin": "build 19",
   "created": 1799942000
  }
 ],
 "closed": [
  {
   "id": 27,
   "title": "Batch small fixes into one build",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799868981.0
  },
  {
   "id": 26,
   "title": "Explain why a route was chosen",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799850030.0
  },
  {
   "id": 25,
   "title": "Keep the last good desk page",
   "kind": "improve",
   "state": "closed",
   "note": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "origin": "scout 7",
   "updated": 1799842625.0
  },
  {
   "id": 24,
   "title": "Prefer the cheaper model for settled fixes",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799825825.0
  },
  {
   "id": 23,
   "title": "Teach scouting to read closed objectives",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799819076.0
  },
  {
   "id": 22,
   "title": "Measure time from request to release",
   "kind": "improve",
   "state": "closed",
   "note": "A text check cannot tell a finished edit from one that was never made. Measured on 40 closed objectives, it was wrong in 11.",
   "origin": "scout 7",
   "updated": 1799815961.0
  },
  {
   "id": 21,
   "title": "Refuse a plan without an acceptance test",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799793511.0
  },
  {
   "id": 20,
   "title": "Make the desk readable on a phone",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799783003.0
  },
  {
   "id": 19,
   "title": "Find objectives that were already met",
   "kind": "improve",
   "state": "closed",
   "note": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "origin": "scout 7",
   "updated": 1799774540.0
  },
  {
   "id": 18,
   "title": "Count cache writes separately",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799767392.0
  },
  {
   "id": 17,
   "title": "Skip reruns when only notes changed",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799748073.0
  },
  {
   "id": 15,
   "title": "Summarise a week of builds for the founder",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799717196.0
  },
  {
   "id": 14,
   "title": "Reuse the browser between checks",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799696508.0
  },
  {
   "id": 13,
   "title": "Compare two reviewers on the same change",
   "kind": "improve",
   "state": "closed",
   "note": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "origin": "scout 7",
   "updated": 1799692155.0
  },
  {
   "id": 12,
   "title": "Warn when a lesson contradicts a newer one",
   "kind": "improve",
   "state": "closed",
   "note": "A text check cannot tell a finished edit from one that was never made. Measured on 40 closed objectives, it was wrong in 11.",
   "origin": "scout 7",
   "updated": 1799682664.0
  },
  {
   "id": 11,
   "title": "Draft a price study for small clinics",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799676735.0
  },
  {
   "id": 10,
   "title": "Split slow lab tests into their own lane",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799666072.0
  },
  {
   "id": 9,
   "title": "Store findings with their source line",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799648650.0
  },
  {
   "id": 8,
   "title": "Explain a held provider in one sentence",
   "kind": "improve",
   "state": "closed",
   "note": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "origin": "scout 7",
   "updated": 1799628290.0
  },
  {
   "id": 7,
   "title": "Read screenshots at half size first",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799612188.0
  },
  {
   "id": 6,
   "title": "Rank open objectives by measured rework",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799603628.0
  },
  {
   "id": 5,
   "title": "Keep partial work when a session is cut off",
   "kind": "improve",
   "state": "closed",
   "note": "A text check cannot tell a finished edit from one that was never made. Measured on 40 closed objectives, it was wrong in 11.",
   "origin": "scout 7",
   "updated": 1799586588.0
  },
  {
   "id": 4,
   "title": "Shorten the worker brief by dropping stale lessons",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799582455.0
  },
  {
   "id": 3,
   "title": "Detect repeated reviewer objections early",
   "kind": "improve",
   "state": "closed",
   "note": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "origin": "scout 7",
   "updated": 1799578738.0
  },
  {
   "id": 2,
   "title": "Show retry times in the brief",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799574981.0
  },
  {
   "id": 1,
   "title": "Cache parsed manifests between gate runs",
   "kind": "improve",
   "state": "done",
   "note": null,
   "origin": "scout 7",
   "updated": 1799567043.0
  }
 ],
 "releases": [
  {
   "build": 27,
   "state": "live",
   "at": 1799868981.0,
   "reason": null
  },
  {
   "build": 26,
   "state": "live",
   "at": 1799850030.0,
   "reason": null
  },
  {
   "build": 24,
   "state": "live",
   "at": 1799825825.0,
   "reason": null
  },
  {
   "build": 23,
   "state": "live",
   "at": 1799819076.0,
   "reason": null
  },
  {
   "build": 21,
   "state": "live",
   "at": 1799793511.0,
   "reason": null
  },
  {
   "build": 20,
   "state": "live",
   "at": 1799783003.0,
   "reason": null
  },
  {
   "build": 18,
   "state": "live",
   "at": 1799767392.0,
   "reason": null
  },
  {
   "build": 17,
   "state": "live",
   "at": 1799748073.0,
   "reason": null
  },
  {
   "build": 16,
   "state": "reverted",
   "at": 1799729694.0,
   "reason": "The planner took over 60 seconds on the next decision, so the host went back to the previous version."
  },
  {
   "build": 15,
   "state": "live",
   "at": 1799717196.0,
   "reason": null
  },
  {
   "build": 14,
   "state": "live",
   "at": 1799696508.0,
   "reason": null
  },
  {
   "build": 11,
   "state": "live",
   "at": 1799676735.0,
   "reason": null
  },
  {
   "build": 10,
   "state": "live",
   "at": 1799666072.0,
   "reason": null
  },
  {
   "build": 9,
   "state": "live",
   "at": 1799648650.0,
   "reason": null
  },
  {
   "build": 7,
   "state": "live",
   "at": 1799612188.0,
   "reason": null
  },
  {
   "build": 6,
   "state": "live",
   "at": 1799603628.0,
   "reason": null
  },
  {
   "build": 4,
   "state": "live",
   "at": 1799582455.0,
   "reason": null
  },
  {
   "build": 2,
   "state": "live",
   "at": 1799574981.0,
   "reason": null
  },
  {
   "build": 1,
   "state": "live",
   "at": 1799567043.0,
   "reason": null
  }
 ],
 "lessons": [
  {
   "build": 26,
   "text": "Copying a module's namespace does not change what its functions look up. Patch the real module.",
   "at": 1799993000
  },
  {
   "build": 24,
   "text": "A suite that starts itself in a test doubles in time with every level. Pass a flag instead.",
   "at": 1799963000
  },
  {
   "build": 22,
   "text": "Measure the baseline before changing a threshold. Three of four suggested values were already best.",
   "at": 1799933000
  },
  {
   "build": 20,
   "text": "A reviewer who sees only file names asks for the contents. Send the failing lines.",
   "at": 1799903000
  },
  {
   "build": 18,
   "text": "Two sessions may write the same note. Use an insert that ignores a repeat.",
   "at": 1799873000
  },
  {
   "build": 16,
   "text": "Copying a module's namespace does not change what its functions look up. Patch the real module.",
   "at": 1799843000
  },
  {
   "build": 14,
   "text": "A suite that starts itself in a test doubles in time with every level. Pass a flag instead.",
   "at": 1799813000
  },
  {
   "build": 12,
   "text": "Measure the baseline before changing a threshold. Three of four suggested values were already best.",
   "at": 1799783000
  },
  {
   "build": 10,
   "text": "A reviewer who sees only file names asks for the contents. Send the failing lines.",
   "at": 1799753000
  },
  {
   "build": 8,
   "text": "Two sessions may write the same note. Use an insert that ignores a repeat.",
   "at": 1799723000
  },
  {
   "build": 6,
   "text": "Copying a module's namespace does not change what its functions look up. Patch the real module.",
   "at": 1799693000
  },
  {
   "build": 4,
   "text": "A suite that starts itself in a test doubles in time with every level. Pass a flag instead.",
   "at": 1799663000
  },
  {
   "build": 2,
   "text": "Measure the baseline before changing a threshold. Three of four suggested values were already best.",
   "at": 1799633000
  },
  {
   "build": 0,
   "text": "A reviewer who sees only file names asks for the contents. Send the failing lines.",
   "at": 1799603000
  },
  {
   "build": -2,
   "text": "Two sessions may write the same note. Use an insert that ignores a repeat.",
   "at": 1799573000
  }
 ],
 "findings": [
  {
   "build": 25,
   "claim": "Reading the change first and the brief second finds more faults than the reverse.",
   "source": "recorded reviews, builds 4 to 22",
   "confidence": "high",
   "at": 1799991000
  },
  {
   "build": 22,
   "claim": "Small clinics compare on setup time before price.",
   "source": "public price pages of nine vendors",
   "confidence": "medium",
   "at": 1799951000
  },
  {
   "build": 19,
   "claim": "Half-size screenshots are enough to find a missing button.",
   "source": "12 recorded screens",
   "confidence": "high",
   "at": 1799911000
  },
  {
   "build": 16,
   "claim": "A shorter brief did not lower first-pass acceptance.",
   "source": "builds 12 to 20",
   "confidence": "low",
   "at": 1799871000
  }
 ],
 "capacity": {
  "providers": [
   {
    "id": "claude",
    "name": "Claude",
    "permission": "standing",
    "retry": null,
    "reason": null,
    "activation_required": false,
    "windows": [
     {
      "id": "claude:5h",
      "pool": "Claude",
      "label": "Five hours",
      "span": "hours",
      "remaining": 62,
      "reset_at": 1800006200,
      "at": 1799999300,
      "reserve": 0
     },
     {
      "id": "claude:weekly",
      "pool": "Claude",
      "label": "Week",
      "span": "week",
      "remaining": 41,
      "reset_at": 1800260000,
      "at": 1799999300,
      "reserve": 0
     }
    ]
   },
   {
    "id": "gemini",
    "name": "Antigravity",
    "permission": "standing",
    "retry": 1800090000,
    "reason": "quota_blocked",
    "activation_required": true,
    "windows": [
     {
      "id": "gemini:5h",
      "pool": "Antigravity",
      "label": "Five hours",
      "span": "hours",
      "remaining": 99,
      "reset_at": null,
      "at": 1799999300,
      "reserve": 0
     },
     {
      "id": "gemini:weekly",
      "pool": "Antigravity",
      "label": "Week",
      "span": "week",
      "remaining": 0,
      "reset_at": 1800090000,
      "at": 1799999300,
      "reserve": 0
     },
     {
      "id": "3p:weekly",
      "pool": "Other models",
      "label": "Week",
      "span": "week",
      "remaining": 12,
      "reset_at": 1800091000,
      "at": 1799999300,
      "reserve": 0
     }
    ]
   },
   {
    "id": "codex",
    "name": "ChatGPT",
    "permission": "standing",
    "retry": null,
    "reason": null,
    "activation_required": false,
    "windows": [
     {
      "id": "primary",
      "pool": "ChatGPT",
      "label": "Five hours",
      "span": "hours",
      "remaining": 78,
      "reset_at": 1800009100,
      "at": 1799999300,
      "reserve": 20
     },
     {
      "id": "secondary",
      "pool": "ChatGPT",
      "label": "Week",
      "span": "week",
      "remaining": 33,
      "reset_at": 1800350000,
      "at": 1799999300,
      "reserve": 10
     }
    ]
   }
  ],
  "reserve": {
   "reserves": {
    "five_hour": 20,
    "weekly": 10
   },
   "defaults": {
    "five_hour": 20,
    "weekly": 10
   },
   "min_percent": 0,
   "max_percent": 90
  },
  "priority": [
   "Claude",
   "Antigravity",
   "ChatGPT"
  ]
 },
 "efficiency": {
  "summary": {
   "jobs": 118,
   "usable_jobs": 81,
   "wasted_jobs": 13,
   "live_releases": 17,
   "waste_job_rate": 0.11,
   "cache_hit_rate": 0.93,
   "total_effective_tokens": 27400000,
   "total_minutes": 1104
  },
  "by_arm": [
   {
    "provider": "claude",
    "model": "haiku",
    "effort": "high",
    "attempts": 41,
    "usable": 27,
    "live": 7,
    "effective_tokens": 7900000
   },
   {
    "provider": "claude",
    "model": "opus",
    "effort": "high",
    "attempts": 29,
    "usable": 24,
    "live": 5,
    "effective_tokens": 6100000
   },
   {
    "provider": "codex",
    "model": "gpt-6-sol",
    "effort": "medium",
    "attempts": 19,
    "usable": 13,
    "live": 3,
    "effective_tokens": 5200000
   },
   {
    "provider": "gemini",
    "model": "gemini-4-neon",
    "effort": "high",
    "attempts": 17,
    "usable": 11,
    "live": 2,
    "effective_tokens": 4700000
   },
   {
    "provider": "oss",
    "model": "qwen4-35b",
    "effort": "high",
    "attempts": 12,
    "usable": 6,
    "live": 0,
    "effective_tokens": 3500000
   }
  ]
 },
 "details": {
  "28": {
   "id": 28,
   "candidate": "0a57cb53ba59c46fc4b692527a38a87c78d84028",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "29": {
   "id": 29,
   "candidate": "7719a1c782a1ba91c031a682a0a2f8658209adbf",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/gate.py b/mission/gate.py\\n--- a/mission/gate.py\\n+++ b/mission/gate.py\\n@@ -88,7 +88,9 @@ def accept(space, parent, candidate):\\n     before = run(space, parent)\\n     after = run(space, candidate)\\n-    lost = [t for t in before.passed if t not in after.passed]\\n+    kept = set(after.passed)\\n+    lost = [t for t in before.passed if t not in kept]\\n     if lost:\\n-        raise Rejected(f\\"{len(lost)} earlier tests no longer pass\\")\\n+        shown = \\", \\".join(lost[:5])\\n+        raise Rejected(f\\"{len(lost)} earlier tests no longer pass: {shown}\\")\\n     return after\\ndiff --git a/tests/test_gate.py b/tests/test_gate.py\\n--- a/tests/test_gate.py\\n+++ b/tests/test_gate.py\\n@@ -41,4 +41,4 @@ class Gate(unittest.TestCase):\\n     def test_a_lost_test_is_refused(self):\\n-        with self.assertRaisesRegex(Rejected, \\"1 earlier\\"):\\n+        with self.assertRaisesRegex(Rejected, \\"1 earlier tests no longer pass: test_old\\"):\\n             accept(self.space, \\"a\\", \\"b\\")\\n",
   "cut": false
  },
  "1": {
   "id": 1,
   "candidate": "356a192b7913b04c54574d18c28d46e6395428ab",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "2": {
   "id": 2,
   "candidate": "da4b9237bacccdf19c0760cab7aec4a8359010b0",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "3": {
   "id": 3,
   "candidate": "77de68daecd823babbb58edb1c8e14d7106e83bb",
   "report": {},
   "feedback": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "4": {
   "id": 4,
   "candidate": "1b6453892473a467d07372d45eb05abc2031647a",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "5": {
   "id": 5,
   "candidate": "ac3478d69a3c81fa62e60f5c3696165a4e5e6ac4",
   "report": {},
   "feedback": "A text check cannot tell a finished edit from one that was never made. Measured on 40 closed objectives, it was wrong in 11.",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "6": {
   "id": 6,
   "candidate": "c1dfd96eea8cc2b62785275bca38ac261256e278",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "7": {
   "id": 7,
   "candidate": "902ba3cda1883801594b6e1b452790cc53948fda",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "8": {
   "id": 8,
   "candidate": "fe5dbbcea5ce7e2988b8c69bcfdfde8904aabc1f",
   "report": {},
   "feedback": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "9": {
   "id": 9,
   "candidate": "0ade7c2cf97f75d009975f4d720d1fa6c19f4897",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "10": {
   "id": 10,
   "candidate": "b1d5781111d84f7b3fe45a0852e59758cd7a87e5",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "11": {
   "id": 11,
   "candidate": "17ba0791499db908433b80f37c5fbc89b870084b",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "12": {
   "id": 12,
   "candidate": "7b52009b64fd0a2a49e6d8a939753077792b0554",
   "report": {},
   "feedback": "A text check cannot tell a finished edit from one that was never made. Measured on 40 closed objectives, it was wrong in 11.",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "13": {
   "id": 13,
   "candidate": "bd307a3ec329e10a2cff8fb87480823da114f8f4",
   "report": {},
   "feedback": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "14": {
   "id": 14,
   "candidate": "fa35e192121eabf3dabf9f5ea6abdbcbc107ac3b",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "15": {
   "id": 15,
   "candidate": "f1abd670358e036c31296e66b3b66c382ac00812",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "16": {
   "id": 16,
   "candidate": "1574bddb75c78a6fd2251d61e2993b5146201319",
   "report": {},
   "feedback": "The planner took over 60 seconds on the next decision, so the host went back to the previous version.",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "17": {
   "id": 17,
   "candidate": "0716d9708d321ffb6a00818614779e779925365c",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "18": {
   "id": 18,
   "candidate": "9e6a55b6b4563e652a23be9d623ca5055c356940",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "19": {
   "id": 19,
   "candidate": "b3f0c7f6bb763af1be91d9e74eabfeb199dc1f1f",
   "report": {},
   "feedback": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "20": {
   "id": 20,
   "candidate": "91032ad7bbcb6cf72875e8e8207dcfba80173f7c",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "21": {
   "id": 21,
   "candidate": "472b07b9fcf2c2451e8781e944bf5f77cd8457c8",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "22": {
   "id": 22,
   "candidate": "12c6fc06c99a462375eeb3f43dfd832b08ca9e17",
   "report": {},
   "feedback": "A text check cannot tell a finished edit from one that was never made. Measured on 40 closed objectives, it was wrong in 11.",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "23": {
   "id": 23,
   "candidate": "d435a6cdd786300dff204ee7c2ef942d3e9034e2",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "24": {
   "id": 24,
   "candidate": "4d134bc072212ace2df385dae143139da74ec0ef",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "25": {
   "id": 25,
   "candidate": "f6e1126cedebf23e1463aee73f9df08783640400",
   "report": {},
   "feedback": "The host checks failed four times. The last attempt still lost one earlier test: two sessions could write the same note.",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "26": {
   "id": 26,
   "candidate": "887309d048beef83ad3eabf2a79a64a389ab1c9f",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "27": {
   "id": 27,
   "candidate": "bc33ea4e26e5e1af1408321416956113a4658763",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "30": {
   "id": 30,
   "candidate": "22d200f8670dbdb3e253a90eee5098477c95c23d",
   "report": {},
   "feedback": "",
   "diff": "",
   "cut": false
  },
  "31": {
   "id": 31,
   "candidate": "632667547e7cd3e0466547863e1207a8c0c0c549",
   "report": {},
   "feedback": "",
   "diff": "diff --git a/mission/links.py b/mission/links.py\\n--- a/mission/links.py\\n+++ b/mission/links.py\\n@@ -12,9 +12,14 @@ def targets(text):\\n     \\"\\"\\"Every local path a note points to.\\"\\"\\"\\n     return [m.group(1) for m in LINK.finditer(text)]\\n \\n \\n-def broken(root, notes):\\n-    return [n for n in notes if not (root / n).exists()]\\n+def broken(root, notes):\\n+    \\"\\"\\"Notes that point to a file which is gone, with the missing target.\\"\\"\\"\\n+    found = []\\n+    for note in notes:\\n+        for target in targets((root / note).read_text()):\\n+            if not (root / target).exists():\\n+                found.append((note, target))\\n+    return found\\ndiff --git a/tests/test_links.py b/tests/test_links.py\\n--- /dev/null\\n+++ b/tests/test_links.py\\n@@ -0,0 +1,9 @@\\n+import unittest\\n+\\n+from mission import links\\n+\\n+\\n+class Links(unittest.TestCase):\\n+    def test_a_missing_target_is_named(self):\\n+        self.assertEqual(links.targets(\\"[a](b.md)\\"), [\\"b.md\\"])\\n+\\n",
   "cut": false
  },
  "32": {
   "id": 32,
   "candidate": "cb4e5208b4cd87268b208e49452ed6e89a68e0b8",
   "report": {},
   "feedback": "",
   "diff": "",
   "cut": false
  }
 },
 "activity": [
  {
   "at": 1799999600,
   "kind": "build",
   "id": 31,
   "state": "review"
  },
  {
   "at": 1799998500,
   "kind": "build",
   "id": 32,
   "state": "planned",
   "role": "build"
  },
  {
   "at": 1799997100,
   "kind": "founder_request"
  },
  {
   "at": 1799993000,
   "kind": "build",
   "id": 31,
   "state": "planned",
   "role": "build"
  },
  {
   "at": 1799992900,
   "kind": "build",
   "id": 30,
   "state": "scouted"
  },
  {
   "at": 1799992000,
   "kind": "build",
   "id": 30,
   "state": "planned",
   "role": "scout"
  },
  {
   "at": 1799991900,
   "kind": "build",
   "id": 29,
   "state": "founder"
  },
  {
   "at": 1799987000,
   "kind": "build",
   "id": 29,
   "state": "planned",
   "role": "build"
  },
  {
   "at": 1799985600,
   "kind": "build",
   "id": 28,
   "state": "founder"
  },
  {
   "at": 1799982000,
   "kind": "build",
   "id": 28,
   "state": "planned",
   "role": "build"
  },
  {
   "at": 1799870800,
   "kind": "kernel_installed"
  },
  {
   "at": 1799868981.0,
   "kind": "build",
   "id": 27,
   "state": "live"
  },
  {
   "at": 1799851866.0,
   "kind": "build",
   "id": 27,
   "state": "planned",
   "role": "build"
  },
  {
   "at": 1799850030.0,
   "kind": "build",
   "id": 26,
   "state": "live"
  },
  {
   "at": 1799843066.0,
   "kind": "build",
   "id": 26,
   "state": "planned",
   "role": "build"
  },
  {
   "at": 1799842625.0,
   "kind": "build",
   "id": 25,
   "state": "rejected"
  },
  {
   "at": 1799828634.0,
   "kind": "build",
   "id": 25,
   "state": "planned",
   "role": "build"
  },
  {
   "at": 1799825825.0,
   "kind": "build",
   "id": 24,
   "state": "live"
  },
  {
   "at": 1799821507.0,
   "kind": "build",
   "id": 24,
   "state": "planned",
   "role": "build"
  },
  {
   "at": 1799819076.0,
   "kind": "build",
   "id": 23,
   "state": "live"
  },
  {
   "at": 1799816360.0,
   "kind": "build",
   "id": 23,
   "state": "planned",
   "role": "build"
  },
  {
   "at": 1799815961.0,
   "kind": "build",
   "id": 22,
   "state": "infeasible"
  },
  {
   "at": 1799795823.0,
   "kind": "build",
   "id": 22,
   "state": "planned",
   "role": "build"
  },
  {
   "at": 1799793511.0,
   "kind": "build",
   "id": 21,
   "state": "live"
  },
  {
   "at": 1799784674.0,
   "kind": "build",
   "id": 21,
   "state": "planned",
   "role": "build"
  },
  {
   "at": 1799783003.0,
   "kind": "build",
   "id": 20,
   "state": "live"
  },
  {
   "at": 1799775648.0,
   "kind": "build",
   "id": 20,
   "state": "planned",
   "role": "build"
  },
  {
   "at": 1799774540.0,
   "kind": "build",
   "id": 19,
   "state": "rejected"
  },
  {
   "at": 1799768424.0,
   "kind": "build",
   "id": 19,
   "state": "planned",
   "role": "build"
  },
  {
   "at": 1799767392.0,
   "kind": "build",
   "id": 18,
   "state": "live"
  }
 ]
}
`,t=JSON.parse(e).now,n=Math.floor(Date.now()/1e3)-t,r=JSON.parse(e,(e,r)=>typeof r==`number`&&Math.abs(r-t)<31536e3?r+n:r);function i(e){if(!r.details[e])throw Error(`This sample build has no recorded diff yet.`);return r.details[e]}var a=Math.max(...r.queue.map(e=>e.id))+1;function o(e,t){let n=structuredClone(e),r=Date.now()/1e3;switch(t.action){case`stop`:case`pause`:case`up`:n.service.stopped=t.action===`stop`,n.service.state=t.action===`up`?`active`:`inactive`;break;case`ask`:n.queue.unshift({id:a++,title:t.text,detail:t.text,acceptance:`Pending review`,kind:`personal`,origin:`founder`,created:r,value:5,cost:2});break;case`drop`:case`first`:{let e=n.queue.find(e=>e.id===t.id);n.queue=n.queue.filter(e=>e.id!==t.id),e&&t.action===`first`&&n.queue.unshift(e);break}case`freedom`:n.freedom.on=t.on;break;case`reserve`:n.capacity.reserve.reserves={five_hour:t.five_hour,weekly:t.weekly};for(let e of n.capacity.providers)if(e.id===`codex`)for(let n of e.windows)n.reserve=n.span===`week`?t.weekly:t.five_hour;break;case`approve`:case`return`:case`decline`:{n.decisions=n.decisions.filter(e=>e.id!==t.id);let e=n.builds.find(e=>e.id===t.id);e&&(e.state=t.action===`approve`?`live`:t.action===`return`?`planned`:`rejected`,e.updated=r,t.action===`approve`&&n.rooms.push({id:t.id,title:e.title,updated:r}),t.action===`return`&&(e.feedback=t.note))}}return{picture:n,receipt:{id:crypto.randomUUID(),action:t.action,target:`id`in t?t.id:null,state:`done`,started:r,finished:r,output:`Demo updated. Refresh to reset the example.`}}}export{i as detail,r as sample,o as simulate};