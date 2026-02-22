import React from 'react';
import { useTranslation } from 'react-i18next';
import { Modal } from 'antd';
import { useTaskStore } from '../../entities/task/model/taskStore';

interface TaskDetailModalProps {
  taskId: string;
  isOpen: boolean;
  onClose: () => void;
}

const TaskDetailModal: React.FC<TaskDetailModalProps> = ({ taskId, isOpen, onClose }) => {
  const { t } = useTranslation();
  const task = useTaskStore(state => state.tasks.find(t => t.id === taskId));
  if (!task) return null;

  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      footer={null}
      title={t('taskDetail.title')}
      classNames={{
        content: "bg-white dark:bg-zinc-900 w-[calc(100%-2rem)] sm:w-full max-w-[calc(100vw-2rem)] sm:max-w-lg md:max-w-xl",
        header: "border-b border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm sm:text-base",
      }}
    >
      <div className="flex flex-col gap-2 sm:gap-3 text-slate-800 dark:text-zinc-200 text-xs sm:text-sm md:text-base">
        <p><strong>{t('taskDetail.label.title')}:</strong> {task.title}</p>
        <p><strong>{t('taskDetail.label.description')}:</strong> {task.description}</p>
        <p><strong>{t('taskDetail.label.status')}:</strong> {t({ Todo: 'statusTodo', 'In Progress': 'statusInProgress', Done: 'statusDone' }[task.status])}</p>
        <p><strong>{t('taskDetail.label.created')}:</strong> 20.02.2026</p>
        <p><strong>{t('taskDetail.label.author')}:</strong> John Doe</p>
        <p><strong>{t('taskDetail.label.additional')}:</strong> Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
    </Modal>
  );
};

export default TaskDetailModal;