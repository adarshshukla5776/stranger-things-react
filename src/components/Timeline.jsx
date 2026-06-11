import "./Timeline.css";

function Timeline() {
const events = [
  {
    year: "1983",
    title: "Will Byers Disappears",
    desc: "Will vanishes mysteriously and Eleven arrives in Hawkins."
  },
  {
    year: "1984",
    title: "The Mind Flayer Emerges",
    desc: "A greater evil begins influencing Hawkins from the Upside Down."
  },
  {
    year: "1985",
    title: "Starcourt Battle",
    desc: "The Mind Flayer launches a devastating attack through Starcourt Mall."
  },
  {
    year: "1986",
    title: "Vecna Awakens",
    desc: "Vecna begins his reign of terror and opens new gates."
  },
  {
    year: "1987",
    title: "The Final War",
    desc: "Hawkins stands on the edge of destruction as darkness spreads."
  }
];

  return (
  <section
  id="timeline"
  className="timeline"
>
      <h1>HAWKINS TIMELINE</h1>

      <div className="timeline-container">
        {events.map((event) => (
          <div className="timeline-item" key={event.year}>
            <div className="timeline-year">{event.year}</div>

            <div className="timeline-content">
              <h2>{event.title}</h2>
              <p>{event.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Timeline;