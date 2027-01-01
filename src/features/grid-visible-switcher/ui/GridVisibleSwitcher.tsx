import { toggleGridVisible, useGridVisible } from "@/entities/scene";
import GridIcon from "@/shared/assets/icons/grid.svg?react";
import GridOffIcon from "@/shared/assets/icons/grid-off.svg?react";
import { Button } from "@/shared/ui/button";

import styles from "./GridVisibleSwitcher.module.css";

interface GridVisibleSwitcherProps {
  className?: string;
}

export const GridVisibleSwitcher = (props: GridVisibleSwitcherProps) => {
  const { className } = props;
  const gridVisible = useGridVisible();

  return (
    <Button
      className={`${styles.root} ${className ?? ""}`}
      onClick={toggleGridVisible}
    >
      {
        gridVisible
        ? <GridIcon width={20} height={20} />
        : <GridOffIcon width={20} height={20} />
      }
    </Button>
  );
};