import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { GestaoPontoColeta } from './PontoColeta';

export function AppPontoColeta() {
  return (
  <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <GestaoPontoColeta />
        </main>
      </div>
    </div>
    )
  
}