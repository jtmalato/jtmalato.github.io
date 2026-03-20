import {
  IconType,
  SiGmail,
  SiGithub,
  SiLinkedin,
  SiOrcid,
  SiX,
  SiGooglescholar,
  SiLoop,
} from '@icons-pack/react-simple-icons'

export default function Links() {
  const links: { icon: IconType; href: string }[] = [
    {
      icon: SiGmail,
      href: 'mailto:joao.malato@gimm.pt',
    },
    {
      icon: SiGithub,
      href: 'https://github.com/jtmalato',
      label: 'GitHub'
    },
    {
      icon: SiLinkedin,
      href: 'https://www.linkedin.com/in/jtmalato/',
      label: 'LinkedIn',
    },
    {
      icon: SiX,
      href: 'https://x.com/jtmalato',
      label: 'X',
    },
    {
      icon: SiGooglescholar,
      href: 'https://scholar.google.com/citations?user=KhsNJhcAAAAJ&hl=pt-PT',
      label: 'GoogleScholar'
    },
    {
      icon: SiOrcid,
      href: 'https://orcid.org/0000-0003-4389-1483',
      label: 'ORCID',
    },
    {
      icon: SiLoop,
      href: 'https://x.com/jtmalato',
      label: 'Loop',
    },
  ]

  return (
    <div className="mr-auto mt-20 flex w-full flex-wrap items-center gap-10">
      {links.map((link, id) => {
        return (
          <a target="_blank" key={id} href={link.href}>
            <link.icon title="" />
          </a>
        )
      })}
    </div>
  )
}
