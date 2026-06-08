import { difficultyPoints, type Question } from "../types";

export const testTwoQuestions: Question[] = [
  {
    id: "t2-pat-01",
    category: "Pattern recognition",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "The sequence cycles through shape and color together. Which picture belongs in the blank?",
    visual: {
      kind: "sequence",
      cells: [
        { shape: "diamond", fill: "gold" },
        { shape: "circle", fill: "coral" },
        { shape: "square", fill: "plum" },
        { shape: "diamond", fill: "gold" },
        { shape: "circle", fill: "coral" },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Plum square", visual: { shape: "square", fill: "plum" } },
      { id: "B", label: "Gold diamond", visual: { shape: "diamond", fill: "gold" } },
      { id: "C", label: "Coral circle", visual: { shape: "circle", fill: "coral" } },
      { id: "D", label: "Teal triangle", visual: { shape: "triangle", fill: "teal" } }
    ],
    correctOptionId: "A",
    explanation: "The repeating cycle is gold diamond, coral circle, plum square. The missing sixth item is the plum square."
  },
  {
    id: "t2-pat-02",
    category: "Pattern recognition",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "The shape alternates every step while the count rises by two. What comes next?",
    visual: {
      kind: "sequence",
      cells: [
        { shape: "star", fill: "teal", count: 1 },
        { shape: "circle", fill: "gold", count: 3 },
        { shape: "star", fill: "teal", count: 5 },
        { shape: "circle", fill: "gold", count: 7 },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Seven teal stars", visual: { shape: "star", fill: "teal", count: 7 } },
      { id: "B", label: "Nine teal stars", visual: { shape: "star", fill: "teal", count: 9 } },
      { id: "C", label: "Nine gold circles", visual: { shape: "circle", fill: "gold", count: 9 } },
      { id: "D", label: "Five gold circles", visual: { shape: "circle", fill: "gold", count: 5 } }
    ],
    correctOptionId: "B",
    explanation: "The counts are 1, 3, 5, 7, so the next count is 9. The shape alternates back to teal stars."
  },
  {
    id: "t2-pat-03",
    category: "Pattern recognition",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "The arrow turns one step clockwise each time, and the color alternates. Which picture comes next?",
    visual: {
      kind: "sequence",
      cells: [
        { shape: "arrow", fill: "slate", rotation: 0 },
        { shape: "arrow", fill: "coral", rotation: 90 },
        { shape: "arrow", fill: "slate", rotation: 180 },
        { shape: "arrow", fill: "coral", rotation: 270 },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Slate arrow pointing up", visual: { shape: "arrow", fill: "slate", rotation: 0 } },
      { id: "B", label: "Coral arrow pointing up", visual: { shape: "arrow", fill: "coral", rotation: 0 } },
      { id: "C", label: "Slate arrow pointing right", visual: { shape: "arrow", fill: "slate", rotation: 90 } },
      { id: "D", label: "Coral arrow pointing left", visual: { shape: "arrow", fill: "coral", rotation: 270 } }
    ],
    correctOptionId: "A",
    explanation: "After left, the arrow turns back to up. The colors alternate coral then slate, so the answer is a slate up arrow."
  },
  {
    id: "t2-pat-04",
    category: "Pattern recognition",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "Continue the pattern: M2, N4, P7, S11, W16, ?",
    options: [
      { id: "A", label: "A22" },
      { id: "B", label: "B21" },
      { id: "C", label: "B22" },
      { id: "D", label: "C22" }
    ],
    correctOptionId: "C",
    explanation: "Letter jumps are +1, +2, +3, +4, then +5: W wraps to B. Number jumps are +2, +3, +4, +5, then +6: 16 becomes 22."
  },
  {
    id: "t2-pat-05",
    category: "Pattern recognition",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "The terms pair a letter jump with a doubled number: B3, D6, G12, K24, P48, ?",
    options: [
      { id: "A", label: "U96" },
      { id: "B", label: "V96" },
      { id: "C", label: "V84" },
      { id: "D", label: "W96" }
    ],
    correctOptionId: "B",
    explanation: "Letter jumps are +2, +3, +4, +5, so the next jump is +6: P to V. The number doubles from 48 to 96."
  },
  {
    id: "t2-mat-01",
    category: "Matrix reasoning",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "Rows determine color and columns determine shape. Which picture completes the matrix?",
    visual: {
      kind: "matrix",
      columns: 3,
      cells: [
        { shape: "circle", fill: "teal" },
        { shape: "square", fill: "teal" },
        { shape: "triangle", fill: "teal" },
        { shape: "circle", fill: "gold" },
        { shape: "square", fill: "gold" },
        { shape: "triangle", fill: "gold" },
        { shape: "circle", fill: "coral" },
        { shape: "square", fill: "coral" },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Coral triangle", visual: { shape: "triangle", fill: "coral" } },
      { id: "B", label: "Gold triangle", visual: { shape: "triangle", fill: "gold" } },
      { id: "C", label: "Coral circle", visual: { shape: "circle", fill: "coral" } },
      { id: "D", label: "Teal square", visual: { shape: "square", fill: "teal" } }
    ],
    correctOptionId: "A",
    explanation: "The last row is coral and the last column is triangle, so the missing cell is a coral triangle."
  },
  {
    id: "t2-mat-02",
    category: "Matrix reasoning",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "In each row, the third cell combines the first two shapes. What completes the last row?",
    visual: {
      kind: "matrix",
      columns: 3,
      cells: [
        { shape: "circle", fill: "slate" },
        { shape: "triangle", fill: "gold" },
        { parts: [{ shape: "circle", fill: "slate" }, { shape: "triangle", fill: "gold" }] },
        { shape: "square", fill: "teal" },
        { shape: "diamond", fill: "coral" },
        { parts: [{ shape: "square", fill: "teal" }, { shape: "diamond", fill: "coral" }] },
        { shape: "plus", fill: "plum" },
        { shape: "star", fill: "gold" },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Plus then star", visual: { parts: [{ shape: "plus", fill: "plum" }, { shape: "star", fill: "gold" }] } },
      { id: "B", label: "Star then plus", visual: { parts: [{ shape: "star", fill: "gold" }, { shape: "plus", fill: "plum" }] } },
      { id: "C", label: "Plus then diamond", visual: { parts: [{ shape: "plus", fill: "plum" }, { shape: "diamond", fill: "coral" }] } },
      { id: "D", label: "Square then star", visual: { parts: [{ shape: "square", fill: "teal" }, { shape: "star", fill: "gold" }] } }
    ],
    correctOptionId: "A",
    explanation: "The third cell preserves the order of the first two cells. The last row combines plus then star."
  },
  {
    id: "t2-mat-03",
    category: "Matrix reasoning",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "Across each row, the count increases by one. Down each column, the color changes. What belongs in the blank?",
    visual: {
      kind: "matrix",
      columns: 3,
      cells: [
        { shape: "circle", fill: "teal", count: 1 },
        { shape: "circle", fill: "teal", count: 2 },
        { shape: "circle", fill: "teal", count: 3 },
        { shape: "circle", fill: "gold", count: 2 },
        { shape: "circle", fill: "gold", count: 3 },
        { shape: "circle", fill: "gold", count: 4 },
        { shape: "circle", fill: "plum", count: 3 },
        { shape: "circle", fill: "plum", count: 4 },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Four plum circles", visual: { shape: "circle", fill: "plum", count: 4 } },
      { id: "B", label: "Five plum circles", visual: { shape: "circle", fill: "plum", count: 5 } },
      { id: "C", label: "Five gold circles", visual: { shape: "circle", fill: "gold", count: 5 } },
      { id: "D", label: "Six plum circles", visual: { shape: "circle", fill: "plum", count: 6 } }
    ],
    correctOptionId: "B",
    explanation: "The final row is plum and counts move 3, 4, 5 across the row."
  },
  {
    id: "t2-mat-04",
    category: "Matrix reasoning",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "Each row moves the filled block one place to the right. Which mini-grid completes the pattern?",
    visual: {
      kind: "matrix",
      columns: 3,
      cells: [
        { miniGridColumns: 3, miniGrid: ["#", "", "", "", "", ""], fill: "teal" },
        { miniGridColumns: 3, miniGrid: ["", "#", "", "", "", ""], fill: "teal" },
        { miniGridColumns: 3, miniGrid: ["", "", "#", "", "", ""], fill: "teal" },
        { miniGridColumns: 3, miniGrid: ["", "", "", "#", "", ""], fill: "gold" },
        { miniGridColumns: 3, miniGrid: ["", "", "", "", "#", ""], fill: "gold" },
        { miniGridColumns: 3, miniGrid: ["", "", "", "", "", "#"], fill: "gold" },
        { miniGridColumns: 3, miniGrid: ["#", "", "", "", "", ""], fill: "coral" },
        { miniGridColumns: 3, miniGrid: ["", "#", "", "", "", ""], fill: "coral" },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Coral block in the top-right cell", visual: { miniGridColumns: 3, miniGrid: ["", "", "#", "", "", ""], fill: "coral" } },
      { id: "B", label: "Coral block in the lower-left cell", visual: { miniGridColumns: 3, miniGrid: ["", "", "", "#", "", ""], fill: "coral" } },
      { id: "C", label: "Gold block in the top-right cell", visual: { miniGridColumns: 3, miniGrid: ["", "", "#", "", "", ""], fill: "gold" } },
      { id: "D", label: "Coral block in the center-lower cell", visual: { miniGridColumns: 3, miniGrid: ["", "", "", "", "#", ""], fill: "coral" } }
    ],
    correctOptionId: "A",
    explanation: "The third row repeats the top-row position pattern but in coral, so the missing block is in the top-right cell."
  },
  {
    id: "t2-mat-05",
    category: "Matrix reasoning",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "Shape, color, and arrow direction each rotate through their own cycles. Which picture completes the matrix?",
    visual: {
      kind: "matrix",
      columns: 3,
      cells: [
        { shape: "arrow", fill: "teal", rotation: 0 },
        { shape: "arrow", fill: "gold", rotation: 90 },
        { shape: "arrow", fill: "coral", rotation: 180 },
        { shape: "arrow", fill: "gold", rotation: 90 },
        { shape: "arrow", fill: "coral", rotation: 180 },
        { shape: "arrow", fill: "teal", rotation: 270 },
        { shape: "arrow", fill: "coral", rotation: 180 },
        { shape: "arrow", fill: "teal", rotation: 270 },
        { missing: true }
      ]
    },
    options: [
      { id: "A", label: "Gold arrow pointing up", visual: { shape: "arrow", fill: "gold", rotation: 0 } },
      { id: "B", label: "Teal arrow pointing up", visual: { shape: "arrow", fill: "teal", rotation: 0 } },
      { id: "C", label: "Gold arrow pointing right", visual: { shape: "arrow", fill: "gold", rotation: 90 } },
      { id: "D", label: "Coral arrow pointing up", visual: { shape: "arrow", fill: "coral", rotation: 0 } }
    ],
    correctOptionId: "A",
    explanation: "Colors cycle diagonally teal, gold, coral. Direction advances one step across and down, wrapping to up in the lower-right cell."
  },
  {
    id: "t2-num-01",
    category: "Number sequences",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "What number comes next? 6, 10, 16, 24, 34, ?",
    options: [
      { id: "A", label: "42" },
      { id: "B", label: "44" },
      { id: "C", label: "46" },
      { id: "D", label: "48" }
    ],
    correctOptionId: "C",
    explanation: "The differences are +4, +6, +8, +10. The next difference is +12, so 34 + 12 = 46."
  },
  {
    id: "t2-num-02",
    category: "Number sequences",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "What number comes next? 1, 4, 10, 19, 31, 46, ?",
    options: [
      { id: "A", label: "61" },
      { id: "B", label: "64" },
      { id: "C", label: "66" },
      { id: "D", label: "69" }
    ],
    correctOptionId: "B",
    explanation: "The differences are +3, +6, +9, +12, +15. The next difference is +18, so the next term is 64."
  },
  {
    id: "t2-num-03",
    category: "Number sequences",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "What number comes next? 81, 72, 63, 54, 45, ?",
    options: [
      { id: "A", label: "34" },
      { id: "B", label: "35" },
      { id: "C", label: "36" },
      { id: "D", label: "39" }
    ],
    correctOptionId: "C",
    explanation: "Each term decreases by 9. After 45 comes 36."
  },
  {
    id: "t2-num-04",
    category: "Number sequences",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "What number comes next? 4, 9, 19, 39, 79, ?",
    options: [
      { id: "A", label: "149" },
      { id: "B", label: "157" },
      { id: "C", label: "159" },
      { id: "D", label: "161" }
    ],
    correctOptionId: "C",
    explanation: "Each term is doubled and then increased by 1: 4x2+1=9, 9x2+1=19. So 79x2+1=159."
  },
  {
    id: "t2-num-05",
    category: "Number sequences",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "What number comes next? 8, 11, 17, 29, 53, ?",
    options: [
      { id: "A", label: "89" },
      { id: "B", label: "95" },
      { id: "C", label: "101" },
      { id: "D", label: "107" }
    ],
    correctOptionId: "C",
    explanation: "The differences double: +3, +6, +12, +24. The next difference is +48, so 53 + 48 = 101."
  },
  {
    id: "t2-verb-01",
    category: "Verbal analogies",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "Astronomer is to telescope as biologist is to:",
    options: [
      { id: "A", label: "microscope" },
      { id: "B", label: "compass" },
      { id: "C", label: "novel" },
      { id: "D", label: "calculator" }
    ],
    correctOptionId: "A",
    explanation: "An astronomer often uses a telescope. A biologist often uses a microscope."
  },
  {
    id: "t2-verb-02",
    category: "Verbal analogies",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "Scarce is to abundant as rigid is to:",
    options: [
      { id: "A", label: "flexible" },
      { id: "B", label: "durable" },
      { id: "C", label: "narrow" },
      { id: "D", label: "careful" }
    ],
    correctOptionId: "A",
    explanation: "Scarce and abundant are opposites. Rigid and flexible are opposites."
  },
  {
    id: "t2-verb-03",
    category: "Verbal analogies",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "Chapter is to book as stanza is to:",
    options: [
      { id: "A", label: "poem" },
      { id: "B", label: "library" },
      { id: "C", label: "author" },
      { id: "D", label: "margin" }
    ],
    correctOptionId: "A",
    explanation: "A chapter is a section of a book. A stanza is a section of a poem."
  },
  {
    id: "t2-verb-04",
    category: "Verbal analogies",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "Elucidate is to confusion as insulate is to:",
    options: [
      { id: "A", label: "temperature change" },
      { id: "B", label: "light" },
      { id: "C", label: "precision" },
      { id: "D", label: "speed" }
    ],
    correctOptionId: "A",
    explanation: "To elucidate is to reduce confusion. To insulate is to reduce heat transfer or temperature change."
  },
  {
    id: "t2-verb-05",
    category: "Verbal analogies",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "Tacit is to explicit as provisional is to:",
    options: [
      { id: "A", label: "permanent" },
      { id: "B", label: "probable" },
      { id: "C", label: "practical" },
      { id: "D", label: "partial" }
    ],
    correctOptionId: "A",
    explanation: "Tacit means unstated, the opposite of explicit. Provisional means temporary, the opposite of permanent."
  },
  {
    id: "t2-logic-01",
    category: "Logical deduction",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "All members of the chess club also take mathematics. Lina is in the chess club. What must be true?",
    options: [
      { id: "A", label: "Lina takes mathematics" },
      { id: "B", label: "Lina teaches mathematics" },
      { id: "C", label: "Everyone in mathematics is in chess club" },
      { id: "D", label: "Lina is not in any other club" }
    ],
    correctOptionId: "A",
    explanation: "Chess club membership implies taking mathematics, so Lina must take mathematics."
  },
  {
    id: "t2-logic-02",
    category: "Logical deduction",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "Three boxes are labeled red, blue, and green. The red box is heavier than the blue box. The green box is lighter than the blue box. Which is heaviest?",
    options: [
      { id: "A", label: "Red" },
      { id: "B", label: "Blue" },
      { id: "C", label: "Green" },
      { id: "D", label: "Cannot be determined" }
    ],
    correctOptionId: "A",
    explanation: "Red is heavier than blue, and blue is heavier than green. Red is heaviest."
  },
  {
    id: "t2-logic-03",
    category: "Logical deduction",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "If a tile is striped, it is not round. If a tile is blue, it is striped. Which conclusion must be true?",
    options: [
      { id: "A", label: "Every blue tile is not round" },
      { id: "B", label: "Every non-round tile is blue" },
      { id: "C", label: "Every striped tile is blue" },
      { id: "D", label: "No round tile has a color" }
    ],
    correctOptionId: "A",
    explanation: "Blue implies striped, and striped implies not round. Therefore, blue implies not round."
  },
  {
    id: "t2-logic-04",
    category: "Logical deduction",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "Exactly two of the following statements are true. A: 'B is true.' B: 'C is false.' C: 'A is false.' Which statements are true?",
    options: [
      { id: "A", label: "A and B" },
      { id: "B", label: "A and C" },
      { id: "C", label: "B and C" },
      { id: "D", label: "No pair works" }
    ],
    correctOptionId: "A",
    explanation: "If A and B are true, then B is true and C is false, which makes C's statement false. Exactly two statements are true."
  },
  {
    id: "t2-logic-05",
    category: "Logical deduction",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "Five seats are in a row. Omar sits immediately left of Priya. Rene sits immediately right of Priya. Sam is not at either end. Tia sits left of Omar. Who must be in the middle seat?",
    options: [
      { id: "A", label: "Omar" },
      { id: "B", label: "Priya" },
      { id: "C", label: "Rene" },
      { id: "D", label: "Sam" }
    ],
    correctOptionId: "A",
    explanation: "Omar, Priya, and Rene must sit as a three-person block in that order. Sam cannot be at either end, so the only valid order is Tia, Sam, Omar, Priya, Rene. Omar is in the middle."
  },
  {
    id: "t2-spat-01",
    category: "Spatial reasoning",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "The arrow is turned one step clockwise. Which picture matches the result?",
    visual: {
      kind: "spatial",
      cells: [{ shape: "arrow", fill: "teal", rotation: 90 }]
    },
    options: [
      { id: "A", label: "Arrow pointing down", visual: { shape: "arrow", fill: "teal", rotation: 180 } },
      { id: "B", label: "Arrow pointing up", visual: { shape: "arrow", fill: "teal", rotation: 0 } },
      { id: "C", label: "Arrow pointing left", visual: { shape: "arrow", fill: "teal", rotation: 270 } },
      { id: "D", label: "Arrow pointing right", visual: { shape: "arrow", fill: "teal", rotation: 90 } }
    ],
    correctOptionId: "A",
    explanation: "The starting arrow points right. One clockwise turn makes it point down."
  },
  {
    id: "t2-spat-02",
    category: "Spatial reasoning",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "A diamond with a dot near the lower-left corner is mirrored across a vertical line. Which picture is the result?",
    visual: {
      kind: "spatial",
      cells: [{ shape: "diamond", fill: "gold", dot: "lower-left" }]
    },
    options: [
      { id: "A", label: "Dot lower-right", visual: { shape: "diamond", fill: "gold", dot: "lower-right" } },
      { id: "B", label: "Dot lower-left", visual: { shape: "diamond", fill: "gold", dot: "lower-left" } },
      { id: "C", label: "Dot upper-right", visual: { shape: "diamond", fill: "gold", dot: "upper-right" } },
      { id: "D", label: "Dot center", visual: { shape: "diamond", fill: "gold", dot: "center" } }
    ],
    correctOptionId: "A",
    explanation: "A vertical mirror swaps left and right while preserving top and bottom, so lower-left becomes lower-right."
  },
  {
    id: "t2-spat-03",
    category: "Spatial reasoning",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "On a cube, orange is opposite white, teal is opposite black, and purple is opposite gold. If teal is on the front, what color is on the back?",
    visual: {
      kind: "spatial",
      label: "Opposite face pairs",
      cells: [
        { parts: [{ shape: "square", fill: "coral" }, { shape: "square", fill: "white", accent: "slate" }] },
        { parts: [{ shape: "square", fill: "teal" }, { shape: "square", fill: "black" }] },
        { parts: [{ shape: "square", fill: "plum" }, { shape: "square", fill: "gold" }] }
      ]
    },
    options: [
      { id: "A", label: "Black", visual: { shape: "square", fill: "black" } },
      { id: "B", label: "White", visual: { shape: "square", fill: "white", accent: "slate" } },
      { id: "C", label: "Gold", visual: { shape: "square", fill: "gold" } },
      { id: "D", label: "Purple", visual: { shape: "square", fill: "plum" } }
    ],
    correctOptionId: "A",
    explanation: "The back face is opposite the front face. Teal is opposite black, so black is on the back."
  },
  {
    id: "t2-spat-04",
    category: "Spatial reasoning",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "The L-shape is turned halfway around, then mirrored across a horizontal line. Which picture is the final result?",
    visual: {
      kind: "spatial",
      label: "Transformation sequence",
      cells: [
        { shape: "lShape", fill: "plum", rotation: 0 },
        { shape: "turnHalf", fill: "gold", accent: "gold" },
        { shape: "mirrorHorizontal", fill: "coral", accent: "coral" }
      ]
    },
    options: [
      { id: "A", label: "L-shape in the right-facing position", visual: { shape: "lShape", fill: "plum", rotation: 90 } },
      { id: "B", label: "L-shape in the starting position", visual: { shape: "lShape", fill: "plum", rotation: 0 } },
      { id: "C", label: "L-shape in the upside-down position", visual: { shape: "lShape", fill: "plum", rotation: 180 } },
      { id: "D", label: "L-shape in the left-facing position", visual: { shape: "lShape", fill: "plum", rotation: 270 } }
    ],
    correctOptionId: "B",
    explanation: "A half turn changes the L-shape to its opposite orientation. The horizontal mirror returns it to the starting orientation."
  },
  {
    id: "t2-spat-05",
    category: "Spatial reasoning",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "The four-block figure is shifted and turned, but not stretched or broken. Which option preserves the same adjacency pattern?",
    visual: {
      kind: "spatial",
      label: "Original figure",
      cells: [{ miniGridColumns: 3, miniGrid: ["#", "#", "", "", "#", "#"], fill: "teal" }]
    },
    options: [
      { id: "A", label: "Same stepped four-block pattern", visual: { miniGridColumns: 2, miniGrid: ["#", "", "#", "#", "", "#"], fill: "teal" } },
      { id: "B", label: "Straight four-block line", visual: { miniGridColumns: 4, miniGrid: ["#", "#", "#", "#"], fill: "teal" } },
      { id: "C", label: "Separated diagonal blocks", visual: { miniGridColumns: 3, miniGrid: ["#", "", "#", "", "#", ""], fill: "teal" } },
      { id: "D", label: "Compact square", visual: { miniGridColumns: 2, miniGrid: ["#", "#", "#", "#"], fill: "teal" } }
    ],
    correctOptionId: "A",
    explanation: "The original is a stepped chain of four blocks. Rotation and shifting preserve which blocks touch, so the same stepped pattern is correct."
  },
  {
    id: "t2-mem-01",
    category: "Working memory",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "Study the sequence H4 - R2 - T9 - L5. Which pair is second?",
    visual: {
      kind: "memory",
      rows: ["H4  R2  T9  L5"]
    },
    options: [
      { id: "A", label: "H4" },
      { id: "B", label: "R2" },
      { id: "C", label: "T9" },
      { id: "D", label: "L5" }
    ],
    correctOptionId: "B",
    explanation: "Reading left to right, the second pair is R2."
  },
  {
    id: "t2-mem-02",
    category: "Working memory",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "In the stream B6, K1, D8, K1, B6, P3, which items appear exactly twice?",
    visual: {
      kind: "memory",
      rows: ["B6  K1  D8  K1  B6  P3"]
    },
    options: [
      { id: "A", label: "B6 and K1" },
      { id: "B", label: "D8 and P3" },
      { id: "C", label: "K1 only" },
      { id: "D", label: "B6 only" }
    ],
    correctOptionId: "A",
    explanation: "B6 appears in positions 1 and 5, and K1 appears in positions 2 and 4. Both appear exactly twice."
  },
  {
    id: "t2-mem-03",
    category: "Working memory",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "Row B is Row A shifted two places to the right. Row A is Q 3 L 8 P. Which item is first in Row B?",
    visual: {
      kind: "memory",
      rows: ["Row A: Q  3  L  8  P", "Shift right by two places"]
    },
    options: [
      { id: "A", label: "8" },
      { id: "B", label: "P" },
      { id: "C", label: "Q" },
      { id: "D", label: "L" }
    ],
    correctOptionId: "A",
    explanation: "Shifting Q 3 L 8 P two places right gives 8 P Q 3 L. The first item is 8."
  },
  {
    id: "t2-mem-04",
    category: "Working memory",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "Start with C - 7 - H - 2 - R - 5. Move each letter two steps forward, then list the numbers from smallest to largest. What is the result?",
    visual: {
      kind: "memory",
      rows: ["C  7  H  2  R  5"]
    },
    options: [
      { id: "A", label: "E J T 2 5 7" },
      { id: "B", label: "D I S 2 5 7" },
      { id: "C", label: "E J T 7 5 2" },
      { id: "D", label: "F K U 2 5 7" }
    ],
    correctOptionId: "A",
    explanation: "C, H, R become E, J, T. The numbers 7, 2, 5 in ascending order are 2, 5, 7."
  },
  {
    id: "t2-mem-05",
    category: "Working memory",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "In the grid, which object is directly above the plum diamond?",
    visual: {
      kind: "matrix",
      columns: 3,
      cells: [
        { shape: "circle", fill: "gold" },
        { shape: "star", fill: "teal" },
        { shape: "square", fill: "coral" },
        { shape: "triangle", fill: "slate" },
        { shape: "plus", fill: "gold" },
        { shape: "hexagon", fill: "teal" },
        { shape: "circle", fill: "coral" },
        { shape: "diamond", fill: "plum" },
        { shape: "square", fill: "gold" }
      ]
    },
    options: [
      { id: "A", label: "Gold plus", visual: { shape: "plus", fill: "gold" } },
      { id: "B", label: "Teal star", visual: { shape: "star", fill: "teal" } },
      { id: "C", label: "Gold circle", visual: { shape: "circle", fill: "gold" } },
      { id: "D", label: "Teal hexagon", visual: { shape: "hexagon", fill: "teal" } }
    ],
    correctOptionId: "A",
    explanation: "The plum diamond is in the bottom-middle cell. The object directly above it is the gold plus."
  },
  {
    id: "t2-time-01",
    category: "Timed problem solving",
    difficulty: "easy",
    points: difficultyPoints.easy,
    text: "If 5 pens cost $8.75, how much do 12 pens cost at the same rate?",
    options: [
      { id: "A", label: "$18.50" },
      { id: "B", label: "$20.00" },
      { id: "C", label: "$21.00" },
      { id: "D", label: "$24.50" }
    ],
    correctOptionId: "C",
    explanation: "Each pen costs $8.75 / 5 = $1.75. Twelve pens cost 12 x $1.75 = $21.00."
  },
  {
    id: "t2-time-02",
    category: "Timed problem solving",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "A train travels 45 km in 30 minutes. At the same speed, how far does it travel in 80 minutes?",
    options: [
      { id: "A", label: "100 km" },
      { id: "B", label: "110 km" },
      { id: "C", label: "120 km" },
      { id: "D", label: "135 km" }
    ],
    correctOptionId: "C",
    explanation: "The train travels 90 km per hour. Eighty minutes is 4/3 hours, so the distance is 90 x 4/3 = 120 km."
  },
  {
    id: "t2-time-03",
    category: "Timed problem solving",
    difficulty: "medium",
    points: difficultyPoints.medium,
    text: "A number is increased by 25%, then decreased by 20%. Compared with the original, what is the final value?",
    options: [
      { id: "A", label: "5% lower" },
      { id: "B", label: "The same" },
      { id: "C", label: "5% higher" },
      { id: "D", label: "10% higher" }
    ],
    correctOptionId: "B",
    explanation: "Multiplying by 1.25 and then by 0.80 gives 1.00, so the final value is the same as the original."
  },
  {
    id: "t2-time-04",
    category: "Timed problem solving",
    difficulty: "hard",
    points: difficultyPoints.hard,
    text: "A rectangle has perimeter 54 cm. Its length is 6 cm more than its width. What is the width?",
    options: [
      { id: "A", label: "9 cm" },
      { id: "B", label: "10.5 cm" },
      { id: "C", label: "12 cm" },
      { id: "D", label: "15 cm" }
    ],
    correctOptionId: "B",
    explanation: "Let width be w and length be w + 6. Then 2w + 2(w + 6) = 54, so 4w + 12 = 54 and w = 10.5."
  },
  {
    id: "t2-time-05",
    category: "Timed problem solving",
    difficulty: "very hard",
    points: difficultyPoints["very hard"],
    text: "A two-digit number has digits that sum to 11. Reversing the digits makes a number 27 greater. What is the original number?",
    options: [
      { id: "A", label: "38" },
      { id: "B", label: "47" },
      { id: "C", label: "56" },
      { id: "D", label: "65" }
    ],
    correctOptionId: "B",
    explanation: "Let the original number be 10a + b. The reversed number is 10b + a, and 10b + a = 10a + b + 27. This gives b - a = 3. With a + b = 11, the digits are 4 and 7, so the original number is 47."
  }
];
