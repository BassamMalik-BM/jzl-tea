import { Link } from 'react-router-dom'
import { Mark } from '../components/Mark'
import { T } from '../lib/content'
import { useLang } from '../lib/i18n'

export default function NotFound() {
  const { t } = useLang()
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-plaster px-6 pt-24 text-center">
      <Mark className="h-24 w-24" fill={0} />
      <h1 className="mt-8 font-display text-5xl text-espresso">{t(T.notFound)}</h1>
      <Link to="/" className="btn-pour mt-10">
        <span>{t(T.goHome)}</span>
      </Link>
    </section>
  )
}
