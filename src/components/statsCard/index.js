import classNames from "classnames";
import React from "react";
import styles from "./style.module.scss";

const StatsCard = () => {
  return (
    <div className={classNames(styles.lightTheme)}>
      <div className={classNames(styles.mainContainer)}>
        <div>StatsCard</div>
      </div>
    </div>
  );
};

export default StatsCard;
