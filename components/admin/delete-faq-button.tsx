"use client";

import { deleteFaq } from "@/app/(admin)/admin/(dashboard)/faq/actions";
import { Button } from "@/components/ui/button";

export function DeleteFaqButton({
  id,
  question,
}: {
  id: number;
  question: string;
}) {
  return (
    <form
      action={deleteFaq}
      onSubmit={(event) => {
        if (!window.confirm(`Hapus FAQ "${question}"?`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      <Button type="submit" variant="ghost" size="sm" className="text-danger">
        Hapus
      </Button>
    </form>
  );
}
