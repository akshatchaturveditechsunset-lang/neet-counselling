import React from 'react';
import { Table, Select, Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const columns = [
  { title: 'Sl. No', dataIndex: 'id', key: 'id', width: 80 },
  { title: 'College Name', dataIndex: 'college', key: 'college', className: 'font-medium text-brand-green' },
  { title: 'Institute Type', dataIndex: 'type', key: 'type' },
  { title: 'Quota', dataIndex: 'quota', key: 'quota' },
  { title: 'Branch', dataIndex: 'branch', key: 'branch' },
  { title: 'Fee', dataIndex: 'fee', key: 'fee' },
  { title: 'Stipend', dataIndex: 'stipend', key: 'stipend' },
  { title: 'Bond Years', dataIndex: 'bondYears', key: 'bondYears' },
  { title: 'Bond Penalty', dataIndex: 'penalty', key: 'penalty' },
];

const data = [
  { id: 1, college: 'SMS Medical College, Jaipur', type: 'Government', quota: 'State Quota', branch: 'Radio Diagnosis', fee: '7320', stipend: '₹87,216*', bondYears: '2', penalty: '₹50,00,000' },
  { id: 2, college: 'Cmc, Vellore', type: 'Private', quota: 'CMC-General', branch: 'General Medicine', fee: '----', stipend: '₹51,000', bondYears: '-', penalty: '₹0' },
  { id: 3, college: 'Gauhati Medical College', type: 'Government', quota: 'UR', branch: 'Radio Diagnosis', fee: '27300', stipend: '₹55,200*', bondYears: '2*', penalty: '₹15,00,000*' },
];

export default function FeeTable() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      
      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <Select defaultValue="2024" className="w-32" options={[{ value: '2024', label: '2024' }]} />
        <Select defaultValue="mdms" className="w-40" options={[{ value: 'mdms', label: 'MD/MS' }]} />
        <Select placeholder="Select State" className="w-48" options={[{ value: 'rj', label: 'Rajasthan' }, { value: 'tn', label: 'Tamil Nadu' }]} />
        <Select placeholder="Select Course" className="w-48" options={[{ value: 'radio', label: 'Radio Diagnosis' }]} />
        <Select placeholder="Select Institute Type" className="w-48" options={[{ value: 'gov', label: 'Government' }, { value: 'pvt', label: 'Private' }]} />
      </div>

      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-semibold text-gray-700">Showing <span className="text-brand-green">72538 records</span></span>
        <Input 
          placeholder="Search by College Name" 
          prefix={<SearchOutlined className="text-gray-400" />} 
          className="w-72 rounded-full"
        />
      </div>

      <Table 
        columns={columns} 
        dataSource={data} 
        pagination={{ pageSize: 10, position: ['bottomRight'] }}
        rowClassName="hover:bg-gray-50 transition-colors"
        className="border border-gray-100 rounded-lg overflow-hidden"
      />
    </div>
  );
}