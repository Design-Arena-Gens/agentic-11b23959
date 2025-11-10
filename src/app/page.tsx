const turningPoints = [
  {
    title: "A Season of Loss",
    detail:
      "After weeks of relentless heat, Arun watched half his rice crop wither. With loans due and two children in school, the drought felt like the final straw. He spent nights repairing cracked irrigation channels with his bare hands, determined to learn what had gone wrong."
  },
  {
    title: "Learning Beyond the Fields",
    detail:
      "A community radio segment on climate-smart farming lit a spark. Arun biked 20 kilometers to the district library, devouring guides on drip irrigation, seed-saving, and soil testing. A government workshop on low-cost precision farming introduced him to moisture sensors made from recycled materials."
  },
  {
    title: "Experimenting with Courage",
    detail:
      "On a quarter-acre test plot, Arun combined mulching with organic bio-slurry and a DIY solar pump that used discarded solar panels from a nearby marketplace. Neighbors watched skeptically as he logged soil humidity in a notebook and adjusted water flow each dawn."
  },
  {
    title: "First Harvest of Hope",
    detail:
      "The trial plot yielded 35% more rice using 40% less water. Arun repaid his loans, reopened his children's school savings, and used the surplus to purchase drought-tolerant millet seeds for the entire village collective."
  }
];

const impactHighlights = [
  {
    title: "Knowledge Circles",
    description:
      "Arun hosted weekly evening sessions beneath the banyan tree, translating technical manuals into the local dialect. Within two months, 18 farmers adopted soil testing before sowing."
  },
  {
    title: "Water Stewardship",
    description:
      "Using low-cost field sensors and staggered irrigation schedules, the village reduced canal water consumption by 47%, leaving reserves for the neighboring hamlet during the dry spell."
  },
  {
    title: "Collective Innovation Fund",
    description:
      "Pooling small contributions, the community built a micro cold-storage shed to protect produce. Spoilage losses fell from 22% to just 6% in the next market season."
  }
];

export default function Page() {
  return (
    <main>
      <header className="story-header">
        <h1>Seeds of Resilience</h1>
        <p>
          In the red-soiled village of Dharmapur, a farmer named Arun Ganesh
          refused to let a failing harvest define his future. This is the story
          of how curiosity, persistence, and community transformed barren fields
          into a beacon of innovation.
        </p>
      </header>

      <section className="story-section">
        <h2>Early Struggles</h2>
        <div className="card">
          <p>
            Arun inherited two acres of land stitched together with cracked
            canals and tired soil. Monsoons had grown erratic, and debt from
            high-interest lenders chained his family to uncertainty. He woke
            before dawn to salvage seeds, patched hand-dug trenches under
            moonlight, and rationed rice so his children&apos;s plates stayed
            full. Each failed crop whispered the same doubt: will this season
            finally break us?
          </p>
          <p>
            Still, Arun carried notebooks into the fields, mapping shaded spots,
            measuring water with tin cups, and noting which pests arrived with
            which winds. The data was messy, but in each scribble he sensed a
            pattern waiting to be understood.
          </p>
        </div>
      </section>

      <section className="story-section">
        <h2>Learning New Techniques</h2>
        <div className="card">
          <p>
            When a visiting agronomist mentioned digital farming tools, Arun
            seized the idea. He attended a one-day workshop in the district
            town, trading a week&apos;s wage for seat time. There he learned
            about micro-irrigation, how organic compost restores soil
            microbiomes, and how to build humidity sensors with cheap wiring and
            clay pots. A philanthropic NGO shipped him a set of open-source
            farming manuals, and he spent nights reciting their diagrams aloud so
            the knowledge would stick.
          </p>
          <p>
            Arun downloaded weather alerts on his old feature phone, taught
            himself to interpret satellite rainfall maps at the local Internet
            kiosk, and partnered with a nearby agricultural college to test his
            soil&apos;s nitrogen balance. Each new technique became another tool
            in his evolving strategy.
          </p>
        </div>
      </section>

      <section className="story-section">
        <h2>Turning Points</h2>
        <div className="timeline">
          {turningPoints.map((event) => (
            <article key={event.title} className="timeline-item">
              <h3>{event.title}</h3>
              <p>{event.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="story-section">
        <h2>Transforming the Village</h2>
        <p>
          Arun knew lasting change required shared ownership. He unlocked his
          notebook, invited neighboring farmers to replicate the test plot, and
          failed publicly when experiments faltered. Together they shifted from
          water-intensive rice to a diversified rotation of millet, pigeon pea,
          and vegetables, layering drip lines beneath mulched beds. The
          collective tracked input costs with simple ledger apps, negotiated bulk
          seed purchases, and celebrated each small win with community meals.
        </p>
        <div className="impact-grid">
          {impactHighlights.map((impact) => (
            <article key={impact.title} className="impact-card">
              <h3>{impact.title}</h3>
              <p>{impact.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="story-section">
        <h2>Ripples of Impact</h2>
        <div className="card">
          <p>
            Within three years, Dharmapur&apos;s yields stabilized and market
            earnings rose 28%. School attendance improved because children no
            longer migrated seasonally for labor. The village council invested in
            a solar-powered community hall where women&apos;s self-help groups
            now run seedling nurseries and financial literacy classes. Arun&apos;s
            data logs formed the backbone of a grant proposal that funded a
            rainwater harvesting reservoir, securing irrigation even when monsoon
            clouds failed again.
          </p>
          <p>
            Journalists visiting the village were struck by the blend of
            tradition and tech: elders chanting planting songs while teenagers
            calibrated moisture probes. When nearby districts faced their own
            drought, Dharmapur sent teams trained by Arun to replicate the model,
            turning resilience into a regional movement.
          </p>
        </div>
      </section>

      <section className="closing">
        <p>
          Arun often tells young farmers, &ldquo;Perseverance is not surviving
          the storm—it is studying the clouds until you learn how to call the
          rain.&rdquo; His journey from scarcity to shared abundance proves that
          growth begins with curiosity, deepens with community, and flourishes
          when we never stop learning.
        </p>
      </section>
    </main>
  );
}
