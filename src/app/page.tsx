import Links from '@/components/links'

export default function Home() {
  return (
    <div className="font-base">
      <h1 className="text-2xl font-heading sm:text-4xl">Joao Malato</h1>
      <p className="mt-2 text-lg sm:text-xl">Postdoctoral Researcher GIMM</p>
      <div className="mt-8 text-base sm:text-lg">
        <p>Hi, my name is John Doe, software engineer based in NYC.</p>

        <br />

        <p>
          I am a postdoctoral researcher and PI at the{' '}
          <a
            target="_blank"
            className="font-heading underline"
            href="https://gimm.pt"
          >
            Gulbenkian Institute for Molecular Medicine (GIMM)
          </a>{' '}
          in Lisbon, Portugal, with an honorary position at University College
          London (UCL). I hold a PhD in Biomedical Sciences (specialising in
          immunology and computational biology) and an MSc in Biostatistics.
        </p>

        <br />

        <p>
          My research focuses on post-acute infection syndromes — particularly
          Long COVID and ME/CFS — combining biostatistics, epidemiological
          methods, and large-scale health data analysis (NHS England records,
          Portuguese national registries). I collaborate internationally,
          including with UCL&apos;s Virus Watch team and the BHF Data Science
          Centre.
        </p>

        <br />

        <p>
          I am also involved in science communication and have a parallel interest in data journalism and visualisation.
        </p>
      </div>

      <Links />
    </div>
  )
}
