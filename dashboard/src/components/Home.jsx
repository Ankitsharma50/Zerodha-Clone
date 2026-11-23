import { useState } from "react";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);

  return (
    <>
      <TopBar
        isWatchlistOpen={isWatchlistOpen}
        setIsWatchlistOpen={setIsWatchlistOpen}
      />
      <Dashboard
        isWatchlistOpen={isWatchlistOpen}
        setIsWatchlistOpen={setIsWatchlistOpen}
      />
    </>
  );
};

export default Home;