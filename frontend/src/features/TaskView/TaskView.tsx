import React, { useState } from "react";
import { AppstoreOutlined, BarsOutlined } from "@ant-design/icons";
import { Segmented } from "antd";
import TaskTableLine from "../../widgets/TaskTableLine/TaskTableLine";
import TaskTable from "../../widgets/TaskTable/TaskTable";

const TaskView: React.FC = () => {
  const [viewType, setViewType] = useState<"List" | "Kanban">("Kanban");

  return (
    <div className="p-5">
      <div className="mb-5 flex justify-end">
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