"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import SectionHead from "@/components/SectionHead";
import { BookButton } from "@/components/Buttons";
import { formatNumber, loanFromPayment, monthlyPayment, parseNumber, usd, vaFundingFee, type VaUse } from "@/lib/mortgage";

/* ---------- Shared pieces ---------- */

type Slider = { min: number; max: number; step: number; value?: number; onChange?: (n: number) => void };
type FieldProps = {
  label: string;
  value: number;
  onChange: (n: number) => void;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  slider?: Slider;
  hint?: string;
};

function Field({ label, value, onChange, prefix, suffix, min, max, slider, hint }: FieldProps) {
  const id = useId();
  // While a person types, keep exactly what they typed. Otherwise show the formatted number.
  const [draft, setDraft] = useState<string | null>(null);
  return (
    <div className="fld">
      <div className="fld-top">
        <label htmlFor={id}>{label}</label>
        <span className="inp">
          {prefix && <b>{prefix}</b>}
          <input
            id={id}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={draft ?? formatNumber(value)}
            aria-describedby={hint ? `${id}-hint` : undefined}
            onChange={(e) => {
              setDraft(e.target.value);
              onChange(parseNumber(e.target.value, min, max));
            }}
            onBlur={() => setDraft(null)}
          />
          {suffix && <b>{suffix}</b>}
        </span>
      </div>
      {slider && (
        <input
          type="range"
          aria-label={`${label} slider`}
          min={slider.min}
          max={slider.max}
          step={slider.step}
          value={slider.value ?? value}
          onChange={(e) => (slider.onChange ?? onChange)(Number(e.target.value))}
        />
      )}
      {hint && <small id={`${id}-hint`}>{hint}</small>}
    </div>
  );
}

const RateField = ({ value, onChange }: { value: number; onChange: (n: number) => void }) => (
  <Field label="Interest Rate" suffix="%" value={value} onChange={onChange} max={25} slider={{ min: 2, max: 12, step: 0.125 }} />
);
const TermField = ({ value, onChange }: { value: number; onChange: (n: number) => void }) => (
  <Field label="Loan Term" suffix="years" value={value} onChange={onChange} min={1} max={40} slider={{ min: 10, max: 30, step: 1 }} />
);

/** Home price and down payment move together: the percentage stays the same when the price changes. */
function usePriceAndDown(startPrice: number, startPercent: number) {
  const [price, setPriceOnly] = useState(startPrice);
  const [down, setDownOnly] = useState((startPrice * startPercent) / 100);
  const [percent, setPercentOnly] = useState(startPercent);
  const setPercent = (p: number) => {
    setPercentOnly(p);
    setDownOnly(Math.round((price * p) / 100));
  };
  const setPrice = (n: number) => {
    setPriceOnly(n);
    setDownOnly(Math.round((n * percent) / 100));
  };
  const setDown = (n: number) => {
    setDownOnly(n);
    setPercentOnly(price > 0 ? (n / price) * 100 : 0);
  };
  const fields = (
    <>
      <Field label="Home Price" prefix="$" value={price} onChange={setPrice} slider={{ min: 100000, max: 2000000, step: 5000 }} />
      <Field
        label="Down Payment"
        prefix="$"
        value={down}
        onChange={setDown}
        slider={{ min: 0, max: 50, step: 0.5, value: percent, onChange: setPercent }}
        hint={`${Math.round(percent * 100) / 100}% of the home price`}
      />
    </>
  );
  return { price, down, percent, setPercent, fields };
}

type ResultProps = { title: string; main: string; message?: string; rows: [string, string][]; note: string };

function Result({ title, main, message = "", rows, note }: ResultProps) {
  return (
    <div className="res">
      <p className="res-t">{title}</p>
      <p className="res-n"><output aria-live="polite">{main}</output></p>
      <p className="res-est">Estimate only — speak with Salem for exact figures.</p>
      <p className="res-msg" role="status">{message}</p>
      <dl>{rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
      <p className="res-note">{note}</p>
    </div>
  );
}

const Costs = ({ children }: { children: ReactNode }) => (
  <fieldset className="costs"><legend>Additional monthly costs</legend>{children}</fieldset>
);

/* ---------- Tab 1: Mortgage Payment ---------- */

function PaymentTab() {
  const { price, down, fields } = usePriceAndDown(500000, 20);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);
  const [tax, setTax] = useState(500);
  const [insurance, setInsurance] = useState(150);
  const [hoa, setHoa] = useState(0);
  const [pmi, setPmi] = useState(0);

  const loan = Math.max(0, price - down);
  const pi = monthlyPayment(loan, rate, term);
  const message =
    down > price
      ? "The down payment is more than the home price."
      : price > 0 && down / price < 0.2 && pmi === 0
        ? "Conventional loans with less than 20% down usually add PMI. Enter an amount to include it."
        : "";

  return (
    <>
      <div className="calc-in">
        {fields}
        <RateField value={rate} onChange={setRate} />
        <TermField value={term} onChange={setTerm} />
        <Costs>
          <Field label="Property Taxes" prefix="$" value={tax} onChange={setTax} />
          <Field label="Homeowners Insurance" prefix="$" value={insurance} onChange={setInsurance} />
          <Field label="HOA Fees" prefix="$" value={hoa} onChange={setHoa} />
          <Field label="PMI" prefix="$" value={pmi} onChange={setPmi} />
        </Costs>
      </div>
      <Result
        title="Total Monthly Payment"
        main={usd(pi + tax + insurance + hoa + pmi)}
        message={message}
        rows={[
          ["Principal & Interest", usd(pi)],
          ["Property Taxes", usd(tax)],
          ["Homeowners Insurance", usd(insurance)],
          ["HOA Fees", usd(hoa)],
          ["PMI", usd(pmi)],
          ["Loan Amount", usd(loan)],
        ]}
        note="The interest rate shown is an example you can change. It is not a rate offer."
      />
    </>
  );
}

/* ---------- Tab 2: Affordability ---------- */

function AffordabilityTab() {
  const [income, setIncome] = useState(120000);
  const [debt, setDebt] = useState(500);
  const [down, setDown] = useState(60000);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);
  const [limit, setLimit] = useState(36);
  const [tax, setTax] = useState(500);
  const [insurance, setInsurance] = useState(150);
  const [hoa, setHoa] = useState(0);
  const [mi, setMi] = useState(0);

  const other = tax + insurance + hoa + mi;
  const pi = Math.max(0, (income / 12) * (limit / 100) - debt - other);
  const loan = loanFromPayment(pi, rate, term);
  const ok = pi > 0;

  return (
    <>
      <div className="calc-in">
        <Field label="Yearly Household Income (before tax)" prefix="$" value={income} onChange={setIncome} slider={{ min: 30000, max: 500000, step: 1000 }} />
        <Field label="Monthly Debt Payments" prefix="$" value={debt} onChange={setDebt} slider={{ min: 0, max: 5000, step: 25 }} hint="Car loans, student loans, credit card minimums" />
        <Field label="Down Payment" prefix="$" value={down} onChange={setDown} slider={{ min: 0, max: 500000, step: 5000 }} />
        <RateField value={rate} onChange={setRate} />
        <TermField value={term} onChange={setTerm} />
        <Field label="Income Used for All Debts" suffix="%" value={limit} onChange={setLimit} min={1} max={65} slider={{ min: 25, max: 50, step: 1 }} hint="An example limit you can change. Lenders and loan programs set their own." />
        <Costs>
          <Field label="Property Taxes" prefix="$" value={tax} onChange={setTax} />
          <Field label="Homeowners Insurance" prefix="$" value={insurance} onChange={setInsurance} />
          <Field label="HOA Fees" prefix="$" value={hoa} onChange={setHoa} />
          <Field label="Mortgage Insurance" prefix="$" value={mi} onChange={setMi} />
        </Costs>
      </div>
      <Result
        title="Estimated Home Price"
        main={ok ? usd(loan + down) : "–"}
        message={ok ? "" : "With these numbers, debts and monthly costs use up the whole limit. Try changing them, or talk it through with Salem."}
        rows={[
          ["Estimated Loan Amount", usd(loan)],
          ["Down Payment", usd(down)],
          ["Principal & Interest", usd(pi)],
          ["Taxes, Insurance, HOA and MI", usd(other)],
          ["Total Monthly Housing Payment", ok ? usd(pi + other) : "–"],
        ]}
        note="This is simple math from the numbers you enter. It is not a pre-approval and does not check credit, reserves, or loan limits."
      />
    </>
  );
}

/* ---------- Tab 3: FHA / VA ---------- */

function GovernmentTab() {
  const [type, setType] = useState<"fha" | "va">("fha");
  const { price, down, percent, setPercent, fields } = usePriceAndDown(500000, 3.5);
  const [rate, setRate] = useState(6.5);
  const [term, setTerm] = useState(30);
  const [upfront, setUpfront] = useState(1.75);
  const [annual, setAnnual] = useState(0.55);
  const [use, setUse] = useState<VaUse>("first");
  const [tax, setTax] = useState(500);
  const [insurance, setInsurance] = useState(150);
  const [hoa, setHoa] = useState(0);
  const selectId = useId();

  const fha = type === "fha";
  const base = Math.max(0, price - down);
  const feePercent = fha ? upfront : vaFundingFee(use, percent);
  const fee = (base * feePercent) / 100;
  const pi = monthlyPayment(base + fee, rate, term);
  const mi = fha ? (base * annual) / 1200 : 0;
  const other = tax + insurance + hoa;
  const message =
    down > price
      ? "The down payment is more than the home price."
      : fha && percent + 1e-9 < 3.5
        ? "FHA loans start at 3.5% down."
        : "";

  const choose = (t: "fha" | "va") => {
    setType(t);
    setPercent(t === "fha" ? 3.5 : 0);
  };

  return (
    <>
      <div className="calc-in">
        <fieldset className="seg">
          <legend>Loan type</legend>
          <label><input type="radio" name="loan-type" checked={fha} onChange={() => choose("fha")} /><span>FHA</span></label>
          <label><input type="radio" name="loan-type" checked={!fha} onChange={() => choose("va")} /><span>VA</span></label>
        </fieldset>
        {fields}
        <RateField value={rate} onChange={setRate} />
        <TermField value={term} onChange={setTerm} />
        {fha ? (
          <div className="pair">
            <Field label="Upfront Mortgage Insurance" suffix="%" value={upfront} onChange={setUpfront} max={10} />
            <Field label="Annual Mortgage Insurance" suffix="%" value={annual} onChange={setAnnual} max={5} hint="Varies with loan size, term, and down payment" />
          </div>
        ) : (
          <div className="fld">
            <div className="fld-top">
              <label htmlFor={selectId}>VA Funding Fee</label>
              <select id={selectId} value={use} onChange={(e) => setUse(e.target.value as VaUse)}>
                <option value="first">First VA loan</option>
                <option value="again">Used a VA loan before</option>
                <option value="none">Exempt from the fee</option>
              </select>
            </div>
            <small>Some veterans, including many who receive VA disability compensation, do not pay this fee.</small>
          </div>
        )}
        <Costs>
          <Field label="Property Taxes" prefix="$" value={tax} onChange={setTax} />
          <Field label="Homeowners Insurance" prefix="$" value={insurance} onChange={setInsurance} />
          <Field label="HOA Fees" prefix="$" value={hoa} onChange={setHoa} />
        </Costs>
      </div>
      <Result
        title="Total Monthly Payment"
        main={usd(pi + mi + other)}
        message={message}
        rows={[
          ["Principal & Interest", usd(pi)],
          ["Monthly Mortgage Insurance", fha ? usd(mi) : "None"],
          ["Taxes, Insurance and HOA", usd(other)],
          ["Base Loan Amount", usd(base)],
          [`${fha ? "Upfront Mortgage Insurance" : "VA Funding Fee"} (${feePercent}%)`, usd(fee)],
          ["Total Loan Amount", usd(base + fee)],
        ]}
        note="The upfront fee is added to the loan in this estimate. Program fees can change, and eligibility and county loan limits are not checked here."
      />
    </>
  );
}

/* ---------- Section with tabs ---------- */

const TABS = [
  { id: "pay", label: "Mortgage Payment", Panel: PaymentTab },
  { id: "aff", label: "Affordability", Panel: AffordabilityTab },
  { id: "gov", label: "FHA / VA Loan", Panel: GovernmentTab },
];

export default function Calculator() {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const last = TABS.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = moves[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    buttons.current[next]?.focus();
  };

  return (
    <section className="sec surface" id="calculator">
      <div className="wrap">
        <SectionHead
          label="Calculator"
          title="Run the Numbers Before You Apply"
          text="Get a quick estimate, then speak with Salem to understand what the numbers actually mean for your situation."
        />
        <div className="calc-box">
          <div className="tabs" role="tablist" aria-label="Calculators" onKeyDown={onKeyDown}>
            {TABS.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => { buttons.current[i] = el; }}
                type="button"
                role="tab"
                id={`t-${t.id}`}
                aria-controls={`p-${t.id}`}
                aria-selected={i === active}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
              >
                {t.label}
              </button>
            ))}
          </div>
          {/* All panels stay mounted, so numbers are kept when switching tabs */}
          {TABS.map(({ id, Panel }, i) => (
            <div key={id} className="calc" role="tabpanel" id={`p-${id}`} aria-labelledby={`t-${id}`} tabIndex={0} hidden={i !== active}>
              <Panel />
            </div>
          ))}
        </div>
        <div className="after"><BookButton style="gold">Have Salem Review My Numbers</BookButton></div>
      </div>
    </section>
  );
}
