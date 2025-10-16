'use client';

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Menu, X, Sparkles, Rocket, Shield, Mail, Phone, MapPin, ArrowRight
} from "lucide-react";

export default function Homepage() {
  const [open, setOpen] = useState(false);

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <a
      href={href}
      className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:underline dark:text-gray-300 dark:hover:text-white"
    >
      {label}
    </a>
  );

  const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    alert("문의가 전송되었습니다. 곧 연락드리겠습니다.");
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased dark:bg-neutral-950 dark:text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-gray-200/70 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-neutral-950/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-pink-500" />
            <span className="text-lg font-bold tracking-tight">JINJINWEBSITE</span>
          </div>
          <nav className="hidden items-center md:flex">
            <NavLink href="#features" label="특장점" />
            <NavLink href="#about" label="소개" />
            <NavLink href="#pricing" label="요금" />
            <NavLink href="#contact" label="문의" />
          </nav>
          <div className="hidden md:flex">
            <Button className="rounded-2xl bg-pink-500 hover:bg-pink-600 text-white">시작하기</Button>
          </div>
          <button aria-label="Open menu" className="md:hidden" onClick={() => setOpen(true)}>
            <Menu className="h-6 w-6" />
          </button>
        </div>

        {/* Mobile Drawer */}
        {open && (
          <div className="md:hidden">
            <div className="absolute inset-0 z-40 bg-black/40" onClick={() => setOpen(false)} />
            <div className="absolute right-0 z-50 w-72 bg-white p-6 shadow-xl dark:bg-neutral-900">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-pink-500" />
                  <span className="text-base font-semibold">JINJINWEBSITE</span>
                </div>
                <button onClick={() => setOpen(false)} aria-label="Close menu">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-col gap-2">
                <NavLink href="#features" label="특장점" />
                <NavLink href="#about" label="소개" />
                <NavLink href="#pricing" label="요금" />
                <NavLink href="#contact" label="문의" />
                <Button className="mt-2 w-full rounded-2xl bg-pink-500 hover:bg-pink-600 text-white">시작하기</Button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              당신의 아이디어를{" "}
              <span className="bg-gradient-to-r from-rose-400 to-pink-500 bg-clip-text text-transparent">
                웹으로
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-600 dark:text-gray-300">
              연핑크 무드의 반응형 홈페이지 템플릿입니다. 복사-붙여넣기만으로도 브랜드 사이트를 바로 오픈할 수 있습니다.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button className="rounded-2xl bg-pink-500 hover:bg-pink-600 text-white">
                무료로 시작하기
              </Button>
              <Button variant="outline" className="rounded-2xl border-pink-500 text-pink-600 hover:bg-pink-50">
                데모 보기 <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2"><Shield className="h-4 w-4" />보안 최적화</div>
              <div className="flex items-center gap-2"><Rocket className="h-4 w-4" />초고속 로딩</div>
            </div>
          </div>

          <div>
            <div className="relative mx-auto aspect-[16/10] w-full overflow-hidden rounded-3xl border border-gray-200 shadow-2xl dark:border-white/10">
              <div className="absolute inset-0 bg-gradient-to-br from-rose-300/40 via-transparent to-pink-400/40" />
              <div className="absolute inset-0 grid place-items-center">
                <div className="text-center">
                  <Sparkles className="mx-auto mb-3 h-10 w-10 text-pink-500" />
                  <p className="text-sm text-gray-600 dark:text-gray-300">여기에 스크린샷/이미지 삽입</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-gray-200/70 py-20 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">필수 기능, 바로 사용 가능</h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">컴포넌트 기반 구조로 유지보수가 쉽습니다.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "반응형 레이아웃", desc: "모바일·태블릿·데스크톱 완벽 지원." },
              { title: "SEO 친화", desc: "깨끗한 마크업과 빠른 성능." },
              { title: "다크모드", desc: "시력 보호와 브랜드 무드 연출." },
              { title: "UI 키트", desc: "shadcn/ui 버튼·카드·폼 기본 제공." },
              { title: "아이콘", desc: "lucide-react로 일관된 아이콘." },
              { title: "애니메이션(옵션)", desc: "필요 시 framer-motion 추가 가능." },
            ].map((f, i) => (
              <Card key={i} className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-lg">{f.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div>
            <h3 className="text-2xl font-bold">브랜드 스토리</h3>
            <p className="mt-4 text-gray-600 dark:text-gray-300">
              JINJINWEBSITE는 사용자 경험을 최우선으로 생각합니다. 간결한 정보 구조, 가독성 높은 타이포그래피, 빠른 로딩과 접근성을 통해 더 많은 고객 전환을 만듭니다.
            </p>
            <ul className="mt-6 list-disc space-y-2 pl-5 text-gray-600 dark:text-gray-300">
              <li>명확한 CTA와 전환 퍼널 설계</li>
              <li>컴포넌트 재사용으로 개발 비용 절감</li>
              <li>데이터 기반 개선 사이클 내장</li>
            </ul>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {["속도 최적화", "접근성", "확장성", "브랜딩"].map((k, i) => (
              <Card key={i} className="rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-base">{k}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-300">프로젝트의 핵심 가치를 기준으로 설계했습니다.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-y border-gray-200/70 py-20 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">간단한 요금제</h3>
            <p className="mt-3 text-gray-600 dark:text-gray-300">필요한 만큼만 선택하세요.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Starter", price: "₩0", features: ["기본 섹션", "이메일 문의", "기본 분석"] },
              { name: "Pro", price: "₩19,000", features: ["블로그", "폼 자동화", "SEO 확장"] },
              { name: "Business", price: "₩59,000", features: ["다국어", "A/B 테스트", "우선 지원"] },
            ].map((tier, i) => (
              <Card key={i} className="relative rounded-2xl">
                {tier.name === "Pro" && (
                  <span className="absolute right-4 top-4 rounded-full bg-pink-500 px-2 py-1 text-xs text-white">추천</span>
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-extrabold">
                    {tier.price}
                    <span className="ml-1 text-base font-medium text-gray-600 dark:text-gray-300">/월</span>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    {tier.features.map((f, j) => <li key={j}>• {f}</li>)}
                  </ul>
                  <Button className="mt-6 w-full rounded-2xl bg-pink-500 hover:bg-pink-600 text-white">선택하기</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">문의하기</h3>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              프로젝트 범위와 일정, 예산을 알려주시면 빠르게 답변드립니다.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Card className="rounded-2xl lg:col-span-2">
              <CardContent className="pt-6">
                <form onSubmit={onSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm">이름</label>
                    <Input placeholder="홍길동" required />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm">이메일</label>
                    <Input type="email" placeholder="you@example.com" required />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-sm">메시지</label>
                    <Textarea placeholder="프로젝트 내용을 간단히 적어주세요." rows={6} required />
                  </div>
                  <div className="sm:col-span-2">
                    <Button type="submit" className="w-full rounded-2xl bg-pink-500 hover:bg-pink-600 text-white">보내기</Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <Card className="rounded-2xl">
                <CardContent className="flex items-start gap-3 pt-6 text-sm text-gray-700 dark:text-gray-300">
                  <Mail className="mt-0.5 h-4 w-4" />
                  <div>
                    <div className="font-medium">이메일</div>
                    {/* 이메일을 정하시면 여기를 바꿔 주세요 */}
                    contact@jinjinwebsite.com
                  </div>
                </CardContent>
              </Card>
              <Card className="rounded-2xl">
                <CardContent className="flex items-start gap-3 pt-6 text-sm text-gray-700 dark:text-gray-300">
                  <Phone className="mt-0.5 h-4 w-4" />
                  <div>
                    <div className="font-medium">전화</div>
                    010-1234-1234
                  </div>
                </CardContent>
              </Card>
              <Card className="rounded-2xl">
                <CardContent className="flex items-start gap-3 pt-6 text-sm text-gray-700 dark:text-gray-300">
                  <MapPin className="mt-0.5 h-4 w-4" />
                  <div>
                    <div className="font-medium">주소</div>
                    서울특별시 (원하시는 주소로 변경)
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200/70 py-10 text-sm dark:border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="text-gray-600 dark:text-gray-400">© 2025 JINJINWEBSITE. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:underline">이용약관</a>
            <a href="#" className="hover:underline">개인정보처리방침</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
