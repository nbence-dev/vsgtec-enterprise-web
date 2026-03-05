import React from "react";
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const Home = async () => {
  await delay(5000);
  return <div></div>;
};

export default Home;
