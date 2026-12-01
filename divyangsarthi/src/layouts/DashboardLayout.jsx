import { Outlet } from '@tanstack/react-router'
import { DashboardProvider } from '../context/DashboardProvider'

export default function DashboardLayout() {
  return <DashboardProvider><Outlet /></DashboardProvider>
}