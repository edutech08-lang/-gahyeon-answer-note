import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { Subject } from "@/types";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { imageBase64, subject, problemCount } = await req.json() as {
      imageBase64: string;
      subject: Subject;
      problemCount: number;
    };

    const subjectGuide: Record<Subject, string> = {
      국어: "중학교 국어 (문학, 독서, 문법, 화법과 작문)",
      영어: "중학교 영어 (문법, 독해, 어휘, 회화)",
      수학: "중학교 수학 (대수, 기하, 통계, 함수)",
      과학: "중학교 과학 (물리, 화학, 생물, 지구과학)",
      역사: "중학교 역사 (한국사, 세계사)",
    };

    const prompt = `당신은 중학교 ${subjectGuide[subject]} 전문 교사입니다.
업로드된 문제 사진을 분석하여 아래 JSON 형식으로 정확히 응답하세요.

{
  "topicTitle": "문제의 핵심 주제 (예: 이차방정식의 풀이)",
  "topicDescription": "주제에 대한 설명 2~3문장",
  "relatedConcepts": ["관련 개념1", "관련 개념2", "관련 개념3", "관련 개념4", "관련 개념5"],
  "unitSummary": "해당 단원의 핵심 개념 요약 (3~5문장, 중요 개념 위주로 상세하게)",
  "similarProblems": [
    {
      "number": 1,
      "question": "유사 문제 (업로드 문제와 동일 유형, 다른 내용)",
      "options": ["①선택지1", "②선택지2", "③선택지3", "④선택지4", "⑤선택지5"],
      "answer": "정답 (객관식이면 번호, 주관식이면 답)",
      "explanation": "풀이 과정 및 해설"
    }
  ],
  "blankProblems": [
    {
      "number": 1,
      "sentence": "____은(는) 이러이러한 특징을 가진다.",
      "blank": "빈칸에 들어갈 단어나 구절",
      "answer": "정답"
    }
  ]
}

규칙:
- similarProblems는 정확히 ${problemCount}개 생성 (업로드된 문제와 유사한 유형, 다른 내용)
- blankProblems는 정확히 10개 생성 (해당 단원 핵심 개념 위주)
- 객관식 문제는 options 배열 포함, 주관식은 options 생략
- 반드시 유효한 JSON만 응답 (마크다운 코드블록 없이)`;

    const response = await client.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            {
              type: "image_url",
              image_url: { url: `data:image/jpeg;base64,${imageBase64}`, detail: "high" },
            },
          ],
        },
      ],
      max_tokens: 4000,
    });

    const raw = response.choices[0].message.content ?? "{}";
    const cleaned = raw.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const data = JSON.parse(cleaned);

    return NextResponse.json({ success: true, subject, ...data });
  } catch (err) {
    console.error("API error:", err);
    return NextResponse.json({ success: false, error: "분석 중 오류가 발생했습니다." }, { status: 500 });
  }
}
