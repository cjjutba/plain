"use client"

import * as React from "react"
import { Form as FormPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/*
 * A form that checks itself with the browser's own rules: required, type,
 * pattern, minLength. A FormMessage shows when its rule fails, and the
 * first invalid field takes focus on submit. No form library needed.
 */
function Form({ className, ref, ...props }: React.ComponentProps<typeof FormPrimitive.Root>) {
  const own = React.useRef<HTMLFormElement>(null)
  React.useImperativeHandle(ref, () => own.current!, [])

  /*
   * After a press the browser tells the wrong fields one by one, and React draws the whole
   * form after each. Asked for by a script the same check tells them all in one go, so they
   * are drawn once. On the window, because every other handler of the press comes first.
   */
  React.useEffect(() => {
    const press = (event: MouseEvent) => {
      const button = event.target instanceof Element && event.target.closest<HTMLButtonElement | HTMLInputElement>("button, input")
      const form = own.current
      if (event.defaultPrevented || !form || !button || button.form !== form || button.type !== "submit") return
      if (button.disabled || button.formNoValidate || form.noValidate || !form.matches(":invalid")) return
      event.preventDefault()
      form.requestSubmit(button)
    }
    window.addEventListener("click", press)
    return () => window.removeEventListener("click", press)
  }, [])

  return <FormPrimitive.Root data-slot="form" ref={own} className={cn("flex flex-col gap-5", className)} {...props} />
}

function FormField({ className, ...props }: React.ComponentProps<typeof FormPrimitive.Field>) {
  return (
    <FormPrimitive.Field
      data-slot="form-field"
      className={cn("group flex min-w-0 flex-col gap-1.5", className)}
      {...props}
    />
  )
}

function FormLabel({ className, ...props }: React.ComponentProps<typeof FormPrimitive.Label>) {
  return (
    <FormPrimitive.Label
      data-slot="form-label"
      className={cn("text-[13px] leading-none font-medium wrap-break-word text-ink select-none data-[invalid]:text-danger-ink", className)}
      {...props}
    />
  )
}

/**
 * Wraps the control. Use asChild with Input, Textarea or a native select. Radix
 * marks a control as invalid only for a server error, so a failed browser rule
 * adds aria-invalid here, and the field turns red as it does everywhere else.
 */
function FormControl(props: React.ComponentProps<typeof FormPrimitive.Control>) {
  return (
    <FormPrimitive.ValidityState name={props.name}>
      {(validity) => (
        <FormPrimitive.Control data-slot="form-control" {...(validity?.valid === false && { "aria-invalid": true })} {...props} />
      )}
    </FormPrimitive.ValidityState>
  )
}

function FormDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p data-slot="form-description" className={cn("text-[13px] leading-snug wrap-break-word text-ink-2", className)} {...props} />
  )
}

/** Shows when `match` fails: "valueMissing", "typeMismatch", "tooShort", or a function. */
function FormMessage({ className, ...props }: React.ComponentProps<typeof FormPrimitive.Message>) {
  return (
    <FormPrimitive.Message
      data-slot="form-message"
      className={cn("text-[13px] leading-snug wrap-break-word text-danger-ink animate-in fade-in-0 slide-in-from-top-1 duration-(--motion-base) ease-plain motion-reduce:[--tw-enter-translate-y:0]!", className)}
      {...props}
    />
  )
}

/** The submit button. Use asChild with Button. */
function FormSubmit(props: React.ComponentProps<typeof FormPrimitive.Submit>) {
  return <FormPrimitive.Submit data-slot="form-submit" {...props} />
}

export { Form, FormControl, FormDescription, FormField, FormLabel, FormMessage, FormSubmit }
