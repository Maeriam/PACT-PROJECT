import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import type { ReactNode } from 'react'

// import Landing from './pages/Landing'
import Login from './pages/Login'
import SignUpRole from './pages/SignUpRole'
import ClientSignUp from './pages/ClientSignUp'
import ArtisanSignUp from './pages/ArtisanSignUp'
// import Terms from './pages/Terms'

import ClientLayout from './components/layout/ClientLayout'
import ClientDashboard from './pages/client/Dashboard'
import FindArtisan from './pages/client/FindArtisan'
import ArtisanProfile from './pages/client/ArtisanProfile'
import MyRequests from './pages/client/MyRequests'
// import ClientMessages from './pages/client/Messages'
// import ClientWallet from './pages/client/Wallet'
// import ClientNotifications from './pages/client/Notifications'
// import ClientProfilePage from './pages/client/Profile'
// import ClientSettings from './pages/client/Settings'
// import Contract from './pages/client/Contract'
// import FairQuote from './pages/client/FairQuote'
// import Dispute from './pages/client/Dispute'
// import JobReview from './pages/client/JobReview'

import ArtisanLayout from './components/layout/ArtisanLayout'
import ArtisanDashboard from './pages/artisan/Dashboard'
// import Requests from './pages/artisan/Requests'
// import ArtisanMessages from './pages/artisan/Messages'
// import ArtisanWallet from './pages/artisan/Wallet'
// import Reviews from './pages/artisan/Reviews'
// import ArtisanProfilePage from './pages/artisan/Profile'
// import ArtisanSettings from './pages/artisan/Settings'
// import ArtisanContract from './pages/artisan/Contract'
// import JobComplete from './pages/artisan/JobComplete'

function AuthLoadingScreen() {
    return (
        <div className="min-h-screen bg-page flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
    )
}

function ClientRoute({ children }: { children: ReactNode }) {
    const { user, role, loading } = useApp()
    // Wait for the /auth/me session-restore call before deciding — otherwise a
    // logged-in user gets bounced to /login on every page refresh, since `user`
    // starts out null while that request is still in flight.
    if (loading) return <AuthLoadingScreen />
    if (!user) return <Navigate to="/login" replace />
    if (role === 'artisan') return <Navigate to="/artisan" replace />
    return <ClientLayout>{children}</ClientLayout>
}

function ArtisanRoute({ children }: { children: ReactNode }) {
    const { user, role, loading } = useApp()
    if (loading) return <AuthLoadingScreen />
    if (!user) return <Navigate to="/login" replace />
    if (role === 'client') return <Navigate to="/client" replace />
    return <ArtisanLayout>{children}</ArtisanLayout>
}

// Keeps an already-authenticated user from landing back on login/signup —
// sends them straight to their dashboard instead.
function PublicOnlyRoute({ children }: { children: ReactNode }) {
    const { user, role, loading } = useApp()
    if (loading) return <AuthLoadingScreen />
    if (user) return <Navigate to={role === 'artisan' ? '/artisan' : '/client'} replace />
    return <>{children}</>
}

function AppRoutes() {
    return (
        <Routes>
            {/* Public */}
            {/* <Route path="/" element={<Landing />} /> */}
            <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
            <Route path="/signup" element={<PublicOnlyRoute><SignUpRole /></PublicOnlyRoute>} />
            <Route path="/signup/client" element={<PublicOnlyRoute><ClientSignUp /></PublicOnlyRoute>} />
            <Route path="/signup/artisan" element={<PublicOnlyRoute><ArtisanSignUp /></PublicOnlyRoute>} />
            {/* <Route path="/terms" element={<Terms />} /> */}

            {/* Client */}
            <Route path="/client" element={<ClientRoute><ClientDashboard /></ClientRoute>} />
            <Route path="/client/find" element={<ClientRoute><FindArtisan /></ClientRoute>} />
            <Route path="/client/artisan/:id" element={<ClientRoute><ArtisanProfile /></ClientRoute>} />
            <Route path="/client/requests" element={<ClientRoute><MyRequests /></ClientRoute>} />
            {/* <Route path="/client/messages" element={<ClientRoute><ClientMessages /></ClientRoute>} />
            <Route path="/client/wallet" element={<ClientRoute><ClientWallet /></ClientRoute>} />
            <Route path="/client/notifications" element={<ClientRoute><ClientNotifications /></ClientRoute>} />
            <Route path="/client/profile" element={<ClientRoute><ClientProfilePage /></ClientRoute>} />
            <Route path="/client/settings" element={<ClientRoute><ClientSettings /></ClientRoute>} />
            <Route path="/client/contract/:requestId" element={<ClientRoute><Contract /></ClientRoute>} />
            <Route path="/client/fairquote" element={<ClientRoute><FairQuote /></ClientRoute>} />
            <Route path="/client/dispute/:requestId" element={<ClientRoute><Dispute /></ClientRoute>} />
            <Route path="/client/jobs/:requestId/review" element={<ClientRoute><JobReview /></ClientRoute>} /> */}

            {/* Artisan */}
            {/* <Route path="/artisan" element={<ArtisanRoute><ArtisanDashboard /></ArtisanRoute>} />
            <Route path="/artisan/requests" element={<ArtisanRoute><Requests /></ArtisanRoute>} />
            <Route path="/artisan/messages" element={<ArtisanRoute><ArtisanMessages /></ArtisanRoute>} />
            <Route path="/artisan/wallet" element={<ArtisanRoute><ArtisanWallet /></ArtisanRoute>} />
            <Route path="/artisan/reviews" element={<ArtisanRoute><Reviews /></ArtisanRoute>} />
            <Route path="/artisan/profile" element={<ArtisanRoute><ArtisanProfilePage /></ArtisanRoute>} />
            <Route path="/artisan/settings" element={<ArtisanRoute><ArtisanSettings /></ArtisanRoute>} />
            <Route path="/artisan/contract/:requestId" element={<ArtisanRoute><ArtisanContract /></ArtisanRoute>} />
            <Route path="/artisan/jobs/:requestId/complete" element={<ArtisanRoute><JobComplete /></ArtisanRoute>} /> */}

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

export default function App() {
    return (
        <AppProvider>
            <BrowserRouter>
                <AppRoutes />
            </BrowserRouter>
        </AppProvider>
    )
}