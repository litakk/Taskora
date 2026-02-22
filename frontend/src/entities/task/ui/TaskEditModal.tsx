import React, { useState } from 'react';
import { Button, Modal } from 'antd';
import { FaEdit } from "react-icons/fa";

import { useTaskStore, type Task } from '../model/taskStore';
import { useTranslation } from 'react-i18next';

interface TaskEditModalProps {
  taskId: string;
}

const TaskEditModal: React.FC<TaskEditModalProps> = ({ taskId }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [changeStatus, setChangeStatus] = useState<Task["status"]>("Todo");
  const [ChangeTitle, setChangeTitle] = useState("")
  const [ChangeDescription, setChangeDescription] = useState("")

  const task = useTaskStore((state) =>
    state.tasks.find((t) => t.id === taskId))
  if (!task) return null;

  const { t } = useTranslation();

  const updateTaskStore = useTaskStore(state => state.updateTask);

  const showModal = () => {
    setIsModalOpen(true);
    setChangeTitle(task.status)
    setChangeTitle(task.title);
    setChangeDescription(task.description);
  };

  const handleOk = async (e: React.FormEvent) => {

    e.preventDefault();

    const updateNewTask = {
      ...task,
      status: changeStatus,
      title: ChangeTitle,
      description: ChangeDescription
    };

    await updateTaskStore(updateNewTask);

    setIsModalOpen(false);
  };

  const handleCancel = () => { setIsModalOpen(false); };

  return (
    <div onClick={(e) => e.stopPropagation()}>
      <Button
        onClick={showModal}
        title={t('taskEdit.buttonTitle')}
        className="text-slate-600 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-zinc-200 border-slate-200 dark:border-zinc-700  min-w-[2rem] sm:min-w-[2.25rem] p-0 flex items-center justify-center"
      >
        <FaEdit />
      </Button>
      <Modal
        title={t('taskEdit.modal.title')}
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText={t('taskEdit.modal.ok')}
        cancelText={t('taskEdit.modal.cancel')}
        classNames={{
          header: "border-b border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm sm:text-base",
          footer: "border-t border-slate-200 dark:border-zinc-800 pt-2 sm:pt-3",
        }}
      >
        <form onSubmit={handleOk}>
          <div key={task.id} className="flex flex-col gap-4 sm:gap-5">

            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
              <span className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-zinc-400 w-20 sm:w-24 shrink-0">{t('taskEdit.label.status')}:</span>
              <select
                value={changeStatus}
                onChange={(e) => setChangeStatus(e.target.value as Task["status"])}
                className="
      w-full sm:flex-1
      bg-white dark:bg-zinc-900
      border border-slate-200 dark:border-zinc-700
      rounded-lg
      px-2 py-1.5 sm:px-3 sm:py-2
      text-xs sm:text-sm text-slate-800 dark:text-zinc-100
      focus:outline-none focus:ring-2 focus:ring-slate-300 dark:focus:ring-zinc-600
      transition duration-150
    "
              >
                <option value="Todo">{t('statusTodo')}</option>
                <option value="In Progress">{t('statusInProgress')}</option>
                <option value="Done">{t('statusDone')}</option>
              </select>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
              <span className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-zinc-400 w-20 sm:w-24 shrink-0">{t('taskEdit.label.title')}:</span>
              <input
                type="text"
                className="
          w-full sm:flex-1
          bg-white dark:bg-zinc-900
          border border-slate-200 dark:border-zinc-700
          rounded-lg
          px-2 py-1.5 sm:px-3 sm:py-2
      text-xs sm:text-sm text-slate-800 dark:text-zinc-100
          placeholder:text-slate-300 dark:placeholder:text-zinc-600
          focus:outline-none focus:ring-2 focus:ring-slate-300 dark:focus:ring-zinc-600
          transition duration-150
        "
                value={ChangeTitle}
                onChange={(e) => setChangeTitle(e.target.value)}
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
              <span className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-zinc-400 w-20 sm:w-24 shrink-0">{t('taskEdit.label.description')}:</span>
              <input
                type="text"
                className="
          w-full sm:flex-1
          bg-white dark:bg-zinc-900
          border border-slate-200 dark:border-zinc-700
          rounded-lg
          px-2 py-1.5 sm:px-3 sm:py-2
      text-xs sm:text-sm text-slate-800 dark:text-zinc-100
          placeholder:text-slate-300 dark:placeholder:text-zinc-600
          focus:outline-none focus:ring-2 focus:ring-slate-300 dark:focus:ring-zinc-600
          transition duration-150
        "
                value={ChangeDescription}
                onChange={(e) => setChangeDescription(e.target.value)}
              />
            </div>

            <button type="submit" style={{ display: "none" }} />
          </div>
        </form>

      </Modal>
    </div>
  );
};

export default TaskEditModal;