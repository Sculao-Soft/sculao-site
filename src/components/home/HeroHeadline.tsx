/** O símbolo no lugar do «o», como no 2027. Cada ponto é um nome da chamada. */
function BallLetter() {
  return (
    <svg className="hero-ball" viewBox="0 0 30 30">
      <circle cx="15" cy="15" r="15" fill="#fff" />
      <g className="hero-dots">
        <circle cx="15" cy="9.2" r="2.65" />
        <circle cx="9.2" cy="15" r="2.65" />
        <circle cx="20.8" cy="15" r="2.65" />
        <circle cx="15" cy="20.8" r="2.65" />
      </g>
    </svg>
  );
}

export function HeroHeadline() {
  return (
    <h1 className="hero-title">
      <span className="sr-only">A escola toda, em ordem.</span>
      <span aria-hidden="true">
        <span className="hero-line">
          <span className="hero-before">A esc</span>
          <BallLetter />
          <span className="hero-after">la</span>
        </span>
        <span className="hero-line hero-second">
          <span className="hero-echo">toda,</span>
          <span className="hero-echo">toda,</span>
          <span className="hero-rise">
            <span>toda,</span>
          </span>
        </span>
        <span className="hero-label">em ordem.</span>
      </span>
    </h1>
  );
}
