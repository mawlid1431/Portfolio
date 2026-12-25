import { labelClass } from "@/lib/admin/hooks";

/** Read-only label/value pair shown in the "view" state of admin modals. */
export default function AdminViewField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <p className="mt-1 whitespace-pre-wrap break-words text-sm text-cream">
        {value}
      </p>
    </div>
  );
}
