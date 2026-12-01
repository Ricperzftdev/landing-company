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
  FiUsers,
  FiZap,
} from "react-icons/fi";
import { LuHandshake } from "react-icons/lu";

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
    | "play"
    | "users"
    | "zap"
    | "handshake";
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
    users: FiUsers,
    zap: FiZap,
    handshake: LuHandshake,
  };
  const Component = icons[name];
  return <Component aria-hidden="true" className={className} />;
};
