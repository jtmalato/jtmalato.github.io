import Experience from '@/components/sections/experience'
import Skills from '@/components/sections/skills'

export default function About() {
  return (
    <div className="font-base">
      <h1 className="mb-8 text-2xl font-heading sm:text-4xl">About</h1>

      <div className="mb-10 text-base sm:text-lg">
        <p>
        I am a postdoctoral researcher and PI at the Gulbenkian Institute for
          Molecular Medicine (GIMM) in Lisbon, Portugal, with an honorary
          position at University College London (UCL). My doctoral work at GIMM,
          conducted in collaboration with the Portuguese Directorate-General of
          Health (DGS), produced high-impact publications in the{' '}
          <em>New England Journal of Medicine</em> and{' '}
          <em>The Lancet Infectious Diseases</em> on COVID-19 epidemiology and
          vaccine effectiveness. I was the first researcher in Portugal to study
          ME/CFS at doctoral level, and received the 2023 Pfizer Award for
          Clinical Research.
        
        </p>

        <br />

        <p>
          My current research focuses on post-acute infection syndromes —
          particularly Long COVID and ME/CFS — using immunocompromised
          populations as natural models to study underlying immune mechanisms. I
          combine biostatistics, epidemiological methods, and large-scale health
          data analysis, including NHS England records (~41 million records) and
          Portuguese national registries. I collaborate internationally with
          UCL&apos;s Virus Watch team and the BHF Data Science Centre, and am
          involved in the Portuguese ME/CFS and Long COVID Scientific
          Commission.
        </p>

        <br />

        <p>
          Alongside research, I am active in science communication — including
          podcasts and conference presentations — and have a parallel interest in
          data journalism and visualisation. I supervise students and serve on
          the SBio-SPE Biometrics Section Coordinating Committee.
        </p>
      </div>

      <Skills />

      <Experience />
    </div>
  )
}
