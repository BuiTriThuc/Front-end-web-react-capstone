'use client';

import useExchange from "@/app/hooks/useExchange";
import { Layout, TableColumnsType } from "antd";
import { useRef, useState } from "react";
import { Badge, Dropdown, Space, Table } from 'antd';
import { Avatar, AvatarProps } from "antd";

const { Header, Content, Footer, Sider } = Layout;


type DataType = {
  key: string;
  exchanger: string;
  status: string;
  date: string;
};

interface ExpandedDataType {
  key: React.Key;
  name: string;
  resortName: string;
  property: string;
  apartmentId: string;
  arrivalDate: string;
  departureDate: string;
}
interface ExchangeListProps {
  initialItems?: any;
  currentUser?: Object | any | null;
}

const ExchangeTable: React.FC<ExchangeListProps> = ({ initialItems, currentUser }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { exchangeId, isOpen } = useExchange();
  const [isModelOpen, setIsModelOpen] = useState(false);
  const searchInput = useRef<HTMLInputElement>(null);

  const columns: TableColumnsType<DataType> = [
    {
      width: "3rem",
      render: (_, record: DataType) => (
        <Avatar
          src="https://i.pravatar.cc/300"
          size="large"
        />
      ),
    },
    {
      title: "Exchanger",
      dataIndex: "exchanger",
      sortDirections: ["descend", "ascend"],
      sorter: (a, b) => a.exchanger.toString().localeCompare(b.exchanger.toString()),
    },
    {
      title: "Status",
      dataIndex: "status",
      sortDirections: ["descend", "ascend"],
      render: () => <Badge status="success" text="Finished" />,
      sorter: (a, b) => a.status.toString().localeCompare(b.status.toString()),
    },
    {
      title: "Date",
      dataIndex: "date",
      render: (value: string) => new Date(value).toISOString().slice(0, 10),
      sortDirections: ["descend", "ascend"],
      sorter: (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    },
    { title: 'Action', key: 'operation', render: () => <a>Detail</a> },
  ];

  const expandedRowRender = () => {
    const columns: TableColumnsType<ExpandedDataType> = [
      { title: 'Name', dataIndex: 'name', key: 'name' },
      { title: 'Resort', dataIndex: 'resortName', key: 'resortName' },
      { title: 'Property', dataIndex: 'property', key: 'property' },
      { title: 'Apartment', dataIndex: 'apartmentId', key: 'apartmentId' },
      { title: 'Arrival Date', dataIndex: 'arrivalDate', key: 'arrivalDate' },
      { title: 'Departure Date', dataIndex: 'departureDate', key: 'departureDate' },
    ];

    const data = [];
    for (let i = 0; i < 2; ++i) {
      data.push({
        key: i.toString(),
        name: i % 2 === 0 ? 'Your trip' : `Exchanger ${i + 1}'s trip`,
        resortName: `Premier Village Phu Quoc Resort Managed by AccorHotels ${i + 1}`,
        property: `Sea view deluxe room ${i + 1}`,
        apartmentId: `S.102${i + 1}`,
        arrivalDate: `2023-01-${i + 1}`,
        departureDate: `2023-01-${i + 5}`,
      });
    }

    return <Table columns={columns} dataSource={data} pagination={false} />;
  };
  const data: DataType[] = [];
  for (let i = 0; i < 20; ++i) {
    data.push({
      key: i.toString(),
      exchanger: `Exchanger ${i + 1}`, // Change to a specific exchanger name or identifier
      status: i % 2 === 0 ? 'approved' : 'pending', // Alternating between 'approved' and 'pending'
      date: `2023-01-${i + 1} 12:00 PM`, // Change to a specific date and time
    });
  }

  return (
    <>
      {!isOpen&&<Table
        columns={columns}
        expandable={{ defaultExpandAllRows: true, expandedRowRender }}
        dataSource={data}
        size="middle"
      />}
    </>
  );
};

export default ExchangeTable;
