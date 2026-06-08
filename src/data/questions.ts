import { difficultyPoints, type Question } from "../types";

export const questions: Question[] = [
  {
    id: "pat-01",
    category: "Pattern recognition",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "The visual sequence repeats both shape and color in a three-step cycle. Which item belongs in the blank cell?",
    visual: {
      kind: "sequence",
      cells: [
        { shape: "circle", fill: "slate" },
        { shape: "square", fill: "teal" },
        { shape: "triangle", fill: "gold" },
        { shape: "circle", fill: "slate" },
        { shape: "square", fill: "teal" },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Slate circle", visual: { shape: "circle", fill: "slate" } },
      { id: "B", label: "Gold triangle", visual: { shape: "triangle", fill: "gold" } },
      { id: "C", label: "Teal square", visual: { shape: "square", fill: "teal" } },
      { id: "D", label: "Coral diamond", visual: { shape: "diamond", fill: "coral" } }
    ],
    correctOptionId: "B",
    explanation:
      "The sequence cycles slate circle, teal square, gold triangle. After the teal square, the next item is the gold triangle."
  },
  {
    id: "pat-02",
    category: "Pattern recognition",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "The shape family cycles while the number of marks increases by one each step. What should replace the blank?",
    visual: {
      kind: "sequence",
      cells: [
        { shape: "triangle", fill: "coral", count: 1 },
        { shape: "square", fill: "teal", count: 2 },
        { shape: "hexagon", fill: "gold", count: 3 },
        { shape: "triangle", fill: "coral", count: 4 },
        { shape: "square", fill: "teal", count: 5 },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Six gold hexagons", visual: { shape: "hexagon", fill: "gold", count: 6 } },
      { id: "B", label: "Five coral triangles", visual: { shape: "triangle", fill: "coral", count: 5 } },
      { id: "C", label: "Six teal squares", visual: { shape: "square", fill: "teal", count: 6 } },
      { id: "D", label: "Seven gold hexagons", visual: { shape: "hexagon", fill: "gold", count: 7 } }
    ],
    correctOptionId: "A",
    explanation:
      "The shapes cycle triangle, square, hexagon, and the count rises 1, 2, 3, 4, 5. The sixth term is six hexagons."
  },
  {
    id: "pat-03",
    category: "Pattern recognition",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "The L-shape turns one step clockwise each time, while the color alternates. Which picture comes next?",
    visual: {
      kind: "sequence",
      cells: [
        { shape: "lShape", fill: "teal", rotation: 0 },
        { shape: "lShape", fill: "coral", rotation: 90 },
        { shape: "lShape", fill: "teal", rotation: 180 },
        { shape: "lShape", fill: "coral", rotation: 270 },
        { shape: "lShape", fill: "teal", rotation: 0 },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Coral L-shape in the next turned position", visual: { shape: "lShape", fill: "coral", rotation: 90 } },
      { id: "B", label: "Teal L-shape turned further", visual: { shape: "lShape", fill: "teal", rotation: 180 } },
      { id: "C", label: "Gold L-shape in a later position", visual: { shape: "lShape", fill: "gold", rotation: 270 } },
      { id: "D", label: "Coral L-shape back in the starting position", visual: { shape: "lShape", fill: "coral", rotation: 0 } }
    ],
    correctOptionId: "A",
    explanation:
      "The turn cycle returns to the starting position at the fifth item, so the next picture is the next clockwise position. The color alternates, making it coral."
  },
  {
    id: "pat-04",
    category: "Pattern recognition",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "In the sequence AB, AAB, ABB, AAABBB, AABBB, what is the next term if the number of A's and B's alternately increases?",
    options: [
      { id: "A", label: "AAABBBB" },
      { id: "B", label: "AAAABBB" },
      { id: "C", label: "AABBBB" },
      { id: "D", label: "AAAABBBB" }
    ],
    correctOptionId: "B",
    explanation:
      "The counts move as 1A/1B, 2A/1B, 1A/2B, 3A/3B, 2A/3B. The next step raises the A count while keeping B at 3: AAAABBB."
  },
  {
    id: "pat-05",
    category: "Pattern recognition",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "Continue the symbolic pattern: A1, C2, F4, J7, O11, ?",
    options: [
      { id: "A", label: "T16" },
      { id: "B", label: "U16" },
      { id: "C", label: "U17" },
      { id: "D", label: "V16" }
    ],
    correctOptionId: "B",
    explanation:
      "Letter jumps are +2, +3, +4, +5, so the next jump is +6: O to U. Number jumps are +1, +2, +3, +4, so the next is +5: 11 to 16."
  },
  {
    id: "mat-01",
    category: "Matrix reasoning",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "Rows determine the shape and columns determine the color. Which item completes the matrix?",
    visual: {
      kind: "matrix",
      columns: 3,
      cells: [
        { shape: "circle", fill: "slate" },
        { shape: "circle", fill: "teal" },
        { shape: "circle", fill: "gold" },
        { shape: "square", fill: "slate" },
        { shape: "square", fill: "teal" },
        { shape: "square", fill: "gold" },
        { shape: "triangle", fill: "slate" },
        { shape: "triangle", fill: "teal" },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Gold triangle", visual: { shape: "triangle", fill: "gold" } },
      { id: "B", label: "Teal triangle", visual: { shape: "triangle", fill: "teal" } },
      { id: "C", label: "Gold square", visual: { shape: "square", fill: "gold" } },
      { id: "D", label: "Slate circle", visual: { shape: "circle", fill: "slate" } }
    ],
    correctOptionId: "A",
    explanation:
      "The third row uses triangles and the third column uses gold, so the missing cell is a gold triangle."
  },
  {
    id: "mat-02",
    category: "Matrix reasoning",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "In each row, the third cell combines the counts from the first two cells. What belongs in the blank?",
    visual: {
      kind: "matrix",
      columns: 3,
      cells: [
        { shape: "circle", fill: "teal", count: 1 },
        { shape: "circle", fill: "teal", count: 2 },
        { shape: "circle", fill: "teal", count: 3 },
        { shape: "circle", fill: "gold", count: 2 },
        { shape: "circle", fill: "gold", count: 3 },
        { shape: "circle", fill: "gold", count: 5 },
        { shape: "circle", fill: "coral", count: 3 },
        { shape: "circle", fill: "coral", count: 4 },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Six coral circles", visual: { shape: "circle", fill: "coral", count: 6 } },
      { id: "B", label: "Seven coral circles", visual: { shape: "circle", fill: "coral", count: 7 } },
      { id: "C", label: "Eight coral circles", visual: { shape: "circle", fill: "coral", count: 8 } },
      { id: "D", label: "Four coral circles", visual: { shape: "circle", fill: "coral", count: 4 } }
    ],
    correctOptionId: "B",
    explanation:
      "Each row adds the first two counts: 1 + 2 = 3, 2 + 3 = 5, so 3 + 4 = 7."
  },
  {
    id: "mat-03",
    category: "Matrix reasoning",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "Across each row, the L-shape turns one step clockwise. Down each column, it also turns one step. Which picture is missing?",
    visual: {
      kind: "matrix",
      columns: 3,
      cells: [
        { shape: "lShape", fill: "plum", rotation: 0 },
        { shape: "lShape", fill: "plum", rotation: 90 },
        { shape: "lShape", fill: "plum", rotation: 180 },
        { shape: "lShape", fill: "plum", rotation: 90 },
        { shape: "lShape", fill: "plum", rotation: 180 },
        { shape: "lShape", fill: "plum", rotation: 270 },
        { shape: "lShape", fill: "plum", rotation: 180 },
        { shape: "lShape", fill: "plum", rotation: 270 },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Starting position", visual: { shape: "lShape", fill: "plum", rotation: 0 } },
      { id: "B", label: "One turn clockwise", visual: { shape: "lShape", fill: "plum", rotation: 90 } },
      { id: "C", label: "Upside-down position", visual: { shape: "lShape", fill: "plum", rotation: 180 } },
      { id: "D", label: "One turn before starting position", visual: { shape: "lShape", fill: "plum", rotation: 270 } }
    ],
    correctOptionId: "A",
    explanation:
      "The final row shows a half-turn position, then the next clockwise position, then the cycle wraps back to the starting position."
  },
  {
    id: "mat-04",
    category: "Matrix reasoning",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "In each row, the third cell shows the two symbols from the first two cells combined in order. What completes the last row?",
    visual: {
      kind: "matrix",
      columns: 3,
      cells: [
        { shape: "circle", fill: "slate" },
        { shape: "square", fill: "teal" },
        { parts: [{ shape: "circle", fill: "slate" }, { shape: "square", fill: "teal" }] },
        { shape: "triangle", fill: "gold" },
        { shape: "diamond", fill: "coral" },
        { parts: [{ shape: "triangle", fill: "gold" }, { shape: "diamond", fill: "coral" }] },
        { shape: "plus", fill: "plum" },
        { shape: "circle", fill: "slate" },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "plus + circle", visual: { parts: [{ shape: "plus", fill: "plum" }, { shape: "circle", fill: "slate" }] } },
      { id: "B", label: "circle + plus", visual: { parts: [{ shape: "circle", fill: "slate" }, { shape: "plus", fill: "plum" }] } },
      { id: "C", label: "plus + diamond", visual: { parts: [{ shape: "plus", fill: "plum" }, { shape: "diamond", fill: "coral" }] } },
      { id: "D", label: "square + circle", visual: { parts: [{ shape: "square", fill: "teal" }, { shape: "circle", fill: "slate" }] } }
    ],
    correctOptionId: "A",
    explanation:
      "The row rule is first symbol followed by second symbol. The final row combines plus and circle, giving plus + circle."
  },
  {
    id: "mat-05",
    category: "Matrix reasoning",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "Shape, color, and turned position each follow a separate rule. Which picture completes the lower-right cell?",
    visual: {
      kind: "matrix",
      columns: 3,
      cells: [
        { shape: "circle", fill: "slate", rotation: 0 },
        { shape: "square", fill: "teal", rotation: 90 },
        { shape: "triangle", fill: "gold", rotation: 180 },
        { shape: "triangle", fill: "slate", rotation: 90 },
        { shape: "circle", fill: "teal", rotation: 180 },
        { shape: "square", fill: "gold", rotation: 270 },
        { shape: "square", fill: "slate", rotation: 180 },
        { shape: "triangle", fill: "teal", rotation: 270 },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Gold circle in the starting position", visual: { shape: "circle", fill: "gold", rotation: 0 } },
      { id: "B", label: "Teal circle in the starting position", visual: { shape: "circle", fill: "teal", rotation: 0 } },
      { id: "C", label: "Gold square turned one step", visual: { shape: "square", fill: "gold", rotation: 90 } },
      { id: "D", label: "Slate circle turned to the last position", visual: { shape: "circle", fill: "slate", rotation: 270 } }
    ],
    correctOptionId: "A",
    explanation:
      "Shapes form a Latin-square pattern, colors are fixed by column, and the turned position advances one step across and down. The missing cell is a gold circle back in the starting position."
  },
  {
    id: "num-01",
    category: "Number sequences",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "What number comes next? 4, 7, 13, 22, 34, ?",
    options: [
      { id: "A", label: "46" },
      { id: "B", label: "47" },
      { id: "C", label: "49" },
      { id: "D", label: "52" }
    ],
    correctOptionId: "C",
    explanation:
      "The differences are +3, +6, +9, +12. The next difference is +15, so 34 + 15 = 49."
  },
  {
    id: "num-02",
    category: "Number sequences",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "What number comes next? 2, 6, 12, 20, 30, 42, ?",
    options: [
      { id: "A", label: "54" },
      { id: "B", label: "56" },
      { id: "C", label: "58" },
      { id: "D", label: "60" }
    ],
    correctOptionId: "B",
    explanation:
      "The terms are n(n + 1): 1x2, 2x3, 3x4, 4x5, 5x6, 6x7. The next is 7x8 = 56."
  },
  {
    id: "num-03",
    category: "Number sequences",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "What number comes next? 5, 9, 18, 34, 59, ?",
    options: [
      { id: "A", label: "83" },
      { id: "B", label: "91" },
      { id: "C", label: "95" },
      { id: "D", label: "101" }
    ],
    correctOptionId: "C",
    explanation:
      "The differences are square numbers: +4, +9, +16, +25. The next difference is +36, so 59 + 36 = 95."
  },
  {
    id: "num-04",
    category: "Number sequences",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "What number comes next? 3, 5, 11, 23, 47, ?",
    options: [
      { id: "A", label: "83" },
      { id: "B", label: "91" },
      { id: "C", label: "95" },
      { id: "D", label: "99" }
    ],
    correctOptionId: "C",
    explanation:
      "The differences are +2, +6, +12, +24. After the first jump, each difference doubles, so the next is +48. 47 + 48 = 95."
  },
  {
    id: "num-05",
    category: "Number sequences",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "What number comes next? 13, 17, 25, 30, 43, 49, ?",
    options: [
      { id: "A", label: "61" },
      { id: "B", label: "65" },
      { id: "C", label: "67" },
      { id: "D", label: "73" }
    ],
    correctOptionId: "C",
    explanation:
      "Read odd and even positions separately. Odd positions are 13, 25, 43, increasing by +12, +18, then +24. The next odd-position term is 43 + 24 = 67."
  },
  {
    id: "verb-01",
    category: "Verbal analogies",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "Cartographer is to map as lexicographer is to:",
    options: [
      { id: "A", label: "novel" },
      { id: "B", label: "dictionary" },
      { id: "C", label: "telescope" },
      { id: "D", label: "equation" }
    ],
    correctOptionId: "B",
    explanation:
      "A cartographer creates or studies maps. A lexicographer creates or studies dictionaries."
  },
  {
    id: "verb-02",
    category: "Verbal analogies",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "Concise is to verbose as austere is to:",
    options: [
      { id: "A", label: "ornate" },
      { id: "B", label: "careful" },
      { id: "C", label: "ancient" },
      { id: "D", label: "quiet" }
    ],
    correctOptionId: "A",
    explanation:
      "Concise and verbose are opposites. Austere means plain or severe, so its contrast is ornate."
  },
  {
    id: "verb-03",
    category: "Verbal analogies",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "Molecule is to atom as argument is to:",
    options: [
      { id: "A", label: "premise" },
      { id: "B", label: "debate" },
      { id: "C", label: "rhetoric" },
      { id: "D", label: "audience" }
    ],
    correctOptionId: "A",
    explanation:
      "Atoms are components of molecules. Premises are components of arguments."
  },
  {
    id: "verb-04",
    category: "Verbal analogies",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "Ephemeral is to permanence as opaque is to:",
    options: [
      { id: "A", label: "density" },
      { id: "B", label: "transparency" },
      { id: "C", label: "fragility" },
      { id: "D", label: "brightness" }
    ],
    correctOptionId: "B",
    explanation:
      "Ephemeral means lacking permanence. Opaque means lacking transparency."
  },
  {
    id: "verb-05",
    category: "Verbal analogies",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "Mitigate is to severity as corroborate is to:",
    options: [
      { id: "A", label: "confidence" },
      { id: "B", label: "confusion" },
      { id: "C", label: "duration" },
      { id: "D", label: "distance" }
    ],
    correctOptionId: "A",
    explanation:
      "To mitigate is to reduce severity. To corroborate is to strengthen confidence in a claim."
  },
  {
    id: "logic-01",
    category: "Logical deduction",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "All students who take robotics also take algebra. No student who takes algebra is in drama. Mira takes robotics. What must be true?",
    options: [
      { id: "A", label: "Mira is in drama" },
      { id: "B", label: "Mira is not in drama" },
      { id: "C", label: "Mira does not take algebra" },
      { id: "D", label: "Everyone in drama takes robotics" }
    ],
    correctOptionId: "B",
    explanation:
      "Robotics implies algebra, and algebra excludes drama. Since Mira takes robotics, she takes algebra and therefore is not in drama."
  },
  {
    id: "logic-02",
    category: "Logical deduction",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "Exactly one of these statements is true. A says, 'B is lying.' B says, 'C is lying.' C says, 'A and B are both lying.' Whose statement is true?",
    options: [
      { id: "A", label: "A only" },
      { id: "B", label: "B only" },
      { id: "C", label: "C only" },
      { id: "D", label: "No single statement can be true" }
    ],
    correctOptionId: "B",
    explanation:
      "If B is true, then C is lying. A is also lying because B is not lying. That leaves exactly one true statement: B's."
  },
  {
    id: "logic-03",
    category: "Logical deduction",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "Four runners finished a race. Ana finished before Bo but after Cy. Dia finished after Bo. Who finished first?",
    options: [
      { id: "A", label: "Ana" },
      { id: "B", label: "Bo" },
      { id: "C", label: "Cy" },
      { id: "D", label: "Dia" }
    ],
    correctOptionId: "C",
    explanation:
      "Cy finished before Ana, Ana before Bo, and Dia after Bo. The order starts with Cy."
  },
  {
    id: "logic-04",
    category: "Logical deduction",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "If a card is blue, then it has a star. If a card has a star, then it is not large. Which conclusion must be true?",
    options: [
      { id: "A", label: "Every blue card is not large" },
      { id: "B", label: "Every non-large card is blue" },
      { id: "C", label: "Every card with no star is large" },
      { id: "D", label: "No large card can have any color" }
    ],
    correctOptionId: "A",
    explanation:
      "Blue implies star, and star implies not large. Chaining the conditions gives: blue implies not large."
  },
  {
    id: "logic-05",
    category: "Logical deduction",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "Logic, coding, and art workshops are held Monday, Tuesday, and Wednesday, one per day. Coding is not on Monday. Art is after logic. Coding is before art. Which schedule works?",
    options: [
      { id: "A", label: "Monday logic, Tuesday coding, Wednesday art" },
      { id: "B", label: "Monday art, Tuesday coding, Wednesday logic" },
      { id: "C", label: "Monday coding, Tuesday logic, Wednesday art" },
      { id: "D", label: "Monday logic, Tuesday art, Wednesday coding" }
    ],
    correctOptionId: "A",
    explanation:
      "Coding cannot be Monday and must be before art. Art must also be after logic, so the only working order is logic, coding, art."
  },
  {
    id: "spat-01",
    category: "Spatial reasoning",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "The shape is turned one step clockwise. Which picture matches the result?",
    visual: {
      kind: "spatial",
      cells: [{ shape: "lShape", fill: "teal", rotation: 0 }]
    },
    options: [
      { id: "A", label: "The same L-shape after one clockwise turn", visual: { shape: "lShape", fill: "teal", rotation: 90 } },
      { id: "B", label: "The same L-shape after a half turn", visual: { shape: "lShape", fill: "teal", rotation: 180 } },
      { id: "C", label: "The same L-shape in its starting position", visual: { shape: "lShape", fill: "teal", rotation: 0 } },
      { id: "D", label: "A triangle after one clockwise turn", visual: { shape: "triangle", fill: "teal", rotation: 90 } }
    ],
    correctOptionId: "A",
    explanation:
      "The transformation is only one clockwise turn of the original L-shape."
  },
  {
    id: "spat-02",
    category: "Spatial reasoning",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "A right-pointing triangle has a dot near its upper-left corner. If mirrored across a vertical line, where is the dot relative to the new left-pointing triangle?",
    visual: {
      kind: "spatial",
      label: "Original figure",
      cells: [{ shape: "triangle", fill: "gold", rotation: 90, dot: "upper-left" }]
    },
    options: [
      { id: "A", label: "Left-pointing triangle with the dot near the upper-right corner", visual: { shape: "triangle", fill: "gold", rotation: 270, dot: "upper-right" } },
      { id: "B", label: "Left-pointing triangle with the dot near the upper-left corner", visual: { shape: "triangle", fill: "gold", rotation: 270, dot: "upper-left" } },
      { id: "C", label: "Left-pointing triangle with the dot near the lower-right corner", visual: { shape: "triangle", fill: "gold", rotation: 270, dot: "lower-right" } },
      { id: "D", label: "Left-pointing triangle with the dot in the center", visual: { shape: "triangle", fill: "gold", rotation: 270, dot: "center" } }
    ],
    correctOptionId: "A",
    explanation:
      "A vertical mirror swaps left and right while preserving top and bottom, so upper-left becomes upper-right."
  },
  {
    id: "spat-03",
    category: "Spatial reasoning",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "On a cube, red is opposite blue, green is opposite yellow, and black is opposite white. If red is on top and green is on the front, which color is on the back?",
    visual: {
      kind: "spatial",
      label: "Opposite face pairs",
      cells: [{ text: "Red/Blue" }, { text: "Green/Yellow" }, { text: "Black/White" }]
    },
    options: [
      { id: "A", label: "Blue", visual: { shape: "square", fill: "blue" } },
      { id: "B", label: "Yellow", visual: { shape: "square", fill: "yellow" } },
      { id: "C", label: "Black", visual: { shape: "square", fill: "black" } },
      { id: "D", label: "White", visual: { shape: "square", fill: "white", accent: "slate" } }
    ],
    correctOptionId: "B",
    explanation:
      "The back face is opposite the front face. Since green is on the front, yellow is on the back."
  },
  {
    id: "spat-04",
    category: "Spatial reasoning",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "An up arrow is turned halfway around and then flipped across a horizontal line. What is the final direction?",
    visual: {
      kind: "spatial",
      label: "Transformation sequence",
      cells: [
        { shape: "arrow", fill: "teal", rotation: 0 },
        { shape: "turnHalf", fill: "gold", accent: "gold" },
        { shape: "mirrorHorizontal", fill: "coral", accent: "coral" }
      ]
    },
    options: [
      { id: "A", label: "Arrow pointing up", visual: { shape: "arrow", fill: "teal", rotation: 0 } },
      { id: "B", label: "Arrow pointing down", visual: { shape: "arrow", fill: "teal", rotation: 180 } },
      { id: "C", label: "Arrow pointing left", visual: { shape: "arrow", fill: "teal", rotation: 270 } },
      { id: "D", label: "Arrow pointing right", visual: { shape: "arrow", fill: "teal", rotation: 90 } }
    ],
    correctOptionId: "A",
    explanation:
      "The halfway turn makes the arrow point down. The horizontal flip changes down back to up."
  },
  {
    id: "spat-05",
    category: "Spatial reasoning",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "The three-block figure is turned one step clockwise, then shifted without flipping. Which relationship must stay the same?",
    visual: {
      kind: "spatial",
      label: "Original three-block figure",
      cells: [{ miniGridColumns: 3, miniGrid: ["#", "#", "", "#", "", ""], fill: "teal" }]
    },
    options: [
      {
        id: "A",
        label: "The corner block remains attached to both other blocks",
        visual: { miniGridColumns: 2, miniGrid: ["#", "#", "#", ""], fill: "teal" }
      },
      {
        id: "B",
        label: "The figure becomes a straight line",
        visual: { miniGridColumns: 3, miniGrid: ["#", "#", "#"], fill: "teal" }
      },
      {
        id: "C",
        label: "The two-block side detaches",
        visual: { miniGridColumns: 3, miniGrid: ["#", "", "#", "", "#", ""], fill: "teal" }
      },
      {
        id: "D",
        label: "The number of blocks changes from three to four",
        visual: { miniGridColumns: 2, miniGrid: ["#", "#", "#", "#"], fill: "teal" }
      }
    ],
    correctOptionId: "A",
    explanation:
      "Rotation and shifting preserve adjacency. The corner block is still connected to the other two blocks after the turn."
  },
  {
    id: "mem-01",
    category: "Working memory",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "Study the sequence A9 - C4 - F8 - B2. Which pair is third?",
    visual: {
      kind: "memory",
      rows: ["A9  C4  F8  B2"]
    },
    options: [
      { id: "A", label: "C4" },
      { id: "B", label: "F8" },
      { id: "C", label: "B2" },
      { id: "D", label: "A9" }
    ],
    correctOptionId: "B",
    explanation:
      "Reading left to right, the third pair is F8."
  },
  {
    id: "mem-02",
    category: "Working memory",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "In the stream Q7, M3, R8, M3, T6, Q7, which item appears exactly twice?",
    visual: {
      kind: "memory",
      rows: ["Q7  M3  R8  M3  T6  Q7"]
    },
    options: [
      { id: "A", label: "Q7 only" },
      { id: "B", label: "M3 only" },
      { id: "C", label: "Q7 and M3" },
      { id: "D", label: "R8 and T6" }
    ],
    correctOptionId: "C",
    explanation:
      "Q7 appears in positions 1 and 6. M3 appears in positions 2 and 4. Both appear exactly twice."
  },
  {
    id: "mem-03",
    category: "Working memory",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "Row B is Row A in reverse order. Row A is K L 7 Q 2. Which position in Row B contains Row A's middle item?",
    visual: {
      kind: "memory",
      rows: ["Row A: K  L  7  Q  2", "Row B: 2  Q  7  L  K"]
    },
    options: [
      { id: "A", label: "Position 1" },
      { id: "B", label: "Position 2" },
      { id: "C", label: "Position 3" },
      { id: "D", label: "Position 5" }
    ],
    correctOptionId: "C",
    explanation:
      "The middle item in Row A is 7. In the reversed row, 7 remains in the middle position, position 3."
  },
  {
    id: "mem-04",
    category: "Working memory",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "Start with R - 6 - T - 4 - M - 9. Move each letter one step forward alphabetically, then place the numbers afterward in reverse order. What is the result?",
    visual: {
      kind: "memory",
      rows: ["R  6  T  4  M  9"]
    },
    options: [
      { id: "A", label: "S U N 9 4 6" },
      { id: "B", label: "S U N 6 4 9" },
      { id: "C", label: "Q S L 9 4 6" },
      { id: "D", label: "S T N 9 6 4" }
    ],
    correctOptionId: "A",
    explanation:
      "R, T, and M become S, U, and N. The numbers 6, 4, 9 in reverse order are 9, 4, 6."
  },
  {
    id: "mem-05",
    category: "Working memory",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "In the grid, which object is diagonally opposite the teal circle?",
    visual: {
      kind: "matrix",
      columns: 3,
      cells: [
        { shape: "circle", fill: "teal" },
        { shape: "square", fill: "gold" },
        { shape: "triangle", fill: "coral" },
        { shape: "diamond", fill: "plum" },
        { shape: "plus", fill: "slate" },
        { shape: "star", fill: "teal" },
        { shape: "square", fill: "coral" },
        { shape: "triangle", fill: "plum" },
        { shape: "hexagon", fill: "gold" }
      ]
    },
    options: [
      { id: "A", label: "Gold hexagon", visual: { shape: "hexagon", fill: "gold" } },
      { id: "B", label: "Coral triangle", visual: { shape: "triangle", fill: "coral" } },
      { id: "C", label: "Plum plus", visual: { shape: "plus", fill: "plum" } },
      { id: "D", label: "Gold square", visual: { shape: "square", fill: "gold" } }
    ],
    correctOptionId: "A",
    explanation:
      "The teal circle is in the top-left cell. Its diagonal opposite is the bottom-right cell, which contains a gold hexagon."
  },
  {
    id: "time-01",
    category: "Timed problem solving",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "If 3 notebooks cost $7.50, how much do 8 notebooks cost at the same rate?",
    options: [
      { id: "A", label: "$18.00" },
      { id: "B", label: "$20.00" },
      { id: "C", label: "$22.50" },
      { id: "D", label: "$24.00" }
    ],
    correctOptionId: "B",
    explanation:
      "Each notebook costs $7.50 / 3 = $2.50. Eight notebooks cost 8 x $2.50 = $20.00."
  },
  {
    id: "time-02",
    category: "Timed problem solving",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "A clock loses 2 minutes every 30 minutes. After 5 hours of real time, how much time will the clock show has passed?",
    options: [
      { id: "A", label: "4 hours 20 minutes" },
      { id: "B", label: "4 hours 40 minutes" },
      { id: "C", label: "4 hours 50 minutes" },
      { id: "D", label: "5 hours 20 minutes" }
    ],
    correctOptionId: "B",
    explanation:
      "Five hours contains ten 30-minute periods. The clock loses 10 x 2 = 20 minutes, so it shows 4 hours 40 minutes."
  },
  {
    id: "time-03",
    category: "Timed problem solving",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "A cyclist rides 60 km/h for 15 minutes and 90 km/h for 20 minutes. What total distance is covered?",
    options: [
      { id: "A", label: "35 km" },
      { id: "B", label: "40 km" },
      { id: "C", label: "45 km" },
      { id: "D", label: "50 km" }
    ],
    correctOptionId: "C",
    explanation:
      "At 60 km/h for 15 minutes, the cyclist covers 15 km. At 90 km/h for 20 minutes, the cyclist covers 30 km. Total: 45 km."
  },
  {
    id: "time-04",
    category: "Timed problem solving",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "Forty percent of a number plus 18 equals 50. What is the number?",
    options: [
      { id: "A", label: "70" },
      { id: "B", label: "75" },
      { id: "C", label: "80" },
      { id: "D", label: "85" }
    ],
    correctOptionId: "C",
    explanation:
      "Subtract 18 from 50 to get 32. If 40% of the number is 32, then the number is 32 / 0.4 = 80."
  },
  {
    id: "time-05",
    category: "Timed problem solving",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "A three-digit code has digits that sum to 13. The tens digit is twice the hundreds digit. The units digit is one more than the hundreds digit. What is the code?",
    options: [
      { id: "A", label: "246" },
      { id: "B", label: "364" },
      { id: "C", label: "428" },
      { id: "D", label: "573" }
    ],
    correctOptionId: "B",
    explanation:
      "Let the hundreds digit be h. Then the tens digit is 2h and the units digit is h + 1. The sum is h + 2h + h + 1 = 13, so 4h = 12 and h = 3. The code is 364."
  }
];
