import {
  useState,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type PointerEvent,
  type WheelEvent,
} from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";
import { projectImageMap, projectLinkMap } from "../data/projectImageMap.ts";

interface GitHubRepo {
  name: string;
  full_name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  language: string | null;
  topics?: string[];
  owner: {
    login: string;
  };
  pushed_at: string;
  created_at: string;
  fork: boolean;
  archived: boolean;
  has_pages: boolean;
}

interface PortfolioProject {
  title: string;
  category: string;
  tools: string;
  image: string;
  link: string;
  updatedAt: string;
}

const rawGitHubUsernames =
  import.meta.env.VITE_GITHUB_USERNAMES ||
  import.meta.env.VITE_GITHUB_USERNAME ||
  "sommayadeep,sommayadeepsaha";

const GITHUB_USERNAMES = Array.from(
  new Set(
    rawGitHubUsernames
      .split(",")
      .map((name: string) => name.trim())
      .filter(Boolean)
  )
);
const GITHUB_PROJECT_LIMIT = 12;
const DEFAULT_PROJECT_IMAGE = "/images/Screenshot%202026-05-18%20at%205.43.16%E2%80%AFPM.png";

const readableDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
  });

const getRepoCategory = (repo: GitHubRepo) => {
  const topicLabel = repo.topics?.[0]?.replace(/[-_]/g, " ");
  if (topicLabel) return topicLabel;
  if (repo.language) return `${repo.language} project`;
  return "Web project";
};

const getRepoTools = (repo: GitHubRepo) => {
  const topics = (repo.topics || []).slice(0, 3).map((item) => item.replace(/[-_]/g, " "));
  if (repo.language) topics.unshift(repo.language);
  if (!topics.length) return "Code, architecture, deployment";
  return topics.join(", ");
};

const getRepoLink = (repo: GitHubRepo) => {
  const overrideLink = projectLinkMap[repo.name];
  if (overrideLink) return overrideLink;
  if (repo.homepage) return repo.homepage;
  if (repo.has_pages) return `https://${repo.owner.login}.github.io/${repo.name}/`;
  return repo.html_url;
};

const mapRepoToProject = (repo: GitHubRepo): PortfolioProject => ({
  title: repo.name,
  category: getRepoCategory(repo),
  tools: getRepoTools(repo),
  image: projectImageMap[repo.name] || DEFAULT_PROJECT_IMAGE,
  link: getRepoLink(repo),
  updatedAt: repo.pushed_at,
});

const Work = () => {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const dragStartX = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProjects = async () => {
      try {
        setIsLoading(true);
        const responses = await Promise.all(
          GITHUB_USERNAMES.map((username) =>
            fetch(
              `https://api.github.com/users/${username}/repos?sort=updated&per_page=100&type=owner`,
              { signal: controller.signal }
            )
          )
        );

        const successfulResponses = responses.filter((response) => response.ok);
        if (!successfulResponses.length) {
          throw new Error("Unable to fetch GitHub repositories");
        }

        const results = await Promise.all(
          successfulResponses.map((response) => response.json() as Promise<GitHubRepo[]>)
        );

        const allRepos = results.flat();
        const uniqueRepos = Array.from(
          new Map(allRepos.map((repo) => [repo.full_name, repo])).values()
        );

        const syncedProjects = uniqueRepos
          .filter((repo) => !repo.fork && !repo.archived)
          .sort(
            (a, b) =>
              new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
          )
          .slice(0, GITHUB_PROJECT_LIMIT)
          .map(mapRepoToProject);

        setProjects(syncedProjects);
        setCurrentIndex(0);
      } catch {
        if (!controller.signal.aborted) {
          setProjects([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchProjects();

    return () => controller.abort();
  }, []);

  const timelineProjects = useMemo(
    () =>
      [...projects].sort(
        (a, b) =>
          new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
      ),
    [projects]
  );
  const projectCount = projects.length;

  const goToSlide = useCallback(
    (index: number) => {
      if (!projectCount) return;
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating, projectCount]
  );

  const goToPrev = useCallback(() => {
    if (projectCount <= 1) return;
    const newIndex =
      currentIndex === 0 ? projectCount - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide, projectCount]);

  const goToNext = useCallback(() => {
    if (projectCount <= 1) return;
    const newIndex =
      currentIndex === projectCount - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide, projectCount]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (projectCount <= 1 || event.button !== 0) return;

    dragStartX.current = event.clientX;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    setDragOffset(event.clientX - dragStartX.current);
  };

  const finishPointerDrag = (event?: PointerEvent<HTMLDivElement>) => {
    const startX = dragStartX.current;
    const swipeDistance = startX === null || !event ? 0 : event.clientX - startX;

    dragStartX.current = null;
    setIsDragging(false);
    setDragOffset(0);

    if (Math.abs(swipeDistance) >= 48) {
      suppressClick.current = true;
      if (swipeDistance > 0) {
        goToPrev();
      } else {
        goToNext();
      }
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
    }
  };

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    const delta =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.shiftKey
          ? event.deltaY
          : 0;

    if (!delta || projectCount <= 1) return;

    event.preventDefault();
    if (delta > 0) {
      goToNext();
    } else {
      goToPrev();
    }
  };

  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="work-container section-container">
        <h2 id="work-title">
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {isLoading && <p className="work-status">Syncing projects from GitHub...</p>}
          {!isLoading && !projects.length && (
            <p className="work-status">
              Could not load GitHub projects right now. Please try again later.
            </p>
          )}
          {!isLoading && projects.length === 1 && (
            <p className="work-status">
              Only one project found. Add more repos on your GitHub account to enable sliding.
            </p>
          )}

          {/* Slides */}
          <div
            className="carousel-track-container"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPointerDrag}
            onPointerCancel={() => finishPointerDrag()}
            onWheel={handleWheel}
            onClickCapture={(event) => {
              if (suppressClick.current) {
                event.preventDefault();
                event.stopPropagation();
                suppressClick.current = false;
              }
            }}
          >
            <div
              className={`carousel-track ${isDragging ? "carousel-track-dragging" : ""}`}
              style={{
                transform: `translateX(calc(-${currentIndex * 100}% + ${dragOffset}px))`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number" aria-hidden="true">
                        <span>0{index + 1}</span>
                      </div>
                      <div className="carousel-details">
                        <h3>{project.title}</h3>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <p className="carousel-date">
                          Updated {readableDate(project.updatedAt)}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={`Screenshot of ${project.title}`}
                        link={project.link}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-navigation">
            <button
              className="carousel-arrow carousel-arrow-left"
              onClick={goToPrev}
              aria-label="Previous project"
              data-cursor="disable"
              disabled={projectCount <= 1}
            >
              <MdArrowBack />
            </button>
            <div className="carousel-dots">
              {projects.map((_, index) => (
                <button
                  key={index}
                  className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                    }`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to project ${index + 1}`}
                  data-cursor="disable"
                  disabled={projectCount <= 1}
                />
              ))}
            </div>
            <button
              className="carousel-arrow carousel-arrow-right"
              onClick={goToNext}
              aria-label="Next project"
              data-cursor="disable"
              disabled={projectCount <= 1}
            >
              <MdArrowForward />
            </button>
          </div>

          {timelineProjects.length > 0 && (
            <div className="projects-timeline">
              {timelineProjects.map((project) => (
                <button
                  key={`${project.title}-${project.updatedAt}`}
                  className="timeline-item"
                  onClick={() => {
                    const targetIndex = projects.findIndex(
                      (item) => item.title === project.title
                    );
                    if (targetIndex >= 0) goToSlide(targetIndex);
                  }}
                  data-cursor="disable"
                >
                  <span className="timeline-date">{readableDate(project.updatedAt)}</span>
                  <span className="timeline-title">{project.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Work;
