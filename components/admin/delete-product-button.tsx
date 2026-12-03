"use client";

import { Button } from "@/components/ui/button";
import { deleteProduct } from "@/app/(admin)/admin/(dashboard)/produk/actions";

export function DeleteProductButton({
  id,
  name,
}: {
  id: number;
  name: string;
}) {
  return (
    <form
      action={deleteProduct}
      onSubmit={(event) => {
        if (!window.confirm(`Hapus produk "${name}"? Tindakan ini permanen.`)) {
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
