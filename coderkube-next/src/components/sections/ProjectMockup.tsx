export type ProjectMockVariant = "lynk" | "heu" | "acai" | "peeq";

export function HomeProjectDevice({
  variant,
}: {
  variant: ProjectMockVariant;
}) {
  switch (variant) {
    case "lynk":
      return (
        <div className="mock">
          <div className="flex items-center justify-between text-[9px] text-white/70">
            <span className="inline-flex items-center gap-1 font-medium text-[#6ef3a5] before:content-[''] before:h-[5px] before:w-[5px] before:rounded-full before:bg-live">
              Online
            </span>
            <span>09:41</span>
          </div>
          <div className="flex flex-col gap-1 rounded-[12px] bg-[linear-gradient(135deg,#231e56,#178bcc)] p-[10px]">
            <span className="text-[9px] opacity-85">Weekly Earnings</span>
            <strong className="text-[14px] font-semibold tracking-[-0.03em]">
              $1,240.50
            </strong>
          </div>
          <div className="flex flex-1 flex-col justify-between rounded-[12px] border border-white/7 bg-[#202024] p-2">
            <span className="text-[9px] text-white/65">
              Active Route · 4.2 km
            </span>
            <svg
              viewBox="0 0 100 40"
              aria-hidden="true"
              className="h-[42px] w-full fill-none stroke-accent-soft stroke-[2]"
              strokeLinecap="round"
            >
              <path d="M6 34 C30 34 32 8 62 12 C78 14 84 6 94 6" />
            </svg>
            <span className="text-[9px] text-white">Downtown → Airport T2</span>
          </div>
          <div className="mt-auto grid h-6 place-items-center rounded-full bg-accent text-[9px] font-medium text-white">
            Accept Ride
          </div>
        </div>
      );

    case "heu":
      return (
        <div className="mock">
          <div className="flex items-center justify-between text-[9px] text-white/70">
            <span>Heu! Wallet</span>
            <span>12 Nearby</span>
          </div>
          <div className="flex flex-col gap-1 rounded-[12px] bg-[linear-gradient(135deg,#178bcc,#5cb2e1)] p-[10px]">
            <span className="text-[9px] opacity-85">Total Saved</span>
            <strong className="text-[14px] font-semibold tracking-[-0.03em]">
              $485.00
            </strong>
          </div>
          <div className="grid flex-1 gap-[6px]">
            <div className="flex items-center justify-between rounded-[10px] border border-white/6 bg-[#232329] p-2">
              <b className="text-[10px] font-medium text-white">Dining Perk</b>
              <em className="rounded-full bg-[#231e56] px-[6px] py-[2px] text-[9px] not-italic text-white">
                25% OFF
              </em>
            </div>
            <div className="flex items-center justify-between rounded-[10px] border border-white/6 bg-[#232329] p-2">
              <b className="text-[10px] font-medium text-white">Card Reward</b>
              <em className="rounded-full bg-[#231e56] px-[6px] py-[2px] text-[9px] not-italic text-white">
                +400 pts
              </em>
            </div>
          </div>
          <div className="mt-auto grid h-6 place-items-center rounded-full bg-accent text-[9px] font-medium text-white">
            Claim Deal
          </div>
        </div>
      );

    case "acai":
      return (
        <div className="mock br">
          <div className="flex items-center justify-between text-[9px] text-white/70">
            <span>acai-amsterdam.nl</span>
            <span>Shop · Cart (2)</span>
          </div>
          <div className="flex items-center justify-between rounded-[10px] bg-[linear-gradient(135deg,#2b593f,#52996d)] p-[10px]">
            <div>
              <span className="block text-[8px] opacity-80">NL Delivery</span>
              <strong className="text-[12px]">Organic Açaí</strong>
            </div>
            <span className="rounded-full bg-[#231e56] px-2 py-[3px] text-[8px] text-white">
              Order Now
            </span>
          </div>
          <div className="grid flex-1 grid-cols-3 gap-[6px]">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="flex flex-col justify-end gap-1 rounded-[8px] bg-[#242429] p-[6px]"
              >
                <i className="block h-[18px] rounded-[5px] bg-white/12" />
                <span className="block h-[5px] w-3/4 rounded bg-white/35" />
              </div>
            ))}
          </div>
        </div>
      );

    case "peeq":
      return (
        <div className="mock">
          <div className="flex items-center justify-between text-[9px] text-white/70">
            <span>PEEQ® Hub</span>
            <span>Live Cohort</span>
          </div>
          <div className="flex items-center gap-[10px] rounded-[12px] bg-[#222227] p-2">
            <div className="grid h-[38px] w-[38px] flex-none place-items-center rounded-full border-[3px] border-white/12 border-t-accent border-r-accent-soft text-[9px] font-semibold">
              88%
            </div>
            <div>
              <strong className="block text-[11px]">EQ Growth</strong>
              <span className="text-[9px] text-white/65">
                Weekly Streak · 6d
              </span>
            </div>
          </div>
          <div className="grid flex-1 gap-[6px]">
            <div className="flex items-center justify-between rounded-[10px] border border-white/6 bg-[#232329] p-2">
              <b className="text-[10px] font-medium text-white">Coach Session</b>
              <em className="rounded-full bg-[#231e56] px-[6px] py-[2px] text-[9px] not-italic text-white">
                14:00
              </em>
            </div>
            <div className="flex items-center justify-between rounded-[10px] border border-white/6 bg-[#232329] p-2">
              <b className="text-[10px] font-medium text-white">Community</b>
              <em className="rounded-full bg-[#231e56] px-[6px] py-[2px] text-[9px] not-italic text-white">
                24 New
              </em>
            </div>
          </div>
          <div className="mt-auto grid h-6 place-items-center rounded-full bg-accent text-[9px] font-medium text-white">
            Open Module
          </div>
        </div>
      );
  }
}

export function WorkPageProjectArt({
  variant,
}: {
  variant: ProjectMockVariant;
}) {
  switch (variant) {
    case "lynk":
      return (
        <div className="device relative z-2 flex aspect-[0.56] w-[min(52%,268px)] min-w-[196px] flex-col gap-3 rounded-[34px] border-[8px] border-ink bg-[#f9f9f7] px-[13px] py-[17px] shadow-[0_30px_60px_rgba(20,20,20,0.25)]">
          <div className="flex justify-between text-[9px] text-mute">
            <b>LYNK</b>
            <span>09:41</span>
          </div>
          <div className="flex min-h-[94px] flex-col justify-end rounded-[15px] bg-[linear-gradient(135deg,#231e56,#178bcc)] px-[13px] py-[18px] text-white">
            <small className="text-[9px] opacity-75">Weekly earnings</small>
            <strong className="text-[21px] tracking-[-0.05em]">$1,240.50</strong>
          </div>
          <div className="flex flex-1 min-h-[96px] flex-col justify-between rounded-[14px] bg-[#161b2e] p-3 text-[9px] text-white">
            <span>Active route · 4.2 km</span>
            <div className="h-[36px] skew-y-[-12deg] rounded-br-[50%] border-b-2 border-accent-soft" />
            <span>Downtown to Airport T2</span>
          </div>
          <div className="rounded-full bg-ink p-[9px] text-center text-[9px] text-white">
            Accept ride
          </div>
        </div>
      );

    case "heu":
      return (
        <div className="device relative z-2 flex aspect-[0.56] w-[min(52%,268px)] min-w-[196px] flex-col gap-3 rounded-[34px] border-[8px] border-ink bg-ink px-[13px] py-[17px] text-white shadow-[0_30px_60px_rgba(20,20,20,0.25)]">
          <div className="flex justify-between text-[9px] text-[#a3a39d]">
            <b>heu! wallet</b>
            <span>12 nearby</span>
          </div>
          <div className="flex min-h-[94px] flex-col justify-end rounded-[15px] bg-[linear-gradient(135deg,#178bcc,#5cb2e1)] px-[13px] py-[18px] text-white">
            <small className="text-[9px] opacity-75">Total saved</small>
            <strong className="text-[21px] tracking-[-0.05em]">$485.00</strong>
          </div>
          <div className="flex gap-2">
            <div className="flex-1 rounded-[10px] bg-[#333] px-2 py-[10px] text-[8px] text-white">
              <b className="block text-[10px]">Dining perk</b>25% off
            </div>
            <div className="flex-1 rounded-[10px] bg-[#333] px-2 py-[10px] text-[8px] text-white">
              <b className="block text-[10px]">Card reward</b>+400 pts
            </div>
          </div>
          <div className="min-h-[66px] rounded-[10px] bg-[#333] px-2 py-[10px] text-[8px] text-white">
            Explore benefits near you
          </div>
          <div className="mt-auto rounded-full bg-accent p-[9px] text-center text-[9px] text-white">
            Claim deal
          </div>
        </div>
      );

    case "acai":
      return (
        <div className="browser relative z-2 h-[64%] w-[78%] overflow-hidden rounded-[15px] border-[7px] border-ink bg-white shadow-[0_30px_60px_rgba(20,20,20,0.25)]">
          <div className="flex h-[30px] justify-between bg-ink px-3 py-2 text-[8px] text-white">
            <span>acai-amsterdam.nl</span>
            <span>Shop · Cart (2)</span>
          </div>
          <div className="flex h-[55%] items-center justify-between bg-[#c8e1c0] p-[8%] text-ink">
            <strong className="max-w-[220px] text-[clamp(18px,3vw,36px)] leading-[0.9] tracking-[-0.06em]">
              Organic
              <br />
              Açaí.
            </strong>
            <span className="rounded-full bg-[#231e56] px-[13px] py-[9px] text-[9px] text-white">
              Order now
            </span>
          </div>
          <div className="flex gap-3 p-[15px]">
            <i className="h-[75px] flex-1 rounded-lg bg-tint-sage" />
            <i className="h-[75px] flex-1 rounded-lg bg-tint-peach" />
            <i className="h-[75px] flex-1 rounded-lg bg-tint-blue" />
          </div>
        </div>
      );

    case "peeq":
      return (
        <div className="peeq-ui relative z-2 w-[76%] rounded-[20px] bg-ink p-7 text-white shadow-[0_30px_60px_rgba(20,20,20,0.25)]">
          <small className="text-[#aaa]">PEEQ® HUB · LIVE COHORT</small>
          <div className="mt-3 mb-5 text-[clamp(24px,3.6vw,48px)] font-medium leading-[0.96] tracking-[-0.05em]">
            Better together.
            <br />
            Better every day.
          </div>
          <div className="flex items-center gap-[15px] border-t border-[#444] pt-4">
            <span className="grid h-[68px] w-[68px] place-items-center rounded-full border-[6px] border-accent-soft border-r-[#444] text-[18px]">
              88%
            </span>
            <p className="text-[11px] text-[#aaa]">
              EQ growth
              <br />
              <b className="font-medium text-white">Weekly streak · 6 days</b>
            </p>
          </div>
        </div>
      );
  }
}
