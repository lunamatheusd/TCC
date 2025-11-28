import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppPontoColeta } from "./Tela_PontosColeta/App";
import { AppBeneficiarios } from "./Tela_Beneficiarios/App"
import { AppPerucas } from "./Tela_Perucas/App";
import { AppDoacoes } from "./Tela_Doacoes/App";

export function AppRouter() {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppPontoColeta />} />
        <Route path="/beneficiarios" element={<AppBeneficiarios />} />
        <Route path="/perucas" element={<AppPerucas />} />
        <Route path="/doacoes" element={<AppDoacoes />} />
      </Routes>
    </BrowserRouter>
 ) 
}