import { useRef, useState } from 'react'
import { UserForm, type FieldState, type UserFormHandle } from './UserForm'

export function FormDemo() {
  const formRef = useRef<UserFormHandle>(null)
  const [status, setStatus] = useState<string | null>(null)
  const [preview, setPreview] = useState<FieldState | null>(null)

  function handleValidate() {
    const valid = formRef.current?.validate() ?? false
    setStatus(valid ? 'فرم معتبر است.' : 'فرم نامعتبر است — فیلد اولِ خطادار فوکوس شد.')
  }

  function handleSubmit() {
    const valid = formRef.current?.validate() ?? false
    if (!valid) return
    setPreview(formRef.current?.getValues() ?? null)
    setStatus('فرم با موفقیت ارسال شد.')
  }

  return (
    <section className="scenario">
      <h2>سناریوی ۳: useImperativeHandle</h2>
      <p className="scenario-desc">
        کامپوننت <code>UserForm</code> یک API دستوری (validate, reset, focusField, getValues) را از
        طریق <code>useImperativeHandle</code> در اختیار والد قرار می‌دهد.
      </p>

      <UserForm ref={formRef} />

      <div className="form-actions">
        <button type="button" onClick={handleValidate}>
          اعتبارسنجی
        </button>
        <button type="button" onClick={() => formRef.current?.focusField('email')}>
          تمرکز روی ایمیل
        </button>
        <button type="button" onClick={() => formRef.current?.focusField('age')}>
          تمرکز روی سن
        </button>
        <button type="button" onClick={() => formRef.current?.reset()}>
          Reset
        </button>
        <button type="button" onClick={handleSubmit}>
          Submit
        </button>
      </div>

      {status && <p className="form-status">{status}</p>}
      {preview && (
        <pre className="form-preview">{JSON.stringify(preview, null, 2)}</pre>
      )}
    </section>
  )
}
