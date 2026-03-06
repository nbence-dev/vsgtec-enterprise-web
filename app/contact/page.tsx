"use client";

import { useState, SubmitEvent } from "react";

const laneOptions = ["Distribution", "Manufacturing", "Insurance"] as const;

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    role: "",
    lane: "",
    challenge: "",
    email: "",
    phone: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    // TODO: wire up to API route
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen px-6 pt-32 pb-20">
      <div className="max-w-6xl mx-auto w-full flex flex-col gap-16">
        {/* ── Section Header ── */}
        <div className="text-center flex flex-col gap-3">
          <h1
            className="
              text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight
              bg-linear-to-b from-(--color-primary) to-(--color-secondary)
              bg-clip-text text-transparent
            "
          >
            Contact Us
          </h1>
          <h2
            className="
              text-xl sm:text-2xl lg:text-3xl font-semibold
              bg-(--color-heading-2) bg-clip-text text-transparent
            "
          >
            We&rsquo;d love to hear from you.
          </h2>
        </div>

        {/* ── Two-Column Card Layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Card 1 — Contact Form */}
          <div
            className="
              lg:col-span-3 rounded-2xl p-8 sm:p-10
              bg-white/5 backdrop-blur-xl
              border border-white/10
              shadow-lg shadow-black/10
            "
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12 text-(--color-primary)"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h3 className="text-2xl font-semibold text-white">
                  Message Sent
                </h3>
                <p className="text-(--color-paragraph) max-w-sm">
                  Thanks for reaching out. We&rsquo;ll get back to you within
                  one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Row: Name + Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Field
                    label="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                  />
                  <Field
                    label="Company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Enter your company's name"
                  />
                </div>

                {/* Row: Role + Lane */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Field
                    label="Role"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    placeholder="Enter your role"
                  />
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-(--color-heading-2)">
                      Lane
                    </label>
                    <div className="relative">
                      <select
                        name="lane"
                        value={formData.lane}
                        onChange={handleChange}
                        className={`
                          w-full rounded-lg px-4 py-3 pr-10
                          bg-white/5 border border-white/10
                          text-sm
                          outline-none transition-colors duration-200
                          focus:border-(--color-primary) focus:ring-1 focus:ring-(--color-primary)/40
                          appearance-none cursor-pointer
                          ${formData.lane ? "text-white" : "text-white/20"}
                        `}
                      >
                        <option
                          value=""
                          disabled
                          className="bg-(--bg-card-surface) text-white/40"
                        >
                          Select a Lane
                        </option>
                        {laneOptions.map((opt) => (
                          <option
                            key={opt}
                            value={opt}
                            className="bg-(--bg-card-surface) text-white"
                          >
                            {opt}
                          </option>
                        ))}
                      </select>
                      {/* Chevron-down icon */}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-(--color-heading-2)"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Operational Challenge */}
                <Field
                  label="Operational Challenge"
                  name="challenge"
                  value={formData.challenge}
                  onChange={handleChange}
                  placeholder="e.g. Manual order approvals, claims routing delays…"
                />

                {/* Row: Email + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Field
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                  />
                  <Field
                    label="Phone Number"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                  />
                </div>

                {/* Submit */}

                <button
                  type="submit"
                  className="
                    mt-2 w-full sm:w-auto self-start px-8 py-3 rounded-lg
                    bg-(--color-primary)/80 text-white font-semibold
                    shadow-[0_0_10px_rgba(34,211,238,0.5)]
                    cursor-pointer
                    overflow-hidden
                    transition-all duration-200
                    hover:brightness-100 hover:shadow-[0_0_40px_rgba(34,211,238,0.6)]
                    active:scale-95
                  "
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Card 2 — Contact Information */}
          <div
            className="
              lg:col-span-2 rounded-2xl p-8 sm:p-10
              bg-white/5 backdrop-blur-xl
              border border-white/10
              shadow-lg shadow-black/10
              flex flex-col gap-8
            "
          >
            <h3 className="text-xl font-semibold text-white">
              Contact Information
            </h3>

            <div className="flex flex-col gap-6">
              {/* Email */}
              <ContactDetail
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                }
                label="Email"
                value="hello@vsgtech.co"
                href="mailto:hello@vsgtech.co"
              />

              {/* Phone */}
              <ContactDetail
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                    />
                  </svg>
                }
                label="Phone"
                value="+27 XX XXX XXXX"
                href="tel:+27XXXXXXXX"
              />

              {/* WhatsApp */}
              <ContactDetail
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                }
                label="WhatsApp"
                value="+27 XX XXX XXXX"
                href="https://wa.me/27XXXXXXXX"
              />
            </div>

            {/* Divider */}
            <div className="border-t border-white/10" />

            <p className="text-sm text-(--color-trust-text) leading-relaxed">
              Based in South Africa · Serving distribution, manufacturing &amp;
              insurance operations globally.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

/* ── Reusable Field Component ── */
function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={name}
        className="text-sm font-medium text-(--color-heading-2)"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="
          w-full rounded-lg px-4 py-3
          bg-white/5 border border-white/10
          text-white text-sm placeholder:text-white/20
          outline-none transition-colors duration-200
          focus:border-(--color-primary) focus:ring-1 focus:ring-(--color-primary)/40
        "
      />
    </div>
  );
}

/* ── Reusable Contact Detail Row ── */
function ContactDetail({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="mt-0.5 text-(--color-primary)">{icon}</span>
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-medium text-(--color-heading-2)">
          {label}
        </span>
        <a
          href={href}
          className="text-white text-sm transition-colors duration-200 hover:text-(--color-primary)"
        >
          {value}
        </a>
      </div>
    </div>
  );
}
