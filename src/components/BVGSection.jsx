import SectionKicker from './SectionKicker.jsx';

export default function BVGSection() {
  return (
    <section id="bvg-association" className="bg-ink py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionKicker
          eyebrow="Organisational Support"
          title="Backed by Belvo Ventures Group"
          copy="Sahay Foundation is owned and supported by Belvo Ventures Group (BVG), whose partnership strengthens our ability to deliver dignified, community-led care at scale."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-cream/10 bg-cream/5 p-8">
            <p className="text-xs font-black uppercase tracking-[0.34em] text-gold">About BVG</p>
            <h3 className="mt-4 font-display text-3xl font-bold leading-tight tracking-normal">
              Belvo Ventures Group (BVG)
            </h3>
            <p className="mt-5 text-lg leading-8 text-cream/70">
              Sahay Foundation is owned and supported by Belvo Ventures Group (BVG). BVG&apos;s commitment to social impact directly enables the foundation&apos;s programs in education, health, and community welfare.
            </p>
          </div>

          <div className="rounded-[2rem] border border-cream/10 bg-cream/5 p-8">
            <p className="text-xs font-black uppercase tracking-[0.34em] text-gold">Project Sakhi — BVG Partnership</p>
            <h3 className="mt-4 font-display text-3xl font-bold leading-tight tracking-normal">
              Supporting Project Sakhi
            </h3>
            <p className="mt-5 text-lg leading-8 text-cream/70">
              Belvo Ventures Group provided 70% of the financial support for Project Sakhi, our menstrual health initiative that reached 50+ girls with hygiene kits. Read more about this initiative in our journal.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-[2rem] border border-ember/20 bg-ember/5 p-8">
          <p className="text-sm leading-7 text-cream/80">
            <span className="font-bold text-ember">Our commitment:</span> Sahay Foundation maintains its independent identity and mission. BVG&apos;s support amplifies our reach without changing who we are — a foundation built on dignity, accountability, and community trust.
          </p>
        </div>
      </div>
    </section>
  );
}
