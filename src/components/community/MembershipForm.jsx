import { useId, useRef, useState } from 'react'
import { communityContent } from '../../content/community'
import { EMPTY_MEMBERSHIP, membershipEndpoint, submitMembership, validateMembership } from '../../lib/membership'
import { cx } from '../../lib/format'
import Button from '../common/Button'

const FIELD_ORDER = ['fullName', 'email', 'location', 'interest', 'experience', 'github', 'reason']

function Field({ id, label, optional, hint, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-navy">
        {label}
        {optional ? <span className="ml-1 font-normal text-muted">(optional)</span> : <span className="sr-only"> (required)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

/**
 * Membership registration form. Registrations are sent to the configured
 * endpoint. Without one, the form says so plainly and never reports a fake success.
 */
export default function MembershipForm({ endpoint = membershipEndpoint }) {
  const baseId = useId()
  const [values, setValues] = useState(EMPTY_MEMBERSHIP)
  const [errors, setErrors] = useState({})
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState('idle') // idle | submitting | success | error | unavailable
  const formRef = useRef(null)
  const statusRef = useRef(null)
  const { interests, experienceLevels } = communityContent.membership

  const fieldId = (name) => `${baseId}-${name}`

  const describedBy = (name, hasHint) =>
    errors[name] ? `${fieldId(name)}-error` : hasHint ? `${fieldId(name)}-hint` : undefined

  const update = (event) => {
    const { name, value } = event.target
    const next = { ...values, [name]: value }
    setValues(next)
    if (attempted) setErrors(validateMembership(next))
    if (status === 'unavailable' || status === 'error') setStatus('idle')
  }

  const focusStatus = () => requestAnimationFrame(() => statusRef.current?.focus())

  const onSubmit = async (event) => {
    event.preventDefault()
    setAttempted(true)
    const found = validateMembership(values)
    setErrors(found)

    const firstInvalid = FIELD_ORDER.find((name) => found[name])
    if (firstInvalid) {
      formRef.current?.elements.namedItem(firstInvalid)?.focus()
      return
    }

    if (!endpoint) {
      setStatus('unavailable')
      focusStatus()
      return
    }

    setStatus('submitting')
    try {
      await submitMembership(values, endpoint)
      setStatus('success')
      setValues(EMPTY_MEMBERSHIP)
      setAttempted(false)
    } catch {
      setStatus('error')
    }
    focusStatus()
  }

  if (status === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="card p-8 sm:p-10">
        <p className="eyebrow">Registration received</p>
        <h3 className="mt-3 text-2xl font-bold tracking-tight">Thank you for registering.</h3>
        <p className="mt-3 leading-relaxed text-muted">
          Your details have been submitted. You will be contacted about upcoming community activities.
        </p>
      </div>
    )
  }

  const errorCount = Object.keys(errors).length
  const inputProps = (name, hasHint = false) => ({
    id: fieldId(name),
    name,
    value: values[name],
    onChange: update,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': describedBy(name, hasHint),
  })

  return (
    <div className="card p-6 sm:p-10">
      {!endpoint && (
        <div className="mb-8 rounded-xl border border-dashed border-navy-300 bg-navy-100/50 px-5 py-4 text-sm leading-relaxed text-navy">
          <p className="font-semibold">Online registration is not open yet.</p>
          <p className="mt-1">
            The registration system is still being set up. You can preview the form, but details entered here will not be
            sent or stored.
          </p>
        </div>
      )}

      <form ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby="join-title" className="grid gap-6">
        {attempted && errorCount > 0 && (
          <div role="alert" className="rounded-xl border border-danger/40 bg-danger/5 px-5 py-4 text-sm text-danger-strong">
            Please correct {errorCount === 1 ? '1 field' : `${errorCount} fields`} below before submitting.
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2">
          <Field id={fieldId('fullName')} label="Full name" error={errors.fullName}>
            <input {...inputProps('fullName')} type="text" autoComplete="name" required className="form-input" />
          </Field>
          <Field id={fieldId('email')} label="Email" error={errors.email}>
            <input {...inputProps('email')} type="email" autoComplete="email" required className="form-input" />
          </Field>
          <Field id={fieldId('location')} label="City or country" error={errors.location}>
            <input {...inputProps('location')} type="text" autoComplete="address-level2" required className="form-input" />
          </Field>
          <Field id={fieldId('interest')} label="Area of interest" error={errors.interest}>
            <select {...inputProps('interest')} required className={cx('form-input', !values.interest && 'text-grey-500')}>
              <option value="">Choose an area</option>
              {interests.map((interest) => (
                <option key={interest} value={interest} className="text-charcoal">
                  {interest}
                </option>
              ))}
            </select>
          </Field>
          <Field id={fieldId('experience')} label="Technical skills or experience level" error={errors.experience}>
            <select
              {...inputProps('experience')}
              required
              className={cx('form-input', !values.experience && 'text-grey-500')}
            >
              <option value="">Choose a level</option>
              {experienceLevels.map((level) => (
                <option key={level} value={level} className="text-charcoal">
                  {level}
                </option>
              ))}
            </select>
          </Field>
          <Field
            id={fieldId('github')}
            label="GitHub profile"
            optional
            hint="Your username or profile link."
            error={errors.github}
          >
            <input
              {...inputProps('github', true)}
              type="text"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              className="form-input"
            />
          </Field>
        </div>

        <Field id={fieldId('reason')} label="Why do you want to join?" hint="At least 20 characters." error={errors.reason}>
          <textarea {...inputProps('reason', true)} rows={5} required className="form-input resize-y" />
        </Field>

        <div className="flex flex-col gap-4 border-t border-grey-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">We ask only for what we need to welcome you and suggest relevant activities.</p>
          <Button type="submit" disabled={status === 'submitting'} className="shrink-0">
            {status === 'submitting' ? 'Submitting…' : 'Submit registration'}
          </Button>
        </div>

        {(status === 'unavailable' || status === 'error') && (
          <div
            ref={statusRef}
            tabIndex={-1}
            role="status"
            className="rounded-xl border border-grey bg-offwhite px-5 py-4 text-sm leading-relaxed text-charcoal"
          >
            {status === 'unavailable' ? (
              <>
                <p className="font-semibold text-navy">Your details look good, but they have not been sent.</p>
                <p className="mt-1">
                  Online registration is not connected yet, so nothing was submitted or stored. Please check back soon.
                </p>
              </>
            ) : (
              <>
                <p className="font-semibold text-navy">Something went wrong and your registration was not received.</p>
                <p className="mt-1">Please check your connection and try again.</p>
              </>
            )}
          </div>
        )}
      </form>
    </div>
  )
}
