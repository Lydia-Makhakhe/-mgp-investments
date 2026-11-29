
import { useEffect, useRef, useState } from "react";
import {
  House,
  HardHat,
  Handshake,
  Building2,
  Sparkles,
} from "lucide-react";
import "./OurJourney.css";

const journeyStages = [
  {
    id: "origins",
    number: "01",
    year: "The beginning",
    title: "Origins",
    headline: "A vision for better living.",
    description:
      "We began with a clear ambition: to create innovative, sustainable, and cost-efficient housing that responds to the needs of modern homeowners.",
    detail: "Every meaningful development starts with an idea.",
    icon: House,
    position: 0.04,
  },
  {
    id: "growth",
    number: "02",
    year: "Building momentum",
    title: "Growth",
    headline: "Growing with purpose.",
    description:
      "As our ambitions grew, so did our capabilities. We expanded into construction management, strengthening our involvement in project quality, coordination, and efficiency.",
    detail: "More capability. Greater control. Stronger foundations.",
    icon: HardHat,
    position: 0.34,
  },
  {
    id: "evolution",
    number: "03",
    year: "A new direction",
    title: "Evolution",
    headline: "Refining the way we build.",
    description:
      "We refined our business model and embraced strategic partnerships, creating a more focused approach to real estate development and long-term value creation.",
    detail: "A more focused model, shaped by experience.",
    icon: Handshake,
    position: 0.67,
  },
  {
    id: "future",
    number: "04",
    year: "Looking ahead",
    title: "Future",
    headline: "Shaping what comes next.",
    description:
      "Today, we focus on real estate development, collaborating with top-tier contractors and industry professionals to create enduring, future-ready communities.",
    detail: "The journey continues, with every project.",
    icon: Building2,
    position: 0.96,
  },
];

const ROAD_PATH =
  "M 60 350 C 145 350, 155 275, 245 275 S 350 320, 405 235 S 475 125, 565 155 S 640 205, 690 110 S 730 65, 735 45";

const ROAD_STOPS = [
  [60, 350],
  [245, 275],
  [565, 155],
  [735, 45],
];

const DESKTOP_QUERY = "(min-width: 901px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function OurJourney() {
  const journeyRef = useRef(null);
  const stickyStageRef = useRef(null);
  const roadRef = useRef(null);
  const markerRef = useRef(null);
  const activeStageRef = useRef(0);
  const roadLengthRef = useRef(0);

  const [activeStage, setActiveStage] = useState(0);

  /*
   * UPDATE THE ROADMAP VISUALS
   *
   * The road, moving marker and vertical progress indicator
   * all use the same scroll progress value.
   */

  const updateVisuals = (progressValue) => {
    const journey = journeyRef.current;
    const road = roadRef.current;
    const marker = markerRef.current;
    const roadLength = roadLengthRef.current;

    if (!journey || !road || !marker || !roadLength) return;

    const progress = clamp(progressValue);

    road.style.strokeDashoffset =
      roadLength * (1 - progress);

    const point = road.getPointAtLength(
      roadLength * progress
    );

    marker.setAttribute(
      "transform",
      `translate(${point.x} ${point.y})`
    );

    const progressFill = journey.querySelector(
      ".journey-scroll-progress-fill"
    );

    if (progressFill) {
      progressFill.style.height = `${progress * 100}%`;
    }
  };

  /*
   * SCROLL-DRIVEN EXPERIENCE
   *
   * Desktop:
   * Native page scrolling controls the journey.
   *
   * Tablet and mobile:
   * The section uses normal document flow.
   */

  useEffect(() => {
    const journey = journeyRef.current;
    const stickyStage = stickyStageRef.current;
    const road = roadRef.current;

    if (!journey || !stickyStage || !road) return;

    let animationFrame = null;
    let lastProgress = -1;

    const desktopMedia = window.matchMedia(DESKTOP_QUERY);

    const roadLength = road.getTotalLength();

    roadLengthRef.current = roadLength;

    road.style.strokeDasharray = `${roadLength}`;
    road.style.strokeDashoffset = `${roadLength}`;

    updateVisuals(journeyStages[0].position);

    /*
     * Determine how far the page can scroll while the
     * sticky stage remains pinned.
     *
     * Track height minus sticky stage height gives the
     * actual available scroll distance.
     */

    const getScrollDistance = () => {
      return Math.max(
        0,
        journey.offsetHeight - stickyStage.offsetHeight
      );
    };

    const updateJourney = () => {
      animationFrame = null;

      // The pinned experience is disabled below 901px.
      if (!desktopMedia.matches) return;

      const scrollDistance = getScrollDistance();

      if (scrollDistance <= 0) return;

      const trackRect = journey.getBoundingClientRect();

      const progress = clamp(
        -trackRect.top / scrollDistance
      );

      if (Math.abs(progress - lastProgress) < 0.0005) {
        return;
      }

      lastProgress = progress;

      updateVisuals(progress);

      /*
       * Switch chapters at their corresponding roadmap
       * positions. The story card and navigation update
       * together.
       */

      let nextStage = 0;

      journeyStages.forEach((stage, index) => {
        if (progress >= stage.position) {
          nextStage = index;
        }
      });

      if (nextStage !== activeStageRef.current) {
        activeStageRef.current = nextStage;
        setActiveStage(nextStage);
      }
    };

    const requestJourneyUpdate = () => {
      if (animationFrame !== null) return;

      animationFrame = window.requestAnimationFrame(
        updateJourney
      );
    };

    const handleBreakpointChange = () => {
      lastProgress = -1;

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }

      requestJourneyUpdate();
    };

    /*
     * Keep measurements current when the viewport changes
     * or the surrounding layout changes size.
     */

    window.addEventListener(
      "scroll",
      requestJourneyUpdate,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      requestJourneyUpdate
    );

    if (desktopMedia.addEventListener) {
      desktopMedia.addEventListener(
        "change",
        handleBreakpointChange
      );
    } else {
      desktopMedia.addListener(handleBreakpointChange);
    }

    let resizeObserver;

    if ("ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(() => {
        lastProgress = -1;
        requestJourneyUpdate();
      });

      resizeObserver.observe(journey);
      resizeObserver.observe(stickyStage);
    }

    requestJourneyUpdate();

    return () => {
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }

      window.removeEventListener(
        "scroll",
        requestJourneyUpdate
      );

      window.removeEventListener(
        "resize",
        requestJourneyUpdate
      );

      if (desktopMedia.removeEventListener) {
        desktopMedia.removeEventListener(
          "change",
          handleBreakpointChange
        );
      } else {
        desktopMedia.removeListener(handleBreakpointChange);
      }

      resizeObserver?.disconnect();
    };
  }, []);

  /*
   * MANUAL MILESTONE NAVIGATION
   *
   * Desktop:
   * Scroll smoothly to the selected milestone's position
   * within the pinned section.
   *
   * Tablet and mobile:
   * Select the chapter directly without trying to pin
   * or calculate a desktop scroll destination.
   */

  const goToStage = (index) => {
    const journey = journeyRef.current;
    const stickyStage = stickyStageRef.current;

    if (!journey || !stickyStage) return;

    const clampedIndex = Math.max(
      0,
      Math.min(journeyStages.length - 1, index)
    );

    const stage = journeyStages[clampedIndex];

    const desktopMode = window.matchMedia(
      DESKTOP_QUERY
    ).matches;

    if (!desktopMode) {
      activeStageRef.current = clampedIndex;
      setActiveStage(clampedIndex);

      updateVisuals(stage.position);

      return;
    }

    const scrollDistance = Math.max(
      0,
      journey.offsetHeight - stickyStage.offsetHeight
    );

    if (scrollDistance <= 0) return;

    const trackTop =
      window.scrollY +
      journey.getBoundingClientRect().top;

    const targetScroll =
      trackTop + stage.position * scrollDistance;

    const prefersReducedMotion = window.matchMedia(
      REDUCED_MOTION_QUERY
    ).matches;

    window.scrollTo({
      top: targetScroll,
      left: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const currentStage = journeyStages[activeStage];
  const CurrentIcon = currentStage.icon;

  return (
    <section
      className="journey-section"
      id="journey"
      aria-label="Our company journey"
    >
      {/* SECTION INTRODUCTION */}

      <div className="journey-intro">
        <div className="journey-intro-main">
          <span className="journey-eyebrow">
            <span className="journey-eyebrow-line" />
            OUR JOURNEY
          </span>

          <h2>
            Every great story
            <br />
            <span>moves forward.</span>
          </h2>
        </div>

        <div className="journey-intro-aside">
          <p>
            From our beginnings to the possibilities ahead, explore
            the milestones that continue to shape MGP Investments.
          </p>

          <div className="journey-scroll-hint">
            <span className="journey-scroll-dot" />
            <span>Scroll to travel through our story</span>
          </div>
        </div>
      </div>

      {/* SCROLL-DRIVEN JOURNEY */}

      <div
        className="journey-scroll-track"
        ref={journeyRef}
      >
        <div
          className="journey-sticky-stage"
          ref={stickyStageRef}
        >
          <div className="journey-stage-inner">
            {/* LEFT: ROADMAP */}

            <div className="journey-map-panel">
              <div className="journey-map-heading">
                <span>THE ROAD SO FAR</span>

                <span className="journey-map-subtitle">
                  Follow our progress
                </span>
              </div>

              <div className="journey-map">
                <div className="journey-map-glow" />

                <svg
                  className="journey-road-svg"
                  viewBox="0 0 780 420"
                  role="img"
                  aria-label="Interactive roadmap showing four milestones"
                >
                  <defs>
                    <linearGradient
                      id="journeyRoadGradient"
                      x1="0%"
                      y1="100%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop
                        offset="0%"
                        stopColor="#B98224"
                      />

                      <stop
                        offset="100%"
                        stopColor="#E3BE76"
                      />
                    </linearGradient>

                    <filter
                      id="journeyRoadGlow"
                      x="-50%"
                      y="-50%"
                      width="200%"
                      height="200%"
                    >
                      <feGaussianBlur
                        stdDeviation="4"
                        result="blur"
                      />

                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* DECORATIVE MAP LINES */}

                  <path
                    className="journey-map-contour"
                    d="M0 90 C130 20 180 150 300 90 S520 20 780 95"
                  />

                  <path
                    className="journey-map-contour"
                    d="M0 190 C140 120 220 240 360 175 S600 120 780 205"
                  />

                  <path
                    className="journey-map-contour"
                    d="M0 310 C120 250 240 350 390 290 S620 250 780 330"
                  />

                  {/* ROAD */}

                  <path
                    className="journey-road-shadow"
                    d={ROAD_PATH}
                  />

                  <path
                    className="journey-road-base"
                    d={ROAD_PATH}
                  />

                  <path
                    ref={roadRef}
                    className="journey-road-progress"
                    d={ROAD_PATH}
                  />

                  {/* MILESTONE MARKERS */}

                  {journeyStages.map((stage, index) => {
                    const [x, y] = ROAD_STOPS[index];

                    return (
                      <g
                        key={stage.id}
                        className={`journey-road-stop ${
                          activeStage === index
                            ? "is-active"
                            : ""
                        }`}
                        onClick={() => goToStage(index)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Explore ${stage.title}`}
                        onKeyDown={(event) => {
                          if (
                            event.key === "Enter" ||
                            event.key === " "
                          ) {
                            event.preventDefault();
                            goToStage(index);
                          }
                        }}
                      >
                        <circle
                          className="journey-stop-pulse"
                          cx={x}
                          cy={y}
                          r="22"
                        />

                        <circle
                          className="journey-stop-circle"
                          cx={x}
                          cy={y}
                          r="11"
                        />

                        <text
                          className="journey-stop-number"
                          x={x}
                          y={y + 4}
                          textAnchor="middle"
                        >
                          {stage.number}
                        </text>
                      </g>
                    );
                  })}

                  {/* MOVING MARKER */}

                  <g
                    ref={markerRef}
                    className="journey-moving-marker"
                    filter="url(#journeyRoadGlow)"
                  >
                    <circle
                      r="16"
                      className="journey-marker-halo"
                    />

                    <circle
                      r="8"
                      className="journey-marker-core"
                    />

                    <circle
                      r="3"
                      className="journey-marker-center"
                    />
                  </g>
                </svg>

                <div className="journey-map-caption">
                  <Sparkles size={14} />
                  <span>Milestones that move us forward</span>
                </div>
              </div>

              {/* MILESTONE NAVIGATION */}

              <div className="journey-milestone-nav">
                {journeyStages.map((stage, index) => (
                  <button
                    key={stage.id}
                    type="button"
                    className={`journey-milestone-button ${
                      activeStage === index
                        ? "is-active"
                        : ""
                    }`}
                    onClick={() => goToStage(index)}
                    aria-current={
                      activeStage === index ? "step" : undefined
                    }
                  >
                    <span className="journey-milestone-number">
                      {stage.number}
                    </span>

                    <span>{stage.title}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT: STORY PANEL */}

            <div
              className="journey-story-panel"
              aria-live="polite"
              aria-atomic="true"
            >
              <div className="journey-story-topline">
                <span className="journey-story-phase">
                  {currentStage.year}
                </span>

                <span className="journey-story-count">
                  {currentStage.number}
                  <span> / 04</span>
                </span>
              </div>

              <div
                className="journey-story-content"
                key={currentStage.id}
              >
                <div className="journey-story-icon">
                  <CurrentIcon
                    size={25}
                    strokeWidth={1.5}
                  />

                  <span className="journey-icon-orbit" />
                </div>

                <span className="journey-story-label">
                  CHAPTER {currentStage.number}
                </span>

                <h3>{currentStage.title}</h3>

                <h4>{currentStage.headline}</h4>

                <p>{currentStage.description}</p>

                <div className="journey-story-note">
                  <span className="journey-note-line" />
                  <span>{currentStage.detail}</span>
                </div>
              </div>

              <div className="journey-story-footer">
                <div className="journey-story-progress">
                  <span
                    className="journey-story-progress-fill"
                    style={{
                      width: `${
                        ((activeStage + 1) /
                          journeyStages.length) *
                        100
                      }%`,
                    }}
                  />
                </div>

                <span className="journey-story-footer-label">
                  {activeStage === journeyStages.length - 1
                    ? "The journey continues"
                    : "Next chapter ahead"}
                </span>
              </div>
            </div>
          </div>

          {/* VISUAL SCROLL INDICATOR */}

          <div className="journey-scroll-progress">
            <span className="journey-scroll-progress-fill" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default OurJourney;
