import { Minus, Plus } from "lucide-react";

interface Props {
  price?: number;
  name?: string;
  description?: string;
  value?: number;
}

export function SelectTicket({
  name = "Adult",
  price = 10,
  description = "Valid for persons under 12 years",
  value = 10,
}: Props) {
  return (
    <div className="grid grid-cols-[1fr_auto_auto] gap-3 rounded-sm p-3 border border-neutral-700 items-center">
      <div>
        <p className="typo-body-m">{name}</p>
        <p className="typo-body-xs text-neutral-300">{description}</p>
      </div>
      <div>
        <p className="typo-body-m text-neutral-300">${price}</p>
      </div>
      <div>
        <div className="flex items-center gap-2">
          <button>
            <Minus className="size-[24px] text-white" />
          </button>
          <h6 className="text-neutral-50 text-[16px]">{value}</h6>
          <button>
            <Plus className="size-[24px] text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
