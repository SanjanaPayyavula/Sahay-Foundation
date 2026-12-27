import SectionKicker from './SectionKicker.jsx';

// TODO: Replace placeholder document data below with verified, real organisational documents
// before publishing. Do NOT publish fabricated registration numbers, certificate details, or legal info.
const documents = [
  {
    id: 'registration',
    name: 'Registration Certificate',
    description: 'Official certificate confirming the registration of Sahay Foundation as a legal entity.',
    status: 'Pending Verification',
  },
  {
    id: 'pan',
    name: 'PAN Card',
    description: 'Permanent Account Number issued to Sahay Foundation by the Income Tax Department of India.',
    status: 'Pending Verification',
  },
  {
    id: '12a',
    name: '12A Certificate',
    description: 'Income tax exemption certificate under Section 12A of the Income Tax Act, 1961.',
    status: 'Pending Verification',
  },
  {
    id: '80g',
    name: '80G Certificate',
    description: 'Certificate enabling donors to claim tax deductions on contributions made to Sahay Foundation.',
    status: 'Pending Verification',
  },
  {
    id: 'ngo-darpan',
    name: 'NGO Darpan Registration',
    description: 'Registration on the NGO Darpan portal maintained by NITI Aayog, Government of India.',
    status: 'Pending Verification',
  },
  {
    id: 'annual-report',
    name: 'Annual Report',
    description: 'Annual financial and impact report detailing Sahay Foundation\'s programs, expenditures, and outcomes.',
    status: 'Pending Verification',
  },
];

export default function DocumentsSection() {
  return (
    <section id="documents" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionKicker
          eyebrow="Transparency"
          title="Documents &amp; Registrations"
          copy="Sahay Foundation is committed to full transparency. Verified documents will be published here as they become available."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col rounded-[2rem] border border-cream/10 bg-cream/5 p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-xl font-bold leading-tight tracking-normal">
                  {doc.name}
                </h3>
                <span className="shrink-0 rounded-full border border-ember/30 px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.22em] text-ember">
                  {doc.status}
                </span>
              </div>
              <p className="mt-4 flex-1 text-sm leading-6 text-cream/60">
                {doc.description}
              </p>
              <div className="mt-6">
                {/* TODO: Replace disabled button with a real document link/download when the verified document is available */}
                <button
                  disabled
                  className="inline-block cursor-not-allowed rounded-full border border-cream/15 px-5 py-2 text-xs font-black uppercase tracking-[0.22em] text-cream/30"
                  aria-label={`View ${doc.name} — not yet available`}
                >
                  View Document
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-xs text-cream/35">
          Documents are updated as verification is completed. For immediate enquiries, contact us at sahayfoundation@gmail.com.
        </p>
      </div>
    </section>
  );
}
