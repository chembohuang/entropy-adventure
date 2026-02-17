/*
 * Design Philosophy: Neo-Futuristic Educational Aesthetic
 * - Story scroll layout with full-screen sections
 * - Warm tech colors: Orange for entropy, Blue for order
 * - Interactive particle animations and elastic hover effects
 * - Typography: Fredoka for headings, Noto Sans SC for body
 */

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, BookOpen, Smartphone, Home as HomeIcon, Lightbulb, ShieldCheck } from "lucide-react";

export default function Home() {
  const [visibleSections, setVisibleSections] = useState<Set<number>>(new Set([0]));
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = sectionsRef.current.indexOf(entry.target as HTMLElement);
          if (entry.isIntersecting && index !== -1) {
            setVisibleSections((prev) => new Set(prev).add(index));
          }
        });
      },
      { threshold: 0.3 }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const addSectionRef = (index: number) => (el: HTMLElement | null) => {
    sectionsRef.current[index] = el;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        ref={addSectionRef(0)}
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #FFF8F0 0%, #FFE8D6 100%)",
        }}
      >
        {/* Decorative particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="particle-chaos absolute w-3 h-3 rounded-full opacity-30"
              style={{
                background: i % 2 === 0 ? "#FF6B35" : "#004E89",
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
              }}
            />
          ))}
        </div>

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`space-y-6 ${visibleSections.has(0) ? "reveal-on-scroll" : "opacity-0"}`}>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
                「捣蛋鬼」与「整理小英雄」
              </h1>
              <p className="text-xl text-gray-700 leading-relaxed">
                一场关于整洁与混乱的冒险！让我们一起探索神奇的科学世界,了解为什么房间总是会变乱,以及我们如何成为对抗混乱的超级英雄!
              </p>
              <div className="flex gap-4 flex-wrap">
                <Button
                  size="lg"
                  className="bg-[#004E89] hover:bg-[#003A6B] text-white px-8 py-6 text-lg rounded-2xl elastic-hover shadow-lg"
                  onClick={() => {
                    document.getElementById("chapter1")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <Sparkles className="mr-2" />
                  开始冒险
                </Button>
              </div>
            </div>
            <div className={`${visibleSections.has(0) ? "reveal-on-scroll" : "opacity-0"}`} style={{ animationDelay: "0.2s" }}>
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/xiWr4BW8HF85oISQYTJlHn/sandbox/NcWMs9Ld8QIeUo6Y9rZUim-img-1_1771130138000_na1fn_aGVyby1lbnRyb3B5LWFkdmVudHVyZQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUveGlXcjRCVzhIRjg1b0lTUVlUSmxIbi9zYW5kYm94L05jV01zOUxkOFFJZVVvNlk5clpVaW0taW1nLTFfMTc3MTEzMDEzODAwMF9uYTFmbl9hR1Z5YnkxbGJuUnliM0I1TFdGa2RtVnVkSFZ5WlEucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=ry5uGwkqjxsvwRLzxWwumjOwwrGoYA7T~Opn8k7nT3aCpiWKgQu8x65kQlCa6j5-McypcS4jAfR3unk3dJFGVruIIkFa7upG6Gzlqd8Jwi7MHQLb~q7AH3ci8H6L7pclU2vJdjPEkW7T1ILA9~3ds6hwlZij552io9-Prd1JOutdo7akklK0WGDU~-i0eCC9oOhICwPR61LLFSq3tb6epl2N8qGOvm7eyGqLWK6bpYDxZKRDp~~GsomyxKzin6SyzWvfGMPqcTI1Tq2blmXug-QjZZ-h9fEsStpAQfj9dXnZsdvFMvt074AJr~86sqrbZZrxss9rUglUawchCdWRVQ__"
                alt="捣蛋鬼与整理小英雄"
                className="w-full rounded-3xl shadow-2xl elastic-hover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 1: Understanding Entropy */}
      <section
        id="chapter1"
        ref={addSectionRef(1)}
        className="min-h-screen flex items-center py-20"
        style={{
          background: "linear-gradient(to bottom, #FFE8D6 0%, #FFF8F0 100%)",
        }}
      >
        <div className="container">
          <div className={`max-w-4xl mx-auto ${visibleSections.has(1) ? "reveal-on-scroll" : "opacity-0"}`}>
            <div className="text-center mb-12">
              <span className="inline-block px-6 py-2 bg-[#FF6B35] text-white rounded-full text-sm font-semibold mb-4">
                第一章
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
                认识「熵」——混乱的科学
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="p-8 bg-white/80 backdrop-blur-sm border-2 border-[#FF6B35]/20 elastic-hover shadow-lg rounded-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-[#FF6B35]/10 flex items-center justify-center">
                    <img
                      src="https://private-us-east-1.manuscdn.com/sessionFile/xiWr4BW8HF85oISQYTJlHn/sandbox/NcWMs9Ld8QIeUo6Y9rZUim_1771130141057_na1fn_ZW50cm9weS1tb25zdGVy.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUveGlXcjRCVzhIRjg1b0lTUVlUSmxIbi9zYW5kYm94L05jV01zOUxkOFFJZVVvNlk5clpVaW1fMTc3MTEzMDE0MTA1N19uYTFmbl9aVzUwY205d2VTMXRiMjV6ZEdWeS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=XG-xNdaQNU0JOcJGAMxTrfDyn4j4t3d5d90Upd5i988al5rGdRyRD24TYyt69UL-cld-zpVUloDaqYxUdcaJjCCrChOy0BKCCWIcuSWCwEDDHLiG~qzmFlFXxaLKuCNGfDicVtx2xxAPEenjBccB3UWtkdWEXbhDaE4DfNwqHrH7bLfeKSNUIenFRk1NdOTHdyBwMwdNkHPjW3imKhG7S8K6ATvJfDiE16FUqyYXVhYlwho9K0kR6FfKInyJptPFCoMQkGiYTnkfXZ8exxXJMB0aIqJqi9rscw~OUVJFzq~Gdz2y6LIpt-fRqbinFKOT4pnJblz51zjHI2rgr3i07g__"
                      alt="捣蛋鬼"
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-[#FF6B35]">什么是熵?</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  我们可以把「熵」想象成一个测量「混乱程度」的尺子。熵越高，就代表越混乱；熵越低，就代表越整齐。就像你的房间，玩具到处乱扔时，熵就很高；整理好后，熵就降低了！
                </p>
              </Card>

              <Card className="p-8 bg-white/80 backdrop-blur-sm border-2 border-[#004E89]/20 elastic-hover shadow-lg rounded-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-[#004E89]/10 flex items-center justify-center">
                    <Lightbulb className="w-8 h-8 text-[#004E89]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#004E89]">热力学第二定律</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  这条定律就像是「捣蛋鬼」的行动准则，它说：「在一个封闭的房子里(就像我们不收拾的房间)，东西只会越来越乱，永远不会自己变整齐。」这就是为什么你的房间总是需要整理！
                </p>
              </Card>
            </div>

            <div className="bg-gradient-to-r from-[#FFC857]/20 to-[#FF6B35]/20 p-8 rounded-2xl border-2 border-[#FFC857]/30">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <Sparkles className="text-[#FFC857]" />
                生活中的例子
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/60 p-6 rounded-xl">
                  <div className="text-4xl mb-3">🏰</div>
                  <h4 className="font-bold text-lg mb-2 text-gray-800">乐高城堡</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    你辛辛苦苦搭好的乐高城堡，如果不小心碰倒了，它会散落一地，变成一堆无序的积木。它永远不会自己变回城堡的样子。
                  </p>
                </div>
                <div className="bg-white/60 p-6 rounded-xl">
                  <div className="text-4xl mb-3">🧊</div>
                  <h4 className="font-bold text-lg mb-2 text-gray-800">冰块融化</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    一块方方正正的冰块，放在水里会慢慢融化，变成不规则的水。水分子的排列从有序变成了无序。
                  </p>
                </div>
                <div className="bg-white/60 p-6 rounded-xl">
                  <div className="text-4xl mb-3">🎧</div>
                  <h4 className="font-bold text-lg mb-2 text-gray-800">耳机线</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    一根崭新的耳机线，整整齐齐地盘在盒子里。但只要你用过几次，它就会变成一团解不开的乱麻。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 2: Fighting Entropy with Negentropy */}
      <section
        ref={addSectionRef(2)}
        className="min-h-screen flex items-center py-20"
        style={{
          background: "linear-gradient(to bottom, #FFF8F0 0%, #E3F2FD 100%)",
        }}
      >
        <div className="container">
          <div className={`max-w-4xl mx-auto ${visibleSections.has(2) ? "reveal-on-scroll" : "opacity-0"}`}>
            <div className="text-center mb-12">
              <span className="inline-block px-6 py-2 bg-[#004E89] text-white rounded-full text-sm font-semibold mb-4">
                第二章
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
                对抗「熵增」——「整理时间」的魔力
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
              <div>
                <Card className="p-8 bg-white/80 backdrop-blur-sm border-2 border-[#004E89]/20 shadow-lg rounded-2xl">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-full bg-[#004E89]/10 flex items-center justify-center">
                      <ShieldCheck className="w-12 h-12 text-[#004E89]" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#004E89]">什么是负熵?</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    「负熵」就是对抗「熵增」的超能力!它代表着创造秩序、减少混乱。每一次我们主动整理、收拾,都是在创造「负熵」。你就是一个拥有这种超能力的「整理小英雄」!
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <HomeIcon className="w-6 h-6 text-[#004E89] flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-gray-800 mb-1">收拾房间</h4>
                        <p className="text-sm text-gray-600">把玩具放回玩具箱,把书本摆在书架上,这就是最直接的创造"负熵"的行动。</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <BookOpen className="w-6 h-6 text-[#004E89] flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-gray-800 mb-1">读书学习</h4>
                        <p className="text-sm text-gray-600">当我们读一本书,我们是在把零散的知识点,在脑海里整理成一个有逻辑、有条理的知识体系。</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Sparkles className="w-6 h-6 text-[#004E89] flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-gray-800 mb-1">完成拼图</h4>
                        <p className="text-sm text-gray-600">把几百片杂乱无章的拼图,一块一块地拼成一幅美丽的图画,这是一个从混乱到有序的完美过程。</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
              <div className="space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#004E89]/20 to-[#A7E8BD]/20 rounded-2xl blur-xl"></div>
                  <img
                    src="https://private-us-east-1.manuscdn.com/sessionFile/xiWr4BW8HF85oISQYTJlHn/sandbox/NcWMs9Ld8QIeUo6Y9rZUim-img-4_1771130137000_na1fn_cmVhZGluZy1ib29rcy1uZWdlbnRyb3B5.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUveGlXcjRCVzhIRjg1b0lTUVlUSmxIbi9zYW5kYm94L05jV01zOUxkOFFJZVVvNlk5clpVaW0taW1nLTRfMTc3MTEzMDEzNzAwMF9uYTFmbl9jbVZoWkdsdVp5MWliMjlyY3kxdVpXZGxiblJ5YjNCNS5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=VpGZM5IrF4WPy2I~gWzVPUDcT12K~rU7eIzpABV4-leamnM0KjwuQMhUutTMM4XZmI54khnvw4YoxA45fyhF1At0LjHIp0xnC8mVTIBtCiNzDaYfw~HCXstjXaDY7UTzqUiN0EisikHhO-elTkWgtJNFJRDP0Z0Tve23x6JjfFDXObt8pEDLi-9ToayCoxkBc31WN~vss38s14skFUZ9TXK0KEZmaRGDjfkAp6AbnY1pLvRcKYLVoTka2OR-dFrpN1oPSQyN38T5sNHLU6nSWf0WSVHgpHOKsRF3mgW0tbVMlvBXUnv7APLYqvaDzFwTIHOPDJS8qYOc~7GKOZSumQ__"
                    alt="读书创造负熵"
                    className="relative w-full rounded-2xl shadow-2xl elastic-hover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 3: Brain's Energy Management */}
      <section
        ref={addSectionRef(3)}
        className="min-h-screen flex items-center py-20"
        style={{
          background: "linear-gradient(to bottom, #E3F2FD 0%, #FFF8F0 100%)",
        }}
      >
        <div className="container">
          <div className={`max-w-4xl mx-auto ${visibleSections.has(3) ? "reveal-on-scroll" : "opacity-0"}`}>
            <div className="text-center mb-12">
              <span className="inline-block px-6 py-2 bg-[#FFC857] text-gray-800 rounded-full text-sm font-semibold mb-4">
                第三章
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
                大脑的"充电"与"耗电"
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="p-8 bg-gradient-to-br from-[#004E89]/5 to-[#A7E8BD]/10 border-2 border-[#004E89]/20 shadow-lg rounded-2xl elastic-hover">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#004E89] flex items-center justify-center">
                    <span className="text-2xl">🔋</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#004E89]">大脑的"负熵"活动</h3>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/60 p-4 rounded-xl">
                    <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-[#004E89]" />
                      深度阅读
                    </h4>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      读一本有深度的书,需要我们集中注意力,理解作者的逻辑和思想。这个过程就像是在我们的大脑里建造一座知识的宫殿,非常有秩序感。
                    </p>
                  </div>
                  <div className="bg-white/60 p-4 rounded-xl">
                    <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-[#004E89]" />
                      解决难题
                    </h4>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      无论是数学题还是生活中的难题,解决它们的过程,都是在把混乱的信息整理出头绪,找到解决方案。这会让我们的思维变得更清晰、更有条理。
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-[#FF6B35]/5 to-[#FFC857]/10 border-2 border-[#FF6B35]/20 shadow-lg rounded-2xl elastic-hover">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#FF6B35] flex items-center justify-center">
                    <span className="text-2xl">⚠️</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#FF6B35]">大脑的"熵增"活动</h3>
                </div>
                <div className="space-y-4">
                  <div className="bg-white/60 p-4 rounded-xl">
                    <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                      <Smartphone className="w-5 h-5 text-[#FF6B35]" />
                      刷短视频
                    </h4>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      短视频的内容通常是碎片化、无逻辑的,一个接一个地划过,就像是往我们的大脑里扔进了一堆杂乱无章的信息。这不仅不会让我们学到东西,还会让我们感到疲惫和空虚。
                    </p>
                  </div>
                  <div className="bg-white/60 p-4 rounded-xl">
                    <h4 className="font-bold text-gray-800 mb-2">无目的的闲逛</h4>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      在网上漫无目的地浏览,东看看西看看,没有一个明确的目标。这种行为同样会增加我们大脑的"熵",让我们感到精力被消耗。
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35]/10 to-[#FFC857]/10 rounded-2xl blur-2xl"></div>
              <img
                src="https://private-us-east-1.manuscdn.com/sessionFile/xiWr4BW8HF85oISQYTJlHn/sandbox/NcWMs9Ld8QIeUo6Y9rZUim-img-5_1771130138000_na1fn_c2hvcnQtdmlkZW9zLWNoYW9z.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUveGlXcjRCVzhIRjg1b0lTUVlUSmxIbi9zYW5kYm94L05jV01zOUxkOFFJZVVvNlk5clpVaW0taW1nLTVfMTc3MTEzMDEzODAwMF9uYTFmbl9jMmh2Y25RdGRtbGtaVzl6TFdOb1lXOXoucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=rzNJ9G31i~CjqJ5Y3O6uwjkNN96AokP4c1~sSx3tYq7fLtf20~Bzql0gf3afC3D2w60AS0TBqBwPzcScd~TkOn3rd5RYl7QslyG~rmXeM6uP5froySyAZqv0X5ZBaNqFlPtEaAsRKZMNhI4pdmgYNtmwq5KGqlfhKLfX7P0bguv148~wesoCgq7VfzVPysYoCHJRq9WJpv-gGwyIAoRuDwSoED1b7zun~G0erQYOVR9Viujv9rtoIEldSM9bqRGjm4jNX7Q1EB0SUd0eemNFZdN5Mz8LslB3TtfNI8p-93~uu38rtd4IB3I4MNhdsP8EWgbqgoySdJ3uFJ1yVh68Uw__"
                alt="短视频造成的混乱"
                className="relative w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 4: Your Superpower */}
      <section
        ref={addSectionRef(4)}
        className="min-h-screen flex items-center py-20"
        style={{
          background: "linear-gradient(135deg, #FFF8F0 0%, #E3F2FD 50%, #FFF8F0 100%)",
        }}
      >
        <div className="container">
          <div className={`max-w-4xl mx-auto ${visibleSections.has(4) ? "reveal-on-scroll" : "opacity-0"}`}>
            <div className="text-center mb-12">
              <span className="inline-block px-6 py-2 bg-gradient-to-r from-[#FF6B35] to-[#004E89] text-white rounded-full text-sm font-semibold mb-4">
                第四章
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
                你的超能力——成为"整理小英雄"
              </h2>
            </div>

            <Card className="p-10 bg-gradient-to-br from-white to-[#A7E8BD]/10 border-2 border-[#004E89]/20 shadow-2xl rounded-3xl mb-12">
              <div className="space-y-6 text-center">
                <div className="flex justify-center gap-6 mb-8">
                  <div className="w-32 h-32 rounded-full bg-[#004E89]/10 flex items-center justify-center elastic-hover">
                    <ShieldCheck className="w-20 h-20 text-[#004E89]" />
                  </div>
                </div>
                <p className="text-xl text-gray-700 leading-relaxed">
                  我们生活在一个"熵增"的世界里,一切事物都倾向于变得越来越混乱。但是,我们拥有创造"负熵"的超能力!我们可以选择成为一个"整理小英雄",通过主动地整理、学习和思考,来对抗"熵增",让我们的生活和思想都变得更有秩序、更有活力。
                </p>
                <div className="bg-gradient-to-r from-[#004E89]/10 via-[#A7E8BD]/10 to-[#FFC857]/10 p-8 rounded-2xl mt-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">记住,每一次你:</h3>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-white/80 p-6 rounded-xl elastic-hover">
                      <div className="text-4xl mb-3">📚</div>
                      <p className="font-semibold text-gray-800">认真读完一本书</p>
                    </div>
                    <div className="bg-white/80 p-6 rounded-xl elastic-hover">
                      <div className="text-4xl mb-3">🧹</div>
                      <p className="font-semibold text-gray-800">把房间收拾得干干净净</p>
                    </div>
                    <div className="bg-white/80 p-6 rounded-xl elastic-hover">
                      <div className="text-4xl mb-3">🧩</div>
                      <p className="font-semibold text-gray-800">努力解决一个难题</p>
                    </div>
                  </div>
                  <p className="text-lg text-gray-700 mt-8 font-semibold">
                    你都是在进行一场伟大的"负熵"行动,<br />
                    你都是一个了不起的"整理小英雄"!
                  </p>
                </div>
              </div>
            </Card>

            <div className="text-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#FF6B35] to-[#004E89] hover:from-[#E55A2B] hover:to-[#003A6B] text-white px-12 py-6 text-lg rounded-2xl elastic-hover shadow-2xl"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <Sparkles className="mr-2" />
                重新开始冒险
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container text-center">
          <p className="text-lg mb-2">愿你成为一个积极、主动、有创造力的"整理小英雄"!</p>
          <p className="text-sm text-gray-400">© 2026 捣蛋鬼与整理小英雄 · 热力学第二定律科普</p>
        </div>
      </footer>
    </div>
  );
}
