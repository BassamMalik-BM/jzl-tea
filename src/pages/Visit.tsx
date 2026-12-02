import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import { OpenBadge, TimeRange } from '../components/OpenBadge'
import { PageHead } from '../components/PageHead'
import { ArchReveal, FadeUp } from '../components/Reveal'
import { BUSINESS, DAY_NAMES, HOURS, T } from '../lib/content'
import { openStatus } from '../lib/hours'
import { useLang } from '../lib/i18n'

export default function Visit() {
  const { t, lang } = useLang()
  const today = openStatus().today
  const cards = [
    { icon: MapPin, label: T.directions, value: t(BUSINESS.address), href: BUSINESS.maps, ext: true },
    { icon: Phone, label: T.call, value: BUSINESS.phoneDisplay, href: `tel:${BUSINESS.phoneIntl}`, ltr: true },
    { icon: MessageCircle, label: T.whatsapp, value: BUSINESS.phoneDisplay, href: BUSINESS.whatsapp, ext: true, ltr: true },
  ]
  return (
    <>
      <PageHead kicker={t(T.visitKicker)} title={t(T.visitTitle)} body={t(BUSINESS.building)} />
      <section className="bg-plaster pb-28 pt-16">
        <div className="container-x grid gap-5 md:grid-cols-3">
          {cards.map((c, i) => (
            <FadeUp key={i} delay={i * 0.08}>
              <a
                href={c.href}
                target={c.ext ? '_blank' : undefined}
                rel="noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-espresso/10 bg-[#FBF6EC] p-7 transition-colors duration-500 hover:border-tea"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-tea transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-y-100" />
                <span className="relative flex items-center justify-between">
                  <c.icon size={22} className="text-tea transition-colors group-hover:text-halo" />
                  <ArrowUpRight size={18} className="text-espresso/40 transition-all duration-500 group-hover:rotate-45 group-hover:text-halo rtl:-scale-x-100" />
                </span>
                <span className="label relative mt-10 text-espresso-soft transition-colors group-hover:text-halo/70">{t(c.label)}</span>
                <span className="relative mt-2 font-display text-2xl text-espresso transition-colors group-hover:text-halo rtl:text-right" dir={c.ltr ? "ltr" : undefined}>
                  {c.value}
                </span>
              </a>
            </FadeUp>
          ))}
        </div>

        <div className="container-x mt-16 grid gap-10 lg:grid-cols-12">
          <FadeUp className="lg:col-span-7">
            <div className="relative h-[460px] overflow-hidden rounded-[28px] border border-espresso/10 bg-linen">
              <iframe
                title="JZL Tea on Google Maps"
                src={BUSINESS.mapsEmbed}
                className="h-full w-full grayscale-[60%] sepia-[25%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeUp>
          <div className="lg:col-span-5">
            <FadeUp>
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display text-3xl text-espresso">{t(T.hoursTitle)}</h2>
                <OpenBadge />
              </div>
              <ul className="mt-6">
                {HOURS.map((h) => (
                  <li key={h.day} className={`flex items-center justify-between border-b border-espresso/10 py-3.5 ${h.day === today ? 'text-tea' : 'text-espresso-soft'}`}>
                    <span className="flex items-center gap-3">
                      {DAY_NAMES[lang][h.day]}
                      {h.day === today && <span className="h-1.5 w-1.5 rounded-full bg-tea" />}
                    </span>
                    <TimeRange open={h.open} close={h.close} />
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-espresso-soft">{t(T.terrace)}</p>
            </FadeUp>
            <div className="mt-10 aspect-[16/10]">
              <ArchReveal src="/images/storefront.webp" alt="JZL Tea storefront at night" className="h-full" glow={false} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
