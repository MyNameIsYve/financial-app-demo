import Header from './components/Header';
import PortfolioValue from './components/PortfolioValue';
import TabNavigation from './components/TabNavigation';
import PerformanceStats from './components/PerformanceStats';
import Chart from './components/Chart';
import TimeFilter from './components/TimeFilter';
import BuyingPower from './components/BuyingPower';
import NotificationCards from './components/NotificationCards';
import BottomNav from './components/BottomNav';

function App() {
  return (
    <div className="min-h-screen bg-white flex justify-center">
      {/* Mobile Container */}
      <div className="w-full max-w-[390px] relative flex flex-col">
        {/* Fixed Header */}
        <Header />

        {/* Main Content - Scrollable */}
        <main className="flex-1 pt-[92px] pb-[79px] overflow-y-auto">
          {/* Portfolio Value Section */}
          <PortfolioValue />

          {/* Tab Navigation */}
          <TabNavigation />

          {/* Performance Stats */}
          <PerformanceStats />

          {/* Chart */}
          <Chart />

          {/* Time Period Filter */}
          <TimeFilter />

          {/* Buying Power */}
          <BuyingPower />

          {/* Notification Cards */}
          <NotificationCards />
        </main>

        {/* Fixed Bottom Navigation */}
        <BottomNav />
      </div>
    </div>
  );
}

export default App;
