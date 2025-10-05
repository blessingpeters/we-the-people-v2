
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import NetworkStatus from './components/common/NetworkStatus';
import { Suspense } from 'react';
import AppRouter from './routes';
import { PageLoading } from './components/common/LoadingSpinner';
import { AppProviders } from './providers/AppProviders';

function App() {

  return (
    <AppProviders>
      <Suspense fallback={<PageLoading />}>
        <AppRouter />
      </Suspense>
      <NetworkStatus />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {}
        }}
      />
    </AppProviders>
  )
}

export default App
