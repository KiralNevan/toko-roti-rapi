"use client";

import { deletePackage } from "@/app/(admin)/admin/(dashboard)/paket/actions";
import { Button } from "@/components/ui/button";

export function DeletePackageButton({
  id,
  name,
}: {
  id: number;
  name: string;
}) {
  return (
    <form
      action={deletePackage}
      onSubmit={(event) => {
        if (!window.confirm(`Hapus paket "${name}"? Tindakan ini permanen.`)) {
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
