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
    <Modal open={isOpen} onCancel={onClose} footer={null} title={t('taskDetail.title')}>
      <div className="flex flex-col gap-3">
        <p><strong>{t('taskDetail.label.title')}:</strong> {task.title}</p>
        <p><strong>{t('taskDetail.label.description')}:</strong> {task.description}</p>
        <p><strong>{t('taskDetail.label.status')}:</strong> {task.status}</p>
        <p><strong>{t('taskDetail.label.created')}:</strong> 20.02.2026</p>
        <p><strong>{t('taskDetail.label.author')}:</strong> John Doe</p>
        <p><strong>{t('taskDetail.label.additional')}:</strong> Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
    </Modal>
  );
};

export default TaskDetailModal;