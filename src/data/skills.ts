import {
  type IconType,
  SiAstro,
  SiBootstrap,
  SiCss3,
  SiDocker,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiRubyonrails,
  SiSass,
  SiTailwindcss,
  IconType,
  SiR,
  SiPython,
  SiGit,
  SiGithub,
  SiApachespark,
  // SiQuarto,
  SiLatex,
} from '@icons-pack/react-simple-icons'

const SKILLS: { field: string; skills: { skill: string; icon: IconType }[] }[] =
  [
    {
      field: 'Statistical Computing',
      skills: [
        { skill: 'R', icon: SiR },
        { skill: 'Python', icon: SiPython },
        { skill: 'Git', icon: SiGit },
        { skill: 'Github', icon: SiGithub },
        { skill: 'Apachespark', icon: SiApachespark },
        { skill: 'html', icon: SiHtml5 },
        // { skill: 'Quarto', icon: SiQuarto },
        { skill: 'LaTeX', icon: SiLatex },
        {skill: 'bootstrap', icon: SiBootstrap },
      ],
    },
  ]

export default SKILLS
