import {
  FiArrowRight,
  FiBarChart2,
  FiChevronLeft,
  FiChevronRight,
  FiCode,
  FiExternalLink,
  FiMenu,
  FiMonitor,
  FiPause,
  FiPlay,
} from "react-icons/fi";

export const Icon = ({
  name,
  className = "",
}: {
  name:
    | "arrow"
    | "monitor"
    | "code"
    | "chart"
    | "external"
    | "menu"
    | "previous"
    | "next"
    | "pause"
    | "play";
  className?: string;
}) => {
  const icons = {
    arrow: FiArrowRight,
    monitor: FiMonitor,
    code: FiCode,
    chart: FiBarChart2,
    external: FiExternalLink,
    menu: FiMenu,
    previous: FiChevronLeft,
    next: FiChevronRight,
    pause: FiPause,
    play: FiPlay,
  };
  const Component = icons[name];
  return <Component aria-hidden="true" className={className} />;
};
