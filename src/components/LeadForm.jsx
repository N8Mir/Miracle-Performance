import React from "react";

// WellnessLiving "Website Free Week" lead form.
// Edit its fields and wording in WellnessLiving: Setup > Website Widgets > Lead Capture.
const SCRIPT_ID = "wl-lead-capture-script";
const FORM_KEY = "01a2b256-7712-7086-945f-5d82f4430538";
export const LEAD_FORM_URL = `https://widgets.wellnessliving.com/lead-capture/?k_business=136685&k_schema=${FORM_KEY}`;

export default function LeadForm() {
  React.useEffect(() => {
    if (document.getElementById(SCRIPT_ID)) return;
    const s = document.createElement("script");
    s.id = SCRIPT_ID;
    s.type = "module";
    s.src = "https://widgets.wellnessliving.com/lead-capture/widget.js";
    document.body.appendChild(s);
  }, []);

  return (
    <div>
      <div className="min-h-[420px] bg-white">
        <wl-lead-capture-widget k_business="136685" k_schema={FORM_KEY} />
      </div>
      <p className="mt-3 font-body text-sm text-on-surface-variant">
        Form not showing?{" "}
        <a href={LEAD_FORM_URL} target="_blank" rel="noreferrer" className="text-white underline">
          Open it here
        </a>{" "}
        or text{" "}
        <a href="sms:+12168329212" className="text-white underline">
          216-832-9212
        </a>
        .
      </p>
    </div>
  );
}
