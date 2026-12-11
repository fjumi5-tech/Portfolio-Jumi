import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, Moon, Send, Sun } from 'lucide-react';

interface ContactSectionProps {
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
}

interface FormState {
  name: string;
  institution: string;
  email: string;
  topic: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INQUIRY_TOPICS = [
  'KOHA ILS & MARC21 Cataloging',
  'DSpace Institutional Repository',
  'Research4Life & Electronic Resources',
  'Information Literacy Instruction',
  'Academic Library Advisory & Leadership',
];

const INITIAL_FORM: FormState = {
  name: '',
  institution: '',
  email: '',
  topic: INQUIRY_TOPICS[0],
  message: '',
};

export function ContactSection({ theme, onToggleTheme }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FormState | null>(null);

  const validate = (state: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!state.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const trimmedEmail = state.email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please provide a valid institutional or personal email address.';
    }
    if (state.message.trim().length < 12) {
      nextErrors.message = 'Please include a brief summary of your inquiry (at least 12 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    setSubmittedRecord(form);
    setForm(INITIAL_FORM);
  };

  return (
    <footer
      id="contact"
      className="border-t border-outline-variant bg-surface-low/60 pt-16 pb-12 lg:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Column: Consultation Overview */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-wider text-secondary">
              05. Academic Consultation &amp; Correspondence
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-primary sm:text-4xl text-balance">
              Initiate a Scholarly or Systems Inquiry
            </h2>
            <p className="mt-4 text-base leading-7 text-on-surface-variant">
              Available for university library advisory, KOHA and MARC21 cataloging
              reviews, DSpace repository governance, and graduate information literacy
              seminars.
            </p>

            <dl className="mt-8 divide-y divide-outline-variant border-y border-outline-variant">
              <div className="py-4">
                <dt className="font-mono text-xs font-semibold text-on-surface-variant">
                  Advisory Areas
                </dt>
                <dd className="mt-1 text-sm font-bold text-on-surface">
                  Integrated Library Systems · Digital Repositories · Information Literacy
                </dd>
              </div>
              <div className="py-4">
                <dt className="font-mono text-xs font-semibold text-on-surface-variant">
                  Collaboration Formats
                </dt>
                <dd className="mt-1 text-sm font-bold text-on-surface">
                  Institutional Workshops · Curriculum Seminars · System Audits
                </dd>
              </div>
              <div className="py-4">
                <dt className="font-mono text-xs font-semibold text-on-surface-variant">
                  Direct Correspondence
                </dt>
                <dd className="mt-1 flex items-center gap-2 text-sm font-bold text-primary">
                  <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>jumi.librarian@academic-archive.org</span>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Interactive Consultation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-outline-variant bg-surface-lowest p-6 sm:p-8">
              {submittedRecord ? (
                <div role="status" className="space-y-4 py-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-primary">
                        Consultation Inquiry Recorded
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-on-surface-variant">
                        Thank you, <span className="font-bold text-on-surface">{submittedRecord.name}</span>.
                        Your message regarding{' '}
                        <span className="font-bold text-on-surface">{submittedRecord.topic}</span>{' '}
                        has been prepared for review.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-md border border-outline-variant bg-surface-low p-4 text-sm">
                    <p className="font-mono text-xs font-semibold text-on-surface-variant">
                      Submitted Summary
                    </p>
                    <p className="mt-1 text-on-surface">{submittedRecord.message}</p>
                    <p className="mt-2 font-mono text-xs text-on-surface-variant">
                      Reply address: {submittedRecord.email}
                      {submittedRecord.institution ? ` · ${submittedRecord.institution}` : ''}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="inline-flex items-center justify-center rounded-md border border-outline-variant bg-surface px-4 py-2 text-sm font-bold text-primary transition-colors duration-150 hover:bg-surface-container cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-sm font-bold text-on-surface"
                      >
                        Full Name
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Dr. / Prof. / Ms. Name"
                        className="mt-1.5 w-full rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-error">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-institution"
                        className="block text-sm font-bold text-on-surface"
                      >
                        Institution or Department
                      </label>
                      <input
                        id="inquiry-institution"
                        name="institution"
                        type="text"
                        value={form.institution}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, institution: e.target.value }))
                        }
                        placeholder="University Library / Faculty"
                        className="mt-1.5 w-full rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-sm font-bold text-on-surface"
                      >
                        Email Address
                      </label>
                      <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="name@university.edu"
                        className="mt-1.5 w-full rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-error">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-topic"
                        className="block text-sm font-bold text-on-surface"
                      >
                        Area of Inquiry
                      </label>
                      <select
                        id="inquiry-topic"
                        name="topic"
                        value={form.topic}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, topic: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface focus:border-primary focus:outline-none"
                      >
                        {INQUIRY_TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-sm font-bold text-on-surface"
                    >
                      Project or Consultation Details
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Share your library context, timeline, or seminar goals..."
                      className="mt-1.5 w-full rounded-md border border-outline-variant bg-surface px-3.5 py-2.5 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-error">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-on-surface-variant">
                      All academic correspondence is handled directly.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-bold text-on-primary transition-colors duration-150 hover:bg-primary-container hover:text-on-primary-container whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Send className="h-4 w-4 text-gold" aria-hidden="true" />
                      <span>Send Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Quiet Editorial Footer */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-outline-variant pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-on-surface-variant">
            © 2026 Jumi · Senior University Librarian &amp; Information Management Portfolio
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#top"
              className="text-xs font-bold text-on-surface-variant transition-colors hover:text-primary hover:underline underline-offset-4"
            >
              Back to Top
            </a>
            <button
              type="button"
              onClick={() => onToggleTheme(theme === 'light' ? 'dark' : 'light')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary transition-colors hover:underline underline-offset-4 cursor-pointer"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Switch to Evening Mode</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Switch to Daylight Mode</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
