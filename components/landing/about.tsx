import { aboutItems } from "@/config/site";

export const About = () => {
  return (
    <section className="border-t border-dashed pt-6">
      <h2 className="section-heading">About</h2>
      <div className="max-w-[62ch] space-y-4 px-6 py-6 text-base leading-7 text-muted-foreground">
        {aboutItems.map((item) => (
          <p key={item.id}>
            <span className="text-foreground">{item.lead}:</span> {item.body}
          </p>
        ))}
      </div>
    </section>
  );
};
