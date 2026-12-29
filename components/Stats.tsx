import { STATS } from '@/lib/constants';

export default function Stats() {
  return (
    <section id="stats" aria-label="Project and client results" className="container-max">
      <dl className="grid grid-cols-2 items-start gap-y-6 gap-x-3 border-y border-border py-8 md:grid-cols-4 md:py-10">
        {STATS.map(stat => (
          <div key={stat.label} className="flex flex-col-reverse gap-1 md:pl-8 md:border-l border-border first:pl-0 first:border-0">
            <dt className="text-sm text-text2">{stat.label}</dt>
            <dd className="font-syne text-3xl font-bold lg:text-4xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
