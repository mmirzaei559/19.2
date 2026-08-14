import { forwardRef, useImperativeHandle, useRef, useState } from 'react'

export interface FieldState {
  name: string
  email: string
  age: string
}

export interface UserFormHandle {
  validate: () => boolean
  reset: () => void
  focusField: (name: keyof FieldState) => void
  getValues: () => FieldState
}

interface FieldErrors {
  name?: string
  email?: string
  age?: string
}

const FIELDS = ['name', 'email', 'age'] as const
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(name: keyof FieldState, value: string): string | undefined {
  switch (name) {
    case 'name':
      if (value.trim().length < 3) return 'نام باید حداقل ۳ حرف باشد'
      return undefined
    case 'email':
      if (!EMAIL_PATTERN.test(value.trim())) return 'ایمیل معتبر نیست'
      return undefined
    case 'age': {
      if (!value.trim()) return undefined
      const number = Number(value)
      if (Number.isNaN(number) || number < 1 || number > 120) return 'سن باید بین ۱ تا ۱۲۰ باشد'
      return undefined
    }
    default:
      return undefined
  }
}

const EMPTY_FORM: FieldState = { name: '', email: '', age: '' }

export const UserForm = forwardRef<UserFormHandle>(function UserForm(_props, ref) {
  const [values, setValues] = useState<FieldState>(EMPTY_FORM)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [touched, setTouched] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const ageRef = useRef<HTMLInputElement>(null)

  useImperativeHandle(
    ref,
    () => ({
      validate(): boolean {
        const nextErrors: FieldErrors = {
          name: validateField('name', values.name),
          email: validateField('email', values.email),
          age: validateField('age', values.age),
        }
        setErrors(nextErrors)
        const valid = FIELDS.every((field) => nextErrors[field] === undefined)
        if (nextErrors.name) nameRef.current?.focus()
        else if (nextErrors.email) emailRef.current?.focus()
        else if (nextErrors.age) ageRef.current?.focus()
        return valid
      },
      reset() {
        setValues(EMPTY_FORM)
        setErrors({})
        setTouched(false)
        nameRef.current?.focus()
      },
      focusField(fieldName) {
        if (fieldName === 'name') nameRef.current?.focus()
        else if (fieldName === 'email') emailRef.current?.focus()
        else ageRef.current?.focus()
      },
      getValues() {
        return { ...values }
      },
    }),
    [values],
  )

  function handleChange(fieldName: keyof FieldState, value: string) {
    setValues((current) => ({ ...current, [fieldName]: value }))
    if (touched) {
      setErrors((current) => ({ ...current, [fieldName]: validateField(fieldName, value) }))
    }
  }

  function handleBlur(fieldName: keyof FieldState) {
    setTouched(true)
    setErrors((current) => ({ ...current, [fieldName]: validateField(fieldName, values[fieldName]) }))
  }

  return (
    <form className="user-form" noValidate>
      <div className="field">
        <label htmlFor="field-name">نام</label>
        <input
          id="field-name"
          ref={nameRef}
          value={values.name}
          onChange={(event) => handleChange('name', event.target.value)}
          onBlur={() => handleBlur('name')}
          aria-invalid={errors.name !== undefined}
        />
        {errors.name && <small className="field-error">{errors.name}</small>}
      </div>

      <div className="field">
        <label htmlFor="field-email">ایمیل</label>
        <input
          id="field-email"
          ref={emailRef}
          type="email"
          value={values.email}
          onChange={(event) => handleChange('email', event.target.value)}
          onBlur={() => handleBlur('email')}
          aria-invalid={errors.email !== undefined}
        />
        {errors.email && <small className="field-error">{errors.email}</small>}
      </div>

      <div className="field">
        <label htmlFor="field-age">سن</label>
        <input
          id="field-age"
          ref={ageRef}
          type="number"
          value={values.age}
          onChange={(event) => handleChange('age', event.target.value)}
          onBlur={() => handleBlur('age')}
          aria-invalid={errors.age !== undefined}
        />
        {errors.age && <small className="field-error">{errors.age}</small>}
      </div>
    </form>
  )
})
