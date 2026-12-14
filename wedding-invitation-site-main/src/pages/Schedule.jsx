import SectionHeading from "../components/wedding/SectionHeading";
import TimelineEvent from "../components/wedding/TimelineEvent";
import DecorativeDivider from "../components/wedding/DecorativeDivider";

const events = [
  {
    date: "January 10, 2027",
    title: "The Wedding",
    description:
      "Join us as Anaina and Dileesh begin their life together, with the blessings of family and friends.",
    time: "10:00 AM - 11:00 AM",
    venue: "The Silver Palace Convention Centre",
    featured: true,
  },
];

export default function Schedule() {
  return (
    <div className="pt-24 lg:pt-32 pb-16 lg:pb-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="The Schedule"
          subtitle="A timeline of celebrations as we journey toward forever together"
        />

        <div className="mt-8">
          {events.map((event, i) => (
            <TimelineEvent
              key={i}
              event={event}
              index={i}
              isLast={i === events.length - 1}
            />
          ))}
        </div>

        <DecorativeDivider className="mt-12" />

        <p className="text-center font-display text-lg italic text-muted-foreground">
          "For where your treasure is, there your heart will be also."
        </p>
        <p className="text-center font-body text-xs text-muted-foreground/60 mt-2 tracking-widest uppercase">
          Matthew 6:21
        </p>
      </div>
    </div>
  );
}