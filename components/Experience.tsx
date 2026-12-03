import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Education from "./Education";
import CommitLog from "./CommitLog";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[1760px] px-5 py-20 sm:px-8 lg:px-14 2xl:px-20"
    >
      <SectionHeading
        index="05"
        label="experience"
        title="Where I've worked and studied"
        intro="Read it like a git log: newest commit first. Flip to --oneline for the short version."
      />
      <Reveal className="space-y-12">
        <div>
          <CommitLog items={experience} />
        </div>
        <Education />
      </Reveal>
    </section>
  );
}
