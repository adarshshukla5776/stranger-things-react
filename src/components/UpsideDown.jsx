import "./UpsideDown.css";

function UpsideDown() {
  return (
<section
  id="upside-down"
  className="upside-down"
  data-aos="fade-up"
>
      <div className="overlay"></div>

      <div className="content">
        <h1>WELCOME TO THE UPSIDE DOWN</h1>

        <p>
          A dark reflection of Hawkins where reality twists,
          creatures hunt in the shadows, and Vecna waits for
          his next victim.
        </p>

       <div className="scroll-indicator">
  ↓ Scroll To Discover ↓
</div>
      </div>
    </section>
  );
}

export default UpsideDown;