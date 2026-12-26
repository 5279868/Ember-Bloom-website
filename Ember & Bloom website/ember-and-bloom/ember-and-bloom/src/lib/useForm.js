import { useState } from 'react'

/** Minimal form state. validators: { field: (value) => '' | 'message' } */
export function useForm(initial, validators) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const bind = (name) => ({
    value: values[name],
    error: errors[name],
    onChange: (e) => {
      const v = e.target.value
      setValues((s) => ({ ...s, [name]: v }))
      // Once a field has shown an error, re-check it as it is corrected.
      if (errors[name]) setErrors((s) => ({ ...s, [name]: validators[name](v) }))
    },
  })
  const onSubmit = (e) => {
    e.preventDefault()
    const next = Object.fromEntries(Object.entries(validators).map(([k, fn]) => [k, fn(values[k])]))
    setErrors(next)
    const bad = Object.keys(next).find((k) => next[k])
    if (bad) e.currentTarget.querySelector(`[name="${bad}"]`)?.focus()
    else setSent(true)
  }
  return { values, bind, onSubmit, sent }
}
