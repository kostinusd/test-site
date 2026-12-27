import { useState, type FormEvent } from 'react'
import { useReveal } from '../hooks/useReveal'
import { CheckIcon } from './Icons'

type Fields = {
  name: string
  email: string
  company: string
  message: string
}

type Errors = Partial<Record<keyof Fields, string>>

const empty: Fields = {
  name: '',
  email: '',
  company: '',
  message: '',
}

function validate(fields: Fields): Errors {
  const errors: Errors = {}
  if (fields.name.trim().length < 2) errors.name = 'Укажите имя — хотя бы два символа.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = 'Введите корректный адрес почты.'
  }
  if (fields.message.trim().length < 12) {
    errors.message = 'Расскажите о задаче чуть подробнее — минимум 12 символов.'
  }
  return errors
}

export function Contact() {
  const ref = useReveal<HTMLElement>()
  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(fields)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setSent(true)
    }
  }

  return (
    <section id="контакт" ref={ref} className="reveal mx-auto max-w-6xl px-5 pb-20 md:px-8">
      <div className="grid overflow-hidden rounded-[2rem] border border-line bg-elev md:grid-cols-[0.9fr_1.1fr]">
        <div className="border-b border-line p-8 md:border-b-0 md:border-r md:p-10">
          <p className="text-xs tracking-[0.18em] text-muted uppercase">Контакт</p>
          <h2 className="mt-3 font-display text-3xl tracking-[-0.04em] md:text-4xl">Давайте соберём следующий запуск</h2>
          <p className="mt-4 leading-7 text-muted">
            Опишите задачу в свободной форме. Мы вернёмся с вопросами, планом первой недели и честной оценкой объёма.
          </p>
          <dl className="mt-8 space-y-4 text-sm">
            <div>
              <dt className="text-muted">Почта</dt>
              <dd className="mt-1">hello@aurora.studio</dd>
            </div>
            <div>
              <dt className="text-muted">Города</dt>
              <dd className="mt-1">Москва · Санкт-Петербург · онлайн</dd>
            </div>
          </dl>
        </div>

        <div className="p-8 md:p-10">
          {sent ? (
            <div className="flex h-full min-h-[280px] flex-col justify-center">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-soft text-accent">
                <CheckIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl">Заявка принята</h3>
              <p className="mt-3 max-w-md leading-7 text-muted">
                Спасибо, {fields.name.trim()}. Мы получили сообщение и ответим в течение рабочего дня.
              </p>
              <button
                type="button"
                className="mt-6 w-fit rounded-full border border-line px-4 py-2 text-sm"
                onClick={() => {
                  setSent(false)
                  setFields(empty)
                  setErrors({})
                }}
              >
                Отправить ещё одну заявку
              </button>
            </div>
          ) : (
            <form className="space-y-4" onSubmit={onSubmit} noValidate>
              <Field
                id="name"
                label="Имя"
                value={fields.name}
                error={errors.name}
                onChange={(value) => setFields((current) => ({ ...current, name: value }))}
              />
              <Field
                id="email"
                label="Почта"
                type="email"
                value={fields.email}
                error={errors.email}
                onChange={(value) => setFields((current) => ({ ...current, email: value }))}
              />
              <Field
                id="company"
                label="Компания"
                value={fields.company}
                hint="Необязательно"
                onChange={(value) => setFields((current) => ({ ...current, company: value }))}
              />
              <div>
                <label htmlFor="message" className="mb-2 block text-sm">
                  Задача
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={fields.message}
                  onChange={(event) =>
                    setFields((current) => ({ ...current, message: event.target.value }))
                  }
                  className="w-full rounded-2xl border border-line bg-bg px-4 py-3 text-ink outline-none transition focus:border-accent"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <p id="message-error" className="mt-2 text-sm text-accent">
                    {errors.message}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="inline-flex rounded-full bg-ink px-6 py-3 text-sm font-semibold text-[var(--bg)] transition hover:opacity-90"
              >
                Отправить заявку
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  type = 'text',
}: {
  id: keyof Fields
  label: string
  value: string
  onChange: (value: string) => void
  error?: string
  hint?: string
  type?: string
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm">
          {label}
        </label>
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </div>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-line bg-bg px-4 py-3 text-ink outline-none transition focus:border-accent"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-accent">
          {error}
        </p>
      )}
    </div>
  )
}
