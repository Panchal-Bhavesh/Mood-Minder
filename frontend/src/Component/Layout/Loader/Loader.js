import React from "react";
import "./Loader.css";
import MetaData from "../MetaData";

const Loader = () => {
  return (
    <div className="loading">
      <MetaData title={"Loading"} />
      <div></div>
    </div>
  );
};

export default Loader;