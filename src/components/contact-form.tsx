import { useState } from 'react'
import { revalidateLogic, useForm } from '@tanstack/react-form'
import { useServerFn } from '@tanstack/react-start'
import { z } from 'zod'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { sendContactEmail } from '@/lib/contact.functions'

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: 'Name must be at least 2 characters' })
    .max(100, { message: 'Name must be less than 100 characters' }),
  email: z
    .string()
    .trim()
    .email({ message: 'Please enter a valid email address' })
    .max(255, { message: 'Email must be less than 255 characters' }),
  subject: z
    .string()
    .trim()
    .min(3, { message: 'Subject must be at least 3 characters' })
    .max(200, { message: 'Subject must be less than 200 characters' }),
  message: z
    .string()
    .trim()
    .min(10, { message: 'Message must be at least 10 characters' })
    .max(2000, { message: 'Message must be less than 2000 characters' }),
})

const fieldClassName =
  'rounded-xl border-border bg-background/50 text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:ring-primary'

function firstErrorMessage(errors: ReadonlyArray<unknown>) {
  const error = errors[0]
  if (!error || typeof error !== 'object' || !('message' in error)) {
    return undefined
  }
  return typeof error.message === 'string' ? error.message : undefined
}

export function ContactForm() {
  const [isSuccess, setIsSuccess] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const sendEmail = useServerFn(sendContactEmail)

  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
    validationLogic: revalidateLogic(),
    validators: {
      onDynamic: contactSchema,
    },
    onSubmit: async ({ value, formApi }) => {
      setServerError(null)
      try {
        const data = contactSchema.parse(value)
        const result = await sendEmail({ data })
        if (result.success) {
          setIsSuccess(true)
          formApi.reset()
        } else {
          setServerError(result.error)
        }
      } catch (error) {
        setServerError(
          error instanceof Error
            ? error.message
            : 'Something went wrong. Please try again.',
        )
      }
    },
  })

  if (isSuccess) {
    return (
      <div className="animate-fade-in rounded-2xl border border-primary/20 bg-surface p-8 text-center md:p-12">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle2 className="h-8 w-8 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-foreground">Message Sent!</h3>
        <p className="mt-3 text-muted-foreground">
          Thanks for reaching out. I'll get back to you as soon as possible.
        </p>
        <Button
          onClick={() => setIsSuccess(false)}
          className="mt-6 rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Send Another Message
        </Button>
      </div>
    )
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        event.stopPropagation()
        void form.handleSubmit()
      }}
      className="animate-fade-in-up space-y-6 rounded-2xl border border-border bg-surface p-6 md:p-10"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <form.Field name="name">
          {(field) => {
            const error = firstErrorMessage(field.state.meta.errors)
            return (
              <div className="space-y-2">
                <Label htmlFor={field.name} className="text-foreground">
                  Name
                </Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  placeholder="Your name"
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? 'name-error' : undefined}
                  className={fieldClassName}
                />
                {error && (
                  <p
                    id="name-error"
                    role="alert"
                    className="text-sm text-destructive"
                  >
                    {error}
                  </p>
                )}
              </div>
            )
          }}
        </form.Field>

        <form.Field name="email">
          {(field) => {
            const error = firstErrorMessage(field.state.meta.errors)
            return (
              <div className="space-y-2">
                <Label htmlFor={field.name} className="text-foreground">
                  Email
                </Label>
                <Input
                  id={field.name}
                  name={field.name}
                  type="email"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  placeholder="you@example.com"
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? 'email-error' : undefined}
                  className={fieldClassName}
                />
                {error && (
                  <p
                    id="email-error"
                    role="alert"
                    className="text-sm text-destructive"
                  >
                    {error}
                  </p>
                )}
              </div>
            )
          }}
        </form.Field>
      </div>

      <form.Field name="subject">
        {(field) => {
          const error = firstErrorMessage(field.state.meta.errors)
          return (
            <div className="space-y-2">
              <Label htmlFor={field.name} className="text-foreground">
                Subject
              </Label>
              <Input
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                placeholder="What's this about?"
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'subject-error' : undefined}
                className={fieldClassName}
              />
              {error && (
                <p
                  id="subject-error"
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {error}
                </p>
              )}
            </div>
          )
        }}
      </form.Field>

      <form.Field name="message">
        {(field) => {
          const error = firstErrorMessage(field.state.meta.errors)
          return (
            <div className="space-y-2">
              <Label htmlFor={field.name} className="text-foreground">
                Message
              </Label>
              <Textarea
                id={field.name}
                name={field.name}
                rows={6}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(event) => field.handleChange(event.target.value)}
                placeholder="Tell me about your project, opportunity, or question..."
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'message-error' : undefined}
                className={`resize-none ${fieldClassName}`}
              />
              {error && (
                <p
                  id="message-error"
                  role="alert"
                  className="text-sm text-destructive"
                >
                  {error}
                </p>
              )}
            </div>
          )
        }}
      </form.Field>

      {serverError && (
        <div
          role="alert"
          className="rounded-xl border border-destructive/20 bg-destructive/10 p-4 text-sm text-destructive"
        >
          {serverError}
        </div>
      )}

      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-primary py-6 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_30px_-8px_var(--glow)] disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="mr-2 h-5 w-5" />
                Send Message
              </>
            )}
          </Button>
        )}
      </form.Subscribe>
    </form>
  )
}
