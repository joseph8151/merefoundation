import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { PlaceholderBadge } from "@/components/PlaceholderNote";
import { orgInfo } from "@/data/site";

export const metadata: Metadata = {
  title: "문의",
  description: "순전한재단 MERE에 대한 문의는 아래 양식을 이용해주세요.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="CONTACT"
        titleKo="문의"
        titleEn="GET IN TOUCH"
        description="파트너십, 후원, 자원봉사, 그 밖의 모든 문의를 환영합니다."
      />

      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 md:py-24">
        {/* Mobile-friendly quick actions -- real tel:/mailto: links, tappable
            immediately without going through the form. */}
        <Reveal className="mb-14 grid gap-3 sm:grid-cols-3">
          <a
            href={`tel:${orgInfo.phone.value.replace(/-/g, "")}`}
            className="group flex items-center justify-between gap-3 border border-forest bg-forest px-5 py-4 text-sm font-semibold text-pure-white transition-colors hover:bg-forest-dark"
          >
            전화하기{" "}
            <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href={`mailto:${orgInfo.email.value}`}
            className="group flex items-center justify-between gap-3 border border-forest px-5 py-4 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-pure-white"
          >
            이메일 보내기{" "}
            <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
          <Link
            href="/donate"
            className="group flex items-center justify-between gap-3 border border-sand-beige px-5 py-4 text-sm font-semibold text-charcoal transition-colors hover:border-forest hover:text-forest"
          >
            후원하기{" "}
            <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Reveal>

        <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <Reveal className="flex flex-col gap-8">
            <div>
              <p className="eyebrow text-xs text-gold">CONTACT INFO</p>
              <dl className="mt-6 flex flex-col gap-5 text-sm">
                <div>
                  <dt className="text-charcoal/45">주소</dt>
                  <dd className="mt-1 flex items-center gap-2 text-charcoal/80">
                    {orgInfo.address.value}
                    {orgInfo.address.isPlaceholder && <PlaceholderBadge />}
                  </dd>
                </div>
                <div>
                  <dt className="text-charcoal/45">대표전화</dt>
                  <dd className="mt-1 flex items-center gap-2 text-charcoal/80">
                    <a href={`tel:${orgInfo.phone.value.replace(/-/g, "")}`} className="hover:text-forest">
                      {orgInfo.phone.value}
                    </a>
                    {orgInfo.phone.isPlaceholder && <PlaceholderBadge />}
                  </dd>
                </div>
                <div>
                  <dt className="text-charcoal/45">이메일</dt>
                  <dd className="mt-1 flex items-center gap-2 text-charcoal/80">
                    <a href={`mailto:${orgInfo.email.value}`} className="hover:text-forest">
                      {orgInfo.email.value}
                    </a>
                    {orgInfo.email.isPlaceholder && <PlaceholderBadge />}
                  </dd>
                </div>
              </dl>
            </div>
            <div className="border-t border-sand-beige pt-6 text-sm leading-relaxed text-charcoal/60">
              문의 주신 내용은 확인 후 순서대로 답변드리고 있습니다. 빠른
              확인이 필요하신 경우 이메일로 직접 연락해주세요.
            </div>
          </Reveal>

          <Reveal
            delay={100}
            className="border border-sand-beige bg-pure-white p-8 shadow-[0_30px_70px_-40px_rgba(37,37,37,0.25)] md:p-10"
          >
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </>
  );
}
