import { CERTIFICATIONS } from '@/lib/constants';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-max grid gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <h2>About me</h2>
          <p className="mt-6 text-lg text-text2">
            I study computer science and data science at NIET in Greater Noida.
            I’m a software engineering intern at Alambrix and manage social media for Indevaa Studio, a branding agency based in Dehradun.
          </p>
          <p className="mt-4 text-lg text-text2">
            I like working on both sides of a problem. When I build a classifier,
            I want to know which words shaped its prediction. When I automate
            research, I want to see how the team uses the time it saves.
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
