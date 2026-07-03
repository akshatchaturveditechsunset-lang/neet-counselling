import React, { useState, useEffect } from 'react';
import { Layout, Table, Select, Tag, message, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';
import { LogoutOutlined, UsergroupAddOutlined } from '@ant-design/icons';

const { Header, Content } = Layout;
const { Title } = Typography;

export default function AdminDashboardPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchLeads = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/leads`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await response.json();
      if (data.success) {
        setLeads(data.data);
      }
    } catch (error) {
      message.error('Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleStatusChange = async (leadId, newStatus) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/leads/${leadId}/status`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      
      if (response.ok) {
        message.success('Lead status updated!');
        fetchLeads(); 
      }
    } catch (error) {
      message.error('Failed to update status');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const columns = [
    { title: 'Date', dataIndex: 'createdAt', render: (date) => new Date(date).toLocaleDateString() },
    { title: 'Student Name', dataIndex: 'studentName', key: 'name', className: 'font-semibold' },
    { title: 'Mobile', dataIndex: 'mobileNumber', key: 'mobile' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Interest', dataIndex: 'courseInterest', key: 'course', render: (course) => <Tag color="blue">{course}</Tag> },
    { title: 'NEET Year', dataIndex: 'neetYear', key: 'year' },
    { 
      title: 'Action / Status', 
      key: 'status',
      render: (_, record) => (
        <Select 
          value={record.status} 
          style={{ width: 130 }}
          onChange={(value) => handleStatusChange(record._id, value)}
          options={[
            { value: 'New', label: 'New' },
            { value: 'Contacted', label: 'Contacted' },
            { value: 'Follow-up', label: 'Follow-up' },
            { value: 'Converted', label: 'Converted' },
            { value: 'Closed', label: 'Closed' },
          ]}
        />
      )
    },
  ];

  return (
    <Layout className="min-h-screen bg-gray-50">
      <Header className="bg-brand-green px-8 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-3 text-white">
          <UsergroupAddOutlined className="text-2xl" />
          <span className="text-xl font-bold">Admin CRM Dashboard</span>
        </div>
        <button onClick={handleLogout} className="text-white hover:text-orange-300 font-medium flex items-center gap-2">
          <LogoutOutlined /> Logout
        </button>
      </Header>
      
      <Content className="p-8">
        <div className="max-w-7xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <Title level={3} className="mb-6 text-gray-800">Lead Management</Title>
          <Table 
            columns={columns} 
            dataSource={leads} 
            rowKey="_id"
            loading={loading}
            pagination={{ pageSize: 10 }}
          />
        </div>
      </Content>
    </Layout>
  );
}