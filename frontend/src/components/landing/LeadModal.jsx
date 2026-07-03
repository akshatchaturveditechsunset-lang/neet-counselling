import React, { useState } from 'react';
import { Modal, Form, Input, Select, Button, message } from 'antd';

export default function LeadModal({ isOpen, onClose }) {
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/leads/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: values.studentName,
          mobileNumber: values.mobileNumber,
          email: values.email || '',
          courseInterest: values.courseInterest,
          neetYear: Number(values.neetYear),
          neetRank: Number(values.neetRank) || 0
        })
      });

      const data = await response.json();

      if (data.success) {
        message.success('Enquiry submitted successfully! Our counsellors will contact you soon.');
        sessionStorage.setItem('leadCaptured', 'true');
        form.resetFields();
        onClose();
      } else {
        message.error(data.message || 'Failed to submit enquiry');
      }
    } catch (error) {
      message.error('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={isOpen} onCancel={onClose} footer={null} centered className="rounded-2xl">
      <div className="text-center p-4 space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Get Free Guidance</h2>
        <p className="text-gray-500 mb-6">Drop your details and our experts will contact you.</p>
        
        <Form form={form} layout="vertical" onFinish={onFinish} size="large">
          <Form.Item name="studentName" rules={[{ required: true, message: 'Required' }]}>
            <Input placeholder="Your Full Name" className="rounded-lg" />
          </Form.Item>
          
          <Form.Item name="mobileNumber" rules={[{ required: true, message: 'Required' }]}>
            <Input placeholder="Mobile Number" className="rounded-lg" />
          </Form.Item>

          <div className="flex gap-4">
            <Form.Item name="courseInterest" className="w-1/2" rules={[{ required: true, message: 'Required' }]} initialValue="PG">
              <Select options={[{ value: 'PG', label: 'NEET PG' }, { value: 'MDS', label: 'NEET MDS' }]} />
            </Form.Item>
            
            <Form.Item name="neetYear" className="w-1/2" rules={[{ required: true, message: 'Required' }]} initialValue="2024">
              <Select options={[{ value: '2024', label: '2024' }, { value: '2025', label: '2025' }]} />
            </Form.Item>
          </div>

          <Form.Item name="neetRank">
            <Input type="number" placeholder="Expected Rank (Optional)" className="rounded-lg" />
          </Form.Item>

          <Form.Item className="mb-0 mt-4">
            <Button type="primary" htmlType="submit" loading={loading} className="w-full bg-brand-orange hover:bg-orange-600 border-none rounded-lg h-12 text-lg font-semibold">
              Request Call Back
            </Button>
          </Form.Item>
        </Form>
      </div>
    </Modal>
  );
}