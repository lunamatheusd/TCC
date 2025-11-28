import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
import "./PopUp_Ver.css";
import { PopUpEdit } from "../PopUp_Editar/PopUp_Editar";
import api, { Peruca } from '../../../services/api';


type Props = {
	onClose: () => void;
	data?: Peruca;
};

export const PopUpVer: React.FC<Props> = ({ onClose, data }) => {
	const [showEditarDoacao, setShowEditarDoacao] = useState(false);
	const overlayRef = useRef<HTMLDivElement | null>(null);
	const previouslyFocused = useRef<HTMLElement | null>(null);
	const closeButtonRef = useRef<HTMLButtonElement | null>(null);
	const [ form, setForm ] = useState<Peruca | undefined>(data as Peruca | undefined);

	useEffect(() => {
		const onKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
		const prev = previouslyFocused.current;
		document.addEventListener('keydown', onKeyDown);
		document.body.style.overflow = 'hidden';
		return () => {
			document.removeEventListener('keydown', onKeyDown);
			document.body.style.overflow = '';
			if (prev && typeof prev.focus === 'function') prev.focus();
		};
	}, [onClose]);

	function onOverlayClick(e: React.MouseEvent) {
		if (e.target === overlayRef.current) onClose();
	}

	return ReactDOM.createPortal(
		<div className="bene-overlay" ref={overlayRef} onMouseDown={onOverlayClick} aria-hidden="false">
			<div className="bene-modal" role="dialog" aria-modal="true" aria-labelledby="popup-title">
				
				<div className="bene-header">
					<div className="bene-title">
						<h2>Detalhes da Peruca</h2>
					</div>

					<div className="bene-actions">
						<button ref={closeButtonRef} className="btn-close" aria-label="Fechar" onClick={onClose}>×</button>
					</div>
					{showEditarDoacao && <PopUpEdit data={form} onClose={() => setShowEditarDoacao(false)} onSaved={(updated) => { setForm(updated); setShowEditarDoacao(false); }} />}
				</div>

				<div className="bene-body">
					<div className="bene-column">
						<div className="bene-row">
							<span className="label">Status</span>
							<div className="value"><span className="status-pill">{form?.status ?? "-"}</span></div>
						</div>

						<div className="bene-row">
							<span className="label">Data de Envio</span>
							<div className="value">{form?.data_envio ?? "-"}</div>
						</div>

						<div className="bene-row">
							<span className="label">Beneficiário</span>
												<div className="value">{(() => {
														const b = form?.beneficiario;
														if (!b) return '-';
														if (typeof b === 'string' || typeof b === 'number') return String(b);
														return (b as any).nome ?? String(b);
													})()}</div>
						</div>

						<div className="bene-row">
							<span className="label">Observações</span>
							<div className="value">{form?.observacoes ?? "-"}</div>
						</div>
					</div>

					<div className="bene-column">
						<div className="bene-row">
							<span className="label">Previsão de Entrega</span>
							<div className="value">{form?.data_entrega ?? "-"}</div>
						</div>

						<div className="bene-row">
							<span className="label">Doações de Cabelo Utilizadas</span>
							<div className="value">{Array.isArray(form?.doacoes) ? (form!.doacoes.map((d: any) => String(d)).join(', ')) : (form?.doacoes ?? '-')}</div>
						</div>
					</div>
				</div>
			</div>
		</div>,
		document.body
	);
}

export default PopUpVer;
