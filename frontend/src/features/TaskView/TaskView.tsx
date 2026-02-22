import React, { useState } from "react";
import { AppstoreOutlined, BarsOutlined } from "@ant-design/icons";
import { Segmented } from "antd";
import TaskTableLine from "../../widgets/TaskTableLine/TaskTableLine";
import TaskTable from "../../widgets/TaskTable/TaskTable";

const TaskView: React.FC = () => {
  const [viewType, setViewType] = useState<"List" | "Kanban">("Kanban");

  return (
    <div className="p-4 sm:p-5 text-slate-900 dark:text-zinc-100">
      <div className="mb-4 sm:mb-5 flex justify-end">
        <Segmented
          value={viewType}
          onChange={(val) => setViewType(val as "List" | "Kanban")}
          options={[
            { value: "List", icon: <BarsOutlined /> },
            { value: "Kanban", icon: <AppstoreOutlined /> },
          ]}
        />
      </div>

      {viewType === "List" ? <TaskTableLine /> : <TaskTable />}
    </div>
  );
};

export default TaskView;