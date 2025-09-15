import DashboardLayout from '../../components/Layout/DashboardLayout/DashboardLayout.jsx'
import LiveAuctionsPage from '../../Pages/LiveAuctionsPage.jsx'

export default function AuctionsRoute() {
  return (
    <DashboardLayout>
      <LiveAuctionsPage />
    </DashboardLayout>
  )
}
