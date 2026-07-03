import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Form, Input, Button, message, Select } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      
      const data = await response.json();

      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        message.success('Registration successful!');
        navigate('/dashboard');
      } else {
        message.error(data.message || 'Registration failed');
      }
    } catch (error) {
      message.error('Server connection failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Create an Account</h2>
          <p className="text-gray-500">Join NEET Support today</p>
        </div>

        <Form name="register" onFinish={onFinish} layout="vertical" size="large">
          <Form.Item name="name" rules={[{ required: true, message: 'Please input your Full Name!' }]}>
            <Input prefix={<UserOutlined className="text-gray-400" />} placeholder="Full Name" className="rounded-lg" />
          </Form.Item>
          <Form.Item name="email" rules={[{ required: true, type: 'email', message: 'Please input a valid Email!' }]}>
            <Input prefix={<MailOutlined className="text-gray-400" />} placeholder="Email Address" className="rounded-lg" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, message: 'Please input your Password!' }, { min: 6, message: 'Password must be at least 6 characters' }]}>
            <Input.Password prefix={<LockOutlined className="text-gray-400" />} placeholder="Password" className="rounded-lg" />
          </Form.Item>
          
          <Form.Item>
            <Button type="primary" htmlType="submit" loading={loading} className="w-full bg-brand-orange hover:bg-orange-600 border-none h-12 rounded-lg font-semibold text-lg">
              Sign Up
            </Button>
          </Form.Item>
        </Form>
        <div className="text-center mt-4">
          <span className="text-gray-500">Already have an account? </span>
          <Link to="/login" className="text-brand-green font-semibold hover:underline">Sign in</Link>
        </div>
      </div>
    </div>
  );
}