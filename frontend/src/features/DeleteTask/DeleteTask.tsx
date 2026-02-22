import { useTaskStore } from "../../entities/task/model/taskStore";
import { RiDeleteBin2Line } from "react-icons/ri";
import { useTranslation } from 'react-i18next';

interface Props {
  taskId: string;
}

const DeleteTask: React.FC<Props> = ({ taskId }) => {

  const deleteTask = useTaskStore((s) => s.deleteTask)
  const { t } = useTranslation();

  const handleDelete = async () => {
    await deleteTask(taskId)
  }

  return (
    <button
      onClick={handleDelete}
      className="
        flex items-center justify-center
        w-7 h-7 sm:w-8 sm:h-8
        rounded-md sm:rounded-lg
        text-slate-400 dark:text-zinc-500
        border border-transparent
        hover:text-red-500 dark:hover:text-red-400
        hover:bg-red-50 dark:hover:bg-red-500/10
        hover:border-red-100 dark:hover:border-red-500/20
       
        transition-all duration-150
      "
      title={t('deleteTask.title')}
    >
      <RiDeleteBin2Line size={16} />
    </button>
  );
};

export default DeleteTask;