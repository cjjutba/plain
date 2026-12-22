"use client";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormLabel, FormMessage, FormSubmit } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";

export default function FormDemo() {
  return (
    <Form
      className="w-full max-w-[300px] gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        toast.success("Invite sent");
        e.currentTarget.reset();
      }}
    >
      <FormField name="email">
        <FormLabel>Email</FormLabel>
        <FormControl asChild>
          <Input type="email" required placeholder="sam@acme.co" />
        </FormControl>
        <FormMessage match="valueMissing">Enter an email address.</FormMessage>
        <FormMessage match="typeMismatch">That does not look like an email.</FormMessage>
      </FormField>
      <FormField name="note">
        <FormLabel>Note</FormLabel>
        <FormControl asChild>
          <Textarea required minLength={10} rows={2} placeholder="Why are you inviting them?" />
        </FormControl>
        <FormMessage match="valueMissing">Add a short note.</FormMessage>
        <FormMessage match="tooShort">Write at least 10 characters.</FormMessage>
      </FormField>
      <FormSubmit asChild>
        <Button className="justify-self-start">Send invite</Button>
      </FormSubmit>
    </Form>
  );
}
