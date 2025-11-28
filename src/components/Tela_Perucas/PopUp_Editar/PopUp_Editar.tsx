import React from 'react';
import PopUpCriar from '../PopUp_Criar/PopUpCriar';
import { Peruca } from '../../../services/api';

type Props = {
  onClose: () => void;
  data?: Peruca;
  onSaved?: (updated: Peruca) => void;
};

export const PopUpEdit: React.FC<Props> = ({ onClose, data, onSaved }) => {
  return (
    <PopUpCriar onClose={onClose} initialData={data} isEdit={true} perucaId={data?._id} onSaved={onSaved} />
  );
};

export default PopUpEdit;
