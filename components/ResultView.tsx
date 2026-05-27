"use client";

import { useState } from "react";
import { AnalysisResult } from "@/types";

interface Props {
  result: AnalysisResult;
  onReset: () => void;
}

const SUBJECT_ACCENT: Record<string, string> = {
  국어: "text-red-400 border-red-800",
  영어: "text-orange-400 border-orange-800",
  수학: "text-yellow-400 border-yellow-800",
  과학: "text-green-400 border-green-800",
  역사: "text-blue-400 border-blue-800",
};

export default function ResultView({ result, onReset }: Props) {
  const [revealedBlanks, setRevealedBlanks] = useState<Set<number>>(new Set());
  const [revealedAnswers, setRevealedAnswers] = useState<Set<number>>(new Set());

  const accent = SUBJECT_ACCENT[result.subject] ?? SUBJECT_ACCENT["국어"];

  const toggleBlank = (i: number) =>
    setRevealedBlanks((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  const toggleAnswer = (i: number) =>
    setRevealedAnswers((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  return (
    <div className="w-full space-y-6 pb-10">
      {/* 주제 분석 */}
      <div className={`rounded-lg border bg-neutral-900 p-5 ${accent}`}>
        <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-1">
          주제 분석 · {result.subject}
        </p>
        <h2 className="text-xl font-bold text-white mb-3">{result.topicTitle}</h2>
        <p className="text-neutral-300 leading-relaxed text-sm">{result.topicDescription}</p>
      </div>

      {/* 관련 개념 */}
      <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-5">
        <h3 className="text-base font-semibold text-neutral-300 mb-3">💡 관련 개념</h3>
        <div className="flex flex-wrap gap-2">
          {result.relatedConcepts.map((concept, i) => (
            <span
              key={i}
              className="px-3 py-1 rounded-full border border-neutral-700 bg-neutral-800 text-neutral-300 text-sm font-medium"
            >
              #{concept}
            </span>
          ))}
        </div>
      </div>

      {/* 단원 핵심 개념 요약 */}
      <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-5">
        <h3 className="text-base font-semibold text-neutral-300 mb-3">📖 단원 핵심 개념 요약</h3>
        <p className="text-neutral-400 leading-relaxed whitespace-pre-line text-sm">
          {result.unitSummary}
        </p>
      </div>

      {/* 유사 문제 */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-base font-semibold text-neutral-300">✏️ 유사 문제</h3>
          <span className="px-2.5 py-0.5 rounded-full bg-blue-900 text-blue-300 text-sm font-semibold">
            {result.similarProblems.length}개
          </span>
        </div>
        <div className="space-y-3">
          {result.similarProblems.map((p, i) => (
            <div key={i} className="rounded-lg border border-neutral-800 bg-neutral-900 p-4">
              <div className="flex items-start gap-3 mb-3">
                <span className="bg-neutral-700 text-neutral-200 font-bold text-sm w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0">
                  {p.number}
                </span>
                <p className="text-neutral-200 leading-relaxed text-sm">{p.question}</p>
              </div>
              {p.options && p.options.length > 0 && (
                <div className="ml-10 mb-3 space-y-1">
                  {p.options.map((opt, oi) => (
                    <div key={oi} className="text-neutral-400 text-sm bg-neutral-800 rounded px-3 py-1.5">
                      {opt}
                    </div>
                  ))}
                </div>
              )}
              <button
                onClick={() => toggleAnswer(i)}
                className="ml-10 mt-1 px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-300 hover:text-white font-medium rounded text-sm transition-colors"
              >
                {revealedAnswers.has(i) ? "정답 숨기기" : "정답 확인"}
              </button>
              {revealedAnswers.has(i) && (
                <div className="ml-10 mt-3 bg-neutral-800 rounded-lg p-3 border border-neutral-700">
                  <p className="font-semibold text-green-400 mb-1 text-sm">✅ 정답: {p.answer}</p>
                  <p className="text-neutral-400 text-sm leading-relaxed">{p.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 빈칸 채우기 */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <h3 className="text-base font-semibold text-neutral-300">📝 빈칸 채우기</h3>
          <span className="px-2.5 py-0.5 rounded-full bg-green-900 text-green-300 text-sm font-semibold">10개</span>
        </div>
        <div className="space-y-2">
          {result.blankProblems.map((p, i) => (
            <div key={i} className="rounded-lg border border-neutral-800 bg-neutral-900 p-3 flex items-center gap-3">
              <span className="text-neutral-600 font-semibold text-sm w-6 flex-shrink-0">{p.number}.</span>
              <p className="flex-1 text-neutral-300 text-sm leading-relaxed">{p.sentence}</p>
              <button
                onClick={() => toggleBlank(i)}
                className="flex-shrink-0 px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-neutral-400 hover:text-white rounded text-sm transition-colors"
              >
                {revealedBlanks.has(i) ? "숨기기" : "정답"}
              </button>
              {revealedBlanks.has(i) && (
                <span className="flex-shrink-0 font-semibold text-green-400 bg-green-950 border border-green-800 px-3 py-1.5 rounded text-sm">
                  {p.answer}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 다시하기 */}
      <div className="text-center pt-4">
        <button
          onClick={onReset}
          className="px-8 py-3 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white font-semibold rounded-lg transition-colors"
        >
          처음으로 돌아가기
        </button>
      </div>
    </div>
  );
}
