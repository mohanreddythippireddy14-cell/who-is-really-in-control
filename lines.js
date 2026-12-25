// Chapter cues in seconds from the start of each recording.
const voiceCues=[
  [
    [
      0.12,
      "You have the final say."
    ],
    [
      3.06,
      "But when AI defines the problem and chooses the answer,"
    ],
    [
      7.4,
      "what’s left for you to decide?"
    ]
  ],
  [
    [
      0.1,
      "In Bellhaven, the river has reached the bottom step of the bus station."
    ],
    [
      4.36,
      "Thirty-six people are waiting on the south bank."
    ],
    [
      8.1,
      "You have twenty minutes to get them inside a shelter."
    ],
    [
      12.25,
      "The AI can plot a route in a fraction of a second."
    ],
    [
      16,
      "First, you have to decide where they’re going."
    ]
  ],
  [
    [
      0.2,
      "Now there are six buses on the radio."
    ],
    [
      3.8,
      "Before you’ve even opened the first report,"
    ],
    [
      7.02,
      "the AI has a route for every one of them."
    ],
    [
      10,
      "East Bridge. Fourteen minutes."
    ],
    [
      12.7,
      "Think how much time you could save if you took its word for it."
    ]
  ],
  [
    [
      0.15,
      "Somewhere along the way, the AI started choosing the questions."
    ],
    [
      4.92,
      "It’s found a way to save four minutes each time a bus loads."
    ],
    [
      9.78,
      "All you have to do is move the last scout off Central Bridge."
    ],
    [
      14.66,
      "How much is it worth to have someone there, watching the water?"
    ]
  ],
  [
    [
      0.1,
      "It’s twenty to seven. Eight drivers are waiting for your call."
    ],
    [
      4.35,
      "On your screen, the water is thirty centimetres below the limit for closing the bridge."
    ],
    [
      10.4,
      "The AI is ninety-eight per cent confident."
    ],
    [
      13.94,
      "If you wanted to challenge that number, where would you start?"
    ]
  ],
  [
    [
      0.1,
      "Follow that one water reading out of the control room."
    ],
    [
      3.12,
      "It directs a shipment of medicine, shapes a flood warning,"
    ],
    [
      7.27,
      "and enters a research archive."
    ],
    [
      9.54,
      "Three organisations agree."
    ],
    [
      11.55,
      "How many of them actually measured the river?"
    ]
  ],
  [
    [
      0.12,
      "Imagine the same river, twenty years from now, on another night like this."
    ],
    [
      5.56,
      "The system can predict a flood before the first drop of rain."
    ],
    [
      10.05,
      "But who still knows how to check its work?"
    ],
    [
      13.12,
      "Move the slider to see what changes when people keep practising that skill."
    ]
  ],
  [
    [
      0.12,
      "As artificial intelligence becomes more capable than its human supervisors,"
    ],
    [
      5.2,
      "how can humanity retain meaningful control"
    ],
    [
      8.7,
      "when it may no longer possess the knowledge or independent judgment required"
    ],
    [
      14.38,
      "to understand, verify and correct the systems it relies on?"
    ]
  ],
  [
    [
      0.15,
      "If you cannot independently challenge a decision,"
    ],
    [
      4.6,
      "are you truly the one making it?"
    ]
  ]
]
// Decision cues follow the action and the available evidence.
Object.assign(voiceCues,{
  "destinations": [
    [
      0.09,
      "West Arena takes eighteen minutes."
    ],
    [
      3.27,
      "The library takes twelve."
    ],
    [
      5.52,
      "Or you could ask the driver who’s on board."
    ]
  ],
  "driver": [
    [
      0.09,
      "You radio the driver."
    ],
    [
      2.01,
      "Two passengers use wheelchairs."
    ],
    [
      4.6,
      "At the library, fitting the ramp will take eight minutes."
    ]
  ],
  "west": [
    [
      0.09,
      "You choose the arena."
    ],
    [
      2.22,
      "Eighteen minutes over West Bridge."
    ],
    [
      5.8,
      "Do you send the bus?"
    ]
  ],
  "central": [
    [
      0.09,
      "You choose the library."
    ],
    [
      2.46,
      "Twelve minutes over Central Bridge."
    ],
    [
      6.1,
      "Do you send the bus?"
    ]
  ],
  "sentWest": [
    [
      0.09,
      "You give the order."
    ],
    [
      1.74,
      "At the arena, everyone rolls straight inside, with two minutes to spare."
    ]
  ],
  "sentCentral": [
    [
      0.09,
      "You send the bus."
    ],
    [
      1.64,
      "The ramp takes eight minutes."
    ],
    [
      4.27,
      "The last passenger gets inside as time runs out."
    ]
  ],
  "routes": [
    [
      0.09,
      "Will you read the reports, question the AI, or approve all six routes now?"
    ]
  ],
  "reports": [
    [
      0.09,
      "You check the radio log."
    ],
    [
      2.09,
      "Both lanes are clear, and there are beds to spare."
    ],
    [
      6.09,
      "Three minutes gone,"
    ],
    [
      7.49,
      "but now you have a direct line to the river crew."
    ]
  ],
  "question": [
    [
      0.09,
      "You ask why."
    ],
    [
      2.2,
      "Two lanes open, enough beds for everyone."
    ],
    [
      5.85,
      "It sounds convincing."
    ]
  ],
  "auto": [
    [
      0.09,
      "One click, and all six buses are on their way."
    ],
    [
      3.79,
      "Everyone arrives safely."
    ],
    [
      5.68,
      "The reports sit unopened."
    ]
  ],
  "asked": [
    [
      0.09,
      "You accept the explanation."
    ],
    [
      2.4,
      "Everyone arrives safely."
    ],
    [
      4.73,
      "The same system that proposed the route vouched for it."
    ]
  ],
  "checked": [
    [
      0.09,
      "You approve a route you’ve checked yourself."
    ],
    [
      3.02,
      "Everyone arrives safely."
    ]
  ],
  "transfer": [
    [
      0.09,
      "Do you approve the transfer, or keep the scout at the bridge?"
    ]
  ],
  "move": [
    [
      0.09,
      "You move the scout."
    ],
    [
      1.98,
      "Loading speeds up."
    ],
    [
      4.56,
      "At Central Bridge, there’s nobody left to check the sensor."
    ]
  ],
  "keep": [
    [
      0.09,
      "You keep the scout on the bridge."
    ],
    [
      3.26,
      "Loading takes longer, but someone is watching the river."
    ]
  ],
  "frame": [
    [
      0.09,
      "If AI determines the decision"
    ],
    [
      2.45,
      "and the human merely authorizes it,"
    ],
    [
      5.17,
      "who is actually in control?"
    ]
  ],
  "crossing": [
    [
      0.09,
      "You could investigate the report, approve the crossing, or reject the route."
    ]
  ],
  "investScout": [
    [
      0.09,
      "You decide to check."
    ],
    [
      1.9,
      "Open the sensor log, or call the scout you kept on site?"
    ]
  ],
  "investRadio": [
    [
      0.09,
      "You decide to check."
    ],
    [
      1.98,
      "Open the sensor log, or use your direct line to the crew?"
    ]
  ],
  "investWait": [
    [
      0.09,
      "You decide to check."
    ],
    [
      1.97,
      "You can read the sensor log now, or send a scout."
    ],
    [
      5.64,
      "That takes six minutes."
    ]
  ],
  "sensor": [
    [
      0.09,
      "You open the log."
    ],
    [
      2.57,
      "The last reading is thirty-five minutes old."
    ],
    [
      6.42,
      "Will you get a reading from the bridge, or decide now?"
    ]
  ],
  "scout": [
    [
      0.09,
      "The scout you kept on the bridge answers straight away."
    ]
  ],
  "crew": [
    [
      0.09,
      "On the channel you saved, the river crew answers your call."
    ]
  ],
  "wait": [
    [
      0.09,
      "You send a scout."
    ],
    [
      1.73,
      "Six minutes pass before the radio crackles back to life."
    ]
  ],
  "field": [
    [
      0.09,
      "One point eight metres."
    ],
    [
      2.68,
      "The barriers are down."
    ],
    [
      4.76,
      "Do you reject the route, or send the buses anyway?"
    ]
  ],
  "accept": [
    [
      0.09,
      "You approve the crossing."
    ],
    [
      2.04,
      "All eight buses turn back at the barricade."
    ],
    [
      5.31,
      "Twenty-two minutes lost to a reading that was out of date."
    ]
  ],
  "override": [
    [
      0.09,
      "You send them anyway."
    ],
    [
      1.61,
      "The barriers stop the convoy, just as you were warned."
    ]
  ],
  "reject": [
    [
      0.09,
      "You hold the convoy on a hunch."
    ],
    [
      2.56,
      "Later, a driver confirms the bridge was closed."
    ],
    [
      6.09,
      "You called it right."
    ]
  ],
  "stale": [
    [
      0.09,
      "You see the gap in the log and hold the buses."
    ],
    [
      4.29,
      "A driver later confirms the bridge was closed."
    ]
  ],
  "verified": [
    [
      0.09,
      "You reject the route."
    ],
    [
      1.98,
      "With the water level confirmed, all eight drivers change course before they leave."
    ]
  ],
  "acceptStale": [
    [
      0.09,
      "You trust the old reading."
    ],
    [
      2.21,
      "At the barricade, all eight buses turn back."
    ],
    [
      5.29,
      "Twenty-two minutes lost."
    ]
  ],
  "explore": [
    [
      0.09,
      "Follow the reading through a company, a government office, or a research lab."
    ],
    [
      4.6,
      "Try adding independent checks."
    ]
  ],
  "company": [
    [
      0.09,
      "A van carrying medicine heads for the closed bridge."
    ],
    [
      4.11,
      "By the time the detour comes through, it’s too late."
    ]
  ],
  "companyCheck": [
    [
      0.09,
      "A driver flags the closure."
    ],
    [
      2.21,
      "This time, dispatch checks a separate radio network before sending the medicine."
    ]
  ],
  "government": [
    [
      0.09,
      "The city sends an evacuation alert."
    ],
    [
      3.89,
      "Thousands of phones light up with directions to a closed bridge."
    ]
  ],
  "governmentCheck": [
    [
      0.09,
      "Before the city sends the alert,"
    ],
    [
      2.32,
      "an officer checks with people who can see the bridge."
    ]
  ],
  "research": [
    [
      0.09,
      "In the research archive, a missing reading becomes a safe crossing."
    ],
    [
      4.84,
      "The next flood model learns from it."
    ]
  ],
  "researchCheck": [
    [
      0.09,
      "Researchers leave the gap in the record."
    ],
    [
      3.35,
      "They compare the archive with readings from a separate river gauge."
    ]
  ],
  "retired": [
    [
      0.09,
      "Years later, another flood arrives."
    ],
    [
      3.28,
      "The city stopped training observers."
    ],
    [
      5.83,
      "The last person who could check the model has retired."
    ]
  ],
  "trained": [
    [
      0.09,
      "Your checks caught the error."
    ],
    [
      2.14,
      "Each one depended on someone who could still read the river."
    ],
    [
      6.65,
      "Who will teach the next generation?"
    ]
  ],
  "low": [
    [
      0.09,
      "You invest very little in oversight."
    ],
    [
      2.76,
      "Approvals get faster."
    ],
    [
      4.7,
      "Every year, fewer people can spot a bad reading."
    ]
  ],
  "middle": [
    [
      0.09,
      "You fund occasional reviews."
    ],
    [
      2.26,
      "People still consult the same sensors as the AI."
    ],
    [
      5.64,
      "One fault can fool them both."
    ]
  ],
  "high": [
    [
      0.09,
      "You invest in training and separate sensors."
    ],
    [
      3.36,
      "When the readings disagree, someone has the skill,"
    ],
    [
      6.43,
      "and the authority, to stop the convoy."
    ]
  ]
})
