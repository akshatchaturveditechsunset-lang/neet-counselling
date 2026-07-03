import React from 'react';
import { Layout, Menu, Avatar, Dropdown } from 'antd';
import {
  DashboardOutlined,
  LineChartOutlined,
  ToolOutlined,
  ReadOutlined,
  BellOutlined
} from '@ant-design/icons';
import FeeTable from '../components/dashboard/FeeTable';
import { useNavigate } from 'react-router-dom';
import { LogoutOutlined } from '@ant-design/icons';

const { Header, Sider, Content } = Layout;

export default function DashboardPage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };
  return (
    <Layout className="min-h-screen bg-brand-light">
      <Sider width={260} theme="light" className="shadow-lg z-10 border-r border-gray-100">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-green rounded-md flex items-center justify-center text-white font-bold">N</div>
          <span className="text-xl font-bold text-gray-800">NEET Support</span>
        </div>
        <Menu
          mode="inline"
          defaultSelectedKeys={['fee-stipend']}
          defaultOpenKeys={['tools']}
          className="border-none px-3"
          items={[
            { key: 'dash', icon: <DashboardOutlined />, label: 'Dashboard' },
            { key: 'analysis', icon: <LineChartOutlined />, label: 'Analysis' },
            {
              key: 'tools',
              icon: <ToolOutlined />,
              label: 'Tools',
              children: [
                { key: 'cutoff', label: 'Cut-off Allotment' },
                { key: 'fee-stipend', label: 'Fee Stipend & Bond' },
                { key: 'matrix', label: 'Fee & Seat Matrix' },
              ]
            },
            { key: 'post-exam', icon: <ReadOutlined />, label: 'Post Exam' },
          ]}
        />
      </Sider>

      <Layout>
        <Header className="bg-white px-8 flex justify-end items-center gap-6 shadow-sm z-0">
          <span className="text-gray-600 font-medium cursor-pointer">Services</span>
          <BellOutlined className="text-xl text-gray-600 cursor-pointer" />
          <Avatar size="large" style={{ backgroundColor: '#047857' }}>US</Avatar>
          <Dropdown menu={{ items: [{ key: 'logout', label: 'Logout', icon: <LogoutOutlined />, onClick: handleLogout }] }} placement="bottomRight">
            <Avatar size="large" style={{ backgroundColor: '#047857', cursor: 'pointer' }}>US</Avatar>
          </Dropdown>
        </Header>

        <Content className="p-8 overflow-auto">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Fee Stipend & Bond</h1>
              <p className="text-gray-500">View Courses and college-wise Stipend, Bond, & Fee Session for PG medical seats nationwide.</p>
            </div>

            <FeeTable />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}