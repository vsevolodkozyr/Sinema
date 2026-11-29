import { Minus, Plus } from "lucide-react";

interface Props {
  price?: number;
  name?: string;
  description?: string;
  value?: number;
  max?: number;
  onChange?: (value: number) => void;
}

export function SelectTicket({
  name = "Adult",
  price = 10,
  description = "Valid for persons under 12 years",
  value = 10,
  max = Number.POSITIVE_INFINITY,
  onChange,
}: Props) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-md border border-neutral-700 bg-black/10 p-3 transition-colors focus-within:border-neutral-500">
      <div className="min-w-0">
        <p className="typo-body-m">{name}</p>
        <p className="mt-1 typo-body-xs text-neutral-300">{description}</p>
        <p className="mt-2 typo-body-s text-primary-100">${price.toFixed(2)}</p>
      </div>
      <div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={`Remove ${name} ticket`}
            disabled={!onChange || value <= 0}
            onClick={() => onChange?.(value - 1)}
            className="flex size-11 items-center justify-center rounded-full border border-neutral-600 text-neutral-100 transition-colors hover:border-primary-500 hover:text-primary-500 focus-visible:outline-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Minus aria-hidden="true" className="size-4" />
          </button>
          <output
            aria-label={`${name} tickets`}
            className="min-w-5 text-center typo-button-m tabular-nums text-neutral-50"
          >
            {value}
          </output>
          <button
            type="button"
            aria-label={`Add ${name} ticket`}
            disabled={!onChange || value >= max}
            onClick={() => onChange?.(value + 1)}
            className="flex size-11 items-center justify-center rounded-full border border-neutral-600 text-neutral-100 transition-colors hover:border-primary-500 hover:text-primary-500 focus-visible:outline-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Plus aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
