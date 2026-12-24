import Icon from "@/components/Icon";
import SectionHead from "@/components/SectionHead";
import { WHY } from "@/lib/content";

export default function WhySalem() {
  return (
    <section className="sec surface" id="why-us">
      <div className="wrap">
        <SectionHead
          label="Why Salem"
          title="Why Families Choose Salem"
          text="A direct line to an experienced loan officer who puts your interests first, every step of the way."
        />
        <ul className="why">
          {WHY.map((w) => (
            <li key={w.title}><span><Icon name={w.icon} big /></span><h3>{w.title}</h3><p>{w.text}</p></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
