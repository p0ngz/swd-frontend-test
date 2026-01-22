"use client";
import styles from "./tableUser.module.css";
import React, { useState } from "react";
import { Table, Button } from "antd";
import type { TableColumnsType } from "antd";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { deleteUser, isUpdateUser } from "@/store/userSlice";
import type { User } from "@/types/user.types";
import type { TableTranslation } from "@/types/test3Props.types";
import type { GetProp, TableProps } from "antd";

type TablePaginationConfig = Exclude<
  GetProp<TableProps, "pagination">,
  boolean
>;
interface TableParams {
  pagination?: TablePaginationConfig;
}
interface TableUserProps {
  translations: TableTranslation;
}

const TableUser: React.FC<TableUserProps> = ({ translations }) => {
  const dispatch = useAppDispatch();
  const users = useAppSelector((state) => state.user.users);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [tableParams, setTableParams] = useState<TableParams>({
    pagination: {
      current: 1,
      pageSize: 5,
    },
  });
  const pageSize = 5;

  const handleEdit = (userId: string) => {
    dispatch(isUpdateUser(userId));
  };

  const handleDelete = (userId: string) => {
    dispatch(deleteUser(userId));
  };

  const columns: TableColumnsType<User> = [
    {
      title: "Name",
      key: "name",
      render: (_, record) => `${record.firstName} ${record.lastName}`,
    },
    {
      title: translations.Gender.title,
      dataIndex: "gender",
      key: "gender",
      render: (gender: string) => {
        if (gender === "male") return translations.Gender.male;
        if (gender === "female") return translations.Gender.female;
        if (gender === "unsex") return translations.Gender.unsex;
        return gender;
      },
    },
    {
      title: translations.Phone,
      key: "phone",
      render: (_, record) => `${record.phonePrefix}${record.phone}`,
    },
    {
      title: translations.Nationality.title,
      dataIndex: "nationality",
      key: "nationality",
      render: (nationality: string) => {
        if (nationality.toLowerCase() === "thai")
          return translations.Nationality.thai;
        return nationality;
      },
    },
    {
      title: translations.button.title,
      key: "action",
      render: (_, record) => (
        <div className={styles.actionButtons}>
          <Button
            type="link"
            onClick={() => handleEdit(record.id)}
            className={styles.editBtn}
          >
            {translations.button.edit}
          </Button>
          <Button
            type="link"
            danger
            onClick={() => handleDelete(record.id)}
            className={styles.deleteBtn}
          >
            {translations.button.delete}
          </Button>
        </div>
      ),
    },
  ];

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    console.log("selectedRowKeys changed: ", newSelectedRowKeys);
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  const totalPages = Math.ceil(users.length / pageSize);

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      setTableParams(() => {
        return { pagination: { current: currentPage - 1, pageSize: pageSize } };
      });
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      setTableParams(() => {
        return { pagination: { current: currentPage + 1, pageSize: pageSize } };
      });
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allRows = users.map((user) => user.id);
      setSelectedRowKeys(allRows);
    } else {
      setSelectedRowKeys([]);
    }
  };

  const handleDeleteSelected = () => {
    selectedRowKeys.forEach((key) => {
      dispatch(deleteUser(key as string));
    });
    setSelectedRowKeys([]);
  };

  return (
    <div className={styles.tableContainer}>
      <div className={styles.topTable}>
        <div id="left-panel-table">
          <input
            type="checkbox"
            className={styles.selectAllCheckbox}
            checked={
              selectedRowKeys.length === users.length && users.length > 0
            }
            onChange={(e) => handleSelectAll(e.target.checked)}
            disabled={
              selectedRowKeys.length === users.length && users.length < 0
            }
            style={{ marginRight: "8px" }}
          />
          <label style={{ marginRight: "16px" }}>Select All</label>
          <Button
            danger
            onClick={handleDeleteSelected}
            disabled={selectedRowKeys.length === 0}
            className={styles.deleteSelectedBtn}
          >
            Delete Selected ({selectedRowKeys.length})
          </Button>
        </div>
        <div id="right-panel-table">
          <Button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className={styles.paginationBtn}
          >
            {translations.button.previous}
          </Button>
          <span className={styles.pageInfo}>
            page {currentPage} {totalPages > 1 ? `of ${totalPages}` : ""}
          </span>
          <Button
            onClick={handleNextPage}
            disabled={currentPage === totalPages || users.length === 0}
            className={styles.paginationBtn}
          >
            {translations.button.next}
          </Button>
        </div>
      </div>
      <Table<User>
        columns={columns}
        dataSource={users}
        rowKey="id"
        rowSelection={rowSelection}
        pagination={{ ...tableParams.pagination, position: [] }}
        className={styles.table}
        locale={{ emptyText: translations.isLoading }}
        style={{ backgroundColor: "rgba(255, 255, 255, 0.5)" }}
      />
    </div>
  );
};

export default TableUser;
