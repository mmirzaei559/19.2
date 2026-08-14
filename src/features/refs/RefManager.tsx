import {
  forwardRef,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type FormEvent,
} from 'react'

interface FancyInputProps extends ComponentProps<'input'> {
  label: string
  hint?: string
}

const FancyInput = forwardRef<HTMLInputElement, FancyInputProps>(function FancyInput(
  { label, hint, id, ...props },
  ref,
) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className="field">
      <label htmlFor={inputId}>{label}</label>
      <input id={inputId} ref={ref} {...props} />
      {hint && <small className="field-hint">{hint}</small>}
    </div>
  )
})

interface MessageListProps {
  messages: string[]
}

const MessageList = forwardRef<HTMLDivElement, MessageListProps>(function MessageList(
  { messages },
  ref,
) {
  return (
    <div ref={ref} className="message-list">
      {messages.map((message, index) => (
        <p key={index} className="message">
          {message}
        </p>
      ))}
    </div>
  )
})

const INITIAL_MESSAGES = Array.from({ length: 14 }, (_, index) => `پیام شماره ${index + 1}`)

export function RefManager() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [draft, setDraft] = useState('')
  const [measured, setMeasured] = useState<{
    index: number
    width: number
    height: number
  } | null>(null)

  const inputRefs = useRef<Array<HTMLInputElement | null>>([])
  const messageListRef = useRef<HTMLDivElement>(null)

  function handleAddMessage(event: FormEvent) {
    event.preventDefault()
    if (!draft.trim()) return
    setMessages((current) => [...current, draft])
    setDraft('')
  }

  function measureField(index: number) {
    const element = inputRefs.current[index]
    if (!element) return
    const rect = element.getBoundingClientRect()
    setMeasured({ index, width: Math.round(rect.width), height: Math.round(rect.height) })
  }

  function scrollListToTop() {
    messageListRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function scrollListToBottom() {
    const element = messageListRef.current
    if (element) element.scrollTo({ top: element.scrollHeight, behavior: 'smooth' })
  }

  return (
    <section className="scenario">
      <h2>سناریوی ۴: forwardRef</h2>
      <p className="scenario-desc">
        <code>FancyInput</code> و <code>MessageList</code> با <code>forwardRef</code> رفرنس خود را به
        DOM واقعی (input و div) منتقل می‌کنند تا والد مستقیماً به آن‌ها دسترسی داشته باشد.
      </p>

      <div className="ref-fields">
        {['نام کاربری', 'رمز عبور', 'شماره موبایل'].map((label, index) => (
          <div key={label} className="ref-field-row">
            <FancyInput
              ref={(node) => {
                inputRefs.current[index] = node
              }}
              label={label}
              hint={index === 2 ? 'الگوی ۰۹...' : undefined}
              type={index === 1 ? 'password' : 'text'}
            />
            <button type="button" onClick={() => inputRefs.current[index]?.focus()}>
              فوکوس
            </button>
            <button type="button" onClick={() => measureField(index)}>
              اندازه
            </button>
          </div>
        ))}
      </div>

      {measured && (
        <p className="measure-panel">
          ابعاد فیلد #{measured.index + 1}: {measured.width}px × {measured.height}px
        </p>
      )}

      <div className="message-panel">
        <form className="todo-form" onSubmit={handleAddMessage}>
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="پیام جدید..."
            aria-label="پیام جدید"
          />
          <button type="submit" disabled={!draft.trim()}>
            افزودن
          </button>
        </form>

        <MessageList ref={messageListRef} messages={messages} />

        <div className="form-actions">
          <button type="button" onClick={scrollListToTop}>
            رفتن به بالا
          </button>
          <button type="button" onClick={scrollListToBottom}>
            رفتن به پایین
          </button>
        </div>
      </div>
    </section>
  )
}
