import { useState } from 'react'
import { faqs } from '../data/content'
import { useReveal } from '../hooks/useReveal'

export function Faq() {
  const ref = useReveal<HTMLElement>()
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="вопросы" ref={ref} className="reveal mx-auto max-w-6xl px-5 py-20 md:px-8">
      <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs tracking-[0.18em] text-muted uppercase">Вопросы</p>
          <h2 className="mt-3 font-display text-3xl tracking-[-0.04em] md:text-5xl">Коротко о том, как мы работаем</h2>
          <p className="mt-4 max-w-sm leading-7 text-muted">
            Если вашего вопроса нет в списке, напишите нам — ответим по делу и без длинных презентаций.
          </p>
        </div>

        <div className="divide-y divide-line rounded-[1.6rem] border border-line bg-elev">
          {faqs.map((item, index) => {
            const open = openIndex === index
            return (
              <div key={item.question} className="px-5 py-2">
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-4 text-left"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                  >
                    <span className="font-medium">{item.question}</span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-lg">
                      {open ? '–' : '+'}
                    </span>
                  </button>
                </h3>
                <div className={`accordion-panel ${open ? 'open' : ''}`}>
                  <div>
                    <p className="pb-5 leading-7 text-muted">{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
