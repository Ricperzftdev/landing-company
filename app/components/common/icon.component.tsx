import {
  FiArrowRight,
  FiBarChart2,
  FiCode,
  FiExternalLink,
  FiMonitor,
} from "react-icons/fi";

export const Icon = ({
  name,
  className = "",
}: {
  name: "arrow" | "monitor" | "code" | "chart" | "external";
  className?: string;
}) => {
  const icons = {
    arrow: FiArrowRight,
    monitor: FiMonitor,
    code: FiCode,
    chart: FiBarChart2,
    external: FiExternalLink,
  };
  const Component = icons[name];
  return <Component aria-hidden="true" className={className} />;
};
