import { Info } from 'lucide-react'

const caretDownIcon = new URL('../assets/tabler_caret-down-filled.svg', import.meta.url).href

type Props = {
  setView?: (v: 'orders') => void
}

/* ─── Form field data ─────────────────────────────────── */
const sections = [
  {
    title: 'Order Information',
    fields: [
      { label: 'Service Type', placeholder: 'Select service type' },
      { label: 'Order Type', placeholder: 'Select order type' },
    ],
  },
  {
    title: 'Route Details',
    fields: [
      { label: 'From', placeholder: 'Select origin branch' },
      { label: 'To', placeholder: 'Select destination' },
    ],
  },
  {
    title: 'Customer Details',
    fields: [
      { label: 'Customer Name', placeholder: 'Enter customer name' },
      { label: 'Contact Number', placeholder: '+977 98XXXXXXXX' },
      { label: 'Alternate Number', placeholder: '+977 98XXXXXXXX (optional)' },
      { label: 'Address', placeholder: 'Enter delivery address' },
    ],
  },
  {
    title: 'Package Details',
    fields: [
      { label: 'Weight (kg)', placeholder: 'e.g. 1.5' },
      { label: 'COD Amount (Rs.)', placeholder: 'e.g. 1500' },
      { label: 'Package Type', placeholder: 'Select package type' },
      { label: 'Delivery Instruction', placeholder: 'Any special instructions' },
    ],
  },
]

/* ─── Sub-components ──────────────────────────────────── */
function RequiredLabel({ children }: { children: string }) {
  return (
    <span className="flex items-center gap-0.5 text-[12px] font-semibold leading-4 text-[#030712]">
      {children}
      <span className="text-[#DC2626]">*</span>
    </span>
  )
}

function SelectField({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="flex min-w-0 flex-col gap-[8px]">
      <RequiredLabel>{label}</RequiredLabel>
      <button
        type="button"
        className="flex h-[40px] w-full items-center justify-between rounded border border-[#D1D5DB] bg-white px-[12px] text-left text-[14px] leading-5 text-[#6B7280] transition-colors hover:border-[#C2410C] hover:bg-[#FFF7ED]"
      >
        <span className="truncate">{placeholder}</span>
        <img src={caretDownIcon} alt="" className="h-4 w-4 shrink-0 opacity-60" />
      </button>
    </label>
  )
}

function InputField({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="flex min-w-0 flex-col gap-[8px]">
      <RequiredLabel>{label}</RequiredLabel>
      <input
        type="text"
        placeholder={placeholder}
        className="h-[40px] w-full rounded border border-[#D1D5DB] bg-white px-[12px] text-[14px] leading-5 text-[#030912] placeholder:text-[#6B7280] outline-none transition-colors focus:border-[#C2410C]"
      />
    </label>
  )
}

function FormSection({
  title,
  fields,
}: {
  title: string
  fields: Array<{ label: string; placeholder: string }>
}) {
  // fields that are selects vs plain inputs
  const selectFields = ['Service Type', 'Order Type', 'From', 'To', 'Package Type']
  const sectionHeight = fields.length > 2 ? 'h-[208px]' : 'h-[128px]'

  return (
    <section className={`${sectionHeight} rounded-lg border border-[#D1D5DB] bg-white p-[16px]`}>
      <div className="mb-[12px] text-[14px] font-bold leading-5 text-[#030712]" role="heading" aria-level={2}>
        {title}
      </div>
      <div className="grid grid-cols-2 gap-x-[16px] gap-y-[16px]">
        {fields.map((field) =>
          selectFields.includes(field.label) ? (
            <SelectField key={field.label} {...field} />
          ) : (
            <InputField key={field.label} {...field} />
          )
        )}
      </div>
    </section>
  )
}

/* ─── Main component ──────────────────────────────────── */
export default function NewOrder({ setView }: Props) {
  const branch = ''

  return (
    <section className="flex w-full flex-col gap-[16px] pb-[32px]">
      {/* Page header */}
      <header className="flex w-full flex-col gap-[8px]">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="text-[24px] font-semibold leading-8 text-[#030712]" role="heading" aria-level={1}>
              Create Order
            </div>
            <p className="text-[16px] leading-6 text-[#6B7280]">Set up and submit new package orders through the system.</p>
          </div>
        </div>
      </header>

      {/* Two-column layout */}
      <div className="grid w-full grid-cols-[599px_435px] items-start gap-[68px]">
        {/* Left: form sections */}
        <div className="flex flex-col gap-[16px]">
          {sections.map((section) => (
            <FormSection key={section.title} {...section} />
          ))}
        </div>

        {/* Right: sidebar panels */}
        <aside className="flex flex-col gap-[16px]">
          {/* Lookup Branch */}
          <section className="h-[100px] rounded-lg border border-[#D1D5DB] bg-white p-[16px]">
            <div className="mb-[8px] text-[14px] font-bold leading-5 text-[#030712]" role="heading" aria-level={2}>
              Lookup Branch
            </div>
            <button
              type="button"
              className="flex h-[40px] w-full items-center justify-between rounded border border-[#D1D5DB] bg-white px-[12px] text-left text-[14px] leading-5 text-[#6B7280] transition-colors hover:border-[#C2410C] hover:bg-[#FFF7ED]"
            >
              <span className="truncate">{branch || 'Select branch'}</span>
              <img src={caretDownIcon} alt="" className="h-4 w-4 shrink-0 opacity-60" />
            </button>
          </section>

          {/* Order Summary */}
          <section className="mt-[163px] flex h-[252px] flex-col gap-[16px] rounded-lg border border-[#D1D5DB] bg-white p-[16px]">
            <div className="text-center text-[14px] font-bold uppercase tracking-wide text-[#030712]" role="heading" aria-level={2}>
              Order Summary
            </div>

            <div className="flex flex-col gap-[16px]">
              <div className="flex items-center justify-between">
                <span className="text-[16px] font-medium uppercase leading-6 text-[#030712]">Weight</span>
                <span className="text-[16px] font-semibold leading-6 text-[#030712]">— kg</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[16px] font-medium uppercase leading-6 text-[#030712]">Delivery Charge</span>
                <span className="text-[16px] font-semibold leading-6 text-[#030712]">Rs. —</span>
              </div>
              <div className="h-px bg-[#D1D5DB]" />
              <div className="flex items-center justify-between">
                <span className="text-[16px] font-semibold uppercase leading-6 text-[#030712]">Total Payable</span>
                <span className="text-[16px] font-bold leading-6 text-[#C2410C]">Rs. —</span>
              </div>
            </div>

            {/* Info banner */}
            <div className="flex gap-2.5 rounded-md border border-[#FDBA74] bg-[#FFEDD5] p-2.5">
              <Info size={15} className="mt-0.5 shrink-0 text-[#C2410C]" />
              <p className="text-[12px] leading-4 text-[#C2410C]">
                Charges will be calculated automatically based on the details provided.
              </p>
            </div>
          </section>

          {/* Action buttons */}
          <div className="flex gap-[16px]">
            <button
              type="button"
              className="h-9 flex-1 rounded bg-[#C2410C] px-4 text-[14px] font-medium leading-5 text-white transition-colors hover:bg-[#9A3412]"
            >
              Create Order
            </button>
            <button
              type="button"
              onClick={() => setView?.('orders')}
              className="h-9 rounded border border-[#D1D5DB] bg-white px-4 text-[14px] font-medium leading-5 text-[#374151] transition-colors hover:bg-[#F9FAFB]"
            >
              Cancel
            </button>
          </div>
        </aside>
      </div>
    </section>
  )
}
