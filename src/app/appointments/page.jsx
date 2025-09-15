import DashboardLayout from '../../components/Layout/DashboardLayout/DashboardLayout.jsx'
import MyAppointments from '../../Pages/MyAppointments.jsx'

export default function AppointmentsRoute() {
  return (
    <DashboardLayout>
      <MyAppointments />
    </DashboardLayout>
  )
}
