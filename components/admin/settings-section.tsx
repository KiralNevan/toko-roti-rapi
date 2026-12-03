"use client";

import { useActionState } from "react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import type { SettingsActionState } from "@/lib/validations/settings";

import { updateSettings } from "@/app/(admin)/admin/(dashboard)/pengaturan/actions";

const initialState: SettingsActionState = {};

export function SettingsSection({
  section,
  title,
  description,
  children,
}: {
  section: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  const [state, formAction, pending] = useActionState(
    updateSettings,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="border-border bg-surface rounded-lg border p-5 shadow-sm md:p-6"
    >
      <input type="hidden" name="section" value={section} />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-cocoa text-xl font-semibold">{title}</h2>
          <p className="text-muted-foreground mt-1 max-w-2xl text-sm">
            {description}
          </p>
        </div>
      </div>

      {state.message ? (
        <div
          role="alert"
          className="bg-danger/10 text-danger mt-4 rounded-md px-4 py-3 text-sm font-medium"
        >
          {state.message}
          {state.fieldErrors ? (
            <ul className="mt-1 list-disc pl-5 text-xs">
              {Object.entries(state.fieldErrors).map(([field, message]) => (
                <li key={field}>{message}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <div className="mt-5">{children}</div>

      <div className="border-border mt-5 border-t pt-4">
        <Button type="submit" disabled={pending}>
          {pending ? "Menyimpan…" : "Simpan bagian ini"}
        </Button>
      </div>
    </form>
  );
}
