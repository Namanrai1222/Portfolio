import { CERTIFICATIONS } from '@/lib/constants';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-max grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <h2>About me</h2>
          <p className="mt-6 text-lg text-text2">
            I’m a third-year computer science student at NIET in Greater Noida, specializing in data science.
            At Alambrix, I build checkout screens in React and TypeScript. If a connection drops,
            the cart survives a refresh and a retry won’t record the same sale twice.
          </p>
          <p className="mt-4 text-lg text-text2">
            I built RepoRadar to help developers explore unfamiliar GitHub repositories.
            It maps dependencies and flags exposed credentials. A language model writes
            an onboarding guide using only masked findings, so it never receives raw source code.
          </p>
          <p className="mt-6 font-medium">B.Tech in CSE (Data Science)</p>
          <p className="text-text2">NIET, AKTU, 2024–2028</p>
        </div>
        <div>
          <h3 className="font-syne text-2xl font-bold">Certifications</h3>
          <ul className="mt-4 divide-y divide-border">
            {CERTIFICATIONS.map(cert => (
              <li key={cert.title} className="flex flex-wrap justify-between items-baseline gap-x-4 py-3">
                <span>{cert.title}</span>
                <span className="text-sm text-text2">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
