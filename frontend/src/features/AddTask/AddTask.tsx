import React, { useState } from 'react';
import { Modal, Input, Button } from 'antd';
import { useTaskStore } from '../../entities/task/model/taskStore';
import { useTranslation } from "react-i18next";

const AddTask: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const { t } = useTranslation();

  const addTask = useTaskStore((s) => s.addTask);

  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);

  const handleOk = async (e: React.FormEvent) => {

    e.preventDefault();

    await addTask({
      title,
      description,
      status: "Todo"
    });

    setTitle('');
    setDescription('');
    setIsModalOpen(false);
  };

  return (
    <>
      <Button
        onClick={showModal}
        className="
          flex items-center gap-2
          px-4 py-2
          bg-white dark:bg-zinc-900
          border border-slate-200 dark:border-zinc-800
          rounded-xl
          text-sm font-medium
          text-slate-500 dark:text-zinc-400
          hover:text-slate-700 dark:hover:text-zinc-200
          hover:border-slate-300 dark:hover:border-zinc-700
          hover:shadow-sm
          transition-all duration-150
          cursor-pointer
        "
      >
        {t("addTask")}
      </Button>

      <Modal
        title={t('addTaskModal.title')}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText={t('addTaskModal.ok')}
        cancelText={t('addTaskModal.cancel')}
        className="rounded-2xl"
        closable={{ 'aria-label': 'Custom Close Button' }}
        classNames={{
          header: "border-b border-slate-100 dark:border-zinc-800 pb-3",
          body: "pt-4 flex flex-col gap-4",
          footer: "border-t border-slate-100 dark:border-zinc-800 pt-3",
        }}
      >
        <form onSubmit={handleOk}>
          <Input
            placeholder={t('addTaskModal.placeholder.title')}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <br />
          <br />
          <Input
            placeholder={t('addTaskModal.placeholder.description')}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button type="submit" style={{ display: "none" }} />
        </form>

      </Modal>
    </>
  );
};

export default AddTask;