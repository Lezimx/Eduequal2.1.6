
import { Question, Career, VideoRecommendation } from './types';

export const VIDEO_DB: Record<string, VideoRecommendation[]> = {
  remembering: [
    { id: "x27K0jApjXo", t: "พื้นฐานความจำ & สูตรนิยาม" },
    { id: "1mwpIsRhe1Y", t: "ทบทวนสูตรตรีโกณพื้นฐาน" }
  ],
  understanding: [
    { id: "FlXbSxoME44", t: "ความเข้าใจวงกลมหนึ่งหน่วย" },
    { id: "uPJpuxiuSPE", t: "เจาะลึกฟังก์ชันตรีโกณ" }
  ],
  applying: [
    { id: "xyw4t4wk-Oo", t: "การประยุกต์ใช้ในโจทย์ปัญหา" },
    { id: "RBd1Oui-k1M", t: "โจทย์ประยุกต์ตรีโกณมิติ" }
  ],
  analyzing: [
    { id: "D4ku-zpoEFQ", t: "การวิเคราะห์กราฟตรีโกณ" },
    { id: "cJMibA2Tbhs", t: "วิเคราะห์สมการที่ซับซ้อน" }
  ]
};

export const TOPIC_VIDEO_DB: Record<string, VideoRecommendation[]> = {
  "Inverse Trigonometric Functions": [
    { id: "5p3qW9u_66M", t: "ติวเข้ม Inverse Trig (ArcSin, ArcCos, ArcTan)" }
  ],
  "Law of Sines & Cosines": [
    { id: "RBd1Oui-k1M", t: "กฎของไซน์และคอสโซน์ (โจทย์สามเหลี่ยม)" }
  ],
  "Advanced Identities": [
    { id: "1mwpIsRhe1Y", t: "เอกลักษณ์ตรีโกณมิติ (สูตรผลบวก/ผลต่าง)" }
  ],
  "Trigonometry in Calculus": [
    { id: "FidX3G_8rD0", t: "แคลคูลัสของฟังก์ชันตรีโกณมิติ" }
  ],
  "Complex Numbers & Trig": [
    { id: "6v2vC6Y-eG8", t: "จำนวนเชิงซ้อนในรูปเชิงขั้ว" }
  ],
  "Vectors & Trig Geometry": [
    { id: "6f5_I1fG-y4", t: "เวกเตอร์และมุมระหว่างเวกเตอร์" }
  ]
};

export const STATIC_QUESTION_DB: Question[] = [
  // --- Advanced Identities ---
  { topic: "Advanced Identities", latex: "ค่าของ $\\sin^2 \\theta + \\cos^2 \\theta$ เท่ากับเท่าใด?", correct: "1", distractors: ["0", "-1", "2"], expl: "นี่คือเอกลักษณ์พื้นฐานของตรีโกณมิติ (Pythagorean Identity) ซึ่งมีค่าเท่ากับ 1 เสมอสำหรับทุกค่ามุม", difficulty: -1.5, bloom: 'Remembering' },
  { topic: "Advanced Identities", latex: "สูตรมุมสองเท่าของ $\\sin 2\\theta$ คือข้อใด?", correct: "$2 \\sin \\theta \\cos \\theta$", distractors: ["$\\sin \\theta \\cos \\theta$", "$\\cos 2\\theta$", "$\\tan \\theta$"], expl: "จากสูตรผลบวกมุม $\\sin(A+B) = \\sin A \\cos B + \\cos A \\sin B$ เมื่อ $A=B=\\theta$ จะได้ $2 \\sin \\theta \\cos \\theta$", difficulty: -0.5, bloom: 'Understanding' },
  { topic: "Advanced Identities", latex: "$\\cos 2\\theta$ เขียนในรูปของ $\\sin \\theta$ ได้ตรงกับข้อใด?", correct: "$1 - 2 \\sin^2 \\theta$", distractors: ["$1 + 2 \\sin^2 \\theta$", "$2 \\sin^2 \\theta - 1$", "$\\sin^2 \\theta - 1$"], expl: "ใช้เอกลักษณ์ $\\cos 2\\theta = \\cos^2 \\theta - \\sin^2 \\theta$ แล้วแทน $\\cos^2 \\theta$ ด้วย $1 - \\sin^2 \\theta$", difficulty: 0.5, bloom: 'Applying' },
  { topic: "Advanced Identities", latex: "สูตรของ $\\tan(A + B)$ คือข้อใด?", correct: "$\\frac{\\tan A + \\tan B}{1 - \\tan A \\tan B}$", distractors: ["$\\tan A + \\tan B$", "$\\tan A - \\tan B$", "$1 + \\tan A \\tan B$"], expl: "เป็นสูตรพื้นฐานสำหรับการหาค่า tangent ของผลบวกมุมสองมุม", difficulty: 1.0, bloom: 'Understanding' },
  { topic: "Advanced Identities", latex: "ค่าของ $\\sec^2 \\theta - \\tan^2 \\theta$ มีค่าเท่ากับข้อใด?", correct: "1", distractors: ["0", "-1", "$\\cos^2 \\theta$"], expl: "มาจากเอกลักษณ์ $1 + \\tan^2 \\theta = \\sec^2 \\theta$ เมื่อย้ายข้างจะได้ค่าเท่ากับ 1", difficulty: -1.0, bloom: 'Remembering' },

  // --- Inverse Trigonometric Functions ---
  { topic: "Inverse Trigonometric Functions", latex: "ค่าของ $\\arcsin(\\frac{1}{2})$ ในหน่วยองศาคือเท่าใด?", correct: "30°", distractors: ["45°", "60°", "90°"], expl: "เนื่องจาก $\\sin 30^\\circ = \\frac{1}{2}$ ดังนั้นฟังก์ชันผกผันจึงให้ค่ามุมเป็น 30 องศา", difficulty: -1.2, bloom: 'Remembering' },
  { topic: "Inverse Trigonometric Functions", latex: "ค่าของ $\\arccos(0)$ เท่ากับกี่องศา?", correct: "90°", distractors: ["0°", "180°", "45°"], expl: "มุมที่ให้ค่า cosine เป็น 0 บนวงกลมหนึ่งหน่วยคือ 90 องศา", difficulty: -0.8, bloom: 'Remembering' },
  { topic: "Inverse Trigonometric Functions", latex: "ค่าของ $\\arctan(1)$ คือกี่องศา?", correct: "45°", distractors: ["30°", "60°", "0°"], expl: "มุมที่มีค่า tangent (sin/cos) เท่ากับ 1 คือมุม 45 องศา", difficulty: -0.5, bloom: 'Remembering' },
  { topic: "Inverse Trigonometric Functions", latex: "สมบัติข้อใดถูกต้องสำหรับ $\\sin(\\arcsin x)$?", correct: "$x$", distractors: ["1", "0", "$\\frac{1}{x}$"], expl: "ฟังก์ชันผกผันกระทำกับฟังก์ชันเดิมจะหักล้างกันและได้ค่าตัวแปรเดิมออกมา", difficulty: -0.2, bloom: 'Understanding' },

  // --- Trigonometry in Calculus ---
  { topic: "Trigonometry in Calculus", latex: "อนุพันธ์ของ $\\sin x$ เทียบกับ $x$ คือข้อใด?", correct: "$\\cos x$", distractors: ["$-\\cos x$", "$\\sin x$", "$-\\sin x$"], expl: "ตามกฎพื้นฐานของแคลคูลัส $\\frac{d}{dx}(\\sin x) = \\cos x$", difficulty: 0.1, bloom: 'Applying' },
  { topic: "Trigonometry in Calculus", latex: "ผลลัพธ์ของ $\\frac{d}{dx}(\\cos x)$ คือข้อใด?", correct: "$-\\sin x$", distractors: ["$\\sin x$", "$\\cos x$", "$-\\cos x$"], expl: "อนุพันธ์ของ cosine จะได้ค่า sine ที่ติดเครื่องหมายลบเสมอ", difficulty: 0.2, bloom: 'Applying' },
  { topic: "Trigonometry in Calculus", latex: "การอินทิเกรต $\\int \\cos x \\, dx$ ได้ผลลัพธ์คือข้อใด?", correct: "$\\sin x + C$", distractors: ["$-\\sin x + C$", "$\\cos x + C$", "$\\tan x + C$"], expl: "การอินทิเกรตคือกระบวนการย้อนกลับของอนุพันธ์", difficulty: 0.5, bloom: 'Applying' },

  // --- Law of Sines & Cosines ---
  { topic: "Law of Sines & Cosines", latex: "จากกฎของไซน์ อัตราส่วน $\\frac{a}{\\sin A}$ เท่ากับข้อใด?", correct: "$\\frac{b}{\\sin B}$", distractors: ["$\\frac{b}{\\cos B}$", "$\\frac{c}{\\cos C}$", "$\\frac{a}{\\cos A}$"], expl: "กฎของไซน์ระบุว่าอัตราส่วนความยาวด้านต่อค่า sine ของมุมตรงข้ามจะคงที่เสมอ", difficulty: 0.0, bloom: 'Understanding' },
  { topic: "Law of Sines & Cosines", latex: "สูตรกฎของคอสโซน์สำหรับหาด้าน $a$ คือข้อใด?", correct: "$a^2 = b^2 + c^2 - 2bc \\cos A$", distractors: ["$a^2 = b^2 + c^2 + 2bc \\cos A$", "$a^2 = b^2 - c^2 - 2bc \\cos A$", "$a = b + c - \\cos A$"], expl: "กฎของคอสโซน์ใช้หาด้านที่สามเมื่อทราบสองด้านและมุมระหว่างด้านนั้น", difficulty: 0.8, bloom: 'Applying' },

  // --- Complex Numbers & Trig ---
  { topic: "Complex Numbers & Trig", latex: "ค่าของ $i^2$ มีค่าเท่ากับเท่าใด?", correct: "-1", distractors: ["1", "0", "$i$"], expl: "นิยามของหน่วยจินตภาพ $i$ คือจำนวนที่ยกกำลังสองแล้วได้ -1", difficulty: -2.0, bloom: 'Remembering' },
  { topic: "Complex Numbers & Trig", latex: "จำนวนเชิงซ้อน $1 + i$ เขียนในรูปเชิงขั้วได้ตรงกับข้อใด?", correct: "$\\sqrt{2}(\\cos 45^\\circ + i \\sin 45^\\circ)$", distractors: ["$2(\\cos 45^\\circ + i \\sin 45^\\circ)$", "$\\sqrt{2}(\\cos 30^\\circ + i \\sin 30^\\circ)$", "$1(\\cos 90^\\circ + i \\sin 90^\\circ)$"], expl: "คำนวณระยะ $r = \\sqrt{1^2+1^2} = \\sqrt{2}$ และมุม $\\theta$ จาก $\\tan \\theta = \\frac{1}{1}$", difficulty: 1.2, bloom: 'Applying' },

  // --- Vectors & Trig Geometry ---
  { topic: "Vectors & Trig Geometry", latex: "ถ้าเวกเตอร์ $\\mathbf{u}$ และ $\\mathbf{v}$ ตั้งฉากกัน แล้ว $\\mathbf{u} \\cdot \\mathbf{v}$ มีค่าเท่าใด?", correct: "0", distractors: ["1", "-1", "$|\\mathbf{u}||\\mathbf{v}|$"], expl: "เพราะมุมระหว่างกันคือ 90 องศา และ $\\cos 90^\\circ = 0$", difficulty: -0.5, bloom: 'Remembering' }
];

export const CAREER_DB: Career[] = [
  {
    title: "Data Scientist",
    description: "นักวิทยาศาสตร์ข้อมูล รายได้สูง 35k-100k",
    income: "35,000 - 100,000 THB",
    roadmap: "วิทย์-คณิต → สถิติ/คอมฯ → Data Analyst",
    emoji: "💻",
    color: "bg-indigo-900"
  },
  {
    title: "Doctor",
    description: "แพทย์ผู้เชี่ยวชาญ รายได้มั่นคง 40k-150k",
    income: "40,000 - 150,000 THB",
    roadmap: "สายวิทย์ → แพทยศาสตร์ (6ปี) → Intern",
    emoji: "🩺",
    color: "bg-green-700"
  },
  {
    title: "Civil Engineer",
    description: "วิศวกรโยธา ผู้ออกแบบและควบคุมการก่อสร้าง 25k-80k",
    income: "25,000 - 80,000 THB",
    roadmap: "สายวิทย์ → วิศวกรรมศาสตร์ → ใบประกอบวิชาชีพ",
    emoji: "🏗️",
    color: "bg-orange-700"
  }
];

export const UTILS = {
  shuffle: <T,>(arr: T[]): T[] => {
    const newArr = [...arr];
    for (let i = newArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
  }
};
