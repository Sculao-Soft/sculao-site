import { BallLetter } from "@/components/brand/BallLetter";

export function HeroHeadline() {
  return (
    <h1 className="hero-title">
      <span className="sr-only">A escola toda, em ordem.</span>
      <span aria-hidden="true">
        <span className="hero-line">
          <span className="hero-before">A esc</span>
          <BallLetter className="hero-ball" />
          <span className="hero-after">la</span>
        </span>
        <span className="hero-line">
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
