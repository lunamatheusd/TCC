import React, { useState } from "react";
import "./PopUp_Ver.css";

interface BeneData {
  nome: string;
  data_nascimento: string;
  cpf: string;
  telefone: string;
  email: string;
  cep: string;
  numero_residencia: string;
  foto_cabelo?: string;

}

interface Props {
	onClose: () => void;
	data?: BeneData;
}

const PopUpVer: React.FC<Props> = ({ onClose, data }) => {

	const [ form ] = useState<BeneData>(
		data ?? {
			nome: "Maria Oliveira",
			data_nascimento: "15/05/1985",
			cpf: "123.456.789-10",
			telefone: "(11) 98765-4321",
			email: "maria@gmail.com",
			foto_cabelo: "",
			cep: "Rua das Flores, 123",
			numero_residencia: "São Paulo",
			//status: "Aguardando",
		}
	);

	const [showImage, setShowImage] = useState(false);

	const openImage = () => {
		if (form.foto_cabelo) setShowImage(true);
		else alert('Nenhuma foto disponível para este beneficiário.');
	};

	const closeImage = () => setShowImage(false);

	return (
		<div className="bene-overlay" onClick={onClose} aria-modal>
			<div className="bene-modal" onClick={(e) => e.stopPropagation()} role="dialog">
				<header className="bene-header">
					<div className="bene-title">
						<h2>Detalhes do Beneficiario</h2>
					</div>
					<div className="bene-actions">
						<button className="btn-close" onClick={onClose} aria-label="Fechar">×</button>
					</div>
				</header>

				<div className="bene-body">
					<div className="bene-column">
						<div className="bene-row">
							<div className="label">Nome Completo</div>
							<div className="value">{form.nome}</div>
						</div>

						<div className="bene-row">
							<div className="label">CPF</div>
							<div className="value">{form.cpf}</div>
						</div>

						<div className="bene-row">
							<div className="label">E-mail</div>
							<div className="value">{form.email}</div>
						</div>

						<div className="bene-row">
							<div className="label">CEP</div>
							<div className="value">{form.cep}</div>
						</div>

						<div className="bene-row">
							<div className="label">Número</div>
							<div className="value">{form.numero_residencia}</div>
						</div>
					</div>

					<div className="bene-column">
						<div className="bene-row">
							<div className="label">Data de Nascimento</div>
							<div className="value">{form.data_nascimento}</div>
						</div>

						<div className="bene-row">
							<div className="label">Telefone</div>
							<div className="value">{form.telefone}</div>
						</div>

						<div className="bene-row">
							<div className="label">Foto do cabelo</div>
							<div className="value"><button className="btn-view" onClick={openImage}>Ver</button></div>
						</div>

						<div className="bene-row">
							{/* Observações removido */}
						</div>
					</div>
				</div>

				{showImage && (
					<div className="image-overlay" onClick={closeImage}>
						<div className="image-modal" onClick={(e) => e.stopPropagation()} role="dialog">
							<button className="btn-close-image" onClick={closeImage} aria-label="Fechar">×</button>
							{form.foto_cabelo ? (
								<img src={form.foto_cabelo} alt="Foto do cabelo" style={{ maxWidth: '100%', maxHeight: '80vh' }} />
							) : (
								<div>Nenhuma imagem disponível</div>
							)}
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default PopUpVer;

