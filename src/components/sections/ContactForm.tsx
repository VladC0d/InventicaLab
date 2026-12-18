import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { AlertCircle, ChevronDown, CircleCheck, Loader2, Send } from 'lucide-react'
import Button from '../ui/Button'
import { WhatsAppIcon } from '../ui/BrandIcons'
import { formConnected, submitForm, whatsappLink } from './formSubmit'
import { childAges, contactPage, programOptions } from '../../content/contact'
import { contact } from '../../content/site'

const t = contactPage.form

type Values = { name: string; phone: string; email: string; age: string; program: string; message: string; consent: boolean }
type FieldName = 'name' | 'phone' | 'email' | 'age' | 'consent'
type Errors = Partial<Record<FieldName, string>>
type Status = 'idle' | 'sending' | 'success' | 'failure' | 'notConnected'

const fieldOrder: FieldName[] = ['name', 'phone', 'email', 'age', 'consent']

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = t.errors.name
  if (v.phone.replace(/\D/g, '').length < 10) e.phone = t.errors.phone
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = t.errors.email
  if (!v.age) e.age = t.errors.age
  if (!v.consent) e.consent = t.errors.consent
  return e
}

const inputBase =
  'mt-2 block w-full rounded-2xl border bg-night/70 px-4 py-3 text-base text-white placeholder:text-white/40 transition-colors hover:border-white/30 focus:border-lilac'

function inputClass(invalid: boolean) {
  return `${inputBase} ${invalid ? 'border-rose-400' : 'border-white/15'}`
}

function Field({
  id,
  label,
  required,
  hint,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="font-display font-semibold">
        {label}
        {required && (
          <span className="text-sun" aria-hidden>
            {' '}
            {t.required}
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-white/60">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-rose-300">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}
    </div>
  )
}

/** Formularul de înscriere. Trimite prin Formspree / Web3Forms; dacă nu e conectat sau dă eroare, propune WhatsApp. */
export default function ContactForm() {
  const [params] = useSearchParams()
  const preselected = programOptions.some((o) => o.value === params.get('program')) ? params.get('program')! : ''
  const [values, setValues] = useState<Values>({
    name: '',
    phone: '',
    email: '',
    age: '',
    program: preselected,
    message: '',
    consent: false,
  })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [honeypot, setHoneypot] = useState('')
  const summaryRef = useRef<HTMLDivElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const uid = useId()
  const id = (name: string) => `${uid}-${name}`

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }))
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const describedBy = (name: FieldName | 'message', hasHint: boolean) => {
    const err = name !== 'message' && errors[name]
    return err ? `${id(name)}-error` : hasHint ? `${id(name)}-hint` : undefined
  }

  const programLabel = programOptions.find((o) => o.value === values.program)?.label ?? ''
  const lines: [string, string][] = [
    [t.emailLabels.name, values.name.trim()],
    [t.emailLabels.phone, values.phone.trim()],
    [t.emailLabels.email, values.email.trim()],
    [t.emailLabels.age, values.age],
    [t.emailLabels.program, programLabel],
    [t.emailLabels.message, values.message.trim()],
  ]
  const waHref = whatsappLink(contact.whatsappHref, t.whatsappIntro, lines)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    // câmp-capcană pentru roboții de spam: îl completează doar ei
    if (honeypot) {
      setStatus('success')
      return
    }
    if (!formConnected) {
      setStatus('notConnected')
      requestAnimationFrame(() => statusRef.current?.focus())
      return
    }
    setStatus('sending')
    const ok = await submitForm(Object.fromEntries(lines.filter(([, v]) => v)), t.subject)
    setStatus(ok ? 'success' : 'failure')
    requestAnimationFrame(() => statusRef.current?.focus())
  }

  if (status === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="enter-up rounded-3xl border border-aqua/40 bg-aqua/10 p-6 md:p-8">
        <CircleCheck className="h-10 w-10 text-aqua" aria-hidden />
        <h3 className="mt-4 text-2xl">{t.success.title}</h3>
        <p className="mt-2 text-white/80">{t.success.text}</p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => {
            setValues({ name: '', phone: '', email: '', age: '', program: '', message: '', consent: false })
            setStatus('idle')
          }}
        >
          {t.success.again}
        </Button>
      </div>
    )
  }

  const errorList = fieldOrder.filter((f) => errors[f])
  const fallback = status === 'failure' ? t.failure : status === 'notConnected' ? t.notConnected : null

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="formular-title" className="grid gap-6">
      {errorList.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="enter-up rounded-2xl border border-rose-400/60 bg-rose-500/10 p-4 text-rose-100"
        >
          <p className="font-display font-semibold">{t.errors.summary}</p>
          <ul className="mt-2 list-disc pl-5 text-sm">
            {errorList.map((f) => (
              <li key={f}>
                <a
                  href={`#${id(f)}`}
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById(id(f))?.focus()
                  }}
                  className="inline-block rounded py-1 underline underline-offset-2 hover:text-white"
                >
                  {errors[f]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id('name')} label={t.fields.name.label} required error={errors.name}>
          <input
            id={id('name')}
            name="name"
            type="text"
            autoComplete={t.fields.name.autoComplete}
            required
            aria-required
            aria-invalid={!!errors.name}
            aria-describedby={describedBy('name', false)}
            value={values.name}
            onChange={(e) => set('name', e.target.value)}
            className={inputClass(!!errors.name)}
          />
        </Field>
        <Field id={id('phone')} label={t.fields.phone.label} required hint={t.fields.phone.hint} error={errors.phone}>
          <input
            id={id('phone')}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete={t.fields.phone.autoComplete}
            required
            aria-required
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy('phone', true)}
            value={values.phone}
            onChange={(e) => set('phone', e.target.value)}
            className={inputClass(!!errors.phone)}
          />
        </Field>
        <Field id={id('email')} label={t.fields.email.label} hint={t.fields.email.hint} error={errors.email}>
          <input
            id={id('email')}
            name="email"
            type="email"
            autoComplete={t.fields.email.autoComplete}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy('email', true)}
            value={values.email}
            onChange={(e) => set('email', e.target.value)}
            className={inputClass(!!errors.email)}
          />
        </Field>
        <Field id={id('age')} label={t.fields.age.label} required error={errors.age}>
          <div className="relative">
            <select
              id={id('age')}
              name="age"
              required
              aria-required
              aria-invalid={!!errors.age}
              aria-describedby={describedBy('age', false)}
              value={values.age}
              onChange={(e) => set('age', e.target.value)}
              className={`${inputClass(!!errors.age)} appearance-none pr-11`}
            >
              <option value="" disabled>
                {t.fields.age.placeholder}
              </option>
              {childAges.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 mt-1 h-5 w-5 -translate-y-1/2 text-white/60" aria-hidden />
          </div>
        </Field>
      </div>

      <Field id={id('program')} label={t.fields.program.label}>
        <div className="relative">
          <select
            id={id('program')}
            name="program"
            value={values.program}
            onChange={(e) => set('program', e.target.value)}
            className={`${inputClass(false)} appearance-none pr-11`}
          >
            <option value="">{t.fields.program.placeholder}</option>
            {programOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 mt-1 h-5 w-5 -translate-y-1/2 text-white/60" aria-hidden />
        </div>
      </Field>

      <Field id={id('message')} label={t.fields.message.label} hint={t.fields.message.hint}>
        <textarea
          id={id('message')}
          name="message"
          rows={4}
          aria-describedby={describedBy('message', true)}
          value={values.message}
          onChange={(e) => set('message', e.target.value)}
          className={`${inputClass(false)} resize-y`}
        />
      </Field>

      {/* capcană pentru roboții de spam: ascunsă pentru oameni și cititoare de ecran */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id('website')}>Nu completa acest câmp</label>
        <input
          id={id('website')}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id={id('consent')}
            name="consent"
            type="checkbox"
            required
            aria-required
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? `${id('consent')}-error` : undefined}
            checked={values.consent}
            onChange={(e) => set('consent', e.target.checked)}
            className="mt-0.5 h-6 w-6 shrink-0 cursor-pointer rounded accent-brand"
          />
          <label htmlFor={id('consent')} className="cursor-pointer text-white/85">
            {t.fields.consent.label}{' '}
            <Link to="/confidentialitate" className="rounded font-semibold text-lilac underline underline-offset-2 hover:text-white">
              {t.fields.consent.linkText}
            </Link>
            .
            <span className="text-sun" aria-hidden>
              {' '}
              {t.required}
            </span>
          </label>
        </div>
        {errors.consent && (
          <p id={`${id('consent')}-error`} className="mt-1.5 flex items-center gap-1.5 pl-9 text-sm font-semibold text-rose-300">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
            {errors.consent}
          </p>
        )}
      </div>

      {fallback && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="enter-up rounded-2xl border border-sun/50 bg-sun/10 p-5">
          <p className="font-display text-lg font-semibold text-sun">{fallback.title}</p>
          <p className="mt-1 text-white/85">{fallback.text}</p>
          <Button href={waHref} variant="outline" className="mt-4">
            <WhatsAppIcon className="h-5 w-5" />
            {t.whatsappCta}
          </Button>
        </div>
      )}

      <div>
        <Button type="submit" variant="accent" className="w-full sm:w-auto" disabled={status === 'sending'}>
          {status === 'sending' ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
              {t.sending}
            </>
          ) : (
            <>
              <Send className="h-5 w-5" aria-hidden />
              {t.submit}
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
