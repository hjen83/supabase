import { FC, useState } from 'react'
import { Button, Input_Shadcn_, Label_Shadcn_, cn } from 'ui'
import supabase from '~/lib/supabase'

interface Props {
  className?: string
}

const isValidEmail = (email: string): boolean => {
  const emailPattern = /[^@\s]+@[^@\s]+\.[^@\s]+/
  return emailPattern.test(email)
}

const LeadForm: FC<Props> = ({ className }) => {
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address')
      return
    }

    setIsSubmitting(true)
    const { error } = await supabase.from('email_leads').insert({ email })
    if (error) {
      setError('Something went wrong. Please try again.')
    } else {
      setSuccess(true)
      setEmail('')
    }
    setIsSubmitting(false)
  }

  if (success) {
    return <p className={cn('text-sm', className)}>Thanks for signing up!</p>
  }

  return (
    <form onSubmit={handleSubmit} className={cn('flex flex-col gap-2', className)}>
      <Label_Shadcn_ htmlFor="email">Email</Label_Shadcn_>
      <Input_Shadcn_
        id="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      {error && <p className="text-foreground-lighter text-sm">{error}</p>}
      <Button htmlType="submit" disabled={isSubmitting} loading={isSubmitting}>
        Notify me
      </Button>
    </form>
  )
}

export default LeadForm
