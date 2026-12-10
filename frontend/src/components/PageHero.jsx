export default function PageHero({ eyebrow, title, children }) {
  return (
    <section className="page-hero py-14 md:py-[72px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
        <h1 className="text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[1.12] tracking-[-1.4px] mt-2 mb-4 text-[#eaf2ff]">
          {title}
        </h1>
        {children}
      </div>
    </section>
  );
}
