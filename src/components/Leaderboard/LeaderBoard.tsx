import Footer from "../Footer";
import Header from "./Header";
import LeaderBoardTable from "./LeaderBoardTable/LeaderBoardTable";
import StatisticsSection from "./StatisticsSection";
import TopPlayers from "./TopPlayers";

const LeaderBoard = () => {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <TopPlayers />
        <LeaderBoardTable />
        <StatisticsSection />
      </main>
      <Footer />
    </>
  );
};

export default LeaderBoard;
