import { Modal } from "react-native";

type DeleteTodoModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
};

const DeleteTodoModal: React.FC<DeleteTodoModalProps> = () => {
  return <Modal></Modal>;
};

export default DeleteTodoModal;
