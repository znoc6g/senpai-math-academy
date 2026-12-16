const lessons = [
 {
  "title": "Integers & signs",
  "cases": [
   {
    "name": "Subtracting a negative",
    "kind": "Focus",
    "prompt": "−5 − (−8)",
    "wrong": "−5 − 8 = −13",
    "right": "−5 + 8 = 3",
    "why": "Think of −5 as a debt. Removing a debt raises your balance.",
    "steps": [
     [
      "Keep the starting balance",
      "−5"
     ],
     [
      "Change subtraction of a negative to addition",
      "−5 + 8"
     ],
     [
      "Move right eight spaces",
      "−5 + 5 + 3 = 3"
     ]
    ],
    "tip": "Removing debt raises your balance.",
    "quiz": [
     {
      "q": "−7 − (−4)",
      "options": [
       "−11",
       "−3",
       "3",
       "11"
      ],
      "answer": 1,
      "hint": "Subtracting a negative moves you right.",
      "explanation": "−7 + 4 = −3"
     },
     {
      "q": "−3 − (−10)",
      "options": [
       "−13",
       "−7",
       "13",
       "7"
      ],
      "answer": 3,
      "hint": "Rewrite the two minus signs as a plus.",
      "explanation": "−3 + 10 = 7"
     }
    ]
   },
   {
    "name": "Adding signed numbers",
    "kind": "Focus",
    "prompt": "−165 + 222",
    "wrong": "47",
    "right": "57",
    "why": "A missed ten changes the difference. Split the subtraction into smaller steps.",
    "steps": [
     [
      "Find the larger distance",
      "222 > 165, so the sum is positive"
     ],
     [
      "Subtract in parts",
      "222 − 160 = 62"
     ],
     [
      "Finish and check",
      "62 − 5 = 57 and 165 + 57 = 222"
     ]
    ],
    "tip": "Same signs combine. Opposite signs cancel in pairs.",
    "quiz": [
     {
      "q": "−6 + (−9)",
      "options": [
       "−15",
       "−3",
       "3",
       "15"
      ],
      "answer": 0,
      "hint": "Both moves go left.",
      "explanation": "6 + 9 = 15 steps left gives −15."
     },
     {
      "q": "−8 + 13",
      "options": [
       "−21",
       "−5",
       "5",
       "21"
      ],
      "answer": 2,
      "hint": "Which move is longer?",
      "explanation": "13 − 8 = 5 steps right."
     }
    ]
   },
   {
    "name": "Multiplying and dividing",
    "kind": "Review",
    "prompt": "−24 ÷ (−6)",
    "wrong": "−4",
    "right": "4",
    "why": "Two negatives make a positive when you multiply or divide.",
    "steps": [
     [
      "Compare the signs",
      "− and − match"
     ],
     [
      "Divide the sizes",
      "24 ÷ 6 = 4"
     ]
    ],
    "tip": "Matching signs give plus. Different signs give minus.",
    "quiz": [
     {
      "q": "−5 * 7",
      "options": [
       "35",
       "−35",
       "−12",
       "12"
      ],
      "answer": 1,
      "hint": "Compare the signs first.",
      "explanation": "Different signs give −(5 * 7) = −35."
     },
     {
      "q": "−42 ÷ (−7)",
      "options": [
       "−6",
       "7",
       "−7",
       "6"
      ],
      "answer": 3,
      "hint": "Two negative signs match.",
      "explanation": "42 ÷ 7 = 6 and the sign is positive."
     }
    ]
   },
   {
    "name": "Zero in division",
    "kind": "Example",
    "prompt": "8 ÷ 0",
    "wrong": "0",
    "right": "Undefined",
    "why": "Division asks what number times the divisor gives the starting amount. Zero times any number is zero.",
    "steps": [
     [
      "Try multiplying back",
      "0 * ? = 8"
     ],
     [
      "Compare with zero on top",
      "0 ÷ 8 = 0 because 8 * 0 = 0"
     ]
    ],
    "tip": "Check the bottom for zero.",
    "quiz": [
     {
      "q": "0 ÷ (−3)",
      "options": [
       "Undefined",
       "3",
       "0",
       "−3"
      ],
      "answer": 2,
      "hint": "What times −3 equals zero?",
      "explanation": "−3 * 0 = 0."
     },
     {
      "q": "−9 ÷ 0",
      "options": [
       "Undefined",
       "−9",
       "0",
       "9"
      ],
      "answer": 0,
      "hint": "Could zero times anything equal −9?",
      "explanation": "No number works, so division by zero is undefined."
     }
    ]
   },
   {
    "name": "Altitude changes",
    "kind": "Focus",
    "prompt": "Start 197 ft below sea level. Rise 550 ft. Where do you end up?",
    "wrong": "550 − (−197) = 747",
    "right": "−197 + 550 = 353",
    "why": "Start at a negative elevation. Add the rise to that starting value.",
    "steps": [
     [
      "Write the starting height",
      "−197 ft"
     ],
     [
      "Rise to sea level",
      "−197 + 197 = 0"
     ],
     [
      "Use the remaining rise",
      "550 − 197 = 353 ft above sea level"
     ]
    ],
    "tip": "Start at the signed height. Add the change.",
    "quiz": [
     {
      "q": "Start 80 ft below sea level and rise 125 ft. What is the final elevation in feet?",
      "options": [
       "205",
       "−205",
       "−45",
       "45"
      ],
      "answer": 3,
      "hint": "Use a negative starting height.",
      "explanation": "−80 + 125 = 45"
     },
     {
      "q": "Start 30 ft above sea level and descend 72 ft. What is the final elevation in feet?",
      "options": [
       "102",
       "−42",
       "42",
       "−102"
      ],
      "answer": 1,
      "hint": "A descent adds a negative change.",
      "explanation": "30 + (−72) = −42"
     }
    ]
   },
   {
    "name": "Adding a negative",
    "kind": "Review",
    "prompt": "−6 + (−4)",
    "wrong": "−6 + 4 = −2",
    "right": "−6 − 4 = −10",
    "why": "Adding a negative moves you left. Subtracting a negative moves you right.",
    "steps": [
     [
      "Read the second number with its sign",
      "−4"
     ],
     [
      "Start at −6 and move four spaces left",
      "−7, −8, −9, −10"
     ]
    ],
    "tip": "Two negative addends have a negative sum. Add their sizes and keep the minus sign.",
    "quiz": [
     {
      "q": "−9 + (−2)",
      "options": [
       "−11",
       "11",
       "−7",
       "7"
      ],
      "answer": 0,
      "hint": "Both numbers are negative.",
      "explanation": "Start at −9 and move two more places left."
     },
     {
      "q": "12 + (−17)",
      "options": [
       "−5",
       "5",
       "29",
       "−29"
      ],
      "answer": 0,
      "hint": "Rewrite as 12 − 17.",
      "explanation": "After moving left 12 spaces to zero, move left 5 more."
     }
    ]
   }
  ]
 },
 {
  "title": "Fractions",
  "cases": [
   {
    "name": "Reducing fully",
    "kind": "Focus",
    "prompt": "Reduce 20/18 fully.",
    "wrong": "20/18",
    "right": "10/9",
    "why": "The top and bottom still share a factor. Keep dividing both until only 1 divides both.",
    "steps": [
     [
      "Divide both by 2",
      "20/18 = 10/9"
     ],
     [
      "Check for shared factors",
      "10 and 9 share only 1"
     ]
    ],
    "tip": "Check once more before you stop.",
    "quiz": [
     {
      "q": "Reduce 16/24 fully.",
      "options": [
       "8/13",
       "4/7",
       "2/3",
       "3/2"
      ],
      "answer": 2,
      "hint": "Find the biggest factor both share.",
      "explanation": "Divide both by 8 to get 2/3."
     },
     {
      "q": "Reduce 30/45 fully.",
      "options": [
       "2/3",
       "7/9",
       "3/5",
       "5/9"
      ],
      "answer": 0,
      "hint": "Look for a factor of both 30 and 45.",
      "explanation": "30 ÷ 15 = 2 and 45 ÷ 15 = 3."
     }
    ]
   },
   {
    "name": "Signed addition",
    "kind": "Review",
    "prompt": "−2/5 + 1/3",
    "wrong": "−1/8",
    "right": "−1/15",
    "why": "Fifths and thirds are different sizes. Rewrite both as fifteenths before adding.",
    "steps": [
     [
      "Find a common bottom number",
      "5 * 3 = 15"
     ],
     [
      "Rewrite each fraction",
      "−6/15 + 5/15"
     ],
     [
      "Add the top numbers",
      "−6 + 5 = −1, so −1/15"
     ]
    ],
    "tip": "Match the bottoms. Add the tops.",
    "quiz": [
     {
      "q": "−1/2 + 1/3",
      "options": [
       "1/6",
       "−1/6",
       "−2/5",
       "−5/6"
      ],
      "answer": 1,
      "hint": "Use sixths.",
      "explanation": "−3/6 + 2/6 = −1/6"
     },
     {
      "q": "−1/4 + 2/3",
      "options": [
       "−5/12",
       "1/7",
       "11/12",
       "5/12"
      ],
      "answer": 3,
      "hint": "Use twelfths.",
      "explanation": "−3/12 + 8/12 = 5/12"
     }
    ]
   },
   {
    "name": "Subtracting fractions",
    "kind": "Example",
    "prompt": "5/6 − 1/4",
    "wrong": "4/2",
    "right": "7/12",
    "why": "Subtraction also needs equal-sized pieces.",
    "steps": [
     [
      "Use twelfths",
      "5/6 = 10/12 and 1/4 = 3/12"
     ],
     [
      "Subtract the tops",
      "(10 − 3)/12 = 7/12"
     ]
    ],
    "tip": "The piece size stays the same.",
    "quiz": [
     {
      "q": "3/4 − 1/6",
      "options": [
       "7/12",
       "2/10",
       "1/2",
       "5/12"
      ],
      "answer": 0,
      "hint": "Use twelfths.",
      "explanation": "9/12 − 2/12 = 7/12"
     },
     {
      "q": "1/3 − 3/4",
      "options": [
       "5/12",
       "−2/7",
       "−5/12",
       "1/12"
      ],
      "answer": 2,
      "hint": "Compare 4 twelfths to 9 twelfths.",
      "explanation": "4/12 − 9/12 = −5/12"
     }
    ]
   },
   {
    "name": "Multiplying fractions",
    "kind": "Review",
    "prompt": "−3/4 * 2/9",
    "wrong": "−5/13",
    "right": "−1/6",
    "why": "Multiplication pairs top with top and bottom with bottom. Different signs give a negative result.",
    "steps": [
     [
      "Multiply across",
      "(−3 * 2)/(4 * 9) = −6/36"
     ],
     [
      "Reduce by 6",
      "−6/36 = −1/6"
     ]
    ],
    "tip": "Multiply across, then simplify.",
    "quiz": [
     {
      "q": "2/5 * 3/4",
      "options": [
       "5/9",
       "3/10",
       "6/9",
       "1/2"
      ],
      "answer": 1,
      "hint": "Multiply across.",
      "explanation": "6/20 reduces to 3/10."
     },
     {
      "q": "−2/3 * (−3/8)",
      "options": [
       "−1/4",
       "−5/11",
       "1/2",
       "1/4"
      ],
      "answer": 3,
      "hint": "Both signs match.",
      "explanation": "6/24 reduces to 1/4."
     }
    ]
   },
   {
    "name": "Division and reciprocals",
    "kind": "Review",
    "prompt": "2/3 ÷ 4/5",
    "wrong": "8/15",
    "right": "5/6",
    "why": "The reciprocal of a nonzero fraction swaps its top and bottom. Dividing by a fraction means multiplying by its reciprocal.",
    "steps": [
     [
      "Flip the divisor",
      "4/5 becomes 5/4"
     ],
     [
      "Multiply",
      "2/3 * 5/4 = 10/12"
     ],
     [
      "Reduce",
      "10/12 = 5/6"
     ]
    ],
    "tip": "Keep the first. Multiply by the flipped second.",
    "quiz": [
     {
      "q": "3/5 ÷ 2/7",
      "options": [
       "6/35",
       "10/21",
       "21/10",
       "5/14"
      ],
      "answer": 2,
      "hint": "Flip 2/7.",
      "explanation": "3/5 * 7/2 = 21/10"
     },
     {
      "q": "−1/2 ÷ 3/4",
      "options": [
       "−2/3",
       "−3/8",
       "2/3",
       "−3/2"
      ],
      "answer": 0,
      "hint": "Use the reciprocal of 3/4.",
      "explanation": "−1/2 * 4/3 = −4/6 = −2/3"
     }
    ]
   }
  ]
 },
 {
  "title": "Factors & multiples",
  "cases": [
   {
    "name": "Divisibility",
    "kind": "Review",
    "prompt": "Is 234 divisible by 9?",
    "wrong": "No, it ends in 4.",
    "right": "Yes, its digits add to 9.",
    "why": "For 3 and 9, test the sum of the digits. The last digit alone tells you about 2, 5 and 10.",
    "steps": [
     [
      "Add the digits",
      "2 + 3 + 4 = 9"
     ],
     [
      "Check the sum",
      "9 ÷ 9 = 1"
     ],
     [
      "Verify",
      "234 ÷ 9 = 26"
     ]
    ],
    "tip": "Even ends divide by 2. Ends in 0 or 5 divide by 5. Ends in 0 divide by 10.",
    "quiz": [
     {
      "q": "Which number is divisible by 9?",
      "options": [
       "123",
       "124",
       "125",
       "126"
      ],
      "answer": 3,
      "hint": "Add the digits.",
      "explanation": "1 + 2 + 6 = 9, so 126 works."
     },
     {
      "q": "Which number is divisible by both 3 and 5?",
      "options": [
       "20",
       "45",
       "33",
       "50"
      ],
      "answer": 1,
      "hint": "Look for a final 0 or 5, then test the digit sum.",
      "explanation": "45 ends in 5 and 4 + 5 = 9."
     }
    ]
   },
   {
    "name": "Prime numbers",
    "kind": "Review",
    "prompt": "Is 21 prime?",
    "wrong": "Yes, it’s odd.",
    "right": "No, 21 = 3 * 7.",
    "why": "A prime has exactly two positive factors, 1 and itself. An odd number can still have extra factors.",
    "steps": [
     [
      "Try small primes",
      "21 ÷ 3 = 7"
     ],
     [
      "List the factors",
      "1, 3, 7, 21"
     ]
    ],
    "tip": "Count factors. Even 1 falls short with just one.",
    "quiz": [
     {
      "q": "Which number is prime?",
      "options": [
       "1",
       "9",
       "13",
       "15"
      ],
      "answer": 2,
      "hint": "Look for exactly two positive factors.",
      "explanation": "Only 1 and 13 divide 13 evenly."
     },
     {
      "q": "Which even number is prime?",
      "options": [
       "2",
       "4",
       "6",
       "8"
      ],
      "answer": 0,
      "hint": "One even number has just two positive factors.",
      "explanation": "2 has exactly two factors, 1 and 2."
     }
    ]
   },
   {
    "name": "GCF by subtraction",
    "kind": "Focus",
    "prompt": "Find the GCF of 25 and 9.",
    "wrong": "Stop at 16",
    "right": "GCF = 1",
    "why": "One subtraction gives the next pair. Keep going until the numbers match or one reaches 1.",
    "steps": [
     [
      "Start with the larger number",
      "25 − 9 = 16 → (16, 9)"
     ],
     [
      "Repeat",
      "16 − 9 = 7 → (9, 7)"
     ],
     [
      "Keep going",
      "9 − 7 = 2 → (7, 2)"
     ],
     [
      "Finish when both match",
      "(5, 2) → (3, 2) → (1, 2) → (1, 1)"
     ]
    ],
    "tip": "Check each difference by adding back.",
    "quiz": [
     {
      "q": "Find the GCF of 18 and 12.",
      "options": [
       "3",
       "6",
       "9",
       "36"
      ],
      "answer": 1,
      "hint": "Subtract 12 from 18 and keep 12.",
      "explanation": "(18, 12) → (6, 12) → (6, 6)"
     },
     {
      "q": "Find the GCF of 20 and 8.",
      "options": [
       "2",
       "8",
       "4",
       "40"
      ],
      "answer": 2,
      "hint": "Subtract the smaller from the larger each time.",
      "explanation": "(20, 8) → (12, 8) → (4, 8) → (4, 4)"
     }
    ]
   },
   {
    "name": "LCM and LCD",
    "kind": "Review",
    "prompt": "Find the LCD of 1/6 and 1/8.",
    "wrong": "48",
    "right": "24",
    "why": "The least common denominator is the smallest positive multiple both bottom numbers share. That’s their LCM.",
    "steps": [
     [
      "List multiples of 6",
      "6, 12, 18, 24"
     ],
     [
      "List multiples of 8",
      "8, 16, 24"
     ],
     [
      "Choose the first match",
      "24"
     ]
    ],
    "tip": "Factors divide in. Multiples count up.",
    "quiz": [
     {
      "q": "Find the LCM of 4 and 10.",
      "options": [
       "20",
       "2",
       "40",
       "14"
      ],
      "answer": 0,
      "hint": "Count by tens until 4 divides evenly.",
      "explanation": "10 fails, but 20 = 4 * 5."
     },
     {
      "q": "Find the LCD of 1/9 and 1/6.",
      "options": [
       "3",
       "15",
       "54",
       "18"
      ],
      "answer": 3,
      "hint": "Find the first shared multiple.",
      "explanation": "18 = 9 * 2 = 6 * 3."
     }
    ]
   },
   {
    "name": "Dividing by a shared factor",
    "kind": "Focus",
    "prompt": "Simplify 12/105.",
    "wrong": "105 ÷ 3 = 34",
    "right": "105 ÷ 3 = 35",
    "why": "The shared factor is correct. Check each quotient by multiplying back.",
    "steps": [
     [
      "Divide the top",
      "12 ÷ 3 = 4"
     ],
     [
      "Split the bottom",
      "105 ÷ 3 = 90 ÷ 3 + 15 ÷ 3 = 35"
     ],
     [
      "Check and combine",
      "35 * 3 = 105, so 4/35"
     ]
    ],
    "tip": "Multiply the new bottom by the shared factor to check.",
    "quiz": [
     {
      "q": "Reduce 15/108 fully.",
      "options": [
       "5/35",
       "5/36",
       "5/37",
       "5/34"
      ],
      "answer": 1,
      "hint": "Try dividing both by 3.",
      "explanation": "15 ÷ 3 = 5 and 108 ÷ 3 = 36."
     },
     {
      "q": "Reduce 21/114 fully.",
      "options": [
       "7/37",
       "7/36",
       "7/38",
       "7/39"
      ],
      "answer": 2,
      "hint": "Check the new denominator by multiplying by 3.",
      "explanation": "21 ÷ 3 = 7 and 38 * 3 = 114."
     }
    ]
   },
   {
    "name": "Prime factorization",
    "kind": "Review",
    "prompt": "Find the GCF and LCM of 12 and 18.",
    "wrong": "GCF = 36, LCM = 6",
    "right": "GCF = 6, LCM = 36",
    "why": "The greatest common factor divides both numbers. The least common multiple can be divided by either number.",
    "steps": [
     [
      "Break each number into primes",
      "12 = 2 * 2 * 3 and 18 = 2 * 3 * 3"
     ],
     [
      "Match a 2 and a 3 across both lists",
      "GCF = 2 * 3 = 6"
     ],
     [
      "Take every prime the most times it appears in either list",
      "LCM = 2 * 2 * 3 * 3 = 36"
     ]
    ],
    "tip": "For the GCF use shared copies. For the LCM use enough copies to build either number.",
    "quiz": [
     {
      "q": "Which is the prime factorization of 36?",
      "options": [
       "2² * 3²",
       "6 * 6",
       "2 * 3²",
       "2² * 9"
      ],
      "answer": 0,
      "hint": "Keep splitting any factor that is not prime.",
      "explanation": "36 = 6 * 6 = 2 * 3 * 2 * 3."
     },
     {
      "q": "Which pair gives the GCF, then the LCM, of 8 and 12?",
      "options": [
       "4 and 24",
       "2 and 48",
       "24 and 4",
       "4 and 96"
      ],
      "answer": 0,
      "hint": "Write 8 as 2³ and 12 as 2² * 3.",
      "explanation": "They share 2². The LCM needs 2³ * 3."
     }
    ]
   }
  ]
 },
 {
  "title": "Mixed numbers",
  "cases": [
   {
    "name": "Number line spaces",
    "kind": "Focus",
    "prompt": "Five evenly spaced marks run from 0 to 1, including both ends. What is the first mark after 0?",
    "wrong": "1/5",
    "right": "1/4",
    "why": "Count the spaces between neighboring marks. Each gap is one step.",
    "steps": [
     [
      "Count the gaps",
      "5 marks − 1 = 4 gaps"
     ],
     [
      "Divide the unit by the gaps",
      "1 ÷ 4 = 1/4"
     ],
     [
      "Take one step",
      "0 + 1/4 = 1/4"
     ]
    ],
    "tip": "Count the spaces your finger crosses.",
    "quiz": [
     {
      "q": "Six evenly spaced marks run from 0 to 1, including both ends. What is the second mark after 0?",
      "options": [
       "2/6",
       "2/5",
       "1/5",
       "3/5"
      ],
      "answer": 1,
      "hint": "Count the gaps between 0 and 1.",
      "explanation": "Five gaps give fifths. Two steps give 2/5."
     },
     {
      "q": "Four evenly spaced marks run from 2 to 3, including both ends. What is the first mark after 2?",
      "options": [
       "2 1/4",
       "2 2/3",
       "2 1/3",
       "1/3"
      ],
      "answer": 2,
      "hint": "Find the size of each gap.",
      "explanation": "Three gaps give thirds, so 2 + 1/3 = 2 1/3."
     }
    ]
   },
   {
    "name": "Mixed to improper",
    "kind": "Review",
    "prompt": "Write 2 3/5 as an improper fraction.",
    "wrong": "5/5",
    "right": "13/5",
    "why": "A mixed number joins wholes and a fraction. For positive improper fractions, the top is at least as large as the bottom.",
    "steps": [
     [
      "Turn wholes into fifths",
      "2 * 5 = 10 fifths"
     ],
     [
      "Add the extra fifths",
      "(10 + 3)/5 = 13/5"
     ]
    ],
    "tip": "Multiply, add, keep the bottom.",
    "quiz": [
     {
      "q": "Write 3 1/4 as an improper fraction.",
      "options": [
       "13/4",
       "4/4",
       "7/4",
       "12/4"
      ],
      "answer": 0,
      "hint": "Count the fourths in 3 wholes.",
      "explanation": "(3 * 4 + 1)/4 = 13/4"
     },
     {
      "q": "Write 4 2/3 as an improper fraction.",
      "options": [
       "6/3",
       "8/3",
       "11/3",
       "14/3"
      ],
      "answer": 3,
      "hint": "Each whole has three thirds.",
      "explanation": "(4 * 3 + 2)/3 = 14/3"
     }
    ]
   },
   {
    "name": "Improper to mixed",
    "kind": "Review",
    "prompt": "Write 17/5 as a mixed number.",
    "wrong": "2 3/5",
    "right": "3 2/5",
    "why": "The quotient counts whole groups. The remainder counts the extra pieces.",
    "steps": [
     [
      "Divide",
      "17 ÷ 5 = 3 remainder 2"
     ],
     [
      "Keep the piece size",
      "3 + 2/5 = 3 2/5"
     ]
    ],
    "tip": "Whole groups first, leftovers on top.",
    "quiz": [
     {
      "q": "Write 23/6 as a mixed number.",
      "options": [
       "5 3/6",
       "3 5/6",
       "3 1/6",
       "4 1/6"
      ],
      "answer": 1,
      "hint": "How many sixes fit in 23?",
      "explanation": "23 = 3 * 6 + 5, so 3 5/6."
     },
     {
      "q": "Write 19/4 as a mixed number.",
      "options": [
       "3 3/4",
       "4 1/4",
       "4 3/4",
       "5 1/4"
      ],
      "answer": 2,
      "hint": "Divide 19 by 4.",
      "explanation": "19 = 4 * 4 + 3, so 4 3/4."
     }
    ]
   },
   {
    "name": "Adding mixed numbers",
    "kind": "Review",
    "prompt": "2 4/5 + 1 3/5",
    "wrong": "3 7/10",
    "right": "4 2/5",
    "why": "Add the wholes and the fifths separately. Five fifths make another whole.",
    "steps": [
     [
      "Add the parts",
      "2 + 1 = 3 and 4/5 + 3/5 = 7/5"
     ],
     [
      "Regroup",
      "3 + 1 2/5 = 4 2/5"
     ]
    ],
    "tip": "Trade a full set of pieces for one whole.",
    "quiz": [
     {
      "q": "1 2/3 + 2 2/3",
      "options": [
       "4 1/3",
       "3 2/3",
       "4 2/3",
       "3 1/3"
      ],
      "answer": 0,
      "hint": "Four thirds contain a whole.",
      "explanation": "3 + 4/3 = 4 1/3"
     },
     {
      "q": "3 5/8 + 1 7/8",
      "options": [
       "4 3/4",
       "5 1/4",
       "6 1/2",
       "5 1/2"
      ],
      "answer": 3,
      "hint": "Add all the eighths.",
      "explanation": "4 + 12/8 = 5 4/8 = 5 1/2"
     }
    ]
   },
   {
    "name": "Subtracting mixed numbers",
    "kind": "Review",
    "prompt": "5 1/4 − 2 3/4",
    "wrong": "3 2/4",
    "right": "2 1/2",
    "why": "One fourth is too little to take away three fourths. Trade a whole for four more fourths.",
    "steps": [
     [
      "Regroup the first number",
      "5 1/4 = 4 5/4"
     ],
     [
      "Subtract",
      "4 5/4 − 2 3/4 = 2 2/4"
     ],
     [
      "Reduce",
      "2 2/4 = 2 1/2"
     ]
    ],
    "tip": "Borrow one whole in matching pieces.",
    "quiz": [
     {
      "q": "4 2/5 − 1 4/5",
      "options": [
       "3 2/5",
       "2 3/5",
       "2 2/5",
       "3 3/5"
      ],
      "answer": 1,
      "hint": "Trade one whole for five fifths.",
      "explanation": "3 7/5 − 1 4/5 = 2 3/5"
     },
     {
      "q": "6 1/3 − 3 2/3",
      "options": [
       "2 1/3",
       "3 1/3",
       "2 2/3",
       "3 2/3"
      ],
      "answer": 2,
      "hint": "Rewrite 6 1/3 with five wholes.",
      "explanation": "5 4/3 − 3 2/3 = 2 2/3"
     }
    ]
   },
   {
    "name": "Types of fractions",
    "kind": "Review",
    "prompt": "Classify 7/4.",
    "wrong": "Proper fraction",
    "right": "Improper fraction",
    "why": "A proper fraction has a smaller numerator than denominator. An improper fraction has a numerator at least as large as the denominator.",
    "steps": [
     [
      "Compare the top with the bottom",
      "7 > 4"
     ],
     [
      "Take out a whole",
      "7/4 = 4/4 + 3/4"
     ],
     [
      "Write it as a mixed number",
      "1 3/4"
     ]
    ],
    "tip": "A mixed number has a whole part and a proper fraction.",
    "quiz": [
     {
      "q": "Which is a proper fraction?",
      "options": [
       "4/7",
       "7/4",
       "4/4",
       "1 4/7"
      ],
      "answer": 0,
      "hint": "Look for a top number smaller than the bottom.",
      "explanation": "4 is smaller than 7."
     },
     {
      "q": "How is 9/9 written?",
      "options": [
       "As an improper fraction",
       "As a proper fraction",
       "As a mixed number",
       "As a decimal"
      ],
      "answer": 0,
      "hint": "Compare the numerator to the denominator.",
      "explanation": "Equal top and bottom numbers count as improper. Its value is 1."
     }
    ]
   }
  ]
 },
 {
  "title": "Exponents",
  "cases": [
   {
    "name": "Negative exponents",
    "kind": "Focus",
    "prompt": "y³/y⁷ for y ≠ 0",
    "wrong": "y^(1/4)",
    "right": "1/y⁴",
    "why": "A fraction inside the exponent would mean a root. Here the whole power goes under 1.",
    "steps": [
     [
      "Subtract the exponents",
      "3 − 7 = −4"
     ],
     [
      "Rewrite the power",
      "y⁻⁴ = 1/y⁴"
     ],
     [
      "Check by canceling",
      "Three y factors cancel, leaving four below."
     ]
    ],
    "tip": "Move the power, then make the exponent positive.",
    "quiz": [
     {
      "q": "Simplify x²/x⁵ for x ≠ 0.",
      "options": [
       "x³",
       "1/x³",
       "x⁷",
       "x^(1/3)"
      ],
      "answer": 1,
      "hint": "Subtract the bottom exponent from the top.",
      "explanation": "2 − 5 = −3, so x⁻³ = 1/x³."
     },
     {
      "q": "Simplify a⁴/a⁶ for a ≠ 0.",
      "options": [
       "a²",
       "1/a¹⁰",
       "a^(1/2)",
       "1/a²"
      ],
      "answer": 3,
      "hint": "How many factors stay below?",
      "explanation": "4 − 6 = −2, so a⁻² = 1/a²."
     }
    ]
   },
   {
    "name": "Invisible exponent",
    "kind": "Focus",
    "prompt": "x⁵/x for x ≠ 0",
    "wrong": "x⁵",
    "right": "x⁴",
    "why": "A plain x has an invisible exponent of 1.",
    "steps": [
     [
      "Write the missing exponent",
      "x⁵/x¹"
     ],
     [
      "Subtract",
      "x⁵⁻¹ = x⁴"
     ]
    ],
    "tip": "A letter alone wears a hidden 1.",
    "quiz": [
     {
      "q": "Simplify b⁸/b for b ≠ 0.",
      "options": [
       "b⁷",
       "b⁸",
       "b⁹",
       "b"
      ],
      "answer": 0,
      "hint": "Write b as b¹.",
      "explanation": "8 − 1 = 7, so b⁷."
     },
     {
      "q": "Simplify t/t⁵ for t ≠ 0.",
      "options": [
       "t⁴",
       "1/t⁵",
       "1/t⁴",
       "t⁵"
      ],
      "answer": 2,
      "hint": "The top exponent is 1.",
      "explanation": "1 − 5 = −4, so 1/t⁴."
     }
    ]
   },
   {
    "name": "Negative bases",
    "kind": "Review",
    "prompt": "Compare (−3)² and −3².",
    "wrong": "Both are 9.",
    "right": "9 and −9",
    "why": "Parentheses include the minus in the base. Without them the outside minus waits until after the power.",
    "steps": [
     [
      "Square the negative base",
      "(−3) * (−3) = 9"
     ],
     [
      "Apply an outside minus",
      "−(3 * 3) = −9"
     ],
     [
      "Compare an odd power",
      "(−3)³ = 9 * (−3) = −27"
     ]
    ],
    "tip": "Inside the power, pairs of negatives cancel.",
    "quiz": [
     {
      "q": "(−2)⁵",
      "options": [
       "32",
       "−10",
       "10",
       "−32"
      ],
      "answer": 3,
      "hint": "An odd count leaves one negative sign.",
      "explanation": "(−2)⁴ * (−2) = 16 * (−2) = −32"
     },
     {
      "q": "−4²",
      "options": [
       "16",
       "−16",
       "8",
       "−8"
      ],
      "answer": 1,
      "hint": "Which part is squared?",
      "explanation": "−(4 * 4) = −16"
     }
    ]
   },
   {
    "name": "Fraction powers",
    "kind": "Review",
    "prompt": "(−2/3)²",
    "wrong": "−4/9",
    "right": "4/9",
    "why": "The exponent applies to everything in the parentheses, including the denominator.",
    "steps": [
     [
      "Write two copies",
      "(−2/3) * (−2/3)"
     ],
     [
      "Multiply both rows",
      "4/9"
     ]
    ],
    "tip": "Power the top and bottom.",
    "quiz": [
     {
      "q": "(3/5)²",
      "options": [
       "9/5",
       "3/25",
       "9/25",
       "6/10"
      ],
      "answer": 2,
      "hint": "Square both numbers.",
      "explanation": "3²/5² = 9/25"
     },
     {
      "q": "(−1/2)³",
      "options": [
       "−1/8",
       "1/8",
       "−1/6",
       "1/6"
      ],
      "answer": 0,
      "hint": "Multiply three negative halves.",
      "explanation": "(−1)³/2³ = −1/8"
     }
    ]
   },
   {
    "name": "Powers of ten",
    "kind": "Review",
    "prompt": "10⁻³",
    "wrong": "−1000",
    "right": "0.001",
    "why": "A negative exponent gives a reciprocal. The result stays positive for base 10.",
    "steps": [
     [
      "Find the positive power",
      "10³ = 1000"
     ],
     [
      "Take the reciprocal",
      "1/1000 = 0.001"
     ]
    ],
    "tip": "Count decimal places from 1.",
    "quiz": [
     {
      "q": "10⁴",
      "options": [
       "40",
       "1000",
       "0.0001",
       "10000"
      ],
      "answer": 3,
      "hint": "Multiply four tens.",
      "explanation": "10 * 10 * 10 * 10 = 10000"
     },
     {
      "q": "10⁻²",
      "options": [
       "−100",
       "0.01",
       "0.1",
       "100"
      ],
      "answer": 1,
      "hint": "Start with 1 over 10 squared.",
      "explanation": "1/100 = 0.01"
     }
    ]
   }
  ]
 },
 {
  "title": "Order of operations",
  "cases": [
   {
    "name": "Left to right",
    "kind": "Review",
    "prompt": "36 ÷ 6 * 3",
    "wrong": "36 ÷ 18 = 2",
    "right": "6 * 3 = 18",
    "why": "Multiplication and division have the same priority. Start with the one on the left.",
    "steps": [
     [
      "Divide first",
      "36 ÷ 6 = 6"
     ],
     [
      "Then multiply",
      "6 * 3 = 18"
     ]
    ],
    "tip": "Multiply and divide left to right. Add and subtract left to right too.",
    "quiz": [
     {
      "q": "24 ÷ 4 * 2",
      "options": [
       "3",
       "6",
       "12",
       "48"
      ],
      "answer": 2,
      "hint": "Start on the left.",
      "explanation": "24 ÷ 4 = 6, then 6 * 2 = 12."
     },
     {
      "q": "20 − 8 + 3",
      "options": [
       "15",
       "9",
       "11",
       "25"
      ],
      "answer": 0,
      "hint": "Addition and subtraction share a level.",
      "explanation": "20 − 8 = 12, then 12 + 3 = 15."
     }
    ]
   },
   {
    "name": "PEMDAS",
    "kind": "Review",
    "prompt": "2 + 3 * (5 − 2)²",
    "wrong": "45",
    "right": "29",
    "why": "Do the parentheses first, then the power. Save the final addition until after multiplication.",
    "steps": [
     [
      "Group",
      "5 − 2 = 3"
     ],
     [
      "Raise to the power",
      "3² = 9"
     ],
     [
      "Multiply",
      "3 * 9 = 27"
     ],
     [
      "Add",
      "2 + 27 = 29"
     ]
    ],
    "tip": "Parentheses, exponents, then the two left-to-right pairs.",
    "quiz": [
     {
      "q": "4 + 2 * (6 − 3)²",
      "options": [
       "54",
       "22",
       "40",
       "16"
      ],
      "answer": 1,
      "hint": "Square the result inside the parentheses.",
      "explanation": "4 + 2 * 9 = 22"
     },
     {
      "q": "30 − (2 + 1)³ ÷ 3",
      "options": [
       "1",
       "27",
       "9",
       "21"
      ],
      "answer": 3,
      "hint": "Cube the sum before dividing.",
      "explanation": "30 − 27 ÷ 3 = 30 − 9 = 21"
     }
    ]
   },
   {
    "name": "Rational expressions",
    "kind": "Example",
    "prompt": "(x + 8)/(x − 1) when x = 4",
    "wrong": "4 + 8/4 − 1 = 5",
    "right": "12/3 = 4",
    "why": "A fraction bar groups the entire top and the entire bottom. The bottom must be nonzero.",
    "steps": [
     [
      "Evaluate the top",
      "4 + 8 = 12"
     ],
     [
      "Evaluate the bottom",
      "4 − 1 = 3"
     ],
     [
      "Divide",
      "12 ÷ 3 = 4"
     ]
    ],
    "tip": "Finish each side of the bar first.",
    "quiz": [
     {
      "q": "(x + 7)/(x − 2) when x = 5",
      "options": [
       "4",
       "5",
       "3",
       "6"
      ],
      "answer": 0,
      "hint": "Evaluate each group separately.",
      "explanation": "(5 + 7)/(5 − 2) = 12/3 = 4"
     },
     {
      "q": "(x + 3)/(x − 6) when x = 6",
      "options": [
       "0",
       "9",
       "Undefined",
       "1"
      ],
      "answer": 2,
      "hint": "Check the bottom first.",
      "explanation": "6 − 6 = 0, so 9/0 is undefined."
     }
    ]
   }
  ]
 },
 {
  "title": "Long division",
  "cases": [
   {
    "name": "Bringing down digits",
    "kind": "Focus",
    "prompt": "156 ÷ 4",
    "wrong": "3 remainder 3",
    "right": "39",
    "why": "After subtracting, bring exactly one unused digit down beside the amount left.",
    "steps": [
     [
      "Divide and multiply",
      "15 ÷ 4 gives 3, and 3 * 4 = 12"
     ],
     [
      "Subtract",
      "15 − 12 = 3"
     ],
     [
      "Bring down the 6",
      "3 becomes 36"
     ],
     [
      "Repeat",
      "36 ÷ 4 = 9, so the answer is 39"
     ]
    ],
    "tip": "DMSB means divide, multiply, subtract, bring down.",
    "quiz": [
     {
      "q": "168 ÷ 4",
      "options": [
       "42",
       "41",
       "48",
       "32"
      ],
      "answer": 0,
      "hint": "Bring down 8 even after a zero remainder.",
      "explanation": "16 ÷ 4 = 4, then 8 ÷ 4 = 2. The digits form 42."
     },
     {
      "q": "252 ÷ 6",
      "options": [
       "32",
       "46",
       "40",
       "42"
      ],
      "answer": 3,
      "hint": "After 25 − 24, bring down 2.",
      "explanation": "25 − 24 = 1. Bring down 2 to make 12. The digits are 4 and 2."
     }
    ]
   },
   {
    "name": "Remainders",
    "kind": "Review",
    "prompt": "87 ÷ 5",
    "wrong": "16 R7",
    "right": "17 R2",
    "why": "A remainder must be smaller than the divisor. Seven still contains another group of five.",
    "steps": [
     [
      "Find full groups",
      "17 * 5 = 85"
     ],
     [
      "Subtract",
      "87 − 85 = 2"
     ],
     [
      "Check",
      "17 * 5 + 2 = 87"
     ]
    ],
    "tip": "Multiply back and add the remainder.",
    "quiz": [
     {
      "q": "What is 74 ÷ 6 with a remainder?",
      "options": [
       "11 R8",
       "12 R2",
       "12 R4",
       "13 R2"
      ],
      "answer": 1,
      "hint": "Find the largest multiple of 6 at or below 74.",
      "explanation": "12 * 6 = 72 and 74 − 72 = 2."
     },
     {
      "q": "What is 95 ÷ 8 with a remainder?",
      "options": [
       "10 R15",
       "12 R1",
       "11 R7",
       "11 R5"
      ],
      "answer": 2,
      "hint": "The remainder must be less than 8.",
      "explanation": "11 * 8 = 88 and 95 − 88 = 7."
     }
    ]
   },
   {
    "name": "Checking subtraction",
    "kind": "Focus",
    "prompt": "81 − 12",
    "wrong": "68",
    "right": "69",
    "why": "Split 12 into a ten and two ones to avoid missing a unit.",
    "steps": [
     [
      "Subtract a ten",
      "81 − 10 = 71"
     ],
     [
      "Subtract two more",
      "71 − 2 = 69"
     ],
     [
      "Check",
      "69 + 12 = 81"
     ]
    ],
    "tip": "Add back to catch small slips.",
    "quiz": [
     {
      "q": "92 − 14",
      "options": [
       "76",
       "79",
       "88",
       "78"
      ],
      "answer": 3,
      "hint": "Remove 10, then 4.",
      "explanation": "92 − 10 − 4 = 78"
     },
     {
      "q": "73 − 16",
      "options": [
       "57",
       "56",
       "67",
       "59"
      ],
      "answer": 0,
      "hint": "Remove 10, then 6.",
      "explanation": "73 − 10 − 6 = 57"
     }
    ]
   }
  ]
 },
 {
  "title": "Decimals & rounding",
  "cases": [
   {
    "name": "Whole numbers",
    "kind": "Review",
    "prompt": "Round 4,682 to the nearest hundred.",
    "wrong": "4,600",
    "right": "4,700",
    "why": "The tens digit decides what happens to the hundreds digit.",
    "steps": [
     [
      "Find the hundreds digit",
      "6 hundreds"
     ],
     [
      "Look one place right",
      "8 is at least 5"
     ],
     [
      "Round up and fill with zeros",
      "4,700"
     ]
    ],
    "tip": "Look next door on the right.",
    "quiz": [
     {
      "q": "Round 3521 to the nearest hundred.",
      "options": [
       "3500",
       "3600",
       "3520",
       "4000"
      ],
      "answer": 0,
      "hint": "Use the tens digit.",
      "explanation": "2 is below 5, so keep 5 hundreds and write 3500."
     },
     {
      "q": "Round 785 to the nearest ten.",
      "options": [
       "780",
       "800",
       "700",
       "790"
      ],
      "answer": 3,
      "hint": "Look at the ones digit.",
      "explanation": "5 rounds the tens digit up to 9, giving 790."
     }
    ]
   },
   {
    "name": "Decimal places",
    "kind": "Review",
    "prompt": "Round 3.496 to the nearest hundredth.",
    "wrong": "3.49",
    "right": "3.50",
    "why": "The 6 rounds the 9 up, carrying into the tenths place. Keep the final zero to show hundredths.",
    "steps": [
     [
      "Locate the hundredths",
      "9 in 3.496"
     ],
     [
      "Check the next digit",
      "6 is at least 5"
     ],
     [
      "Add one hundredth",
      "3.49 + 0.01 = 3.50"
     ]
    ],
    "tip": "Mark the place, then peek right.",
    "quiz": [
     {
      "q": "Round 7.364 to the nearest tenth.",
      "options": [
       "7.3",
       "7.4",
       "7.36",
       "8"
      ],
      "answer": 1,
      "hint": "Use the hundredths digit.",
      "explanation": "6 rounds 3 tenths up to 4 tenths."
     },
     {
      "q": "Round 9.973 to the nearest hundredth.",
      "options": [
       "10.00",
       "9.98",
       "9.97",
       "9.90"
      ],
      "answer": 2,
      "hint": "Look at the thousandths digit.",
      "explanation": "3 is below 5, so keep 9.97."
     }
    ]
   },
   {
    "name": "Decimals to fractions",
    "kind": "Review",
    "prompt": "Write 0.375 as a fraction in simplest form.",
    "wrong": "375/100",
    "right": "3/8",
    "why": "Three decimal places mean thousandths. Use the last digit’s place to choose the denominator.",
    "steps": [
     [
      "Read the decimal",
      "375 thousandths = 375/1000"
     ],
     [
      "Divide both by 125",
      "375/1000 = 3/8"
     ]
    ],
    "tip": "Count decimal places to count zeros under the fraction.",
    "quiz": [
     {
      "q": "Write 0.45 as a fraction in simplest form.",
      "options": [
       "9/20",
       "9/2",
       "4/5",
       "5/9"
      ],
      "answer": 0,
      "hint": "Start with hundredths.",
      "explanation": "45/100 reduces by 5 to 9/20."
     },
     {
      "q": "Write 0.08 as a fraction in simplest form.",
      "options": [
       "4/5",
       "1/8",
       "1/25",
       "2/25"
      ],
      "answer": 3,
      "hint": "The leading decimal zero counts as a place.",
      "explanation": "8/100 reduces by 4 to 2/25."
     }
    ]
   },
   {
    "name": "Decimals and percents",
    "kind": "Review",
    "prompt": "Write 0.65 as a percent and as a reduced fraction.",
    "wrong": "0.65% and 65/100",
    "right": "65% and 13/20",
    "why": "Percent means per hundred. A decimal with two places already tells you how many hundredths you have.",
    "steps": [
     [
      "Read the place value",
      "0.65 = 65/100"
     ],
     [
      "Convert to a percent",
      "0.65 * 100 = 65, so 65%"
     ],
     [
      "Divide both terms by 5",
      "65/100 = 13/20"
     ]
    ],
    "tip": "Going from percent to decimal reverses the process. Divide by 100.",
    "quiz": [
     {
      "q": "Write 0.07 as a percent.",
      "options": [
       "7%",
       "70%",
       "0.7%",
       "0.07%"
      ],
      "answer": 0,
      "hint": "Read it in hundredths.",
      "explanation": "0.07 is seven hundredths, or 7%."
     },
     {
      "q": "Write 125% as a decimal.",
      "options": [
       "1.25",
       "0.125",
       "12.5",
       "125"
      ],
      "answer": 0,
      "hint": "Divide by 100.",
      "explanation": "125 ÷ 100 = 1.25."
     }
    ]
   }
  ]
 },
 {
  "title": "Equations",
  "cases": [
   {
    "name": "Undoing a fraction",
    "kind": "Review",
    "prompt": "(4/3) * x = 24",
    "wrong": "x = 32",
    "right": "x = 18",
    "why": "Multiplying by the reciprocal turns the factor beside x into 1. Do the same thing on both sides.",
    "steps": [
     [
      "Choose the reciprocal",
      "4/3 * 3/4 = 1"
     ],
     [
      "Multiply both sides by 3/4",
      "x = 24 * 3/4"
     ],
     [
      "Simplify",
      "24 ÷ 4 * 3 = 18"
     ],
     [
      "Check",
      "(4/3) * 18 = 24"
     ]
    ],
    "tip": "Aim for 1 * x.",
    "quiz": [
     {
      "q": "(5/2) * x = 30. Find x.",
      "options": [
       "75",
       "15",
       "12",
       "60"
      ],
      "answer": 2,
      "hint": "Multiply both sides by 2/5.",
      "explanation": "x = 30 * 2/5 = 12"
     },
     {
      "q": "(2/3) * x = 16. Find x.",
      "options": [
       "24",
       "8",
       "32",
       "12"
      ],
      "answer": 0,
      "hint": "The reciprocal of 2/3 is 3/2.",
      "explanation": "x = 16 * 3/2 = 24"
     }
    ]
   },
   {
    "name": "Fractions on both sides",
    "kind": "Review",
    "prompt": "(3/4) * x = 5/2",
    "wrong": "x = 15/8",
    "right": "x = 10/3",
    "why": "The factor attached to x is the one to undo. Keep the fraction on the right as it is when multiplying by the reciprocal.",
    "steps": [
     [
      "Find the reciprocal",
      "3/4 becomes 4/3"
     ],
     [
      "Multiply both sides",
      "x = 5/2 * 4/3"
     ],
     [
      "Reduce",
      "20/6 = 10/3"
     ]
    ],
    "tip": "Flip the factor beside x.",
    "quiz": [
     {
      "q": "(2/5) * x = 3/4. Find x.",
      "options": [
       "3/10",
       "8/15",
       "6/5",
       "15/8"
      ],
      "answer": 3,
      "hint": "Multiply by 5/2.",
      "explanation": "x = 3/4 * 5/2 = 15/8"
     },
     {
      "q": "(3/7) * x = 6/5. Find x.",
      "options": [
       "18/35",
       "14/5",
       "5/14",
       "7/10"
      ],
      "answer": 1,
      "hint": "Multiply by 7/3.",
      "explanation": "x = 6/5 * 7/3 = 42/15 = 14/5"
     }
    ]
   }
  ]
 },
 {
  "title": "Substitution",
  "cases": [
   {
    "name": "Checking an equation",
    "kind": "Focus",
    "prompt": "Does x = 36 satisfy 14 = x/9 + 6?",
    "wrong": "14 = 36 + 6",
    "right": "14 ≠ 36/9 + 6",
    "why": "Substitution changes x only. Keep the division by 9.",
    "steps": [
     [
      "Replace x with 36",
      "36/9 + 6"
     ],
     [
      "Divide first",
      "4 + 6 = 10"
     ],
     [
      "Compare the two sides",
      "14 ≠ 10, so no"
     ]
    ],
    "tip": "Replace the letter. Keep its neighbors.",
    "quiz": [
     {
      "q": "Does x = 27 satisfy 8 = x/9 + 5?",
      "options": [
       "Yes because both sides are 8",
       "No because the right side is 32",
       "No because the right side is 3",
       "No because the right side is 14"
      ],
      "answer": 0,
      "hint": "Keep the division by 9.",
      "explanation": "27/9 + 5 = 3 + 5 = 8, so yes."
     },
     {
      "q": "Does x = 24 satisfy 12 = x/6 + 3?",
      "options": [
       "Yes because both sides are 12",
       "No because the right side is 27",
       "No because the right side is 7",
       "No because the right side is 4"
      ],
      "answer": 2,
      "hint": "Divide before adding.",
      "explanation": "24/6 + 3 = 4 + 3 = 7, so no."
     }
    ]
   },
   {
    "name": "Keeping the sign",
    "kind": "Focus",
    "prompt": "Evaluate −8(x + 4) when x = 8.",
    "wrong": "8(8 + 4) = 96",
    "right": "−8(8 + 4) = −96",
    "why": "The minus sign belongs to the 8 outside the parentheses. Multiply the whole group by −8.",
    "steps": [
     [
      "Replace x",
      "−8 * (8 + 4)"
     ],
     [
      "Add inside",
      "−8 * 12"
     ],
     [
      "Multiply",
      "−96"
     ]
    ],
    "tip": "Carry the sign with its number.",
    "quiz": [
     {
      "q": "Evaluate −3(x + 5) when x = 4.",
      "options": [
       "27",
       "−27",
       "−7",
       "7"
      ],
      "answer": 1,
      "hint": "Keep −3 together.",
      "explanation": "−3 * (4 + 5) = −3 * 9 = −27"
     },
     {
      "q": "Evaluate −6(t − 2) when t = −1.",
      "options": [
       "−18",
       "−6",
       "6",
       "18"
      ],
      "answer": 3,
      "hint": "Put the negative value in parentheses.",
      "explanation": "−6 * (−1 − 2) = −6 * (−3) = 18"
     }
    ]
   },
   {
    "name": "Substituting negative values",
    "kind": "Review",
    "prompt": "Evaluate z + y * x² when z = −5, y = 8 and x = −2.",
    "wrong": "(−2)² = −4",
    "right": "(−2)² = 4",
    "why": "Keep the sign inside parentheses when replacing x with a negative number. Then multiply before adding.",
    "steps": [
     [
      "Replace all three variables",
      "−5 + 8 * (−2)²"
     ],
     [
      "Square the entire base",
      "(−2) * (−2) = 4"
     ],
     [
      "Multiply",
      "8 * 4 = 32"
     ],
     [
      "Add",
      "−5 + 32 = 27"
     ]
    ],
    "tip": "Before calculating, check that every sign and operation still appears.",
    "quiz": [
     {
      "q": "Find 2 * n² − 1 for n = −3.",
      "options": [
       "17",
       "−19",
       "35",
       "11"
      ],
      "answer": 0,
      "hint": "Square −3 first.",
      "explanation": "2 * 9 − 1 = 17."
     },
     {
      "q": "Find y − x * z for y = 8, x = −2, z = −5.",
      "options": [
       "−2",
       "18",
       "2",
       "−18"
      ],
      "answer": 0,
      "hint": "Multiply the two negatives first.",
      "explanation": "The product is 10, so 8 − 10 = −2."
     }
    ]
   }
  ]
 },
 {
  "title": "Word problems",
  "cases": [
   {
    "name": "Product or sum",
    "kind": "Focus",
    "prompt": "The product of 7 and d is 42. Write an equation.",
    "wrong": "7 + d = 42",
    "right": "7 * d = 42",
    "why": "A product comes from multiplying. A sum comes from adding.",
    "steps": [
     [
      "Translate product",
      "7 * d"
     ],
     [
      "Translate is",
      "7 * d = 42"
     ]
    ],
    "tip": "Product means multiply. Sum means add.",
    "quiz": [
     {
      "q": "The sum of d and 12 is 30. Which equation fits?",
      "options": [
       "12 * d = 30",
       "d − 12 = 30",
       "d + 12 = 30",
       "d/12 = 30"
      ],
      "answer": 2,
      "hint": "Sum means addition.",
      "explanation": "Add d and 12 to get 30."
     },
     {
      "q": "The product of d and 9 is 63. Which equation fits?",
      "options": [
       "9 * d = 63",
       "d + 9 = 63",
       "d − 9 = 63",
       "d/9 = 63"
      ],
      "answer": 0,
      "hint": "Look for the multiplication sign.",
      "explanation": "The product is 9 * d, and “is” means equals."
     }
    ]
   },
   {
    "name": "Fraction of a whole",
    "kind": "Review",
    "prompt": "A class has 28 students. If 3/7 ride the bus, how many ride?",
    "wrong": "28 ÷ 3 * 7",
    "right": "28 * 3/7 = 12",
    "why": "The denominator tells how many equal groups to make. The numerator tells how many groups to take.",
    "steps": [
     [
      "Find one seventh",
      "28 ÷ 7 = 4"
     ],
     [
      "Take three groups",
      "4 * 3 = 12 students"
     ]
    ],
    "tip": "Find one share, then take the shares you need.",
    "quiz": [
     {
      "q": "A book has 45 pages. How many pages are 2/5 of it?",
      "options": [
       "9",
       "18",
       "25",
       "30"
      ],
      "answer": 1,
      "hint": "Find one fifth first.",
      "explanation": "45 ÷ 5 * 2 = 18 pages."
     },
     {
      "q": "A box holds 32 pens. If 3/8 are red, how many are red?",
      "options": [
       "4",
       "8",
       "24",
       "12"
      ],
      "answer": 3,
      "hint": "Split 32 into eight groups.",
      "explanation": "32 ÷ 8 * 3 = 12 red pens."
     }
    ]
   }
  ]
 },
 {
  "title": "Percents",
  "cases": [
   {
    "name": "Finding the whole",
    "kind": "Focus",
    "prompt": "75% of what number is 33?",
    "wrong": "33 * 0.75",
    "right": "33 ÷ 0.75 = 44",
    "why": "When the part is known, divide by the decimal rate. For example, if 45% of a number is 27, use 27 ÷ 0.45 = 60.",
    "steps": [
     [
      "Convert the rate",
      "75% = 0.75"
     ],
     [
      "Write the equation",
      "0.75 * x = 33"
     ],
     [
      "Divide",
      "x = 33 ÷ 0.75 = 44"
     ],
     [
      "Check",
      "0.75 * 44 = 33"
     ]
    ],
    "tip": "Whole = part ÷ decimal rate.",
    "quiz": [
     {
      "q": "45% of what number is 27?",
      "options": [
       "12.15",
       "45",
       "60",
       "72"
      ],
      "answer": 2,
      "hint": "Divide 27 by the decimal rate.",
      "explanation": "27 ÷ 0.45 = 60"
     },
     {
      "q": "20% of what number is 14?",
      "options": [
       "70",
       "2.8",
       "28",
       "140"
      ],
      "answer": 0,
      "hint": "Write 0.20 * x = 14.",
      "explanation": "14 ÷ 0.20 = 70"
     }
    ]
   },
   {
    "name": "Finding the percent",
    "kind": "Focus",
    "prompt": "17 is what percent of 68?",
    "wrong": "68 ÷ 17 = 4",
    "right": "17/68 = 0.25 = 25%",
    "why": "Put the part on top of the whole, then convert the result to a percent.",
    "steps": [
     [
      "Divide part by whole",
      "17/68 = 1/4 = 0.25"
     ],
     [
      "Convert to a percent",
      "0.25 * 100 = 25, so 25%"
     ]
    ],
    "tip": "Percent = part ÷ whole * 100.",
    "quiz": [
     {
      "q": "12 is what percent of 48?",
      "options": [
       "4%",
       "40%",
       "400%",
       "25%"
      ],
      "answer": 3,
      "hint": "Divide 12 by 48 first.",
      "explanation": "12/48 = 0.25 = 25%"
     },
     {
      "q": "18 is what percent of 30?",
      "options": [
       "6%",
       "60%",
       "12%",
       "40%"
      ],
      "answer": 1,
      "hint": "The whole is 30.",
      "explanation": "18 ÷ 30 = 0.6 = 60%"
     }
    ]
   },
   {
    "name": "Finding the part",
    "kind": "Review",
    "prompt": "What is 35% of 80?",
    "wrong": "80 ÷ 0.35",
    "right": "0.35 * 80 = 28",
    "why": "You know the whole and the percent. Take that share by multiplying.",
    "steps": [
     [
      "Convert to a decimal",
      "35/100 = 0.35"
     ],
     [
      "Multiply",
      "0.35 * 80 = 28"
     ]
    ],
    "tip": "Part = decimal rate * whole.",
    "quiz": [
     {
      "q": "What is 15% of 60?",
      "options": [
       "9",
       "4",
       "45",
       "90"
      ],
      "answer": 0,
      "hint": "Use 0.15 for the rate.",
      "explanation": "0.15 * 60 = 9"
     },
     {
      "q": "What is 80% of 45?",
      "options": [
       "56.25",
       "9",
       "36",
       "35"
      ],
      "answer": 2,
      "hint": "Multiply the whole by 0.80.",
      "explanation": "0.80 * 45 = 36"
     }
    ]
   },
   {
    "name": "Fraction to percent",
    "kind": "Review",
    "prompt": "Write 3/8 as a percent.",
    "wrong": "0.375%",
    "right": "37.5%",
    "why": "First divide to get a decimal. Then express it per hundred.",
    "steps": [
     [
      "Divide",
      "3 ÷ 8 = 0.375"
     ],
     [
      "Multiply by 100",
      "0.375 * 100 = 37.5, so 37.5%"
     ]
    ],
    "tip": "Decimal to percent moves the point two places right.",
    "quiz": [
     {
      "q": "Write 7/20 as a percent.",
      "options": [
       "0.35%",
       "35%",
       "7%",
       "70%"
      ],
      "answer": 1,
      "hint": "Make the denominator 100.",
      "explanation": "7/20 = 35/100 = 35%"
     },
     {
      "q": "Write 5/8 as a percent.",
      "options": [
       "6.25%",
       "0.625%",
       "58%",
       "62.5%"
      ],
      "answer": 3,
      "hint": "Divide 5 by 8.",
      "explanation": "5 ÷ 8 = 0.625 = 62.5%"
     }
    ]
   },
   {
    "name": "Sale prices",
    "kind": "Focus",
    "prompt": "A $91 jacket is 85% off. What do you pay before tax?",
    "wrong": "$77.35",
    "right": "$13.65",
    "why": "The discount is the amount saved. The sale price is what remains after the store takes that amount off.",
    "steps": [
     [
      "Find the percent you pay",
      "100% − 85% = 15%"
     ],
     [
      "Multiply by the original price",
      "0.15 * $91 = $13.65"
     ],
     [
      "Check with the savings",
      "$91 − $77.35 = $13.65"
     ]
    ],
    "tip": "Off means saved. Pay the rest.",
    "quiz": [
     {
      "q": "A $60 bag is 25% off. What is the sale price before tax?",
      "options": [
       "$15",
       "$35",
       "$45",
       "$75"
      ],
      "answer": 2,
      "hint": "You pay 75% of the price.",
      "explanation": "0.75 * $60 = $45"
     },
     {
      "q": "A $120 coat is 70% off. What is the sale price before tax?",
      "options": [
       "$36",
       "$84",
       "$50",
       "$90"
      ],
      "answer": 0,
      "hint": "Subtract the discount rate from 100%.",
      "explanation": "30% of $120 is $36."
     }
    ]
   }
  ]
 }
];