import { Plus } from "lucide-react";

type NewButtonProps = {
  onClick(): void;
};

export default function NewButton({ onClick }: NewButtonProps) {
  return (
    <button onClick={onClick}>
      <Plus size={16} /> New
    </button>
  );
}
