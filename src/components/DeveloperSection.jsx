import { ArrowUpRight, Github, Linkedin, UserRound } from 'lucide-react'

const details = [
  { label: 'DEVELOPER', value: 'RAAM', icon: UserRound },
  { label: 'GITHUB', value: 'github.com/Sanjaygv0410', href: 'https://github.com/Sanjaygv0410', icon: Github },
  { label: 'LINKEDIN', value: 'Sanjay Raam G V', href: 'https://www.linkedin.com/in/sanjayraam-g-v-260535312/', icon: Linkedin },
  { label: 'PROJECT REPOSITORY', value: 'K.A.T.E. on GitHub', href: 'https://github.com/Sanjaygv0410/K.A.T.E.git', icon: Github },
]

export default function DeveloperSection() {
  return (
    <section className="content-section developer-section section-anchor" id="developer">
      <div className="section-heading">
        <div><span className="eyebrow">THE PERSON BEHIND THE PROJECT</span><h2>About the developer</h2><p>Meet the creator behind K.A.T.E. and explore the project.</p></div>
        <span className="section-count">04 — DEVELOPER</span>
      </div>
      <div className="developer-card">
        <div className="developer-profile">
          <div className="developer-avatar"><UserRound size={28} /></div>
          <div><span className="eyebrow">PROJECT CREATOR</span><h3>RAAM</h3><p>Building a more capable desktop assistant.</p></div>
        </div>
        <div className="developer-details">
          {details.map(({ label, value, href, icon: Icon }) => {
            const content = <>
              <span className="developer-detail-icon"><Icon size={15} /></span><div><span>{label}</span><strong>{value}</strong></div>
              {href && <ArrowUpRight size={14} className="developer-arrow" />}
            </>
            return href
              ? <a className="developer-detail" href={href} key={label} target="_blank" rel="noreferrer">{content}</a>
              : <div className="developer-detail" key={label}>{content}</div>
          })}
        </div>
        <div className="developer-note">Project links open in a new tab.</div>
      </div>
    </section>
  )
}
