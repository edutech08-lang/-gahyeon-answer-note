"use client";

import { useState } from "react";
import SubjectSelector from "@/components/SubjectSelector";
import ImageUploader from "@/components/ImageUploader";
import ProblemCountSelector from "@/components/ProblemCountSelector";
import ResultView from "@/components/ResultView";
import { Subject, AnalysisResult } from "@/types";

export default function Home() {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [problemCount, setProblemCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (base64: string, prev: string) => {
    setImageBase64(base64);
    setPreview(prev);
  };

  const handleAnalyze = async () => {
    if (!subject) { setError("과목을 선택해주세요."); return; }
    if (!imageBase64) { setError("문제 사진을 업로드해주세요."); return; }
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, subject, problemCount }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      setResult(data as AnalysisResult);
    } catch (e) {
      setError((e as Error).message || "오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setSubject(null);
    setImageBase64(null);
    setPreview(null);
    setProblemCount(5);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-black">
      {/* 헤더 */}
      <header className="border-b border-neutral-800 px-6 py-5">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold text-white">가현이의 오답노트</h1>
          <p className="text-neutral-500 text-sm mt-1">문제 사진을 업로드하면 AI가 유사 문제를 만들어줍니다</p>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-8">
        {result ? (
          <ResultView result={result} onReset={handleReset} />
        ) : (
          <div className="space-y-6">
            {/* 과목 선택 */}
            <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-5">
              <SubjectSelector selected={subject} onSelect={setSubject} />
            </div>

            {/* 이미지 업로드 */}
            <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-5">
              <ImageUploader onImageSelect={handleImageSelect} preview={preview} />
            </div>

            {/* 문제 개수 선택 */}
            <div className="rounded-lg border border-neutral-800 bg-neutral-950 p-5">
              <ProblemCountSelector count={problemCount} onCountChange={setProblemCount} />
            </div>

            {/* 오류 메시지 */}
            {error && (
              <div className="rounded-lg border border-red-900 bg-red-950/30 p-4">
                <p className="text-red-400 text-sm font-medium">{error}</p>
              </div>
            )}

            {/* 문제 생성 버튼 */}
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className={`
                w-full py-4 rounded-lg font-semibold text-base transition-all duration-200
                ${loading
                  ? "bg-neutral-800 text-neutral-500 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-500 text-white active:scale-[0.99]"
                }
              `}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="inline-block w-4 h-4 border-2 border-neutral-500 border-t-neutral-300 rounded-full animate-spin" />
                  AI가 문제를 분석하고 있습니다...
                </span>
              ) : (
                `문제 생성하기 (${problemCount}개)`
              )}
            </button>

            {!loading && (
              <p className="text-center text-neutral-600 text-xs">
                GPT-4o Vision이 사진을 분석해 유사 문제 {problemCount}개 + 빈칸 채우기 10개를 생성합니다
              </p>
            )}
          </div>
        )}
      </main>

      {/* 푸터 */}
      <footer className="border-t border-neutral-900 py-4 text-center text-neutral-700 text-xs mt-8">
        가현이 화이팅! 열심히 공부하자 💪
      </footer>
    </div>
  );
}
